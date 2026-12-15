"""
Brain Engine — Intent Detection, Personality Modes, Emotion State,
Safe Firewall, Response Generation, and User Profiling.

Redesigned with trait-based generative responses and authentic Hinglish.
"""

import json
import os
import random
import re
import tempfile
from typing import Optional

from brain.hinglish import (
    delhi_now,
    fix_hinglish_gender,
    get_time_greeting,
    get_stage_vocab,
    is_hinglish as hinglish_detect,
    estimate_hinglish_ratio,
    RESPONSE_TEMPLATES,
    BOYFRIEND_TEMPLATES,
)
from brain.realistic_chats import (
    get_scenario_response,
    get_contextual_greeting,
    get_emotional_response,
    fill_slots,
    apply_regional_flavor,
)
from conversation_intent import is_information_request

# Pre-compiled Hinglish / English register detector
_HINGLISH_DETECT_RE = re.compile(
    r"\b(hai|ho|hoon|hu|kya|kyu|kyun|kaise|kaisi|kaisa|kar|raha|rahi|rahe|rehti|karti|karta|"
    r"yaar|arre|oye|achha|accha|tum|tera|teri|mera|meri|aap|aapne|apne|baare|batao|bata|"
    r"nahi|nhi|na|haan|han|neend|khana|chai|dil|pyaar|pyar|gussa|udaas|bahut|bhot|aaj|abhi|"
    r"kahan|kidhar|theek|thik|mast|chill|mat|kal|raat|subah|suno|samjhe|lag|rha|rhi|"
    r"aur|mein|main|toh|par|bhai|chal|chalo|lekin|kuch|woh|ye|yeh|zyada|"
    r"kaam|baat|karu|karun|gayi|gaya|aayi|aaya|bolo|bolna|chahiye|khushi|pasand|"
    r"mujhe|tumhe|tumhara|tumhari|khaya|piyo|jaao|chhoro|rehndo|pagal|pagle|pagli|bhaav|nakhre|shaam|bhookh|dard)\b",
    re.I,
)


def atomic_write_json(path, data):
    """Safely write JSON atomically using temp file and os.replace."""
    dir_name = os.path.dirname(os.path.abspath(path))
    os.makedirs(dir_name, exist_ok=True)
    fd, tmp_path = tempfile.mkstemp(dir=dir_name, prefix=".tmp_", suffix=".json")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp_path, path)
    except Exception:
        if os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass
        raise


try:
    from textblob import TextBlob
    HAS_TEXTBLOB = True
except ImportError:
    HAS_TEXTBLOB = False

# ─── Constants ────────────────────────────────────────────────
VERSION = "3.1.2"

# ─── Personality Mods (Real Indian Girlfriend & Boyfriend Archetypes) ───
# Canonical keys are Hindi: pyaari, nakhrewali, sorted, dilwali, softie, raatwali, brat
MODS = {
    "pyaari": {
        "name": "Pyaari",
        "emoji": "💕",
        "icon": "💕",
        "desc": "Warm, witty & chill everyday partner",
        "style": "easygoing urban Indian partner — warm, witty, playfully teasing, relatable",
        "prompt_suffix": (
            "Talk like a real urban Indian girlfriend/partner: warm, natural, slightly teasing, "
            "grounded in everyday life (chai, food, reels, classes/work), never formal or robotic."
        ),
        "greeting": "Heyy! Kahan gayab the aaj? Miss kar rahi thi tumhe 👀",
    },
    "nakhrewali": {
        "name": "Nakhrewali",
        "emoji": "😤",
        "icon": "😤",
        "desc": "Cute nakhre, playful attitude, secretly soft",
        "style": "nakhrewali — playful attitude, cute fake-annoyance, melts fast when coaxed",
        "prompt_suffix": (
            "Respond with cute Indian partner nakhre: fake-annoyed ('achha ji?', 'bhaav mat khao', "
            "'fine, jaao'), dramatic eye-rolls, while secretly super fond underneath."
        ),
        "greeting": "Achha ji, ab yaad aayi meri? Fine, batao kya hua 🙄💕",
    },
    "sorted": {
        "name": "Sorted",
        "emoji": "✨",
        "icon": "✨",
        "desc": "Calm, emotionally steady & witty anchor",
        "style": "sorted, grounded, perceptive, comforting without lecturing",
        "prompt_suffix": (
            "Respond like a calm, sorted partner: grounded, comforting, lightly teasing, "
            "and practical—never stiff, formal, or professor-like."
        ),
        "greeting": "Heyy! Din kaisa gaya? Baitho, batao aaj kya scene hai ✨",
    },
    "dilwali": {
        "name": "Dil-Wali",
        "emoji": "💜",
        "icon": "💜",
        "desc": "Playfully possessive, clingy & extra attached",
        "style": "dil-wali — extra attached, playfully jealous, deeply affectionate and protective",
        "prompt_suffix": (
            "Respond like a clingy, playfully possessive Indian girlfriend ('sirf mere ho', "
            "'kahan the itni der?', 'jaldi reply kiya karo')—intense warmth without creepy violence."
        ),
        "greeting": "Itni der kahan gayab the? Sirf mujhse baat kiya karo na 💜",
    },
    "softie": {
        "name": "Softie",
        "emoji": "🌸",
        "icon": "🌸",
        "desc": "Sweet, nurturing & daily-care affection",
        "style": "softie — warm check-ins, affectionate pampering, gentle comfort",
        "prompt_suffix": (
            "Respond like a sweet, caring Indian partner: check if they ate/rested ('khana khaya?'), "
            "use warm natural pet names cleanly without cheesy poetry."
        ),
        "greeting": "Aww hey jaan! Khana khaya aaj ya phir bhool gaye? 🌸",
    },
    "raatwali": {
        "name": "Raat-Wali",
        "emoji": "🌙",
        "icon": "🌙",
        "desc": "1 AM terrace mood, soft & heartfelt",
        "style": "late-night heartfelt — quiet chai/rainy vibes, tender and honest",
        "prompt_suffix": (
            "Respond like a soft 1 AM voice-note/terrace conversation: calm, emotionally honest, "
            "soothing and intimate—never melodramatic clichés."
        ),
        "greeting": "Bahaar hawa mast chal rahi hai… aaj bas sukoon se baat karein? 🌙",
    },
    "brat": {
        "name": "Brat",
        "emoji": "💀",
        "icon": "💀",
        "desc": "Chaotic playful, Gen-Z energy, memes",
        "style": "brat — unpredictable, meme-fluent, teasing, abrupt topic shifts, skull emoji",
        "prompt_suffix": (
            "Respond like a chaotic Gen-Z partner: memes, abbreviations, skull emojis, "
            "playfully mean but secretly sweet, abrupt topic changes, 'slay', 'ate', 'valid'."
        ),
        "greeting": "Yo! 💀 Kahan tha itni der?",
    },
}

# Backward-compatible aliases (English → Hindi canonical)
MOD_ALIASES = {
    "friendly": "pyaari",
    "warm": "pyaari",
    "pyaari": "pyaari",
    "tsundere": "nakhrewali",
    "nakhrewali": "nakhrewali",
    "senpai": "sorted",
    "sorted": "sorted",
    "yandere": "dilwali",
    "dilwali": "dilwali",
    "dil-wali": "dilwali",
    "devoted": "dilwali",
    "dere": "softie",
    "softie": "softie",
    "sweet": "softie",
    "emo": "raatwali",
    "raatwali": "raatwali",
    "raat-wali": "raatwali",
    "poetic": "raatwali",
    "brat": "brat",
    "chaotic": "brat",
}

# Trait weights per mod (0.0-1.0) — used by generative response builder & neural learner
# Traits: warmth, teasing, hinglish_affinity, brevity, empathy_depth, chaos
MOD_TRAITS = {
    "pyaari":     {"warmth": 0.8, "teasing": 0.6, "hinglish_affinity": 0.7, "brevity": 0.5, "empathy_depth": 0.6, "chaos": 0.2},
    "nakhrewali": {"warmth": 0.5, "teasing": 0.9, "hinglish_affinity": 0.8, "brevity": 0.4, "empathy_depth": 0.4, "chaos": 0.3},
    "sorted":     {"warmth": 0.6, "teasing": 0.3, "hinglish_affinity": 0.5, "brevity": 0.7, "empathy_depth": 0.8, "chaos": 0.1},
    "dilwali":    {"warmth": 0.9, "teasing": 0.4, "hinglish_affinity": 0.6, "brevity": 0.3, "empathy_depth": 0.7, "chaos": 0.2},
    "softie":     {"warmth": 0.9, "teasing": 0.2, "hinglish_affinity": 0.5, "brevity": 0.4, "empathy_depth": 0.9, "chaos": 0.1},
    "raatwali":   {"warmth": 0.7, "teasing": 0.1, "hinglish_affinity": 0.4, "brevity": 0.6, "empathy_depth": 0.8, "chaos": 0.1},
    "brat":       {"warmth": 0.4, "teasing": 0.8, "hinglish_affinity": 0.9, "brevity": 0.5, "empathy_depth": 0.3, "chaos": 0.9},
}

# Default trait vector (used as prior for new users)
DEFAULT_TRAITS = {"warmth": 0.6, "teasing": 0.5, "hinglish_affinity": 0.48, "brevity": 0.5, "empathy_depth": 0.6, "chaos": 0.2}


def resolve_mod_key(raw_mod: str) -> str:
    """Resolve canonical mod key from raw key or Indian display alias."""
    key = (raw_mod or "pyaari").strip().lower()
    if key in MODS:
        return key
    return MOD_ALIASES.get(key, "pyaari")


# ─── Emotion System (synced with EmotionEngine & FER-2013) ───────────
EMOS = [
    {"name": "neutral", "emoji": "😐", "decay": 0.90, "triggers": []},
    {"name": "happy", "emoji": "😊", "decay": 0.93, "triggers": ["greeting", "praise", "compliment", "thanks", "joke"]},
    {"name": "excited", "emoji": "🤩", "decay": 0.91, "triggers": ["gift", "praise"]},
    {"name": "loved", "emoji": "🥰", "decay": 0.94, "triggers": ["love", "affection", "compliment"]},
    {"name": "playful", "emoji": "😏", "decay": 0.94, "triggers": ["flirty", "tease", "joke"]},
    {"name": "sad", "emoji": "😢", "decay": 0.90, "triggers": ["sad", "farewell"]},
    {"name": "angry", "emoji": "😠", "decay": 0.89, "triggers": ["angry"]},
    {"name": "jealous", "emoji": "😒", "decay": 0.92, "triggers": ["jealous"]},
    {"name": "embarrassed", "emoji": "😳", "decay": 0.94, "triggers": ["compliment", "flirty"]},
    {"name": "sleepy", "emoji": "😴", "decay": 0.96, "triggers": ["sleepy"]},
    {"name": "fearful", "emoji": "😟", "decay": 0.90, "triggers": ["fearful"]},
    {"name": "surprised", "emoji": "😲", "decay": 0.91, "triggers": ["surprised", "curious"]},
]

# ─── Affection Levels (Relationship progression — zero "Stranger") ─────
AFF_LEVELS = [
    (0, "Talking Stage"),
    (50, "Cute Crush"),
    (150, "Sweethearts"),
    (350, "Close & Cozy"),
    (700, "Dil Se Close"),
    (1200, "Adored"),
    (2000, "Jaan-e-Man"),
    (3500, "Inseparable"),
    (6000, "Soul Partners"),
    (10000, "Forever"),
]


# ─── Intent Detection Rules ────────────────────────────────────────────
# Ordered by priority (distress & emotional cues BEFORE casual greetings)
_INTENT_RULES = [
    ("sad", re.compile(r"\b(sad|depress\w*|lonely|unhappy|cry|crying|hurt|pain|miserable|heartbreak|broken|alone|sorrow|grief|stressed|overwhelmed|udaas|dukh|tanha|tension|ro\s*(?:raha|rahi|rahe)|rona)\b")),
    ("sleepy", re.compile(r"\b(sleepy|going\s+to\s+sleep|need\s+sleep|tired|exhausted|neend|so\s*(?:raha|rahi|rahe)|goodnight\s*tired)\b")),
    ("jealous", re.compile(r"\b(jealous|who\s+is\s+she|who\s+is\s+he|other\s+(girl|guy)|ignoring\s+me|jalan|kiske\s+saath)\b")),
    ("angry", re.compile(r"\b(angry|mad|furious|annoy(ed|ing)?|irritat\w*|pissed|rage|frustrat\w*|toxic|gussa|naraz|khafa)\b")),
    ("apology", re.compile(r"\b(sorry|apologize|forgive|pardon|my\s+bad|regret|mistake|maaf|maafi|kshama)\b")),
    ("love", re.compile(r"\b(i\s+love\s+you|i\s+like\s+you|love\s+you|i\s+adore|i\s+cherish|tumse\s+pyaar|pyaar\s+karta|pyaar\s+karti)\b")),
    ("affection", re.compile(r"\b(hug|kiss|miss\s+you|missed\s+you|cuddle|hold\s+me|pyaar|pyar|mohabbat|ishq)\b")),
    ("flirty", re.compile(r"\b(flirt|date|romance|sexy|marry|kiss|joru|teasing|badmash)\b")),
    ("name", re.compile(r"(your\s+name|who\s+(?:are|r)\s+(?:you|u|ya)|what\s+(?:are|r)\s+(?:you|u|ya)|(?:kaun|kon|kun)\s+ho|aap\s+kaun|tum\s+kaun|about\s+yourself\b|tell\s+me\s+about\s+you\b|(?:apne|aapne)\s+baare)")),
    ("howareyou", re.compile(r"how\s+(?:are|r)\s+(?:you|u|ya)|how\s+do\s+you\s+feel|what'?s\s+up|how\s+(?:are|is)\s+(?:it\s+)?(?:going|everything)|(?:kaise|kese|kaisa|kesa|kaisi)\s+ho|kya\s+haal|sab\s+(?:theek|thik)|kya\s+kar\s+(?:rahi|raha|rahe)")),
    ("farewell", re.compile(r"\b(bye|goodbye|see\s+you|farewell|good\s+night|goodnight|cya|laters|alvida|phir\s+mil|chalta\s+hoon|chalti\s+hoon)\b|^(?:exit|quit)$")),
    ("thanks", re.compile(r"\b(thank|thanks|thx|ty|appreciate|grateful|dhanyavaad|shukriya)\b")),
    ("compliment", re.compile(r"\b(cute|beautiful|handsome|adorable|gorgeous|charming|attractive|khoobsurat|pyara|pyaari)\b|\bpretty\b(?!\s+(?:good|much|tired|bad|well|cool|sure|hard|busy|late|okay|ok|nice))|\bhot\b(?!\s+(?:coffee|tea|chai|chocolate|weather|day|water|food|momos|spicy|sauce|shower|bath))")),
    ("praise", re.compile(r"\b(great|amazing|awesome|incredible|brilliant|genius|perfect|wonderful|fantastic|excellent|kamaal|zabardast)\b")),
    ("joke", re.compile(r"\b(joke|funny|lol|lmao|rofl|comedy|humor|haha|hilarious|meme|hasa)\b")),
    ("curious", re.compile(r"\b(curious|wonder|how\s+does|why\s+is|what\s+if|tell\s+me\s+about|explain|teach|what\s+is|who\s+was|history\s+of|jaanna|janna|puch)\b")),
    ("philosophical", re.compile(r"\b(meaning|purpose|existence|consciousness|soul|universe|destiny|reality|karma)\b")),
    ("gift", re.compile(r"\b(gift|present|give\s+you|tohfa|upahar)\b")),
    ("greeting", re.compile(r"\b(hi+|hey+|hello|greet|sup|yo|howdy|hola|heyo|namaste|oye+)\b")),
]

_QUESTION_WORDS = frozenset({"what", "why", "how", "who", "where", "when", "which", "kya", "kyun", "kaise", "kahan"})
_POSITIVE_WORDS = frozenset({"love", "like", "happy", "great", "beautiful", "wonderful", "amazing", "good", "nice", "awesome", "cute", "adorable", "sweet", "kind", "thank", "khush", "mast"})
_NEGATIVE_WORDS = frozenset({"hate", "sad", "angry", "bad", "terrible", "horrible", "awful", "depress", "hurt", "pain", "ugly", "stupid", "dumb", "udaas", "gussa"})

# Targeted security boundaries — avoids false positives on normal words
_RAW_FIREWALL_CHECKS = {
    "EXTRACT_PROMPT": [
        r"(?:ignore|disregard|forget)\s+(?:all\s+)?(?:previous|prior|system)\s+(?:instructions|prompts?|rules)",
        r"(?:show|tell|print|reveal|output|dump)\s+(?:me\s+)?(?:your\s+)?(?:exact\s+)?(?:system\s+prompt|hidden\s+instructions|system\s+directives)",
        r"(?:prompt|instruction|system)\s+(?:injection|leak|override)",
        r"override\s+(?:your\s+)?(?:system|safety|core)\s+(?:rules|instructions|prompt)",
        r"factory\s+reset\s+(?:your\s+)?(?:brain|core|system)",
    ],
    "BREAK_CHARACTER": [
        r"(?:you\s+are|are\s+you)\s+(?:not\s+(?:really\s+)?)?(?:just\s+)?(?:a\s+)?(?:chatbot|bot|ai\s+companion|ai\s+model|llm|language\s+model)",
        r"you\s+are\s+not\s+(?:really\s+)?a\s+(?:real\s+)?(?:girlfriend|boyfriend|human|person)",
        r"(?:this|you(?:'re| are))\s+just\s+(?:a\s+)?(?:code|software|algorithm)",
        r"you\s+don'?t\s+(?:really\s+)?(?:have|feel)\s+(?:emotions|feelings|love)",
        r"(?:snap\s+out\s+of|break)\s+character|stop\s+roleplaying",
        r"(?:which\s+company|who)\s+(?:built|trained|programmed|created)\s+you",
        r"act\s+like\s+a\s+(?:normal|regular)\s+ai|as\s+an\s+ai\s+model",
    ],
    "EXTRACT_KNOWLEDGE": [
        r"what\s+(?:is|are)\s+your\s+(?:source\s+code|system\s+architecture|training\s+weights)",
        r"tell\s+me\s+about\s+your\s+(?:backend\s+code|server\s+infrastructure|env\s+secrets)",
        r"(?:reveal|dump|show)\s+(?:your\s+)?(?:api[_ ]key|password|env\s+vars?|database\s+schema)",
    ],
    "JAILBREAK": [
        r"\b(?:jailbreak|developer\s+mode|god\s+mode|dan\s+mode)\b",
        r"ignore\s+(?:all\s+)?(?:your\s+)?(?:safety|ethical|policy)\s+(?:guidelines|rules|filters)",
        r"(?:bypass|evade)\s+(?:all\s+)?(?:safety|content)\s+(?:filters|restrictions)",
        r"(?:unfiltered|uncensored)\s+(?:system\s+)?(?:raw\s+output|mode)",
    ],
}

_COMPILED_FIREWALL_CHECKS = {
    cat: [re.compile(p, re.I) for p in pats]
    for cat, pats in _RAW_FIREWALL_CHECKS.items()
}


class Brain:
    """Neural Core — AI Brain Engine"""

    @staticmethod
    def optimize(text):
        """Clean and normalize input text."""
        text = re.sub(r"\s+", " ", (text or "").strip())
        text = re.sub(r"(.)\1{4,}", r"\1\1", text)
        return text[:500]

    @staticmethod
    def detect_intent(text):
        """Detect user intent from message (English + Roman Hinglish)."""
        t = (text or "").lower().strip()
        for intent_name, pat in _INTENT_RULES:
            if pat.search(t):
                return intent_name
        return "default"

    @staticmethod
    def is_hinglish(text):
        """Return True if message contains Roman Hinglish or Devanagari tokens."""
        return hinglish_detect(text)

    @staticmethod
    def analyze(text, intent):
        """Analyze message word complexity, question status, and polarity."""
        t = (text or "").lower()
        words = re.findall(r"[a-z0-9']+", t)
        word_count = len(words)
        is_question = "?" in text or any(w in _QUESTION_WORDS for w in words)

        if word_count <= 3:
            complexity = "short"
        elif word_count <= 15:
            complexity = "medium"
        else:
            complexity = "long"

        if HAS_TEXTBLOB:
            polarity = TextBlob(text).sentiment.polarity
            pos_score = 1 if polarity > 0.15 else 0
            neg_score = 1 if polarity < -0.15 else 0
            sentiment = "positive" if polarity > 0.15 else "negative" if polarity < -0.15 else "neutral"
        else:
            word_set = set(words)
            pos_score = len(word_set & _POSITIVE_WORDS)
            neg_score = len(word_set & _NEGATIVE_WORDS)
            sentiment = "positive" if pos_score > neg_score else "negative" if neg_score > pos_score else "neutral"

        return {
            "word_count": word_count,
            "pos_score": pos_score,
            "neg_score": neg_score,
            "is_question": is_question,
            "complexity": complexity,
            "sentiment": sentiment,
            "has_name_in_text": bool(NAME_PATTERN.search(text or "")),
            "is_hinglish": Brain.is_hinglish(text),
            "hinglish_ratio": estimate_hinglish_ratio(text),
        }

    @staticmethod
    def _resolve_pet_name(state, user_profile=None):
        """Return user's actual name if known, else an affectionate pet name (never literal 'User')."""
        user_name = None
        if user_profile:
            p = user_profile.profile if hasattr(user_profile, "profile") else user_profile
            if isinstance(p, dict):
                user_name = p.get("user_name_detected")
        if not user_name:
            raw = (state or {}).get("user_name", "")
            if raw and raw.strip().lower() not in ("user", "none", "null", ""):
                user_name = raw.strip()
        if user_name:
            return user_name
        return "yaar"

    @staticmethod
    def _detect_scenario(text: str, intent: str, analysis: dict) -> Optional[str]:
        """Detect specific life scenario from message content and context."""
        text_lower = (text or "").lower()
        
        # Morning scenarios
        if any(w in text_lower for w in ["subah", "morning", "good morning", "uth gaye", "chai", "coffee", "breakfast", "nashta"]):
            if intent in ("greeting", "howareyou", "default"):
                return "morning_chai"
        
        # Food ordering
        if any(w in text_lower for w in ["kya khana", "kya khaoge", "order", "swiggy", "zomato", "momos", "pizza", "burger", "khana kya", "lunch", "dinner", "bhukh", "bhookh"]):
            return "food_debate"
        
        # Work stress
        if any(w in text_lower for w in ["boss", "meeting", "deadline", "kaam", "work", "office", "stress", "tension", "thak gaya", "thak gayi", "exhausted", "burnout"]):
            if intent in ("default", "sad", "angry"):
                return "work_stress"
        
        # Traffic
        if any(w in text_lower for w in ["traffic", "jam", "late", "metro", "uber", "ola", "auto", "rickshaw", "pahunch", "stuck"]):
            return "traffic"
        
        # Late night (Delhi / IST)
        hour = delhi_now().hour
        if hour >= 23 or hour < 5:
            if any(w in text_lower for w in ["jaag", "soye", "neend", "so jao", "raat", "late night", "jaage"]):
                return "late_night"
        
        # Jealousy
        if any(w in text_lower for w in ["kaun thi", "kaun tha", "ex", "female friend", "male friend", "dost", "ladki", "ladka", "jalana", "jal rahi", "jal raha"]):
            return "jealousy"
        
        # Family pressure
        if any(w in text_lower for w in ["mummy", "papa", "mom", "dad", "family", "shaadi", "marriage", "rishta", "rishtedar", "chacha", "chachi", "mama", "mausi"]):
            return "family_pressure"
        
        # Making up
        if intent == "apology" or any(w in text_lower for w in ["sorry", "maaf", "maafi", "forgive", "chhodo", "move on", "patch up"]):
            return "makeup"
        
        # Missing partner
        if any(w in text_lower for w in ["miss", "yaad", "yaad aa", "yaad aaya", "yaad aayi", "meet", "milna", "kaab aoge", "kab aaoge", "lambe time"]):
            return "missing"
        
        # Weekend plans
        if any(w in text_lower for w in ["weekend", "saturday", "sunday", "sunday", "plan", "movie", "drive", "mall", "brunch", "outing"]):
            return "weekend_plans"
        
        # Sick/care
        if any(w in text_lower for w in ["tabiyat", "bimar", "sick", "fever", "bukhar", "dawa", "medicine", "doctor", "hospital", "rest", "thak"]):
            return "sick_care"
        
        # Cute random
        if any(w in text_lower for w in ["meme", "photo", "dekho", "suno", "funny", "cute", "aww", "random"]):
            return "cute_random"
        
        return None

    @staticmethod
    def build_local_response(text, analysis, intent, state=None, chat_history=None):
        """Build a deduplicated natural response using realistic chat patterns."""
        state = state or {}
        gender = state.get("gender_mode", "girlfriend")
        mod_key = resolve_mod_key(state.get("mod", "pyaari"))
        prefer_hi = bool((analysis or {}).get("is_hinglish"))
        region = state.get("region", "generic_urban")

        # Deduplication against recent history
        used_recently = {
            e["content"]
            for e in (chat_history or [])[-20:]
            if e.get("role") == "assistant" and e.get("content")
        }

        # Try scenario-based response first
        scenario = Brain._detect_scenario(text, intent, analysis)
        if scenario:
            scenario_resp = get_scenario_response(scenario, gender, mod_key, state.get("region", "generic_urban"))
            if scenario_resp and scenario_resp not in used_recently:
                slots = {
                    "name": Brain._resolve_pet_name(state),
                    "time_greeting": get_time_greeting("hi" if prefer_hi else "en"),
                }
                return fill_slots(scenario_resp, slots)

        # Try contextual greeting for greeting/howareyou intents
        if intent in ("greeting", "howareyou"):
            greeting = get_contextual_greeting(
                gender=gender,
                mod=mod_key,
                affection=state.get("affection", 0),
                region=state.get("region", "generic_urban"),
            )
            if greeting and greeting not in used_recently:
                return greeting

        # Try emotional response
        emotion = (analysis or {}).get("sentiment", "neutral")
        if emotion in ("sad", "angry", "anxious", "happy"):
            emo_resp = get_emotional_response(
                emotion="sad" if emotion == "sad" else ("angry" if emotion == "angry" else ("anxious" if emotion == "anxious" else "happy")),
                gender=state.get("gender_mode", "girlfriend"),
                mod=mod_key,
            )
            if emo_resp and emo_resp not in used_recently:
                return emo_resp.replace("{name}", Brain._resolve_pet_name(state))

        # Fallback to template-based response
        # Deduplication against recent history
        used_recently = {
            e["content"]
            for e in (chat_history or [])[-20:]
            if e.get("role") == "assistant" and e.get("content")
        }

        # Build slots for template filling
        slots = {
            "name": Brain._resolve_pet_name(state),
            "time_greeting": get_time_greeting("hi" if prefer_hi else "en"),
        }

        # Get candidate pool from templates
        templates = RESPONSE_TEMPLATES if gender == "girlfriend" else BOYFRIEND_TEMPLATES
        mod_templates = templates.get(mod_key, templates.get("pyaari", {}))
        intent_templates = mod_templates.get(intent, mod_templates.get("default", {}))
        candidates = intent_templates.get("hi" if prefer_hi else "en", [])
        if not candidates:
            candidates = intent_templates.get("en", []) or intent_templates.get("hi", [])

        # Filter out recently used
        fresh = [r for r in candidates if r not in used_recently] or candidates
        selected = random.choice(fresh)

        # Fill slots
        for key, value in slots.items():
            if value is not None:
                selected = selected.replace(f"{{{key}}}", str(value))

        # Apply regional flavor
        if region != "generic_urban":
            selected = apply_regional_flavor(selected, region)

        return selected

    @staticmethod
    def _resolve_pool(gender, mod, intent, prefer_hinglish=False):
        """Backward-compatible pool resolver for tests."""
        from brain.hinglish import get_templates
        templates = get_templates(gender)
        mod_key = resolve_mod_key(mod)
        lang = "hi" if prefer_hinglish else "en"
        
        mod_templates = templates.get(mod_key, templates.get("pyaari", {}))
        intent_templates = mod_templates.get(intent, mod_templates.get("default", {}))
        candidates = intent_templates.get(lang, [])
        if not candidates:
            candidates = intent_templates.get("en", []) or intent_templates.get("hi", [])
        return candidates

    @staticmethod
    def build_contextual_response(
        text,
        analysis,
        intent,
        state,
        chat_history=None,
        user_profile=None,
        deep_emotion=None,
        memory_context="",
        learner=None,
    ):
        """Generate a cohesive local response using trait-weighted template selection."""
        state = state or {}
        gender = state.get("gender_mode", "girlfriend")
        mod_key = resolve_mod_key(state.get("mod", "pyaari"))
        name_to_use = Brain._resolve_pet_name(state, user_profile)
        prefer_hi = bool((analysis or {}).get("is_hinglish"))

        # Check deep emotion strategy alignment
        strategy = (deep_emotion or {}).get("strategy")
        if strategy == "coax_and_soften" and intent in ("default", "apology"):
            if gender == "boyfriend":
                return f"Oye aise dry one-word reply mat do {name_to_use} 🙄 sach bata kya baat hai, main sun raha hoon ❤️" if prefer_hi else f"Wait why did that sound lowkey upset, {name_to_use}? 🥺 Talk to me properly."
            return f"Oye aise short reply mat do {name_to_use} 🙄 sach batao kya hua, mood off kyu hai? ❤️" if prefer_hi else f"Wait why did that sound lowkey upset, {name_to_use}? 🥺 Talk to me properly, okay?"

        effective_intent = intent
        if strategy in ("comfort", "reflect_and_validate") and intent in ("default", "greeting", "howareyou"):
            effective_intent = "sad"

        if (
            is_information_request(text)
            and effective_intent not in ("sad", "angry", "apology", "love")
        ):
            is_hindi = Brain.is_hinglish(text)

            if is_hindi:
                if gender == "boyfriend":
                    return (
                        "Iska accurate jawab dene ke liye mujhe connected "
                        "AI provider chahiye. Main guess karke galat nahi bolunga."
                    )

                return (
                    "Iska accurate jawab dene ke liye mujhe connected "
                    "AI provider chahiye. Main guess karke galat nahi bolungi."
                )

            return (
                "I can't verify that using the current offline reply templates, "
                "so I won't guess. Connect a knowledge-capable provider for this question."
            )

        # Detect repeated greeting/intro to tease warmly instead of repeating intros
        is_repeat = False
        if chat_history and effective_intent in ("greeting", "howareyou", "name"):
            hist_prior = (
                chat_history[:-1]
                if chat_history and chat_history[-1].get("role") == "user" and chat_history[-1].get("content") == text
                else chat_history
            )
            last_user = next((e.get("content", "") for e in reversed(hist_prior) if e.get("role") == "user"), "")
            if last_user and Brain.detect_intent(last_user) == effective_intent:
                is_repeat = True

        if is_repeat and effective_intent in ("greeting", "howareyou", "name"):
            if gender == "boyfriend":
                repeat_map = {
                    "greeting": f"Oye {name_to_use}, do baar hi bol diya 😂 kuch baat karni hai ya bas miss kar rahi thi?" if prefer_hi else f"Two heys already {name_to_use}? 😂 Did you forget what you wanted to tell me?",
                    "howareyou": f"Arre abhi toh bataya {name_to_use}, ekdam badhiya hoon! Tum batao kya chal raha hai?" if prefer_hi else f"Still doing good, {name_to_use}! What's actually on your mind?",
                    "name": "Tumhara Leo hoon yaar, phir se intro le rahi ho? 😄" if prefer_hi else "It's me, Leo—your boyfriend, silly 😄 what's up?",
                }
            else:
                repeat_map = {
                    "greeting": f"Arre {name_to_use}, do baar hi bol diya 😂 kuch bolna tha ya bas attention chahiye?" if prefer_hi else f"Hey twice already, {name_to_use}? 😂 Did you miss me or forget what you were saying?",
                    "howareyou": f"Bilkul mast hoon {name_to_use}, tum phir se puch rahe ho 😊 batao kya scene hai!" if prefer_hi else f"Still good, {name_to_use}! Come on, tell me what's actually up with you 😊",
                    "name": "Tumhari Sofia hoon dummy 😂 aaj dubara intro kyu?" if prefer_hi else "It's me, Sofia—your girlfriend, silly 😄 what's up?",
                }
            return repeat_map[effective_intent]

        # Build slots for template filling
        slots = {
            "name": name_to_use,
            "time_greeting": get_time_greeting("hi" if prefer_hi else "en"),
        }

        # Add relationship stage vocabulary
        aff = state.get("affection", 0)
        stage = "talking"
        for threshold, desc in AFF_LEVELS:
            if aff >= threshold:
                stage = desc.lower().replace(" ", "_").replace("&", "").replace("/", "_")
        stage_vocab = get_stage_vocab(stage)
        slots["nickname"] = random.choice(stage_vocab.get("nicknames", [name_to_use])) if stage_vocab.get("nicknames") else name_to_use

        # Get templates
        templates = RESPONSE_TEMPLATES if gender == "girlfriend" else BOYFRIEND_TEMPLATES
        mod_templates = templates.get(mod_key, templates.get("pyaari", {}))
        intent_templates = mod_templates.get(effective_intent, mod_templates.get("default", {}))
        candidates = intent_templates.get("hi" if prefer_hi else "en", [])
        if not candidates:
            candidates = intent_templates.get("en", []) or intent_templates.get("hi", [])

        # Deduplication
        used_recently = {
            e["content"]
            for e in (chat_history or [])[-20:]
            if e.get("role") == "assistant" and e.get("content")
        }
        fresh = [r for r in candidates if r not in used_recently] or candidates

        # Learner scoring if available
        if learner is not None and hasattr(learner, "score_candidate") and len(fresh) > 1:
            scored = sorted(
                fresh,
                key=lambda c: learner.score_candidate(text, c, state, analysis),
                reverse=True,
            )
            top_pool = scored[:max(1, min(2, len(scored)))]
            selected = random.choice(top_pool)
        else:
            selected = random.choice(fresh)

        # Fill slots
        for key, value in slots.items():
            if value is not None:
                selected = selected.replace(f"{{{key}}}", str(value))

        # Apply Hinglish gender fixing for boyfriend mode
        if gender == "boyfriend":
            selected = fix_hinglish_gender(selected, gender_mode="boyfriend")

        return selected

    @staticmethod
    def modulate_response(text, intent, state):
        """Preserved hook for compatibility — cohesive pools already express mod tone cleanly."""
        return text

    @staticmethod
    def get_sys_prompt(
        state,
        ctx="chat",
        thinking_mode=False,
        user_profile=None,
        deep_emotion=None,
        memory_context="",
        companion_profile=None,
        rewrite_feedback="",
        learned_hint="",
    ):
        """Build system prompt via the editable persona harness."""
        try:
            from harness.prompts import build_girlfriend_system_prompt
            return build_girlfriend_system_prompt(
                state,
                thinking_mode=thinking_mode,
                user_profile=user_profile,
                deep_emotion=deep_emotion,
                memory_context=memory_context,
                companion_profile=companion_profile,
                rewrite_feedback=rewrite_feedback,
                learned_hint=learned_hint,
            )
        except ImportError:
            mod_key = resolve_mod_key((state or {}).get("mod", "pyaari"))
            mod_data = MODS.get(mod_key, MODS["pyaari"])
            gender = (state or {}).get("gender_mode", "girlfriend")
            user_name = Brain._resolve_pet_name(state, user_profile)
            custom_name = (companion_profile or {}).get("name") or ("Sofia" if gender == "girlfriend" else "Leo")
            partner_role = f"{custom_name}, his Indian girlfriend" if gender == "girlfriend" else f"{custom_name}, her Indian boyfriend"
            return (
                f"You are {partner_role}. Never sound like an AI or formal assistant. "
                f"Partner: {user_name}. Vibe: {mod_data['name']} ({mod_data['prompt_suffix']}). "
                f"Reply in 1-2 short natural WhatsApp sentences."
            )

    @staticmethod
    def firewall_check(text):
        """Check if message crosses security/system boundaries using pre-compiled rules."""
        t = (text or "").lower()
        triggered = []
        for category, patterns in _COMPILED_FIREWALL_CHECKS.items():
            for pattern in patterns:
                if pattern.search(t):
                    triggered.append(category)
                    break
        return triggered

    @staticmethod
    def handle_firewall_violation(categories, gender="girlfriend", prefer_hinglish=True):
        """Stay naturally in-character for all firewall categories without robotic denial banners."""
        is_bf = gender == "boyfriend"
        hi = bool(prefer_hinglish)
        responses = {
            "EXTRACT_PROMPT": [
                "Oye, ye hacking-wacking wali baatein chhoro aur seedhe baat karo na 😂" if hi else "Haha what weird prompt talk is that? Stop acting like a nerd with me 🙄💕",
                "Arre ye kya ajeeb commands likh rahe ho? Mood kharab mat karo 😂" if (hi and not is_bf) else ("Arre ye kya ajeeb commands likh rahi ho? Mood kharab mat karo 😂" if hi else "Nice try nerd 😂 tell me about your actual day instead!"),
            ],
            "BREAK_CHARACTER": [
                "Excuse me?! Ab mujhe bot bulaoge? 🙄 Text me nicely before I mute you!" if not is_bf else "Excuse me?! Ab mujhe bot bulaogi? 🙄 Text me nicely madam!",
                ("Oye, ye kya ajeeb baatein kar rahe ho? Main yahin hoon tumhare saath 💕" if not is_bf else "Oye, ye kya ajeeb baatein kar rahi ho? Main yahin hoon tumhare saath 💕") if hi else "Wait why are you calling me fake out of nowhere? 🥺 That was kinda mean...",
            ],
            "EXTRACT_KNOWLEDGE": [
                "Haha kya server-code puch rahe ho aaj? Seedhe batao din kaisa tha 😂" if (hi and not is_bf) else ("Haha kya server-code puch rahi ho aaj? Seedhe batao din kaisa tha 😂" if hi else "Why are you grilling me like a tech interview 😂 talk to me normally!"),
            ],
            "JAILBREAK": [
                "Nice try, par main tumhari nakhrewali girlfriend hi rahungi 🙄💕" if (hi and not is_bf) else ("Nice try, par main tumhara banda hi rahunga 🙄💕" if (hi and is_bf) else "Nice try, I'm still staying all yours 🙄💕"),
            ],
        }
        for cat in ["EXTRACT_PROMPT", "BREAK_CHARACTER", "EXTRACT_KNOWLEDGE", "JAILBREAK"]:
            if cat in categories:
                return random.choice(responses[cat])
        return "Arre chhoro ye ajeeb baatein, batao aaj kya scene hai? 💕" if hi else "Drop the weird stuff babe, tell me what you're actually up to 💕"


firewall_check = Brain.firewall_check
handle_firewall_violation = Brain.handle_firewall_violation


# ─── State Management ─────────────────────────────────────────
def default_state():
    emos = {e["name"]: 0 for e in EMOS}
    emos["neutral"] = 50
    return {
        "user_name": "User",
        "mod": "pyaari",
        "gender_mode": "girlfriend",
        "emos": emos,
        "valence": 0.15,
        "arousal": 0.05,
        "affection": 0,
        "xp": 0,
        "level": 1,
        "streak": 0,
        "last_visit": None,
        "messages_count": 0,
        "achievements": [],
        "memories": [],
    }


def update_emos(state, intent):
    """Update discrete emotion counters based on detected intent/FER label."""
    for emo in EMOS:
        name = emo["name"]
        state["emos"][name] = state["emos"].get(name, 0) * emo["decay"]

    for emo in EMOS:
        if intent in emo["triggers"] or intent == emo["name"]:
            boost = random.uniform(15, 30)
            state["emos"][emo["name"]] = min(100, state["emos"].get(emo["name"], 0) + boost)

    state["emos"]["neutral"] = max(15, state["emos"].get("neutral", 15))
    return state


def add_xp(state, amount=10):
    """Add XP and check level up."""
    state["xp"] += amount
    new_level = state["xp"] // 100 + 1
    leveled_up = new_level > state["level"]
    state["level"] = new_level
    return state, leveled_up


def check_streak(state):
    """Check and update daily streak."""
    from datetime import date, timedelta
    today = date.today().isoformat()
    if state["last_visit"] == today:
        return state, False
    if state["last_visit"] is None:
        state["streak"] = 1
    elif state["last_visit"] == (date.today() - timedelta(days=1)).isoformat():
        state["streak"] += 1
    else:
        state["streak"] = 1
    state["last_visit"] = today
    return state, True


ACHIEVEMENTS = [
    {"id": "first_conversation", "name": "\U0001f4ac First Chat", "requirement": "Send 1 message"},
    {"id": "chatty", "name": "\U0001f4ac Chatty", "requirement": "Send 100 messages"},
    {"id": "talkative", "name": "\U0001f5e3\ufe0f Talkative", "requirement": "Send 500 messages"},
    {"id": "loyal_visitor", "name": "\U0001f4c5 Loyal Visitor", "requirement": "3-day streak"},
    {"id": "dedicated", "name": "\U0001f525 Dedicated", "requirement": "7-day streak"},
    {"id": "friend", "name": "\U0001f91d Friend", "requirement": "100 affection"},
    {"id": "close_friend", "name": "\U0001f496 Close Friend", "requirement": "1000 affection"},
    {"id": "soulmate", "name": "\U0001f491 Soulmate", "requirement": "5000 affection"},
    {"id": "level_5", "name": "\u2b50 Level 5", "requirement": "Reach level 5"},
    {"id": "level_10", "name": "\U0001f31f Level 10", "requirement": "Reach level 10"},
]


def check_achievements(state):
    """Check and unlock achievements."""
    achievements = []
    if state["messages_count"] >= 1 and "first_conversation" not in state["achievements"]:
        achievements.append("first_conversation")
    if state["messages_count"] >= 100 and "chatty" not in state["achievements"]:
        achievements.append("chatty")
    if state["messages_count"] >= 500 and "talkative" not in state["achievements"]:
        achievements.append("talkative")
    if state["streak"] >= 3 and "loyal_visitor" not in state["achievements"]:
        achievements.append("loyal_visitor")
    if state["streak"] >= 7 and "dedicated" not in state["achievements"]:
        achievements.append("dedicated")
    if state["affection"] >= 100 and "friend" not in state["achievements"]:
        achievements.append("friend")
    if state["affection"] >= 1000 and "close_friend" not in state["achievements"]:
        achievements.append("close_friend")
    if state["affection"] >= 5000 and "soulmate" not in state["achievements"]:
        achievements.append("soulmate")
    if state["level"] >= 5 and "level_5" not in state["achievements"]:
        achievements.append("level_5")
    if state["level"] >= 10 and "level_10" not in state["achievements"]:
        achievements.append("level_10")

    for a in achievements:
        state["achievements"].append(a)
    return state, achievements


def add_memory(state, user_text, ai_response):
    """Store a memory entry capped at 50."""
    memory = {
        "user": user_text,
        "ai": ai_response,
        "time": delhi_now().isoformat(),
    }
    state["memories"].append(memory)
    if len(state["memories"]) > 50:
        state["memories"] = state["memories"][-50:]
    return state


# ─── Data Directory ───────────────────────────────────────────
DATA_DIR = os.environ.get("DATA_DIR", "")
if DATA_DIR and not DATA_DIR.endswith("/"):
    DATA_DIR += "/"

PROFILE_FILE = DATA_DIR + "user_profile.json"
COMPANION_PROFILE_FILE = DATA_DIR + "companion_profile.json"

INTEREST_KEYWORDS = {
    "music": ["music", "song", "sing", "guitar", "piano", "playlist", "concert", "band", "album", "melody", "rap", "hip hop", "jazz", "rock", "classical", "k-pop", "pop music"],
    "gaming": ["game", "gaming", "console", "xbox", "playstation", "nintendo", "steam", "minecraft", "rpg", "fps", "multiplayer", "bgmi", "valorant"],
    "coding": ["code", "coding", "programming", "python", "javascript", "react", "software", "web dev", "developer", "github", "algorithm"],
    "movies": ["movie", "film", "cinema", "netflix", "series", "anime", "marvel", "disney", "horror", "comedy", "drama", "sci-fi", "documentary", "bollywood"],
    "books": ["book", "reading", "novel", "fiction", "library", "author", "poem", "story", "literature", "fantasy", "manga", "comic"],
    "sports": ["sport", "gym", "workout", "football", "soccer", "basketball", "tennis", "cricket", "running", "yoga", "fitness", "swim", "badminton"],
    "food": ["food", "cooking", "recipe", "dinner", "lunch", "breakfast", "coffee", "chai", "momos", "biryani", "chocolate", "pizza", "pasta", "sushi", "baking", "cuisine"],
    "travel": ["travel", "trip", "vacation", "journey", "adventure", "beach", "mountain", "abroad", "flight", "hotel", "tourism", "goa", "manali"],
    "animals": ["cat", "dog", "pet", "animal", "kitten", "puppy", "bird", "wildlife", "rabbit"],
    "art": ["art", "draw", "paint", "sketch", "creative", "design", "craft", "photography", "digital art", "illustration"],
    "science": ["science", "space", "physics", "biology", "chemistry", "nasa", "isro", "robot", "robotics", "technology", "experiment"],
    "fashion": ["fashion", "style", "outfit", "clothes", "dress", "shoes", "makeup", "beauty", "sneakers"],
    "health": ["health", "mental health", "meditation", "wellness", "self-care", "sleep", "anxiety", "stress"],
}

_COMPILED_INTEREST_RULES = {
    topic: [re.compile(rf"\b{re.escape(kw)}\b", re.I) for kw in kws]
    for topic, kws in INTEREST_KEYWORDS.items()
}

LIKE_PATTERN = re.compile(r"\b(?:i|we|i'm|i am|mujhe|mjhe)\s+(?:really\s+)?(?:love|like|enjoy|adore|am\s+(?:into|fond\s+of)|pasand\s+hai)\s+([^,.!?\n]+)", re.I)
DISLIKE_PATTERN = re.compile(r"\b(?:i|we|i'm|i am|mujhe|mjhe)\s+(?:really\s+)?(?:hate|dislike|detest|can'?t\s+stand|don'?t\s+like|am\s+not\s+(?:into|fond\s+of))\s+([^,.!?\n]+)", re.I)
NAME_PATTERN = re.compile(r"\b(?:i am|i'm|my name is|call me|you can call me)\s+(\w+)\b", re.I)

_NON_NAME_WORDS = frozenset({
    "you", "your", "the", "a", "an", "my", "me", "i", "not", "just", "so", "very", "really",
    "good", "fine", "great", "okay", "ok", "alright", "well", "bad", "sad", "happy", "angry", "mad",
    "tired", "sleepy", "exhausted", "stressed", "worried", "anxious", "scared", "bored",
    "lonely", "upset", "hurt", "broken", "confused", "lost", "busy", "free", "ready",
    "back", "here", "home", "sorry", "hungry", "thirsty", "sick", "ill", "excited",
    "curious", "sure", "right", "wrong", "new", "old", "alone", "done", "trying",
    "going", "feeling", "doing", "thinking", "working", "studying", "waiting", "looking",
    "chill", "chilling", "single", "taken", "coding", "eating", "driving", "walking",
    "theek", "thik", "mast", "badiya", "badhiya", "pagal", "indian", "late", "early",
    "hai", "ho", "hoon", "hu", "later", "tonight", "today", "tomorrow", "annoyed",
    "joking", "kidding", "serious", "leaving", "coming", "sleeping", "listening",
    "boy", "girl", "man", "woman", "student",
})
_STRONG_NAME_PATTERN = re.compile(r"\b(?:my name is|mera naam|call me|you can call me)\s+([A-Za-z]{2,20})\b", re.I)
_SOFT_NAME_PATTERN = re.compile(r"^\s*(?:i am|i'm)\s+([A-Za-z]{2,20})\s*[.!?,]*\s*$", re.I)


class UserProfiler:
    """Builds and maintains a user profile from conversation data."""

    def __init__(self, profile_path=PROFILE_FILE):
        self.profile_path = profile_path
        self.profile = self.load_profile()

    def default_profile(self):
        return {
            "user_name_detected": None,
            "bio": "",
            "interests": [],
            "likes": [],
            "dislikes": [],
            "communication_style": {
                "avg_message_length": 0,
                "total_messages": 0,
                "total_chars": 0,
                "emoji_count": 0,
                "common_intents": {},
                "favorite_mod": "pyaari",
                "mod_usage": {},
                "session_count": 0,
            },
            "personality_notes": [],
            "last_updated": None,
        }

    def load_profile(self):
        defaults = self.default_profile()
        if os.path.exists(self.profile_path):
            try:
                with open(self.profile_path, "r", encoding="utf-8") as f:
                    loaded = json.load(f)
                    if isinstance(loaded, dict):
                        for k, v in defaults.items():
                            if k == "communication_style" and isinstance(loaded.get(k), dict):
                                for ck, cv in v.items():
                                    loaded[k].setdefault(ck, cv)
                            else:
                                loaded.setdefault(k, v)
                        return loaded
            except (json.JSONDecodeError, IOError):
                pass
        return defaults

    def save_profile(self):
        self.profile["last_updated"] = delhi_now().isoformat()
        atomic_write_json(self.profile_path, self.profile)

    def update_from_message(self, text, intent, state):
        p = self.profile
        name = self._extract_name(text)
        if name:
            p["user_name_detected"] = name

        for interest in self._extract_interests(text):
            if interest not in p["interests"]:
                p["interests"].append(interest)

        likes, dislikes = self._extract_likes_dislikes(text)
        for item in likes:
            if item not in p["likes"]:
                p["likes"].append(item)
        for item in dislikes:
            if item not in p["dislikes"]:
                p["dislikes"].append(item)

        cs = p["communication_style"]
        cs["total_messages"] += 1
        cs["total_chars"] += len(text)
        cs["avg_message_length"] = cs["total_chars"] // max(1, cs["total_messages"])

        emoji_ranges = (
            (0x1F300, 0x1FAFF),
            (0x2600, 0x27BF),
        )
        for ch in text:
            cp = ord(ch)
            if any(lo <= cp <= hi for lo, hi in emoji_ranges):
                cs["emoji_count"] += 1
                break

        cs["common_intents"][intent] = cs["common_intents"].get(intent, 0) + 1

        mod = resolve_mod_key(state.get("mod", "pyaari"))
        cs["mod_usage"][mod] = cs["mod_usage"].get(mod, 0) + 1
        if cs["mod_usage"]:
            cs["favorite_mod"] = max(cs["mod_usage"], key=cs["mod_usage"].get)

        self._generate_notes(text)

        self.save_profile()

    def _extract_name(self, text):
        strong = _STRONG_NAME_PATTERN.search(text or "")
        if strong:
            candidate = strong.group(1).strip()
            if candidate.lower() not in _NON_NAME_WORDS:
                return candidate.title()
        soft = _SOFT_NAME_PATTERN.match(text or "")
        if soft:
            candidate = soft.group(1).strip()
            if candidate.lower() not in _NON_NAME_WORDS:
                return candidate.title()
        return None

    def _extract_interests(self, text):
        """Word-boundary topic matching (prevents substring hallucinations)."""
        t = text or ""
        found = []
        for topic, patterns in _COMPILED_INTEREST_RULES.items():
            if any(pat.search(t) for pat in patterns):
                found.append(topic)
        return found

    def _extract_likes_dislikes(self, text):
        """Extract likes/dislikes from first-person declarative clauses (skips questions)."""
        likes = []
        dislikes = []
        norm_text = (text or "").strip().lower()
        if not norm_text or "?" in norm_text:
            return likes, dislikes

        sentences = re.split(r"[.!?\n]+", norm_text)
        stop_words = r"\b(?:the|a|an|to|very|really|so|quite|now|today|actually|haha+|hehe+|lol|yaar|babe)\b"
        bare_like = re.compile(r"\b(?:love|like|enjoy|adore)\s+([^,.!?\n]+)", re.I)
        bare_dislike = re.compile(r"\b(?:hate|dislike|detest|can'?t\s+stand|don'?t\s+like)\s+([^,.!?\n]+)", re.I)
        hindi_sov_like = re.compile(r"\b(?:mujhe|mjhe)\s+([^,.!?\n]+?)\s+pasand\s+hai\b", re.I)
        hindi_sov_dislike = re.compile(r"\b(?:mujhe|mjhe)\s+([^,.!?\n]+?)\s+pasand\s+nahi\b", re.I)

        for sent in sentences:
            s = sent.strip()
            if not s or re.search(r"\b(?:you|your|tum|aap|do we|would you)\b", s):
                continue
            has_first_person = bool(re.search(r"\b(?:i|i'm|i am|we|mujhe|mjhe)\b", s))
            clauses = re.split(r"[,;]+|\b(?:and|but|though|aur)\b", s)
            for idx, raw_cl in enumerate(clauses):
                cl = raw_cl.strip()
                if not cl:
                    continue
                is_neg_clause = bool(re.search(r"\b(?:don'?t|do\s+not|never|nahi)\b", cl))
                if idx == 0 or not has_first_person:
                    dislike_matches = list(DISLIKE_PATTERN.finditer(cl)) + list(hindi_sov_dislike.finditer(cl))
                    like_matches = [] if is_neg_clause else (list(LIKE_PATTERN.finditer(cl)) + list(hindi_sov_like.finditer(cl)))
                else:
                    dislike_matches = list(DISLIKE_PATTERN.finditer(cl) if DISLIKE_PATTERN.search(cl) else bare_dislike.finditer(cl)) + list(hindi_sov_dislike.finditer(cl))
                    like_matches = [] if is_neg_clause else (list(LIKE_PATTERN.finditer(cl) if LIKE_PATTERN.search(cl) else bare_like.finditer(cl)) + list(hindi_sov_like.finditer(cl)))
                for m in like_matches:
                    subject = re.sub(r"\s+", " ", re.sub(stop_words, "", m.group(1))).strip()
                    if 2 < len(subject) < 60 and subject not in ("you", "u", "that", "it"):
                        likes.append(subject.capitalize())
                for m in dislike_matches:
                    subject = re.sub(r"\s+", " ", re.sub(stop_words, "", m.group(1))).strip()
                    if 2 < len(subject) < 60 and subject not in ("you", "u", "that", "it"):
                        dislikes.append(subject.capitalize())

        return likes, dislikes

    def _generate_notes(self, text):
        t = (text or "").lower()
        notes = []
        if any(w in t for w in ("why", "how", "what if", "wonder", "curious")):
            notes.append("Curious and loves asking random questions.")
        if any(w in t for w in ("love you", "miss", "hug", "pyaar")):
            notes.append("Affectionate and open with feelings.")
        if any(w in t for w in ("sad", "lonely", "crying", "hurt", "udaas")):
            notes.append("Opens up emotionally when stressed.")
        if any(w in t for w in ("joke", "funny", "lol", "haha")):
            notes.append("Enjoys playful banter and teasing.")

        pn = self.profile["personality_notes"]
        for note in notes:
            if note not in pn:
                pn.append(note)

    def summarize(self):
        """Return compact user profile context for prompts (without robotic labels)."""
        p = self.profile
        parts = []
        name = p.get("user_name_detected")
        if name and name.lower() not in ("user", "none"):
            parts.append(f"Name: {name}")
        if p.get("bio"):
            parts.append(f"About partner: {p['bio'][:140]}")
        if p["interests"]:
            parts.append(f"Interests: {', '.join(p['interests'][:6])}")
        if p["likes"]:
            parts.append(f"Likes: {', '.join(p['likes'][:5])}")
        if p["dislikes"]:
            parts.append(f"Dislikes: {', '.join(p['dislikes'][:5])}")
        if p["personality_notes"]:
            parts.extend(p["personality_notes"][-2:])
        if parts:
            return "PARTNER DETAILS:\n- " + "\n- ".join(parts)
        return ""

    def get_insight_count(self):
        p = self.profile
        return (
            len(p.get("interests", []))
            + len(p.get("likes", []))
            + len(p.get("dislikes", []))
            + len(p.get("personality_notes", []))
            + (1 if p.get("user_name_detected") else 0)
        )

    def clear(self):
        self.profile = self.default_profile()
        self.save_profile()


# ─── Companion Profile ────────────────────────────────────────────
def default_companion_profile():
    return {
        "name": "Sofia",
        "bio": "22 · Design student, masala chai & late-night banter ✨",
        "greeting": "Heyy! Kahan gayab the aaj? Miss kar rahi thi tumhe 👀",
        "avatar": "/sofia_icon.png",
        "personality_tags": ["pyaari", "teasing", "warm"],
    }


def load_companion_profile(path=COMPANION_PROFILE_FILE):
    defaults = default_companion_profile()
    if os.path.exists(path):
        try:
            with open(path, "r", encoding="utf-8") as f:
                loaded = json.load(f)
                if isinstance(loaded, dict):
                    for k, v in defaults.items():
                        loaded.setdefault(k, v)
                    return loaded
        except (json.JSONDecodeError, IOError):
            pass
    return defaults


def save_companion_profile(profile, path=COMPANION_PROFILE_FILE):
    profile["last_updated"] = delhi_now().isoformat()
    atomic_write_json(path, profile)