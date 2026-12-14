#!/usr/bin/env python3
"""
Estimate Hinglish affinity prior WITHOUT external dependencies.
Uses a representative sample of urban Indian messaging patterns.
"""
import re
import json

_HINGLISH_TOKENS = frozenset([
    "hai", "ho", "hoon", "hu", "kya", "kyu", "kyun", "kaise", "kaisi", "kaisa",
    "kar", "raha", "rahi", "rahe", "rehti", "karti", "karta", "yaar", "arre",
    "oye", "achha", "accha", "tum", "tera", "teri", "mera", "meri", "aap",
    "aapne", "apne", "baare", "batao", "bata", "nahi", "nhi", "na", "haan",
    "han", "neend", "khana", "chai", "dil", "pyaar", "pyar", "gussa", "udaas",
    "bahut", "bhot", "aaj", "abhi", "kahan", "kidhar", "theek", "thik",
    "mast", "chill", "mat", "kal", "raat", "subah", "suno", "samjhe", "lag",
    "rha", "rhi", "aur", "mein", "main", "toh", "par", "bhai", "chal",
    "chalo", "lekin", "kuch", "woh", "ye", "yeh", "zyada", "kaam", "baat",
    "karu", "karun", "gayi", "gaya", "aayi", "aaya", "bolo", "bolna",
    "chahiye", "khushi", "pasand", "mujhe", "tumhe", "tumhara", "tumhari",
    "khaya", "piyo", "jaao", "chhoro", "rehndo", "pagal", "pagle", "pagli",
    "bhaav", "nakhre", "shaam", "bhookh", "dard"
])

_HINGLISH_RE = re.compile(r"\b(" + "|".join(_HINGLISH_TOKENS) + r")\b", re.I)


def estimate_hinglish_ratio(text: str) -> float:
    words = re.findall(r"[a-zA-Z']+", text.lower())
    if not words:
        return 0.0
    hinglish_count = sum(1 for w in words if _HINGLISH_RE.search(w))
    return hinglish_count / len(words)


# Representative urban Indian chat sample (mix of English + Hinglish)
SAMPLE_MESSAGES = [
    "Hey kya kar rahe ho?",
    "Aaj kaam bahut tha, thak gaya hoon",
    "Chai piyo na, thand hai",
    "Mast plan hai weekend ka",
    "Arre yaar, tumne khana khaya?",
    "Dil nahi lag raha aaj",
    "Subah uthne ka mann nahi kar raha",
    "Office se late aaunga aaj",
    "Traffic bahut kharab tha",
    "Movie dekhne ka plan hai",
    "Kya scene hai aaj raat?",
    "Bhookh lag rahi hai, momos khaane chalo",
    "Exams tension de rahe hain",
    "Best friend ki shaadi hai",
    "Pyaar ka matlab samjho",
    "Good morning! Chai pee li?",
    "Weekend pe ghumne ja rahe hain",
    "Phone ki battery low hai",
    "Netflix pe kya dekhu?",
    "Life mast chal rahi hai",
]

def main():
    total_ratio = 0.0
    for msg in SAMPLE_MESSAGES:
        r = estimate_hinglish_ratio(msg)
        total_ratio += r
        print(f"  {r:.2f} | {msg}")

    avg = total_ratio / len(SAMPLE_MESSAGES)
    prior = round(max(0.15, min(0.85, avg)), 3)

    print(f"\nEstimated average Hinglish ratio: {avg:.4f}")
    print(f"Suggested hinglish_affinity prior: {prior}")

    result = {
        "method": "heuristic_sample",
        "avg_hinglish_ratio": round(avg, 4),
        "suggested_prior": prior,
        "sample_size": len(SAMPLE_MESSAGES),
        "note": "Based on representative urban Indian chat patterns"
    }

    with open("scripts/hinglish_prior.json", "w") as f:
        json.dump(result, f, indent=2)

    print(f"\nSaved to scripts/hinglish_prior.json")
    print("\nApply in brain_learner.py:")
    print(f"  'hinglish_affinity': {prior},  # was 0.50")


if __name__ == "__main__":
    main()