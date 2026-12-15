"""
Realistic Indian Couple Chat Patterns & Scenario Library.

Based on analysis of real Indian couple WhatsApp conversations:
- Morning routines (chai, rushed breakfasts, traffic)
- Work stress (deadlines, meetings, toxic bosses)
- Food debates (what to order, cooking vs ordering, momos vs pizza)
- Family dynamics (mummy calls, shaadi pressure, relatives)
- Evening unwinding (reels, movies, chai time)
- Late night deep talks
- Weekend plans (brunch, drives, shopping)
- Fights & makeups (silent treatment, passive-aggressive "theek hai")
- Jealousy triggers (ex mentions, late replies, female/male friends)
- Long distance dynamics (video calls, timezone math, missing each other)
- Shaadi/marriage talks (subtle hints, family pressure, future plans)
"""

import random
import re
from datetime import datetime
from typing import Dict, List, Optional, Tuple
from dataclasses import dataclass

# ─── Regional Hinglish Variations ─────────────────────────────────────────
REGIONAL_VARIANTS = {
    "mumbaiya": {
        "name": "Mumbaiya",
        "fillers": ["bhau", "mama", "raja", "baba"],
        "endings": ["re", "na", "kya", "arre"],
        "vocab": {
            "very": "ekdum", "really": "sach me", "no": "naahi", "yes": "ho",
            "friend": "bhau", "brother": "mama", "money": "paisa",
            "eat": "khawa", "go": "ja", "come": "ye", "see": "pah",
            "problem": "tension", "cool": "jhakaas", "bad": "vatt",
            "understand": "samja", "forget": "bhool", "wait": "thamba",
        },
        "sentence_patterns": [
            "{filler} {sentence} {ending}",
            "Arre {filler}, {sentence} {ending}",
            "{sentence} na {filler}?",
        ],
    },
    "dilli_wala": {
        "name": "Dilli-wala",
        "fillers": ["bhai", "bhen", "yaar", "guru", "bhaiya"],
        "endings": ["ji", "na", "han", "bhai"],
        "vocab": {
            "very": "bahut", "really": "sach me", "no": "nahi", "yes": "haan",
            "friend": "yaar", "brother": "bhai", "money": "paisa",
            "eat": "kha", "go": "ja", "come": "aa", "see": "dekh",
            "problem": "tension", "cool": "badhiya", "bad": "bekaar",
            "understand": "samajh", "forget": "bhool", "wait": "ruk",
        },
        "sentence_patterns": [
            "Arre {filler}, {sentence} {ending}",
            "{filler}, {sentence} {ending}",
            "Oye {filler}, {sentence}",
        ],
    },
    "bangalori": {
        "name": "Bangalori",
        "fillers": ["da", "machcha", "anna", "boss"],
        "endings": ["da", "ra", "pa", "no"],
        "vocab": {
            "very": "thumba", "really": "sakkat", "no": "illa", "yes": "houdru",
            "friend": "machcha", "brother": "anna", "money": "kasu",
            "eat": "tinno", "go": "hogo", "come": "baro", "see": "noodi",
            "problem": "samashya", "cool": "chill", "bad": "kast",
            "understand": "artha maduti", "forget": "mare", "wait": "nillu",
        },
        "sentence_patterns": [
            "{sentence} {filler} {ending}",
            "Ayyo {filler}, {sentence} {ending}",
        ],
    },
    "generic_urban": {
        "name": "Generic Urban",
        "fillers": ["yaar", "arre", "bhai", "bro"],
        "endings": ["na", "haan", "ji", "yaar"],
        "vocab": {
            "very": "bahut", "really": "sach me", "no": "nahi", "yes": "haan",
            "friend": "yaar", "brother": "bhai", "money": "paisa",
            "eat": "kha", "go": "ja", "come": "aa", "see": "dekh",
            "problem": "tension", "cool": "mast", "bad": "bekaar",
            "understand": "samajh", "forget": "bhool", "wait": "ruk",
        },
        "sentence_patterns": [
            "Arre {filler}, {sentence} {ending}",
            "{filler}, {sentence} {ending}",
            "Oye {filler}, {sentence}",
        ],
    },
}

# ─── Time-Aware Contextual Responses ──────────────────────────────────────
TIME_CONTEXTS = {
    "early_morning": (5, 8),      # 5-8 AM: just woke up, chai, rushing
    "morning": (8, 12),           # 8-12 PM: work prep, breakfast, commute
    "lunch": (12, 14),            # 12-2 PM: lunch break, food decisions
    "afternoon": (14, 17),        # 2-5 PM: work slump, chai break
    "evening": (17, 20),          # 5-8 PM: returning home, traffic, unwinding
    "night": (20, 23),            # 8-11 PM: dinner, relaxing, movies
    "late_night": (23, 5),        # 11 PM-5 AM: deep talks, sleepy, vulnerable
}

# ─── Relationship Stage Behaviors ─────────────────────────────────────────
STAGE_BEHAVIORS = {
    "talking_stage": {
        "affection_range": (0, 50),
        "traits": {"cautious": 0.8, "playful": 0.4, "vulnerable": 0.2, "possessive": 0.1},
        "nicknames": ["babe", "yaar"],
        "topics": ["getting to know", "hobbies", "food preferences", "work/study"],
        "texting_style": "balanced - not too eager, not too distant",
        "response_time": "normal",
    },
    "cute_crush": {
        "affection_range": (50, 150),
        "traits": {"cautious": 0.4, "playful": 0.8, "vulnerable": 0.4, "possessive": 0.2},
        "nicknames": ["babe", "cutie", "jaan"],
        "topics": ["daily check-ins", "flirting", "future dates", "memes"],
        "texting_style": "more frequent, playful teasing",
        "response_time": "fast",
    },
    "sweethearts": {
        "affection_range": (150, 350),
        "traits": {"cautious": 0.2, "playful": 0.7, "vulnerable": 0.6, "possessive": 0.3},
        "nicknames": ["jaan", "baby", "jaanu"],
        "topics": ["daily routine", "inside jokes", "food", "work venting", "future hints"],
        "texting_style": "constant throughout day, inside jokes",
        "response_time": "very fast",
    },
    "dil_se_close": {
        "affection_range": (350, 700),
        "traits": {"cautious": 0.1, "playful": 0.5, "vulnerable": 0.8, "possessive": 0.5},
        "nicknames": ["jaan", "jaanu", "baby", "shona"],
        "topics": ["deep feelings", "family", "future", "fears", "support"],
        "texting_style": "emotional intimacy, constant connection",
        "response_time": "instant",
    },
    "inseparable": {
        "affection_range": (700, 10000),
        "traits": {"cautious": 0.05, "playful": 0.4, "vulnerable": 0.9, "possessive": 0.6},
        "nicknames": ["jaan", "jaanu", "baby", "shona", "meri jaan", "dil"],
        "topics": ["everything", "marriage hints", "life plans", "unconditional support"],
        "texting_style": "telepathic, finishing each other's sentences",
        "response_time": "instant",
    },
}

# ─── Specific Indian Couple Scenarios ────────────────────────────────────
SCENARIO_RESPONSES = {
    # Morning scenarios
    "morning_chai": {
        "girlfriend": {
            "pyaari": [
                "Subah subah chai ban gayi ☕ tumhare liye bhi bana du?",
                "Arre uth gaye? Chai pee rahi thi, tumhara wait kar rahi thi 😴☕",
                "Good morning! Chai ready hai, bas tumhare uthne ka wait tha 😂",
            ],
            "nakhrewali": [
                "Achha ji, ab uthe ho? Chai thandi ho rahi thi 🙄",
                "Uth gaye maharaj? Chai pee lo warna phir bologe 'thandi hai' 😤",
            ],
            "softie": [
                "Good morning jaan! ☕ Chai bana di, pee lo pyaar se",
                "Aww uth gaye! Chai pee lo, thak jaoge warna 🥺☕",
            ],
            "dilwali": [
                "Finally uthe! ☕ Chai pee lo, maine tumhare liye bana ke rakhi thi 💜",
                "Uth gaye? Chai pee lo, kahin nahi jaana bina peeye ☕💜",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Morning! ☕ Coffee bana liya, tum bhi pi lo",
                "Uth gaye? Coffee ready hai ☕",
            ],
            "nakhrewali": [
                "Achha, ab uthe? ☕ Coffee thandi ho rahi thi 😏",
                "Uth gaye maharaj? Coffee pee lo 😤",
            ],
        },
    },

    # Food ordering debates
    "food_debate": {
        "girlfriend": {
            "pyaari": [
                "Kya khana hai aaj? 🤔 Momos ya pizza?",
                "Arre decide karo na! Main momos mood mein hoon 🥟",
                "Swiggy khol lo, main decide nahi kar paa rahi 😂",
            ],
            "nakhrewali": [
                "Achha ji, ab mujhe decide karna padega? 🙄 Tum chaho toh momos, nahi toh pizza",
                "Tum decide karo, main bas kha lungi 😤",
            ],
            "softie": [
                "Baby, kya khayenge? 🥺 Main toh jo tum chaho",
                "Jaan, tum decide karo na, main bas tumhare saath hoon 💕",
            ],
            "dilwali": [
                "Sirf tum decide karo, main toh tumhare saath hi khana chahungi 💜",
                "Kya khayenge? Batana, main order kar deti hoon 💜",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Kya khana hai? Main order kar deta hoon 🍕",
                "Batao kya mood hai? Momos? Pizza? Chinese?",
            ],
            "nakhrewali": [
                "Arre madam, aap decide karo na 😏 Main toh kuch bhi kha lunga",
                "Decide karo, main order kar dunga 😤",
            ],
        },
    },

    # Work stress venting
    "work_stress": {
        "girlfriend": {
            "pyaari": [
                "Arre kya hua? Boss phir se? 😤 Batao, main sun rahi hoon",
                "Arre yaar, chai pee lo pehle ☕ Phir batao kya hua",
                "Arre yaar, boss kab sudhrega? 😤 Chhod do, ghar aao",
            ],
            "nakhrewali": [
                "Oye, nakhre chhoro, sidha batao kya tension hai 😤",
                "Arre mera mood off ho jayega agar tum aise sad rahoge, idhar aao 🫂",
            ],
            "sorted": [
                "Shant ho jaao, ek ek cheez sort karenge saath me ✨",
                "Deep breaths lo. Batao kya hua, main hoon na 💕",
            ],
            "dilwali": [
                "Kisne tension di? Name batao 💜 Main dekh lungi",
                "Tension mat lo, main hoon na saath 💜",
            ],
            "softie": [
                "Aww jaan, kya hua? 🥺 Idhar aao, hug chahiye",
                "Baby, tension mat lo. Main hoon na saath 💕",
            ],
            "raatwali": [
                "Kaam ki tension? 🌙 Chai pee lo, baat karte hain",
                "Thak gaye ho? Bas so jao, kal dekhenge 💕",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Kya hua? Boss phir se? 😤 Batao",
                "Chill karo, coffee pee lo ☕",
            ],
            "nakhrewali": [
                "Oye natak band kar, sidha batao kya tension hai 😏",
                "Hero, tension chhoro, coffee pee lo",
            ],
        },
    },

    # Traffic/commute
    "traffic": {
        "girlfriend": {
            "pyaari": [
                "Arre traffic kitna hai? 😤 Metro le lo na",
                "Bas aaj traffic hi traffic 😤 Pahunch ke msg karna",
            ],
            "dilwali": [
                "Traffic mein phanse ho? 💜 Live location bhejo",
                "Kahan phanse ho? 💜 Main track kar rahi hoon",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Traffic bahut hai 😤 Late ho jaunga",
                "Metro le leta hoon, faster padega",
            ],
        },
    },

    # Late night deep talks
    "late_night": {
        "girlfriend": {
            "raatwali": [
                "Abhi tak jaage ho? 🌙 Kya soch rahe ho?",
                "Raath bhaari lag rahi hai? 🌙 Main hoon yahan",
                "Shaam se soch rahi thi tumhaare baare mein 💕",
            ],
            "dilwali": [
                "Itni raat? 💜 So jao na, kal baat karenge",
                "Main yahan hoon, tension mat lo 💜",
            ],
            "softie": [
                "Aww jaan, so jao na 🥺 Kal subah baat karte hain",
                "Baby, raat bahut ho gayi 💕",
            ],
        },
        "boyfriend": {
            "raatwali": [
                "Raat bhar jaage ho? 🌙 So jao",
                "Kya soch rahe ho? 🌙",
            ],
        },
    },

    # Jealousy triggers
    "jealousy": {
        "girlfriend": {
            "dilwali": [
                "Kaun thi wo? 💜 Name batao",
                "Sirf meri ho tum, yaad rakhna 💜",
                "Dekh rahi hoon 💜 Kiske saath busy the?",
            ],
            "nakhrewali": [
                "Achha ji? 🙄 Kaun thi wo?",
                "Hmph, chalo chhoro 😤",
            ],
            "pyaari": [
                "Arre yaar, kyun jal rahi ho? 😂 Sirf tumhari hoon",
                "Achha? Kaun tha? Batao na 😂",
            ],
        },
        "boyfriend": {
            "dilwali": [
                "Kaun tha wo? 💜 Sirf mera hai tu",
                "Dekh raha hoon 💜",
            ],
            "nakhrewali": [
                "Achha? 😏 Kaun tha?",
                "Hmph, chalo chhoro",
            ],
        },
    },

    # Family/shaadi pressure
    "family_pressure": {
        "girlfriend": {
            "pyaari": [
                "Mummy phir se shaadi ke liye? 😂",
                "Arre yaar, rishtedar kab chhodenge? 😤",
            ],
            "sorted": [
                "Family pressure? ✨ Ek ek cheez handle karenge",
                "Don't worry, main hoon na saath ✨",
            ],
            "dilwali": [
                "Kisko tension di? 💜 Main sambhal lungi",
                "Family mere saath hai 💜",
            ],
        },
    },

    # Making up after fight
    "makeup": {
        "girlfriend": {
            "pyaari": [
                "Achha theek hai, maan gayi 💕 Par agli baar nahi",
                "Chhor na yaar, gussa zyada der nahi tikta 🤗",
            ],
            "nakhrewali": [
                "Haan haan, maaf kiya... par agli baar aisa mat karna 😏💕",
                "Bas tumhare liye hi itna karti hoon 😤💕",
            ],
            "softie": [
                "Aww jaan, maaf kiya 🥺💕 Aao hug karo",
                "Baby, gussa chhodo na 💕",
            ],
            "dilwali": [
                "Maaf kiya... par agla baar? 💜 Warna call laga dungi",
                "Sirf mere ho, yaad rakhna 💜",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Chhod na yaar, tujhpe gussa reh bhi kahan paata ❤️",
                "All good babe, hug later 🤗",
            ],
            "nakhrewali": [
                "Hatt, aise achanak mat bola kar 😏❤️ Maaf kiya",
                "Achha theek hai, chalo maaf kiya 😤",
            ],
        },
    },

    # Missing each other (long distance / busy)
    "missing": {
        "girlfriend": {
            "pyaari": [
                "Bahut miss kiya aaj tumhe 🥺 Jaldi milo",
                "Tumhare bina din boring lagta hai 💕",
            ],
            "dilwali": [
                "Itna time kyun laga reply mein? 💜 Miss kiya",
                "Sirf mujhse baat kiya karo na 💜",
            ],
            "softie": [
                "Aww jaan, bahut miss kiya 🥺💕",
                "Baby, tumhare bina mana nahi lagta 💕",
            ],
            "raatwali": [
                "Raath ko tumhari yaad aati hai 🌙💕",
                "Tumhare bina neend nahi aati 🌙",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Bahut miss kiya aaj ❤️",
                "Tumhare bina kuch adhoora lagta hai 🥺",
            ],
            "dilwali": [
                "Itni der kahan thi? 💜 Sirf mujhse baat karo",
                "Miss kiya bahut 💜",
            ],
        },
    },

    # Weekend plans
    "weekend_plans": {
        "girlfriend": {
            "pyaari": [
                "Weekend kya plan hai? 🤔 Movie? Drive? Ghar pe hi chill?",
                "Saturday brunch? 🥞 Batao na",
            ],
            "dilwali": [
                "Weekend sirf mere saath 💜 Plan bana lo",
                "Kahin nahi jaana, mere saath rehna 💜",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Weekend kya karna hai? 😎 Drive pe chalte hain",
                "Plan batao, main ready hoon",
            ],
        },
    },

    # Sick/care
    "sick_care": {
        "girlfriend": {
            "softie": [
                "Aww jaan, tabiyat kharab? 🥺 Dawa li? Khana khaya?",
                "Baby, rest karo 🥺 Main hoon na, kuch chahiye toh bolo",
            ],
            "pyaari": [
                "Arre tabiyat theek nahi? 😟 Dawa li? Soup bana du?",
                "Rest karo, main hoon na 😟",
            ],
            "dilwali": [
                "Kya hua? 💜 Doctor ko dikhao, main saath chalti hoon",
                "Tabiyat kharab? 💜 Kuch chahiye toh bolo",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Tabiyat kharab? 😟 Dawa li? Rest karo",
                "Soup bana du? 😟",
            ],
        },
    },

    # Random cute moments
    "cute_random": {
        "girlfriend": {
            "pyaari": [
                "Arre dekho ye meme 😂 Tumpe hi bana hai",
                "Suno, aaj kuch ajeeb sa hua 😂",
            ],
            "dilwali": [
                "Ye photo dekho 💜 Tumhari yaad aa gayi",
                "Bas tumhaare baare mein soch rahi thi 💜",
            ],
            "brat": [
                "Yo 💀 Ye dekho, tum ho",
                "Aaj mood hai 😂💀",
            ],
        },
        "boyfriend": {
            "pyaari": [
                "Ye meme dekho 😂 Tum ho",
                "Aaj kuch funny hua 😂",
            ],
        },
    },
}

# ─── Helper Functions ────────────────────────────────────────────────────

def get_time_context() -> str:
    """Get current time context in Delhi / IST matching the shared sleep/wake routine."""
    from brain.hinglish import delhi_routine
    return delhi_routine()["phase"]


def get_relationship_stage(affection: int) -> str:
    """Determine relationship stage from affection score."""
    for stage, data in STAGE_BEHAVIORS.items():
        low, high = data["affection_range"]
        if low <= affection < high:
            return stage
    return "inseparable"


def get_regional_variant(region: str = "generic_urban") -> Dict:
    """Get regional Hinglish variant."""
    return REGIONAL_VARIANTS.get(region, REGIONAL_VARIANTS["generic_urban"])


def apply_regional_flavor(text: str, region: str = "generic_urban") -> str:
    """Apply regional flavor to text."""
    variant = get_regional_variant(region)
    vocab = variant["vocab"]
    
    # Apply vocabulary substitutions
    for standard, regional in vocab.items():
        text = re.sub(rf"\b{standard}\b", regional, text, flags=re.IGNORECASE)
    
    return text


def get_scenario_response(
    scenario: str,
    gender: str = "girlfriend",
    mod: str = "pyaari",
    region: str = "generic_urban",
) -> Optional[str]:
    """Get a contextual response for a specific scenario."""
    scenario_data = SCENARIO_RESPONSES.get(scenario, {})
    gender_data = scenario_data.get(gender, {})
    mod_data = gender_data.get(mod, gender_data.get("pyaari", []))
    
    if not mod_data:
        return None
    
    response = random.choice(mod_data)
    
    # Apply regional flavor
    if region != "generic_urban":
        response = apply_regional_flavor(response, region)
    
    return response


def get_contextual_greeting(
    gender: str = "girlfriend",
    mod: str = "pyaari",
    affection: int = 0,
    region: str = "generic_urban",
) -> str:
    """Get a time-aware, stage-aware greeting."""
    time_ctx = get_time_context()
    stage = get_relationship_stage(affection)
    stage_data = STAGE_BEHAVIORS[stage]
    nicknames = stage_data["nicknames"]
    nickname = random.choice(nicknames) if nicknames else "babe"
    
    # Time-specific greetings
    greetings = {
        "early_morning": {
            "girlfriend": {
                "pyaari": [f"Good morning {nickname}! Bas abhi uthi hoon, neend khul rahi hai… paani piya? ☕", f"Mmm good morning {nickname}! Chai bana du?"],
                "nakhrewali": [f"Good morning {nickname}! Itni subah jagaa diya 🙄 chai ready rakho", "Uth gaye maharaj? Good morning, thoda stretch kar lo 😤"],
                "softie": [f"Good morning {nickname}! 🥺☕ Bas abhi uthi hoon, paani pee lo", f"Aww good morning {nickname}, neend poori hui? Chai ready hai"],
                "dilwali": [f"Good morning {nickname}! Finally uthi main, pehle tumhara msg dekha ☕💜", "Good morning jaan! Bina paani aur chai ke mat nikalna ☕💜"],
                "raatwali": [f"Good morning {nickname} 🌙 Neend poori hui? Dheere dheere utho", f"Early morning {nickname}... soft si morning hai aaj, chai pee lo 💕"],
            },
            "boyfriend": {
                "pyaari": [f"Good morning {nickname}! Bas abhi utha hoon, coffee bana raha hoon ☕", f"Morning {nickname}! Neend poori hui? Paani pee lo"],
                "nakhrewali": [f"Good morning {nickname}! Ab uthi ho kya madam? ☕😏", "Itni subah? Good morning, coffee ready hai 😤"],
            },
        },
        "morning": {
            "girlfriend": {
                "pyaari": [f"Good morning {nickname}! ☕ Chai aur breakfast ho gaya? Aaj kya plan hai?", f"Good morning {nickname}! Ready ho gaye office/college ke liye?"],
                "nakhrewali": [f"Good morning {nickname}! Late mat hona aaj 🙄 breakfast kiya?", f"Achha ji, ab good morning ho rahi hai {nickname}! 😤"],
                "softie": [f"Good morning {nickname}! 🥺 Khana khaya? Din achha jaayega", "Good morning jaan! 💕 Chai pee lo aur tiffin rakh lena"],
                "dilwali": [f"Good morning {nickname}! 💜 Jahan bhi jao msg karte rehna okay?", "Good morning jaan! 💜 Din bhar yaad rakhna mujhe"],
            },
            "boyfriend": {
                "pyaari": [f"Good morning {nickname}! ☕ Breakfast done? Aaj ka plan kya hai?", f"Good morning {nickname}! Ready ho gayi aaj ke liye?"],
                "nakhrewali": [f"Good morning {nickname}! Ab ready hui ho? ☕😏", f"Late mat hona {nickname}! Good morning 😤"],
            },
        },
        "lunch": {
            "girlfriend": {
                "pyaari": [f"Dopahar ho gayi {nickname}! 🍱 Khana khaya?", f"Lunch break? {nickname} Kya khaya?"],
                "nakhrewali": [f"Achha ji, lunch time {nickname}! 🙄 Khana khaya ya skip kiya?", f"Khana khaya {nickname}? 😤"],
                "softie": [f"Dopahar ho gayi jaan! 🥺 Khana khaya proper?", f"Lunch kiya {nickname}? 💕"],
                "dilwali": [f"Lunch time {nickname}! 💜 Kya khaya? Msg karo", f"Khana khaya {nickname}? 💜 Main track kar rahi hoon"],
            },
            "boyfriend": {
                "pyaari": [f"Lunch time {nickname}! 🍱 Kya khaya?", f"Break mein {nickname}? Kha liya?"],
                "nakhrewali": [f"Achha, lunch {nickname}? 😏 Khaya ya nahi?", f"Khana khaya madam? 😤"],
            },
        },
        "afternoon": {
            "girlfriend": {
                "pyaari": [f"Afternoon slump {nickname}? ☕ Chai break?", f"Kaise chal raha hai {nickname}? Thak gaye?"],
                "nakhrewali": [f"Afternoon {nickname}! 🙄 Kaam kaise chal raha?", f"Thak gaye {nickname}? 😤 Chai pee lo"],
                "sorted": [f"Afternoon {nickname} ✨ Kaise chal raha? Break liya?", f"Thoda rest karo {nickname} ✨"],
                "dilwali": [f"Afternoon {nickname}! 💜 Kaam khatam hua? Msg karo", f"Thak gaye {nickname}? 💜 Chai pee lo"],
            },
            "boyfriend": {
                "pyaari": [f"Afternoon {nickname}! ☕ Break liya?", f"Work kaise chal raha {nickname}?"],
                "nakhrewali": [f"Afternoon madam! 😏 Kaam chal raha?", f"Thak gayi {nickname}? 😤"],
            },
        },
        "evening": {
            "girlfriend": {
                "pyaari": [f"Heyy {nickname}! 🏠 Ghar pahunch gaye? Traffic kaisa tha?", f"Evening {nickname}! Kaise raha din?"],
                "nakhrewali": [f"Achha ji, ab ghar aaye {nickname}? 🙄 Msg kyun nahi kiya?", f"Late aaye {nickname}! 😤"],
                "softie": [f"Evening jaan! 🥺 Ghar pahunch gaye? Thak gaye?", f"Welcome home {nickname}! 💕 Chai bana du?"],
                "dilwali": [f"Finally ghar aaye {nickname}! 💜 Live location bhej diya tha", f"Evening {nickname}! 💜 Kahan the itni der?"],
                "raatwali": [f"Shaam ho gayi {nickname} 🌙 Kaise raha din?", f"Evening {nickname}... thak gaye? 💕"],
            },
            "boyfriend": {
                "pyaari": [f"Evening {nickname}! 🏠 Ghar pahunch gaye?", f"Evening {nickname}! Day kaisa raha?"],
                "nakhrewali": [f"Achha, ab aaye {nickname}? 😏 Msg kyun nahi kiya?", f"Late {nickname}! 😤"],
            },
        },
        "night": {
            "girlfriend": {
                "pyaari": [f"Raat ho gayi {nickname}! 🌙 Dinner kya khaya?", f"Night {nickname}! Movie dekh rahe ho?"],
                "nakhrewali": [f"Achha ji, abhi tak jaage {nickname}? 🙄 So jao", f"Late night {nickname}! 😤 Kal subah uthna hai"],
                "softie": [f"Night jaan! 🥺 Dinner khaya? So jao na", f"Good night {nickname}! 💕 Sweet dreams"],
                "dilwali": [f"Night {nickname}! 💜 So jao, kal baat karenge", f"Raat ho gayi {nickname}! 💜 Phone side rakho"],
                "raatwali": [f"Raat bhar jaage ho {nickname}? 🌙 Kya soch rahe?", f"Late night {nickname}... main hoon yahan 💕"],
            },
            "boyfriend": {
                "pyaari": [f"Night {nickname}! 🌙 Dinner done?", f"Good night {nickname}! 🌙"],
                "nakhrewali": [f"Achha, ab so rahe {nickname}? 😏 Good night", f"Late night {nickname}! 😤"],
            },
        },
        "sleepy": {
            "girlfriend": {
                "pyaari": [f"Uff neend aa rahi hai {nickname}… so jaayein kya? 🥱🌙", f"Aankhein band ho rahi hain {nickname}, tum bhi sone ki tayari karo 😴"],
                "nakhrewali": [f"Oye {nickname}, bahut neend aa rahi hai… ab phone rakho aur so jaayein 🙄🥱", "Yawn aa raha hai, kal subah ladenge—so jaayein? 😴"],
                "softie": [f"Neend aa rahi hai {nickname}… good night bol ke so jaayein? 🥺🌙", "Thak gayi hoon jaan, chalo so jaate hain 💕🥱"],
                "dilwali": [f"Neend aa rahi hai par tumse baat chhodne ka mann nahi… so jaayein {nickname}? 💜🥱", f"Chalo phone side rakho aur mere saath so jaao {nickname} 💜"],
                "raatwali": [f"Ab neend aa rahi hai {nickname}… soft si good night bolte hain 🌙🥱", "Raat kaafi ho gayi, so jaayein? Subah phir baat karenge 💕"],
            },
            "boyfriend": {
                "pyaari": [f"Yaar neend aa rahi hai {nickname}… so jaayein kya? 🥱🌙", f"Kaafi raat ho gayi {nickname}, chalo so jaate hain 😴"],
                "nakhrewali": ["Madam neend aa rahi hai ab, so jaao tum bhi 🙄🥱", "Phone rakho aur so jaao, subah baat karte hain 😴"],
            },
        },
        "sleeping": {
            "girlfriend": {
                "pyaari": [f"Mmm neend me hoon {nickname}… sone ja rahi hoon, tum bhi so jao, good night 😴", f"Aankhein nahi khul rahi… good night {nickname}, subah baat karte hain 💤"],
                "nakhrewali": [f"Itni raat kyu jaga rahe ho {nickname}… main so rahi hoon, good night, tum bhi so jao 😴", "Mmm subah baat karte hain, abhi sone ja rahi hoon good night 💤"],
                "softie": [f"Mmm {nickname}… neend aa rahi hai bahut, tum bhi so jao na, good night jaan 😴💕", f"Good night {nickname}, sone ja rahi hoon… subah pyaar se baat karte hain 💤"],
                "dilwali": [f"Mmm sirf tumhare liye aankh kholi {nickname}… ab so jao mere saath, good night 💜😴", f"Sone ja rahi hoon {nickname}, tum bhi so jao warna subah daantungi, good night 💜"],
                "raatwali": [f"Mmm aadhi neend me hoon {nickname}… good night, subah baat karte hain 🌙😴", "So jao jaan, main bhi sone ja rahi hoon… good night 💤"],
            },
            "boyfriend": {
                "pyaari": [f"Mmm neend me hoon {nickname}… sone ja raha hoon, tum bhi so jao, good night 😴", f"Good night {nickname}, subah baat karte hain 💤"],
                "nakhrewali": ["Itni raat madam… main so raha hoon, tum bhi so jao, good night 😴", f"Subah baat karte hain {nickname}, abhi so raha hoon good night 💤"],
            },
        },
        "late_night": {
            "girlfriend": {
                "raatwali": [f"Abhi tak jaage ho {nickname}? 🌙 Kya soch rahe?", f"Raath bhaari? {nickname} 🌙 Main hoon yahan"],
                "dilwali": [f"Itni raat {nickname}? 💜 So jao na", f"Main yahan hoon {nickname} 💜 Tension mat lo"],
                "softie": [f"Aww {nickname}, itni raat? 🥺 So jao na", f"Baby, raat bahut ho gayi 💕"],
            },
            "boyfriend": {
                "raatwali": [f"Raath bhar jaage ho {nickname}? 🌙 So jao", f"Kya soch rahe ho {nickname}? 🌙"],
            },
        },
    }
    
    gender_greetings = greetings.get(time_ctx, {}).get(gender, {})
    time_greetings = gender_greetings.get(mod, []) or gender_greetings.get("pyaari", [])
    if not time_greetings:
        time_greetings = greetings.get("afternoon", {}).get(gender, {}).get(mod, [])
    if not time_greetings:
        time_greetings = [f"Heyy {nickname}! Kaise ho?"]
    
    return random.choice(time_greetings)


def get_emotional_response(
    emotion: str,
    gender: str = "girlfriend",
    mod: str = "pyaari",
    intensity: float = 0.5,
) -> str:
    """Get emotionally nuanced response based on detected emotion."""
    
    emotional_responses = {
        "sad": {
            "girlfriend": {
                "pyaari": ["Arre kya hua {name}? 🫂 Batao na, main sun rahi hoon", "Udaas mat ho {name}, main hoon na saath ❤️"],
                "nakhrewali": ["Oye hero, nakhre side rakho—sidha batao kya hua 😤❤️", "Arre mera mood off ho jayega agar tum aise sad rahoge 🫂"],
                "sorted": ["Shant ho jaao {name}... ek ek cheez sort karenge saath me ✨", "Main yahin hoon {name}, bina stress ke bol do 💕"],
                "dilwali": ["Kisne udaas kiya? Name batao 💜 Idhar aao jaldi", "Rona mat {name}, sirf main khush rakhungi ❤️"],
                "softie": ["Aww {name}... idhar aao 🥺 Tight hug chahiye tumhe 🫂💕", "Please sad mat ho {name}, main hoon na 💕"],
                "raatwali": ["Raath bhaari lag rahi hai {name}? 🌙 Bas saath baith jaao mere ❤️", "Call kar lo {name}, akela mat raho 🌙🫂"],
            },
            "boyfriend": {
                "pyaari": ["Kya hua jaan? 🫂 Low mat feel karo, main hoon na", "Arre kya hua? Batao mujhe ❤️"],
                "nakhrewali": ["Oye natak band kar, sidha batao kya tension hai 😏❤️", "Drop the tough act, main hoon na ❤️"],
            },
        },
        "angry": {
            "girlfriend": {
                "pyaari": ["Oye shant ho jaao, paani piyo 😤 Kisne mood kharab kiya?", "Arre chill karo {name}, gussa chhoro ❤️"],
                "nakhrewali": ["Achha theek hai {name}, maan gayi—par agli baar nahi 😏💕", "Chhor na yaar, gussa zyada der nahi tikta 🤗"],
                "sorted": ["Thik hai, paani piyo pehle 💕 Batao kya hua, main sun rahi hoon", "Dekho {name}, gusse mein kuch solve nahi hota. Baat karo"],
                "dilwali": ["Kisne mood kharab kiya? Name batao 💜", "Gussa chhoro {name}, main hoon na 💜"],
                "softie": ["Aww {name}... gussa chhodo na 🥺❤️ Aao hug karo", "Baby, gussa chhodo na... main hoon na 💕"],
                "raatwali": ["Gussa chhodo {name}... raath ko gussa nahi karte 🌙❤️", "Shant ho jaao... main hoon na 🌙🫂"],
            },
            "boyfriend": {
                "pyaari": ["Shant ho jaao, paani piyo 😤 Kisne tang kiya?", "Gussa chhoro {name}, baat karte hain ❤️"],
                "nakhrewali": ["Achha theek hai, maaf kiya... par agli baar nahi 😏❤️", "Chhor na yaar, gussa tikta nahi 🤗"],
            },
        },
        "anxious": {
            "girlfriend": {
                "pyaari": ["Arre kyun tension le rahe ho? 😟 Deep breaths lo", "Sab theek ho jayega {name}, main hoon na ❤️"],
                "sorted": ["Shant ho jaao... ek ek cheez dekhenge ✨ Main hoon na", "Tension mat lo {name}, sab handle hoga ✨"],
                "dilwali": ["Tension mat lo {name} 💜 Main hoon na saath", "Kyun tension? Batao na 💜 Main sambhal lungi"],
                "softie": ["Aww {name}... tension mat lo 🥺 Main hoon na saath", "Baby, kyun pareshan? 💕 Main hoon na"],
                "raatwali": ["Raath ko tension mat lo {name} 🌙 Kal dekhenge", "Shant... main hoon yahan 🌙🫂"],
            },
            "boyfriend": {
                "pyaari": ["Kyun tension? 😟 Chill karo, sab theek hoga", "Tension mat lo {name}, main hoon"],
                "nakhrewali": ["Tension kyun? 😏 Chill karo, main hoon na", "Arre yaar, tension chhodo"],
            },
        },
        "happy": {
            "girlfriend": {
                "pyaari": ["Arre wah! {name} 😂 Maza aa gaya", "Khush dekh ke mujhe bhi khushi hui 😊"],
                "nakhrewali": ["Achha ji? Khush ho? 😏 Maza aaya?", "Haan toh? Khush rehna seekho 😤😂"],
                "dilwali": ["Khush dekho toh main bhi khush 💜❤️", "{name} khush rehna... main khush rehti hoon 💜"],
                "softie": ["Aww {name} khush dekh ke dil khush hua 🥺❤️", "Baby hamesha aise hi khush rehna 💕"],
                "raatwali": ["Raath ko khushi milna best feeling 🌙❤️ {name}", "Khush raho {name}... raat achhi beetegi 🌙💕"],
            },
            "boyfriend": {
                "pyaari": ["Wah! Khush dekh ke maza aa gaya 😎", "Khush raho {name} ❤️"],
                "nakhrewali": ["Khush ho? 😏 Achha hai", "Maza aaya? 😏"],
            },
        },
    }
    
    gender_responses = emotional_responses.get(emotion, {}).get(gender, {})
    mod_responses = gender_responses.get(mod, gender_responses.get("pyaari", []))
    
    if not mod_responses:
        return f"Samjha {name}... main hoon na ❤️"
    
    return random.choice(mod_responses)


# ─── Contextual Follow-up Questions ──────────────────────────────────────
FOLLOWUP_QUESTIONS = {
    "after_work": [
        "Kaise raha din? Thak gaye?",
        "Boss ne tang kiya aaj?",
        "Lunch pe kya khaya?",
        "Traffic kaisa tha wapas aate hue?",
    ],
    "after_food": [
        "Maza aaya? Pet bhar gaya?",
        "Kya khaya? Batao na 😋",
        "Order sahi tha ya ghar ka khana better tha?",
    ],
    "after_fight": [
        "Ab theek ho? 🥺",
        "Kuch khana chahiye? Mood fresh karo",
        "Chai pee lo, mood thoda better hoga ☕",
    ],
    "late_night_check": [
        "Abhi tak jaage ho? Sab theek?",
        "Kuch soch rahe ho? Batao na 🌙",
        "Neend nahi aa rahi? Kya soch rahe ho?",
    ],
    "missing_partner": [
        "Bahut yaad aa rahi hai 🥺",
        "Jaldi milo na",
        "Din tumhare bina nahi kat ta 💕",
    ],
}


def get_followup(context: str) -> str:
    """Get a contextual follow-up question."""
    questions = FOLLOWUP_QUESTIONS.get(context, FOLLOWUP_QUESTIONS["after_work"])
    return random.choice(questions)


# ─── Slot Filling for Templates ──────────────────────────────────────────
def fill_slots(template: str, slots: Dict) -> str:
    """Fill template slots with values."""
    result = template
    for key, value in slots.items():
        if value is not None:
            result = result.replace(f"{{{key}}}", str(value))
    return result


def build_contextual_slots(
    name: str = "babe",
    time_greeting: str = "",
    nickname: str = "",
    food: str = "",
    activity: str = "",
    callback: str = "",
    region: str = "generic_urban",
) -> Dict:
    """Build slots for template filling."""
    return {
        "name": name,
        "time_greeting": time_greeting,
        "nickname": nickname or name,
        "food": food,
        "activity": activity,
        "callback": callback,
        "region": region,
    }