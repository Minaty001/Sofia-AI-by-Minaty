"""
Subtext & Sarcasm Detection — Layer 2 of the Emotion Engine.

Detects teasing/sarcasm, passive aggression ("Fine.", "theek hai jaao"),
and hidden emotional needs across English + Roman Hinglish cues.

Enhanced with:
- Hinglish/Indian sarcasm patterns ("achha ji wah", "wah bhai wah")
- Regional passive-aggressive expressions
- Cultural hidden needs (family pressure, shaadi tension, etc.)
- Teasing vs genuine compliment detection
"""

import re

_SARCASM_PATTERNS = [
    re.compile(r"\b(yeah right|sure thing|oh great|oh wonderful|totally fine|just great|love that for me)\b", re.I),
    re.compile(r"\b(wow thanks|thanks a lot|big help|achha ji wah|wah bhai wah|bada aaya)\b", re.I),
    # Hinglish sarcasm
    re.compile(r"\b(achha ji wah|wah bhai wah|bada aaya|kya baat hai|badhiya hai|mazza aa gaya)\b", re.I),
    re.compile(r"\b(badiya hai|jhakaas|mind blowing|ekdum mast)\b", re.I),
    # "Achha" with different tones
    re.compile(r"\b(achha\s+(?:ji\s+)?wah|accha\s+(?:ji\s+)?wah)\b", re.I),
]

_PASSIVE_AGGRESSIVE_PATTERNS = [
    re.compile(r"^\s*(fine|whatever|k|nothing|never ?mind|forget it|theek hai|thik hai|rehndo|chhodo|chhoro)[.!]*\s*$", re.I),
    re.compile(r"\b(do whatever you want|if you say so|doesn'?t matter|don'?t worry about me|jaao apne kaam|mat karo baat)\b", re.I),
    # Hinglish passive-aggressive
    re.compile(r"^\s*(theek hai\s+jaao|thik\s+hai\s+jao|chalo\s+chhodo|bas\s+ho\s+gaya|ho\s+gaya\s+na)[.!]*\s*$", re.I),
    re.compile(r"\b(karo\s+jo\s+karna\s+hai|jo\s+man\s+hai\s+karo|meri\s+baat\s+mat\s+suno)\b", re.I),
    re.compile(r"\b(ab\s+mujhe\s+mat\s+bolna|mujhe\s+samjhao\s+mat|jao\s+yahan\s+se)\b", re.I),
    # "Haan theek hai" with dismissive tone
    re.compile(r"^\s*(haan\s+theek\s+hai|haan\s+thik\s+hai|ok\s+bye|ok\s+tata)[.!]*\s*$", re.I),
]

_HIDDEN_NEED_PATTERNS = {
    "needs_advice": re.compile(
        r"\b(what should i|should i|how do i|help me decide|confused|don'?t know what to do|kya karu|kya karun|samajh nahi|kya\s+karna\s+chahiye)\b",
        re.I,
    ),
    "needs_reassurance": re.compile(
        r"\b(do you still|scared|worried|nervous|not good enough|messing up|fail|dar lag|naraaz ho|naraz ho|gussa ho|sach batao|pyaar\s+hai|pyaar\s+karta|pyaar\s+karti)\b",
        re.I,
    ),
    "needs_distraction": re.compile(
        r"\b(bored|distract me|cheer me up|tell me a joke|bore ho raha|bore ho rahi|kuch sunao|mood off|time pass|entertain)\b",
        re.I,
    ),
    "needs_venting": re.compile(
        r"\b(just need to talk|listen to me|rough day|tired of everything|so done|had enough|exhausted|bahut thak|dimag kharab|sun lo|baat karni hai)\b",
        re.I,
    ),
    # Cultural hidden needs
    "needs_family_support": re.compile(
        r"\b(mummy|papa|mom|dad|family|parents|shaadi|marriage|rishta|rishtedar|gharwale|parents\s+pressure)\b",
        re.I,
    ),
    "needs_commitment_clarity": re.compile(
        r"\b(future|shaadi|marriage|commitment|serious|long term|settle down|ghar basana|rishta pakka)\b",
        re.I,
    ),
    "needs_space": re.compile(
        r"\b(space|alone time|me time|break|distance|breather|thoda time|apne aap ko time)\b",
        re.I,
    ),
    "needs_affection": re.compile(
        r"\b(hug|kiss|cuddle|hold me|pyaar|pyaar chahiye|pyaar do|pyaar dikhao|meethi baatein|pamper)\b",
        re.I,
    ),
    "needs_validation": re.compile(
        r"\b(am i right|sahi hun|sahi hai|theek kiya|validate|samjho|sun lo|maan lo)\b",
        re.I,
    ),
}

# Teasing vs genuine compliment patterns
_TEASING_PATTERNS = [
    re.compile(r"\b(pagal|pagle|pagli|buddhu|gadha|ullu|chutiya|bakwas|nonsense)\b", re.I),
    re.compile(r"\b(mazaak|mazaak kar raha|mazaak kar rahi|joke|just kidding|sirf mazaak)\b", re.I),
    re.compile(r"\b(tere ko|tu|tumko|tumhe)\s+(pata|malum|pata hai)\b", re.I),
    # Hinglish teasing
    re.compile(r"\b(chal\schal|chalo\schalo|arre\s+yaar|arre\s+baba|chhodo\s+na|chhodo\s+yaar)\b", re.I),
]

_GENUINE_COMPLIMENT_PATTERNS = [
    re.compile(r"\b(beautiful|gorgeous|stunning|handsome|cute|adorable|sweet|kind|amazing|wonderful|best|perfect)\b", re.I),
    re.compile(r"\b(khoobsurat|pyaari|pyaara|sundar|accha|achha|badhiya|mast|jhakaas)\b", re.I),
    re.compile(r"\b(pyaar|pyaar karti|pyaar karta|pyaar hai|miss you|miss kar)\b", re.I),
]


class SubtextAnalyzer:
    """Analyzes user messages for subtext, sarcasm, sulking/passive aggression, and hidden needs."""

    async def analyze(self, text: str, context: dict = None) -> dict:
        t = (text or "").strip()
        if not t:
            return {
                "sarcasm_score": 0.0,
                "hidden_need": None,
                "passive_aggression": False,
                "irony": False,
                "teasing_detected": False,
                "genuine_compliment": False,
            }

        sarcasm_hits = sum(1 for pat in _SARCASM_PATTERNS if pat.search(t))
        passive_aggression = any(pat.search(t) for pat in _PASSIVE_AGGRESSIVE_PATTERNS)

        has_pos = bool(re.search(r"\b(great|fine|good|amazing|awesome|nice|lovely|mast)\b", t, re.I))
        has_neg = bool(re.search(r"\b(hate|worst|ruined|broken|terrible|ugh|sigh|sad|bekaar|kharab)\b", t, re.I))
        # Avoid flagging ordinary phrases like "good day, just tired" as irony unless harsh contrast exists
        irony = (has_pos and has_neg) or (sarcasm_hits >= 2)

        sarcasm_score = min(1.0, (sarcasm_hits * 0.35) + (0.25 if irony else 0.0) + (0.2 if passive_aggression else 0.0))

        # Detect teasing
        teasing_detected = any(pat.search(t) for pat in _TEASING_PATTERNS)
        
        # Detect genuine compliment
        genuine_compliment = any(pat.search(t) for pat in _GENUINE_COMPLIMENT_PATTERNS)

        hidden_need = None
        for need_label, pat in _HIDDEN_NEED_PATTERNS.items():
            if pat.search(t):
                hidden_need = need_label
                break

        if hidden_need is None and passive_aggression:
            hidden_need = "needs_reassurance"

        return {
            "sarcasm_score": round(sarcasm_score, 2),
            "hidden_need": hidden_need,
            "passive_aggression": passive_aggression,
            "irony": irony,
            "teasing_detected": teasing_detected,
            "genuine_compliment": genuine_compliment,
        }