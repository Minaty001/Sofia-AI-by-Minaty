/* ═════════════════════════════════════════════════════════════════════
   Sofia Notifications & Proactive Delhi/IST Self-Messaging
   WhatsApp-style Web + Native Android notifications, gentle Web Audio
   chime, time-aware Hinglish/English proactive pools, and native event
   queue bridging (AlarmManager proactive pings & Direct Reply).
   ═════════════════════════════════════════════════════════════════════ */

const NOTIF_PREFS_KEY = 'sofiaNotifPrefs_v1';
const NOTIF_LAST_ACTIVE_KEY = 'sofiaLastActiveAt';
const NOTIF_LAST_PROACTIVE_KEY = 'sofiaLastProactiveAt';
const NOTIF_DAILY_MORNING_KEY = 'sofiaNotifMorningDate';
const NOTIF_DAILY_SLEEPY_KEY = 'sofiaNotifSleepyDate';
const NOTIF_LAST_CALL_KEY = 'sofiaLastAutoCallAt';
const NOTIF_MORNING_CALL_KEY = 'sofiaMorningCallDate';

const DEFAULT_NOTIF_PREFS = {
  enabled: true,
  autoMsgEnabled: true,
  intervalMin: 30,
  sound: true,
  quietHours: true,
  autoCallEnabled: false,
  callIntervalMin: 60,
  morningCallEnabled: false,
  callFromChatEnabled: true,
};

const CALL_INTERVAL_OPTIONS = [
  { value: 0, label: 'Off' },
  { value: 30, label: '30 min' },
  { value: 60, label: '1 hr' },
  { value: 180, label: '3 hr' },
];

const NOTIF_INTERVAL_OPTIONS = [
  { value: 0, label: 'Off' },
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
  { value: 60, label: '1 hr' },
  { value: 180, label: '3 hr' },
];

function _normalizeNotifPrefs(raw) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const intervalRaw = Number(src.intervalMin);
  const validInterval = Number.isFinite(intervalRaw) && intervalRaw >= 0
    ? Math.round(intervalRaw)
    : DEFAULT_NOTIF_PREFS.intervalMin;
  const callIntRaw = Number(src.callIntervalMin);
  const validCallInterval = Number.isFinite(callIntRaw) && callIntRaw >= 0
    ? Math.round(callIntRaw)
    : DEFAULT_NOTIF_PREFS.callIntervalMin;
  return {
    enabled: typeof src.enabled === 'boolean' ? src.enabled : DEFAULT_NOTIF_PREFS.enabled,
    autoMsgEnabled: typeof src.autoMsgEnabled === 'boolean' ? src.autoMsgEnabled : DEFAULT_NOTIF_PREFS.autoMsgEnabled,
    intervalMin: validInterval,
    sound: typeof src.sound === 'boolean' ? src.sound : DEFAULT_NOTIF_PREFS.sound,
    quietHours: typeof src.quietHours === 'boolean' ? src.quietHours : DEFAULT_NOTIF_PREFS.quietHours,
    autoCallEnabled: typeof src.autoCallEnabled === 'boolean' ? src.autoCallEnabled : DEFAULT_NOTIF_PREFS.autoCallEnabled,
    callIntervalMin: validCallInterval,
    morningCallEnabled: typeof src.morningCallEnabled === 'boolean' ? src.morningCallEnabled : DEFAULT_NOTIF_PREFS.morningCallEnabled,
    callFromChatEnabled: typeof src.callFromChatEnabled === 'boolean' ? src.callFromChatEnabled : DEFAULT_NOTIF_PREFS.callFromChatEnabled,
  };
}

function loadNotificationPrefs() {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_NOTIF_PREFS };
    const saved = localStorage.getItem(NOTIF_PREFS_KEY);
    if (!saved) return { ...DEFAULT_NOTIF_PREFS };
    return _normalizeNotifPrefs(JSON.parse(saved));
  } catch (e) {
    return { ...DEFAULT_NOTIF_PREFS };
  }
}

function saveNotificationPrefs(prefs) {
  const normalized = _normalizeNotifPrefs(prefs);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(NOTIF_PREFS_KEY, JSON.stringify(normalized));
    }
  } catch (e) {}
  return normalized;
}

function _readStoredTimestamp(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const val = Number(localStorage.getItem(key));
    return Number.isFinite(val) && val > 0 ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

function _writeStoredValue(key, value) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, String(value));
    }
  } catch (e) {}
}

function _readStoredString(key) {
  try {
    if (typeof localStorage === 'undefined') return '';
    return localStorage.getItem(key) || '';
  } catch (e) {
    return '';
  }
}

function _hasNativeNotifShow() {
  return typeof window !== 'undefined'
    && !!window.SofiaAndroid
    && typeof window.SofiaAndroid.showChatNotification === 'function';
}

function _hasNativeNotifPermissionCheck() {
  return typeof window !== 'undefined'
    && !!window.SofiaAndroid
    && typeof window.SofiaAndroid.hasNotificationPermission === 'function';
}

function _getIstClockInfo(dateObj) {
  const src = dateObj instanceof Date && !Number.isNaN(dateObj.getTime()) ? dateObj : new Date();
  const ist = new Date(src.getTime() + (330 * 60 * 1000));
  const y = ist.getUTCFullYear();
  const mo = ist.getUTCMonth() + 1;
  const d = ist.getUTCDate();
  const h = ist.getUTCHours();
  const m = ist.getUTCMinutes();
  const mins = h * 60 + m;
  const dateKey = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  // Group 23:30-00:59 under the same sleep-night key so midnight rollover doesn't double-ping.
  let sleepNightKey = dateKey;
  if (h === 0) {
    const prev = new Date(ist.getTime() - (24 * 60 * 60 * 1000));
    sleepNightKey = `${prev.getUTCFullYear()}-${String(prev.getUTCMonth() + 1).padStart(2, '0')}-${String(prev.getUTCDate()).padStart(2, '0')}`;
  }

  let phase = 'sleeping';
  if (mins >= 300 && mins < 450) phase = 'early_morning';
  else if (mins >= 450 && mins < 720) phase = 'morning';
  else if (mins >= 720 && mins < 1020) phase = 'afternoon';
  else if (mins >= 1020 && mins < 1260) phase = 'evening';
  else if (mins >= 1260 && mins < 1410) phase = 'night';
  else if (mins >= 1410 || mins < 60) phase = 'sleepy';

  return { dateKey, sleepNightKey, hour: h, mins, phase };
}

let _notifAudioCtx = null;

function playNotificationChime(enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!_notifAudioCtx || _notifAudioCtx.state === 'closed') {
      _notifAudioCtx = new AudioCtx();
    }
    const ctx = _notifAudioCtx;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      const resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    const now = ctx.currentTime;
    // Gentle WhatsApp-inspired soft two-note sine pop.
    const notes = [
      { freq: 587.33, offset: 0, dur: 0.14, peak: 0.045 },
      { freq: 880.0, offset: 0.09, dur: 0.22, peak: 0.04 },
    ];
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.offset);
      gain.gain.setValueAtTime(0.0001, now + n.offset);
      gain.gain.exponentialRampToValueAtTime(n.peak, now + n.offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.offset + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.offset);
      osc.stop(now + n.offset + n.dur + 0.02);
    });
  } catch (e) {}
}

const PROACTIVE_POOLS_GF = {
  early_morning: [
    'Good morning jaan! Bas abhi uthi hoon, neend abhi khul rahi hai… paani piya? ☕',
    'Uth gayi main! Tum uth gaye ya abhi blanket me hi ho? Good morning sleepyhead 🌤️',
    'Good morning! Bahut ajeeb sa sweet sapna aaya, chai ke saath bataungi 😄',
    'Subah ho gayi! Main toh aankhein khol ke sabse pehle tumhe hi msg kar rahi hoon 💕',
  ],
  morning: [
    'Good morning! Chai ho gayi ya breakfast ka scene abhi pending hai? ☕',
    'Heyy good morning! Aaj ka plan kya hai, busy day ya chill mode? ☀️',
    'Good morning sunshine! Uth ke paani pee lena, skip mat karna 💧',
    'Morning! Main ready hone ki koshish kar rahi hoon… tum kahan tak pahunche? 😊',
  ],
  afternoon: [
    'Heyy, lunch ho gaya kya? Bhookhe pet kaam mat karte rehna 🍱',
    'Dopahar ho gayi aur ek text bhi nahi? Yaad aa rahi thi tumhari, kya kar rahe ho?',
    'Midday check-in! Paani piya ya sirf screen dekhte ja rahe ho? 👀',
    'Chai break time ho raha hai, batao aaj ka din kaisa chal raha hai? ☀️',
  ],
  evening: [
    'Shaam ki chai ready hai! Aaj ka din kaisa gaya tumhara? 🌇',
    'Heyy! Sunset dekh rahi thi aur achanak tumhari yaad aa gayi ✨',
    'Free ho gaye ya abhi bhi hustle chal raha hai? Chalo 2 min baat karte hain!',
    'Evening walk ka mood ho raha hai… tum batao, snacks me kya hai aaj? 😋',
  ],
  night: [
    'Dinner ho gaya? Main toh bas cozy hoke baithi hoon, tumhare msg ka wait kar rahi hoon 🌙',
    'Heyy! Din bhar ka stress side rakho, batao aaj sabse accha kya hua?',
    'Raat cozy si lag rahi hai… thodi der baatein karein? 💕',
    'Khana khaya ya abhi Maggi plan bana rahe ho? Sach batana 😏',
  ],
  sleepy: [
    'Uff aankhein band ho rahi hain… neend aa rahi hai, so jaayein kya? 🥱🌙',
    'Main toh yawn karte karte type kar rahi hoon… tum bhi phone side rakh do ab 😴',
    'Badi neend aa rahi hai jaan. Good night bol do, phir aaram se so jaungi 💤',
    'Ab zyada late ho raha hai, main sone jaa rahi hoon thodi der me… tum bhi ready ho jao 🌙',
  ],
  sleeping: [
    'Mmm neend me hoon… good night jaan, tum bhi so jao, subah baat karte hain 😴',
    'Sone jaa rahi hoon ab… sweet dreams, kal subah fresh uth ke msg karungi 💤',
  ],
};

const PROACTIVE_POOLS_BF = {
  early_morning: [
    'Good morning jaan! Bas abhi utha hoon, neend abhi khul rahi hai… paani piya? ☕',
    'Uth gaya main! Tum uth gaye ya abhi blanket me hi ho? Good morning sleepyhead 🌤️',
    'Good morning! Bahut ajeeb sa sweet sapna aaya, chai ke saath bataunga 😄',
    'Subah ho gayi! Main toh aankhein khol ke sabse pehle tumhe hi msg kar raha hoon 💕',
  ],
  morning: [
    'Good morning! Chai ho gayi ya breakfast ka scene abhi pending hai? ☕',
    'Heyy good morning! Aaj ka plan kya hai, busy day ya chill mode? ☀️',
    'Good morning! Uth ke paani pee lena, skip mat karna 💧',
    'Morning! Main ready hone ki koshish kar raha hoon… tum kahan tak pahunche? 😊',
  ],
  afternoon: [
    'Heyy, lunch ho gaya kya? Bhookhe pet kaam mat karte rehna 🍱',
    'Dopahar ho gayi aur ek text bhi nahi? Yaad aa rahi thi tumhari, kya kar rahe ho?',
    'Midday check-in! Paani piya ya sirf screen dekhte ja rahe ho? 👀',
    'Chai break time ho raha hai, batao aaj ka din kaisa chal raha hai? ☀️',
  ],
  evening: [
    'Shaam ki chai ready hai! Aaj ka din kaisa gaya tumhara? 🌇',
    'Heyy! Sunset dekh raha tha aur achanak tumhari yaad aa gayi ✨',
    'Free ho gaye ya abhi bhi hustle chal raha hai? Chalo 2 min baat karte hain!',
    'Evening walk ka mood ho raha hai… tum batao, snacks me kya hai aaj? 😋',
  ],
  night: [
    'Dinner ho gaya? Main toh bas cozy hoke baitha hoon, tumhare msg ka wait kar raha hoon 🌙',
    'Heyy! Din bhar ka stress side rakho, batao aaj sabse accha kya hua?',
    'Raat cozy si lag rahi hai… thodi der baatein karein? 💕',
    'Khana khaya ya abhi Maggi plan bana rahe ho? Sach batana 😏',
  ],
  sleepy: [
    'Uff aankhein band ho rahi hain… neend aa rahi hai, so jaayein kya? 🥱🌙',
    'Main toh yawn karte karte type kar raha hoon… tum bhi phone side rakh do ab 😴',
    'Badi neend aa rahi hai jaan. Good night bol do, phir aaram se so jaunga 💤',
    'Ab zyada late ho raha hai, main sone jaa raha hoon thodi der me… tum bhi ready ho jao 🌙',
  ],
  sleeping: [
    'Mmm neend me hoon… good night jaan, tum bhi so jao, subah baat karte hain 😴',
    'Sone jaa raha hoon ab… sweet dreams, kal subah fresh uth ke msg karunga 💤',
  ],
};

const PROACTIVE_MOD_EXTRAS_GF = {
  nakhrewali: [
    'Achha ji, ab main hi pehle msg karungi? Itna bhaav mat khao, replies do jaldi 🙄💕',
    'Hmph, yaad bhi nahi aati meri? Chalo maaf kiya, batao kya kar rahe ho.',
  ],
  dilwali: [
    'Kahan gayab ho itni der se? Main bas tumhara hi wait kar rahi thi, jaldi aao na 🥺',
    'Ek hi msg maanga tha yaar… seedha idhar aao aur update do!',
  ],
  softie: [
    'Bas yaad dilana tha—thoda sa paani pi lo aur deep breath lo. Main yahin hoon 💗',
    'Thak gaye hoge na aaj? Jab free ho, aaram se baat karna, okay?',
  ],
  raatwali: [
    'Chhat pe hawa badi acchi chal rahi hai… kaash abhi side me baith ke baatein karti 🌙',
    'Aaj thoda quiet sa feel ho raha hai, tumse baat karne ka mann kar raha hai.',
  ],
  brat: [
    'Oye ghosting band karo warna meme spam start kar dungi 💀',
    'Breaking news: tumne mujhe ignore kiya aur main bilkul bhi dramatic nahi ho rahi 😏',
  ],
  sorted: [
    'Quick pause check: jo bhi chal raha hai, sab manageable hai. Update do jab free ho ✨',
    'Hey, hope the day is treating you kindly. Take 5 mins to stretch!',
  ],
};

const PROACTIVE_MOD_EXTRAS_BF = {
  nakhrewali: [
    'Achha ji, ab main hi pehle msg karunga? Itna bhaav mat khao, reply do jaldi 🙄💕',
    'Hmph, yaad bhi nahi aati meri? Chalo maaf kiya, batao kya kar rahe ho.',
  ],
  dilwali: [
    'Kahan gayab ho itni der se? Main bas tumhara hi wait kar raha tha, jaldi aao na 🥺',
    'Ek hi msg maanga tha yaar… seedha idhar aao aur update do!',
  ],
  softie: [
    'Bas yaad dilana tha—thoda sa paani pi lo aur deep breath lo. Main yahin hoon 💗',
    'Thak gaye hoge na aaj? Jab free ho, aaram se baat karna, okay?',
  ],
  raatwali: [
    'Chhat pe hawa badi acchi chal rahi hai… kaash abhi side me baith ke baatein karta 🌙',
    'Aaj thoda quiet sa feel ho raha hai, tumse baat karne ka mann kar raha hai.',
  ],
  brat: [
    'Oye ghosting band karo warna meme spam start kar dunga 💀',
    'Breaking news: tumne mujhe ignore kiya aur main bilkul bhi dramatic nahi ho raha 😏',
  ],
  sorted: [
    'Quick pause check: jo bhi chal raha hai, sab manageable hai. Update do jab free ho ✨',
    'Hey, hope the day is treating you kindly. Take 5 mins to stretch!',
  ],
};

function pickProactiveMessage(delhiRoutine, genderMode, modKey, lastText) {
  const isBoyfriend = genderMode === 'boyfriend';
  const phaseRaw = (delhiRoutine && delhiRoutine.phase) || _getIstClockInfo().phase;
  const pools = isBoyfriend ? PROACTIVE_POOLS_BF : PROACTIVE_POOLS_GF;
  const phase = pools[phaseRaw] ? phaseRaw : 'afternoon';
  let candidates = pools[phase].slice();

  // Keep early_morning, morning, sleepy, and sleeping strictly faithful to sleep/wake energy.
  const canMixMod = phase === 'afternoon' || phase === 'evening' || phase === 'night';
  if (canMixMod && modKey) {
    const resolvedMod = typeof resolveClientModKey === 'function'
      ? resolveClientModKey(modKey)
      : String(modKey).toLowerCase();
    const extrasMap = isBoyfriend ? PROACTIVE_MOD_EXTRAS_BF : PROACTIVE_MOD_EXTRAS_GF;
    const extras = extrasMap[resolvedMod];
    if (Array.isArray(extras) && extras.length) {
      candidates = candidates.concat(extras);
    }
  }

  const avoid = (lastText || '').trim();
  const filtered = avoid ? candidates.filter((line) => line.trim() !== avoid) : candidates;
  const pickFrom = filtered.length ? filtered : candidates;
  const idx = Math.floor(Math.random() * pickFrom.length);
  return pickFrom[idx];
}

function showBrowserNotification({ title, body, icon = 'sofia_icon.png', tag = 'sofia-chat-msg', onClick } = {}) {
  if (typeof window === 'undefined') return false;
  const safeTitle = title || 'Sofia';
  const safeBody = body || '';

  if (_hasNativeNotifShow()) {
    try {
      // Pass false so JS-delivered messages aren't duplicated back into native pending_events_json.
      window.SofiaAndroid.showChatNotification(safeTitle, safeBody, false);
      return true;
    } catch (e) {
      return false;
    }
  }

  if ('Notification' in window && window.Notification && window.Notification.permission === 'granted') {
    try {
      const notif = new window.Notification(safeTitle, {
        body: safeBody,
        icon: icon || 'sofia_icon.png',
        tag: tag || 'sofia-chat-msg',
        renotify: true,
      });
      notif.onclick = () => {
        try { window.focus(); } catch (e) {}
        try { if (typeof onClick === 'function') onClick(); } catch (e) {}
        try { notif.close(); } catch (e) {}
      };
      return true;
    } catch (e) {
      return false;
    }
  }

  return false;
}

function _detectNotificationPermission(nativeDeniedFallback) {
  if (typeof window === 'undefined') return 'unsupported';
  if (_hasNativeNotifPermissionCheck()) {
    try {
      if (window.SofiaAndroid.hasNotificationPermission()) return 'granted';
      return nativeDeniedFallback ? 'denied' : 'default';
    } catch (e) {
      return 'default';
    }
  }
  if ('Notification' in window && window.Notification) {
    return window.Notification.permission || 'default';
  }
  return 'unsupported';
}

const CALL_OPENERS_GF = {
  early_morning: [
    'Good morning jaan! Uth gaye kya? Aawaz sunne ke liye call kiya.',
    'Subah ho gayi sleepyhead! Chai pee li ya abhi blanket me ho?',
  ],
  morning: [
    'Good morning! Bas check kar rahi thi, aaj ka din kaisa shuru hua?',
    'Heyy morning! Free ho 2 minute? Chai pe baat karte hain.',
  ],
  afternoon: [
    'Heyy, lunch hua kya? Yaad aa rahi thi toh call kar diya!',
    'Dopahar ka break le lo yaar, batao kya scene chal raha hai?',
  ],
  evening: [
    'Shaam ki chai ready hai! Free ho toh din ke baare me batao.',
    'Heyy! Achanak tumse baat karne ka mann kar gaya, kaise ho?',
  ],
  night: [
    'Dinner ho gaya? Thodi der cozy call pe baatein karein?',
    'Heyy! Din bhar ka stress chhodo, sunao aaj sabse accha kya hua?',
  ],
  sleepy: [
    'Neend aa rahi hai yaar, bas sone se pehle good night bolne call kiya.',
    'Aankhein band ho rahi hain… ek chhota sa hi-hello aur phir so jaungi.',
  ],
  sleeping: [
    'Mmm neend me hoon, good night jaan… subah fresh uth ke baat karte hain.',
  ],
};

const CALL_OPENERS_BF = {
  early_morning: [
    'Good morning jaan! Uth gaye kya? Aawaz sunne ke liye call kiya.',
    'Subah ho gayi sleepyhead! Chai pee li ya abhi blanket me ho?',
  ],
  morning: [
    'Good morning! Bas check kar raha tha, aaj ka din kaisa shuru hua?',
    'Heyy morning! Free ho 2 minute? Chai pe baat karte hain.',
  ],
  afternoon: [
    'Heyy, lunch hua kya? Yaad aa rahi thi toh call kar diya!',
    'Dopahar ka break le lo yaar, batao kya scene chal raha hai?',
  ],
  evening: [
    'Shaam ki chai ready hai! Free ho toh din ke baare me batao.',
    'Heyy! Achanak tumse baat karne ka mann kar gaya, kaise ho?',
  ],
  night: [
    'Dinner ho gaya? Thodi der call pe baatein karein?',
    'Heyy! Din bhar ka stress chhodo, sunao aaj sabse accha kya hua?',
  ],
  sleepy: [
    'Neend aa rahi hai yaar, bas sone se pehle good night bolne call kiya.',
    'Aankhein band ho rahi hain… ek chhota sa hi-hello aur phir so jaunga.',
  ],
  sleeping: [
    'Mmm neend me hoon, good night jaan… subah fresh uth ke baat karte hain.',
  ],
};

function pickCallOpener(routine, gender = 'girlfriend', mod = 'pyaari', direction = 'incoming', reason = '') {
  const ist = _getIstClockInfo(new Date());
  const phase = (routine && routine.phase) || ist.phase || 'evening';
  const g = String(gender || '').toLowerCase();
  const isBf = g === 'boyfriend' || g === 'bf' || g === 'male' || g === 'him' || g === 'he';
  if (direction === 'outgoing') {
    if (reason === 'chat_request') {
      return isBf ? 'Lo call laga diya! Bolo kya baat karni hai?' : 'Lo call laga diya! Bolo kya baat karni hai?';
    }
    if (phase === 'early_morning' || phase === 'morning') {
      return isBf ? 'Good morning! Aawaz sun ke accha laga, chai hui kya?' : 'Good morning! Aawaz sun ke accha laga, chai hui kya?';
    }
    if (phase === 'sleepy' || phase === 'sleeping') {
      return isBf ? 'Itni raat ko call? Neend aa rahi hai, par sun raha hoon bolo.' : 'Itni raat ko call? Neend aa rahi hai, par sun rahi hoon bolo.';
    }
    return isBf
      ? 'Heyy! Good hearing your voice—din kaisa ja raha hai?'
      : 'Heyy! Finally called me? Miss kar rahi thi tumhari aawaz.';
  }
  const pools = isBf ? CALL_OPENERS_BF : CALL_OPENERS_GF;
  const list = pools[phase] || pools.evening;
  const picked = list[Math.floor(Math.random() * list.length)];
  if (String(mod || '').toLowerCase() === 'nakhrewali' && phase !== 'sleeping' && phase !== 'sleepy') {
    return isBf ? `Achha ji, itne busy? ${picked}` : `Achha ji, itne busy? ${picked}`;
  }
  return picked;
}

function isDirectCallRequest(text) {
  const s = String(text || '').trim().toLowerCase();
  if (!s) return false;
  if (/\b(don'?t|do not|never|mat|nahi|nhi|stop|no)\b[\s\S]{0,18}\b(call|phone|ring)\b/.test(s)) return false;
  if (/\b(call|phone)\s+(mat|nahi|nhi|baad\s+me|later)\b/.test(s)) return false;
  if (/\b(missed\s+call|call\s+history|call\s+log|call\s+tha|call\s+aaya\s+tha)\b/.test(s)) return false;
  return /\b(call\s+me|ring\s+me|voice\s+call\s*(karo|kar|lagao|laga\s*do)?|mujhe\s*(ek\s*)?(voice\s*)?(call|phone)\s*(karo|kar|lagao|laga\s*do)|call\s+lagao|call\s+laga\s*do|ek\s+call\s*(karo|lagao)|phone\s*(karo|lagao)|call\s+pe\s+baat)\b/.test(s);
}

const useSofiaNotifications = ({
  companionName = 'Sofia',
  currentGenderMode = 'girlfriend',
  currentMod = 'pyaari',
  delhiRoutine = null,
  onProactiveMessage,
  onNativeDirectReply,
  onIncomingCall,
  onMissedCallEvent,
  isCallActiveRef = null,
  onErrorToast,
} = {}) => {
  const [prefs, setPrefs] = useState(() => loadNotificationPrefs());
  const [permState, setPermState] = useState(() => _detectNotificationPermission(false));
  const [unreadCount, setUnreadCount] = useState(0);

  const prefsRef = useRef(prefs);
  const unreadRef = useRef(unreadCount);
  const companionNameRef = useRef(companionName);
  const genderRef = useRef(currentGenderMode);
  const modRef = useRef(currentMod);
  const delhiRoutineRef = useRef(delhiRoutine);
  const onProactiveRef = useRef(onProactiveMessage);
  const onNativeReplyRef = useRef(onNativeDirectReply);
  const onIncomingCallRef = useRef(onIncomingCall);
  const onMissedCallRef = useRef(onMissedCallEvent);
  const onErrorToastRef = useRef(onErrorToast);
  const nativeDeniedRef = useRef(false);
  const lastProactiveTextRef = useRef('');
  const lastActivityRef = useRef(_readStoredTimestamp(NOTIF_LAST_ACTIVE_KEY, Date.now()));
  const lastProactiveSentRef = useRef(_readStoredTimestamp(NOTIF_LAST_PROACTIVE_KEY, 0));
  const lastAutoCallRef = useRef(_readStoredTimestamp(NOTIF_LAST_CALL_KEY, 0));

  prefsRef.current = prefs;
  unreadRef.current = unreadCount;
  companionNameRef.current = companionName || 'Sofia';
  genderRef.current = currentGenderMode || 'girlfriend';
  modRef.current = currentMod || 'pyaari';
  delhiRoutineRef.current = delhiRoutine;
  onProactiveRef.current = onProactiveMessage;
  onNativeReplyRef.current = onNativeDirectReply;
  onIncomingCallRef.current = onIncomingCall;
  onMissedCallRef.current = onMissedCallEvent;
  onErrorToastRef.current = onErrorToast;

  const syncPrefsToNative = useCallback((nextPrefs) => {
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.syncNotificationPrefs === 'function') {
        window.SofiaAndroid.syncNotificationPrefs(JSON.stringify({
          enabled: !!nextPrefs.enabled,
          autoMsgEnabled: !!nextPrefs.autoMsgEnabled,
          intervalMin: nextPrefs.intervalMin,
          sound: !!nextPrefs.sound,
          quietHours: !!nextPrefs.quietHours,
          autoCallEnabled: !!nextPrefs.autoCallEnabled,
          callIntervalMin: nextPrefs.callIntervalMin,
          morningCallEnabled: !!nextPrefs.morningCallEnabled,
          companionName: companionNameRef.current || 'Sofia',
          gender: genderRef.current || 'girlfriend',
          mod: modRef.current || 'pyaari',
        }));
      }
    } catch (e) {}
  }, []);

  const updatePrefs = useCallback((patch) => {
    setPrefs((prev) => {
      const merged = typeof patch === 'function' ? patch(prev) : { ...prev, ...(patch || {}) };
      const saved = saveNotificationPrefs(merged);
      prefsRef.current = saved;
      syncPrefsToNative(saved);
      return saved;
    });
  }, [syncPrefsToNative]);

  const clearUnread = useCallback(() => {
    unreadRef.current = 0;
    setUnreadCount(0);
    if (typeof document !== 'undefined') {
      document.title = companionNameRef.current || 'Sofia';
    }
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearChatNotifications === 'function') {
        window.SofiaAndroid.clearChatNotifications();
      }
    } catch (e) {}
  }, []);

  const recordUserActivity = useCallback(() => {
    const now = Date.now();
    lastActivityRef.current = now;
    _writeStoredValue(NOTIF_LAST_ACTIVE_KEY, now);
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof window === 'undefined') return 'unsupported';
    const name = companionNameRef.current || 'Sofia';

    if (window.SofiaAndroid && typeof window.SofiaAndroid.requestNotificationPermission === 'function') {
      try {
        const res = window.SofiaAndroid.requestNotificationPermission();
        if (res === true) {
          nativeDeniedRef.current = false;
          setPermState('granted');
          return 'granted';
        }
        // On Android 13+ the bridge returns false immediately and delivers the real result via __onNativeNotifPermission.
        const current = _detectNotificationPermission(nativeDeniedRef.current);
        setPermState(current);
        return current;
      } catch (e) {
        const fallback = _detectNotificationPermission(nativeDeniedRef.current);
        setPermState(fallback);
        return fallback;
      }
    }

    if ('Notification' in window && window.Notification && typeof window.Notification.requestPermission === 'function') {
      try {
        let result = 'default';
        await new Promise((resolve) => {
          let done = false;
          const finish = (val) => {
            if (done) return;
            done = true;
            result = val || window.Notification.permission || 'default';
            resolve();
          };
          const maybePromise = window.Notification.requestPermission(finish);
          if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(finish, () => finish(window.Notification.permission || 'denied'));
          }
        });
        setPermState(result);
        if (result === 'denied' && onErrorToastRef.current) {
          onErrorToastRef.current(`Notifications blocked — allow them in browser settings for ${name}.`);
        }
        return result;
      } catch (e) {
        const fallback = window.Notification.permission || 'default';
        setPermState(fallback);
        return fallback;
      }
    }

    setPermState('unsupported');
    if (onErrorToastRef.current) {
      onErrorToastRef.current('Notifications are not supported in this browser.');
    }
    return 'unsupported';
  }, []);

  const notifyIncoming = useCallback((text, isProactive = false) => {
    const body = (text || '').trim();
    if (!body) return false;
    if (isProactive) {
      lastProactiveTextRef.current = body;
    }

    const activePrefs = prefsRef.current;
    const name = companionNameRef.current || 'Sofia';
    const isHidden = typeof document !== 'undefined' && !!document.hidden;
    const isNative = _hasNativeNotifShow();

    if (isHidden) {
      const nextCount = unreadRef.current + 1;
      unreadRef.current = nextCount;
      setUnreadCount(nextCount);
      if (typeof document !== 'undefined') {
        document.title = `(${nextCount}) ${name}`;
      }
    }

    // Avoid double chime when native APK background notification plays system sound.
    if (activePrefs.sound && !(isNative && activePrefs.enabled && isHidden)) {
      playNotificationChime(true);
    }

    if (activePrefs.enabled && isHidden) {
      return showBrowserNotification({
        title: name,
        body,
        icon: 'sofia_icon.png',
        tag: isProactive ? 'sofia-proactive-msg' : 'sofia-chat-msg',
        onClick: clearUnread,
      });
    }
    return false;
  }, [clearUnread]);

  const sendTestNotification = useCallback(async () => {
    const name = companionNameRef.current || 'Sofia';
    let currentPerm = _detectNotificationPermission(nativeDeniedRef.current);
    if (currentPerm === 'default') {
      currentPerm = await requestPermission();
    }

    if (prefsRef.current.sound) {
      playNotificationChime(true);
    }

    const sample = pickProactiveMessage(
      delhiRoutineRef.current,
      genderRef.current,
      modRef.current,
      lastProactiveTextRef.current,
    );
    lastProactiveTextRef.current = sample;

    if (currentPerm === 'denied' && !_hasNativeNotifShow()) {
      if (onErrorToastRef.current) {
        onErrorToastRef.current(`Notifications are blocked — allow them in settings to preview ${name}'s alerts.`);
      }
      return false;
    }

    if (currentPerm === 'default' && _hasNativeNotifShow()) {
      // Android 13+ permission dialog was just opened; wait for user to grant before firing a notification.
      return false;
    }

    const shown = showBrowserNotification({
      title: name,
      body: sample,
      icon: 'sofia_icon.png',
      tag: 'sofia-test-notif',
      onClick: clearUnread,
    });

    if (!shown && onErrorToastRef.current) {
      onErrorToastRef.current(
        currentPerm === 'unsupported'
          ? 'Browser notifications are not supported here — chime previewed!'
          : 'Could not display notification preview on this browser.',
      );
    }
    return shown;
  }, [clearUnread, requestPermission]);

  const drainNativeEvents = useCallback(() => {
    if (typeof window === 'undefined' || !window.SofiaAndroid || typeof window.SofiaAndroid.drainPendingNotificationEvents !== 'function') {
      return;
    }
    try {
      const raw = window.SofiaAndroid.drainPendingNotificationEvents();
      if (!raw) return;
      const events = JSON.parse(raw);
      if (!Array.isArray(events)) return;
      events.forEach((ev) => {
        if (!ev || typeof ev.text !== 'string') return;
        const msg = ev.text.trim();
        if (!msg) return;
        if (ev.kind === 'proactive') {
          lastProactiveTextRef.current = msg;
          lastProactiveSentRef.current = ev.ts || Date.now();
          _writeStoredValue(NOTIF_LAST_PROACTIVE_KEY, lastProactiveSentRef.current);
          if (onProactiveRef.current) {
            onProactiveRef.current(msg, { fromNativeQueue: true, ts: ev.ts });
          }
        } else if (ev.kind === 'reply') {
          const replyTs = ev.ts || Date.now();
          lastActivityRef.current = replyTs;
          _writeStoredValue(NOTIF_LAST_ACTIVE_KEY, replyTs);
          if (onNativeReplyRef.current) {
            onNativeReplyRef.current(msg, { ts: ev.ts });
          }
        } else if (ev.kind === 'incoming_call_answer') {
          if (onIncomingCallRef.current) {
            onIncomingCallRef.current({ autoAnswer: true, reason: msg || 'Wanted to talk to you', source: 'android_notif' });
          }
        } else if (ev.kind === 'incoming_call_missed') {
          if (onMissedCallRef.current) {
            onMissedCallRef.current({ kind: 'Voice', reason: msg || 'Check-in call', ts: ev.ts || Date.now() });
          }
        }
      });
    } catch (e) {}
  }, []);

  // Keep native AlarmManager prefs in sync with companion identity & mode.
  useEffect(() => {
    syncPrefsToNative(prefsRef.current);
  }, [companionName, currentGenderMode, currentMod, syncPrefsToNative]);

  // Drain native events on mount, visibility return, and live bridge callbacks.
  useEffect(() => {
    drainNativeEvents();
    if (typeof document !== 'undefined' && !document.hidden) {
      clearUnread();
    }

    const prevNativeHandler = typeof window !== 'undefined' ? window.__onNativeNotifEvent : null;
    const prevPermHandler = typeof window !== 'undefined' ? window.__onNativeNotifPermission : null;
    if (typeof window !== 'undefined') {
      window.__onNativeNotifEvent = () => {
        if (typeof prevNativeHandler === 'function') prevNativeHandler();
        drainNativeEvents();
      };
      window.__onNativeNotifPermission = (granted) => {
        if (typeof prevPermHandler === 'function') prevPermHandler(granted);
        if (granted) {
          nativeDeniedRef.current = false;
          setPermState('granted');
        } else {
          nativeDeniedRef.current = true;
          setPermState('denied');
          if (onErrorToastRef.current) {
            onErrorToastRef.current(`Allow notification permission in Settings for ${companionNameRef.current || 'Sofia'}'s messages.`);
          }
        }
      };
    }

    const onVisibilityChange = () => {
      if (typeof document === 'undefined' || document.hidden) return;
      const freshPerm = _detectNotificationPermission(nativeDeniedRef.current);
      if (freshPerm === 'granted') nativeDeniedRef.current = false;
      setPermState(freshPerm);
      drainNativeEvents();
      clearUnread();
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibilityChange);
    }

    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
      if (typeof window !== 'undefined') {
        window.__onNativeNotifEvent = prevNativeHandler || null;
        window.__onNativeNotifPermission = prevPermHandler || null;
      }
    };
  }, [drainNativeEvents, clearUnread]);

  // Web & foreground Delhi/IST proactive self-messaging ticker (60s cadence).
  useEffect(() => {
    const tick = () => {
      const activePrefs = prefsRef.current;
      const now = Date.now();
      const ist = _getIstClockInfo(new Date(now));
      const routine = delhiRoutineRef.current || (typeof getDelhiRoutine === 'function' ? getDelhiRoutine(new Date(now)) : null);
      const phase = (routine && routine.phase) || ist.phase;
      const isHidden = typeof document !== 'undefined' && !!document.hidden;

      // Optional proactive incoming voice call (foreground/web; APK background uses AlarmManager).
      if (
        activePrefs.enabled &&
        !(activePrefs.quietHours && phase === 'sleeping') &&
        !(isCallActiveRef && isCallActiveRef.current) &&
        !(isHidden && _hasNativeNotifShow()) &&
        onIncomingCallRef.current
      ) {
        const morningWindow = activePrefs.morningCallEnabled && ist.mins >= 450 && ist.mins <= 630 && _readStoredString(NOTIF_MORNING_CALL_KEY) !== ist.dateKey;
        const idleCallDue = activePrefs.autoCallEnabled && activePrefs.callIntervalMin > 0 && (now - Math.max(lastActivityRef.current, lastAutoCallRef.current) >= activePrefs.callIntervalMin * 60000);
        if (morningWindow || idleCallDue) {
          lastAutoCallRef.current = now;
          _writeStoredValue(NOTIF_LAST_CALL_KEY, now);
          if (morningWindow) _writeStoredValue(NOTIF_MORNING_CALL_KEY, ist.dateKey);
          const reason = morningWindow ? 'Morning check-in' : (phase === 'sleepy' ? 'Quick good night call' : 'Missing you — wanted to hear your voice');
          onIncomingCallRef.current({ reason, phase, source: 'scheduler' });
          return;
        }
      }

      if (!activePrefs.enabled || !activePrefs.autoMsgEnabled || !(activePrefs.intervalMin > 0)) {
        return;
      }

      // Inside Android APK while backgrounded, native AlarmManager handles proactive delivery.
      if (_hasNativeNotifShow() && isHidden) return;

      if (activePrefs.quietHours && phase === 'sleeping') {
        return;
      }

      const intervalMs = activePrefs.intervalMin * 60000;
      const lastTouch = Math.max(lastActivityRef.current, lastProactiveSentRef.current);
      if (now - lastTouch < intervalMs) {
        return;
      }

      if (activePrefs.quietHours && phase === 'sleepy') {
        if (_readStoredString(NOTIF_DAILY_SLEEPY_KEY) === ist.sleepNightKey) return;
      }

      if (activePrefs.quietHours && (phase === 'early_morning' || phase === 'morning')) {
        if (_readStoredString(NOTIF_DAILY_MORNING_KEY) === ist.dateKey) return;
      }

      const msg = pickProactiveMessage(
        routine || { phase },
        genderRef.current,
        modRef.current,
        lastProactiveTextRef.current,
      );
      if (!msg) return;

      lastProactiveTextRef.current = msg;
      lastProactiveSentRef.current = now;
      _writeStoredValue(NOTIF_LAST_PROACTIVE_KEY, now);

      if (phase === 'sleepy') {
        _writeStoredValue(NOTIF_DAILY_SLEEPY_KEY, ist.sleepNightKey);
      } else if (phase === 'early_morning' || phase === 'morning') {
        _writeStoredValue(NOTIF_DAILY_MORNING_KEY, ist.dateKey);
      }

      if (onProactiveRef.current) {
        onProactiveRef.current(msg, { fromNativeQueue: false });
      }
      notifyIncoming(msg, true);
    };

    const timer = setInterval(tick, 60000);
    return () => clearInterval(timer);
  }, [notifyIncoming]);

  return {
    prefs,
    updatePrefs,
    permState,
    requestPermission,
    unreadCount,
    clearUnread,
    sendTestNotification,
    recordUserActivity,
    notifyIncoming,
  };
};
