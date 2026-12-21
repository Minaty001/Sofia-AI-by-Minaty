/* ═════════════════════════════════════════════════════════════════════
   Sofia v3.1.2 — Modular App Shell & State Coordinator
   Composes ui/constants.jsx, ui/girlfriendClient.jsx, ui/components.jsx,
   and ui/modals.jsx into a unified offline/APK/Termux chat experience.
   ═════════════════════════════════════════════════════════════════════ */

const RETRYABLE_HTTP_STATUSES = [429, 500, 502, 503, 504];

function parseRetryAfterMs(headers, defaultMs) {
  try {
    const raw = headers && typeof headers.get === 'function' ? headers.get('retry-after') : null;
    if (raw !== null && raw !== undefined && String(raw).trim() !== '') {
      const sec = Number(String(raw).trim());
      if (isFinite(sec) && sec > 0) return Math.max(200, Math.min(4000, Math.round(sec * 1000)));
    }
  } catch (e) {}
  return Math.max(200, Math.min(4000, defaultMs));
}

function classifyApiError(err, providerName) {
  const name = providerName || 'AI provider';
  const status = err && typeof err.status === 'number' ? err.status : 0;
  const msg = String((err && err.message) || err || '').trim();
  if (/CORS|blocks direct browser/i.test(msg)) {
    return { kind: 'cors', message: msg };
  }
  if (status === 401 || status === 403 || /\bHTTP (401|403)\b|invalid.*key|unauthorized/i.test(msg)) {
    return { kind: 'auth', message: `${name} API key invalid or unauthorized.` };
  }
  if (status === 429 || /\bHTTP 429\b|rate.?limit/i.test(msg)) {
    return { kind: 'rate_limit', message: `${name} rate limit reached — retrying/switching.` };
  }
  if ((err && (err.name === 'AbortError' || err.isTimeout)) || status === 504 || /timed? out|timeout/i.test(msg)) {
    return { kind: 'timeout', message: `${name} request timed out.` };
  }
  if (status >= 500 || /\bHTTP 5\d\d\b/.test(msg)) {
    return { kind: 'server', message: `${name} server error (HTTP ${status || '5xx'}).` };
  }
  if (/empty reply/i.test(msg)) {
    return { kind: 'empty', message: `${name} returned an empty reply.` };
  }
  if (err instanceof TypeError || /failed to fetch|networkerror|offline/i.test(msg)) {
    return { kind: 'network', message: `Network error contacting ${name}.` };
  }
  return { kind: 'unknown', message: msg || `${name} request failed.` };
}

async function fetchWithTimeout(url, init, timeoutMs) {
  const ms = Number(timeoutMs) || 30000;
  if (typeof AbortController === 'undefined') {
    return fetch(url, init);
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, Object.assign({}, init || {}, { signal: ctrl.signal }));
  } finally {
    clearTimeout(timer);
  }
}

const App = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [mode, setMode] = useState(() => localStorage.getItem('mode') || detectDefaultEngineMode());
  const [currentMod, setCurrentMod] = useState(() => localStorage.getItem('currentMod') || 'friendly');
  const [currentGenderMode, setCurrentGenderMode] = useState(() => localStorage.getItem('genderMode') || 'girlfriend');
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('localChatHistory');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return [];
  });
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lastActiveModeLabel, setLastActiveModeLabel] = useState('Ready');
  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Floating 3D Nendoroid & GLB Mascot state (with Auto-Save restore)
  const initialMascotPrefs = useMemo(() => MascotAutoSave.loadState(), []);
  const [mascotEnabled, setMascotEnabled] = useState(() => (
    typeof initialMascotPrefs.enabled === 'boolean'
      ? initialMascotPrefs.enabled
      : localStorage.getItem('mascotEnabled') !== 'false'
  ));
  const [mascotCharacterId, setMascotCharacterId] = useState(() => {
    const saved = initialMascotPrefs.characterId || localStorage.getItem('mascotCharacterId') || 'sofia';
    return ANIME_MASCOT_CHARACTERS.some((c) => c.id === saved) ? saved : 'sofia';
  });
  const [videoCallOutfitId, setVideoCallOutfitId] = useState(() => localStorage.getItem('videoCallOutfitId') || 'casual');
  const onChangeVideoCallOutfit = useCallback((nextOutfit) => {
    const val = nextOutfit || 'casual';
    setVideoCallOutfitId(val);
    try { localStorage.setItem('videoCallOutfitId', val); } catch (e) {}
  }, []);
  const [mascotSize, setMascotSize] = useState(() => {
    const saved = Number(initialMascotPrefs.size || localStorage.getItem('mascotSize'));
    return [72, 96, 120].includes(saved) ? saved : 96;
  });
  const [mascotBoredomMs, setMascotBoredomMs] = useState(() => (
    Number(initialMascotPrefs.boredomMs || localStorage.getItem('mascotBoredomMs')) || 25000
  ));
  const mascotSavedPosRef = useRef(
    initialMascotPrefs.position && typeof initialMascotPrefs.position === 'object'
      ? initialMascotPrefs.position
      : null
  );
  const mascotInitialActionRef = useRef(
    typeof initialMascotPrefs.action === 'string' && MASCOT_ACTIONS.some((a) => a.id === initialMascotPrefs.action)
      ? initialMascotPrefs.action
      : 'smile'
  );
  const [mascotAutoSavedAt, setMascotAutoSavedAt] = useState(() => Number(initialMascotPrefs.savedAt) || 0);
  const [customMascotImages, setCustomMascotImages] = useState(() => {
    try {
      const raw = localStorage.getItem('customMascotImages');
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  });
  const [showMascotGallery, setShowMascotGallery] = useState(false);
  const [mascotEvent, setMascotEvent] = useState(null);
  const [customModels, setCustomModels] = useState({});
  const customModelsRef = useRef({});
  customModelsRef.current = customModels;
  const activeCustomModel = customModels[mascotCharacterId] || null;
  const customModelUrl = (activeCustomModel && activeCustomModel.url) || '';
  const customModelName = (activeCustomModel && activeCustomModel.name) || '';

  // Auto-restore saved per-character custom .glb/.vrm 3D models from IndexedDB on mount
  useEffect(() => {
    let cancelled = false;
    const loader = MascotAutoSave.loadAllCustomModels
      ? MascotAutoSave.loadAllCustomModels()
      : MascotAutoSave.loadCustomModel().then((rec) => (rec ? { __global__: rec } : {}));
    loader.then((records) => {
      if (cancelled || !records) return;
      const next = {};
      let maxTs = 0;
      Object.keys(records).forEach((key) => {
        const rec = records[key];
        if (!rec || !rec.blob) return;
        const slot = key === '__global__' ? mascotCharacterId : key;
        if (!next[slot]) {
          next[slot] = { url: URL.createObjectURL(rec.blob), name: rec.name || 'Custom 3D Model' };
        }
        if (rec.savedAt) maxTs = Math.max(maxTs, Number(rec.savedAt) || 0);
      });
      if (Object.keys(next).length > 0) setCustomModels(next);
      if (maxTs > 0) setMascotAutoSavedAt((t) => Math.max(t, maxTs));
    });
    return () => { cancelled = true; };
  }, []);

  const handleImportMascotModel = useCallback((file, targetCharId) => {
    const slot = (targetCharId && ANIME_MASCOT_CHARACTERS.some((c) => c.id === targetCharId))
      ? targetCharId
      : mascotCharacterId;
    const modelName = file.name || 'Custom 3D Model';
    const nextUrl = URL.createObjectURL(file);
    setCustomModels((prev) => {
      const old = prev[slot];
      if (old && old.url) try { URL.revokeObjectURL(old.url); } catch (e) {}
      return { ...prev, [slot]: { url: nextUrl, name: modelName } };
    });
    setMascotCharacterId(slot);
    setMascotEnabled(true);
    MascotAutoSave.saveCustomModel(file, slot).then((ok) => {
      const ts = MascotAutoSave.saveState({ customModelName: ok ? modelName : '' });
      if (ts) setMascotAutoSavedAt(ts);
    });
  }, [mascotCharacterId]);

  const handleClearMascotModel = useCallback((targetCharId) => {
    const slot = targetCharId || mascotCharacterId;
    setCustomModels((prev) => {
      const old = prev[slot];
      if (old && old.url) try { URL.revokeObjectURL(old.url); } catch (e) {}
      const next = { ...prev };
      delete next[slot];
      return next;
    });
    MascotAutoSave.clearCustomModel(slot);
    if (slot === mascotCharacterId) MascotAutoSave.clearCustomModel();
    const ts = MascotAutoSave.saveState({ customModelName: '' });
    if (ts) setMascotAutoSavedAt(ts);
  }, [mascotCharacterId]);

  const handleAutoSaveMascotPos = useCallback((pos) => {
    mascotSavedPosRef.current = pos;
    const ts = MascotAutoSave.saveState({ position: pos });
    if (ts) setMascotAutoSavedAt(ts);
  }, []);

  const handleAutoSaveMascotAction = useCallback((action) => {
    mascotInitialActionRef.current = action;
    const ts = MascotAutoSave.saveState({ action });
    if (ts) setMascotAutoSavedAt(ts);
  }, []);

  useEffect(() => () => {
    Object.values(customModelsRef.current || {}).forEach((entry) => {
      if (entry && entry.url) try { URL.revokeObjectURL(entry.url); } catch (e) {}
    });
  }, []);

  const onToggleMascot = useCallback(() => {
    setMascotEnabled((v) => !v);
  }, []);

  const onChangeMascotCharacter = useCallback((id) => {
    const safeId = ANIME_MASCOT_CHARACTERS.some((c) => c.id === id) ? id : 'sofia';
    setMascotCharacterId(safeId);
    setMascotEnabled(true);
  }, []);

  const handleUploadMascotImage = useCallback((charId, dataUrl) => {
    setCustomMascotImages((prev) => {
      const next = { ...prev, [charId]: dataUrl };
      try { localStorage.setItem('customMascotImages', JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }, []);

  const handleClearMascotImage = useCallback((charId) => {
    setCustomMascotImages((prev) => {
      const next = { ...prev };
      delete next[charId];
      try { localStorage.setItem('customMascotImages', JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }, []);

  // Modals
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showFerModal, setShowFerModal] = useState(false);
  const [showTinyAiModal, setShowTinyAiModal] = useState(false);
  const [showTinyTtsModal, setShowTinyTtsModal] = useState(false);
  const [showWebRtcModal, setShowWebRtcModal] = useState(false);
  const [activeLightboxImage, setActiveLightboxImage] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Local Tiny AI (10M–500M GGUF) State
  const [tinyAiStatus, setTinyAiStatus] = useState(() => (window.LocalTinyAI ? window.LocalTinyAI.getStatus() : { loaded: false, url: '', name: '', savedUrl: '' }));
  const [cachedTinyModels, setCachedTinyModels] = useState([]);
  const [tinyDownloadProgress, setTinyDownloadProgress] = useState(null);
  const [tinyDownloadingId, setTinyDownloadingId] = useState('');
  const [tinyError, setTinyError] = useState('');

  // Local Offline Tiny TTS State
  const [tinyTtsStatus, setTinyTtsStatus] = useState(() => (window.LocalTinyTTS ? window.LocalTinyTTS.getStatus() : { loaded: false, voiceId: '', name: '', savedId: '' }));
  const [cachedTtsVoices, setCachedTtsVoices] = useState([]);
  const [ttsDownloadProgress, setTtsDownloadProgress] = useState(null);
  const [ttsDownloadingId, setTtsDownloadingId] = useState('');
  const [ttsError, setTtsError] = useState('');
  const [brainStatus, setBrainStatus] = useState(() => (typeof IdleBrainEngine !== 'undefined' ? IdleBrainEngine.getStatus() : null));

  // Provider & Model State
  const [backendUrl, setBackendUrl] = useState(() => localStorage.getItem('backendUrl') || window.location.origin);
  const [authToken, setAuthToken] = useState(() => localStorage.getItem('appAuthToken') || '');
  const [apiProvider, setApiProvider] = useState(() => localStorage.getItem('apiProvider') || 'pollinations');
  const [thinkingMode, setThinkingMode] = useState(() => localStorage.getItem('thinkingMode') === 'true');
  const [pollinationsModel, setPollinationsModel] = useState(() => localStorage.getItem('pollinationsModel') || 'openai-fast');
  const [groqKey, setGroqKey] = useState(() => localStorage.getItem('groqKey') || '');
  const [groqModel, setGroqModel] = useState(() => localStorage.getItem('groqModel') || 'qwen/qwen3.8-27b');
  const [openrouterKey, setOpenrouterKey] = useState(() => localStorage.getItem('openrouterKey') || '');
  const [openrouterModel, setOpenrouterModel] = useState(() => localStorage.getItem('openrouterModel') || 'google/gemma-4-31b-it:free');
  const [opencodeZenKey, setOpencodeZenKey] = useState(() => localStorage.getItem('opencodeZenKey') || '');
  const [opencodeZenModel, setOpencodeZenModel] = useState(() => localStorage.getItem('opencodeZenModel') || 'deepseek-v4.1-flash-free');
  const [nvidiaKey, setNvidiaKey] = useState(() => localStorage.getItem('nvidiaKey') || '');
  const [nvidiaModel, setNvidiaModel] = useState(() => {
    const saved = localStorage.getItem('nvidiaModel') || '';
    return FREE_PROVIDERS.nvidia.models.some((m) => m.id === saved) ? saved : FREE_PROVIDERS.nvidia.defaultModel;
  });
  const [backendProvidersInfo, setBackendProvidersInfo] = useState(null);
  const [apiTestStatus, setApiTestStatus] = useState(null);

  // Settings modal temp state
  const [tempBackendUrl, setTempBackendUrl] = useState(backendUrl);
  const [tempAuthToken, setTempAuthToken] = useState(authToken);
  const [tempApiProvider, setTempApiProvider] = useState(apiProvider);
  const [tempThinkingMode, setTempThinkingMode] = useState(thinkingMode);
  const [tempPollinationsModel, setTempPollinationsModel] = useState(pollinationsModel);
  const [tempGroqKey, setTempGroqKey] = useState(groqKey);
  const [tempGroqModel, setTempGroqModel] = useState(groqModel);
  const [tempOpenrouterKey, setTempOpenrouterKey] = useState(openrouterKey);
  const [tempOpenrouterModel, setTempOpenrouterModel] = useState(openrouterModel);
  const [tempOpencodeZenKey, setTempOpencodeZenKey] = useState(opencodeZenKey);
  const [tempOpencodeZenModel, setTempOpencodeZenModel] = useState(opencodeZenModel);
  const [tempNvidiaKey, setTempNvidiaKey] = useState(nvidiaKey);
  const [tempNvidiaModel, setTempNvidiaModel] = useState(nvidiaModel);
  const [tempMode, setTempMode] = useState(mode);
  const [tempTheme, setTempTheme] = useState(theme);

  // Memories & Tone
  const [memories, setMemories] = useState(() => {
    try {
      const saved = localStorage.getItem('userMemories');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ['Masala chai', 'Late-night drives'];
  });
  const [responseStyle, setResponseStyle] = useState(() => localStorage.getItem('responseStyle') || 'cozy');
  const [ttsEnabled, setTtsEnabled] = useState(() => localStorage.getItem('ttsEnabled') === 'true');

  // Delhi / IST live sleep-wake routine helpers (Android 7 safe)
  const getIstDateKey = useCallback((dateInput = new Date()) => {
    const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
    const ms = Number.isNaN(d.getTime()) ? Date.now() : d.getTime();
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(new Date(ms));
      const y = parts.find((p) => p.type === 'year')?.value;
      const m = parts.find((p) => p.type === 'month')?.value;
      const day = parts.find((p) => p.type === 'day')?.value;
      if (y && m && day) return `${y}-${m}-${day}`;
    } catch (e) {}
    const ist = new Date(ms + 5.5 * 3600000);
    return `${ist.getUTCFullYear()}-${String(ist.getUTCMonth() + 1).padStart(2, '0')}-${String(ist.getUTCDate()).padStart(2, '0')}`;
  }, []);

  const [delhiRoutine, setDelhiRoutine] = useState(() => getDelhiRoutine());
  const [companionStatusOverride, setCompanionStatusOverride] = useState('');
  const wakeTimerRef = useRef(null);

  useEffect(() => {
    const refreshRoutine = () => setDelhiRoutine(getDelhiRoutine());
    const id = setInterval(refreshRoutine, 30000);
    const onVisibility = () => {
      if (!document.hidden) refreshRoutine();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  // Profile State
  const [userName, setUserName] = useState(() => localStorage.getItem('userName') || '');
  const [userBio, setUserBio] = useState(() => localStorage.getItem('userBio') || '');
  const [companionName, setCompanionName] = useState(() => localStorage.getItem('companionName') || 'Sofia');
  const [companionBio, setCompanionBio] = useState(() => localStorage.getItem('companionBio') || '22 · Design student, masala chai & late-night banter ✨');
  const [companionGreeting, setCompanionGreeting] = useState(() => localStorage.getItem('companionGreeting') || '');
  const [companionAvatar, setCompanionAvatar] = useState(() => {
    const saved = (localStorage.getItem('companionAvatar') || '').trim();
    if (!saved || saved === 'sofia_avatar.jpg' || saved === '/sofia_avatar.jpg') {
      try { localStorage.setItem('companionAvatar', 'sofia_icon.png'); } catch (e) {}
      return 'sofia_icon.png';
    }
    return saved;
  });

  const [tempUserName, setTempUserName] = useState(userName);
  const [tempUserBio, setTempUserBio] = useState(userBio);
  const [tempCompanionName, setTempCompanionName] = useState(companionName);
  const [tempCompanionBio, setTempCompanionBio] = useState(companionBio);
  const [tempCompanionAvatar, setTempCompanionAvatar] = useState(companionAvatar);

  // Mood & FER-2013
  const [moodVal, setMoodVal] = useState(0);
  const [ferResult, setFerResult] = useState(null);
  const [ferBusy, setFerBusy] = useState(false);
  const [ferError, setFerError] = useState('');
  const [ferPreviewUrl, setFerPreviewUrl] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraFacing, setCameraFacing] = useState('user');
  const [liveScanActive, setLiveScanActive] = useState(false);
  const ferEmaRef = useRef(null);
  const [giftNote, setGiftNote] = useState('');

  // Bond Metrics
  const [localState, setLocalState] = useState(() => {
    try {
      const saved = localStorage.getItem('localState');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return { affection: 0, level: 1, xp: 0, streak: 1, messagesCount: 0, achievements: [] };
  });

  const chatContainerRef = useRef(null);
  const textareaRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const typingIntervals = useRef({});
  const seenAchievementsRef = useRef(new Set(localState.achievements || []));
  const toastTimerRef = useRef(null);
  const camSeqRef = useRef(0);
  const isSendingRef = useRef(false);
  const ferModalOpenRef = useRef(false);
  ferModalOpenRef.current = showFerModal;

  const getAuthHeaders = useCallback((extra = {}, tokenOverride = null) => {
    const tok = (tokenOverride !== null ? tokenOverride : authToken || '').trim();
    const h = { ...extra };
    if (tok) h.Authorization = `Bearer ${tok}`;
    return h;
  }, [authToken]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (wakeTimerRef.current) clearTimeout(wakeTimerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
        streamRef.current = null;
      }
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3800);
  }, []);

  const handleWakeCompanion = useCallback(() => {
    setCompanionStatusOverride('Just woke up for you');
    showToast(`${companionName || 'Sofia'} woke up for you`);
    if (wakeTimerRef.current) clearTimeout(wakeTimerRef.current);
    wakeTimerRef.current = setTimeout(() => setCompanionStatusOverride(''), 12000);
  }, [companionName, showToast]);

  // Theme & Storage Sync + Native Android System Bars
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', theme);
    try {
      if (window.SofiaAndroid && typeof window.SofiaAndroid.setSystemBarColors === 'function') {
        window.SofiaAndroid.setSystemBarColors(isDark ? '#202C33' : '#F0F2F5', !isDark);
      }
    } catch (e) {}
  }, [theme]);

  // Signal CSS to hide floating mascot while mobile drawer is open
  useEffect(() => {
    try {
      document.body.setAttribute('data-drawer-open', sidebarOpen ? 'true' : 'false');
    } catch (e) {}
  }, [sidebarOpen]);

  useEffect(() => {
    localStorage.setItem('localState', JSON.stringify(localState));
    const current = localState.achievements || [];
    const newlyUnlocked = current.filter((k) => !seenAchievementsRef.current.has(k));
    if (newlyUnlocked.length > 0) {
      newlyUnlocked.forEach((k) => seenAchievementsRef.current.add(k));
      const meta = ACHIEVEMENT_META[newlyUnlocked[0]];
      showToast(`Milestone unlocked: ${meta ? meta.title : newlyUnlocked[0]}`);
    }
  }, [localState, showToast]);

  useEffect(() => { localStorage.setItem('userMemories', JSON.stringify(memories)); }, [memories]);
  useEffect(() => { localStorage.setItem('currentMod', currentMod); }, [currentMod]);
  useEffect(() => { localStorage.setItem('genderMode', currentGenderMode); }, [currentGenderMode]);
  useEffect(() => {
    localStorage.setItem('responseStyle', responseStyle);
    localStorage.setItem('ttsEnabled', ttsEnabled ? 'true' : 'false');
  }, [responseStyle, ttsEnabled]);
  useEffect(() => {
    localStorage.setItem('mascotEnabled', mascotEnabled ? 'true' : 'false');
    localStorage.setItem('mascotCharacterId', mascotCharacterId);
    localStorage.setItem('mascotSize', String(mascotSize));
    localStorage.setItem('mascotBoredomMs', String(mascotBoredomMs));
    const ts = MascotAutoSave.saveState({
      enabled: mascotEnabled,
      characterId: mascotCharacterId,
      size: mascotSize,
      boredomMs: mascotBoredomMs,
    });
    if (ts) setMascotAutoSavedAt(ts);
  }, [mascotEnabled, mascotCharacterId, mascotSize, mascotBoredomMs]);
  useEffect(() => {
    const slice = messages.slice(-80);
    try {
      localStorage.setItem('localChatHistory', JSON.stringify(slice));
    } catch (e) {
      // Strip embedded image payloads if quota is exceeded so text history still persists
      try {
        const textOnly = slice.map((m) => (m.mediaUrl ? { ...m, mediaUrl: null } : m));
        localStorage.setItem('localChatHistory', JSON.stringify(textOnly));
      } catch (inner) {}
    }
  }, [messages]);

  const refreshTinyCache = useCallback(async () => {
    if (!window.LocalTinyAI) return;
    const list = await window.LocalTinyAI.listCachedModels();
    setCachedTinyModels(list);
    setTinyAiStatus(window.LocalTinyAI.getStatus());
  }, []);

  const refreshTinyTtsCache = useCallback(async () => {
    if (!window.LocalTinyTTS) return;
    const list = await window.LocalTinyTTS.listCachedVoices();
    setCachedTtsVoices(list);
    setTinyTtsStatus(window.LocalTinyTTS.getStatus());
  }, []);

  // Keep browser/Android app title, favicon icon, and Recent Apps identity synced automatically
  useEffect(() => {
    syncDynamicAppIdentity(companionName, companionAvatar);
  }, [companionName, companionAvatar]);

  useEffect(() => {
    if (window.FEREngine) {
      window.FEREngine.loadWeights('models/fer_weights.json').catch(() => {});
    }
    refreshTinyCache();
    refreshTinyTtsCache();
    if (window.LocalTinyTTS) {
      window.LocalTinyTTS.ensureLoadedSavedVoice().then((ok) => {
        if (ok) refreshTinyTtsCache();
      }).catch(() => {});
    }
    if (mode === 'tiny_local' && window.LocalTinyAI) {
      window.LocalTinyAI.ensureLoadedSavedModel().then((ok) => {
        if (ok) refreshTinyCache();
      }).catch(() => {});
    }
    return () => Object.values(typingIntervals.current).forEach(clearInterval);
  }, []);

  useEffect(() => {
    if (showTinyAiModal) {
      setTinyError('');
      refreshTinyCache();
    }
  }, [showTinyAiModal, refreshTinyCache]);

  useEffect(() => {
    if (showTinyTtsModal) {
      setTtsError('');
      refreshTinyTtsCache();
    }
  }, [showTinyTtsModal, refreshTinyTtsCache]);

  // Sync Temp Settings Buffers
  useEffect(() => {
    if (showSettingsModal) {
      setTempBackendUrl(backendUrl);
      setTempAuthToken(authToken);
      setTempApiProvider(apiProvider);
      setTempThinkingMode(thinkingMode);
      setTempPollinationsModel(pollinationsModel);
      setTempGroqKey(groqKey);
      setTempGroqModel(groqModel);
      setTempOpenrouterKey(openrouterKey);
      setTempOpenrouterModel(openrouterModel);
      setTempOpencodeZenKey(opencodeZenKey);
      setTempOpencodeZenModel(opencodeZenModel);
      setTempNvidiaKey(nvidiaKey);
      setTempNvidiaModel(nvidiaModel);
      setTempMode(mode);
      setTempTheme(theme);
      setApiTestStatus(null);
    }
  }, [showSettingsModal]);

  useEffect(() => {
    if (showEditProfile) {
      setTempUserName(userName);
      setTempUserBio(userBio);
      setTempCompanionName(companionName);
      setTempCompanionBio(companionBio);
      setTempCompanionAvatar(companionAvatar);
    }
  }, [showEditProfile]);

  // Backend Hydration
  const fetchBackendState = useCallback(async (url) => {
    try {
      const res = await fetch(`${url}/state`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        setLocalState({
          affection: data.affection,
          level: data.level,
          xp: data.xp % 100,
          streak: data.streak,
          messagesCount: data.messages_count,
          achievements: data.achievements || [],
        });
        if (data.mod) setCurrentMod(resolveClientModKey(data.mod));
        if (data.gender_mode === 'girlfriend' || data.gender_mode === 'boyfriend') {
          setCurrentGenderMode(data.gender_mode);
        }
      }
    } catch (e) {}
  }, [getAuthHeaders]);

  const fetchBackendProviders = useCallback(async (url) => {
    try {
      const res = await fetch(`${url}/providers`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        setBackendProvidersInfo(data);
        if (data.active_provider && !localStorage.getItem('apiProviderUserSet')) {
          setApiProvider(data.active_provider);
        }
        if (data.selected_models) {
          if (data.selected_models.groq) setGroqModel(data.selected_models.groq);
          if (data.selected_models.openrouter) setOpenrouterModel(data.selected_models.openrouter);
          if (data.selected_models.opencode_zen) setOpencodeZenModel(data.selected_models.opencode_zen);
          if (data.selected_models.pollinations) setPollinationsModel(data.selected_models.pollinations);
          if (data.selected_models.nvidia) {
            const nm = String(data.selected_models.nvidia).trim();
            const isValid = FREE_PROVIDERS.nvidia.models.some((m) => m.id === nm);
            setNvidiaModel(isValid ? nm : FREE_PROVIDERS.nvidia.defaultModel);
          }
        }
      }
    } catch (e) {}
  }, [getAuthHeaders]);

  const loadChatHistory = useCallback(async (url) => {
    try {
      const res = await fetch(`${url}/history`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        if (data.history && data.history.length > 0) {
          setMessages(
            data.history.map((entry, i) => ({
              id: `hist-${i}-${entry.timestamp || i}`,
              role: entry.role === 'user' ? 'user' : 'ai',
              text: entry.content,
              type: 'text',
              timestamp: new Date(entry.timestamp || Date.now()),
            }))
          );
          return true;
        }
      }
    } catch (e) {}
    return false;
  }, [getAuthHeaders]);

  const fetchProfile = useCallback(async (url) => {
    try {
      const res = await fetch(`${url}/profile/me`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUserName(data.user.user_name || '');
          setUserBio(data.user.bio || '');
        }
        if (data.companion) {
          if (data.companion.name) setCompanionName(data.companion.name);
          if (data.companion.bio !== undefined) setCompanionBio(data.companion.bio);
          if (data.companion.greeting !== undefined) setCompanionGreeting(data.companion.greeting);
          if (data.companion.avatar) setCompanionAvatar(data.companion.avatar.replace(/^\//, ''));
        }
      }
    } catch (e) {}
  }, [getAuthHeaders]);

  const fetchBrainStatus = useCallback(async (url) => {
    if (mode === 'backend') {
      try {
        const res = await fetch(`${url}/brain/status`, { headers: getAuthHeaders() });
        if (res.ok) {
          setBrainStatus(await res.json());
          return;
        }
      } catch (e) {}
    }
    setBrainStatus(IdleBrainEngine.getStatus());
  }, [mode, getAuthHeaders]);

  const handleConsolidateBrain = useCallback(async () => {
    if (mode === 'backend') {
      try {
        const res = await fetch(`${backendUrl}/brain/consolidate`, { method: 'POST', headers: getAuthHeaders() });
        if (res.ok) {
          const data = await res.json();
          await fetchBrainStatus(backendUrl);
          showToast(data.replayed > 0 ? `Learned from ${data.replayed} chat turns` : 'Brain is already up to date');
          return;
        }
      } catch (e) {}
    }
    const res = IdleBrainEngine.consolidate(memories);
    if (Array.isArray(res.memories)) setMemories(res.memories);
    setBrainStatus(res.brainStatus);
    showToast(res.replayed > 0 ? `Idle brain learned from ${res.replayed} turns` : 'Brain is already up to date');
  }, [mode, backendUrl, getAuthHeaders, fetchBrainStatus, memories, showToast]);

  const handleForgetBrain = useCallback(async () => {
    if (mode === 'backend') {
      try {
        const res = await fetch(`${backendUrl}/brain/forget`, { method: 'POST', headers: getAuthHeaders() });
        if (res.ok) {
          const d = await res.json();
          if (d.brain) setBrainStatus(d.brain);
          showToast('Learned brain memory cleared');
          return;
        }
      } catch (e) {}
    }
    setBrainStatus(IdleBrainEngine.forgetAll());
    showToast('Learned brain memory cleared');
  }, [mode, backendUrl, getAuthHeaders, showToast]);

  useEffect(() => {
    if (mode === 'backend') {
      fetchBackendState(backendUrl);
      fetchBackendProviders(backendUrl);
      loadChatHistory(backendUrl);
      fetchProfile(backendUrl);
      fetchBrainStatus(backendUrl);
    } else {
      setBrainStatus(IdleBrainEngine.getStatus());
    }
  }, [mode, backendUrl, fetchBackendState, fetchBackendProviders, loadChatHistory, fetchProfile, fetchBrainStatus]);

  // Automatic zero-interruption idle consolidation loop for offline/APK modes
  useEffect(() => {
    if (mode === 'backend' || isTyping || !brainStatus || !brainStatus.pending_episodes) return;
    const timer = setTimeout(() => {
      const runIdle = () => {
        const res = IdleBrainEngine.consolidate(memories);
        if (Array.isArray(res.memories) && res.replayed > 0) setMemories(res.memories);
        setBrainStatus(res.brainStatus);
      };
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(runIdle, { timeout: 2000 });
      } else {
        runIdle();
      }
    }, 25000);
    return () => clearTimeout(timer);
  }, [mode, isTyping, messages.length, brainStatus, memories]);

  const getRoutineNoticeBucket = (phase) => {
    if (phase === 'early_morning' || phase === 'morning') return 'morning';
    if (phase === 'sleepy') return 'sleepy';
    if (phase === 'sleeping') return 'sleeping';
    return '';
  };

  const adaptGreetingGender = (text, genderMode) => {
    if (!text) return '';
    if (genderMode !== 'boyfriend') return text;
    return text
      .replace(/\brahi\b/gi, 'raha')
      .replace(/\bkarti\b/gi, 'karta')
      .replace(/\brehti\b/gi, 'rehta')
      .replace(/\bgayi\b/gi, 'gaya')
      .replace(/\bthi\b/gi, 'tha')
      .replace(/\bsoyi\b/gi, 'soya');
  };

  useEffect(() => {
    const bucket = getRoutineNoticeBucket(delhiRoutine.phase);
    const noticeKey = bucket ? `${getIstDateKey()}:${bucket}` : '';
    const lastKey = (() => {
      try { return localStorage.getItem('sofiaRoutineNoticeKey') || ''; } catch (e) { return ''; }
    })();

    if (messages.length === 0) {
      const hasCustomBfGreeting = companionGreeting && !/miss kar rahi thi|chill kar rahi/i.test(companionGreeting);
      const timeGreeting = adaptGreetingGender(delhiRoutine.greeting || '', currentGenderMode);
      const welcome = currentGenderMode === 'girlfriend'
        ? (timeGreeting || companionGreeting || 'Heyy! Kahan gayab the aaj? Miss kar rahi thi tumhe 👀')
        : (timeGreeting || (hasCustomBfGreeting ? companionGreeting : 'Heyy! Just finished coffee—kaisa chal raha hai din? ☕'));
      if (noticeKey) {
        try { localStorage.setItem('sofiaRoutineNoticeKey', noticeKey); } catch (e) {}
      }
      setMessages([{ id: 'welcome-msg', role: 'ai', text: welcome, type: 'text', timestamp: new Date() }]);
      return;
    }

    if (noticeKey && lastKey !== noticeKey && !isTyping) {
      const proactiveText = adaptGreetingGender(delhiRoutine.greeting || '', currentGenderMode);
      if (proactiveText) {
        try { localStorage.setItem('sofiaRoutineNoticeKey', noticeKey); } catch (e) {}
        setMessages((prev) => {
          const lastMsg = prev[prev.length - 1];
          if (lastMsg && lastMsg.role === 'ai' && lastMsg.text === proactiveText) return prev;
          return [...prev, { id: `routine-${Date.now()}`, role: 'ai', text: proactiveText, type: 'text', timestamp: new Date() }];
        });
      }
    }
  }, [currentGenderMode, messages.length, companionGreeting, delhiRoutine.phase, delhiRoutine.greeting, isTyping, getIstDateKey]);

  // Auto-Scroll & Textarea Auto-Resize
  const scrollToBottom = useCallback((smooth = true) => {
    const el = chatContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  useEffect(() => {
    if (!showScrollBottom) {
      requestAnimationFrame(() => scrollToBottom(false));
    }
  }, [messages, isTyping, showScrollBottom, scrollToBottom]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(128, textareaRef.current.scrollHeight)}px`;
    }
  }, [inputValue]);

  const speakText = useCallback((text, forceSpeak = false) => {
    if (!ttsEnabled && !forceSpeak) return;
    const clean = (text || '')
      .replace(/\[Thinking:[\s\S]*?\]\s*/g, '')
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/<think>[\s\S]*$/gi, '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/[*_`~#]/g, '')
      .replace(/\(\+\d+\s*affection\)/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;
    const fallbackSysSpeak = () => {
      const pitch = currentGenderMode === 'boyfriend' ? 0.94 : 1.12;
      const lang = isHinglishTextClient(clean) ? 'hi-IN' : 'en-IN';
      try {
        if (window.SofiaAndroid && typeof window.SofiaAndroid.speakNative === 'function') {
          const started = window.SofiaAndroid.speakNative.length >= 3
            ? window.SofiaAndroid.speakNative(clean, pitch, lang)
            : window.SofiaAndroid.speakNative(clean);
          if (started) return;
        }
      } catch (e) {}
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = lang;
        utter.pitch = pitch;
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    };
    if (window.LocalTinyTTS && window.LocalTinyTTS.isLoaded()) {
      let fellBack = false;
      const triggerOnce = () => { if (!fellBack) { fellBack = true; fallbackSysSpeak(); } };
      window.LocalTinyTTS.speak(clean, { onError: triggerOnce }).then((ok) => {
        if (!ok) triggerOnce();
      });
      return;
    }
    fallbackSysSpeak();
  }, [ttsEnabled, currentGenderMode]);

  const spokenTurnRef = useRef(false);

  const simulateTypewriter = useCallback((text, msgId) => {
    let idx = 0;
    let typed = '';
    if (typingIntervals.current[msgId]) clearInterval(typingIntervals.current[msgId]);
    const step = text.length > 160 ? 3 : 2;
    typingIntervals.current[msgId] = setInterval(() => {
      setMessages((prev) => {
        if (!prev.some((m) => m.id === msgId)) {
          clearInterval(typingIntervals.current[msgId]);
          delete typingIntervals.current[msgId];
          return prev;
        }
        if (idx < text.length) {
          typed += text.slice(idx, idx + step);
          idx += step;
          return prev.map((m) => (m.id === msgId ? { ...m, text: typed } : m));
        }
        clearInterval(typingIntervals.current[msgId]);
        delete typingIntervals.current[msgId];
        return prev;
      });
    }, 15);
  }, []);

  const getActiveProviderConfig = useCallback((overrideProvider = null) => {
    const def = FREE_PROVIDERS[overrideProvider || apiProvider] || FREE_PROVIDERS.pollinations;
    const modelMap = {
      pollinations: pollinationsModel,
      groq: groqModel,
      openrouter: openrouterModel,
      opencode_zen: opencodeZenModel,
      nvidia: nvidiaModel,
    };
    const keyMap = { pollinations: '', groq: groqKey, openrouter: openrouterKey, opencode_zen: opencodeZenKey, nvidia: nvidiaKey };
    return { ...def, model: modelMap[def.id] || def.defaultModel, apiKey: (keyMap[def.id] || '').trim() };
  }, [apiProvider, pollinationsModel, groqModel, openrouterModel, opencodeZenModel, nvidiaModel, groqKey, openrouterKey, opencodeZenKey, nvidiaKey]);

  const computeLocalResponse = useCallback((text) => {
    const intent = detectLocalIntent(text);
    if (isInformationRequestClient(text)) {
      const isHindi = isHinglishTextClient(text);

      const response = isHindi
        ? (
            currentGenderMode === 'boyfriend'
              ? 'Iska accurate jawab dene ke liye connected AI provider chahiye. Main guess karke galat information nahi dunga.'
              : 'Iska accurate jawab dene ke liye connected AI provider chahiye. Main guess karke galat information nahi dungi.'
          )
        : "I can't verify this using the offline reply templates, so I won't make up an answer. Connect a knowledge-capable provider for this question.";

      return {
        response,
        intent: 'information',
      };
    }
    const modKey = resolveClientModKey(currentMod);
    const fallbackPools = {
      girlfriend: { default: { hi: ['Heyy, batao kya chal raha hai?'], en: ['Heyy, tell me more!'] } },
      boyfriend: { default: { hi: ['Heyy, batao kya chal raha hai?'], en: ['Heyy, tell me more!'] } },
    };
    const poolRoot = typeof LOCAL_RESPONSES !== 'undefined' ? LOCAL_RESPONSES : fallbackPools;
    const genderPools = poolRoot[currentGenderMode] || poolRoot.girlfriend;
    let rawPool = genderPools[intent] || genderPools.default;
    if (modKey !== 'friendly' && genderPools[modKey]) {
      rawPool = genderPools[modKey][intent] || genderPools[modKey].default || rawPool;
    }
    let pool = rawPool;
    if (rawPool && !Array.isArray(rawPool) && typeof rawPool === 'object') {
      const reg = isHinglishTextClient(text) ? 'hi' : 'en';
      pool = rawPool[reg] || rawPool.en || rawPool.hi || ['Heyy, batao kya chal raha hai?'];
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const cleanName = userName && !/^(user|none|null)$/i.test(userName.trim())
      ? userName.trim()
      : 'yaar';
    return { response: chosen.replace(/\{name\}/g, cleanName), intent };
  }, [currentGenderMode, currentMod, userName]);

  const updateLocalMetrics = useCallback((intent, bonusAff = 0) => {
    setLocalState((prev) => {
      let affGained = bonusAff;
      if (bonusAff === 0) {
        if (['love', 'affection', 'flirty'].includes(intent)) affGained = 6;
        else if (intent === 'angry') affGained = -3;
        else if (['thanks', 'greeting'].includes(intent)) affGained = 3;
        else affGained = 2;
      }
      const nextAffection = Math.min(10000, Math.max(0, prev.affection + affGained));
      const nextMessagesCount = prev.messagesCount + 1;
      const totalXp = prev.xp + (prev.level - 1) * 100 + 10;
      const nextLevel = Math.floor(totalXp / 100) + 1;
      const nextXp = totalXp % 100;
      const nextAch = [...(prev.achievements || [])];
      if (nextMessagesCount >= 1 && !nextAch.includes('first_conversation')) nextAch.push('first_conversation');
      if (nextMessagesCount >= 100 && !nextAch.includes('chatty')) nextAch.push('chatty');
      if (nextAffection >= 100 && !nextAch.includes('friend')) nextAch.push('friend');
      if (nextAffection >= 1000 && !nextAch.includes('close_friend')) nextAch.push('close_friend');
      if (nextAffection >= 5000 && !nextAch.includes('soulmate')) nextAch.push('soulmate');
      if (nextLevel >= 5 && !nextAch.includes('level_5')) nextAch.push('level_5');
      if (nextLevel >= 10 && !nextAch.includes('level_10')) nextAch.push('level_10');
      return { affection: nextAffection, level: nextLevel, xp: nextXp, streak: prev.streak || 1, messagesCount: nextMessagesCount, achievements: nextAch };
    });
  }, []);

  const providerHealthRef = useRef({});
  const recordProviderHealth = useCallback((providerId, ok, status = null, error = '') => {
    if (!providerId) return;
    const store = providerHealthRef.current;
    const entry = store[providerId] || { failures: 0, cooldownUntil: 0, lastStatus: null, lastError: '' };
    entry.lastStatus = status;
    if (ok) {
      entry.failures = 0;
      entry.cooldownUntil = 0;
      entry.lastError = '';
    } else {
      entry.failures += 1;
      entry.lastError = String(error || '').slice(0, 140);
      if (entry.failures >= 3) {
        entry.cooldownUntil = Date.now() + 45000;
      }
    }
    store[providerId] = entry;
  }, []);
  const isProviderCoolingDown = useCallback((providerId) => {
    const entry = providerHealthRef.current[providerId];
    return Boolean(entry && Date.now() < entry.cooldownUntil);
  }, []);

  const postProviderRequest = useCallback(async (def, apiKey, payload, targetBackendUrl, targetAuthToken, opts = {}) => {
    const cleanKey = (apiKey || '').trim();
    const timeoutMs = Number(opts.timeoutMs) || 35000;
    const maxRetries = opts.maxRetries !== undefined ? Number(opts.maxRetries) : 2;
    const baseDelayMs = Number(opts.baseDelayMs) || 500;
    const makeHttpErr = (data, status) => {
      const msg = (data && (data.detail || (data.error && data.error.message) || data.title)) || '';
      const err = new Error(msg ? `HTTP ${status}: ${String(msg).slice(0, 140)}` : `HTTP ${status}`);
      err.status = status;
      return err;
    };
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    if (def.id === 'nvidia') {
      const bUrl = (targetBackendUrl || '').replace(/\/+$/, '');
      const hasHttpBackend = /^https?:\/\//i.test(bUrl) && !/appassets\.androidplatform\.net/i.test(bUrl);
      const hasNativeHttp = typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.httpPostJson === 'function';
      // Prefer server proxy when backend mode has no key entered on device (uses server .env key).
      if (hasNativeHttp && (cleanKey || !hasHttpBackend)) {
        const res = await new Promise((resolve, reject) => {
          const reqId = `nv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
          if (!window.__nativeHttpPending) window.__nativeHttpPending = {};
          if (!window.__onNativeHttpResult) {
            window.__onNativeHttpResult = (id, status, body, err) => {
              const entry = window.__nativeHttpPending && window.__nativeHttpPending[id];
              if (!entry) return;
              if (entry.timer) clearTimeout(entry.timer);
              delete window.__nativeHttpPending[id];
              if (err) entry.reject(new Error(err));
              else entry.resolve({ status, body });
            };
          }
          const timer = setTimeout(() => {
            if (!window.__nativeHttpPending || !window.__nativeHttpPending[reqId]) return;
            delete window.__nativeHttpPending[reqId];
            const toErr = new Error('Request timed out contacting NVIDIA API.');
            toErr.status = 504;
            toErr.isTimeout = true;
            reject(toErr);
          }, Math.max(timeoutMs, 50000));
          window.__nativeHttpPending[reqId] = { resolve, reject, timer };
          try {
            window.SofiaAndroid.httpPostJson(reqId, def.url, cleanKey, JSON.stringify(payload));
          } catch (e) {
            clearTimeout(timer);
            delete window.__nativeHttpPending[reqId];
            reject(e);
          }
        });
        let data = null;
        try { data = res.body ? JSON.parse(res.body) : null; } catch (e) {}
        if (res.status < 200 || res.status >= 300) {
          const err = makeHttpErr(data, res.status);
          recordProviderHealth(def.id, false, res.status, err.message);
          throw err;
        }
        recordProviderHealth(def.id, true, res.status);
        return data || {};
      }

      if (!hasHttpBackend) {
        throw new Error('NVIDIA blocks direct browser requests (CORS). Run python3 app.py (Backend mode) or use the updated Android APK.');
      }
      const attempts = Math.max(1, maxRetries + 1);
      for (let attempt = 0; attempt < attempts; attempt++) {
        try {
          const res = await fetchWithTimeout(`${bUrl}/providers/proxy`, {
            method: 'POST',
            headers: getAuthHeaders({ 'Content-Type': 'application/json' }, targetAuthToken),
            body: JSON.stringify({ provider: def.id, api_key: cleanKey, payload }),
          }, timeoutMs);
          let data = null;
          try { data = await res.json(); } catch (e) {}
          if (res.ok) {
            recordProviderHealth(def.id, true, res.status);
            return data || {};
          }
          if (RETRYABLE_HTTP_STATUSES.includes(res.status) && attempt < attempts - 1) {
            await sleep(parseRetryAfterMs(res.headers, baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 200)));
            continue;
          }
          const err = makeHttpErr(data, res.status);
          recordProviderHealth(def.id, false, res.status, err.message);
          throw err;
        } catch (err) {
          const retryableNet = err && (err.name === 'AbortError' || err instanceof TypeError);
          if (retryableNet && attempt < attempts - 1) {
            await sleep(Math.min(4000, baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 200)));
            continue;
          }
          recordProviderHealth(def.id, false, err && err.status, err && err.message);
          throw err;
        }
      }
    }

    const headers = { 'Content-Type': 'application/json' };
    if (cleanKey) headers.Authorization = `Bearer ${cleanKey}`;
    if (def.id === 'openrouter') {
      headers['HTTP-Referer'] = window.location.origin || 'https://sofia.app';
      headers['X-Title'] = companionName || 'Sofia';
    }
    const attempts = Math.max(1, maxRetries + 1);
    for (let attempt = 0; attempt < attempts; attempt++) {
      try {
        const res = await fetchWithTimeout(def.url, { method: 'POST', headers, body: JSON.stringify(payload) }, timeoutMs);
        let data = null;
        try { data = await res.json(); } catch (e) {}
        if (res.ok) {
          recordProviderHealth(def.id, true, res.status);
          return data || {};
        }
        if (RETRYABLE_HTTP_STATUSES.includes(res.status) && attempt < attempts - 1) {
          await sleep(parseRetryAfterMs(res.headers, baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 200)));
          continue;
        }
        const err = makeHttpErr(data, res.status);
        recordProviderHealth(def.id, false, res.status, err.message);
        throw err;
      } catch (err) {
        const retryableNet = err && (err.name === 'AbortError' || err instanceof TypeError);
        if (retryableNet && attempt < attempts - 1) {
          await sleep(Math.min(4000, baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 200)));
          continue;
        }
        recordProviderHealth(def.id, false, err && err.status, err && err.message);
        throw err;
      }
    }
    throw new Error(`${def.name} request failed.`);
  }, [getAuthHeaders, companionName, recordProviderHealth]);

  const getDirectFailoverCandidates = useCallback((primaryCfg, hasImages) => {
    const candidates = [];
    const seen = new Set();
    if (primaryCfg) seen.add(`${primaryCfg.id}::${primaryCfg.model}`);
    const pushCfg = (pid, modelOverride = null) => {
      const c = getActiveProviderConfig(pid);
      if (!c) return;
      const chosenModel = modelOverride || c.model;
      const meta = (c.models || []).find((m) => m.id === chosenModel);
      if (hasImages && !(meta && meta.vision)) return;
      if (c.requiresKey && !c.apiKey) return;
      const key = `${pid}::${chosenModel}`;
      if (seen.has(key)) return;
      seen.add(key);
      candidates.push(Object.assign({}, c, { model: chosenModel }));
    };

    if (primaryCfg && primaryCfg.id === 'nvidia' && hasImages) {
      pushCfg('nvidia', 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning');
    } else if (primaryCfg && primaryCfg.id === 'nvidia' && !hasImages) {
      pushCfg('nvidia', 'nvidia/nemotron-3.5-lightning-30b-a3b');
      pushCfg('nvidia', 'qwen/qwen4-35b-a3b');
    } else if (primaryCfg && primaryCfg.id === 'groq' && !hasImages) {
      pushCfg('groq', 'openai/gpt-oss-20b');
      pushCfg('groq', 'allam-2-7b');
    }

    if (hasImages) {
      ['nvidia', 'openrouter', 'opencode_zen'].forEach((pid) => {
        const def = FREE_PROVIDERS[pid];
        const vModel = def && (def.models || []).find((m) => m.vision);
        if (vModel) pushCfg(pid, vModel.id);
      });
    } else {
      ['groq', 'nvidia', 'openrouter', 'opencode_zen'].forEach((pid) => {
        if (!primaryCfg || pid !== primaryCfg.id) pushCfg(pid);
      });
      if (!primaryCfg || primaryCfg.id !== 'pollinations') {
        pushCfg('pollinations', 'openai-fast');
      }
    }

    const healthy = candidates.filter((c) => !isProviderCoolingDown(c.id));
    return healthy.length > 0 ? healthy : candidates;
  }, [getActiveProviderConfig, isProviderCoolingDown]);

  const callDirectCloudProvider = useCallback(async (userText, historySnapshot, callOpts = {}) => {
    const forceNoThink = !!callOpts.isCall;
    const isVideoCall = !!callOpts.isVideoCall;
    const imageBase64 = callOpts.imageBase64 || null;
    const images = callOpts.images || null;
    const hasImages = Boolean(imageBase64 || (images && images.length));

    const primaryCfg = getActiveProviderConfig();
    const failovers = getDirectFailoverCandidates(primaryCfg, hasImages);
    const primaryUsable = (!primaryCfg.requiresKey || Boolean(primaryCfg.apiKey)) && !(hasImages && primaryCfg.id === 'pollinations');
    const ordered = [];
    if (primaryUsable && !(isProviderCoolingDown(primaryCfg.id) && failovers.some((c) => !isProviderCoolingDown(c.id)))) {
      ordered.push({ cfg: primaryCfg, failover: false });
    }
    failovers.forEach((c) => ordered.push({ cfg: c, failover: true }));
    if (ordered.length === 0) {
      throw new Error(primaryCfg.requiresKey && !primaryCfg.apiKey ? `${primaryCfg.name} API key not configured` : 'No compatible vision provider configured');
    }

    const recentMsgs = historySnapshot
      .filter((m) => m.type === 'text' && m.text)
      .slice(-16)
      .map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }));
    const anchors = recentMsgs.length < 6 ? getDirectFewShotMessages(currentGenderMode, currentMod) : [];

    const promptCtx = {
      companionName,
      companionBio,
      currentMod,
      currentGenderMode,
      responseStyle,
      moodLabel: (MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label) || 'Cozy',
      affection: localState.affection,
      memories,
      ferResult,
      userName,
      userBio,
      learnedHint: IdleBrainEngine.summarizePrompt(),
    };

    const effectiveThinking = forceNoThink ? false : thinkingMode;

    // Build user message with images if provided (for vision models)
    const buildUserMessage = (text) => {
      if (imageBase64 || images) {
        const contentParts = [{ type: 'text', text }];
        const allImages = imageBase64 ? [imageBase64] : [];
        if (images) allImages.push(...images);
        allImages.forEach((img) => {
          if (typeof img !== 'string' || !img) return;
          const b64 = img.startsWith('data:image') ? img : `data:image/jpeg;base64,${img}`;
          contentParts.push({ type: 'image_url', image_url: { url: b64, detail: 'auto' } });
        });
        if (contentParts.length > 1) return contentParts;
      }
      return text;
    };

    const extractReply = (data) => {
      const choices = data && Array.isArray(data.choices) ? data.choices : [];
      const msg = (choices[0] && choices[0].message) || {};
      let content = (msg.content || '').trim();
      let reasoning = (msg.reasoning || msg.reasoning_content || '').trim();
      const inlineThink = content.match(/<think>([\s\S]*?)<\/think>/i);
      if (inlineThink) {
        if (!reasoning) reasoning = inlineThink[1].trim();
        content = content.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
      }
      content = content.replace(/<think>[\s\S]*$/gi, '').trim();
      return { content, reasoning };
    };

    const runWithCfg = async (cfg, sysPrompt, allowRetry) => {
      const isReasoningModel = /gpt-oss|qwen|reasoning|big-pickle|r1/i.test(cfg.model || '');
      const informationRequest = isInformationRequestClient(userText);
      const payload = {
        model: cfg.model,
        messages: [{ role: 'system', content: sysPrompt }, ...anchors, ...recentMsgs, { role: 'user', content: buildUserMessage(userText) }],
        temperature: effectiveThinking ? 0.7 : 0.85,
        max_tokens: effectiveThinking
          ? 1200
          : (
              (hasImages || isVideoCall)
                ? Math.max(220, isReasoningModel ? 520 : 220)
                : informationRequest
                  ? (isReasoningModel ? 1200 : 900)
                  : (isReasoningModel ? 520 : 160)
            ),
      };
      if (cfg.id === 'nvidia' && /nemotron-3|reasoning|qwen4/i.test(cfg.model || '')) {
        payload.chat_template_kwargs = { enable_thinking: effectiveThinking };
      } else if (effectiveThinking && (cfg.id === 'openrouter' || cfg.id === 'opencode_zen')) {
        payload.reasoning = { enabled: true };
      }
      const reqOpts = { timeoutMs: forceNoThink ? 18000 : 35000, maxRetries: allowRetry ? (forceNoThink ? 1 : 2) : 0 };
      const data = await postProviderRequest(cfg, cfg.apiKey, payload, backendUrl, authToken, reqOpts);
      let parsed = extractReply(data);
      // Reasoning-model empty-content recovery: retry once without thinking enabled.
      if (!parsed.content && parsed.reasoning) {
        const retryPayload = Object.assign({}, payload, { max_tokens: Math.max(payload.max_tokens || 200, 420) });
        if (cfg.id === 'nvidia' && /nemotron-3|reasoning|qwen4/i.test(cfg.model || '')) {
          retryPayload.chat_template_kwargs = { enable_thinking: false };
        } else {
          delete retryPayload.reasoning;
        }
        const retryData = await postProviderRequest(cfg, cfg.apiKey, retryPayload, backendUrl, authToken, { timeoutMs: reqOpts.timeoutMs, maxRetries: 0 });
        const retryParsed = extractReply(retryData);
        if (retryParsed.content) parsed = { content: retryParsed.content, reasoning: '' };
      }
      if (effectiveThinking && parsed.reasoning && parsed.content) return `[Thinking: ${parsed.reasoning}]\n\n${parsed.content}`;
      return parsed.content;
    };

    let lastErr = null;
    for (let i = 0; i < ordered.length; i++) {
      const candidate = ordered[i];
      try {
        let rawReply = await runWithCfg(candidate.cfg, buildDirectSystemPrompt(promptCtx), !candidate.failover);
        if (!rawReply) {
          recordProviderHealth(candidate.cfg.id, false, 200, 'empty reply');
          lastErr = new Error(`${candidate.cfg.name} returned an empty reply.`);
          continue;
        }
        const evalUserText = callOpts.rawUserText !== undefined ? callOpts.rawUserText : userText;
        const guard = enforceGirlfriendReplyClient(rawReply, evalUserText, currentGenderMode);
        if (guard.needsRewrite) {
          const genderHint = currentGenderMode === 'girlfriend'
            ? "Use strictly FEMININE Hindi verbs (karti/rehti/rahi, NEVER karta/rehta/raha)."
            : "Use strictly MASCULINE Hindi verbs (karta/rehta/raha, NEVER karti/rehti/rahi).";
          const rewriteGuidance = isInformationRequestClient(evalUserText)
            ? 'Answer the original question directly. Preserve useful facts, explanations, steps, examples, code, and Markdown structure. Do not compress a factual or technical answer into one or two sentences.'
            : 'For casual conversation, use one or two natural WhatsApp sentences. Do not add unnecessary explanations.';
          const rewritten = await runWithCfg(
            candidate.cfg,
            buildDirectSystemPrompt({
              ...promptCtx,
              rewriteFeedback:
                `Your draft failed persona check. Rewrite only the parts that need correction. ` +
                `${rewriteGuidance} Match the partner's language. ${genderHint} ` +
                `Avoid robotic, AI, and anime clichés.`,
            }),
            false
          );
          const guard2 = enforceGirlfriendReplyClient(rewritten || rawReply, evalUserText, currentGenderMode);
          if (callOpts.onMeta) callOpts.onMeta({ provider: candidate.cfg.name, providerId: candidate.cfg.id, model: candidate.cfg.model, failover: candidate.failover });
          if (!guard2.needsRewrite && guard2.clean) return guard2.clean;
          return computeLocalResponse(evalUserText).response;
        }
        if (callOpts.onMeta) callOpts.onMeta({ provider: candidate.cfg.name, providerId: candidate.cfg.id, model: candidate.cfg.model, failover: candidate.failover });
        return guard.clean;
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error('All AI providers failed.');
  }, [getActiveProviderConfig, getDirectFailoverCandidates, isProviderCoolingDown, recordProviderHealth, postProviderRequest, backendUrl, authToken, currentGenderMode, companionName, companionBio, currentMod, responseStyle, moodVal, localState.affection, memories, ferResult, userName, userBio, thinkingMode, computeLocalResponse]);

  const callTinyLocalAI = useCallback(async (userText, historySnapshot) => {
    if (!window.LocalTinyAI) throw new Error('Tiny AI engine not available');
    const sys = buildDirectSystemPrompt({
      companionName,
      companionBio,
      currentMod,
      currentGenderMode,
      responseStyle,
      moodLabel: (MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label) || 'Cozy',
      affection: localState.affection,
      memories: memories.slice(-3),
      ferResult,
      userName,
      userBio,
      learnedHint: IdleBrainEngine.summarizePrompt(),
    });
    const recentMsgs = historySnapshot
      .filter((m) => m.type === 'text' && m.text)
      .slice(-6)
      .map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }));
    const rawReply = await window.LocalTinyAI.generateReply(
      [{ role: 'system', content: sys }, ...recentMsgs, { role: 'user', content: userText }],
      { nPredict: 72, temperature: 0.72, companionName, genderMode: currentGenderMode }
    );
    const guard = enforceGirlfriendReplyClient(rawReply, userText, currentGenderMode);
    if (!guard.needsRewrite && guard.clean) return guard.clean;
    return computeLocalResponse(userText).response;
  }, [companionName, companionBio, currentMod, currentGenderMode, responseStyle, moodVal, localState.affection, memories, ferResult, userName, userBio, computeLocalResponse]);

  const generateCallReply = useCallback(async (spokenText, callOpts = {}) => {
    const isVideoCall = !!callOpts.isVideoCall;
    const imageBase64 = callOpts.imageBase64 || null;
    const charObj = ANIME_MASCOT_CHARACTERS.find((c) => c.id === mascotCharacterId);
    const outfitObj = typeof VIDEOCALL_OUTFITS !== 'undefined' ? VIDEOCALL_OUTFITS.find((o) => o.id === videoCallOutfitId) : null;
    const visualTag = isVideoCall && charObj
      ? ` (Video call persona: ${charObj.name}, wearing ${outfitObj ? outfitObj.label : videoCallOutfitId})`
      : '';
    const callCue = isVideoCall
      ? `[Video call${visualTag}: react naturally in 1-2 short expressive spoken sentences] ${spokenText}`
      : `[Phone call: reply in 1 super short natural spoken sentence, under 15 words, zero emojis] ${spokenText}`;
    if (mode === 'backend') {
      try {
        const cfg = getActiveProviderConfig();
        const res = await fetchWithTimeout(`${backendUrl}/chat`, {
          method: 'POST',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            message: spokenText,
            mod: currentMod,
            gender_mode: currentGenderMode,
            api_provider: apiProvider,
            model: cfg.model,
            thinking_mode: false,
            is_voice_call: !isVideoCall,
            is_video_call: isVideoCall,
            image_base64: imageBase64,
            response_style: responseStyle,
            mood_state: (MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label) || 'Cozy',
            user_name: userName || 'User',
          }),
        }, 20000);
        if (res.ok) {
          const data = await res.json();
          await fetchBackendState(backendUrl);
          if (data.response) return data.response;
        }
      } catch (e) {}
    }
    if (mode === 'tiny_local') {
      try {
        return await callTinyLocalAI(callCue, messages);
      } catch (e) {}
    }
    if (mode === 'direct' || mode === 'backend') {
      try {
        return await callDirectCloudProvider(callCue, messages, { isCall: true, isVideoCall, imageBase64 });
      } catch (e) {}
    }
    return computeLocalResponse(spokenText).response;
  }, [mode, backendUrl, currentMod, currentGenderMode, apiProvider, responseStyle, moodVal, userName, mascotCharacterId, videoCallOutfitId, getActiveProviderConfig, fetchBackendState, callTinyLocalAI, callDirectCloudProvider, messages, computeLocalResponse]);

  const generateCallOpener = useCallback(async ({ direction = 'outgoing', reason = '' } = {}) => {
    const instantFallback = pickCallOpener(delhiRoutine, currentGenderMode, currentMod, direction, reason);
    const cue = direction === 'incoming'
      ? `[You just called your partner (${reason || 'missing them'}). Say 1 super short natural Hinglish/English opening line to start talking immediately, under 14 words, zero emojis.]`
      : `[Your partner just called you on voice call. Greet them warmly in 1 super short natural Hinglish/English line, under 14 words, zero emojis.]`;
    if (mode === 'direct') {
      try {
        const live = await callDirectCloudProvider(cue, messages.slice(-6), { isCall: true, openerMode: true });
        if (live && live.trim()) return live.trim();
      } catch (e) {}
    } else if (mode === 'backend') {
      try {
        const cfg = getActiveProviderConfig();
        const res = await fetchWithTimeout(`${backendUrl}/chat`, {
          method: 'POST',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            message: cue,
            mod: currentMod,
            gender_mode: currentGenderMode,
            api_provider: apiProvider,
            model: cfg.model,
            thinking_mode: false,
            is_voice_call: true,
            response_style: responseStyle,
            mood_state: (MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label) || 'Cozy',
            user_name: userName || 'User',
          }),
        }, 1700);
        if (res.ok) {
          const data = await res.json();
          if (data && data.response) return String(data.response).trim();
        }
      } catch (e) {}
    }
    return instantFallback;
  }, [delhiRoutine, currentGenderMode, currentMod, mode, messages, callDirectCloudProvider, getActiveProviderConfig, backendUrl, getAuthHeaders, apiProvider, responseStyle, moodVal, userName]);

  const appendCallLogMessage = useCallback(({ kind = 'Voice', status = 'completed', duration = 0, direction = 'outgoing', reason = '', ts = null }) => {
    const durSec = Math.max(0, Math.round(Number(duration) || 0));
    const fmt = durSec === 0 ? 'Under 1s' : `${String(Math.floor(durSec / 60)).padStart(2, '0')}:${String(durSec % 60).padStart(2, '0')}`;
    const isInternalReason = /test\s+incoming\s+call/i.test(String(reason || ''));
    const desc = (status === 'missed' || status === 'declined')
      ? ((!reason || isInternalReason) ? 'Tap to call back' : reason)
      : fmt;
    setMessages((prev) => [
      ...prev,
      {
        id: `call-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'ai',
        text: desc,
        type: 'call_log',
        callKind: kind,
        callStatus: status,
        callDirection: direction,
        timestamp: ts ? new Date(ts) : new Date(),
      },
    ]);
  }, []);

  const callSession = useCallSession({
    companionName,
    currentGenderMode,
    onGenerateCallReply: generateCallReply,
    onGenerateCallOpener: generateCallOpener,
    onCallTranscriptTurn: useCallback((heard, reply, meta = {}) => {
      if (meta && meta.openerOnly) {
        if (reply) {
          setMessages((prev) => [
            ...prev,
            { id: `ca-${Date.now()}`, role: 'ai', text: reply, type: 'text', timestamp: new Date() },
          ]);
        }
        return;
      }
      setMessages((prev) => [
        ...prev,
        { id: `cu-${Date.now()}`, role: 'user', text: heard, type: 'text', timestamp: new Date() },
        { id: `ca-${Date.now() + 1}`, role: 'ai', text: reply, type: 'text', timestamp: new Date() },
      ]);
      if (mode !== 'backend') {
        updateLocalMetrics(detectLocalIntent(heard));
      }
    }, [mode, updateLocalMetrics]),
    onCallLogEvent: appendCallLogMessage,
    onCallSummary: useCallback((summaryText) => {
      showToast(summaryText);
    }, [showToast]),
    onErrorToast: showToast,
  });
  const isCallActiveRef = useRef(false);
  isCallActiveRef.current = Boolean(callSession.activeCall);
  const startCallRef = useRef(null);
  startCallRef.current = callSession.startCall;
  const startIncomingCallRef = useRef(null);
  startIncomingCallRef.current = callSession.startIncomingCall;
  const callFromChatEnabledRef = useRef(true);

  const handleDownloadTinyModel = useCallback(async (modelEntryOrUrl) => {
    if (!window.LocalTinyAI) return;
    const isStr = typeof modelEntryOrUrl === 'string';
    const busyKey = isStr ? '__custom__' : modelEntryOrUrl.id;
    setTinyError('');
    setTinyDownloadingId(busyKey);
    setTinyDownloadProgress({ loaded: 0, total: 0, percent: 0, stage: 'downloading' });
    try {
      const res = await window.LocalTinyAI.downloadAndLoadModel(modelEntryOrUrl, (p) => setTinyDownloadProgress(p));
      await refreshTinyCache();
      setMode('tiny_local');
      setTempMode('tiny_local');
      localStorage.setItem('mode', 'tiny_local');
      setLastActiveModeLabel(`Tiny AI · ${res.name}`);
      showToast(`Loaded offline: ${res.name}`);
    } catch (err) {
      if (err && err.name === 'AbortError') {
        setTinyError('Download cancelled.');
      } else {
        setTinyError(err?.message || 'Failed to download/load model');
      }
    } finally {
      setTinyDownloadingId('');
      setTinyDownloadProgress(null);
    }
  }, [refreshTinyCache, showToast]);

  const handleLoadLocalTinyFile = useCallback(async (file) => {
    if (!window.LocalTinyAI) return;
    setTinyError('');
    setTinyDownloadingId('__file__');
    setTinyDownloadProgress({ loaded: file.size, total: file.size, percent: 100, stage: 'loading' });
    try {
      const res = await window.LocalTinyAI.loadLocalGgufFile(file, (p) => setTinyDownloadProgress(p));
      await refreshTinyCache();
      setMode('tiny_local');
      setTempMode('tiny_local');
      localStorage.setItem('mode', 'tiny_local');
      setLastActiveModeLabel(`Tiny AI · ${res.name}`);
      showToast(`Loaded local file: ${res.name}`);
    } catch (err) {
      setTinyError(err?.message || 'Failed to load .gguf file');
    } finally {
      setTinyDownloadingId('');
      setTinyDownloadProgress(null);
    }
  }, [refreshTinyCache, showToast]);

  const handleDeleteTinyModel = useCallback(async (url) => {
    if (!window.LocalTinyAI) return;
    try {
      await window.LocalTinyAI.deleteCachedModel(url);
      await refreshTinyCache();
      showToast('Cached tiny model removed');
    } catch (err) {
      setTinyError(err?.message || 'Could not remove cached model');
    }
  }, [refreshTinyCache, showToast]);

  const handleDownloadTinyTtsVoice = useCallback(async (voiceEntry) => {
    if (!window.LocalTinyTTS) return;
    setTtsError('');
    setTtsDownloadingId(voiceEntry.id);
    setTtsDownloadProgress({ loaded: 0, total: 0, percent: 0, stage: 'downloading' });
    try {
      const res = await window.LocalTinyTTS.downloadAndLoadVoice(voiceEntry, (p) => setTtsDownloadProgress(p));
      await refreshTinyTtsCache();
      setTtsEnabled(true);
      showToast(`Offline voice active: ${res.name}`);
    } catch (err) {
      if (err && err.name === 'AbortError') {
        setTtsError('Voice download cancelled.');
      } else {
        setTtsError(err?.message || 'Failed to download/load offline voice');
      }
    } finally {
      setTtsDownloadingId('');
      setTtsDownloadProgress(null);
    }
  }, [refreshTinyTtsCache, showToast]);

  const handleDeleteTinyTtsVoice = useCallback(async (voiceId) => {
    if (!window.LocalTinyTTS) return;
    try {
      await window.LocalTinyTTS.deleteCachedVoice(voiceId);
      await refreshTinyTtsCache();
      showToast('Cached offline voice removed');
    } catch (err) {
      setTtsError(err?.message || 'Could not remove cached voice');
    }
  }, [refreshTinyTtsCache, showToast]);

  const handleTestTinyTtsVoice = useCallback(() => {
    if (!window.LocalTinyTTS) return;
    const spk = (companionName || '').trim() || (currentGenderMode === 'boyfriend' ? 'Leo' : 'Sofia');
    const sample = currentGenderMode === 'boyfriend'
      ? `Heyy, main ${spk} hoon! Tum kaisi ho, aaj ka din kaisa raha?`
      : `Heyy, main ${spk} hoon! Tum kaise ho, let us talk offline together.`;
    window.LocalTinyTTS.speak(sample, {
      onError: (e) => setTtsError(e?.message || 'Voice synthesis failed'),
    });
  }, [currentGenderMode, companionName]);

  const handleSendMessage = useCallback(async (textToSend, customType = 'text', customMedia = null, callOpts = {}) => {
    if (isSendingRef.current) return;
    const text = (textToSend !== undefined ? textToSend : inputValue).trim();
    if (!text && !customMedia) return;
    isSendingRef.current = true;
    if (customType === 'text' || customType === 'image') setInputValue('');
    setShowScrollBottom(false);

    const newUserMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      type: customType,
      mediaUrl: customMedia,
      timestamp: new Date(),
      duration: customType === 'voice' ? '0:04' : null,
    };

    const historyBefore = [...messages];
    setMessages((prev) => [...prev, newUserMessage]);
    setIsTyping(true);
    if (recordUserActivityRef.current) recordUserActivityRef.current();

    try {
      let responseText = '';
      let companionType = 'text';
      let companionMedia = null;

      // Prepare vision fields for backend / direct provider
      const isVideoCall = !!callOpts.isVideoCall;
      const imageBase64 = callOpts.imageBase64 || (customType === 'image' ? customMedia : null);
      const images = callOpts.images || null;
      const hasImage = !!(imageBase64 || (images && images.length));
      const directCallOpts = hasImage ? { ...callOpts, imageBase64, images, rawUserText: text } : callOpts;
      const visionPromptText = hasImage && !isVideoCall
        ? (text
          ? `[Partner shared an image with a question or caption. Look closely at the image and answer their message accurately and naturally in character, matching their language (English or Roman Hinglish), in 1-3 short sentences.] ${text}`
          : `[Partner sent ONLY an image with no caption or question. Look closely at the image—what is in it, the vibe, objects, text, food, outfit, selfie, scenery, meme, etc.—and decode it like an attentive partner. React naturally based on what you see: a specific compliment, curious observation, playful tease, or natural counter-question tied to a real detail in the image. 1-2 short sentences, zero generic filler like 'nice pic'.]`)
        : text;
      const visionUnavailableReply = () => (
        (!text || isHinglishTextClient(text))
          ? 'Yaar, is photo ko dekh kar reply karne ke liye Settings me ek vision provider (NVIDIA / OpenRouter / Groq) connect kar do — abhi image read nahi ho pa rahi.'
          : "I can't read this photo right now—connect a vision provider (NVIDIA, OpenRouter, or Groq) in Settings so I can see and answer properly."
      );

      if (customType === 'text' && callFromChatEnabledRef.current && !isCallActiveRef.current && typeof isDirectCallRequest === 'function' && isDirectCallRequest(text)) {
        const quickLine = currentGenderMode === 'boyfriend'
          ? 'Lo call laga raha hoon! Pick up 📞'
          : 'Lo call laga rahi hoon! Pick up 📞';
        const callMsgId = `a-${Date.now() + 1}`;
        setMessages((prev) => [
          ...prev,
          { id: callMsgId, role: 'ai', text: quickLine, type: 'text', timestamp: new Date() },
        ]);
        setIsTyping(false);
        spokenTurnRef.current = false;
        setTimeout(() => {
          if (startCallRef.current && !isCallActiveRef.current) {
            startCallRef.current('Voice', { reason: 'chat_request', shortRing: true });
          }
        }, 500);
        return;
      }

      if (mode === 'backend') {
        try {
          const cfg = getActiveProviderConfig();
          const res = await fetchWithTimeout(`${backendUrl}/chat`, {
            method: 'POST',
            headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({
              message: text,
              mod: currentMod,
              gender_mode: currentGenderMode,
              api_provider: apiProvider,
              model: cfg.model,
              thinking_mode: thinkingMode,
              response_style: responseStyle,
              mood_state: (MOOD_STATES[moodVal] && MOOD_STATES[moodVal].label) || 'Cozy',
              user_name: userName || 'User',
              face_emotion: ferResult ? { emotion: ferResult.emotion, confidence: ferResult.confidence } : null,
              is_video_call: isVideoCall,
              image_base64: imageBase64,
              images: images,
            }),
          }, 45000);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          responseText = data.response;
          setLastActiveModeLabel(data.mode === 'vision-unavailable' ? 'Vision Needed' : `Server · ${data.mode}`);
          await fetchBackendState(backendUrl);
        } catch (err) {
          if (hasImage && getActiveProviderConfig().id === 'pollinations') {
            responseText = visionUnavailableReply();
            setLastActiveModeLabel('Vision Needed');
          } else {
            try {
              let usedMeta = null;
              responseText = await callDirectCloudProvider(visionPromptText, historyBefore, Object.assign({}, directCallOpts, { onMeta: (m) => { usedMeta = m; } }));
              setLastActiveModeLabel(usedMeta ? `Direct · ${usedMeta.provider}${usedMeta.failover ? ' (failover)' : ''}` : `Direct · ${getActiveProviderConfig().name}`);
              updateLocalMetrics(detectLocalIntent(text));
            } catch (directErr) {
              const cls = classifyApiError(directErr, getActiveProviderConfig().name);
              if (cls.kind === 'auth' || cls.kind === 'rate_limit') showToast(cls.message);
              if (hasImage) {
                responseText = visionUnavailableReply();
                setLastActiveModeLabel('Vision Needed');
              } else {
                const local = computeLocalResponse(text);
                responseText = local.response;
                setLastActiveModeLabel('Offline Fallback');
                updateLocalMetrics(local.intent);
              }
            }
          }
        }
      } else if (hasImage && mode !== 'direct') {
        responseText = visionUnavailableReply();
        setLastActiveModeLabel('Vision Needed');
      } else if (mode === 'tiny_local') {
        try {
          responseText = await callTinyLocalAI(text, historyBefore);
          const curStatus = window.LocalTinyAI ? window.LocalTinyAI.getStatus() : tinyAiStatus;
          setLastActiveModeLabel(`Tiny AI · ${curStatus?.name || 'Local'}`);
          updateLocalMetrics(detectLocalIntent(text));
        } catch (tinyErr) {
          const local = computeLocalResponse(text);
          responseText = local.response;
          setLastActiveModeLabel('Offline Rules');
          updateLocalMetrics(local.intent);
          showToast('Download a 10M–500M model in Tiny AI Manager first');
        }
      } else if (mode === 'direct') {
        if (hasImage && getActiveProviderConfig().id === 'pollinations') {
          responseText = visionUnavailableReply();
          setLastActiveModeLabel('Vision Needed');
        } else {
          try {
            let usedMeta = null;
            responseText = await callDirectCloudProvider(visionPromptText, historyBefore, Object.assign({}, directCallOpts, { onMeta: (m) => { usedMeta = m; } }));
            setLastActiveModeLabel(usedMeta ? `Direct · ${usedMeta.provider}${usedMeta.failover ? ' (failover)' : ''}` : `Direct · ${getActiveProviderConfig().name}`);
            updateLocalMetrics(detectLocalIntent(text));
          } catch (err) {
            const cls = classifyApiError(err, getActiveProviderConfig().name);
            if (cls.kind === 'auth' || cls.kind === 'rate_limit') showToast(cls.message);
            if (hasImage) {
              responseText = visionUnavailableReply();
              setLastActiveModeLabel('Vision Needed');
            } else {
              const local = computeLocalResponse(text);
              responseText = local.response;
              setLastActiveModeLabel('Offline Fallback');
              updateLocalMetrics(local.intent);
            }
          }
        }
      } else {
        const local = computeLocalResponse(text);
        responseText = local.response;
        setLastActiveModeLabel('Offline');
        updateLocalMetrics(local.intent);
      }

      const companionMsgId = `a-${Date.now() + 1}`;
      setMessages((prev) => [
        ...prev,
        { id: companionMsgId, role: 'ai', text: companionType === 'text' ? '' : responseText, type: companionType, mediaUrl: companionMedia, timestamp: new Date() },
      ]);
      setIsTyping(false);
      setMascotEvent({ id: Date.now(), type: 'smile' });

      if (mode === 'backend') {
        fetchBrainStatus(backendUrl);
      } else if (customType === 'text') {
        IdleBrainEngine.recordEpisode({
          userText: text,
          aiReply: responseText,
          intent: detectLocalIntent(text),
          mod: currentMod,
          gender: currentGenderMode,
        });
        setBrainStatus(IdleBrainEngine.getStatus());
      }

      if (companionType === 'text') {
        const shouldSpeak = spokenTurnRef.current;
        spokenTurnRef.current = false;
        simulateTypewriter(responseText, companionMsgId);
        speakText(responseText, shouldSpeak);
        if (notifyIncomingRef.current) notifyIncomingRef.current(responseText, false);
      } else {
        spokenTurnRef.current = false;
      }
    } catch (e) {
      spokenTurnRef.current = false;
      setIsTyping(false);
    } finally {
      isSendingRef.current = false;
    }
  }, [inputValue, messages, mode, backendUrl, currentMod, currentGenderMode, apiProvider, thinkingMode, userName, ferResult, tinyAiStatus, responseStyle, moodVal, getAuthHeaders, getActiveProviderConfig, fetchBackendState, fetchBrainStatus, callDirectCloudProvider, callTinyLocalAI, updateLocalMetrics, computeLocalResponse, simulateTypewriter, speakText, showToast]);

  const handleSendMessageRef = useRef(null);
  const recordUserActivityRef = useRef(null);
  const notifyIncomingRef = useRef(null);
  handleSendMessageRef.current = handleSendMessage;

  const notifications = useSofiaNotifications({
    companionName,
    currentGenderMode,
    currentMod,
    delhiRoutine,
    isCallActiveRef,
    onProactiveMessage: useCallback((msgText, meta = {}) => {
      const clean = (msgText || '').trim();
      if (!clean) return;
      const ts = meta && meta.ts ? new Date(meta.ts) : new Date();
      setMessages((prev) => [
        ...prev,
        {
          id: `pro-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'ai',
          text: clean,
          type: 'text',
          timestamp: Number.isNaN(ts.getTime()) ? new Date() : ts,
        },
      ]);
      setMascotEvent({ id: Date.now(), type: delhiRoutine && (delhiRoutine.isSleeping || delhiRoutine.isSleepy) ? 'sleep' : 'wave' });
    }, [delhiRoutine]),
    onNativeDirectReply: useCallback((replyText) => {
      const clean = (replyText || '').trim();
      if (clean && handleSendMessageRef.current) {
        handleSendMessageRef.current(clean, 'text');
      }
    }, []),
    onIncomingCall: useCallback((callMeta = {}) => {
      if (startIncomingCallRef.current && !isCallActiveRef.current) {
        startIncomingCallRef.current({
          kind: 'Voice',
          reason: callMeta.reason || 'Just wanted to talk',
          autoAnswer: Boolean(callMeta.autoAnswer),
          source: callMeta.source || 'auto',
        });
      }
    }, []),
    onMissedCallEvent: useCallback((ev = {}) => {
      appendCallLogMessage({
        kind: ev.kind || 'Voice',
        status: 'missed',
        duration: 0,
        direction: 'incoming',
        reason: ev.reason || 'Check-in call',
        ts: ev.ts || null,
      });
    }, [appendCallLogMessage]),
    onErrorToast: showToast,
  });
  callFromChatEnabledRef.current = Boolean(notifications.prefs && notifications.prefs.callFromChatEnabled);
  recordUserActivityRef.current = notifications.recordUserActivity;
  notifyIncomingRef.current = notifications.notifyIncoming;

  const webRtcCall = useWebRtcCall({
    backendUrl,
    authToken,
    onErrorToast: showToast,
  });

  const chatDictation = useChatDictation({
    speechLang: callSession.speechLang,
    onFinalTranscript: useCallback((spokenText) => {
      spokenTurnRef.current = true;
      handleSendMessage(spokenText, 'text');
    }, [handleSendMessage]),
    onErrorToast: showToast,
  });

  useEffect(() => {
    if (callSession.activeCall) chatDictation.stopDictation();
  }, [callSession.activeCall, chatDictation.stopDictation]);

  // Android hardware / gesture back closes overlays & drawer instead of exiting app
  useEffect(() => {
    window.__onAndroidBackPress = () => {
      if (activeLightboxImage) { setActiveLightboxImage(null); return true; }
      if (showEmojiPicker) { setShowEmojiPicker(false); return true; }
      if (webRtcCall.rtcActive) { webRtcCall.endRtcCall(); setShowWebRtcModal(false); return true; }
      if (callSession.activeCall) { callSession.endCall(); return true; }
      if (showWebRtcModal) { setShowWebRtcModal(false); return true; }
      if (showSettingsModal) { setShowSettingsModal(false); return true; }
      if (showEditProfile) { setShowEditProfile(false); return true; }
      if (showGiftModal) { setShowGiftModal(false); return true; }
      if (showFerModal) { setShowFerModal(false); return true; }
      if (showTinyAiModal) { setShowTinyAiModal(false); return true; }
      if (showTinyTtsModal) { setShowTinyTtsModal(false); return true; }
      if (showMascotGallery) { setShowMascotGallery(false); return true; }
      if (sidebarOpen) { setSidebarOpen(false); return true; }
      return false;
    };
    return () => { delete window.__onAndroidBackPress; };
  }, [
    activeLightboxImage, showEmojiPicker, webRtcCall, callSession,
    showWebRtcModal, showSettingsModal, showEditProfile, showGiftModal,
    showFerModal, showTinyAiModal, showTinyTtsModal, showMascotGallery, sidebarOpen,
  ]);

  const handleSendGift = useCallback(async (gift) => {
    setShowGiftModal(false);
    const giftLinesGf = {
      ring: 'Arre Promise Ring?! Sach me dil jeet liya tumne 🥺❤️',
      rose: 'Oye laal gulaab! Mere liye? Blush aa gaya yaar 🌹',
      flower: 'Aww kitna pyaara phool hai, desk pe rakhti hoon 🌸',
      chocolate: 'Chocolates! Meri kamzori jaante ho na tum 🍫',
      teddy: 'Itna cute teddy! Ab raat ko ise pakad ke soungi 🧸',
      letter: 'Love note? Rukho abhi dil thaam ke padhti hoon 💌',
      heart: 'Aww itna pyaar bheja hai, return me tight hug lo 💖',
      moon: 'Chaand hi bhej diya mere liye? Kitne filmy ho yaar 🌙',
      star: 'Taara tod laaye? Ab toh poori wish maangungi ⭐',
      crystal: 'So pretty! Chamak raha hai ekdum tumhari tarah 💎',
    };
    const giftLinesBf = {
      ring: 'Arre Promise Ring?! Dil bhar aaya yaar, hamesha saath rahunga 🥺❤️',
      rose: 'Mere liye rose? Madam aaj bade romantic mood me ho 🌹',
      flower: 'Aww so sweet! Side me rakh leta hoon smile ke saath 🌸',
      chocolate: 'Chocolates! Best surprise ever, share karenge okay 🍫',
      teddy: 'Cute teddy yaar, smile nahi ruk rahi ab 🧸',
      letter: 'Love note? Save karke rakhunga hamesha 💌',
      heart: 'Itna pyaar! Aaj toh poora din ban gaya mera 💖',
      moon: 'Chaand hi bhej diya? Kitni cute ho tum 🌙',
      star: 'Star bhej diya! Ab bas tumhari ek smile chahiye ⭐',
      crystal: 'Whoa shiny! Bahut pasand aaya 💎',
    };
    const map = currentGenderMode === 'boyfriend' ? giftLinesBf : giftLinesGf;
    let reply = `${gift.emoji} ${map[gift.id] || 'Arre ye mere liye?! Sach me dil khush kar diya 🥺❤️'}`;
    if (giftNote.trim()) reply += ` "${giftNote.trim()}"`;

    if (mode === 'backend') {
      try {
        const res = await fetch(`${backendUrl}/gift`, {
          method: 'POST',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ gift_type: gift.id, message: giftNote.trim() }),
        });
        if (res.ok) {
          const data = await res.json();
          reply = data.response;
          await fetchBackendState(backendUrl);
        }
      } catch (e) { updateLocalMetrics('gift', gift.points); }
    } else {
      updateLocalMetrics('gift', gift.points);
    }

    setGiftNote('');
    setMessages((prev) => [
      ...prev,
      { id: `gu-${Date.now()}`, role: 'user', text: `Sent a gift: ${gift.emoji} ${gift.label}`, type: 'text', timestamp: new Date() },
      { id: `ga-${Date.now() + 1}`, role: 'ai', text: reply, type: 'text', timestamp: new Date() },
    ]);
    showToast(`${gift.emoji} ${gift.label} sent (+${gift.points} pts)`);
    speakText(reply);
    setMascotEvent({ id: Date.now(), type: 'flying_kiss', text: `Thank you for ${gift.emoji}!` });
  }, [giftNote, currentGenderMode, mode, backendUrl, getAuthHeaders, fetchBackendState, updateLocalMetrics, speakText, showToast]);

  const stopCamera = useCallback(() => {
    camSeqRef.current += 1;
    setLiveScanActive(false);
    ferEmaRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => {
        try { t.stop(); } catch (e) {}
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      try { videoRef.current.srcObject = null; } catch (e) {}
    }
    setCameraActive(false);
  }, []);

  const startCamera = useCallback(async (facingOverride) => {
    setFerError('');
    const seq = ++camSeqRef.current;
    const facing = typeof facingOverride === 'string' ? facingOverride : cameraFacing;
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setFerError('Live camera unavailable here — tap Snap Photo or Upload Selfie below.');
        return;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
        streamRef.current = null;
      }
      const attempts = [
        { video: { facingMode: { ideal: facing }, width: { ideal: 480 }, height: { ideal: 480 } }, audio: false },
        { video: { facingMode: facing }, audio: false },
        { video: true, audio: false },
      ];
      let stream = null;
      let lastErr = null;
      for (const constraints of attempts) {
        try {
          stream = await navigator.mediaDevices.getUserMedia(constraints);
          if (stream) break;
        } catch (err) {
          lastErr = err;
        }
      }
      if (!stream) throw lastErr || new Error('Could not open camera');
      if (seq !== camSeqRef.current || !ferModalOpenRef.current) {
        stream.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
        return;
      }
      ferEmaRef.current = null;
      streamRef.current = stream;
      setCameraActive(true);
    } catch (err) {
      if (seq !== camSeqRef.current) return;
      const msg = err && err.name === 'NotAllowedError'
        ? 'Camera permission denied — tap Snap Photo or Upload Selfie below.'
        : 'Camera unavailable on this device — tap Snap Photo or Upload Selfie below.';
      setFerError(msg);
    }
  }, [cameraFacing]);

  useEffect(() => {
    if (!cameraActive || !streamRef.current) return;
    const v = videoRef.current;
    if (!v) return;
    if (v.srcObject !== streamRef.current) {
      v.srcObject = streamRef.current;
    }
    const playNow = () => { v.play().catch(() => {}); };
    v.onloadedmetadata = playNow;
    playNow();
  }, [cameraActive]);

  const toggleCameraFacing = useCallback(() => {
    const next = cameraFacing === 'user' ? 'environment' : 'user';
    setCameraFacing(next);
    if (cameraActive) startCamera(next);
  }, [cameraFacing, cameraActive, startCamera]);

  const analyzeFerFromSource = useCallback(async (dataUrlOrVideo, isVideo = false, options = {}) => {
    const silent = !!options.silent;
    if (!silent) setFerBusy(true);
    setFerError('');
    try {
      let result = null;
      if (isVideo) {
        const videoEl = videoRef.current;
        if (!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth) {
          if (silent) return;
          throw new Error('Camera warming up — wait 1 second and tap Capture again.');
        }
        if (window.FEREngine) {
          const model = await window.FEREngine.loadWeights('models/fer_weights.json');
          result = window.FEREngine.predictMultiView
            ? await window.FEREngine.predictMultiView(videoEl, model, { includePreview: !silent, includePixels: !silent && mode === 'backend' })
            : window.FEREngine.predictGrayscale48(window.FEREngine.imageElementToGrayscale48(videoEl), model);
        }
        if (silent && result && result.probabilities) {
          const prev = ferEmaRef.current;
          const smoothed = {};
          let bestLbl = result.emotion;
          let bestVal = -1;
          Object.keys(result.probabilities).forEach((lbl) => {
            const cur = result.probabilities[lbl] || 0;
            const val = prev ? (0.55 * (prev[lbl] || 0) + 0.45 * cur) : cur;
            smoothed[lbl] = Number(val.toFixed(4));
            if (val > bestVal) { bestVal = val; bestLbl = lbl; }
          });
          ferEmaRef.current = smoothed;
          result = {
            ...result,
            emotion: bestLbl,
            emoji: (window.FEREngine && window.FEREngine.FER_EMOJIS && window.FEREngine.FER_EMOJIS[bestLbl]) || result.emoji,
            confidence: Number(bestVal.toFixed(4)),
            probabilities: smoothed,
          };
        } else if (!silent) {
          const c = document.createElement('canvas');
          c.width = 240;
          c.height = 240;
          const vW = videoEl.videoWidth;
          const vH = videoEl.videoHeight;
          const side = Math.min(vW, vH);
          const ctx = c.getContext('2d');
          if (cameraFacing === 'user') {
            ctx.translate(240, 0);
            ctx.scale(-1, 1);
          }
          ctx.drawImage(videoEl, (vW - side) / 2, (vH - side) / 2, side, side, 0, 0, 240, 240);
          setFerPreviewUrl(c.toDataURL('image/jpeg', 0.85));
        }
      } else if (typeof dataUrlOrVideo === 'string') {
        setFerPreviewUrl(dataUrlOrVideo);
        if (window.FEREngine) {
          result = await window.FEREngine.predictFromDataUrl(dataUrlOrVideo, 'models/fer_weights.json', { includePixels: !silent && mode === 'backend' });
        } else if (mode === 'backend') {
          const res = await fetch(`${backendUrl}/emotion/fer`, {
            method: 'POST',
            headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({ image_base64: dataUrlOrVideo, apply_to_state: true }),
          });
          if (res.ok) result = await res.json();
        }
      }
      if (!result) throw new Error('FER weights not available');
      setFerResult(result);
      if (result.emotion === 'happy') setMoodVal(2);
      else if (result.emotion === 'sad' || result.emotion === 'tired') setMoodVal(3);
      else if (result.emotion === 'surprised') setMoodVal(1);
      else setMoodVal(0);

      if (!silent && mode === 'backend') {
        const ferPayload = result.pixels
          ? { pixels: result.pixels, apply_to_state: true }
          : (typeof dataUrlOrVideo === 'string' ? { image_base64: dataUrlOrVideo, apply_to_state: true } : null);
        if (ferPayload) {
          fetch(`${backendUrl}/emotion/fer`, {
            method: 'POST',
            headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify(ferPayload),
          }).catch(() => {});
        }
      }
    } catch (err) {
      if (!silent) setFerError(err.message || 'FER analysis failed');
    } finally {
      if (!silent) setFerBusy(false);
    }
  }, [mode, backendUrl, cameraFacing]);

  useEffect(() => {
    if (!showFerModal || !cameraActive || !liveScanActive) return;
    let cancelled = false;
    let timerId = null;
    const tick = async () => {
      if (cancelled) return;
      await analyzeFerFromSource(null, true, { silent: true });
      if (!cancelled) timerId = setTimeout(tick, 900);
    };
    tick();
    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [showFerModal, cameraActive, liveScanActive, analyzeFerFromSource]);

  const clearFerScan = useCallback(() => {
    ferEmaRef.current = null;
    setFerResult(null);
    setFerPreviewUrl('');
    setFerError('');
  }, []);

  const testProviderConnection = useCallback(async () => {
    setApiTestStatus({ loading: true, ok: null, msg: 'Testing connection...' });
    const def = FREE_PROVIDERS[tempApiProvider];
    try {
      const modelMap = { pollinations: tempPollinationsModel, groq: tempGroqModel, openrouter: tempOpenrouterModel, opencode_zen: tempOpencodeZenModel, nvidia: tempNvidiaModel };
      const keyMap = { pollinations: '', groq: tempGroqKey, openrouter: tempOpenrouterKey, opencode_zen: tempOpencodeZenKey, nvidia: tempNvidiaKey };
      const key = (keyMap[def.id] || '').trim();
      if (def.requiresKey && !key && tempMode === 'direct') {
        setApiTestStatus({ loading: false, ok: false, msg: `Enter your ${def.name} API key first.` });
        return;
      }
      const testBody = { model: modelMap[def.id], messages: [{ role: 'user', content: 'Say OK in 2 words.' }], max_tokens: 120 };
      if (def.id === 'nvidia' && /nemotron-3|reasoning|qwen4/i.test(modelMap[def.id] || '')) {
        testBody.chat_template_kwargs = { enable_thinking: false };
      }
      const testOpts = { timeoutMs: 20000, maxRetries: 1 };
      if (tempMode === 'backend') {
        const res = await fetchWithTimeout(`${tempBackendUrl}/health`, {}, 15000);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const h = await res.json();
        const provRes = await fetchWithTimeout(`${tempBackendUrl}/providers`, { headers: getAuthHeaders({}, tempAuthToken) }, 15000);
        if (provRes.status === 401 || provRes.status === 403) {
          throw new Error('Server requires valid APP_AUTH_TOKEN');
        }
        const serverHasKey = provRes.ok ? !!((await provRes.json())?.configured?.[def.id]) : false;
        if (def.requiresKey && !key && !serverHasKey) {
          setApiTestStatus({ loading: false, ok: true, msg: `Server OK, but enter ${def.name} API key or save it in .env.` });
        } else if (def.id === 'nvidia') {
          const data = await postProviderRequest(def, key, testBody, tempBackendUrl, tempAuthToken, testOpts);
          const reply = (data?.choices?.[0]?.message?.content || data?.choices?.[0]?.message?.reasoning || 'OK').slice(0, 48);
          recordProviderHealth(def.id, true, 200);
          setApiTestStatus({ loading: false, ok: true, msg: `${def.name} OK: "${reply}"` });
        } else {
          recordProviderHealth(def.id, true, 200);
          setApiTestStatus({ loading: false, ok: true, msg: `Connected (${h.provider}, FER ${h.fer_ready ? 'ready' : 'off'})` });
        }
      } else {
        const data = await postProviderRequest(def, key, testBody, tempBackendUrl, tempAuthToken, testOpts);
        const reply = (data?.choices?.[0]?.message?.content || data?.choices?.[0]?.message?.reasoning || 'OK').slice(0, 48);
        recordProviderHealth(def.id, true, 200);
        setApiTestStatus({ loading: false, ok: true, msg: `${def.name} OK: "${reply}"` });
      }
    } catch (err) {
      const cls = classifyApiError(err, def ? def.name : 'API');
      setApiTestStatus({ loading: false, ok: false, msg: `Error: ${cls.message}` });
    }
  }, [tempApiProvider, tempPollinationsModel, tempGroqModel, tempOpenrouterModel, tempOpencodeZenModel, tempNvidiaModel, tempGroqKey, tempOpenrouterKey, tempOpencodeZenKey, tempNvidiaKey, tempMode, tempBackendUrl, tempAuthToken, postProviderRequest, getAuthHeaders, recordProviderHealth]);

  const saveSettings = useCallback(async () => {
    setBackendUrl(tempBackendUrl);
    setAuthToken(tempAuthToken);
    setApiProvider(tempApiProvider);
    setThinkingMode(tempThinkingMode);
    setPollinationsModel(tempPollinationsModel);
    setGroqKey(tempGroqKey);
    setGroqModel(tempGroqModel);
    setOpenrouterKey(tempOpenrouterKey);
    setOpenrouterModel(tempOpenrouterModel);
    setOpencodeZenKey(tempOpencodeZenKey);
    setOpencodeZenModel(tempOpencodeZenModel);
    setNvidiaKey(tempNvidiaKey);
    setNvidiaModel(tempNvidiaModel);
    setMode(tempMode);
    setTheme(tempTheme);

    localStorage.setItem('backendUrl', tempBackendUrl);
    localStorage.setItem('appAuthToken', tempAuthToken);
    localStorage.setItem('apiProvider', tempApiProvider);
    localStorage.setItem('apiProviderUserSet', '1');
    localStorage.setItem('thinkingMode', tempThinkingMode ? 'true' : 'false');
    localStorage.setItem('pollinationsModel', tempPollinationsModel);
    localStorage.setItem('groqKey', tempGroqKey);
    localStorage.setItem('groqModel', tempGroqModel);
    localStorage.setItem('openrouterKey', tempOpenrouterKey);
    localStorage.setItem('openrouterModel', tempOpenrouterModel);
    localStorage.setItem('opencodeZenKey', tempOpencodeZenKey);
    localStorage.setItem('opencodeZenModel', tempOpencodeZenModel);
    localStorage.setItem('nvidiaKey', tempNvidiaKey);
    localStorage.setItem('nvidiaModel', tempNvidiaModel);
    localStorage.setItem('mode', tempMode);
    localStorage.setItem('theme', tempTheme);

    if (tempMode === 'backend') {
      try {
        await fetch(`${tempBackendUrl}/settings`, {
          method: 'POST',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }, tempAuthToken),
          body: JSON.stringify({
            mod: currentMod,
            gender_mode: currentGenderMode,
            api_provider: tempApiProvider,
            thinking_mode: tempThinkingMode,
            pollinations_model: tempPollinationsModel,
            groq_key: tempGroqKey.trim(),
            groq_model: tempGroqModel,
            openrouter_key: tempOpenrouterKey.trim(),
            openrouter_model: tempOpenrouterModel,
            opencode_zen_key: tempOpencodeZenKey.trim(),
            opencode_zen_model: tempOpencodeZenModel,
            nvidia_key: tempNvidiaKey.trim(),
            nvidia_model: tempNvidiaModel,
          }),
        });
        await fetchBackendState(tempBackendUrl);
        await fetchBackendProviders(tempBackendUrl);
      } catch (e) {}
    }
    if (tempMode !== 'tiny_local' && window.LocalTinyAI && window.LocalTinyAI.isLoaded()) {
      window.LocalTinyAI.unload().then(() => refreshTinyCache()).catch(() => {});
    }
    setShowSettingsModal(false);
    showToast('Settings saved');
  }, [tempBackendUrl, tempAuthToken, tempApiProvider, tempThinkingMode, tempPollinationsModel, tempGroqKey, tempGroqModel, tempOpenrouterKey, tempOpenrouterModel, tempOpencodeZenKey, tempOpencodeZenModel, tempNvidiaKey, tempNvidiaModel, tempMode, tempTheme, currentMod, currentGenderMode, fetchBackendState, fetchBackendProviders, showToast]);

  const saveEditProfile = useCallback(async () => {
    const cleanPartnerName = (tempCompanionName || '').trim() || 'Sofia';
    const cleanPartnerBio = (tempCompanionBio || '').trim();
    const cleanUserName = (tempUserName || '').trim();
    const cleanUserBio = (tempUserBio || '').trim();
    const cleanAvatar = tempCompanionAvatar || 'sofia_icon.png';

    setUserName(cleanUserName);
    setUserBio(cleanUserBio);
    setCompanionName(cleanPartnerName);
    setCompanionBio(cleanPartnerBio);
    setCompanionAvatar(cleanAvatar);

    let storageOk = true;
    try {
      localStorage.setItem('userName', cleanUserName);
      localStorage.setItem('userBio', cleanUserBio);
      localStorage.setItem('companionName', cleanPartnerName);
      localStorage.setItem('companionBio', cleanPartnerBio);
      localStorage.setItem('companionAvatar', cleanAvatar);
    } catch (e) {
      storageOk = false;
      try {
        localStorage.setItem('companionAvatar', 'sofia_icon.png');
      } catch (inner) {}
    }

    syncDynamicAppIdentity(cleanPartnerName, cleanAvatar);

    if (mode === 'backend') {
      try {
        await fetch(`${backendUrl}/profile/me`, {
          method: 'PUT',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ user_name: cleanUserName, bio: cleanUserBio }),
        });
        await fetch(`${backendUrl}/profile/companion`, {
          method: 'PUT',
          headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ name: cleanPartnerName, bio: cleanPartnerBio, avatar: cleanAvatar }),
        });
      } catch (e) {}
    }

    setShowEditProfile(false);
    showToast(storageOk ? `Updated identity to ${cleanPartnerName}` : 'Profile updated (photo too large for local storage)');
  }, [tempUserName, tempUserBio, tempCompanionName, tempCompanionBio, tempCompanionAvatar, mode, backendUrl, showToast]);

  const handleReset = useCallback(async () => {
    if (!window.confirm('Reset conversation and bond progress?')) return;
    Object.values(typingIntervals.current).forEach((id) => clearInterval(id));
    typingIntervals.current = {};
    if (mode === 'backend') {
      try { await fetch(`${backendUrl}/reset`, { method: 'POST', headers: getAuthHeaders() }); } catch (e) {}
    }
    const blank = { affection: 0, level: 1, xp: 0, streak: 1, messagesCount: 0, achievements: [] };
    seenAchievementsRef.current = new Set();
    setLocalState(blank);
    setFerResult(null);
    setFerPreviewUrl('');
    const defaultMems = ['Masala chai', 'Late-night drives'];
    setMemories(defaultMems);
    localStorage.setItem('userMemories', JSON.stringify(defaultMems));
    setMessages([]);
    localStorage.removeItem('localChatHistory');
    localStorage.setItem('localState', JSON.stringify(blank));
    setBrainStatus(IdleBrainEngine.forgetAll());
    if (mode === 'backend') {
      fetchProfile(backendUrl);
      fetchBackendState(backendUrl);
      fetchBrainStatus(backendUrl);
    }
    showToast('Conversation reset');
  }, [mode, backendUrl, showToast, fetchProfile, fetchBackendState]);

  const intimacyInfo = useMemo(() => {
    const pts = localState.affection || 0;
    if (pts < 150) return { name: 'Talking / Dating', nextMin: 0, nextMax: 150, color: 'from-rose-400 to-pink-500' };
    if (pts < 500) return { name: 'Sweethearts', nextMin: 150, nextMax: 500, color: 'from-pink-500 to-rose-500' };
    if (pts < 2000) return { name: 'Dil Se Close', nextMin: 500, nextMax: 2000, color: 'from-rose-500 to-fuchsia-500' };
    return { name: 'Inseparable', nextMin: 2000, nextMax: 10000, color: 'from-purple-500 to-pink-500' };
  }, [localState.affection]);

  const intimacyProgress = useMemo(() => {
    const range = intimacyInfo.nextMax - intimacyInfo.nextMin;
    return Math.min(100, Math.max(0, ((localState.affection - intimacyInfo.nextMin) / range) * 100));
  }, [localState.affection, intimacyInfo]);

  const activeProviderCfg = FREE_PROVIDERS[apiProvider] || FREE_PROVIDERS.pollinations;
  const todayIstKey = getIstDateKey();
  const yesterdayIstKey = getIstDateKey(new Date(Date.now() - 86400000));
  const formatIstDatePill = (ts) => {
    const key = getIstDateKey(ts);
    if (key === todayIstKey) return delhiRoutine.dateLabel || 'Today';
    if (key === yesterdayIstKey) return 'Yesterday';
    const d = ts instanceof Date ? ts : new Date(ts);
    try {
      return new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short' }).format(d);
    } catch (e) {
      return key;
    }
  };

  return (
    <div className="wa-shell flex w-full overflow-hidden font-body relative">
      <ToastBanner toast={toastMsg} onDismiss={() => setToastMsg('')} />

      <div className="relative z-10 flex w-full h-full min-w-0 lg:max-w-[1600px] lg:mx-auto lg:shadow-2xl">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 lg:hidden animate-fade-in"
            style={{ backgroundColor: 'var(--color-scrim)' }}
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        <SidebarPanel
          sidebarOpen={sidebarOpen}
          onCloseSidebar={() => setSidebarOpen(false)}
          isDesktopSplit={true}
          delhiRoutine={delhiRoutine}
          onOpenGift={() => { setSidebarOpen(false); setShowGiftModal(true); }}
          mode={mode}
          lastActiveModeLabel={lastActiveModeLabel}
          companionAvatar={companionAvatar}
          companionName={companionName}
          companionBio={companionBio}
          currentGenderMode={currentGenderMode}
          onChangeGender={(g) => {
            setCurrentGenderMode(g);
            const defaultGfBio = '22 · Design student, masala chai & late-night banter ✨';
            const defaultBfBio = '23 · Music producer, late-night coffee & long drives ✨';
            const isDefaultName = !companionName || companionName === 'Sofia' || companionName === 'Leo';
            const nextName = isDefaultName ? (g === 'boyfriend' ? 'Leo' : 'Sofia') : companionName;
            const isDefaultBio = !companionBio || companionBio === defaultGfBio || companionBio === defaultBfBio;
            const nextBio = isDefaultBio ? (g === 'boyfriend' ? defaultBfBio : defaultGfBio) : companionBio;
            if (isDefaultName) {
              setCompanionName(nextName);
              localStorage.setItem('companionName', nextName);
            }
            if (isDefaultBio) {
              setCompanionBio(nextBio);
              localStorage.setItem('companionBio', nextBio);
            }
            if (mode === 'backend') {
              fetch(`${backendUrl}/settings`, {
                method: 'POST',
                headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({ gender_mode: g }),
              }).catch(() => {});
              if (isDefaultName || isDefaultBio) {
                fetch(`${backendUrl}/profile/companion`, {
                  method: 'PUT',
                  headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                  body: JSON.stringify({ name: nextName, bio: nextBio }),
                }).catch(() => {});
              }
            }
          }}
          currentMod={currentMod}
          onChangeMod={(m) => {
            setCurrentMod(m);
            if (mode === 'backend') {
              fetch(`${backendUrl}/settings`, {
                method: 'POST',
                headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({ mod: m }),
              }).catch(() => {});
            }
          }}
          moodVal={moodVal}
          onChangeMood={setMoodVal}
          ferResult={ferResult}
          intimacyInfo={intimacyInfo}
          intimacyProgress={intimacyProgress}
          localState={localState}
          memories={memories}
          onAddMemory={(tag) => setMemories((p) => (p.includes(tag) ? p : [...p, tag]))}
          onRemoveMemory={(tag) => setMemories((p) => p.filter((t) => t !== tag))}
          ttsEnabled={ttsEnabled}
          onToggleTts={() => setTtsEnabled((v) => !v)}
          responseStyle={responseStyle}
          onChangeStyle={setResponseStyle}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onOpenEditProfile={() => { setSidebarOpen(false); setShowEditProfile(true); }}
          onOpenFer={() => { setSidebarOpen(false); setShowFerModal(true); }}
          onOpenWebRtc={() => { setSidebarOpen(false); setShowWebRtcModal(true); }}
          onOpenSettings={() => { setSidebarOpen(false); setShowSettingsModal(true); }}
          onOpenTinyAi={() => { setSidebarOpen(false); setShowTinyAiModal(true); }}
          tinyAiStatus={tinyAiStatus}
          onOpenTinyTts={() => { setSidebarOpen(false); setShowTinyTtsModal(true); }}
          tinyTtsStatus={tinyTtsStatus}
          brainStatus={brainStatus}
          onConsolidateBrain={handleConsolidateBrain}
          onForgetBrain={handleForgetBrain}
          onReset={handleReset}
          mascotEnabled={mascotEnabled}
          onToggleMascot={onToggleMascot}
          mascotCharacterId={mascotCharacterId}
          onChangeMascotCharacter={onChangeMascotCharacter}
          mascotSize={mascotSize}
          onChangeMascotSize={setMascotSize}
          mascotBoredomMs={mascotBoredomMs}
          onChangeMascotBoredomMs={setMascotBoredomMs}
          customMascotImages={customMascotImages}
          mascotAutoSavedAt={mascotAutoSavedAt}
          customModelName={customModelName}
          videoCallOutfitId={videoCallOutfitId}
          onChangeVideoCallOutfit={onChangeVideoCallOutfit}
          onStartVideoCall={() => { setSidebarOpen(false); callSession.startCall('Video'); }}
          onOpenMascotGallery={() => { setSidebarOpen(false); setShowMascotGallery(true); }}
        />

        <main className="flex-1 flex flex-col h-full min-h-0 relative min-w-0">
          <TopAppBar
            sidebarOpen={sidebarOpen}
            onOpenSidebar={() => setSidebarOpen(true)}
            companionAvatar={companionAvatar}
            companionName={companionName}
            currentMod={currentMod}
            currentGenderMode={currentGenderMode}
            providerName={mode === 'tiny_local' ? (tinyAiStatus?.name || 'Tiny AI') : mode === 'local' ? 'Offline Rules' : activeProviderCfg.name}
            isTyping={isTyping}
            delhiRoutine={delhiRoutine}
            companionStatusOverride={companionStatusOverride}
            ferResult={ferResult}
            moodLabel={MOOD_STATES[moodVal].label}
            onOpenFer={() => setShowFerModal(true)}
            onOpenGift={() => setShowGiftModal(true)}
            onStartCall={callSession.startCall}
            onReceiveCall={() => callSession.startIncomingCall({ reason: 'Just wanted to hear your voice' })}
            onOpenWebRtc={() => setShowWebRtcModal(true)}
            onOpenSettings={() => setShowSettingsModal(true)}
          />

          <div className="wa-wallpaper flex-1 min-h-0 relative overflow-hidden flex flex-col">
            <div
              ref={chatContainerRef}
              role="log"
              aria-live="polite"
              aria-label="Conversation"
              onScroll={(e) => {
                const el = e.currentTarget;
                setShowScrollBottom(el.scrollHeight - el.scrollTop - el.clientHeight > 120);
              }}
              className="flex-1 min-h-0 flex flex-col overflow-y-auto overflow-x-hidden overscroll-contain px-4 sm:px-6 lg:px-10 pt-3 pb-3 space-y-1.5 w-full"
            >
              {messages.length === 0 && (
                <DateSeparatorPill label={delhiRoutine.dateLabel || 'Today'} />
              )}

              {messages.map((msg, idx) => {
                const prev = idx > 0 ? messages[idx - 1] : null;
                const dayKey = getIstDateKey(msg.timestamp);
                const prevDayKey = prev ? getIstDateKey(prev.timestamp) : '';
                const showDatePill = !prev || dayKey !== prevDayKey;
                const isConsecutive = !showDatePill && !!prev && prev.role === msg.role && new Date(msg.timestamp) - new Date(prev.timestamp) < 120000;
                return (
                  <React.Fragment key={msg.id}>
                    {showDatePill && <DateSeparatorPill label={formatIstDatePill(msg.timestamp)} />}
                    <ChatMessageBubble
                      msg={msg}
                      isConsecutive={isConsecutive}
                      companionAvatar={companionAvatar}
                      companionName={companionName}
                      userName={userName}
                      onOpenLightbox={setActiveLightboxImage}
                      onStartCall={callSession.startCall}
                    />
                  </React.Fragment>
                );
              })}

              {messages.length <= 1 && (
                <QuickStarters
                  providerName={mode === 'tiny_local' ? (tinyAiStatus?.name || 'Tiny AI') : mode === 'local' ? 'Offline Rules' : activeProviderCfg.name}
                  delhiRoutine={delhiRoutine}
                  onSelect={handleSendMessage}
                />
              )}

              {isTyping && (
                <div className="flex gap-2 items-center mt-1.5">
                  <div className="w-7 h-7 rounded-full overflow-hidden border border-black/10 dark:border-white/10 shrink-0">
                    <img
                      src={companionAvatar || 'sofia_icon.png'}
                      onError={(e) => { e.currentTarget.src = 'sofia_icon.png'; }}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="wa-bubble-in px-3.5 py-2.5 flex items-center gap-1.5" aria-label={`${companionName} is typing`}>
                    <span className="w-2 h-2 rounded-full bg-[#008069] dark:bg-[#00A884] typing-dot" />
                    <span className="w-2 h-2 rounded-full bg-[#008069] dark:bg-[#00A884] typing-dot" />
                    <span className="w-2 h-2 rounded-full bg-[#008069] dark:bg-[#00A884] typing-dot" />
                  </div>
                </div>
              )}
            </div>

            {showScrollBottom && (
              <button
                type="button"
                onClick={() => { setShowScrollBottom(false); scrollToBottom(true); }}
                aria-label="Scroll to latest message"
                className="touch-target absolute bottom-3 right-4 z-20 rounded-full bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 shadow-md flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] btn-press"
              >
                <Icon name="chevronDown" className="w-5 h-5" />
              </button>
            )}
          </div>

          <ChatComposer
            companionName={companionName}
            companionAvatar={companionAvatar}
            inputValue={inputValue}
            onChangeInput={setInputValue}
            onSend={handleSendMessage}
            isListening={chatDictation.isListening}
            listeningPartial={chatDictation.partialText}
            onToggleVoice={chatDictation.toggleDictation}
            showEmojiPicker={showEmojiPicker}
            onToggleEmojiPicker={() => setShowEmojiPicker((v) => !v)}
            onInsertEmoji={(em) => {
              setInputValue((p) => p + em);
              setShowEmojiPicker(false);
              textareaRef.current?.focus();
            }}
            onErrorToast={showToast}
            textareaRef={textareaRef}
          />
        </main>
      </div>

      {/* Floating Realistic Companion - hidden automatically during active calls */}
      <ChibiMascot
        enabled={mascotEnabled && !callSession.activeCall}
        characterId={mascotCharacterId}
        size={mascotSize}
        boredomMs={mascotBoredomMs}
        mascotEvent={mascotEvent}
        delhiRoutine={delhiRoutine}
        onWakeCompanion={handleWakeCompanion}
        customImageUrl={customMascotImages[mascotCharacterId] || ''}
        customModelUrl={customModelUrl}
        savedPos={mascotSavedPosRef.current}
        initialAction={mascotInitialActionRef.current}
        onAutoSavePos={handleAutoSaveMascotPos}
        onAutoSaveAction={handleAutoSaveMascotAction}
        onOpenGallery={() => setShowMascotGallery(true)}
      />

      <FerScannerModal
        isOpen={showFerModal}
        onClose={() => { stopCamera(); setShowFerModal(false); }}
        companionName={companionName}
        cameraActive={cameraActive}
        cameraFacing={cameraFacing}
        liveScanActive={liveScanActive}
        onToggleLiveScan={() => setLiveScanActive((v) => !v)}
        onToggleFacing={toggleCameraFacing}
        ferBusy={ferBusy}
        ferPreviewUrl={ferPreviewUrl}
        ferError={ferError}
        ferResult={ferResult}
        videoRef={videoRef}
        onStartCamera={startCamera}
        onStopCamera={stopCamera}
        onAnalyze={analyzeFerFromSource}
        onClearScan={clearFerScan}
        onSyncChat={() => {
          const emoText = `I just scanned my expression (${ferResult.emotion}). How are you feeling with me right now?`;
          stopCamera();
          setShowFerModal(false);
          handleSendMessage(emoText);
        }}
      />

      <GiftTrayModal
        isOpen={showGiftModal}
        onClose={() => setShowGiftModal(false)}
        companionName={companionName}
        giftNote={giftNote}
        onChangeGiftNote={setGiftNote}
        onSendGift={handleSendGift}
      />

      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        tempTheme={tempTheme}
        setTempTheme={setTempTheme}
        tempMode={tempMode}
        setTempMode={setTempMode}
        tempBackendUrl={tempBackendUrl}
        setTempBackendUrl={setTempBackendUrl}
        tempAuthToken={tempAuthToken}
        setTempAuthToken={setTempAuthToken}
        tempApiProvider={tempApiProvider}
        setTempApiProvider={setTempApiProvider}
        tempPollinationsModel={tempPollinationsModel}
        setTempPollinationsModel={setTempPollinationsModel}
        tempGroqKey={tempGroqKey}
        setTempGroqKey={setTempGroqKey}
        tempGroqModel={tempGroqModel}
        setTempGroqModel={setTempGroqModel}
        tempOpenrouterKey={tempOpenrouterKey}
        setTempOpenrouterKey={setTempOpenrouterKey}
        tempOpenrouterModel={tempOpenrouterModel}
        setTempOpenrouterModel={setTempOpenrouterModel}
        tempOpencodeZenKey={tempOpencodeZenKey}
        setTempOpencodeZenKey={setTempOpencodeZenKey}
        tempOpencodeZenModel={tempOpencodeZenModel}
        setTempOpencodeZenModel={setTempOpencodeZenModel}
        tempNvidiaKey={tempNvidiaKey}
        setTempNvidiaKey={setTempNvidiaKey}
        tempNvidiaModel={tempNvidiaModel}
        setTempNvidiaModel={setTempNvidiaModel}
        tempThinkingMode={tempThinkingMode}
        setTempThinkingMode={setTempThinkingMode}
        backendProvidersInfo={backendProvidersInfo}
        apiTestStatus={apiTestStatus}
        onTestConnection={testProviderConnection}
        onOpenTinyAi={() => { setShowSettingsModal(false); setShowTinyAiModal(true); }}
        tinyAiStatus={tinyAiStatus}
        onOpenTinyTts={() => { setShowSettingsModal(false); setShowTinyTtsModal(true); }}
        tinyTtsStatus={tinyTtsStatus}
        notifProps={notifications}
        onTestIncomingCall={() => callSession.startIncomingCall({ reason: 'Just wanted to hear your voice' })}
        onSave={saveSettings}
      />

      <TinyAiModal
        isOpen={showTinyAiModal}
        onClose={() => setShowTinyAiModal(false)}
        tinyAiStatus={tinyAiStatus}
        cachedModels={cachedTinyModels}
        downloadProgress={tinyDownloadProgress}
        downloadingId={tinyDownloadingId}
        tinyError={tinyError}
        onDownloadModel={handleDownloadTinyModel}
        onCancelDownload={() => { if (window.LocalTinyAI) window.LocalTinyAI.cancelActiveDownload(); }}
        onDeleteModel={handleDeleteTinyModel}
        onLoadLocalFile={handleLoadLocalTinyFile}
      />

      <TinyTtsModal
        isOpen={showTinyTtsModal}
        onClose={() => setShowTinyTtsModal(false)}
        tinyTtsStatus={tinyTtsStatus}
        cachedVoices={cachedTtsVoices}
        downloadProgress={ttsDownloadProgress}
        downloadingId={ttsDownloadingId}
        ttsError={ttsError}
        currentGenderMode={currentGenderMode}
        speechLang={callSession.speechLang}
        onDownloadVoice={handleDownloadTinyTtsVoice}
        onCancelDownload={() => { if (window.LocalTinyTTS) window.LocalTinyTTS.cancelActiveDownload(); }}
        onDeleteVoice={handleDeleteTinyTtsVoice}
        onTestVoice={handleTestTinyTtsVoice}
      />

      <EditProfileModal
        isOpen={showEditProfile}
        onClose={() => setShowEditProfile(false)}
        tempCompanionAvatar={tempCompanionAvatar}
        setTempCompanionAvatar={setTempCompanionAvatar}
        tempCompanionName={tempCompanionName}
        setTempCompanionName={setTempCompanionName}
        tempCompanionBio={tempCompanionBio}
        setTempCompanionBio={setTempCompanionBio}
        tempUserName={tempUserName}
        setTempUserName={setTempUserName}
        tempUserBio={tempUserBio}
        setTempUserBio={setTempUserBio}
        onSave={saveEditProfile}
      />

      <CallOverlayModal
        activeCall={callSession.activeCall}
        companionAvatar={companionAvatar}
        companionName={companionName}
        mascotCharacterId={mascotCharacterId}
        videoCallOutfitId={videoCallOutfitId}
        customModelUrl={customModelUrl}
        onChangeMascotCharacter={onChangeMascotCharacter}
        onChangeVideoCallOutfit={onChangeVideoCallOutfit}
        moodVal={moodVal}
        ferResult={ferResult}
        callStatus={callSession.callStatus}
        callDirection={callSession.callDirection}
        callReason={callSession.callReason}
        callPhase={callSession.callPhase}
        callTime={callSession.callTime}
        isMuted={callSession.isMuted}
        speakerOn={callSession.speakerOn}
        videoOn={callSession.videoOn}
        micLevel={callSession.micLevel}
        liveTranscript={callSession.liveTranscript}
        companionLine={callSession.companionLine}
        speechAvailable={callSession.speechAvailable}
        speechStatusMsg={callSession.speechStatusMsg}
        speechLang={callSession.speechLang}
        onChangeSpeechLang={callSession.setSpeechLang}
        onTapOrb={callSession.tapCallOrb}
        callVideoRef={callSession.callVideoRef}
        onCaptureVideoFrame={callSession.captureVideoFrame}
        onToggleMute={callSession.toggleMute}
        onToggleSpeaker={callSession.toggleSpeaker}
        onToggleVideo={callSession.toggleVideo}
        onSendCallText={callSession.sendCallUtterance}
        onAnswerCall={callSession.answerIncomingCall}
        onDeclineCall={callSession.declineIncomingCall}
        onEndCall={callSession.endCall}
      />

      <MascotGalleryModal
        isOpen={showMascotGallery}
        onClose={() => setShowMascotGallery(false)}
        selectedId={mascotCharacterId}
        onSelectCharacter={onChangeMascotCharacter}
        videoCallOutfitId={videoCallOutfitId}
        onChangeVideoCallOutfit={onChangeVideoCallOutfit}
        onStartVideoCall={() => { setShowMascotGallery(false); callSession.startCall('Video'); }}
        customImages={customMascotImages}
        onUploadImage={handleUploadMascotImage}
        onClearImage={handleClearMascotImage}
        customModelName={customModelName}
        onImportModel={handleImportMascotModel}
        onClearModel={handleClearMascotModel}
      />

      <WebRtcRoomModal
        isOpen={showWebRtcModal || webRtcCall.rtcActive}
        onClose={() => setShowWebRtcModal(false)}
        rtc={webRtcCall}
      />

      <LightboxModal imageUrl={activeLightboxImage} onClose={() => setActiveLightboxImage(null)} />
    </div>
  );
};

class UIErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errMsg: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errMsg: error?.message || 'Unexpected UI error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 text-center bg-[#EFEAE2] dark:bg-[#0B141A] text-[#111B21] dark:text-[#E9EDEF]">
          <div className="surface-modal max-w-sm w-full rounded-3xl p-6 space-y-4">
            <h2 className="font-heading font-bold text-lg">Something went wrong</h2>
            <p className="text-xs opacity-80 break-words">{this.state.errMsg}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errMsg: '' })}
              className="w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-xs font-bold"
            >
              Recover Screen
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(
  <UIErrorBoundary>
    <App />
  </UIErrorBoundary>
);
