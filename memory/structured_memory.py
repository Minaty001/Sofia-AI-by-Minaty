"""
Structured Memory System — Three-layer memory with confidence-scoped persistence.

Layers:
  - short_term:  Current conversation context (derived from live chat history, ephemeral)
  - long_term:   Important personal details and preferences (structured facts, persistent)
  - episodic:    Important shared conversations and events (timestamped, retrievable)

Each memory record:
{
  "id": "<uuid>",
  "type": "user_preference|emotional_support|personal_detail|shared_event|conversation_fact",
  "category": "emotional_support|food|work|travel|health|family|relationship|entertainment|money|sleep|other",
  "fact": "Human-readable fact string",
  "confidence": 0.0-1.0,          # How certain we are this is true
  "source": "explicit_conversation|observed_behavior|inferred_preference|system_inferred",
  "created_at": "ISO 8601 timestamp",
  "updated_at": "ISO 8601 timestamp",
  "layer": "short_term|long_term|episodic",
  "importance": 0.0-1.0,          # How important to remember (0=trivial, 1=critical)
  "emotion_tag": "neutral",       # Detected emotion at creation time
  "valence": -1.0 to 1.0,         # Emotional polarity
  "access_count": 0,              # How many times this memory was retrieved
  "last_accessed": null           # ISO 8601 timestamp of last retrieval
}

Auto-persistence rules:
  - Emotional-support statements (type="emotional_support") are NEVER auto-promoted
    to long_term. They live in short_term or episodic only. This prevents turning
    a fleeting "I'm sad today" into a permanent fact about the partner.
  - Long_term promotion requires confidence >= LONG_TERM_CONFIDENCE_THRESHOLD.
  - Episodic retention requires importance >= EPISODIC_IMPORTANCE_THRESHOLD.
  - Automatic learning can be disabled entirely via set_learning_enabled(False).
"""

import json
import os
import re
import uuid
from datetime import datetime
from collections import Counter

from brain import atomic_write_json

# Thresholds
LONG_TERM_CONFIDENCE_THRESHOLD = 0.75
EPISODIC_IMPORTANCE_THRESHOLD = 0.5

VALID_TYPES = frozenset({
    "user_preference", "emotional_support", "personal_detail",
    "shared_event", "conversation_fact", "conversation_summary",
})
VALID_CATEGORIES = frozenset({
    "emotional_support", "food", "work", "travel", "health",
    "family", "relationship", "entertainment", "money", "sleep", "other",
})
VALID_LAYERS = frozenset({"short_term", "long_term", "episodic"})

# Max items per layer (cap prevents unbounded growth)
LAYER_CAPS = {
    "short_term": 100,
    "long_term": 500,
    "episodic": 250,
}

# Topic keywords reused from LightweightMemory for auto-tagging
_TOPIC_KEYWORDS = {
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

_TOKEN_RE = re.compile(r"[^\W_']+(?:'[^\W_']+)?", re.UNICODE)
_STOPWORDS = frozenset({
    "i", "me", "my", "you", "your", "we", "the", "a", "an", "is", "are", "was",
    "were", "be", "to", "of", "and", "or", "in", "on", "at", "for", "with", "it",
    "that", "this", "user", "ai", "do", "did", "have", "has", "so", "just",
})


def _tokenize(text: str) -> list:
    return [tok for tok in _TOKEN_RE.findall((text or "").lower()) if len(tok) > 1 and tok not in _STOPWORDS]


def _extract_category(text: str) -> str:
    """Auto-detect category from text using keyword matching."""
    text_lower = (text or "").lower()
    for category, keywords in _TOPIC_KEYWORDS.items():
        if any(kw in text_lower for kw in keywords):
            return category
    return "other"


def _keyword_overlap_score(query: str, text: str, rec_category: str = None) -> float:
    """Simple keyword overlap scoring for relevance ranking without embeddings.
    
    Uses both token overlap and substring matching for better recall.
    """
    q_tokens = set(_tokenize(query))
    t_tokens = set(_tokenize(text))
    
    # Also check for direct substring matches (important for "user" -> "user" in fact)
    query_lower = (query or "").lower()
    text_lower = (text or "").lower()
    
    # Token overlap score
    token_score = 0.0
    if q_tokens and t_tokens:
        overlap = len(q_tokens & t_tokens)
        token_score = overlap / max(len(q_tokens), len(t_tokens))
    
    # Substring bonus: check if any query word (len > 2) appears in text
    substring_bonus = 0.0
    for qt in q_tokens:
        if len(qt) > 2 and qt in text_lower:
            substring_bonus += 0.15
    
    # Category/keyword bonus: check if query contains topic keywords that match text
    category_bonus = 0.0
    for category, keywords in _TOPIC_KEYWORDS.items():
        for kw in keywords:
            if kw in query_lower and kw in text_lower:
                category_bonus += 0.2
                break
    
    # Direct category match bonus
    if rec_category and rec_category != "other":
        # Check if query contains keywords from the record's category
        cat_keywords = _TOPIC_KEYWORDS.get(rec_category, [])
        for kw in cat_keywords:
            if kw in query_lower:
                category_bonus += 0.3
                break
        # Also check if the category name itself is in the query
        if rec_category in query_lower:
            category_bonus += 0.3
    
    total_score = token_score + substring_bonus + category_bonus
    return min(total_score, 1.0)  # Cap at 1.0


def _iso_now() -> str:
    return datetime.now().isoformat()


def _empty_record() -> dict:
    return {
        "short_term": [],
        "long_term": [],
        "episodic": [],
    }


class StructuredMemory:
    """Three-layer structured memory store persisted to JSON.

    Provides typed, confidence-scoped memory records with full CRUD controls
    and a learnable enable/disable switch. Thin wrapper around LightweightMemory
    for episodic retrieval when available.
    """

    def __init__(self, path: str = "structured_memories.json", max_items_per_layer: dict | None = None):
        self.path = path
        self._data = _empty_record()
        self._index: dict[str, dict] = {}  # id -> record
        self._learning_enabled = True
        self._caps = dict(LAYER_CAPS)
        if max_items_per_layer:
            self._caps.update(max_items_per_layer)
        self._load()

    # ── Persistence ──────────────────────────────────────────────

    def _load(self):
        if not os.path.exists(self.path):
            return
        try:
            with open(self.path, "r", encoding="utf-8") as f:
                data = json.load(f)
            if not isinstance(data, dict):
                return
            for layer in VALID_LAYERS:
                items = data.get(layer, [])
                if isinstance(items, list):
                    self._data[layer] = items[-self._caps[layer]:]
            # Rebuild index and learning flag
            for layer in VALID_LAYERS:
                for rec in self._data[layer]:
                    if isinstance(rec, dict) and rec.get("id"):
                        self._index[rec["id"]] = rec
            if isinstance(data.get("learning_enabled"), bool):
                self._learning_enabled = data["learning_enabled"]
        except (json.JSONDecodeError, IOError):
            self._data = _empty_record()
            self._index = {}

    def _save(self):
        payload = {}
        for layer in VALID_LAYERS:
            payload[layer] = self._data[layer][-self._caps[layer]:]
        payload["learning_enabled"] = self._learning_enabled
        atomic_write_json(self.path, payload)

    # ── Learning control ─────────────────────────────────────────

    def is_learning_enabled(self) -> bool:
        return self._learning_enabled

    def set_learning_enabled(self, enabled: bool) -> None:
        self._learning_enabled = bool(enabled)
        self._save()

    # ── Core operations ──────────────────────────────────────────

    def add_memory(
        self,
        fact: str,
        *,
        type: str = "conversation_fact",
        category: str | None = None,
        confidence: float = 0.5,
        source: str = "observed_behavior",
        layer: str | None = None,
        importance: float = 0.5,
        emotion_tag: str = "neutral",
        valence: float = 0.0,
    ) -> str | None:
        """Add a structured memory record.

        Returns the record id, or None if automatic learning is disabled or
        the record does not meet persistence thresholds for its layer.
        """
        if not self._learning_enabled or not fact or not fact.strip():
            return None

        # Normalize fields
        if type not in VALID_TYPES:
            type = "conversation_fact"
        if category is None or category not in VALID_CATEGORIES:
            category = _extract_category(fact)
        confidence = max(0.0, min(1.0, float(confidence)))
        importance = max(0.0, min(1.0, float(importance)))
        valence = max(-1.0, min(1.0, float(valence)))

        # Determine layer: caller-specified or auto-derived
        if layer is None or layer not in VALID_LAYERS:
            layer = self._derive_layer(type, confidence, importance)

        # Persistence rules — do not auto-save every emotional statement as a
        # permanent long-term fact. Emotional-support turns stay short-term or
        # episodic only.
        if layer == "long_term" and confidence < LONG_TERM_CONFIDENCE_THRESHOLD:
            # Downgrade to episodic if important enough, otherwise drop
            if importance >= EPISODIC_IMPORTANCE_THRESHOLD:
                layer = "episodic"
            else:
                return None
        if layer == "episodic" and importance < EPISODIC_IMPORTANCE_THRESHOLD:
            return None
        # Drop very low-importance emotional-support statements entirely; they
        # are not worth persisting even as short-term memories.
        if type == "emotional_support" and layer == "short_term" and importance < EPISODIC_IMPORTANCE_THRESHOLD:
            return None

        record = {
            "id": str(uuid.uuid4()),
            "type": type,
            "category": category,
            "fact": fact.strip(),
            "confidence": round(confidence, 2),
            "source": source,
            "created_at": _iso_now(),
            "updated_at": _iso_now(),
            "layer": layer,
            "importance": round(importance, 2),
            "emotion_tag": emotion_tag,
            "valence": round(valence, 2),
            "access_count": 0,
            "last_accessed": None,
        }

        self._data[layer].append(record)
        self._index[record["id"]] = record

        # Enforce caps (evict oldest first)
        while len(self._data[layer]) > self._caps[layer]:
            evicted = self._data[layer].pop(0)
            self._index.pop(evicted.get("id"), None)

        self._save()
        return record["id"]

    def _derive_layer(self, type: str, confidence: float, importance: float) -> str:
        """Auto-assign a layer based on type and scores."""
        # Emotional-support statements never become permanent long-term facts.
        if type == "emotional_support":
            return "episodic" if importance >= EPISODIC_IMPORTANCE_THRESHOLD else "short_term"
        if type in ("user_preference", "personal_detail") and confidence >= LONG_TERM_CONFIDENCE_THRESHOLD:
            return "long_term"
        if type == "shared_event":
            return "episodic"
        if type == "conversation_fact" and confidence >= LONG_TERM_CONFIDENCE_THRESHOLD:
            return "long_term"
        if type == "conversation_summary":
            return "long_term"  # Summaries are always long-term
        return "short_term"

    def get_memories(
        self,
        *,
        layer: str | None = None,
        type: str | None = None,
        category: str | None = None,
        limit: int = 50,
    ) -> list:
        """Retrieve memories with optional filters. Updates access_count."""
        results = []
        layers = [layer] if layer else list(VALID_LAYERS)
        for l in layers:
            if l not in VALID_LAYERS:
                continue
            for rec in self._data[l]:
                if type and rec.get("type") != type:
                    continue
                if category and rec.get("category") != category:
                    continue
                rec = dict(rec)
                rec["access_count"] = rec.get("access_count", 0) + 1
                rec["last_accessed"] = _iso_now()
                results.append(rec)
        # Newest first
        results.sort(key=lambda r: r.get("created_at", ""), reverse=True)
        if limit is not None:
            results = results[:limit]
        self._save()
        return results

    def search_memories(
        self,
        query: str,
        *,
        layer: str | None = None,
        type: str | None = None,
        category: str | None = None,
        limit: int = 10,
        min_score: float = 0.05,
    ) -> list:
        """Search memories by keyword relevance to a query.
        
        Args:
            query: Search query string
            layer: Optional layer filter
            type: Optional type filter
            category: Optional category filter
            limit: Max results
            min_score: Minimum relevance score (0-1)
        
        Returns:
            List of memory records with added 'relevance_score' field, sorted by relevance
        """
        results = []
        layers = [layer] if layer else list(VALID_LAYERS)
        for l in layers:
            if l not in VALID_LAYERS:
                continue
            for rec in self._data[l]:
                if type and rec.get("type") != type:
                    continue
                if category and rec.get("category") != category:
                    continue
                # Score relevance using keyword overlap (pass category for better scoring)
                rec_category = rec.get("category")
                score = _keyword_overlap_score(query, rec.get("fact", ""), rec_category=rec_category)
                if score >= min_score:
                    rec_copy = dict(rec)
                    rec_copy["relevance_score"] = round(score, 3)
                    rec_copy["access_count"] = rec_copy.get("access_count", 0) + 1
                    rec_copy["last_accessed"] = _iso_now()
                    results.append(rec_copy)
        # Sort by relevance (highest first), then by recency
        results.sort(key=lambda r: (r.get("relevance_score", 0), r.get("created_at", "")), reverse=True)
        if limit is not None:
            results = results[:limit]
        # Persist access stats
        for rec in results:
            layer_name = rec.get("layer")
            if layer_name in VALID_LAYERS:
                for i, existing in enumerate(self._data[layer_name]):
                    if existing.get("id") == rec["id"]:
                        self._data[layer_name][i]["access_count"] = rec["access_count"]
                        self._data[layer_name][i]["last_accessed"] = rec["last_accessed"]
                        break
        self._save()
        return results

    def get_memory(self, memory_id: str) -> dict | None:
        """Get a single record by id (updates access_count)."""
        rec = self._index.get(memory_id)
        if rec is None:
            return None
        rec = dict(rec)
        rec["access_count"] = rec.get("access_count", 0) + 1
        rec["last_accessed"] = _iso_now()
        # Persist the updated access stats in the source layer
        layer = rec.get("layer")
        if layer in VALID_LAYERS:
            for i, existing in enumerate(self._data[layer]):
                if existing.get("id") == memory_id:
                    self._data[layer][i]["access_count"] = rec["access_count"]
                    self._data[layer][i]["last_accessed"] = rec["last_accessed"]
                    break
            self._save()
        return rec

    def update_memory(
        self,
        memory_id: str,
        *,
        fact: str | None = None,
        type: str | None = None,
        category: str | None = None,
        confidence: float | None = None,
        importance: float | None = None,
        emotion_tag: str | None = None,
        valence: float | None = None,
    ) -> bool:
        """Edit an existing memory record. Returns True if updated."""
        rec = self._index.get(memory_id)
        if rec is None:
            return False

        layer = rec.get("layer", "short_term")
        if layer not in VALID_LAYERS:
            layer = "short_term"

        if fact is not None:
            rec["fact"] = fact.strip()
        if type is not None:
            rec["type"] = type if type in VALID_TYPES else "conversation_fact"
        if category is not None:
            rec["category"] = category if category in VALID_CATEGORIES else "other"
        if confidence is not None:
            rec["confidence"] = round(max(0.0, min(1.0, float(confidence))), 2)
        if importance is not None:
            rec["importance"] = round(max(0.0, min(1.0, float(importance))), 2)
        if emotion_tag is not None:
            rec["emotion_tag"] = emotion_tag
        if valence is not None:
            rec["valence"] = round(max(-1.0, min(1.0, float(valence))), 2)
        rec["updated_at"] = _iso_now()

        # Re-index (layer unchanged; if caller wants layer change, use move_memory)
        self._index[memory_id] = rec
        for i, existing in enumerate(self._data[layer]):
            if existing.get("id") == memory_id:
                self._data[layer][i] = rec
                break
        self._save()
        return True

    def move_memory(self, memory_id: str, new_layer: str) -> bool:
        """Move a record between layers. Returns True if moved."""
        if new_layer not in VALID_LAYERS:
            return False
        rec = self._index.get(memory_id)
        if rec is None:
            return False
        old_layer = rec.get("layer")
        if old_layer == new_layer:
            return True
        if old_layer in VALID_LAYERS:
            self._data[old_layer] = [r for r in self._data[old_layer] if r.get("id") != memory_id]
        rec["layer"] = new_layer
        rec["updated_at"] = _iso_now()
        self._data[new_layer].append(rec)
        # Enforce cap on destination
        while len(self._data[new_layer]) > self._caps[new_layer]:
            evicted = self._data[new_layer].pop(0)
            self._index.pop(evicted.get("id"), None)
        self._index[memory_id] = rec
        self._save()
        return True

    def delete_memory(self, memory_id: str) -> bool:
        """Delete a memory record. Returns True if deleted."""
        rec = self._index.get(memory_id)
        if rec is None:
            return False
        layer = rec.get("layer")
        if layer in VALID_LAYERS:
            self._data[layer] = [r for r in self._data[layer] if r.get("id") != memory_id]
        self._index.pop(memory_id, None)
        self._save()
        return True

    def forget_memory(self, memory_id: str) -> bool:
        """Forget an individual detail (semantically same as delete, exposed for clarity)."""
        return self.delete_memory(memory_id)

    # ── Layer summaries ──────────────────────────────────────────

    def layer_summary(self) -> dict:
        """Return counts per layer and type/category breakdown."""
        summary = {}
        for layer in VALID_LAYERS:
            items = self._data[layer]
            type_counts = Counter(r.get("type", "other") for r in items)
            cat_counts = Counter(r.get("category", "other") for r in items)
            summary[layer] = {
                "count": len(items),
                "cap": self._caps[layer],
                "by_type": dict(type_counts),
                "by_category": dict(cat_counts),
            }
        summary["learning_enabled"] = self._learning_enabled
        return summary

    def clear_layer(self, layer: str) -> int:
        """Clear all records in a layer. Returns number removed."""
        if layer not in VALID_LAYERS:
            return 0
        removed = len(self._data[layer])
        for rec in self._data[layer]:
            self._index.pop(rec.get("id"), None)
        self._data[layer] = []
        self._save()
        return removed

    def clear_all(self) -> int:
        """Clear all structured memories. Returns total removed."""
        total = sum(len(self._data[l]) for l in VALID_LAYERS)
        self._data = _empty_record()
        self._index = {}
        self._save()
        return total

    def count(self) -> int:
        return sum(len(self._data[l]) for l in VALID_LAYERS)


# Module-level default instance for convenient import
default_structured_memory = StructuredMemory()
