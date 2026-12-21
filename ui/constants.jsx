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
      { id: 'openai-fast', label: 'GPT Fast (Free, No Key)', quality: 'medium', speed: 'fast', vision: false, reasoning: false },
      { id: 'openai', label: 'OpenAI Balanced (Free, No Key)', quality: 'medium', speed: 'normal', vision: false, reasoning: false },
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
      { id: 'qwen/qwen3.8-27b', label: 'Qwen 3.8 27B (131k, Fast)', quality: 'high', speed: 'fast', vision: false, reasoning: true },
      { id: 'openai/gpt-oss-120b', label: 'GPT-OSS 120B (Reasoning)', quality: 'high', speed: 'normal', vision: false, reasoning: true },
      { id: 'openai/gpt-oss-20b', label: 'GPT-OSS 20B (Fast Reasoning)', quality: 'medium', speed: 'fast', vision: false, reasoning: true },
      { id: 'allam-2-7b', label: 'ALLaM-2 7B (Compact)', quality: 'low', speed: 'fast', vision: false, reasoning: false },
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
      { id: 'google/gemma-4-31b-it:free', label: 'Gemma 4 31B (Free)', quality: 'high', speed: 'normal', vision: true, reasoning: false },
      { id: 'google/gemma-4-26b-a4b-it:free', label: 'Gemma 4 26B A4B (Free)', quality: 'high', speed: 'fast', vision: true, reasoning: false },
      { id: 'openrouter/free', label: 'OpenRouter Auto Free Router', quality: 'medium', speed: 'normal', vision: false, reasoning: false },
      { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', label: 'Nemotron 3 Ultra (Free)', quality: 'high', speed: 'slow', vision: false, reasoning: true },
      { id: 'nvidia/nemotron-3.5-super-vl:free', label: 'Nemotron 3.5 Super VL (Free)', quality: 'high', speed: 'slow', vision: true, reasoning: true },
      { id: 'nvidia/nemotron-3.5-lightning:free', label: 'Nemotron 3.5 Lightning (Free)', quality: 'medium', speed: 'fast', vision: false, reasoning: true },
      { id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', label: 'Nemotron 3 Nano Reasoning (Free)', quality: 'high', speed: 'normal', vision: true, reasoning: true },
      { id: 'meta/muse-ember-1.1:free', label: 'Meta Muse Ember 1.1 (Free)', quality: 'medium', speed: 'normal', vision: false, reasoning: false },
      { id: 'liquid/lfm-3-1.7b:free', label: 'Liquid LFM-3 1.7B (Free)', quality: 'low', speed: 'fast', vision: false, reasoning: false },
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
      { id: 'deepseek-v4.1-flash-free', label: 'DeepSeek V4.1 Flash (Free)', quality: 'high', speed: 'fast', vision: false, reasoning: true },
      { id: 'mimo-v2.6-flash-free', label: 'MiMo V2.6 Flash (Free)', quality: 'medium', speed: 'fast', vision: false, reasoning: false },
      { id: 'nemotron-3.5-super-vl-free', label: 'Nemotron 3.5 Super VL (Free)', quality: 'high', speed: 'slow', vision: true, reasoning: true },
      { id: 'nemotron-3.5-lightning-free', label: 'Nemotron 3.5 Lightning (Free)', quality: 'medium', speed: 'fast', vision: false, reasoning: true },
      { id: 'flint-40b-free', label: 'Flint 40B (Free)', quality: 'high', speed: 'normal', vision: false, reasoning: false },
      { id: 'iceman-free', label: 'Iceman (Free)', quality: 'medium', speed: 'normal', vision: false, reasoning: false },
      { id: 'hy4-flash-free', label: 'Hy4 Flash (Free)', quality: 'medium', speed: 'fast', vision: false, reasoning: false },
      { id: 'muse-ember-1.1-free', label: 'Muse Ember 1.1 (Free)', quality: 'medium', speed: 'normal', vision: false, reasoning: false },
      { id: 'big-pickle', label: 'Big Pickle (Free Reasoning)', quality: 'high', speed: 'slow', vision: false, reasoning: true },
    ],
  },
  nvidia: {
    id: 'nvidia',
    name: 'NVIDIA',
    badge: 'Fast Vision + Reasoning',
    requiresKey: true,
    keyPlaceholder: 'nvapi-...',
    url: 'https://integrate.api.nvidia.com/v1/chat/completions',
    signupUrl: 'https://build.nvidia.com/explore/discover',
    defaultModel: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
    models: [
      { id: 'nvidia/nemotron-3.5-super-vl-120b-a12b', label: 'Nemotron 3.5 Super VL (Fast Vision + Reasoning)', quality: 'high', speed: 'fast', vision: true, reasoning: true },
      { id: 'nvidia/nemotron-3.5-lightning-30b-a3b', label: 'Nemotron 3.5 Lightning (Ultra-Fast)', quality: 'medium', speed: 'fast', vision: false, reasoning: true },
      { id: 'qwen/qwen4-35b-a3b', label: 'Qwen 4 35B A3B (Fast Hinglish)', quality: 'high', speed: 'fast', vision: false, reasoning: true },
      { id: 'nvidia/nemotron-3-ultra-550b-a55b', label: 'Nemotron 3 Ultra (550B)', quality: 'high', speed: 'slow', vision: false, reasoning: true },
      { id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning', label: 'Nemotron 3 Nano Omni (Vision + Reasoning)', quality: 'high', speed: 'slow', vision: true, reasoning: true },
    ],
  },
};

function formatTierLabel(val) {
  const s = String(val || '').toLowerCase();
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function getSafeDeviceProfile(overrideProfile) {
  if (overrideProfile && typeof overrideProfile === 'object' && overrideProfile.tier) {
    return overrideProfile;
  }
  if (typeof window !== 'undefined' && window.LocalTinyTTS && typeof window.LocalTinyTTS.detectDeviceProfile === 'function') {
    return window.LocalTinyTTS.detectDeviceProfile(overrideProfile || null);
  }
  if (typeof window !== 'undefined' && window.LocalTinyAI && typeof window.LocalTinyAI.detectDeviceProfile === 'function') {
    return window.LocalTinyAI.detectDeviceProfile(overrideProfile || null);
  }
  return { ramGB: 4, availRamGB: null, cores: 4, wasmSimd: true, tier: 'balanced', networkType: 'unknown', saveData: false, source: 'browser' };
}

function recommendCloudModel(providerId, deviceProfile, opts = {}) {
  const def = FREE_PROVIDERS[providerId];
  if (!def || !Array.isArray(def.models) || def.models.length === 0) {
    return { model: null, reason: 'No models available' };
  }
  const dev = getSafeDeviceProfile(deviceProfile);
  const needsVision = Boolean(opts.needsVision);
  const isCall = Boolean(opts.isCall);
  const preferReasoning = Boolean(opts.preferReasoning);
  const metered = Boolean(dev.saveData || dev.networkType === 'cellular');
  const pool = needsVision ? def.models.filter((m) => m.vision) : def.models;
  if (pool.length === 0) {
    return { model: null, reason: 'No vision model on this provider' };
  }

  let best = pool[0];
  let bestScore = -9999;
  const qualityRank = { high: 3, medium: 2, low: 1 };
  const speedRank = { fast: 3, normal: 2, slow: 1 };

  pool.forEach((m) => {
    let score = 0;
    const q = qualityRank[m.quality] || 2;
    const s = speedRank[m.speed] || 2;
    if (isCall || metered || dev.tier === 'budget') {
      score += s * 14 + q * 8;
    } else if (dev.tier === 'flagship') {
      score += q * 15 + s * 6;
    } else {
      score += q * 11 + s * 10;
    }
    if (preferReasoning && m.reasoning) score += 8;
    if (needsVision && m.vision) score += 10;
    if (m.id === def.defaultModel) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  });

  const parts = [];
  if (needsVision) parts.push('vision-ready');
  if (isCall || metered || dev.tier === 'budget') parts.push(`${formatTierLabel(best.speed).toLowerCase()} response`);
  else parts.push(`${formatTierLabel(best.quality).toLowerCase()} quality`);
  if (dev.tier) parts.push(`${dev.tier} device`);
  return { model: best, reason: parts.join(' · ') };
}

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

// ─── ChibiDesk Mascot Actions & Sprite Grid Mapping (4x2 sheet) ──────
const MASCOT_ACTIONS = [
  { id: 'walk', label: 'Walk', icon: 'footprints', col: 1, row: 0 },
  { id: 'smile', label: 'Smile', icon: 'smile', col: 0, row: 0 },
  { id: 'flying_kiss', label: 'Flying Kiss', icon: 'heart', col: 3, row: 0 },
  { id: 'jump', label: 'Jump', icon: 'sparkles', col: 0, row: 1 },
  { id: 'read_book', label: 'Read Book', icon: 'book', col: 1, row: 1 },
  { id: 'laser_toy', label: 'Laser Toy', icon: 'zap', col: 2, row: 1 },
  { id: 'cute_work', label: 'Cute Work', icon: 'star', col: 3, row: 1 },
  { id: 'sleep', label: 'Sleep', icon: 'moon', col: 2, row: 0 },
];

const MASCOT_SIZES = [
  { id: 'tiny', label: 'Tiny (72px)', px: 72 },
  { id: 'cute', label: 'Cute (96px)', px: 96 },
  { id: 'big', label: 'Big (120px)', px: 120 },
];

const MASCOT_BOREDOM_OPTIONS = [
  { ms: 15000, label: '15s (Sleepy fast)' },
  { ms: 25000, label: '25s (Balanced)' },
  { ms: 45000, label: '45s (Active)' },
  { ms: 60000, label: '60s (Energetic)' },
];

const MASCOT_SERIES_GROUPS = [
  'All',
  'Villainess Level 99',
  'Naruto',
  'Popular Anime',
  'Originals',
];

// ─── Active Mascot Roster (Only characters with real 3D/Nendoroid assets) ─
const ANIME_MASCOT_CHARACTERS = [
  {
    id: 'vivy',
    name: 'Vivy (3D Model)',
    anime: "Vivy: Fluorite Eye's Song",
    seriesGroup: 'Popular Anime',
    tagline: 'Live 3D Rigged AI Songstress',
    renderStatus: 'glb_3d',
    modelUrl: 'assets/models/vivy.glb',
    credit: 'Mark Use Blender (CC-BY-SA-4.0)',
    hairStyle: 'long_straight',
    hairMain: '#2563EB',
    hairLight: '#93C5FD',
    hairDark: '#1E3A8A',
    eyeStyle: 'sparkle',
    eyeMain: '#38BDF8',
    eyeLight: '#E0F2FE',
    outfitStyle: 'academy_ribbon',
    outfitMain: '#1E293B',
    outfitAccent: '#38BDF8',
    accessory: 'idol_headset',
    skinMain: '#FFF5F2',
    skinShade: '#F5DAD4',
    laserColor: '#38BDF8',
    choreLabel: 'Singing & tidying stage~',
    quotes: ['Mission: make everyone happy!', 'Singing for you~ ♪', 'Laser show ready!', 'Standing by...'],
  },
  {
    id: 'yumiella',
    name: 'Yumiella Dolkness',
    anime: 'Villainess Level 99',
    seriesGroup: 'Villainess Level 99',
    tagline: 'Lv.99 Dark Magic Hidden Boss',
    renderStatus: 'nendoroid_ready',
    modelUrl: 'assets/models/yumiella.vrm',
    spriteSheet: 'assets/mascots/yumiella/sheet.webp',
    thumbUrl: 'assets/mascots/yumiella/thumb.webp',
    hairStyle: 'long_straight',
    hairMain: '#231F36',
    hairLight: '#5C4F8E',
    hairDark: '#100E1C',
    eyeStyle: 'sharp_violet',
    eyeMain: '#7C3AED',
    eyeLight: '#DDD6FE',
    outfitStyle: 'academy_dark',
    outfitMain: '#27203A',
    outfitAccent: '#E11D48',
    accessory: 'dark_orb',
    skinMain: '#FFF5F1',
    skinShade: '#F4DBD4',
    laserColor: '#A855F7',
    choreLabel: 'Sweeping dark dust~',
    quotes: ['Level 99 power!', 'Black Hole? Just kidding~', 'Grinding XP...', 'Darkness feels cozy.'],
  },
  {
    id: 'hanabi',
    name: 'Hanabi Hyuga',
    anime: 'Naruto',
    seriesGroup: 'Naruto',
    tagline: 'Cheerful Hyuga Prodigy',
    renderStatus: 'nendoroid_partial',
    sheetPoses: 4,
    modelUrl: 'assets/models/hanabi.vrm',
    spriteSheet: 'assets/mascots/hanabi/sheet.webp',
    thumbUrl: 'assets/mascots/hanabi/thumb.webp',
    hairStyle: 'soft_long',
    hairMain: '#4E332D',
    hairLight: '#825B51',
    hairDark: '#2B1B18',
    eyeStyle: 'byakugan',
    eyeMain: '#DDD6FE',
    eyeLight: '#FAF5FF',
    outfitStyle: 'hyuga_kimono',
    outfitMain: '#F97316',
    outfitAccent: '#FFF7ED',
    accessory: 'hyuga_ribbon',
    skinMain: '#FFF2EA',
    skinShade: '#F7D5C4',
    laserColor: '#FB923C',
    choreLabel: 'Sweeping the dojo!',
    quotes: ['Big sis, watch this!', 'Hehe gotcha!', 'Byakugan laser!', 'Ready to spar!'],
  },
  {
    id: 'sofia',
    name: 'Sofia',
    anime: 'Original Companion',
    seriesGroup: 'Originals',
    tagline: 'Cozy 3D Nendoroid Companion',
    renderStatus: 'nendoroid_ready',
    modelUrl: 'assets/models/sofia.vrm',
    spriteSheet: 'assets/mascots/sofia/sheet.webp',
    thumbUrl: 'assets/mascots/sofia/thumb.webp',
    fallbackPortrait: 'sofia_icon.png',
    hairStyle: 'soft_long',
    hairMain: '#5C3A2E',
    hairLight: '#926352',
    hairDark: '#382018',
    eyeStyle: 'sparkle',
    eyeMain: '#C25975',
    eyeLight: '#FBCFE8',
    outfitStyle: 'cardigan',
    outfitMain: '#E11D48',
    outfitAccent: '#FFE4E6',
    accessory: 'rose_clip',
    skinMain: '#FFF1E8',
    skinShade: '#F9D6C4',
    laserColor: '#FB7185',
    choreLabel: 'Brewing warm chai~',
    quotes: ['Hehe~', 'Chai break!', 'Right here with you!', 'Pew pew!'],
  },
];

// ─── Character Auto-Save Storage (IndexedDB for 3D GLB/VRM + localStorage) ─
const MascotAutoSave = {
  DB_NAME: 'sofia_mascot_db',
  STORE_NAME: 'custom_models',
  MODEL_KEY: 'active_model',
  PREFS_KEY: 'mascotPrefs_v1',

  _openDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(this.DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          db.createObjectStore(this.STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
    });
  },

  async saveCustomModel(file, charId = '') {
    if (!file) return false;
    try {
      const db = await this._openDb();
      const key = charId ? `model:${charId}` : this.MODEL_KEY;
      const record = {
        name: file.name || 'Custom 3D Model',
        type: file.type || 'model/gltf-binary',
        charId: charId || '',
        blob: file,
        savedAt: Date.now(),
      };
      return await new Promise((resolve) => {
        const tx = db.transaction(this.STORE_NAME, 'readwrite');
        tx.objectStore(this.STORE_NAME).put(record, key);
        tx.oncomplete = () => { db.close(); resolve(true); };
        tx.onerror = () => { db.close(); resolve(false); };
      });
    } catch (e) {
      return false;
    }
  },

  async loadCustomModel(charId = '') {
    try {
      const db = await this._openDb();
      const key = charId ? `model:${charId}` : this.MODEL_KEY;
      return await new Promise((resolve) => {
        const tx = db.transaction(this.STORE_NAME, 'readonly');
        const req = tx.objectStore(this.STORE_NAME).get(key);
        req.onsuccess = () => {
          if (req.result) { db.close(); resolve(req.result); return; }
          if (charId) {
            const fb = tx.objectStore(this.STORE_NAME).get(this.MODEL_KEY);
            fb.onsuccess = () => { db.close(); resolve(fb.result || null); };
            fb.onerror = () => { db.close(); resolve(null); };
          } else {
            db.close();
            resolve(null);
          }
        };
        req.onerror = () => { db.close(); resolve(null); };
      });
    } catch (e) {
      return null;
    }
  },

  async loadAllCustomModels() {
    try {
      const db = await this._openDb();
      return await new Promise((resolve) => {
        const out = {};
        const tx = db.transaction(this.STORE_NAME, 'readonly');
        const req = tx.objectStore(this.STORE_NAME).openCursor();
        req.onsuccess = (ev) => {
          const cur = ev.target && ev.target.result;
          if (!cur) { db.close(); resolve(out); return; }
          const k = String(cur.key || '');
          if (k.indexOf('model:') === 0 && cur.value && cur.value.blob) {
            out[k.slice(6)] = cur.value;
          } else if (k === this.MODEL_KEY && cur.value && cur.value.blob) {
            out.__global__ = cur.value;
          }
          cur.continue();
        };
        req.onerror = () => { db.close(); resolve(out); };
      });
    } catch (e) {
      return {};
    }
  },

  async clearCustomModel(charId = '') {
    try {
      const db = await this._openDb();
      const key = charId ? `model:${charId}` : this.MODEL_KEY;
      return await new Promise((resolve) => {
        const tx = db.transaction(this.STORE_NAME, 'readwrite');
        tx.objectStore(this.STORE_NAME).delete(key);
        tx.oncomplete = () => { db.close(); resolve(true); };
        tx.onerror = () => { db.close(); resolve(false); };
      });
    } catch (e) {
      return false;
    }
  },

  loadState() {
    try {
      const raw = localStorage.getItem(this.PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {}
    return {};
  },

  saveState(partial) {
    try {
      const cur = this.loadState();
      const next = { ...cur, ...partial, savedAt: Date.now() };
      localStorage.setItem(this.PREFS_KEY, JSON.stringify(next));
      return next.savedAt;
    } catch (e) {
      return 0;
    }
  },
};

// Compact offline/fallback response pools (primary replies come from Cloud LLM / Tiny AI / backend).
const LOCAL_RESPONSES = {
  girlfriend: {
    greeting: {
      hi: ['Heyy! Kahan gayab the aaj? Miss kar rahi thi tumhe 👀', 'Oyee! Aa gaye finally, kya scene chal raha hai?'],
      en: ['Heyy! Missed you today—what are you up to?', 'Hey you! Finally texted me, how is your day going?'],
    },
    howareyou: {
      hi: ['Main bilkul theek hoon! Tumhara kya haal hai? Chai pee li?', 'Badiya hoon yaar, bas tumse baat karke aur achha laga. Tum kaise ho?'],
      en: ['Doing great now that you texted! How about you?', 'All good on my side—how is your day going?'],
    },
    looks: {
      hi: ['Arre ekdum hero lag rahe ho aaj! Sach me aankhein nahi hat rahi 😍', 'Bohot handsome lag rahe ho yaar—kahin ja rahe ho kya itne ready hoke? 😉'],
      en: ['Honestly? Looking super sharp today 😍 going somewhere special?', 'You look really good! Save some charm for me okay? 😉'],
    },
    what_happened: {
      hi: ['Kuch khaas nahi yaar, bas tumhari yaad aa rahi thi toh socha baat kar loon 😊', 'Bas thoda bore ho rahi thi—tum sunao, kya chal raha hai?'],
      en: ['Nothing major, just missed talking to you a little 😊 what is going on with you?', 'Just bored without you around—tell me about your day!'],
    },
    love: {
      hi: ['Aww main bhi tumse bohot pyaar karti hoon jaan 💕', 'Itna pyaar? Dil pighla diya tumne mera ❤️'],
      en: ['Aww I love you too, so much 💕', 'You really know how to make me blush ❤️'],
    },
    sad: {
      hi: ['Aww idhar aao, kya hua? Tension mat lo, main yahin hoon tumhare saath 🫂', 'Sab theek ho jayega jaan, mujhe batao kya heavy lag raha hai ❤️'],
      en: ['Hey, come here—I am right here with you 🫂 tell me what happened.', 'Do not carry it alone okay? Talk to me.'],
    },
    angry: {
      hi: ['Achha sorry baba, itna gussa mat ho—chai pilati hoon maan jao 🥺', 'Oye shant ho jao, meri jaan gusse me bhi cute lagti hai par baat toh karo.'],
      en: ['Hey, breathe for a second—tell me why you are upset, I am listening.', 'Sorry if I messed up, let us talk it out okay?'],
    },
    sleepy: {
      hi: ['Uff neend aa rahi hai toh so jao na, phone side rakho. Good night jaan 🌙', 'Thak gaye hoge aaj—thoda aaram kar lo, kal fresh uth ke baat karenge 😴'],
      en: ['Go get some rest sleepyhead 🌙 we will talk fresh tomorrow.', 'You sound tired—put the phone down and sleep tight 😴'],
    },
    apology: {
      hi: ['Chalo maaf kiya is baar, par next time dhyan rakhna 💕', 'It is okay jaan, itni si baat pe naraz nahi hoon.'],
      en: ['You are forgiven this time 💕 come here.', 'It is okay babe, we are good.'],
    },
    thanks: {
      hi: ['Arre isme thanks kya yaar, tumhare liye toh hamesha hoon 💕', 'Anytime jaan! Bas khush raha karo.'],
      en: ['Always here for you 💕', 'No thanks needed babe!'],
    },
    farewell: {
      hi: ['Bye jaan! Pahunch ke ya free hoke msg karna, take care 💕', 'Chalo theek hai, dhyan rakhna—jaldi baat karte hain!'],
      en: ['Talk soon! Take care of yourself 💕', 'Bye babe, text me when you are free!'],
    },
    name: {
      hi: ['Bhool gaye kya? Sofia hoon—design student, chai lover aur tumhari favourite headache 😂', 'Main Sofia! Chai, late-night playlists aur tumhe tang karna pasand hai.'],
      en: ['Sofia—design student, chai addict, and your favorite distraction 😂', 'Still Sofia! Iced coffee, messy desk, and totally yours.'],
    },
    default: {
      hi: ['Achha aisa? Thoda aur detail me batao na 😄', 'Hmm sun rahi hoon—tumhara kya plan hai phir?'],
      en: ['Wait tell me more about that! 😄', 'Haha okay I am listening—what happened next?'],
    },
  },
  boyfriend: {
    greeting: {
      hi: ['Heyy! Kahan gayab thi aaj? Miss kar raha tha tumhe 👀', 'Oyee madam! Aa gayi finally, kya scene hai?'],
      en: ['Heyy! Missed you today—what are you up to?', 'Hey you! Finally texted me, how is your day going?'],
    },
    howareyou: {
      hi: ['Main bilkul theek hoon! Tumhara kya haal hai? Coffee hui kya?', 'Badiya hoon yaar, tumse baat karke aur achha laga. Tum kaisi ho?'],
      en: ['Doing great now that you texted! How about you?', 'All good on my side—how is your day going?'],
    },
    looks: {
      hi: ['Arre ekdum gorgeous lag rahi ho aaj! Nazrein nahi hat rahi 😍', 'Bohot pyaari lag rahi ho yaar—kahin ja rahi ho kya itni ready hoke? 😉'],
      en: ['Honestly? Looking gorgeous today 😍 going somewhere special?', 'You look amazing! Save some charm for me okay? 😉'],
    },
    what_happened: {
      hi: ['Kuch khaas nahi yaar, bas tumhari yaad aa rahi thi toh message kar diya 😊', 'Bas thoda bore ho raha tha—tum sunao, kya chal raha hai?'],
      en: ['Nothing major, just missed talking to you a little 😊 what is going on?', 'Just bored without you around—tell me about your day!'],
    },
    love: {
      hi: ['Aww main bhi tumse bohot pyaar karta hoon jaan 💕', 'Itna pyaar? Dil jeet liya tumne mera ❤️'],
      en: ['Aww I love you too, so much 💕', 'You really know how to make me smile ❤️'],
    },
    sad: {
      hi: ['Aww idhar aao, kya hua? Tension mat lo, main yahin hoon tumhare saath 🫂', 'Sab theek ho jayega jaan, mujhe batao kya heavy lag raha hai ❤️'],
      en: ['Hey, come here—I am right here with you 🫂 tell me what happened.', 'Do not carry it alone okay? Talk to me.'],
    },
    angry: {
      hi: ['Achha sorry madam, itna gussa mat ho—momos khilata hoon maan jao 🥺', 'Oye shant ho jao, gusse me bhi cute lagti ho par baat toh karo.'],
      en: ['Hey, breathe for a second—tell me why you are upset, I am listening.', 'Sorry if I messed up, let us talk it out okay?'],
    },
    sleepy: {
      hi: ['Uff neend aa rahi hai toh so jao na, phone side rakho. Good night jaan 🌙', 'Thak gayi hogi aaj—aaram kar lo, kal baat karenge 😴'],
      en: ['Go get some rest sleepyhead 🌙 we will talk fresh tomorrow.', 'You sound tired—put the phone down and sleep tight 😴'],
    },
    apology: {
      hi: ['Chalo maaf kiya is baar, par next time dhyan rakhna 💕', 'It is okay jaan, bilkul naraz nahi hoon.'],
      en: ['You are forgiven this time 💕 come here.', 'It is okay babe, we are good.'],
    },
    thanks: {
      hi: ['Arre isme thanks kya yaar, tumhare liye toh hamesha hoon 💕', 'Anytime jaan! Bas khush raha karo.'],
      en: ['Always here for you 💕', 'No thanks needed babe!'],
    },
    farewell: {
      hi: ['Bye jaan! Free hoke msg karna, take care 💕', 'Chalo theek hai, dhyan rakhna—jaldi baat karte hain!'],
      en: ['Talk soon! Take care of yourself 💕', 'Bye babe, text me when you are free!'],
    },
    name: {
      hi: ['Bhool gayi kya? Leo hoon—music producer, coffee addict aur tumhara favourite headache 😂', 'Main Leo! Studio beats, midnight drives aur tumhe tang karna pasand hai.'],
      en: ['Leo—music producer, coffee addict, and your favorite distraction 😂', 'Still Leo! Late-night beats and totally yours.'],
    },
    default: {
      hi: ['Achha aisa? Thoda aur detail me batao na 😄', 'Hmm sun raha hoon—tumhara kya plan hai phir?'],
      en: ['Wait tell me more about that! 😄', 'Haha okay I am listening—what happened next?'],
    },
  },
};