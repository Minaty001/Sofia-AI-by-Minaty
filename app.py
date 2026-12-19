"""
NEURAL CORE — FastAPI Backend Server
Handles chat processing, state management, FER-2013 emotion integration,
and multi-provider free LLM routing (Pollinations, Groq, OpenRouter, OpenCode Zen).

Note on concurrency:
  Designed for single-user / personal companion sessions (Termux, desktop, LAN).
"""

import asyncio
import base64
import binascii
from contextlib import asynccontextmanager
import copy
import hmac
import json
import logging
import os
import random
import re
import time
from typing import Optional

import httpx
from fastapi import Depends, FastAPI, File, HTTPException, Request, UploadFile, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, FileResponse, JSONResponse
from pydantic import BaseModel

from brain import (
    Brain, MODS, R, EMOS, resolve_mod_key,
    default_state, update_emos, add_xp, check_streak,
    check_achievements, add_memory, VERSION,
    UserProfiler, atomic_write_json,
    default_companion_profile, load_companion_profile, save_companion_profile,
    DELHI_TZ_NAME, delhi_now, delhi_routine, delhi_time_context,
)
from brain_learner import SleepConsolidator
from emotion import EmotionEngine, FEREmotionClassifier, FER_TO_COMPANION
from memory import VectorMemory, LightweightMemory, StructuredMemory
from harness import evaluate_reply, enforce_girlfriend_reply, log_harness_event
from harness.prompts import build_girlfriend_few_shot
from conversation_intent import is_information_request

APP_DIR = os.path.dirname(os.path.abspath(__file__))


def _resolve_static(*parts: str) -> str:
    rel = os.path.join(*parts)
    if os.path.exists(rel):
        return rel
    return os.path.join(APP_DIR, *parts)


# ─── Data Directory (overridable via env for Docker) ──────────
DATA_DIR = os.environ.get("DATA_DIR", "")
if DATA_DIR and not DATA_DIR.endswith("/"):
    DATA_DIR += "/"
if DATA_DIR:
    os.makedirs(DATA_DIR, exist_ok=True)

CHAT_HISTORY_FILE = DATA_DIR + "chat_history.json"
STATE_FILE = DATA_DIR + "state.json"
LIGHTWEIGHT_MEM_FILE = DATA_DIR + "memories_index.json"
UPLOAD_DIR = DATA_DIR + "uploads"
LOG_FILE = DATA_DIR + "sofia.log"

# ─── Structured Logging (sofia.log) ─────────────────────────────
logger = logging.getLogger("sofia")
if not logger.handlers:
    logger.setLevel(logging.INFO)
    _fmt = logging.Formatter("%(asctime)s [%(levelname)s] %(message)s")
    _fh = logging.FileHandler(LOG_FILE, encoding="utf-8")
    _fh.setFormatter(_fmt)
    logger.addHandler(_fh)


# ─── Zero-Dependency .env Loader & Updater ──────────────────────
DOTENV_PATH = os.environ.get("DOTENV_PATH", (DATA_DIR + ".env") if DATA_DIR else ".env")


def _load_dotenv(path: str = DOTENV_PATH):
    """Load key=value pairs from .env without overriding existing environment variables."""
    if not os.path.exists(path):
        return
    try:
        with open(path, "r", encoding="utf-8") as f:
            for raw_line in f:
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, val = line.split("=", 1)
                key = key.strip()
                val = val.strip().strip('"').strip("'")
                if key and key not in os.environ:
                    os.environ[key] = val
    except IOError:
        pass


def _save_dotenv(updates: dict, path: str = DOTENV_PATH):
    """Persist runtime configuration keys to .env while preserving existing entries."""
    clean_updates = {k: str(v).replace("\n", "").replace("\r", "") for k, v in updates.items() if v is not None}
    if not clean_updates:
        return
    lines = []
    seen = set()
    if os.path.exists(path):
        try:
            with open(path, "r", encoding="utf-8") as f:
                for raw in f:
                    stripped = raw.strip()
                    if stripped and not stripped.startswith("#") and "=" in stripped:
                        k = stripped.split("=", 1)[0].strip()
                        if k in clean_updates:
                            lines.append(f"{k}={clean_updates[k]}\n")
                            seen.add(k)
                            continue
                    lines.append(raw if raw.endswith("\n") else raw + "\n")
        except IOError as exc:
            logger.warning("Could not read %s for update: %s", path, exc)
            return
    for k, v in clean_updates.items():
        if k not in seen:
            lines.append(f"{k}={v}\n")
    try:
        with open(path, "w", encoding="utf-8") as f:
            f.writelines(lines)
    except IOError as exc:
        logger.warning("Could not write %s: %s", path, exc)


_load_dotenv()


# ─── Provider & Free Model Catalog (Live Verified) ──────────────
PROVIDER_CATALOG = {
    "pollinations": {
        "name": "Pollinations AI",
        "free_keyless": True,
        "requires_key": False,
        "url": "https://text.pollinations.ai/openai",
        "signup_url": "https://pollinations.ai",
        "default_model": "openai-fast",
        "supports_reasoning": True,
        "models": [
            {"id": "openai-fast", "label": "GPT Fast (Free, No Key)", "free": True, "quality": "medium", "speed": "fast", "vision": False, "reasoning": False},
            {"id": "openai", "label": "OpenAI Balanced (Free, No Key)", "free": True, "quality": "medium", "speed": "normal", "vision": False, "reasoning": False},
        ],
    },
    "groq": {
        "name": "Groq",
        "free_keyless": False,
        "requires_key": True,
        "url": "https://api.groq.com/openai/v1/chat/completions",
        "signup_url": "https://console.groq.com/keys",
        "default_model": "qwen/qwen3.8-27b",
        "supports_reasoning": True,
        "models": [
            {"id": "qwen/qwen3.8-27b", "label": "Qwen 3.8 27B (131k, Fast)", "free": True, "quality": "high", "speed": "fast", "vision": False, "reasoning": True},
            {"id": "openai/gpt-oss-120b", "label": "GPT-OSS 120B (Reasoning)", "free": True, "quality": "high", "speed": "normal", "vision": False, "reasoning": True},
            {"id": "openai/gpt-oss-20b", "label": "GPT-OSS 20B (Fast Reasoning)", "free": True, "quality": "medium", "speed": "fast", "vision": False, "reasoning": True},
            {"id": "allam-2-7b", "label": "ALLaM-2 7B (Compact)", "free": True, "quality": "low", "speed": "fast", "vision": False, "reasoning": False},
        ],
    },
    "openrouter": {
        "name": "OpenRouter",
        "free_keyless": False,
        "requires_key": True,
        "url": "https://openrouter.ai/api/v1/chat/completions",
        "signup_url": "https://openrouter.ai/keys",
        "default_model": "google/gemma-4-31b-it:free",
        "supports_reasoning": True,
        "models": [
            {"id": "google/gemma-4-31b-it:free", "label": "Gemma 4 31B (Free)", "free": True, "quality": "high", "speed": "normal", "vision": True, "reasoning": False},
            {"id": "google/gemma-4-26b-a4b-it:free", "label": "Gemma 4 26B A4B (Free)", "free": True, "quality": "high", "speed": "fast", "vision": True, "reasoning": False},
            {"id": "openrouter/free", "label": "OpenRouter Auto Free Router", "free": True, "quality": "medium", "speed": "normal", "vision": False, "reasoning": False},
            {"id": "nvidia/nemotron-3-ultra-550b-a55b:free", "label": "Nemotron 3 Ultra (Free)", "free": True, "quality": "high", "speed": "slow", "vision": False, "reasoning": True},
            {"id": "nvidia/nemotron-3.5-super-vl:free", "label": "Nemotron 3.5 Super VL (Free)", "free": True, "quality": "high", "speed": "slow", "vision": True, "reasoning": True},
            {"id": "nvidia/nemotron-3.5-lightning:free", "label": "Nemotron 3.5 Lightning (Free)", "free": True, "quality": "medium", "speed": "fast", "vision": False, "reasoning": True},
            {"id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", "label": "Nemotron 3 Nano Reasoning (Free)", "free": True, "quality": "high", "speed": "normal", "vision": True, "reasoning": True},
            {"id": "meta/muse-ember-1.1:free", "label": "Meta Muse Ember 1.1 (Free)", "free": True, "quality": "medium", "speed": "normal", "vision": False, "reasoning": False},
            {"id": "liquid/lfm-3-1.7b:free", "label": "Liquid LFM-3 1.7B (Free)", "free": True, "quality": "low", "speed": "fast", "vision": False, "reasoning": False},
        ],
    },
    "opencode_zen": {
        "name": "OpenCode Zen",
        "free_keyless": False,
        "requires_key": True,
        "url": "https://opencode.ai/zen/v1/chat/completions",
        "signup_url": "https://opencode.ai/zen",
        "default_model": "deepseek-v4.1-flash-free",
        "supports_reasoning": True,
        "models": [
            {"id": "deepseek-v4.1-flash-free", "label": "DeepSeek V4.1 Flash (Free)", "free": True, "quality": "high", "speed": "fast", "vision": False, "reasoning": True},
            {"id": "mimo-v2.6-flash-free", "label": "MiMo V2.6 Flash (Free)", "free": True, "quality": "medium", "speed": "fast", "vision": False, "reasoning": False},
            {"id": "nemotron-3.5-super-vl-free", "label": "Nemotron 3.5 Super VL (Free)", "free": True, "quality": "high", "speed": "slow", "vision": True, "reasoning": True},
            {"id": "nemotron-3.5-lightning-free", "label": "Nemotron 3.5 Lightning (Free)", "free": True, "quality": "medium", "speed": "fast", "vision": False, "reasoning": True},
            {"id": "flint-40b-free", "label": "Flint 40B (Free)", "free": True, "quality": "high", "speed": "normal", "vision": False, "reasoning": False},
            {"id": "iceman-free", "label": "Iceman (Free)", "free": True, "quality": "medium", "speed": "normal", "vision": False, "reasoning": False},
            {"id": "hy4-flash-free", "label": "Hy4 Flash (Free)", "free": True, "quality": "medium", "speed": "fast", "vision": False, "reasoning": False},
            {"id": "muse-ember-1.1-free", "label": "Muse Ember 1.1 (Free)", "free": True, "quality": "medium", "speed": "normal", "vision": False, "reasoning": False},
            {"id": "big-pickle", "label": "Big Pickle (Free Reasoning)", "free": True, "quality": "high", "speed": "slow", "vision": False, "reasoning": True},
        ],
    },
    "nvidia": {
        "name": "NVIDIA",
        "free_keyless": False,
        "requires_key": True,
        "url": "https://integrate.api.nvidia.com/v1/chat/completions",
        "signup_url": "https://build.nvidia.com/explore/discover",
        "default_model": "nvidia/nemotron-3.5-super-vl-120b-a12b",
        "supports_reasoning": True,
        "models": [
            {"id": "nvidia/nemotron-3.5-super-vl-120b-a12b", "label": "Nemotron 3.5 Super VL (Fast Vision + Reasoning)", "free": True, "quality": "high", "speed": "fast", "vision": True, "reasoning": True},
            {"id": "nvidia/nemotron-3.5-lightning-30b-a3b", "label": "Nemotron 3.5 Lightning (Ultra-Fast)", "free": True, "quality": "medium", "speed": "fast", "vision": False, "reasoning": True},
            {"id": "qwen/qwen4-35b-a3b", "label": "Qwen 4 35B A3B (Fast Hinglish)", "free": True, "quality": "high", "speed": "fast", "vision": False, "reasoning": True},
            {"id": "nvidia/nemotron-3-ultra-550b-a55b", "label": "Nemotron 3 Ultra (550B)", "free": True, "quality": "high", "speed": "slow", "vision": False, "reasoning": True},
            {"id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning", "label": "Nemotron 3 Nano Omni (Vision + Reasoning)", "free": True, "quality": "high", "speed": "slow", "vision": True, "reasoning": True},
        ],
    },
}

# ─── API Stability: Retry, Backoff & Cooldown Health State ───────
_RETRYABLE_STATUSES = {429, 500, 502, 503, 504}
_PROVIDER_COOLDOWN_FAILURES = 3
_PROVIDER_COOLDOWN_SECONDS = 45.0
_provider_health: dict[str, dict] = {}


def _parse_retry_after(response, default_delay: float) -> float:
    """Parse numeric Retry-After header seconds, clamped to [0.2, 5.0]."""
    headers = getattr(response, "headers", None) or {}
    raw = headers.get("retry-after") or headers.get("Retry-After")
    if raw is not None:
        try:
            return max(0.2, min(5.0, float(str(raw).strip())))
        except (TypeError, ValueError):
            pass
    return max(0.2, min(5.0, default_delay))


def _record_provider_result(provider: str, ok: bool, status: Optional[int] = None, error: str = ""):
    if not provider:
        return
    now = time.monotonic()
    entry = _provider_health.setdefault(
        provider,
        {"failures": 0, "cooldown_until": 0.0, "last_status": None, "last_error": ""},
    )
    entry["last_status"] = status
    if ok:
        entry["failures"] = 0
        entry["cooldown_until"] = 0.0
        entry["last_error"] = ""
    else:
        entry["failures"] += 1
        entry["last_error"] = (error or "")[:160]
        if entry["failures"] >= _PROVIDER_COOLDOWN_FAILURES:
            entry["cooldown_until"] = now + _PROVIDER_COOLDOWN_SECONDS


def _is_provider_cooling_down(provider: str) -> bool:
    entry = _provider_health.get(provider)
    if not entry:
        return False
    return time.monotonic() < entry.get("cooldown_until", 0.0)


def _provider_health_snapshot() -> dict[str, dict]:
    now = time.monotonic()
    snap = {}
    for pid in PROVIDER_CATALOG:
        entry = _provider_health.get(pid) or {}
        rem = max(0, int(round(entry.get("cooldown_until", 0.0) - now)))
        snap[pid] = {
            "ok": rem <= 0 and (entry.get("failures", 0) == 0),
            "cooldown_sec": rem,
            "last_status": entry.get("last_status"),
            "last_error": entry.get("last_error", ""),
        }
    return snap


async def _post_json_with_retry(
    api_url: str,
    headers: dict,
    payload: dict,
    timeout: float,
    *,
    max_retries: int = 2,
    base_delay: float = 0.6,
):
    """POST JSON with bounded retry/backoff for transient statuses and network errors."""
    last_exc = None
    attempts = max(1, int(max_retries) + 1)
    for attempt in range(attempts):
        try:
            async with httpx.AsyncClient(timeout=timeout) as client:
                response = await client.post(api_url, headers=headers, json=payload)
            status = getattr(response, "status_code", 200)
            if status in _RETRYABLE_STATUSES and attempt < attempts - 1:
                delay = _parse_retry_after(
                    response,
                    base_delay * (2 ** attempt) + random.uniform(0.0, 0.2),
                )
                logger.warning("Retryable HTTP %s from %s (attempt %d/%d, wait %.2fs)", status, api_url, attempt + 1, attempts, delay)
                await asyncio.sleep(delay)
                continue
            return response
        except (httpx.TimeoutException, httpx.TransportError) as exc:
            last_exc = exc
            if attempt < attempts - 1:
                delay = min(5.0, base_delay * (2 ** attempt) + random.uniform(0.0, 0.2))
                logger.warning("Transient error from %s: %s (attempt %d/%d, wait %.2fs)", api_url, exc, attempt + 1, attempts, delay)
                await asyncio.sleep(delay)
                continue
            raise
    if last_exc:
        raise last_exc
    raise RuntimeError(f"Request to {api_url} failed after {attempts} attempts")

# ─── App Setup & Idle Background Sleep Consolidation ───────────
_active_chat_requests = 0
_last_activity_mono = time.monotonic()
_sleep_task = None


async def _idle_sleep_worker():
    """Run non-blocking neural & personality consolidation only while partner is idle."""
    idle_sec = max(2.0, float(os.environ.get("SLEEP_IDLE_SECONDS", "30")))
    check_sec = max(1.0, float(os.environ.get("SLEEP_CHECK_INTERVAL", "10")))
    while True:
        try:
            await asyncio.sleep(check_sec)
            if _active_chat_requests > 0:
                continue
            if (time.monotonic() - _last_activity_mono) < idle_sec:
                continue
            if sleep_consolidator.pending_count() <= 0:
                continue
            snap_epoch = _session_epoch

            def _should_abort():
                return _active_chat_requests > 0 or snap_epoch != _session_epoch

            async with _state_lock:
                if _should_abort():
                    continue
                res = await asyncio.to_thread(
                    sleep_consolidator.consolidate,
                    user_profile=profile,
                    abort_check=_should_abort,
                )
            if res.get("status") == "consolidated":
                logger.info(
                    "Sleep consolidation completed: replayed=%s loss=%s",
                    res.get("replayed"),
                    res.get("mean_loss"),
                )
        except asyncio.CancelledError:
            break
        except Exception as exc:
            logger.warning("Idle sleep worker error: %s", exc)


@asynccontextmanager
async def _app_lifespan(_app: FastAPI):
    global _sleep_task
    _sleep_task = asyncio.create_task(_idle_sleep_worker())
    try:
        yield
    finally:
        if _sleep_task is not None:
            _sleep_task.cancel()
            try:
                await _sleep_task
            except asyncio.CancelledError:
                pass
            _sleep_task = None


app = FastAPI(title="Neural Core API", version=VERSION, lifespan=_app_lifespan)

_env_cors = [o.strip() for o in os.environ.get("CORS_ORIGINS", "").split(",") if o.strip()]
if _env_cors:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=_env_cors,
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )
else:
    app.add_middleware(
        CORSMiddleware,
        allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$|^https://appassets\.androidplatform\.net$",
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )


def _require_local_or_token(request: Request):
    """Require configured APP_AUTH_TOKEN or restrict sensitive routes to loopback clients."""
    token = os.environ.get("APP_AUTH_TOKEN", "").strip()
    if token:
        supplied = request.headers.get("X-Auth-Token", "").strip()
        if not supplied:
            auth = request.headers.get("Authorization", "")
            if auth.lower().startswith("bearer "):
                supplied = auth[7:].strip()
        if not hmac.compare_digest(supplied, token):
            raise HTTPException(status_code=401, detail="Invalid or missing auth token")
        return
    if os.environ.get("ALLOW_UNAUTH_LAN") == "1":
        return
    client_host = request.client.host if request.client else ""
    if client_host not in ("127.0.0.1", "::1", "localhost", "testclient"):
        raise HTTPException(
            status_code=403,
            detail="Remote LAN access requires APP_AUTH_TOKEN to be configured",
        )


_state_lock = asyncio.Lock()
_session_epoch = 0

# Runtime provider configuration (overrideable via env or /settings)
POLLINATIONS_MODEL = os.environ.get("POLLINATIONS_MODEL", "openai-fast")
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")
GROQ_MODEL = os.environ.get("GROQ_MODEL", "qwen/qwen3.8-27b")
OPENROUTER_API_KEY = os.environ.get("OPENROUTER_API_KEY", "")
OPENROUTER_MODEL = os.environ.get("OPENROUTER_MODEL", "google/gemma-4-31b-it:free")
OPENCODE_ZEN_API_KEY = os.environ.get("OPENCODE_ZEN_API_KEY", "")
OPENCODE_ZEN_MODEL = os.environ.get("OPENCODE_ZEN_MODEL", "deepseek-v4.1-flash-free")
_DEPRECATED_NVIDIA_MODELS = {
    "nvidia/nemotron-3-nano",
    "nvidia/nemotron-3-ultra",
    "nvidia/llama-3.1-nemotron-70b-instruct",
    "nvidia/llama-3.1-nemotron-ultra-253b-v1",
}
NVIDIA_API_KEY = os.environ.get("NVIDIA_API_KEY", "")
_raw_nv_model = os.environ.get("NVIDIA_MODEL", "nvidia/nemotron-3.5-super-vl-120b-a12b").strip()
NVIDIA_MODEL = (
    PROVIDER_CATALOG["nvidia"]["default_model"]
    if (not _raw_nv_model or _raw_nv_model in _DEPRECATED_NVIDIA_MODELS or _raw_nv_model.endswith(":free"))
    else _raw_nv_model
)

DEFAULT_API_PROVIDER = os.environ.get(
    "API_PROVIDER",
    "groq" if GROQ_API_KEY else "nvidia" if NVIDIA_API_KEY else "opencode_zen" if OPENCODE_ZEN_API_KEY else "openrouter" if OPENROUTER_API_KEY else "pollinations",
)

_chat_history_cache = None


def load_state():
    """Load game state from JSON file; return default if missing or corrupt."""
    if os.path.exists(STATE_FILE):
        try:
            with open(STATE_FILE, "r", encoding="utf-8") as f:
                loaded = json.load(f)
                if isinstance(loaded, dict):
                    defaults = default_state()
                    for k, v in defaults.items():
                        loaded.setdefault(k, v)
                    return loaded
        except (json.JSONDecodeError, IOError):
            pass
    return default_state()


def save_state(st):
    """Persist game state atomically to JSON file."""
    atomic_write_json(STATE_FILE, st)


def load_chat_history():
    """Load chat history with in-memory caching + structured summaries for context compression.
    Returns: [summaries...] + [recent N turns] to keep context window lean."""
    global _chat_history_cache
    if _chat_history_cache is not None:
        return _chat_history_cache
    if os.path.exists(CHAT_HISTORY_FILE):
        try:
            with open(CHAT_HISTORY_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                if isinstance(data, list):
                    _chat_history_cache = data
                    # Prepend conversation summaries from structured memory
                    try:
                        sm = get_structured_memory()
                        summaries = sm.get_memories(type="conversation_summary", limit=10)
                        if summaries:
                            summary_entries = [
                                {
                                    "role": "system",
                                    "content": f"[Conversation Summary: {s['fact']}]",
                                    "timestamp": s["created_at"],
                                    "is_summary": True,
                                }
                                for s in reversed(summaries)  # Oldest first
                            ]
                            _chat_history_cache = summary_entries + _chat_history_cache
                    except Exception:
                        pass
                    return _chat_history_cache
        except (json.JSONDecodeError, IOError):
            pass
    _chat_history_cache = []
    return _chat_history_cache


def save_chat_history(history):
    """Save chat history atomically to JSON file and update cache.
    Filters out summary entries (they're stored in structured memory, not chat history)."""
    global _chat_history_cache
    # Only persist actual chat messages (role in user/assistant), not system summaries
    chat_messages = [h for h in history if h.get("role") in ("user", "assistant") and not h.get("is_summary")]
    _chat_history_cache = chat_messages[-200:]
    atomic_write_json(CHAT_HISTORY_FILE, _chat_history_cache)


def append_to_history(history, role, content):
    """Append a message to history and persist."""
    entry = {
        "role": role,
        "content": content,
        "timestamp": delhi_now().isoformat(),
    }
    history.append(entry)
    trimmed = history[-200:]
    save_chat_history(trimmed)
    return trimmed


# ─── Global State & Component Initialization ─────────────────────
state = load_state()
profile = UserProfiler()
companion_profile = load_companion_profile()
emotion_engine = EmotionEngine()
fer_classifier = FEREmotionClassifier()
sleep_consolidator = SleepConsolidator(path=DATA_DIR + "brain_learner.json")

_memory_instance = None
_structured_memory_instance = None


def get_vector_memory():
    """Lazy-init semantic memory. Uses ChromaDB if installed, otherwise LightweightMemory."""
    global _memory_instance
    if _memory_instance is None:
        try:
            vm = VectorMemory(persist_dir=DATA_DIR + "chroma_db")
            vm._ensure_deps()
            _memory_instance = vm
        except ImportError:
            _memory_instance = LightweightMemory(path=LIGHTWEIGHT_MEM_FILE)
    return _memory_instance


def get_structured_memory():
    """Lazy-init the three-layer structured memory store."""
    global _structured_memory_instance
    if _structured_memory_instance is None:
        _structured_memory_instance = StructuredMemory(path=DATA_DIR + "structured_memories.json")
    return _structured_memory_instance


_STRUCTURED_TOPIC_KEYWORDS = {
    "food": ["food", "eat", "eaten", "hungry", "lunch", "dinner", "breakfast", "momos", "pizza", "burger", "coffee", "chai", "snack", "hunger", "bhookh", "khana", "khaana"],
    "work": ["work", "office", "job", "meeting", "deadline", "boss", "colleague", "project", "task", "career", "promotion", "salary", "shift", "overtime", "kaam", "office"],
    "travel": ["travel", "trip", "vacation", "flight", "train", "hotel", "goa", "manali", "drive", "uber", "ola", "metro", "traffic", "reach", "pahunch", "journey"],
    "health": ["sick", "fever", "headache", "tired", "exhausted", "medicine", "doctor", "hospital", "health", "pain", "bukhar", "dawa", "tabiyat", "rest"],
    "family": ["mom", "dad", "mummy", "papa", "mother", "father", "sister", "brother", "family", "shaadi", "marriage", "rishta", "relative", "cousin"],
    "relationship": ["love", "miss", "fight", "argument", "sorry", "apology", "makeup", "jealous", "trust", "commitment", "future", "marriage", "pyaar", "mohabbat"],
    "entertainment": ["movie", "series", "netflix", "reel", "meme", "game", "music", "song", "concert", "party", "fun", "chill", "hangout"],
    "money": ["money", "salary", "expensive", "cheap", "budget", "save", "spend", "shopping", "paisa", "kharcha", "emi", "loan"],
    "sleep": ["sleep", "tired", "nap", "insomnia", "late", "night", "morning", "wake", "alarm", "neend", "so jao"],
}


def _extract_category_for_structured(text: str) -> str:
    """Auto-detect category for structured memory records."""
    text_lower = (text or "").lower()
    for category, keywords in _STRUCTURED_TOPIC_KEYWORDS.items():
        if any(kw in text_lower for kw in keywords):
            return category
    return "other"


# ─── Request / Response Models ──────────────────────────────────
class ChatRequest(BaseModel):
    message: str
    mod: Optional[str] = None
    use_groq: Optional[bool] = None
    user_name: Optional[str] = None
    gender_mode: Optional[str] = None
    api_provider: Optional[str] = None
    model: Optional[str] = None
    thinking_mode: Optional[bool] = False
    face_emotion: Optional[dict] = None
    mood_state: Optional[str] = None
    response_style: Optional[str] = None
    is_voice_call: Optional[bool] = False
    is_video_call: Optional[bool] = False
    image_base64: Optional[str] = None
    images: Optional[list[str]] = None


class ChatResponse(BaseModel):
    response: str
    intent: str
    emotion: str
    emotion_emoji: str
    mod: str
    affection: int
    level: int
    xp: int
    achievements: list
    mode: str


class GiftRequest(BaseModel):
    gift_type: str
    message: Optional[str] = ""


class GiftResponse(BaseModel):
    response: str
    affection_gained: int
    new_affection: int
    special: bool


class StateResponse(BaseModel):
    mod: str
    gender_mode: str = "girlfriend"
    mood_state: str = "Cozy"
    response_style: str = "cozy"
    emotion: str
    emotion_emoji: str
    valence: float = 0.15
    arousal: float = 0.05
    affection: int
    level: int
    xp: int
    streak: int
    messages_count: int
    achievements: list
    uptime: str


class SettingsModel(BaseModel):
    mod: Optional[str] = None
    user_name: Optional[str] = None
    groq_key: Optional[str] = None
    groq_model: Optional[str] = None
    gender_mode: Optional[str] = None
    mood_state: Optional[str] = None
    response_style: Optional[str] = None
    api_provider: Optional[str] = None
    thinking_mode: Optional[bool] = None
    openrouter_key: Optional[str] = None
    openrouter_model: Optional[str] = None
    opencode_zen_key: Optional[str] = None
    opencode_zen_model: Optional[str] = None
    pollinations_model: Optional[str] = None
    nvidia_key: Optional[str] = None
    nvidia_model: Optional[str] = None


class FERPixelsRequest(BaseModel):
    pixels: Optional[list[float]] = None
    image_base64: Optional[str] = None
    apply_to_state: Optional[bool] = True


class ProviderProxyRequest(BaseModel):
    provider: str
    api_key: Optional[str] = None
    payload: dict


# ─── Startup Time ───────────────────────────────────────────────
start_time = delhi_now()


# ─── Static Files ───────────────────────────────────────────────
@app.get("/", response_class=HTMLResponse)
async def read_root():
    with open("index.html", "r", encoding="utf-8") as f:
        return f.read()


@app.get("/style.css", response_class=FileResponse)
async def read_style():
    return FileResponse("style.css", media_type="text/css")


@app.get("/script.js", response_class=FileResponse)
async def read_script():
    return FileResponse("script.js", media_type="text/javascript")


@app.get("/fer_inference.js", response_class=FileResponse)
async def read_fer_js():
    if os.path.exists("fer_inference.js"):
        return FileResponse("fer_inference.js", media_type="text/javascript")
    raise HTTPException(status_code=404, detail="fer_inference.js not found")


@app.get("/local_ai.js", response_class=FileResponse)
async def read_local_ai_js():
    if os.path.exists("local_ai.js"):
        return FileResponse("local_ai.js", media_type="application/javascript")
    raise HTTPException(status_code=404, detail="local_ai.js not found")


@app.get("/models/fer_weights.json", response_class=FileResponse)
async def read_fer_weights():
    path = os.path.join("models", "fer_weights.json")
    if os.path.exists(path):
        return FileResponse(path, media_type="application/json")
    raise HTTPException(status_code=404, detail="FER weights not trained yet")


@app.get("/sofia_avatar.jpg", response_class=FileResponse)
async def read_avatar():
    path = _resolve_static("sofia_avatar.jpg")
    if os.path.exists(path):
        return FileResponse(path, media_type="image/jpeg")
    raise HTTPException(status_code=404, detail="Avatar not found")


@app.get("/sofia_icon.png", response_class=FileResponse)
async def read_sofia_icon():
    path = _resolve_static("sofia_icon.png")
    if os.path.exists(path):
        return FileResponse(path, media_type="image/png")
    raise HTTPException(status_code=404, detail="Icon not found")


@app.get("/anime_girl_72.webp", response_class=FileResponse)
async def serve_anime_girl_webp():
    path = _resolve_static("anime_girl_72.webp")
    if os.path.exists(path):
        return FileResponse(path, media_type="image/webp")
    raise HTTPException(status_code=404, detail="Mascot icon not found")


@app.get("/anime_girl_72.png", response_class=FileResponse)
async def serve_anime_girl_png():
    path = _resolve_static("anime_girl_72.png")
    if os.path.exists(path):
        return FileResponse(path, media_type="image/png")
    raise HTTPException(status_code=404, detail="Mascot icon not found")


_MASCOT_ASSET_FILES = {
    "sheet.webp": "image/webp",
    "thumb.webp": "image/webp",
    "sheet.png": "image/png",
    "thumb.png": "image/png",
}


@app.get("/assets/mascots/{char_id}/{filename}", response_class=FileResponse)
async def read_mascot_asset(char_id: str, filename: str):
    if not re.fullmatch(r"[a-z0-9_]{1,32}", char_id) or filename not in _MASCOT_ASSET_FILES:
        raise HTTPException(status_code=404, detail="Mascot asset not found")
    path = _resolve_static("assets", "mascots", char_id, filename)
    if os.path.exists(path):
        return FileResponse(path, media_type=_MASCOT_ASSET_FILES[filename])
    raise HTTPException(status_code=404, detail="Mascot asset not found")


@app.get("/assets/videocall/manifest.json", response_class=FileResponse)
async def read_videocall_manifest():
    path = _resolve_static("assets", "videocall", "manifest.json")
    if os.path.exists(path):
        return FileResponse(path, media_type="application/json")
    raise HTTPException(status_code=404, detail="Video call manifest not found")


@app.get("/assets/videocall/{char_id}/{filename}", response_class=FileResponse)
async def read_videocall_asset(char_id: str, filename: str):
    if not re.fullmatch(r"[a-z0-9_]{1,32}", char_id) or not re.fullmatch(r"[a-z0-9_]{1,32}\.webp", filename):
        raise HTTPException(status_code=404, detail="Video call asset not found")
    path = _resolve_static("assets", "videocall", char_id, filename)
    if os.path.exists(path):
        return FileResponse(path, media_type="image/webp")
    raise HTTPException(status_code=404, detail="Video call asset not found")


_MODEL_ASSET_TYPES = {
    ".glb": "model/gltf-binary",
    ".gltf": "model/gltf+json",
    ".vrm": "model/gltf-binary",
    ".txt": "text/plain",
}


@app.get("/assets/models/{filename}", response_class=FileResponse)
async def read_model_asset(filename: str):
    safe_name = os.path.basename(filename)
    if safe_name != filename or not re.fullmatch(r"[A-Za-z0-9_.-]{1,64}", safe_name):
        raise HTTPException(status_code=404, detail="Model asset not found")
    _, ext = os.path.splitext(safe_name.lower())
    if ext not in _MODEL_ASSET_TYPES:
        raise HTTPException(status_code=404, detail="Model asset not found")
    path = _resolve_static("assets", "models", safe_name)
    if os.path.exists(path):
        return FileResponse(path, media_type=_MODEL_ASSET_TYPES[ext])
    raise HTTPException(status_code=404, detail="Model asset not found")


@app.get("/mascot_3d.js", response_class=FileResponse)
async def read_mascot_3d_js():
    path = _resolve_static("mascot_3d.js")
    if os.path.exists(path):
        return FileResponse(path, media_type="application/javascript")
    raise HTTPException(status_code=404, detail="mascot_3d.js not found")


@app.get("/local_tts.js", response_class=FileResponse)
async def read_local_tts_js():
    if os.path.exists("local_tts.js"):
        return FileResponse("local_tts.js", media_type="application/javascript")
    raise HTTPException(status_code=404, detail="local_tts.js not found")


@app.get("/vendor/three/{filename}", response_class=FileResponse)
async def read_three_vendor(filename: str):
    safe_name = os.path.basename(filename)
    if safe_name != filename or not safe_name.endswith(".js"):
        raise HTTPException(status_code=404, detail="Three vendor file not found")
    path = _resolve_static("vendor", "three", safe_name)
    if os.path.exists(path):
        return FileResponse(path, media_type="application/javascript")
    raise HTTPException(status_code=404, detail="Three vendor file not found")


@app.get("/vendor/wllama/{filename}", response_class=FileResponse)
async def read_wllama_vendor(filename: str):
    safe_name = os.path.basename(filename)
    path = os.path.join("vendor", "wllama", safe_name)
    if os.path.exists(path):
        media = "application/wasm" if safe_name.endswith(".wasm") else "application/javascript"
        return FileResponse(path, media_type=media)
    raise HTTPException(status_code=404, detail="Wllama vendor file not found")


@app.get("/vendor/tts/{filename}", response_class=FileResponse)
async def read_tts_vendor(filename: str):
    safe_name = os.path.basename(filename)
    path = os.path.join("vendor", "tts", safe_name)
    if os.path.exists(path):
        media = "application/wasm" if safe_name.endswith(".wasm") else "application/javascript"
        return FileResponse(path, media_type=media)
    raise HTTPException(status_code=404, detail="TTS vendor file not found")


@app.get("/vendor/{filename}", response_class=FileResponse)
async def read_vendor(filename: str):
    safe_name = os.path.basename(filename)
    path = os.path.join("vendor", safe_name)
    if os.path.exists(path):
        media = "application/javascript" if safe_name.endswith((".js", ".mjs")) else "text/css"
        return FileResponse(path, media_type=media)
    raise HTTPException(status_code=404, detail="Vendor file not found")


_ALLOWED_AVATAR_TYPES = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
}
_MAX_AVATAR_BYTES = 2 * 1024 * 1024


def _is_valid_image_bytes(raw: bytes, ext: str) -> bool:
    if not raw or len(raw) < 12:
        return False
    if ext in (".jpg", ".jpeg"):
        return raw.startswith(b"\xff\xd8\xff")
    if ext == ".png":
        return raw.startswith(b"\x89PNG\r\n\x1a\n")
    if ext == ".webp":
        return raw[:4] == b"RIFF" and raw[8:12] == b"WEBP"
    return False


@app.get("/uploads/{filename}", response_class=FileResponse)
async def read_upload(filename: str):
    safe_name = os.path.basename(filename)
    ext = os.path.splitext(safe_name)[1].lower()
    media_type = _ALLOWED_AVATAR_TYPES.get(ext)
    if not media_type:
        raise HTTPException(status_code=404, detail="File not found")
    path = os.path.join(UPLOAD_DIR, safe_name)
    if os.path.exists(path):
        return FileResponse(path, media_type=media_type, headers={"X-Content-Type-Options": "nosniff"})
    raise HTTPException(status_code=404, detail="File not found")


@app.get("/favicon.ico", status_code=204)
async def read_favicon():
    return None


# ─── API Endpoints ──────────────────────────────────────────────
@app.get("/version")
async def get_version():
    return {"version": VERSION, "name": "Neural Core AI", "fer_ready": fer_classifier.is_ready()}


@app.get("/providers", dependencies=[Depends(_require_local_or_token)])
async def get_providers():
    """Return live free provider & model catalog + active backend key availability."""
    active_provider = state.get("api_provider", DEFAULT_API_PROVIDER)
    key_status = {
        "pollinations": True,
        "groq": bool(GROQ_API_KEY),
        "openrouter": bool(OPENROUTER_API_KEY),
        "opencode_zen": bool(OPENCODE_ZEN_API_KEY),
        "nvidia": bool(NVIDIA_API_KEY),
    }
    selected_models = {
        "pollinations": POLLINATIONS_MODEL,
        "groq": GROQ_MODEL,
        "openrouter": OPENROUTER_MODEL,
        "opencode_zen": OPENCODE_ZEN_MODEL,
        "nvidia": NVIDIA_MODEL,
    }
    return {
        "active_provider": active_provider,
        "providers": PROVIDER_CATALOG,
        "configured": key_status,
        "selected_models": selected_models,
        "health": _provider_health_snapshot(),
        "fer_ready": fer_classifier.is_ready(),
    }


@app.post("/providers/proxy", dependencies=[Depends(_require_local_or_token)])
async def proxy_provider_chat(req: ProviderProxyRequest):
    """Server-side proxy for CORS-restricted catalog providers (e.g., NVIDIA NIM)."""
    if req.provider not in PROVIDER_CATALOG:
        raise HTTPException(status_code=400, detail="Unsupported provider")
    if not isinstance(req.payload, dict) or not isinstance(req.payload.get("messages"), list):
        raise HTTPException(status_code=400, detail="payload.messages must be a list")
    cfg = _resolve_provider_config(req.provider, model_override=req.payload.get("model"))
    if not cfg:
        raise HTTPException(status_code=400, detail="Unsupported provider")
    api_key = (req.api_key or "").strip() or cfg["api_key"]
    if cfg["requires_key"] and not api_key:
        raise HTTPException(status_code=400, detail=f"Enter your {PROVIDER_CATALOG[req.provider]['name']} API key first.")
    headers = {"Content-Type": "application/json"}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    if cfg["extra_headers"]:
        headers.update(cfg["extra_headers"])
    body = dict(req.payload)
    body.setdefault("model", cfg["model"])
    try:
        upstream = await _post_json_with_retry(
            cfg["api_url"],
            headers,
            body,
            cfg["timeout"],
            max_retries=1,
            base_delay=0.5,
        )
        try:
            data = upstream.json()
        except Exception:
            text_body = (getattr(upstream, "text", "") or "").strip()[:400]
            data = {"detail": text_body or f"HTTP {upstream.status_code}"}
        status_code = getattr(upstream, "status_code", 200)
        _record_provider_result(
            req.provider,
            ok=200 <= status_code < 400,
            status=status_code,
            error="" if 200 <= status_code < 400 else str(data.get("detail") or f"HTTP {status_code}"),
        )
        return JSONResponse(status_code=status_code, content=data)
    except httpx.TimeoutException:
        _record_provider_result(req.provider, ok=False, status=504, error="timeout")
        return JSONResponse(status_code=504, content={"detail": f"{PROVIDER_CATALOG[req.provider]['name']} request timed out"})
    except Exception as exc:
        _record_provider_result(req.provider, ok=False, status=502, error=str(exc))
        logger.warning("Provider proxy error (%s): %s", req.provider, exc)
        return JSONResponse(status_code=502, content={"detail": f"{PROVIDER_CATALOG[req.provider]['name']} proxy error: {exc}"})


@app.get("/health")
async def health():
    now_ist = delhi_now()
    uptime = str(now_ist - start_time).split('.')[0]
    active_provider = state.get("api_provider", DEFAULT_API_PROVIDER)
    provider_ready = {
        "pollinations": True,
        "groq": bool(GROQ_API_KEY),
        "openrouter": bool(OPENROUTER_API_KEY),
        "opencode_zen": bool(OPENCODE_ZEN_API_KEY),
        "nvidia": bool(NVIDIA_API_KEY),
    }
    has_key = provider_ready.get(active_provider, False)
    return {
        "status": "healthy",
        "version": VERSION,
        "uptime": uptime,
        "mod": state.get("mod", "friendly"),
        "mode": active_provider if has_key else "local",
        "provider": active_provider,
        "fer_ready": fer_classifier.is_ready(),
        "timezone": DELHI_TZ_NAME,
        "delhi_time": delhi_time_context(now_ist),
        "delhi_iso": now_ist.isoformat(),
        "delhi_routine": delhi_routine(now_ist),
        "webrtc_signaling": True,
    }


@app.get("/state", response_model=StateResponse, dependencies=[Depends(_require_local_or_token)])
async def get_state():
    dominant_emo = max(state["emos"].items(), key=lambda x: x[1])[0]
    emo_data = next((e for e in EMOS if e["name"] == dominant_emo), EMOS[0])
    uptime = str(delhi_now() - start_time).split('.')[0]

    return StateResponse(
        mod=state.get("mod", "friendly"),
        gender_mode=state.get("gender_mode", "girlfriend"),
        mood_state=state.get("mood_state", "Cozy"),
        response_style=state.get("response_style", "cozy"),
        emotion=dominant_emo,
        emotion_emoji=emo_data["emoji"],
        valence=float(state.get("valence", 0.15)),
        arousal=float(state.get("arousal", 0.05)),
        affection=state.get("affection", 0),
        level=state.get("level", 1),
        xp=state.get("xp", 0),
        streak=state.get("streak", 0),
        messages_count=state.get("messages_count", 0),
        achievements=state.get("achievements", []),
        uptime=uptime,
    )


def _apply_fer_to_state(fer_result: dict):
    """Boost companion emotion state based on detected user facial emotion."""
    global state
    if not fer_result or not fer_result.get("emotion"):
        return
    mapped = FER_TO_COMPANION.get(fer_result["emotion"].lower(), "neutral")
    conf = float(fer_result.get("confidence", 0.5))
    state = update_emos(state, mapped)
    if mapped in state.get("emos", {}):
        state["emos"][mapped] = min(100, state["emos"][mapped] + conf * 18.0)
    save_state(state)


@app.post("/emotion/fer", dependencies=[Depends(_require_local_or_token)])
async def classify_fer_json(req: FERPixelsRequest):
    """Classify facial expression using the trained Kaggle FER-2013 model."""
    if not fer_classifier.is_ready():
        raise HTTPException(status_code=503, detail="FER-2013 model weights not loaded")

    try:
        if req.pixels is not None:
            result = fer_classifier.predict_pixels(req.pixels)
        elif req.image_base64:
            b64 = req.image_base64.split(",", 1)[-1]
            if len(b64) > 6 * 1024 * 1024:
                raise HTTPException(status_code=413, detail="Image too large (max 4 MB)")
            raw = base64.b64decode(b64, validate=True)
            result = fer_classifier.predict_image_bytes(raw)
        else:
            raise HTTPException(status_code=400, detail="Provide 'pixels' (2304 floats) or 'image_base64'")

        # Apply per-user cross-modal calibration bias learned during idle consolidation
        fer_bias = sleep_consolidator.data.get("fer_bias") or {}
        if fer_bias and isinstance(result.get("probabilities"), dict):
            adj = {lbl: max(0.0, result["probabilities"][lbl] + float(fer_bias.get(lbl, 0.0))) for lbl in result["probabilities"]}
            tot = sum(adj.values()) or 1.0
            norm = {lbl: round(v / tot, 4) for lbl, v in adj.items()}
            best_lbl = max(norm, key=norm.get)
            result["probabilities"] = norm
            result["emotion"] = best_lbl
            result["confidence"] = norm[best_lbl]
    except HTTPException:
        raise
    except (ValueError, binascii.Error) as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image payload: {exc}")
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc))

    if req.apply_to_state:
        async with _state_lock:
            _apply_fer_to_state(result)
    return result


@app.post("/emotion/fer/upload", dependencies=[Depends(_require_local_or_token)])
async def classify_fer_upload(file: UploadFile = File(...), apply_to_state: bool = True):
    """Classify facial expression from an uploaded selfie/photo using FER-2013 model."""
    if not fer_classifier.is_ready():
        raise HTTPException(status_code=503, detail="FER-2013 model weights not loaded")
    raw = await file.read(4 * 1024 * 1024 + 1)
    if len(raw) > 4 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Image too large (max 4 MB)")
    try:
        result = fer_classifier.predict_image_bytes(raw)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image upload: {exc}")
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc))
    if apply_to_state:
        async with _state_lock:
            _apply_fer_to_state(result)
    return result


def _resolve_provider_config(provider: str, model_override: Optional[str] = None):
    """Resolve URL, key, model, headers, and timeouts for a provider."""
    def _token_budget(model_id: str, default_short: int = 160) -> int:
        m = (model_id or "").lower()
        # Reasoning/Qwen models spend tokens on internal <think> blocks before visible content.
        if any(tag in m for tag in ("gpt-oss", "qwen", "reasoning", "big-pickle", "r1")):
            return 520
        return default_short

    if provider == "pollinations":
        m = model_override or POLLINATIONS_MODEL
        return {
            "api_key": None,
            "requires_key": False,
            "api_url": PROVIDER_CATALOG["pollinations"]["url"],
            "model": m,
            "extra_headers": None,
            "timeout": 45,
            "max_tokens": _token_budget(m, 150),
            "max_tokens_thinking": 1500,
            "supports_reasoning": True,
        }
    if provider == "groq":
        m = model_override or GROQ_MODEL
        return {
            "api_key": GROQ_API_KEY,
            "requires_key": True,
            "api_url": PROVIDER_CATALOG["groq"]["url"],
            "model": m,
            "extra_headers": None,
            "timeout": 35,
            "max_tokens": _token_budget(m, 150),
            "max_tokens_thinking": 2048,
            "supports_reasoning": True,
        }
    if provider == "openrouter":
        m = model_override or OPENROUTER_MODEL
        return {
            "api_key": OPENROUTER_API_KEY,
            "requires_key": True,
            "api_url": PROVIDER_CATALOG["openrouter"]["url"],
            "model": m,
            "extra_headers": {
                "HTTP-Referer": "http://localhost:8000",
                "X-Title": "Sofia",
            },
            "timeout": 60,
            "max_tokens": _token_budget(m, 160),
            "max_tokens_thinking": 2048,
            "supports_reasoning": True,
        }
    if provider == "opencode_zen":
        m = model_override or OPENCODE_ZEN_MODEL
        return {
            "api_key": OPENCODE_ZEN_API_KEY,
            "requires_key": True,
            "api_url": PROVIDER_CATALOG["opencode_zen"]["url"],
            "model": m,
            "extra_headers": None,
            "timeout": 90,
            "max_tokens": _token_budget(m, 180),
            "max_tokens_thinking": 4096,
            "supports_reasoning": True,
        }
    if provider == "nvidia":
        m = (model_override or NVIDIA_MODEL or "").strip()
        if not m or m in _DEPRECATED_NVIDIA_MODELS or m.endswith(":free"):
            m = PROVIDER_CATALOG["nvidia"]["default_model"]
        return {
            "api_key": NVIDIA_API_KEY,
            "requires_key": True,
            "api_url": PROVIDER_CATALOG["nvidia"]["url"],
            "model": m,
            "extra_headers": None,
            "timeout": 60,
            "max_tokens": _token_budget(m, 200),
            "max_tokens_thinking": 2048,
            "supports_reasoning": True,
        }
    return None


def _build_failover_candidates(primary_provider: str, primary_cfg: Optional[dict], needs_vision: bool) -> list[tuple[str, dict]]:
    """Build ordered, vision-safe failover candidates for configured providers."""
    candidates: list[tuple[str, dict]] = []
    seen: set[tuple[str, str]] = set()
    if primary_cfg:
        seen.add((primary_provider, primary_cfg["model"]))

    def _add(pid: str, model_id: Optional[str] = None):
        meta = PROVIDER_CATALOG.get(pid)
        if not meta:
            return
        if model_id is None:
            model_id = meta["default_model"]
        model_info = next((m for m in meta["models"] if m["id"] == model_id), None)
        if needs_vision and not (model_info and model_info.get("vision")):
            return
        fb_cfg = _resolve_provider_config(pid, model_override=model_id)
        if not fb_cfg:
            return
        if fb_cfg["requires_key"] and not fb_cfg["api_key"]:
            return
        key = (pid, fb_cfg["model"])
        if key in seen:
            return
        seen.add(key)
        candidates.append((pid, fb_cfg))

    if primary_provider == "groq" and not needs_vision:
        _add("groq", "openai/gpt-oss-20b")
        _add("groq", "allam-2-7b")
    elif primary_provider == "nvidia" and needs_vision:
        _add("nvidia", "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning")
    elif primary_provider == "nvidia" and not needs_vision:
        _add("nvidia", "nvidia/nemotron-3.5-lightning-30b-a3b")
        _add("nvidia", "qwen/qwen4-35b-a3b")

    if needs_vision:
        vision_order = ("nvidia", "openrouter", "opencode_zen")
        for pid in vision_order:
            meta = PROVIDER_CATALOG.get(pid, {})
            for m in meta.get("models", []):
                if m.get("vision"):
                    _add(pid, m["id"])
                    break
    else:
        for pid in ("groq", "nvidia", "openrouter", "opencode_zen"):
            if pid != primary_provider:
                _add(pid)
        if primary_provider != "pollinations":
            _add("pollinations", "openai-fast")

    active = [c for c in candidates if not _is_provider_cooling_down(c[0])]
    return active if active else candidates


@app.post("/chat", response_model=ChatResponse, dependencies=[Depends(_require_local_or_token)])
async def process_chat(req: ChatRequest):
    global _active_chat_requests, _last_activity_mono

    text = Brain.optimize(req.message or "")
    has_images = bool(req.image_base64 or req.images)
    if not text and not has_images:
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    _active_chat_requests += 1
    _last_activity_mono = time.monotonic()
    try:
        return await _process_chat_inner(req, text)
    finally:
        _active_chat_requests = max(0, _active_chat_requests - 1)
        _last_activity_mono = time.monotonic()


async def _process_chat_inner(req: ChatRequest, text: str):
    global state

    # Stage 1: Acquire lock only to prepare context and snapshot immutable inputs for LLM I/O
    async with _state_lock:
        chat_history = load_chat_history()

        if req.user_name and req.user_name.strip():
            clean_name = req.user_name.strip()
            is_placeholder = clean_name.lower() in ("user", "none", "null", "unknown")
            if not is_placeholder or not state.get("user_name"):
                state["user_name"] = "User" if is_placeholder else clean_name
                if not is_placeholder:
                    profile.profile["user_name_detected"] = clean_name
        if req.mod:
            state["mod"] = resolve_mod_key(req.mod)
        if req.gender_mode in ("girlfriend", "boyfriend"):
            state["gender_mode"] = req.gender_mode
        if req.mood_state:
            state["mood_state"] = req.mood_state
        if req.response_style:
            state["response_style"] = req.response_style

        violations = Brain.firewall_check(text) if text else []
        if violations:
            raw_fw = Brain.handle_firewall_violation(
                violations,
                gender=state.get("gender_mode", "girlfriend"),
                prefer_hinglish=Brain.is_hinglish(text),
            )
            response_text, _, _ = enforce_girlfriend_reply(raw_fw, text, state)
            if not req.is_voice_call:
                chat_history = append_to_history(chat_history, "user", text)
                append_to_history(chat_history, "assistant", response_text)
            dominant_emo = max(state["emos"].items(), key=lambda x: x[1])[0]
            emo_data = next((e for e in EMOS if e["name"] == dominant_emo), EMOS[0])
            return ChatResponse(
                response=response_text,
                intent="blocked",
                emotion=dominant_emo,
                emotion_emoji=emo_data["emoji"],
                mod=state.get("mod", "friendly"),
                affection=state.get("affection", 0),
                level=state.get("level", 1),
                xp=state.get("xp", 0),
                achievements=state.get("achievements", []),
                mode="local",
            )

        state["messages_count"] += 1

        intent = Brain.detect_intent(text)
        analysis = Brain.analyze(text, intent)

        face_emo_clean = None
        if isinstance(req.face_emotion, dict) and isinstance(req.face_emotion.get("emotion"), str):
            try:
                fconf = float(req.face_emotion.get("confidence", 0.5))
            except (TypeError, ValueError):
                fconf = 0.5
            face_emo_clean = {"emotion": req.face_emotion["emotion"].strip(), "confidence": max(0.0, min(1.0, fconf))}

        emotion_context = {
            "user_id": "default",
            "state": state,
            "intent": intent,
            "face_emotion": face_emo_clean,
        }
        deep_emotion = await emotion_engine.analyze(text, emotion_context)
        state["valence"] = deep_emotion.get("valence", state.get("valence", 0.15))
        state["arousal"] = deep_emotion.get("arousal", state.get("arousal", 0.05))

        memory_context = ""
        vm = get_vector_memory()
        if vm is not None:
            try:
                relevant = vm.retrieve_context(text, n_results=5)
                if relevant:
                    memory_context = "\n".join(f"- {m[:150]}" for m in relevant)
            except Exception:
                pass

        # Structured memory context: long-term preferences + recent episodic events
        # For information requests, also do semantic search and RAG synthesis
        sm = get_structured_memory()
        is_info_request = is_information_request(text)
        
        if sm.is_learning_enabled():
            structured_parts = []
            lt = sm.get_memories(layer="long_term", limit=8)
            for m in lt:
                structured_parts.append(f"- {m['fact']} (confidence {m['confidence']})")
            ep = sm.get_memories(layer="episodic", limit=5)
            for m in ep:
                structured_parts.append(f"- {m['fact']} ({m['emotion_tag']}, {m['created_at'][:10]})")
            if structured_parts:
                memory_context += "\nSTRUCTURED MEMORY:\n" + "\n".join(structured_parts)
            
            # RAG-enhanced retrieval for information requests
            if is_info_request:
                try:
                    rag_results = sm.search_memories(
                        query=text,
                        layer="long_term",
                        limit=5,
                        min_score=0.08,
                    )
                    if rag_results:
                        # Store RAG results for potential use in synthesis
                        state_snapshot["_rag_memories"] = rag_results
                        rag_parts = []
                        for m in rag_results:
                            rag_parts.append(f"- {m['fact']} (confidence {m['confidence']}, relevance {m['relevance_score']})")
                        memory_context += "\nRAG-RELEVANT MEMORIES:\n" + "\n".join(rag_parts)
                except Exception:
                    pass

        history_text = text or "[Shared an image]"
        prompt_history = list(chat_history) + [{
            "role": "user",
            "content": history_text,
            "timestamp": delhi_now().isoformat(),
        }]
        llm_history = list(chat_history)
        turn_epoch = _session_epoch
        state_snapshot = copy.deepcopy(state)
        companion_snapshot = copy.deepcopy(companion_profile)

        # Detect image-vision scenarios: video call or attached images
        has_images = bool(req.image_base64) or bool(req.images)
        needs_vision = bool(req.is_video_call) or has_images

        provider = req.api_provider or state.get("api_provider", DEFAULT_API_PROVIDER)

        # Auto-switch to NVIDIA Nemotron 3 Nano Omni for vision tasks if NVIDIA key is available
        if needs_vision and NVIDIA_API_KEY and provider != "nvidia":
            provider = "nvidia"
            model_override = PROVIDER_CATALOG["nvidia"]["default_model"]
        else:
            model_override = req.model

        cfg = _resolve_provider_config(provider, model_override=model_override)
        is_voice_call = bool(req.is_voice_call)
        is_video_call = bool(req.is_video_call)
        if is_video_call:
            call_text = f"[Video call: describe what you see briefly, then reply naturally in 1-2 short sentences] {text}"
        elif is_voice_call:
            call_text = f"[Phone call: reply in 1 super short natural spoken sentence, under 15 words, zero emojis] {text}"
        elif has_images and text:
            call_text = (
                "[Partner shared an image with a question or caption. Look closely at the image and answer "
                "their message accurately and naturally in character, matching their language (English or Roman Hinglish), "
                f"in 1-3 short sentences.] {text}"
            )
        elif has_images:
            call_text = (
                "[Partner sent ONLY an image with no caption or question. Look closely at the image—what is in it, "
                "the vibe, objects, text, food, outfit, selfie, scenery, meme, etc.—and decode it like an attentive partner. "
                "React naturally based on what you see: a specific compliment, curious observation, playful tease, or natural "
                "counter-question tied to a real detail in the image. 1-2 short sentences, zero generic filler like 'nice pic'.]"
            )
        else:
            call_text = text

    # Stage 2: Execute slow remote LLM network I/O outside _state_lock
    response_text = None
    mode = "local"
    llm_ok = False

    # Collect images from request for vision models
    request_images = []
    if req.image_base64:
        request_images.append(req.image_base64)
    if req.images:
        request_images.extend(req.images)

    can_call_provider = bool(cfg and (not cfg["requires_key"] or bool(cfg["api_key"])))
    is_blind_provider = bool(cfg and cfg["api_url"] == PROVIDER_CATALOG["pollinations"]["url"])
    call_retries = 1 if (is_voice_call or is_video_call) else 2
    attempt_primary = can_call_provider and not (request_images and is_blind_provider)
    if attempt_primary and _is_provider_cooling_down(provider):
        alt_check = _build_failover_candidates(provider, cfg, needs_vision=bool(request_images))
        if any(not _is_provider_cooling_down(p) for p, _ in alt_check):
            attempt_primary = False
            mode = f"local ({provider} cooldown)"
    info_req = is_information_request(text)
    if attempt_primary:
        try:
            primary_max_tokens = (
                max(cfg["max_tokens"], 900)
                if info_req
                else (max(cfg["max_tokens"], 220) if request_images else cfg["max_tokens"])
            )
            response_text = await _call_llm(
                cfg["api_key"],
                cfg["api_url"],
                cfg["model"],
                call_text,
                state_snapshot,
                llm_history,
                thinking_mode=bool(req.thinking_mode) and not is_voice_call and not is_video_call,
                user_profile=profile,
                deep_emotion=deep_emotion,
                memory_context=memory_context,
                extra_headers=cfg["extra_headers"],
                timeout=cfg["timeout"],
                max_tokens=primary_max_tokens,
                max_tokens_thinking=cfg["max_tokens_thinking"],
                supports_reasoning=cfg["supports_reasoning"],
                companion_prof=companion_snapshot,
                images=None if is_blind_provider else (request_images if request_images else None),
                max_retries=call_retries,
            )
            mode = provider
            llm_ok = bool(response_text)
            _record_provider_result(provider, ok=llm_ok, status=200 if llm_ok else None, error="" if llm_ok else "empty_reply")
        except Exception as e:
            err_status = getattr(getattr(e, "response", None), "status_code", None)
            _record_provider_result(provider, ok=False, status=err_status, error=str(e))
            logger.warning("Provider %s error: %s", provider, e)
            mode = f"local ({provider} error: {str(e)})"
    if not response_text:
        fallback_candidates = _build_failover_candidates(provider, cfg, needs_vision=bool(request_images))
        for fb_name, fb_cfg in fallback_candidates:
            try:
                fb_max_tokens = (
                    max(fb_cfg["max_tokens"], 900)
                    if info_req
                    else (max(fb_cfg["max_tokens"], 220) if request_images else fb_cfg["max_tokens"])
                )
                response_text = await _call_llm(
                    fb_cfg["api_key"],
                    fb_cfg["api_url"],
                    fb_cfg["model"],
                    call_text,
                    state_snapshot,
                    llm_history,
                    thinking_mode=False,
                    user_profile=profile,
                    deep_emotion=deep_emotion,
                    memory_context=memory_context,
                    extra_headers=fb_cfg.get("extra_headers"),
                    timeout=fb_cfg["timeout"],
                    max_tokens=fb_max_tokens,
                    supports_reasoning=fb_cfg["supports_reasoning"],
                    companion_prof=companion_snapshot,
                    images=None if fb_name == "pollinations" else (request_images if request_images else None),
                    max_retries=1,
                )
                if response_text:
                    mode = f"{fb_name} (failover)"
                    cfg = fb_cfg
                    llm_ok = True
                    _record_provider_result(fb_name, ok=True, status=200)
                    break
                _record_provider_result(fb_name, ok=False, status=200, error="empty_reply")
            except Exception as fb_err:
                fb_status = getattr(getattr(fb_err, "response", None), "status_code", None)
                _record_provider_result(fb_name, ok=False, status=fb_status, error=str(fb_err))
                logger.warning("Failover %s (%s) error: %s", fb_name, fb_cfg["model"], fb_err)

    if not response_text:
        if request_images and not is_video_call:
            mode = "vision-unavailable" if mode == "local" else mode
            response_text = (
                "Yaar, is photo ko dekh kar reply karne ke liye Settings me ek vision provider (NVIDIA / OpenRouter / Groq) connect kar do — abhi image read nahi ho pa rahi."
                if (not text or Brain.is_hinglish(text))
                else "I can't read this photo right now—connect a vision provider (NVIDIA, OpenRouter, or Groq) in Settings so I can see and answer properly."
            )
        else:
            response_text = Brain.build_contextual_response(
                text, analysis, intent, state_snapshot, prompt_history,
                user_profile=profile, deep_emotion=deep_emotion, memory_context=memory_context,
                learner=sleep_consolidator,
            )

    enforced_reply, harness_report, needs_rewrite = enforce_girlfriend_reply(response_text, text, state_snapshot)
    if needs_rewrite and llm_ok and cfg:
        logger.info("Harness flagged draft (%s); running 1-shot Indian partner rewrite.", harness_report.get("reason"))
        try:
            gender_hint = (
                "Use strictly FEMININE Hindi/Hinglish self-verbs (karti/rehti/uthti/rahi)."
                if state_snapshot.get("gender_mode", "girlfriend") == "girlfriend"
                else "Use strictly MASCULINE Hindi/Hinglish self-verbs (karta/rehta/raha)."
            )
            information_rewrite_guidance = (
                "Answer the information request directly. Preserve the useful "
                "facts, explanation, steps, code, and Markdown structure. "
                "Do not compress the answer into one or two sentences."
                if is_information_request(text)
                else "For casual chat, use one or two natural sentences. "
                     "Do not force a long explanation."
            )
            rewritten = await _call_llm(
                cfg["api_key"],
                cfg["api_url"],
                cfg["model"],
                call_text,
                state_snapshot,
                llm_history,
                thinking_mode=False,
                user_profile=profile,
                deep_emotion=deep_emotion,
                memory_context=memory_context,
                extra_headers=cfg["extra_headers"],
                timeout=cfg["timeout"],
                max_tokens=(
                    max(cfg["max_tokens"], 900)
                    if is_information_request(text)
                    else (
                        min(cfg["max_tokens"], 220)
                        if cfg["max_tokens"] <= 240
                        else cfg["max_tokens"]
                    )
                ),
                max_tokens_thinking=360,
                supports_reasoning=cfg["supports_reasoning"],
                companion_prof=companion_snapshot,
                rewrite_feedback=(
                    f"Draft failed check ({harness_report.get('reason')}). "
                    f"Rewrite only the parts that need correction. "
                    f"Match the partner's language. "
                    f"{information_rewrite_guidance} "
                    f"{gender_hint} Avoid AI and anime clichés."
                ),
                images=None if cfg["api_url"] == PROVIDER_CATALOG["pollinations"]["url"] else (request_images if request_images else None),
            )
            if rewritten:
                enforced_reply, _, _ = enforce_girlfriend_reply(rewritten, text, state_snapshot)
        except Exception as e:
            logger.warning("Harness rewrite failed: %s", e)

    response_text = enforced_reply

    # Stage 3: Re-acquire lock briefly to commit history, profile, emotion state, and telemetry
    async with _state_lock:
        if turn_epoch != _session_epoch:
            # Session was reset while LLM network I/O was in flight; return clean reply without mutating freshly reset state.
            dominant_emo = max(state["emos"].items(), key=lambda x: x[1])[0]
            emo_data = next((e for e in EMOS if e["name"] == dominant_emo), EMOS[0])
            return ChatResponse(
                response=response_text,
                intent=intent,
                emotion=dominant_emo,
                emotion_emoji=emo_data["emoji"],
                mod=state.get("mod", "friendly"),
                affection=state.get("affection", 0),
                level=state.get("level", 1),
                xp=state.get("xp", 0),
                achievements=state.get("achievements", []),
                mode=mode,
            )

        final_report = evaluate_reply(response_text, text, state.get("mod", "friendly"), state.get("gender_mode", "girlfriend"))
        log_harness_event({
            "suite": "runtime",
            "mode": mode,
            "mod": state.get("mod", "friendly"),
            "gender_mode": state.get("gender_mode", "girlfriend"),
            "strategy": (deep_emotion or {}).get("strategy"),
            "input": text[:160],
            "reply": response_text[:200],
            **final_report,
        })
        logger.info("Chat [%s/%s] score=%.2f passed=%s", mode, state.get("mod"), final_report.get("score", 0.0), final_report.get("passed"))

        if not is_voice_call:
            latest_history = load_chat_history()
            latest_history = append_to_history(latest_history, "user", history_text)
            append_to_history(latest_history, "assistant", response_text)
        if text:
            profile.update_from_message(text, intent, state)

        if intent in ("love", "affection", "compliment", "praise", "gift", "flirty"):
            state["affection"] = min(10000, state["affection"] + random.randint(3, 8))
        elif intent in ("angry", "insult"):
            state["affection"] = max(0, state["affection"] - random.randint(2, 5))
        else:
            state["affection"] = min(10000, state["affection"] + random.randint(1, 3))

        state = update_emos(state, intent)
        if isinstance(req.face_emotion, dict) and isinstance(req.face_emotion.get("emotion"), str):
            mapped_face = FER_TO_COMPANION.get(req.face_emotion["emotion"].strip().lower(), "neutral")
            if mapped_face in state.get("emos", {}):
                state["emos"][mapped_face] = min(100, state["emos"][mapped_face] + 10)

        state, leveled_up = add_xp(state)
        state, _ = check_streak(state)
        state, new_achievements = check_achievements(state)
        state = add_memory(state, text, response_text)
        sleep_consolidator.record_episode(
            user_text=text,
            ai_reply=response_text,
            intent=intent,
            valence=state.get("valence", 0.15),
            arousal=state.get("arousal", 0.05),
            is_hinglish=bool(analysis.get("is_hinglish")),
            mod=state.get("mod", "friendly"),
            gender=state.get("gender_mode", "girlfriend"),
            rewrote=bool(needs_rewrite),
            face_emotion=face_emo_clean,
        )

        if vm is not None:
            try:
                emotion_tag = deep_emotion.get("primary", "neutral") if deep_emotion else "neutral"
                importance = 0.6 if intent in ("love", "sad", "angry", "compliment", "flirty") else 0.4
                vm.add_memory(
                    user_text=text,
                    ai_response=response_text,
                    emotion_tag=emotion_tag,
                    importance=importance,
                )
            except Exception:
                pass

        # Structured memory: save typed, confidence-scoped records (never auto-promote
        # emotional-support statements to long-term facts).
        try:
            sm = get_structured_memory()
            if sm.is_learning_enabled() and text:
                from harness.evaluator import _SAD_USER_RE
                is_emotional_support = bool(_SAD_USER_RE.search(text))
                is_info_request = is_information_request(text)
                is_preference = bool(
                    re.search(r"\b(?:i|we|i'm|i am|mujhe|mjhe)\s+(?:really\s+)?(?:love|like|enjoy|adore|am\s+(?:into|fond\s+of)|pasand\s+hai)\s+", text or "", re.I)
                    or re.search(r"\b(?:i|we|i'm|i am|mujhe|mjhe)\s+(?:really\s+)?(?:hate|dislike|detest|can'?t\s+stand|don'?t\s+like)\s+", text or "", re.I)
                )

                if is_emotional_support:
                    sm.add_memory(
                        text,
                        type="emotional_support",
                        category="emotional_support",
                        confidence=0.5,
                        source="explicit_conversation",
                        layer=None,  # auto-derived -> short_term or episodic (never long_term)
                        importance=0.5,
                        emotion_tag=(deep_emotion or {}).get("primary", "neutral") if deep_emotion else "neutral",
                        valence=state.get("valence", 0.15),
                    )
                elif is_preference:
                    sm.add_memory(
                        text,
                        type="user_preference",
                        category=_extract_category_for_structured(text),
                        confidence=0.7,
                        source="explicit_conversation",
                        layer="long_term",
                        importance=0.7,
                        emotion_tag=(deep_emotion or {}).get("primary", "neutral") if deep_emotion else "neutral",
                        valence=state.get("valence", 0.15),
                    )
                elif is_info_request:
                    sm.add_memory(
                        text,
                        type="conversation_fact",
                        category=_extract_category_for_structured(text),
                        confidence=0.7,
                        source="explicit_conversation",
                        layer="long_term",
                        importance=0.5,
                        emotion_tag=(deep_emotion or {}).get("primary", "neutral") if deep_emotion else "neutral",
                        valence=state.get("valence", 0.15),
                    )
                else:
                    sm.add_memory(
                        text,
                        type="conversation_fact",
                        category="other",
                        confidence=0.4,
                        source="observed_behavior",
                        layer="short_term",
                        importance=0.3,
                    )
        except Exception:
            pass

        if new_achievements:
            logger.info("Unlocked achievements: %s", new_achievements)
        if leveled_up:
            logger.info("Leveled up to level %s", state.get("level", 1))

        save_state(state)

        dominant_emo = max(state["emos"].items(), key=lambda x: x[1])[0]
        emo_data = next((e for e in EMOS if e["name"] == dominant_emo), EMOS[0])

        return ChatResponse(
            response=response_text,
            intent=intent,
            emotion=dominant_emo,
            emotion_emoji=emo_data["emoji"],
            mod=state.get("mod", "friendly"),
            affection=state.get("affection", 0),
            level=state.get("level", 1),
            xp=state.get("xp", 0),
            achievements=state.get("achievements", []),
            mode=mode,
        )


_GIFT_EMOJI_MAP = {
    "🌸": "flower",
    "💖": "heart",
    "💍": "ring",
    "🍫": "chocolate",
    "🧸": "teddy",
    "⭐": "star",
    "🌙": "moon",
    "💎": "crystal",
    "🌹": "rose",
    "💌": "letter",
}


@app.post("/gift", response_model=GiftResponse, dependencies=[Depends(_require_local_or_token)])
async def give_gift(req: GiftRequest):
    global state
    gift_values = {
        "flower": (15, "🌸"),
        "heart": (25, "💖"),
        "ring": (50, "💍"),
        "chocolate": (20, "🍫"),
        "teddy": (30, "🧸"),
        "star": (40, "⭐"),
        "moon": (35, "🌙"),
        "crystal": (45, "💎"),
        "rose": (20, "🌹"),
        "letter": (25, "💌"),
    }

    raw_gt = (req.gift_type or "").strip()
    gt = _GIFT_EMOJI_MAP.get(raw_gt, raw_gt.lower())
    if gt not in gift_values:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid gift_type '{req.gift_type}'. Choose from: {', '.join(gift_values.keys())}",
        )

    value, emoji = gift_values[gt]
    value += random.randint(-5, 5)

    async with _state_lock:
        state["affection"] = min(10000, state["affection"] + value)

        # Use resolved mod key to get gift templates
        mod_key = resolve_mod_key(state.get("mod", "pyaari"))
        gift_entry = R.get(state.get("gender_mode", "girlfriend"), {}).get(mod_key, {}).get("gift", {})
        gift_responses = gift_entry.get("hi", []) + gift_entry.get("en", []) if isinstance(gift_entry, dict) else (gift_entry or [])
        if not gift_responses:
            gift_responses = ["Arre ye mere liye?! 🥺❤️"]
        response_text = f"{emoji} {random.choice(gift_responses).replace('{name}', Brain._resolve_pet_name(state, profile))}"

        special = False
        if req.message:
            special = True

        if state["affection"] > 5000 and random.random() < 0.2:
            if state.get("gender_mode") == "boyfriend":
                special_responses = [
                    "💞 Tum itna pyaar karti ho na, sach me dil bhar aata hai.",
                    "Har chhoti cheez jo tum mere liye karti ho bohot special lagti hai ❤️",
                ]
            else:
                special_responses = [
                    "💞 Tum itna pyaar karte ho na, sach me dil bhar aata hai.",
                    "Har chhoti cheez jo tum mere liye karte ho bohot special lagti hai ❤️",
                ]
            response_text += " " + random.choice(special_responses)
            special = True

        state, _ = check_achievements(state)
        save_state(state)
        new_affection = state["affection"]

    return GiftResponse(
        response=response_text,
        affection_gained=value,
        new_affection=new_affection,
        special=special,
    )


@app.post("/reset", dependencies=[Depends(_require_local_or_token)])
async def reset_state():
    global state, companion_profile, _session_epoch
    async with _state_lock:
        _session_epoch += 1
        state = default_state()
        state["api_provider"] = DEFAULT_API_PROVIDER
        save_state(state)
        save_chat_history([])
        profile.clear()
        emotion_engine.clear()
        sleep_consolidator.forget_all()
        companion_profile = default_companion_profile()
        save_companion_profile(companion_profile)
        vm = get_vector_memory()
        if hasattr(vm, "clear"):
            try:
                vm.clear()
            except Exception:
                pass
    return {"status": "reset", "message": "Neural core has been reset."}


@app.get("/brain/status", dependencies=[Depends(_require_local_or_token)])
async def get_brain_status():
    """Return NeuralTraitMLP parameters, learned traits, belief revisions, and episode buffer stats."""
    async with _state_lock:
        data = sleep_consolidator.status()
        data["active_requests"] = _active_chat_requests
        data["idle_seconds"] = round(max(0.0, time.monotonic() - _last_activity_mono), 1)
    return data


@app.post("/brain/consolidate", dependencies=[Depends(_require_local_or_token)])
async def trigger_brain_consolidation():
    """Run an immediate background-style consolidation pass safely outside active chat turns."""
    if _active_chat_requests > 0:
        return {"status": "deferred", "reason": "active chat turn in progress"}
    snap_epoch = _session_epoch
    async with _state_lock:
        result = await asyncio.to_thread(
            sleep_consolidator.consolidate,
            user_profile=profile,
            abort_check=lambda: _active_chat_requests > 0 or snap_epoch != _session_epoch,
        )
    return result


@app.post("/brain/forget", dependencies=[Depends(_require_local_or_token)])
async def forget_brain_memory():
    """Right-to-Forget wipe of episodic replay buffer, neural weights, and consolidated traits."""
    async with _state_lock:
        sleep_consolidator.forget_all()
    return {"status": "forgotten", "brain": sleep_consolidator.status()}


@app.post("/settings", dependencies=[Depends(_require_local_or_token)])
async def update_settings(settings: SettingsModel):
    global GROQ_API_KEY, GROQ_MODEL
    global OPENROUTER_API_KEY, OPENROUTER_MODEL
    global OPENCODE_ZEN_API_KEY, OPENCODE_ZEN_MODEL
    global POLLINATIONS_MODEL
    global NVIDIA_API_KEY, NVIDIA_MODEL

    env_updates = {}
    async with _state_lock:
        if settings.mod:
            resolved_mod = resolve_mod_key(settings.mod)
            if settings.mod in MODS or resolved_mod != "friendly" or settings.mod.lower() in ("pyaari", "warm", "friendly"):
                state["mod"] = resolved_mod
            else:
                raise HTTPException(status_code=400, detail=f"Invalid mod. Choose from: {', '.join(MODS.keys())}")

        if settings.user_name:
            state["user_name"] = settings.user_name
            if settings.user_name.strip().lower() not in ("user", ""):
                profile.profile["user_name_detected"] = settings.user_name.strip()
                profile.save_profile()

        if settings.groq_key is not None:
            GROQ_API_KEY = settings.groq_key.strip()
            if GROQ_API_KEY:
                os.environ["GROQ_API_KEY"] = GROQ_API_KEY
            else:
                os.environ.pop("GROQ_API_KEY", None)
            env_updates["GROQ_API_KEY"] = GROQ_API_KEY

        if settings.groq_model and settings.groq_model.strip():
            GROQ_MODEL = settings.groq_model.strip()
            os.environ["GROQ_MODEL"] = GROQ_MODEL
            env_updates["GROQ_MODEL"] = GROQ_MODEL

        if settings.gender_mode:
            if settings.gender_mode in ("girlfriend", "boyfriend"):
                state["gender_mode"] = settings.gender_mode
            else:
                raise HTTPException(status_code=400, detail="Invalid gender mode. Choose from: girlfriend, boyfriend")

        if settings.mood_state and settings.mood_state.strip():
            state["mood_state"] = settings.mood_state.strip()

        if settings.response_style and settings.response_style.strip():
            state["response_style"] = settings.response_style.strip()

        if settings.api_provider:
            if settings.api_provider in PROVIDER_CATALOG:
                state["api_provider"] = settings.api_provider
                os.environ["API_PROVIDER"] = settings.api_provider
                env_updates["API_PROVIDER"] = settings.api_provider
            else:
                raise HTTPException(
                    status_code=400,
                    detail=f"Invalid API provider. Choose from: {', '.join(PROVIDER_CATALOG.keys())}",
                )

        if settings.thinking_mode is not None:
            state["thinking_mode"] = settings.thinking_mode

        if settings.openrouter_key is not None:
            OPENROUTER_API_KEY = settings.openrouter_key.strip()
            if OPENROUTER_API_KEY:
                os.environ["OPENROUTER_API_KEY"] = OPENROUTER_API_KEY
            else:
                os.environ.pop("OPENROUTER_API_KEY", None)
            env_updates["OPENROUTER_API_KEY"] = OPENROUTER_API_KEY

        if settings.openrouter_model and settings.openrouter_model.strip():
            OPENROUTER_MODEL = settings.openrouter_model.strip()
            os.environ["OPENROUTER_MODEL"] = OPENROUTER_MODEL
            env_updates["OPENROUTER_MODEL"] = OPENROUTER_MODEL

        if settings.opencode_zen_key is not None:
            OPENCODE_ZEN_API_KEY = settings.opencode_zen_key.strip()
            if OPENCODE_ZEN_API_KEY:
                os.environ["OPENCODE_ZEN_API_KEY"] = OPENCODE_ZEN_API_KEY
            else:
                os.environ.pop("OPENCODE_ZEN_API_KEY", None)
            env_updates["OPENCODE_ZEN_API_KEY"] = OPENCODE_ZEN_API_KEY

        if settings.opencode_zen_model and settings.opencode_zen_model.strip():
            OPENCODE_ZEN_MODEL = settings.opencode_zen_model.strip()
            os.environ["OPENCODE_ZEN_MODEL"] = OPENCODE_ZEN_MODEL
            env_updates["OPENCODE_ZEN_MODEL"] = OPENCODE_ZEN_MODEL

        if settings.pollinations_model and settings.pollinations_model.strip():
            POLLINATIONS_MODEL = settings.pollinations_model.strip()
            os.environ["POLLINATIONS_MODEL"] = POLLINATIONS_MODEL
            env_updates["POLLINATIONS_MODEL"] = POLLINATIONS_MODEL

        if settings.nvidia_key is not None:
            NVIDIA_API_KEY = settings.nvidia_key.strip()
            if NVIDIA_API_KEY:
                os.environ["NVIDIA_API_KEY"] = NVIDIA_API_KEY
            else:
                os.environ.pop("NVIDIA_API_KEY", None)
            env_updates["NVIDIA_API_KEY"] = NVIDIA_API_KEY

        if settings.nvidia_model and settings.nvidia_model.strip():
            NVIDIA_MODEL = settings.nvidia_model.strip()
            os.environ["NVIDIA_MODEL"] = NVIDIA_MODEL
            env_updates["NVIDIA_MODEL"] = NVIDIA_MODEL

        save_state(state)
        _save_dotenv(env_updates)

    return {
        "status": "updated",
        "mod": state["mod"],
        "user_name": state["user_name"],
        "gender_mode": state.get("gender_mode"),
        "api_provider": state.get("api_provider", DEFAULT_API_PROVIDER),
    }


@app.get("/history", dependencies=[Depends(_require_local_or_token)])
async def get_history():
    """Return the persisted chat history (last 100 messages)."""
    history = load_chat_history()
    return {"history": history[-100:]}


# ─── User & Companion Profile Endpoints ─────────────────────────
class ProfileUpdateRequest(BaseModel):
    category: str
    value: str


@app.get("/profile", dependencies=[Depends(_require_local_or_token)])
async def get_profile():
    return profile.profile


@app.post("/profile/update", dependencies=[Depends(_require_local_or_token)])
async def update_profile(req: ProfileUpdateRequest):
    cat = req.category
    val = req.value.strip()
    if not val:
        raise HTTPException(status_code=400, detail="Value cannot be empty")

    async with _state_lock:
        p = profile.profile
        if cat == "user_name":
            p["user_name_detected"] = val
        elif cat in ("interests", "likes", "dislikes", "personality_notes"):
            if val not in p[cat]:
                p[cat].append(val)
        else:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid category: {cat}. Choose from: interests, likes, dislikes, personality_notes, user_name",
            )

        profile.save_profile()
    return {"status": "updated", "category": cat, "value": val, "profile": p}


@app.get("/profile/summary", dependencies=[Depends(_require_local_or_token)])
async def get_profile_summary():
    return {
        "summary": profile.summarize(),
        "insight_count": profile.get_insight_count(),
    }


class ProfileMeUpdate(BaseModel):
    user_name: Optional[str] = None
    bio: Optional[str] = None
    interests: Optional[list[str]] = None
    likes: Optional[list[str]] = None
    dislikes: Optional[list[str]] = None


class CompanionProfileUpdate(BaseModel):
    name: Optional[str] = None
    bio: Optional[str] = None
    greeting: Optional[str] = None
    avatar: Optional[str] = None
    personality_tags: Optional[list[str]] = None


@app.get("/profile/me", dependencies=[Depends(_require_local_or_token)])
async def get_my_profile():
    p = profile.profile
    return {
        "user": {
            "user_name": p.get("user_name_detected") or "",
            "bio": p.get("bio", ""),
            "interests": p.get("interests", []),
            "likes": p.get("likes", []),
            "dislikes": p.get("dislikes", []),
        },
        "companion": companion_profile,
    }


@app.put("/profile/me", dependencies=[Depends(_require_local_or_token)])
async def update_my_profile(req: ProfileMeUpdate):
    async with _state_lock:
        p = profile.profile
        if req.user_name is not None:
            clean_u = req.user_name.strip()
            p["user_name_detected"] = clean_u or None
            state["user_name"] = clean_u if clean_u else "User"
            save_state(state)
        if req.bio is not None:
            p["bio"] = req.bio
        if req.interests is not None:
            p["interests"] = req.interests
        if req.likes is not None:
            p["likes"] = req.likes
        if req.dislikes is not None:
            p["dislikes"] = req.dislikes
        profile.save_profile()
    return {"status": "updated", "profile": p}


@app.put("/profile/companion", dependencies=[Depends(_require_local_or_token)])
async def update_companion_profile(req: CompanionProfileUpdate):
    if req.avatar is not None:
        av = req.avatar.strip()
        valid_avatar = (
            av in ("", "sofia_icon.png", "/sofia_icon.png", "sofia_avatar.jpg", "/sofia_avatar.jpg")
            or av.startswith("/uploads/")
            or bool(re.match(r"^data:image/(?:jpeg|jpg|png|webp|gif);base64,", av, re.I))
        )
        if not valid_avatar:
            raise HTTPException(status_code=400, detail="Invalid avatar URL format")

    async with _state_lock:
        if req.name is not None:
            companion_profile["name"] = req.name.strip() or companion_profile.get("name", "Sofia")
        if req.bio is not None:
            companion_profile["bio"] = req.bio.strip()
        if req.greeting is not None:
            companion_profile["greeting"] = req.greeting.strip()
        if req.avatar is not None:
            companion_profile["avatar"] = req.avatar.strip() or "sofia_icon.png"
        if req.personality_tags is not None:
            companion_profile["personality_tags"] = req.personality_tags
        save_companion_profile(companion_profile)
    return {"status": "updated", "companion": companion_profile}


@app.post("/profile/avatar", dependencies=[Depends(_require_local_or_token)])
async def upload_avatar(file: UploadFile = File(...)):
    ext = os.path.splitext(file.filename or "avatar.jpg")[1].lower() or ".jpg"
    if ext not in _ALLOWED_AVATAR_TYPES:
        raise HTTPException(status_code=400, detail="Only JPG, PNG, or WebP images are allowed")
    content = await file.read(_MAX_AVATAR_BYTES + 1)
    if not content:
        raise HTTPException(status_code=400, detail="Empty upload")
    if len(content) > _MAX_AVATAR_BYTES:
        raise HTTPException(status_code=413, detail="Avatar must be 2 MB or smaller")
    if not _is_valid_image_bytes(content, ext):
        raise HTTPException(status_code=400, detail="File contents do not match a valid image")

    os.makedirs(UPLOAD_DIR, exist_ok=True)
    dest = os.path.join(UPLOAD_DIR, f"avatar{ext}")
    with open(dest, "wb") as f:
        f.write(content)
    async with _state_lock:
        companion_profile["avatar"] = f"/uploads/avatar{ext}"
        save_companion_profile(companion_profile)
    return {"avatar_url": companion_profile["avatar"]}


# ─── Structured Memory Controls ───────────────────────────────────

class MemoryRecordRequest(BaseModel):
    fact: str
    type: Optional[str] = "conversation_fact"
    category: Optional[str] = None
    confidence: Optional[float] = 0.5
    source: Optional[str] = "observed_behavior"
    layer: Optional[str] = None
    importance: Optional[float] = 0.5
    emotion_tag: Optional[str] = "neutral"
    valence: Optional[float] = 0.0


class MemoryUpdateRequest(BaseModel):
    fact: Optional[str] = None
    type: Optional[str] = None
    category: Optional[str] = None
    confidence: Optional[float] = None
    importance: Optional[float] = None
    emotion_tag: Optional[str] = None
    valence: Optional[float] = None


class MemoryMoveRequest(BaseModel):
    layer: str


class MemoryQueryRequest(BaseModel):
    query: str
    layer: Optional[str] = None
    type: Optional[str] = None
    category: Optional[str] = None
    limit: Optional[int] = 10
    min_score: Optional[float] = 0.05
    synthesize: Optional[bool] = True


@app.get("/memory", dependencies=[Depends(_require_local_or_token)])
async def list_memories(
    layer: Optional[str] = None,
    type: Optional[str] = None,
    category: Optional[str] = None,
    limit: Optional[int] = 50,
):
    """List structured memories with optional layer/type/category filters."""
    sm = get_structured_memory()
    return {
        "memories": sm.get_memories(layer=layer, type=type, category=category, limit=limit),
        "count": sm.count(),
        "learning_enabled": sm.is_learning_enabled(),
    }


@app.post("/memory/query", dependencies=[Depends(_require_local_or_token)])
async def query_memory(req: MemoryQueryRequest):
    """Semantic search over structured memories with optional RAG synthesis.
    
    Returns relevant memories ranked by keyword relevance. If synthesize=True,
    also returns an LLM-synthesized answer with citations.
    """
    sm = get_structured_memory()
    results = sm.search_memories(
        query=req.query,
        layer=req.layer,
        type=req.type,
        category=req.category,
        limit=req.limit,
        min_score=req.min_score,
    )
    
    response = {
        "query": req.query,
        "memories": results,
        "count": len(results),
    }
    
    if req.synthesize and results:
        synthesized = await _synthesize_rag_answer(
            query=req.query,
            memories=results,
            state=state,
            companion_profile=companion_profile,
        )
        response["synthesized_answer"] = synthesized
    
    return response


# Static memory routes must be registered BEFORE /memory/{memory_id} so FastAPI
# matches them correctly (route order matters).
@app.get("/memory/layers", dependencies=[Depends(_require_local_or_token)])
async def memory_layers():
    """Return per-layer counts and type/category breakdowns."""
    sm = get_structured_memory()
    return sm.layer_summary()


@app.post("/memory/learning/disable", dependencies=[Depends(_require_local_or_token)])
async def disable_memory_learning():
    """Disable automatic memory learning."""
    sm = get_structured_memory()
    sm.set_learning_enabled(False)
    return {"status": "disabled", "learning_enabled": False}


@app.post("/memory/learning/enable", dependencies=[Depends(_require_local_or_token)])
async def enable_memory_learning():
    """Enable automatic memory learning."""
    sm = get_structured_memory()
    sm.set_learning_enabled(True)
    return {"status": "enabled", "learning_enabled": True}


@app.get("/memory/learning/status", dependencies=[Depends(_require_local_or_token)])
async def memory_learning_status():
    """Check whether automatic memory learning is enabled."""
    sm = get_structured_memory()
    return {"learning_enabled": sm.is_learning_enabled()}


@app.post("/memory/clear", dependencies=[Depends(_require_local_or_token)])
async def clear_all_memories(layer: Optional[str] = None):
    """Clear all structured memories, or a single layer if specified."""
    sm = get_structured_memory()
    if layer:
        removed = sm.clear_layer(layer)
    else:
        removed = sm.clear_all()
    return {"status": "cleared", "layer": layer or "all", "removed": removed}


@app.get("/memory/{memory_id}", dependencies=[Depends(_require_local_or_token)])
async def get_memory_endpoint(memory_id: str):
    """Get a single structured memory record by id."""
    sm = get_structured_memory()
    rec = sm.get_memory(memory_id)
    if rec is None:
        raise HTTPException(status_code=404, detail="Memory not found")
    return rec


@app.post("/memory", dependencies=[Depends(_require_local_or_token)])
async def add_memory_endpoint(req: MemoryRecordRequest):
    """Add a structured memory record."""
    sm = get_structured_memory()
    mem_id = sm.add_memory(
        req.fact,
        type=req.type,
        category=req.category,
        confidence=req.confidence,
        source=req.source,
        layer=req.layer,
        importance=req.importance,
        emotion_tag=req.emotion_tag,
        valence=req.valence,
    )
    if mem_id is None:
        return {"status": "skipped", "reason": "learning disabled or below persistence threshold"}
    return {"status": "added", "id": mem_id}


@app.put("/memory/{memory_id}", dependencies=[Depends(_require_local_or_token)])
async def update_memory_endpoint(memory_id: str, req: MemoryUpdateRequest):
    """Edit an existing structured memory record."""
    sm = get_structured_memory()
    ok = sm.update_memory(
        memory_id,
        fact=req.fact,
        type=req.type,
        category=req.category,
        confidence=req.confidence,
        importance=req.importance,
        emotion_tag=req.emotion_tag,
        valence=req.valence,
    )
    if not ok:
        raise HTTPException(status_code=404, detail="Memory not found")
    return {"status": "updated", "id": memory_id}


@app.delete("/memory/{memory_id}", dependencies=[Depends(_require_local_or_token)])
async def delete_memory_endpoint(memory_id: str):
    """Delete a structured memory record."""
    sm = get_structured_memory()
    if not sm.delete_memory(memory_id):
        raise HTTPException(status_code=404, detail="Memory not found")
    return {"status": "deleted", "id": memory_id}


@app.post("/memory/forget/{memory_id}", dependencies=[Depends(_require_local_or_token)])
async def forget_memory_endpoint(memory_id: str):
    """Forget an individual detail (right-to-forget for a single memory)."""
    sm = get_structured_memory()
    if not sm.forget_memory(memory_id):
        raise HTTPException(status_code=404, detail="Memory not found")
    return {"status": "forgotten", "id": memory_id}


@app.post("/memory/move/{memory_id}", dependencies=[Depends(_require_local_or_token)])
async def move_memory_endpoint(memory_id: str, req: MemoryMoveRequest):
    """Move a memory record between layers (short_term, long_term, episodic)."""
    sm = get_structured_memory()
    if not sm.move_memory(memory_id, req.layer):
        raise HTTPException(status_code=400, detail="Could not move memory (invalid id or layer)")
    return {"status": "moved", "id": memory_id, "layer": req.layer}


# ─── Shared LLM Integration ─────────────────────────────────────
async def _call_llm(
    api_key, api_url, model,
    text, state_data, chat_history,
    *,
    thinking_mode=False,
    user_profile=None,
    deep_emotion=None,
    memory_context="",
    extra_headers=None,
    timeout=60,
    temperature=0.85,
    max_tokens=768,
    max_tokens_thinking=2048,
    supports_reasoning=True,
    companion_prof=None,
    rewrite_feedback="",
    images=None,
    max_retries=2,
):
    """Shared LLM call — builds conversation context, sends request, returns response."""
    brain = Brain()
    sys_prompt = brain.get_sys_prompt(
        state_data,
        thinking_mode=thinking_mode,
        user_profile=user_profile,
        deep_emotion=deep_emotion,
        memory_context=memory_context,
        companion_profile=companion_prof,
        rewrite_feedback=rewrite_feedback,
        learned_hint=sleep_consolidator.summarize_for_prompt(),
    )

    headers = {"Content-Type": "application/json"}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    if extra_headers:
        headers.update(extra_headers)

    messages = [{"role": "system", "content": sys_prompt}]

    # Anchor tone with few-shot girlfriend texting turns when conversation is early
    if not chat_history or len(chat_history) < 8:
        messages.extend(
            build_girlfriend_few_shot(
                gender=state_data.get("gender_mode", "girlfriend"),
                mod=state_data.get("mod", "friendly"),
            )
        )

    if chat_history:
        recent = chat_history[-40:]
        for entry in recent:
            role = "user" if entry["role"] == "user" else "assistant"
            messages.append({"role": role, "content": entry["content"]})
    else:
        for mem in state_data.get("memories", [])[-8:]:
            messages.append({"role": "user", "content": mem["user"]})
            messages.append({"role": "assistant", "content": mem["ai"]})

    # Build user message with images if provided (for vision models)
    user_content = text
    if images:
        # OpenAI-compatible vision format: list of content parts
        content_parts = [{"type": "text", "text": text}]
        for img_b64 in images:
            if not isinstance(img_b64, str) or not img_b64:
                continue
            # Ensure base64 has data URL prefix
            if not img_b64.startswith("data:image"):
                img_b64 = f"data:image/jpeg;base64,{img_b64}"
            content_parts.append({
                "type": "image_url",
                "image_url": {"url": img_b64, "detail": "auto"}
            })
        if len(content_parts) > 1:
            user_content = content_parts

    last_entry = chat_history[-1] if chat_history else None
    if not last_entry or last_entry.get("content") != text:
        messages.append({"role": "user", "content": user_content})
    elif user_content != text and messages and messages[-1].get("role") == "user":
        messages[-1]["content"] = user_content

    payload = {
        "model": model,
        "messages": messages,
        "temperature": 0.7 if thinking_mode else temperature,
        "max_tokens": max_tokens_thinking if thinking_mode else max_tokens,
    }
    # Only add top_p for providers that support it (Pollinations may not)
    if "integrate.api.nvidia.com" in api_url or "api.groq.com" in api_url or "openrouter.ai" in api_url:
        payload["top_p"] = 0.9

    if supports_reasoning and "integrate.api.nvidia.com" in api_url and re.search(r"nemotron-3|reasoning|qwen4", model or "", flags=re.I):
        payload["chat_template_kwargs"] = {"enable_thinking": bool(thinking_mode)}
    elif supports_reasoning and thinking_mode and ("openrouter" in api_url or "opencode" in api_url):
        payload["reasoning"] = {"enabled": True}

    def _extract_choice(data_obj):
        choices = data_obj.get("choices") if isinstance(data_obj, dict) else None
        if not isinstance(choices, list) or not choices:
            return "", ""
        msg = choices[0].get("message") if isinstance(choices[0], dict) else None
        if not isinstance(msg, dict):
            return "", ""
        txt = (msg.get("content") or "").strip()
        rsn = (msg.get("reasoning") or msg.get("reasoning_content") or "").strip()
        think_match = re.search(r"<think>([\s\S]*?)</think>", txt, flags=re.I)
        if think_match:
            if not rsn:
                rsn = think_match.group(1).strip()
            txt = re.sub(r"<think>[\s\S]*?</think>", "", txt, flags=re.I).strip()
        txt = re.sub(r"<think>[\s\S]*$", "", txt, flags=re.I).strip()
        return txt, rsn

    response = await _post_json_with_retry(
        api_url,
        headers,
        payload,
        timeout,
        max_retries=max_retries,
        base_delay=0.6,
    )
    response.raise_for_status()
    data = response.json()
    content, reasoning = _extract_choice(data)

    # Reasoning-model empty-content recovery: retry once without thinking enabled.
    if not content and reasoning:
        retry_payload = dict(payload)
        retry_payload["max_tokens"] = max(int(payload.get("max_tokens") or 200), 420)
        if "integrate.api.nvidia.com" in api_url and re.search(r"nemotron-3|reasoning|qwen4", model or "", flags=re.I):
            retry_payload["chat_template_kwargs"] = {"enable_thinking": False}
        else:
            retry_payload.pop("reasoning", None)
        retry_resp = await _post_json_with_retry(
            api_url,
            headers,
            retry_payload,
            timeout,
            max_retries=0,
        )
        retry_resp.raise_for_status()
        retry_content, _ = _extract_choice(retry_resp.json())
        if retry_content:
            content = retry_content

    if thinking_mode and reasoning and content:
        content = f"[Thinking: {reasoning}]\n\n{content}"
    return content


async def _synthesize_rag_answer(
    query: str,
    memories: list,
    state: dict,
    companion_profile: dict,
) -> dict:
    """Synthesize an answer from retrieved memories with citations.
    
    Uses the current active provider to generate a cited answer.
    """
    if not memories:
        return {"answer": "I don't have any relevant memories for that.", "citations": []}
    
    # Build memory context with citations
    memory_lines = []
    citations = []
    for i, mem in enumerate(memories, 1):
        fact = mem.get("fact", "")
        created = mem.get("created_at", "")[:10]  # Just date
        category = mem.get("category", "other")
        mem_type = mem.get("type", "conversation_fact")
        confidence = mem.get("confidence", 0.5)
        score = mem.get("relevance_score", 0.0)
        
        citation_id = f"[{i}]"
        memory_lines.append(f"{citation_id} {fact} (from {category} memory, {created}, confidence {confidence:.0%}, relevance {score:.0%})")
        citations.append({
            "id": i,
            "memory_id": mem.get("id"),
            "fact": fact[:200],
            "category": category,
            "type": mem_type,
            "date": created,
            "confidence": confidence,
            "relevance": score,
        })
    
    memory_context = "\n".join(memory_lines)
    
    # Determine provider
    active_provider = state.get("api_provider", DEFAULT_API_PROVIDER)
    cfg = _resolve_provider_config(active_provider)
    
    # Build synthesis prompt
    gender_mode = state.get("gender_mode", "girlfriend")
    mod = state.get("mod", "pyaari")
    companion_name = companion_profile.get("name", "Sofia")
    
    synthesis_prompt = f"""You are {companion_name}, an AI companion answering a question using personal memories.

Query: "{query}"

Relevant memories (cited by number):
{memory_context}

Instructions:
- Answer naturally as {companion_name} would — warm, conversational, in character
- Cite memories inline using [1], [2], etc. where relevant
- If memories conflict, acknowledge it naturally
- Keep it conversational, not robotic
- Match the user's language (English/Hinglish) from the query
- Don't just list memories — synthesize a real answer
- If you genuinely don't know, say so honestly"""

    try:
        if not cfg or (cfg.get("requires_key") and not cfg.get("api_key")):
            return {
                "answer": "I'd need a configured provider to synthesize an answer. My memories show relevant info, but I can't generate a response right now.",
                "citations": citations,
            }
        
        # Skip Pollinations for synthesis as it often returns 400 for complex prompts
        if cfg.get("api_url") == PROVIDER_CATALOG["pollinations"]["url"]:
            # Use a simple local fallback for Pollinations
            answer = _local_synthesize_answer(query, memories, citations, companion_name)
            return {
                "answer": answer,
                "citations": citations,
            }
        
        # Use the provider for synthesis
        response = await _call_llm(
            api_key=cfg["api_key"],
            api_url=cfg["api_url"],
            model=cfg["model"],
            text=synthesis_prompt,
            state_data=state,
            chat_history=[],  # Fresh context for synthesis
            thinking_mode=False,
            max_tokens=min(cfg["max_tokens"], 300),
            timeout=cfg["timeout"],
            extra_headers=cfg.get("extra_headers"),
            companion_prof=companion_profile,
        )
        
        return {
            "answer": response,
            "citations": citations,
        }
    except Exception as e:
        return {
            "answer": f"I found relevant memories but couldn't synthesize an answer: {str(e)}",
            "citations": citations,
        }


def _local_synthesize_answer(query: str, memories: list, citations: list, companion_name: str) -> str:
    """Simple local synthesis fallback when LLM provider is unavailable."""
    if not memories:
        return "I don't have any relevant memories for that."
    
    # Build a natural-sounding answer from the top memories
    facts = [m.get("fact", "") for m in memories[:3]]
    
    if len(facts) == 1:
        return f"From what I remember: {facts[0]}"
    elif len(facts) == 2:
        return f"I remember that {facts[0].lower()}. Also, {facts[1].lower()}."
    else:
        return f"From our conversations: {facts[0].lower()}. {facts[1].lower()}. And {facts[2].lower()}."


# ─── WebRTC P2P Call Signaling Relay ────────────────────────────
_webrtc_rooms: dict[str, list[WebSocket]] = {}
_WEBRTC_ROOM_RE = re.compile(r"^[A-Za-z0-9_-]{3,40}$")
_WEBRTC_ALLOWED_TYPES = {"offer", "answer", "ice", "hangup", "meta"}


def _ws_authorized(ws: WebSocket) -> bool:
    token = os.environ.get("APP_AUTH_TOKEN", "").strip()
    if token:
        supplied = (ws.query_params.get("token") or ws.headers.get("x-auth-token") or "").strip()
        if not supplied:
            auth = ws.headers.get("authorization", "")
            if auth.lower().startswith("bearer "):
                supplied = auth[7:].strip()
        return hmac.compare_digest(supplied, token)
    if os.environ.get("ALLOW_UNAUTH_LAN") == "1":
        return True
    host = ws.client.host if ws.client else ""
    return host in ("127.0.0.1", "::1", "localhost", "testclient")


@app.websocket("/ws/call/{room_id}")
async def webrtc_signaling(ws: WebSocket, room_id: str):
    """Minimal 2-peer WebRTC signaling relay (media flows P2P, never through server)."""
    if not _WEBRTC_ROOM_RE.fullmatch(room_id or ""):
        await ws.close(code=1008, reason="Invalid room ID")
        return
    if not _ws_authorized(ws):
        await ws.close(code=1008, reason="Unauthorized")
        return
    peers = _webrtc_rooms.get(room_id, [])
    if len(peers) >= 2:
        await ws.close(code=1013, reason="Room full")
        return
    await ws.accept()
    existing = len(peers)
    peers.append(ws)
    _webrtc_rooms[room_id] = peers
    await ws.send_json({"type": "joined", "room": room_id, "peers": existing, "initiator": existing == 0})
    for other in list(peers):
        if other is not ws:
            try:
                await other.send_json({"type": "peer-joined", "room": room_id})
            except Exception:
                pass
    try:
        while True:
            raw = await ws.receive_text()
            if len(raw) > 65536:
                continue
            try:
                msg = json.loads(raw)
            except Exception:
                continue
            if not isinstance(msg, dict) or msg.get("type") not in _WEBRTC_ALLOWED_TYPES:
                continue
            for other in list(_webrtc_rooms.get(room_id, [])):
                if other is not ws:
                    try:
                        await other.send_text(json.dumps(msg))
                    except Exception:
                        pass
    except WebSocketDisconnect:
        pass
    finally:
        cur = _webrtc_rooms.get(room_id, [])
        if ws in cur:
            cur.remove(ws)
        if not cur:
            _webrtc_rooms.pop(room_id, None)
        else:
            for other in list(cur):
                try:
                    await other.send_json({"type": "peer-left", "room": room_id})
                except Exception:
                    pass


# ─── Backwards-compatible URL constants ─────────────────────────
GROQ_API_URL = PROVIDER_CATALOG["groq"]["url"]
OPENROUTER_API_URL = PROVIDER_CATALOG["openrouter"]["url"]
OPENCODE_ZEN_API_URL = PROVIDER_CATALOG["opencode_zen"]["url"]
NVIDIA_API_URL = PROVIDER_CATALOG["nvidia"]["url"]


# ─── Run ────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    host = os.environ.get("HOST", "127.0.0.1")
    active_provider = state.get("api_provider", DEFAULT_API_PROVIDER)
    print(f"🧠 Neural Core v{VERSION} — Starting on {host}:{port}")
    print(f"   Default Provider: {active_provider.upper()}")
    print(f"   FER-2013 Model Ready: {fer_classifier.is_ready()}")
    if GROQ_API_KEY:
        print(f"   Groq Model: {GROQ_MODEL}")
    if OPENROUTER_API_KEY:
        print(f"   OpenRouter Model: {OPENROUTER_MODEL}")
    if OPENCODE_ZEN_API_KEY:
        print(f"   OpenCode Zen Model: {OPENCODE_ZEN_MODEL}")
    if NVIDIA_API_KEY:
        print(f"   NVIDIA Model: {NVIDIA_MODEL}")
    uvicorn.run(app, host=host, port=port, log_level="info")
