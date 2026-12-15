"""Small shared intent helpers for conversation routing."""

import re

_INFORMATION_REQUEST = re.compile(
    r"\b(?:"
    r"tell\s+me\s+about|"
    r"who\s+(?:is|was|were|are)|"
    r"what(?:'s|\s+is|\s+are|\s+was|\s+were|\s+does|\s+do|\s+did)|"
    r"why\s+(?:is|are|does|do|did|should|can)|"
    r"how\s+(?:do|does|did|is|are|can|should|to)|"
    r"explain|define|compare|"
    r"difference\s+between|meaning\s+of|history\s+of|"
    r"steps?\s+to|show\s+me\s+how|"
    r"write\s+(?:some\s+)?(?:code|script)|"
    r"debug|fix|solve|calculate|summari[sz]e|translate"
    r")\b",
    re.IGNORECASE,
)

_HINGLISH_INFORMATION_REQUEST = re.compile(
    r"(?:"
    r"\bkya\s+(?:hai|hota|hoti|hote)\b|"
    r"\bkaise\s+(?:kaam|karta|karti|hota|hoti)\b|"
    r"\bkyun\s+(?:hai|hota|hoti|hua)\b|"
    r"\bkisne\s+(?:banaya|kiya|likha)\b|"
    r"\bkab\s+(?:hua|hota|shuru)\b|"
    r"\bkahan\s+(?:hai|milta|milti)\b|"
    r"\bsamjhao\b|"
    r"\bsamjha(?:o)?\s+(?:mujhe|do)\b|"
    r"\b(?:kya|kaise|kyun)\s+kaam\s+karta\b|"
    r"\bfarak\s+(?:kya|batao)\b"
    r")",
    re.IGNORECASE,
)

_DEVANAGARI_INFORMATION_REQUEST = re.compile(
    r"(?:"
    r"क्या\s+(?:है|होता|होती|होते)|"
    r"कैसे\s+(?:काम|करता|करती|होता|होती)|"
    r"क्यों\s+(?:है|होता|होती|हुआ)|"
    r"किसने\s+(?:बनाया|किया|लिखा)|"
    r"कब\s+(?:हुआ|होता|शुरू)|"
    r"कहाँ\s+(?:है|मिलता|मिलती)|"
    r"समझाओ|"
    r"फर्क\s+(?:क्या|बताओ)|"
    r"मतलब\s+क्या"
    r")"
)

_ABOUT_SELF = re.compile(
    r"\b(?:"
    r"tell\s+me\s+about\s+(?:yourself|you|your\s+day)|"
    r"who\s+are\s+you|"
    r"about\s+yourself|"
    r"apne\s+baare|aapne\s+baare|"
    r"how\s+(?:are|r)\s+(?:you|u|things)|"
    r"how\s+do\s+(?:you|u)\s+(?:do|feel)|"
    r"how(?:'s|\s+is)\s+(?:your\s+day|it\s+going|life|everything)|"
    r"how\s+do\s+i\s+look|"
    r"what(?:'s|\s+is)\s+(?:up|your\s+name|new)|"
    r"what\s+(?:are|r)\s+(?:you|u)\s+(?:doing|up\s+to)"
    r")\b|"
    r"(?:अपने\s+बारे\s+में\s+बताओ|तुम\s+कौन\s+हो)",
    re.IGNORECASE,
)


def is_information_request(message: str) -> bool:
    """Return True for factual, explanatory, or technical questions."""
    text = str(message or "").strip()

    if not text or _ABOUT_SELF.search(text):
        return False

    return bool(
        _INFORMATION_REQUEST.search(text)
        or _HINGLISH_INFORMATION_REQUEST.search(text)
        or _DEVANAGARI_INFORMATION_REQUEST.search(text)
    )
