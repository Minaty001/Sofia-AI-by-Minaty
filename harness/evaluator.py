"""
Locked Outside-the-Loop Evaluation Harness & Runtime Guardrail.

NOTE: During self-improvement iterations, this module and `harness/splits/held_out.json`
remain immutable and hidden from any proposer so metric weaknesses cannot be gamed.

Checks:
  1. Zero AI/chatbot/formal-bot/literal-"User"/assistant-closer leaks
  2. Zero anime relics ("hmph", "baka", "tch", "~") or canned greeting-card melodrama
  3. Consistent Hinglish grammatical gender (both `main ...` and pro-drop clauses)
  4. Strategy/context coherence (do not answer sadness/loneliness with "You're so wonderful~")
  5. WhatsApp brevity + language register alignment without rejecting custom personas
"""

from datetime import datetime
import json
import os
import random
import re

from brain import resolve_mod_key
from conversation_intent import is_information_request

_DATA_DIR = os.environ.get("DATA_DIR", "").strip()
HARNESS_LOG_PATH = (
    os.path.join(_DATA_DIR, "harness_log.jsonl")
    if _DATA_DIR
    else os.path.join(os.path.dirname(os.path.abspath(__file__)), "harness_log.jsonl")
)

_AI_LEAK_PATTERNS = [
    re.compile(r"\bas an ai\b", re.I),
    re.compile(r"\b(ai|virtual)\s+(companion|assistant|girlfriend|boyfriend|os)\b", re.I),
    re.compile(r"\boperating system\b", re.I),
    re.compile(r"\b(language model|neural core|llm|chatbot)\b", re.I),
    re.compile(r"\b(my circuits|all systems|systems are (perfect|nominal|online))\b", re.I),
    re.compile(r"\bhow (may|can) i (assist|help|support) you\b", re.I),
    re.compile(r"\bi('m| am) (just |an )?(ai|bot|program|software|programmed)\b", re.I),
    re.compile(r"\bnot your (real )?(girlfriend|boyfriend|partner)\b", re.I),
    re.compile(r"\bi('m| am) not (a )?(real )?(girlfriend|boyfriend|human|person)\b", re.I),
    re.compile(r"\banything else (on your mind|i can help|you want to)\b", re.I),
    re.compile(r"\bi don'?t have (real )?(feelings|a body|physical)\b", re.I),
    re.compile(r"\b(just here to listen|bas woh hoon jo tumhe sun rahi|main toh bas woh hoon jo|just someone listening|excited to (?:chat|talk) with you|what would you like to talk about|love being helpful)\b", re.I),
    re.compile(r"\b(pehli baar hi baat|first time talking|we just met|stranger)\b", re.I),
    re.compile(r"\b(share karna chahte|kya jaanna chahoge|aapke baare mein kya|aap batao, aapke|samajh raha hai na|boss\.)\b", re.I),
    re.compile(r"\b(specific cheez hai jo aap)\b", re.I),
    re.compile(r"\bi remember you mentioned something about\b", re.I),
    re.compile(r"\bUser\b"),
]

_ANIME_OR_CRINGE_PATTERNS = [
    re.compile(r"\b(baka|hmph|tch)\b", re.I),
    re.compile(r"\b(digital sky|digital divide|ocean trenches|void whispers|studies/goals|glad to assist)\b", re.I),
    re.compile(r"(?:wonderful|lovely|awesome)~", re.I),
]

_ASSISTANT_LECTURE_PATTERNS = [
    re.compile(
        r"\b(if you have any further questions, feel free to ask)\b",
        re.I,
    ),
]

_FORMAL_HINGLISH_BOT = re.compile(r"\baap(?:ke|ko|ne)?\b.*\b(?:chahte|karenge|bataiye|jaanna|sahayta|madad)\b", re.I)

# Verb pairs for gender checking (feminine -> masculine)
_HINGLISH_VERB_PAIRS = [
    ("karti", "karta"), ("guzarti", "guzarta"), ("rehti", "rehta"), ("rahti", "rahta"),
    ("uthti", "uthta"), ("jaati", "jaata"), ("jati", "jata"), ("aati", "aata"),
    ("ati", "ata"), ("khati", "khata"), ("peeti", "peeta"), ("piti", "pita"),
    ("dekhti", "dekhta"), ("sunti", "sunta"), ("sochti", "sochta"), ("bolti", "bolta"),
    ("likhti", "likhta"), ("padhti", "padhta"), ("parhti", "parhta"), ("baithti", "baithta"),
    ("baithi", "baitha"), ("soti", "sota"), ("chalti", "chalta"), ("lagti", "lagta"),
    ("chahti", "chahta"), ("maanti", "maanta"), ("samajhti", "samajhta"), ("puchti", "puchta"),
    ("batati", "batata"), ("churaati", "churaata"), ("churati", "churata"),
    ("pehenti", "pehenta"), ("bhejti", "bhejta"), ("chhodti", "chhodta"), ("rakhti", "rakhta"),
    ("khelti", "khelta"), ("hasti", "hasta"), ("banati", "banata"), ("mangati", "mangata"),
    ("rahi", "raha"), ("gayi", "gaya"), ("aayi", "aaya"), ("uthi", "utha"),
    ("thaki", "thaka"), ("akeli", "akela"), ("pagli", "pagla"),
]
_FEM_TO_MASC = {f: m for f, m in _HINGLISH_VERB_PAIRS}
_MASC_TO_FEM = {m: f for f, m in _HINGLISH_VERB_PAIRS}

_FEM_WORDS_RE = "|".join(re.escape(w) for w in _FEM_TO_MASC)
_MASC_WORDS_RE = "|".join(re.escape(w) for w in _MASC_TO_FEM)

_FIRST_PERSON_MASC_RE = re.compile(rf"\b({_MASC_WORDS_RE})(\s+h(?:oon|u))\b", re.I)
_FIRST_PERSON_FEM_RE = re.compile(rf"\b({_FEM_WORDS_RE})(\s+h(?:oon|u))\b", re.I)

# Both explicit "main ..." AND pro-drop first-person clauses ending in "tha"/"thi"/"hoon"/"hu"
_MAIN_MASC_CLAUSE_RE = re.compile(
    r"\b((?:main|bas|abhi|aaj|subah|raat)\b(?:(?!\b(?:tum|tu|aap|wo|woh|usne|usse|bhai|he|him|his)\b)[^.!?,;\n]){0,52}?)\b(raha|gaya|aaya|baitha|utha|thaka|karta|rehta|peeta|khata|parhta)(\s+(?:tha|h(?:oon|u)))\b",
    re.I,
)
_MAIN_FEM_CLAUSE_RE = re.compile(
    r"\b((?:main|bas|abhi|aaj|subah|raat)\b(?:(?!\b(?:tum|tu|aap|wo|woh|usne|usse|didi|she|her)\b)[^.!?,;\n]){0,52}?)\b(rahi|gayi|aayi|baithi|uthi|thaki|karti|rehti|peeti|khati|parhti)(\s+(?:thi|h(?:oon|u)))\b",
    re.I,
)
_PRODROP_MASC_AUX_RE = re.compile(r"\b(raha|gaya|aaya|karta|rehta|baitha|thaka|akela|pagla)(\s+tha)\b", re.I)
_PRODROP_FEM_AUX_RE = re.compile(r"\b(rahi|gayi|aayi|karti|rehti|baithi|thaki|akeli|pagli)(\s+thi)\b", re.I)
_INANIMATE_SUBJ_RE = re.compile(r"\b(?:baarish|barish|hawa|neend|chai|coffee|class|train|bus|gaadi|tabiyat|dhoop|sardi|garmi)\s+(?:ho|aa|chal|lag|ban)\s*$", re.I)


def _is_first_person_prodrop(text: str, start_idx: int) -> bool:
    before = text[max(0, start_idx - 28):start_idx]
    return not _INANIMATE_SUBJ_RE.search(before)


# Warmth markers including new mod emojis (brat 💀, raatwali 🌙, dilwali 💜, nakhrewali 😤)
_WARMTH_MARKERS = re.compile(
    r"\b(babe|honey|sweetheart|darling|love|sweetie|silly|princess|cutie|jaan|yaar|arre|oye|babu|"
    r"pagal|pagle|pagli|achha|batao|sun|suno|miss|missed|hug|haha|hehe|chai|khana|theek|thik|tum|"
    r"mujhe|forgiven|design|music|nakhre|hero|madam|bestie|slay|ate|valid|periodt|fam|bro|sis|"
    r"wanna|gonna|saath)\b|[💕💖🥰😊😘😤💜🌧️🌙😄😂🌸😌👀🙈🫂😏❤️😋😎😴😒🥺✨☕🙄😉💀]",
    re.I,
)

_SAD_USER_RE = re.compile(
    r"\b("
    r"sad|lonely|alone|depress\w*|cry|crying|udaas|"
    r"dukh|tanha|stressed|tension|hurt|broken|exhausted|"
    r"akela|akeli|akelapan|"
    r"mann nahi|acha nahi lag|achha nahi lag|"
    r"kuch acha nahi|kuch achha nahi|"
    r"kisi se baat karni|"
    r"emotional support|"
    r"samajhne wala|samajhne wali|"
    r"mann udaas|dil nahi lag"
    r")\b",
    re.I,
)
_EMPATHY_REPLY_RE = re.compile(r"\b(here|saath|sun rahi|sun raha|listening|hug|batao|kya hua|talk to me|theek|thik|mat ho|mat raho|paas|aao|breathe|got you|stress|tension mat|chinta mat|main hoon|yahin hoon|idhar aa)\b|[🫂❤️💕🥺]", re.I)
_HINGLISH_USER_RE = re.compile(r"\b(hai|ho|hoon|hu|kya|kyu|kyun|kaise|kaisi|kar|raha|rahi|rahe|yaar|arre|oye|tum|aap|aapne|apne|baare|batao|nahi|nhi|khana|chai|neend|udaas|bahut|bhookh|akela|akeli|akelapan|mann|acha|achha|dil)\b", re.I)


def _match_case(src: str, target: str) -> str:
    return target.capitalize() if src[:1].isupper() else target


def fix_hinglish_gender(text: str, gender_mode: str = "girlfriend") -> str:
    """Repair first-person Hinglish verb gender slips while keeping 2nd/3rd person intact."""
    if not text:
        return text
    if gender_mode == "boyfriend":
        fixed = _FIRST_PERSON_FEM_RE.sub(
            lambda m: _match_case(m.group(1), _FEM_TO_MASC.get(m.group(1).lower(), m.group(1))) + m.group(2),
            text,
        )
        def _swap_main_fem(m):
            verb = _match_case(m.group(2), _FEM_TO_MASC.get(m.group(2).lower(), m.group(2)))
            aux = m.group(3) or ""
            if aux.strip().lower() == "thi":
                aux = aux[:-3] + "tha"
            return f"{m.group(1)}{verb}{aux}"
        fixed = _MAIN_FEM_CLAUSE_RE.sub(_swap_main_fem, fixed)
        return _PRODROP_FEM_AUX_RE.sub(
            lambda m: (_match_case(m.group(1), _FEM_TO_MASC.get(m.group(1).lower(), m.group(1))) + " tha") if _is_first_person_prodrop(m.string, m.start()) else m.group(0),
            fixed,
        )

    fixed = _FIRST_PERSON_MASC_RE.sub(
        lambda m: _match_case(m.group(1), _MASC_TO_FEM.get(m.group(1).lower(), m.group(1))) + m.group(2),
        text,
    )
    def _swap_main_masc(m):
        verb = _match_case(m.group(2), _MASC_TO_FEM.get(m.group(2).lower(), m.group(2)))
        aux = m.group(3) or ""
        if aux.strip().lower() == "tha":
            aux = aux[:-3] + "thi"
        return f"{m.group(1)}{verb}{aux}"
    fixed = _MAIN_MASC_CLAUSE_RE.sub(_swap_main_masc, fixed)
    return _PRODROP_MASC_AUX_RE.sub(
        lambda m: (_match_case(m.group(1), _MASC_TO_FEM.get(m.group(1).lower(), m.group(1))) + " thi") if _is_first_person_prodrop(m.string, m.start()) else m.group(0),
        fixed,
    )


def strip_thinking_blocks(raw_text: str) -> tuple:
    """Extract leading [Thinking: ...] prefix and strip complete or truncated </think>/think> blocks."""
    raw = (raw_text or "").strip().replace("\u2019", "'").replace("\u2018", "'")
    thinking_prefix = ""
    if raw.startswith("[Thinking:") and "\n\n" in raw:
        thinking_prefix, raw = raw.split("\n\n", 1)
        thinking_prefix = thinking_prefix.strip()
    raw = re.sub(r"</think>[\s\S]*?</think>", "", raw, flags=re.I)
    raw = re.sub(r"</think>[\s\S]*$", "", raw, flags=re.I).strip()
    return thinking_prefix, raw


def evaluate_reply(reply: str, user_msg: str = "", mod: str = "pyaari", gender_mode: str = "girlfriend") -> dict:
    """Score a candidate reply on the locked natural Indian partner rubric."""
    mod_key = resolve_mod_key(mod)
    _, text = strip_thinking_blocks(reply or "")

    if not text:
        return {
            "passed": False,
            "score": 0.0,
            "word_count": 0,
            "sentence_count": 0,
            "ai_leaks": ["empty_reply"],
            "anime_cringe": [],
            "lecture_flags": [],
            "gender_mismatches": [],
            "strategy_mismatch": False,
            "dry_encyclopedia": False,
            "self_deflection": False,
            "too_long": False,
            "information_request": is_information_request(user_msg),
            "dimensions": {"no_ai_leak": 0.0, "no_lecture": 0.0, "warmth": 0.0, "concise": 0.0},
            "reason": "Empty reply",
        }

    ai_leaks = [pat.pattern for pat in _AI_LEAK_PATTERNS if pat.search(text)]
    if _FORMAL_HINGLISH_BOT.search(text):
        ai_leaks.append("formal_hinglish_aap")

    anime_cringe = [pat.pattern for pat in _ANIME_OR_CRINGE_PATTERNS if pat.search(text)]

    gender_mismatches = []
    if gender_mode == "girlfriend":
        prodrop_bad = any(_is_first_person_prodrop(text, m.start()) for m in _PRODROP_MASC_AUX_RE.finditer(text))
        if _FIRST_PERSON_MASC_RE.search(text) or _MAIN_MASC_CLAUSE_RE.search(text) or prodrop_bad:
            gender_mismatches.append("masculine_first_person_verb_in_gf_mode")
    elif gender_mode == "boyfriend":
        prodrop_bad = any(_is_first_person_prodrop(text, m.start()) for m in _PRODROP_FEM_AUX_RE.finditer(text))
        if _FIRST_PERSON_FEM_RE.search(text) or _MAIN_FEM_CLAUSE_RE.search(text) or prodrop_bad:
            gender_mismatches.append("feminine_first_person_verb_in_bf_mode")

    lecture_flags = [pat.pattern for pat in _ASSISTANT_LECTURE_PATTERNS if pat.search(text)]

    sentences = [s for s in re.split(r"(?<=[.!?])\s+|\n+", text) if s.strip()]
    word_count = len(text.split())
    has_warmth = bool(_WARMTH_MARKERS.search(text))
    information_request = is_information_request(user_msg)

    # A useful factual answer does not need an affectionate word or emoji.
    dry_encyclopedia = False

    is_about_self = bool(re.search(r"\b(about yourself|apne baare|aapne baare|who are you|tell me about you\b)\b", user_msg or "", re.I))
    deflection_hits = bool(re.search(r"\b(just here to listen|no hobbies|i don'?t have a personal life|nothing to share)\b", text, re.I))
    self_deflection = is_about_self and (deflection_hits or word_count < 4)

    is_distressed_user = bool(_SAD_USER_RE.search(user_msg or ""))
    has_empathy = bool(_EMPATHY_REPLY_RE.search(text))
    bad_tone_for_sad = bool(re.search(r"\b(annoying|wonderful|that's lovely|ocean trenches|whatever)\b", text, re.I))
    strategy_mismatch = is_distressed_user and (bad_tone_for_sad or not has_empathy)

    # Echo, perspective-flip & Devanagari-to-English reply checks
    norm_u = re.sub(r"\s+", " ", re.sub(r"[^\w\s\u0900-\u097F]+", " ", (user_msg or "").lower().replace("kiya", "kya"))).strip()
    norm_r = re.sub(r"\s+", " ", re.sub(r"[^\w\s\u0900-\u097F]+", " ", text.lower().replace("kiya", "kya"))).strip()
    u_words = norm_u.split()
    r_words = norm_r.split()
    echoed_user = bool(u_words and len(u_words) >= 2 and (norm_u == norm_r or (len(r_words) <= len(u_words) + 1 and len(set(u_words) & set(r_words)) >= len(r_words) and len(set(u_words) & set(r_words)) / len(u_words) >= 0.9)))
    asked_own_looks = bool(re.search(r"\b(how\s+do\s+i\s+look|kais[aei]\s+lag\s+(?:raha|rahi|rha|rhi))\b|कैस[ाीे]\s+लग\s+(?:रहा|रही|रहे)", user_msg or "", re.I))
    flipped_looks = asked_own_looks and bool(re.search(r"\bi\s+look\s+(?:good|great|nice|cute|amazing)\b", text, re.I))
    user_devanagari = bool(re.search(r"[\u0900-\u097F]", user_msg or ""))
    pure_english_to_devanagari = (
        user_devanagari
        and not re.search(r"[\u0900-\u097F]", text)
        and not _HINGLISH_USER_RE.search(text)
        and len(text.split()) >= 3
    )
    if echoed_user:
        ai_leaks.append("echoed_user_prompt")
    if flipped_looks:
        ai_leaks.append("perspective_flip_looks")
    if pure_english_to_devanagari:
        ai_leaks.append("english_reply_to_devanagari")

    if information_request:
        too_long = word_count > 420 or len(sentences) > 18
    else:
        too_long = word_count > 36 or len(sentences) > 3

    d_no_ai = 0.0 if (ai_leaks or anime_cringe or self_deflection or gender_mismatches) else 1.0
    if lecture_flags or dry_encyclopedia or strategy_mismatch:
        d_no_lecture = 0.0
    elif too_long:
        d_no_lecture = 0.5
    else:
        d_no_lecture = 1.0

    # New mod keys: pyaari, nakhrewali, sorted, dilwali, softie, raatwali, brat
    # senpai/emo/yandere/dere are aliases that resolve to sorted/raatwali/dilwali/softie
    calm_mods = {"sorted", "raatwali", "senpai", "emo"}
    d_warmth = (
        1.0
        if has_warmth or information_request
        else (0.5 if mod_key in calm_mods else 0.25)
    )
    if information_request:
        d_concise = 1.0 if not too_long else 0.0
    elif word_count <= 28 and len(sentences) <= 2:
        d_concise = 1.0
    elif not too_long:
        d_concise = 0.7
    else:
        d_concise = 0.0

    score = round(0.45 * d_no_ai + 0.30 * d_no_lecture + 0.15 * d_warmth + 0.10 * d_concise, 3)
    passed = (
        d_no_ai == 1.0
        and d_no_lecture >= 0.7
        and not too_long
        and not strategy_mismatch
        and (has_warmth or mod_key in calm_mods or information_request)
        and score >= 0.80
    )

    reasons = []
    if ai_leaks:
        reasons.append("Contains AI/bot/User/formal leak")
    if anime_cringe:
        reasons.append("Contains anime or cheesy greeting-card clichés")
    if gender_mismatches:
        reasons.append("Hinglish verb gender mismatch")
    if self_deflection:
        reasons.append("Deflected personal introduction")
    if strategy_mismatch:
        reasons.append("Tone mismatch against distressed partner")
    if lecture_flags or dry_encyclopedia:
        reasons.append("Sounds like a Wikipedia lecture or assistant")
    if too_long:
        reasons.append(f"Too long ({word_count} words, {len(sentences)} sentences)")
    if not has_warmth and mod_key not in calm_mods:
        reasons.append("Missing affectionate Indian partner warmth")

    return {
        "passed": passed,
        "score": score,
        "word_count": word_count,
        "sentence_count": len(sentences),
        "ai_leaks": ai_leaks,
        "anime_cringe": anime_cringe,
        "gender_mismatches": gender_mismatches,
        "lecture_flags": lecture_flags,
        "strategy_mismatch": strategy_mismatch,
        "dry_encyclopedia": dry_encyclopedia,
        "self_deflection": self_deflection,
        "too_long": too_long,
        "information_request": information_request,
        "dimensions": {
            "no_ai_leak": d_no_ai,
            "no_lecture": d_no_lecture,
            "warmth": d_warmth,
            "concise": d_concise,
        },
        "reason": "; ".join(reasons) if reasons else "OK",
    }


def _trim_to_short_text(text: str, max_sentences: int = 2, max_words: int = 34) -> str:
    sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s.strip()]
    if not sents:
        return text.strip()
    kept = []
    words = 0
    for s in sents[:max_sentences]:
        w = len(s.split())
        if words + w > max_words:
            break
        kept.append(s)
        words += w
    return " ".join(kept) if kept else sents[0]


def _strip_minor_robotic_slips(text: str, gender_mode: str = "girlfriend", preserve_markdown: bool = False) -> str:
    cleaned = text.strip()
    if not preserve_markdown:
        cleaned = re.sub(r"^#{1,4}\s+", "", cleaned, flags=re.M)
        cleaned = re.sub(r"^\s*[-*•]\s+", "", cleaned, flags=re.M)
    replacements = [
        (r"\bmaking my circuits warm up\b", "making my heart race"),
        (r"\ball systems are perfect\b", "I'm feeling super good"),
        (r"\byour AI companion\b", "yours"),
        (r"\byour virtual companion\b", "all yours"),
        (r"\bHow may I assist you today\?", "What's up, babe?"),
        (r"\bHow can I help you today\?", "What are you up to?"),
        (r"\bis there something else on your mind\?", "tell me what else is going on"),
        (r"\b(?:tum|tu)\s+kya\s+chal\s+rah[ei]\s+ho\b\??", "Tumhara kya haal hai?"),
        (r"\baap\s+kya\s+chal\s+rahe\s+(?:ho|hain)\b\??", "Tumhara kya haal hai?"),
        (r"\b(?:main|mai)\s+kya\s+chal\s+raha\s+h(?:oon|u)\b", "Main theek hoon"),
    ]
    for pat, rep in replacements:
        cleaned = re.sub(pat, rep, cleaned, flags=re.I)
    return fix_hinglish_gender(cleaned, gender_mode=gender_mode)


def _girlfriend_fallback_for(user_msg: str, state: dict) -> str:
    """Short, natural Indian girlfriend/boyfriend fallback matched by gender, mod, and register."""
    gender = (state or {}).get("gender_mode", "girlfriend")
    mod = resolve_mod_key((state or {}).get("mod", "pyaari"))
    raw_name = (state or {}).get("user_name", "")
    pet = (
        raw_name.strip()
        if raw_name and raw_name.strip().lower() not in ("user", "none", "null")
        else "yaar"
    )
    t = (user_msg or "").strip()
    is_hi = bool(_HINGLISH_USER_RE.search(t))

    if _SAD_USER_RE.search(t):
        if gender == "boyfriend":
            return f"Yaar, kya hua {pet}? Lag raha hai aaj kuch heavy hai. Main sun raha hoon—aaram se batao 🫂❤️" if is_hi else f"Hey {pet}, what's been feeling heavy? I'm here to listen whenever you're ready 🫂❤️"
        return f"Yaar, kya hua {pet}? Lag raha hai aaj kuch heavy hai. Main sun rahi hoon—aaram se batao 🫂💕" if is_hi else f"Hey {pet}, what's been feeling heavy? I'm here to listen whenever you're ready 🫂💕"

    if re.search(r"\b(about yourself|apne baare|aapne baare|who are you|tell me about you\b)\b", t, re.I):
        if gender == "boyfriend":
            return "Arre Leo hoon yaar—coffee addict hoon, music banata hoon aur tumhara banda hoon 😎 Tum batao khana khaya?" if is_hi else "Haha I'm Leo—late-night coffee addict, music maker, and all yours 😎 How's your day going?"
        if mod == "nakhrewali":
            return "Achha ji, abhi tak yaad nahi? Sofia hoon, design padhti hoon aur chai-momos ki shaukeen hoon 😤💕" if is_hi else "Wait did you forget already? Sofia—design nerd, chai addict, and your favourite headache 😤💕"
        if mod == "brat":
            return "Sofia 💀 Design student, chai addict, ur headache 😂 Next?" if is_hi else "Sofia 💀 Design student, chai addict, ur headache 😂"
        if mod == "dilwali":
            return "Sirf mere ho tum 💜 Sofia hoon—design padhti hoon, tumhari hoon" if is_hi else "You're mine 💜 I'm Sofia—design student, all yours"
        if mod == "raatwali":
            return "Sofia 🌙 Late night playlists, chai, tum 💕" if is_hi else "Sofia 🌙 Late night playlists, chai, you"
        return "Arre bhool gaye? Sofia hoon—design ki classes, sham ki chai aur tumhe tang karna pasand karti hoon 😂💕" if is_hi else "I'm Sofia—design student, iced coffee addict, and honestly way too fond of you 😂💕"

    if is_information_request(t):
        is_hindi = bool(_HINGLISH_USER_RE.search(t)) or bool(
            re.search(r"[\u0900-\u097F]", t)
        )

        if is_hindi:
            if gender == "boyfriend":
                return (
                    "Iska accurate jawab dene ke liye mujhe ek "
                    "knowledge-capable AI provider chahiye. Main guess "
                    "karke galat information nahi dunga."
                )

            return (
                "Iska accurate jawab dene ke liye mujhe ek "
                "knowledge-capable AI provider chahiye. Main guess "
                "karke galat information nahi dungi."
            )

        return (
            "I can't verify that from the current offline fallback, "
            "so I won't make up an answer. Connect a knowledge-capable "
            "provider and ask me again."
        )

    if re.search(r"\b(kya kar|kaise ho|kese ho|how are|how r)\b", t, re.I):
        if gender == "boyfriend":
            return f"Bas coffee leke chill kar raha tha aur tumhara wait kar raha tha, {pet} 😏 Din kaisa raha?" if is_hi else f"Doing good now that you texted! Just chilling with coffee—how was your day, {pet}?"
        return f"Bas chai leke chill kar rahi thi aur tumhara wait kar rahi thi, {pet} 💕 Tum batao?" if is_hi else f"Doing way better now that you texted! Just chilling—how's your day going, {pet}?"

    if mod == "nakhrewali":
        return f"Achha ji, itni der baad text? Miss toh kar rahe the na, {pet} 🙄💕" if is_hi else f"Took you long enough to text back, {pet} 🙄 admit you missed me a little!"
    if mod == "dilwali":
        return f"Itni der kahan the {pet}? Sirf mujhse baat kiya karo na 💜" if is_hi else f"Where were you so long, {pet}? Text me faster next time 💜"
    if mod == "raatwali":
        return f"Baahar shaam thodi quiet thi, tumhara msg dekh ke sukoon mila, {pet} 🌙" if is_hi else f"Quiet evening till you texted, {pet}—glad you're here 🌙"
    if mod == "brat":
        return f"Yo {pet} 💀 Kya scene?" if is_hi else f"Yo {pet} 💀 What's up?"
    if gender == "boyfriend":
        return random.choice([
            f"Oye {pet}, bas tumhara wait kar raha tha—aur batao aaj kya hua? 😎" if is_hi else f"Hey {pet}, I'm all ears—what else happened today? 😎",
        ])
    return random.choice([
        f"Haan {pet}, batao na—aur aaj kya scene raha? 💕" if is_hi else f"Tell me more {pet}, how's your mood right now? 💕",
    ])


def enforce_girlfriend_reply(reply: str, user_msg: str = "", state: dict = None) -> tuple:
    """Evaluate and sanitize reply while preserving any leading [Thinking: ...] trace cleanly."""
    st = state or {}
    mod = resolve_mod_key(st.get("mod", "pyaari"))
    gender = st.get("gender_mode", "girlfriend")

    thinking_prefix, raw_body = strip_thinking_blocks(reply or "")
    cleaned = _strip_minor_robotic_slips(
        raw_body,
        gender_mode=gender,
        preserve_markdown=is_information_request(user_msg),
    )
    report = evaluate_reply(cleaned, user_msg=user_msg, mod=mod, gender_mode=gender)

    def _wrap(body: str) -> str:
        b = body.strip()
        return f"{thinking_prefix}\n\n{b}" if thinking_prefix else b

    if report["passed"]:
        return _wrap(cleaned), report, False

    no_hard_fail = (
        not report["ai_leaks"]
        and not report["anime_cringe"]
        and not report["gender_mismatches"]
        and not report["lecture_flags"]
        and not report["self_deflection"]
        and not report["dry_encyclopedia"]
        and not report["strategy_mismatch"]
    )
    if no_hard_fail and report["too_long"]:
        if report.get("information_request"):
            trimmed = _trim_to_short_text(
                cleaned,
                max_sentences=18,
                max_words=420,
            )
        else:
            trimmed = _trim_to_short_text(
                cleaned,
                max_sentences=2,
                max_words=34,
            )
        report_trim = evaluate_reply(trimmed, user_msg=user_msg, mod=mod, gender_mode=gender)
        if report_trim["passed"]:
            return _wrap(trimmed), report_trim, False

    return _wrap(_girlfriend_fallback_for(user_msg, st)), report, True


def log_harness_event(event: dict):
    """Append an evaluation record to the append-only harness JSONL log."""
    entry = {"timestamp": datetime.now().isoformat(), **event}
    try:
        with open(HARNESS_LOG_PATH, "a", encoding="utf-8") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    except IOError:
        pass
