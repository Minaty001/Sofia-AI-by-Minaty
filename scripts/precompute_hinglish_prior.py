#!/usr/bin/env python3
"""
Pre-compute Hinglish affinity prior from AnudeepRao/hinglish-100k-dataset.
Run this once (when datasets is available) to generate a prior JSON,
then set the result in brain_learner.py:_default_state()['traits']['hinglish_affinity'].
"""
import json
import re
import sys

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
    """Return ratio of Hinglish tokens to total word-like tokens (0.0-1.0)."""
    words = re.findall(r"[a-zA-Z']+", text.lower())
    if not words:
        return 0.0
    hinglish_count = sum(1 for w in words if _HINGLISH_RE.search(w))
    return hinglish_count / len(words)


def compute_prior_from_dataset():
    """Try to load dataset and compute average Hinglish ratio."""
    try:
        from datasets import load_dataset
    except ImportError:
        print("ERROR: `datasets` not installed. Run: pip install datasets")
        return None

    print("Loading AnudeepRao/hinglish-100k-dataset...")
    ds = load_dataset("AnudeepRao/hinglish-100k-dataset", split="train")
    print(f"Loaded {len(ds)} samples")

    total_ratio = 0.0
    valid = 0
    for i, row in enumerate(ds):
        text = row.get("text") or row.get("hinglish") or row.get("sentence") or ""
        if text:
            total_ratio += estimate_hinglish_ratio(text)
            valid += 1
        if i % 10000 == 0 and i > 0:
            print(f"  Processed {i} samples...")

    avg = total_ratio / max(1, valid)
    print(f"\nAverage Hinglish ratio: {avg:.4f} ({valid}/{len(ds)} valid samples)")

    # Clamp to reasonable prior range
    prior = round(max(0.15, min(0.85, avg)), 3)
    print(f"Suggested hinglish_affinity prior: {prior}")

    return {
        "avg_hinglish_ratio": round(avg, 4),
        "suggested_prior": prior,
        "samples_analyzed": valid,
        "dataset": "AnudeepRao/hinglish-100k-dataset",
    }


if __name__ == "__main__":
    result = compute_prior_from_dataset()
    if result:
        out_path = "scripts/hinglish_prior.json"
        with open(out_path, "w") as f:
            json.dump(result, f, indent=2)
        print(f"\nSaved to {out_path}")
        print("\nTo apply: edit brain_learner.py _default_state()['traits']['hinglish_affinity']")
    else:
        sys.exit(1)