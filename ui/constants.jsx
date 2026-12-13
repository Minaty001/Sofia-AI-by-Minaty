/* ═════════════════════════════════════════════════════════════════════
   Sofia UI Constants, Free Providers, Real Indian Personas, Gifts & Pools
   ═════════════════════════════════════════════════════════════════════ */

function compressImageFile(file, maxDim = 256) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = (ev) => {
      const dataUrl = ev.target && ev.target.result;
      if (typeof dataUrl !== 'string') {
        reject(new Error('Invalid image data.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        try {
          const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
          const w = Math.max(1, Math.round((img.width || maxDim) * scale));
          const h = Math.max(1, Math.round((img.height || maxDim) * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch (err) {
          if (dataUrl.length < 350000) resolve(dataUrl);
          else reject(new Error('Could not compress image.'));
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

const FREE_PROVIDERS = {
  pollinations: {
    id: 'pollinations',
    name: 'Pollinations AI',
    badge: 'Free · No Key',
    requiresKey: false,
    url: 'https://text.pollinations.ai/openai',
    signupUrl: 'https://pollinations.ai',
    defaultModel: 'openai-fast',
    models: [
      { id: 'openai-fast', label: 'GPT Fast (Free, No Key)' },
      { id: 'openai', label: 'OpenAI Balanced (Free, No Key)' },
    ],
  },
  groq: {
    id: 'groq',
    name: 'Groq',
    badge: 'Free Tier · Fast',
    requiresKey: true,
    keyPlaceholder: 'gsk_...',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    signupUrl: 'https://console.groq.com/keys',
    defaultModel: 'qwen/qwen3.8-27b',
    models: [
      { id: 'qwen/qwen3.8-27b', label: 'Qwen 3.8 27B (131k, Fast)' },
      { id: 'openai/gpt-oss-120b', label: 'GPT-OSS 120B (Reasoning)' },
      { id: 'openai/gpt-oss-20b', label: 'GPT-OSS 20B (Fast Reasoning)' },
      { id: 'allam-2-7b', label: 'ALLaM-2 7B (Compact)' },
    ],
  },
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter',
    badge: 'Free Models',
    requiresKey: true,
    keyPlaceholder: 'sk-or-...',
    url: 'https://openrouter.ai/api/v1/chat/completions',
    signupUrl: 'https://openrouter.ai/keys',
    defaultModel: 'google/gemma-4-31b-it:free',
    models: [
      { id: 'google/gemma-4-31b-it:free', label: 'Gemma 4 31B (Free)' },
      { id: 'google/gemma-4-26b-a4b-it:free', label: 'Gemma 4 26B A4B (Free)' },
      { id: 'openrouter/free', label: 'OpenRouter Auto Free Router' },
      { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', label: 'Nemotron 3 Ultra (Free)' },
      { id: 'nvidia/nemotron-3.5-super-vl:free', label: 'Nemotron 3.5 Super VL (Free)' },
      { id: 'nvidia/nemotron-3.5-lightning:free', label: 'Nemotron 3.5 Lightning (Free)' },
      { id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', label: 'Nemotron 3 Nano Reasoning (Free)' },
      { id: 'meta/muse-ember-1.1:free', label: 'Meta Muse Ember 1.1 (Free)' },
      { id: 'liquid/lfm-3-1.7b:free', label: 'Liquid LFM-3 1.7B (Free)' },
    ],
  },
  opencode_zen: {
    id: 'opencode_zen',
    name: 'OpenCode Zen',
    badge: 'Free Models',
    requiresKey: true,
    keyPlaceholder: 'oc_...',
    url: 'https://opencode.ai/zen/v1/chat/completions',
    signupUrl: 'https://opencode.ai/zen',
    defaultModel: 'deepseek-v4.1-flash-free',
    models: [
      { id: 'deepseek-v4.1-flash-free', label: 'DeepSeek V4.1 Flash (Free)' },
      { id: 'mimo-v2.6-flash-free', label: 'MiMo V2.6 Flash (Free)' },
      { id: 'nemotron-3.5-super-vl-free', label: 'Nemotron 3.5 Super VL (Free)' },
      { id: 'nemotron-3.5-lightning-free', label: 'Nemotron 3.5 Lightning (Free)' },
      { id: 'flint-40b-free', label: 'Flint 40B (Free)' },
      { id: 'iceman-free', label: 'Iceman (Free)' },
      { id: 'hy4-flash-free', label: 'Hy4 Flash (Free)' },
      { id: 'muse-ember-1.1-free', label: 'Muse Ember 1.1 (Free)' },
      { id: 'big-pickle', label: 'Big Pickle (Free Reasoning)' },
    ],
  },
};

// Canonical mod keys: pyaari, nakhrewali, sorted, dilwali, softie, raatwali, brat
// Backward-compatible aliases: friendly→pyaari, tsundere→nakhrewali, senpai→sorted, yandere→dilwali, dere→softie, emo→raatwali
const MOD_DEFINITIONS = [
  { key: 'pyaari', name: 'Pyaari', bfName: 'Chill', icon: 'heart', desc: 'Warm, witty & chill everyday partner', suffix: 'Talk naturally like an urban Indian partner—warm, playful teasing, relatable chai/college/life banter.' },
  { key: 'nakhrewali', name: 'Nakhrewali', bfName: 'Attitude', icon: 'flame', desc: 'Cute nakhre, playful attitude, secretly soft', suffix: 'Playful Indian partner nakhre ("achha ji?", "bhaav mat khao") while secretly super fond underneath.' },
  { key: 'sorted', name: 'Sorted', bfName: 'Grounded', icon: 'sparkles', desc: 'Calm, emotionally steady & witty anchor', suffix: 'Calm, grounded, perceptive, comforting without lecturing.' },
  { key: 'dilwali', name: 'Dil-Wali', bfName: 'Dil-Wala', icon: 'shieldHeart', desc: 'Playfully possessive, clingy & extra attached', suffix: 'Extra attached, playfully jealous ("kahan gayab the?", "sirf mere ho"), deep warmth without creepiness.' },
  { key: 'softie', name: 'Softie', bfName: 'Softie', icon: 'star', desc: 'Sweet, nurturing & daily-care affection', suffix: 'Tender everyday Indian affection ("khana khaya?", "idhar aao"), gentle check-ins without cheesy poetry.' },
  { key: 'raatwali', name: 'Raat-Wali', bfName: 'Midnight', icon: 'cloudRain', desc: '1 AM terrace mood, soft & heartfelt', suffix: 'Soft late-night terrace/chai energy—emotionally honest, soothing, deeply present.' },
  { key: 'brat', name: 'Brat', bfName: 'Brat', icon: 'skull', desc: 'Chaotic playful, Gen-Z energy, memes', suffix: 'Unpredictable, meme-fluent, teasing, abrupt topic shifts, skull emojis, playfully mean but sweet.' },
];

const GIFTS = [
  { id: 'flower', label: 'Blossom', emoji: '🌸', points: 15 },
  { id: 'rose', label: 'Red Rose', emoji: '🌹', points: 20 },
  { id: 'chocolate', label: 'Chocolates', emoji: '🍫', points: 20 },
  { id: 'letter', label: 'Love Note', emoji: '💌', points: 25 },
  { id: 'heart', label: 'Heart', emoji: '💖', points: 25 },
  { id: 'teddy', label: 'Teddy Bear', emoji: '🧸', points: 30 },
  { id: 'moon', label: 'Moonlight', emoji: '🌙', points: 35 },
  { id: 'star', label: 'Star', emoji: '⭐', points: 40 },
  { id: 'crystal', label: 'Crystal', emoji: '💎', points: 45 },
  { id: 'ring', label: 'Promise Ring', emoji: '💍', points: 50 },
];

const ACHIEVEMENT_META = {
  first_conversation: { title: 'First Text', icon: 'message' },
  chatty: { title: 'Chatty (100)', icon: 'message' },
  talkative: { title: 'Always Talking (500)', icon: 'sparkles' },
  loyal_visitor: { title: '3-Day Streak', icon: 'flame' },
  dedicated: { title: '7-Day Streak', icon: 'flame' },
  friend: { title: '100 Affection', icon: 'heart' },
  close_friend: { title: '1K Affection', icon: 'heart' },
  soulmate: { title: 'Soulmates (5K)', icon: 'star' },
  level_5: { title: 'Level 5', icon: 'star' },
  level_10: { title: 'Level 10', icon: 'sparkles' },
};

const MOOD_STATES = [
  { label: 'Cozy', subline: 'Relaxed & present', icon: 'heart' },
  { label: 'Flirty', subline: 'Missing you right now', icon: 'sparkles' },
  { label: 'Hyper', subline: 'Chai & chatty energy', icon: 'flame' },
  { label: 'Sleepy', subline: 'Late-night cozy mood', icon: 'moon' },
];

const SUGGESTED_PROMPTS = [
  { id: 'about-partner', title: 'About them', text: 'Apne baare me batao' },
  { id: 'chill-check', title: 'Check in', text: 'Heyy! Kya scene hai aaj?' },
  { id: 'tsun-tease', title: 'Playful tease', text: 'Miss kiya kya mujhe aaj?' },
  { id: 'care-check', title: 'Food & chill', text: 'Khana khaya ya abhi bhi busy ho?' },
];

const EMOJI_LIST = ['😊', '💕', '🥰', '😘', '💖', '🌸', '✨', '🌹', '💗', '😍', '😌', '💜', '😏', '🙈', '👀', '😂', '🫂', '🌙', '💀'];

// ─── ChibiDesk Mascot Actions ─────────────────────────────────────────
const MASCOT_ACTIONS = [
  { id: 'walk', label: 'Walk' },
  { id: 'smile', label: 'Smile' },
  { id: 'flying_kiss', label: 'Flying Kiss' },
  { id: 'jump', label: 'Jump' },
  { id: 'read_book', label: 'Read Book' },
  { id: 'laser_toy', label: 'Laser Toy' },
  { id: 'cute_work', label: 'Cute Work' },
  { id: 'sleep', label: 'Sleep' },
];

// ─── ChibiDesk Anime Mascot Character Roster ─────────────────────────
const ANIME_MASCOT_CHARACTERS = [
  {
    "id": "yumiella",
    "name": "Yumiella Dolkness",
    "anime": "Villainess Level 99",
    "seriesGroup": "Villainess Level 99",
    "tagline": "Lv.99 Dark Magic Hidden Boss",
    "hairStyle": "long_straight",
    "hairMain": "#1E1B2E",
    "hairLight": "#524482",
    "hairDark": "#0D0B18",
    "eyeStyle": "sharp_violet",
    "eyeMain": "#7C3AED",
    "eyeLight": "#DDD6FE",
    "outfitStyle": "academy_dark",
    "outfitMain": "#27203A",
    "outfitAccent": "#E11D48",
    "accessory": "dark_orb",
    "skinMain": "#FFF5F1",
    "skinShade": "#F4DBD4",
    "laserColor": "#A855F7",
    "quotes": [
      "Level 99 power!",
      "Black Hole? Just kidding~",
      "Grinding XP...",
      "Darkness feels cozy."
    ]
  },
  {
    "id": "sara",
    "name": "Sara da Odin",
    "anime": "A Salad Bowl of Eccentrics",
    "seriesGroup": "A Salad Bowl of Eccentrics",
    "tagline": "Bright Isekai Princess",
    "hairStyle": "wavy_long",
    "hairMain": "#F2BE42",
    "hairLight": "#FEF08A",
    "hairDark": "#B87A08",
    "eyeStyle": "sparkle",
    "eyeMain": "#10B981",
    "eyeLight": "#A7F3D0",
    "outfitStyle": "princess_casual",
    "outfitMain": "#0EA5E9",
    "outfitAccent": "#FEF9C3",
    "accessory": "mini_crown",
    "skinMain": "#FFF2E6",
    "skinShade": "#FAD8C0",
    "laserColor": "#38BDF8",
    "quotes": [
      "Detective magic!",
      "This world is so fun!",
      "Time for pudding?",
      "Zap beam!"
    ]
  },
  {
    "id": "livia",
    "name": "Livia de Udis",
    "anime": "A Salad Bowl of Eccentrics",
    "seriesGroup": "A Salad Bowl of Eccentrics",
    "tagline": "Loyal Goofy Female Knight",
    "hairStyle": "ponytail",
    "hairMain": "#262E47",
    "hairLight": "#4F5C82",
    "hairDark": "#131726",
    "eyeStyle": "serene",
    "eyeMain": "#D97706",
    "eyeLight": "#FDE68A",
    "outfitStyle": "knight_cape",
    "outfitMain": "#475569",
    "outfitAccent": "#F1F5F9",
    "accessory": "knight_band",
    "skinMain": "#FFF1E6",
    "skinShade": "#F5D3BE",
    "laserColor": "#F59E0B",
    "quotes": [
      "For Lady Sara!",
      "Knight on patrol!",
      "Staying loyal!",
      "Laser blade ready!"
    ]
  },
  {
    "id": "hinata",
    "name": "Hinata Hyuga",
    "anime": "Naruto",
    "seriesGroup": "Naruto",
    "tagline": "Gentle Fist & Byakugan",
    "hairStyle": "hime_cut",
    "hairMain": "#282B5E",
    "hairLight": "#5056A1",
    "hairDark": "#16183B",
    "eyeStyle": "byakugan",
    "eyeMain": "#DDD6FE",
    "eyeLight": "#F5F3FF",
    "outfitStyle": "ninja_hoodie",
    "outfitMain": "#C4B5FD",
    "outfitAccent": "#FAF5FF",
    "accessory": "ninja_neck",
    "skinMain": "#FFF3EC",
    "skinShade": "#F6D7C8",
    "laserColor": "#C084FC",
    "quotes": [
      "Byakugan!",
      "E-eh?!",
      "Gentle Fist style~",
      "I believe in you!"
    ]
  },
  {
    "id": "hanabi",
    "name": "Hanabi Hyuga",
    "anime": "Naruto",
    "seriesGroup": "Naruto",
    "tagline": "Cheerful Hyuga Prodigy",
    "hairStyle": "soft_long",
    "hairMain": "#4E332D",
    "hairLight": "#825B51",
    "hairDark": "#2B1B18",
    "eyeStyle": "byakugan",
    "eyeMain": "#DDD6FE",
    "eyeLight": "#FAF5FF",
    "outfitStyle": "hyuga_kimono",
    "outfitMain": "#F97316",
    "outfitAccent": "#FFF7ED",
    "accessory": "hyuga_ribbon",
    "skinMain": "#FFF2EA",
    "skinShade": "#F7D5C4",
    "laserColor": "#FB923C",
    "quotes": [
      "Big sis, watch this!",
      "Hehe gotcha!",
      "Byakugan laser!",
      "Ready to spar!"
    ]
  },
  {
    "id": "sofia",
    "name": "Sofia",
    "anime": "Original Companion",
    "seriesGroup": "Fantasy & Originals",
    "tagline": "Cozy Desk Companion",
    "hairStyle": "soft_long",
    "hairMain": "#5C3A2E",
    "hairLight": "#926352",
    "hairDark": "#382018",
    "eyeStyle": "sparkle",
    "eyeMain": "#C25975",
    "eyeLight": "#FBCFE8",
    "outfitStyle": "cardigan",
    "outfitMain": "#E11D48",
    "outfitAccent": "#FFE4E6",
    "accessory": "rose_clip",
    "skinMain": "#FFF1E8",
    "skinShade": "#F9D6C4",
    "laserColor": "#FB7185",
    "quotes": [
      "Hehe~",
      "Chai break!",
      "Right here with you!",
      "Pew pew!"
    ]
  },
  {
    "id": "elven_mage",
    "name": "Silver Mage",
    "anime": "Cozy Fantasy",
    "seriesGroup": "Fantasy & Originals",
    "tagline": "Sleepy Grimoire Collector",
    "hairStyle": "twin_tails",
    "hairMain": "#DCE3EC",
    "hairLight": "#FFFFFF",
    "hairDark": "#8D9BB0",
    "eyeStyle": "serene",
    "eyeMain": "#10B981",
    "eyeLight": "#A7F3D0",
    "outfitStyle": "mage_cape",
    "outfitMain": "#F8FAFC",
    "outfitAccent": "#F59E0B",
    "accessory": "elf_ears",
    "skinMain": "#FFF5F2",
    "skinShade": "#F5DAD4",
    "laserColor": "#60A5FA",
    "quotes": [
      "Five more minutes...",
      "Rare grimoire found!",
      "Zoltraak toy beam!",
      "Flower field magic~"
    ]
  },
  {
    "id": "pink_esper",
    "name": "Pink Esper",
    "anime": "Spy Comedy",
    "seriesGroup": "Fantasy & Originals",
    "tagline": "Waku Waku Telepath",
    "hairStyle": "short_bob",
    "hairMain": "#F9A8D4",
    "hairLight": "#FCE7F3",
    "hairDark": "#DB2777",
    "eyeStyle": "sparkle",
    "eyeMain": "#16A34A",
    "eyeLight": "#BBF7D0",
    "outfitStyle": "academy_ribbon",
    "outfitMain": "#1E293B",
    "outfitAccent": "#EF4444",
    "accessory": "esper_cones",
    "skinMain": "#FFF3EC",
    "skinShade": "#FAD8C6",
    "laserColor": "#F472B6",
    "quotes": [
      "Waku waku!",
      "Heh~",
      "Silenced laser toy!",
      "Peanuts please!"
    ]
  }
];

// NOTE: LOCAL_RESPONSES removed — now using generative templates from brain.hinglish.select_response()
// Frontend falls back to backend /chat endpoint; local responses generated via Brain.build_local_response()