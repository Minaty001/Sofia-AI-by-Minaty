"""
Lightweight Memory Store — Zero-dependency semantic-style recall for Termux/ARM64.

Provides the same add_memory() / retrieve_context() interface as VectorMemory,
persisting memories to a compact JSON file and scoring relevance with TF-IDF
cosine similarity + recency boost. Works everywhere with pure Python.

Enhanced with:
- Time-aware contextual recall (morning/evening/late-night contexts)
- Relationship stage tracking at memory creation
- Topic tagging for better retrieval
- Emotional valence tracking
"""

import json
import math
import os
import re
import uuid
from collections import Counter
from datetime import datetime

_TOKEN_RE = re.compile(r"[^\W_']+(?:'[^\W_']+)?", re.UNICODE)
_STOPWORDS = frozenset({
    "i", "me", "my", "you", "your", "we", "the", "a", "an", "is", "are", "was",
    "were", "be", "to", "of", "and", "or", "in", "on", "at", "for", "with", "it",
    "that", "this", "user", "ai", "do", "did", "have", "has", "so", "just",
})

# Topic keywords for auto-tagging
TOPIC_KEYWORDS = {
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

def _tokenize(text: str) -> list:
    return [tok for tok in _TOKEN_RE.findall((text or "").lower()) if len(tok) > 1 and tok not in _STOPWORDS]


def _extract_topics(text: str) -> list:
    """Extract topics from text based on keyword matching."""
    text_lower = (text or "").lower()
    topics = []
    for topic, keywords in TOPIC_KEYWORDS.items():
        if any(kw in text_lower for kw in keywords):
            topics.append(topic)
    return topics


def _get_time_context() -> str:
    """Get time context for memory tagging."""
    hour = datetime.now().hour
    if 5 <= hour < 8:
        return "early_morning"
    elif 8 <= hour < 12:
        return "morning"
    elif 12 <= hour < 17:
        return "afternoon"
    elif 17 <= hour < 21:
        return "evening"
    elif 21 <= hour < 24:
        return "night"
    else:
        return "late_night"


from brain import atomic_write_json


class LightweightMemory:
    """Zero-dependency TF-IDF semantic memory store persisted to JSON."""

    def __init__(self, path: str = "memories_index.json", max_items: int = 400):
        self.path = path
        self.max_items = max_items
        self._items = self._load()
        self._df = Counter()
        self._rebuild_df()

    def _rebuild_df(self):
        self._df.clear()
        for item in self._items:
            self._df.update(set(item.get("tokens", [])))

    def _ensure_deps(self):
        return True

    def _load(self) -> list:
        if os.path.exists(self.path):
            try:
                with open(self.path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    if isinstance(data, list):
                        return data[-self.max_items:]
            except (json.JSONDecodeError, IOError):
                pass
        return []

    def _save(self):
        atomic_write_json(self.path, self._items[-self.max_items:])

    def add_memory(
        self,
        user_text: str,
        ai_response: str,
        emotion_tag: str = "neutral",
        importance: float = 0.5,
        valence: float = 0.0,
        arousal: float = 0.0,
        relationship_stage: str = "talking_stage",
        mod: str = "pyaari",
    ) -> str:
        raw_ai = re.sub(r"\[Thinking:[\s\S]*?\]\s*", "", ai_response or "").strip()
        lines = raw_ai.splitlines()
        snippet = lines[0][:80] if lines else ""
        doc = f"Partner shared ({emotion_tag}): {user_text} — remembered context: {snippet}" if snippet else f"Partner shared ({emotion_tag}): {user_text}"
        mem_id = str(uuid.uuid4())
        
        # Extract topics from conversation
        combined_text = f"{user_text} {ai_response}"
        topics = _extract_topics(combined_text)
        time_context = _get_time_context()
        
        # Tokenize with topics and time context for better retrieval
        tokens = _tokenize(f"{user_text} {snippet} {emotion_tag} {' '.join(topics)} {time_context}")
        
        self._items.append({
            "id": mem_id,
            "doc": doc,
            "tokens": tokens,
            "emotion": emotion_tag,
            "importance": float(importance),
            "timestamp": datetime.now().isoformat(),
            "time_context": time_context,
            "topics": topics,
            "valence": float(valence),
            "arousal": float(arousal),
            "relationship_stage": relationship_stage,
            "mod": mod,
        })
        self._df.update(set(tokens))
        while len(self._items) > self.max_items:
            evicted = self._items.pop(0)
            for tok in set(evicted.get("tokens", [])):
                if self._df[tok] <= 1:
                    self._df.pop(tok, None)
                else:
                    self._df[tok] -= 1
        self._save()
        return mem_id

    def retrieve_context(self, query: str, n_results: int = 5, 
                         time_context: str = None, 
                         emotion_filter: str = None,
                         topic_filter: str = None) -> list:
        """Retrieve context with optional filters for time, emotion, or topic."""
        if not self._items:
            return []
        q_tokens = _tokenize(query)
        if not q_tokens:
            items = self._items
            if time_context:
                items = [i for i in items if i.get("time_context") == time_context]
            if emotion_filter:
                items = [i for i in items if i.get("emotion") == emotion_filter]
            if topic_filter:
                items = [i for i in items if topic_filter in i.get("topics", [])]
            return [item["doc"] for item in items[-n_results:]]

        n_docs = len(self._items)
        q_tf = Counter(q_tokens)
        q_vec = {
            tok: (cnt / len(q_tokens)) * (math.log((n_docs + 1) / (self._df.get(tok, 0) + 1)) + 1.0)
            for tok, cnt in q_tf.items()
        }
        q_norm = math.sqrt(sum(v * v for v in q_vec.values())) or 1.0

        scored = []
        for idx, item in enumerate(self._items):
            # Apply filters
            if time_context and item.get("time_context") != time_context:
                continue
            if emotion_filter and item.get("emotion") != emotion_filter:
                continue
            if topic_filter and topic_filter not in item.get("topics", []):
                continue
            
            toks = item.get("tokens", [])
            if not toks:
                continue
            d_tf = Counter(toks)
            d_vec = {
                tok: (cnt / len(toks)) * (math.log((n_docs + 1) / (self._df.get(tok, 0) + 1)) + 1.0)
                for tok, cnt in d_tf.items()
            }
            dot = sum(q_vec[t] * d_vec.get(t, 0.0) for t in q_vec)
            if dot <= 0:
                continue
            d_norm = math.sqrt(sum(v * v for v in d_vec.values())) or 1.0
            cos_sim = dot / (q_norm * d_norm)
            recency_bonus = 0.05 * (idx / max(1, n_docs))
            imp_bonus = 0.05 * float(item.get("importance", 0.5))
            
            # Boost score for matching time context
            context_bonus = 0.0
            if time_context and item.get("time_context") == time_context:
                context_bonus = 0.1
            # Boost for matching emotion
            if emotion_filter and item.get("emotion") == emotion_filter:
                context_bonus += 0.1
            # Boost for matching topic
            if topic_filter and topic_filter in item.get("topics", []):
                context_bonus += 0.1
                
            scored.append((cos_sim + recency_bonus + imp_bonus + context_bonus, item["doc"]))

        scored.sort(key=lambda x: -x[0])
        return [doc for _, doc in scored[:n_results]]

    def count(self) -> int:
        return len(self._items)

    def clear(self):
        self._items = []
        self._df.clear()
        self._save()
