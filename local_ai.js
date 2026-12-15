/* ═════════════════════════════════════════════════════════════════════
   Sofia On-Device Tiny LLM Engine (Wllama WASM + OPFS Model Cache)
   Strictly scoped to 10M–500M parameter GGUF models downloaded directly
   inside the Android 7.0+ APK or browser with zero backend required.
   ═════════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  const TINY_MODEL_CATALOG = [
    {
      id: 'stories-15m',
      name: 'TinyLlama Stories 15M',
      params: '15M',
      paramsM: 15,
      quant: 'Q4_0',
      sizeMB: 18.2,
      chatCapable: false,
      quality: 'low',
      speed: 'fast',
      minRamGB: 1,
      minCores: 1,
      prefersSimd: false,
      hinglishGood: false,
      badge: 'Ultra Tiny · 18 MB',
      desc: 'Smallest 15M GGUF test model — instant download & RAM friendly.',
      url: 'https://huggingface.co/ggml-org/models/resolve/main/tinyllamas/stories15M-q4_0.gguf',
    },
    {
      id: 'smollm2-135m-q2k',
      name: 'SmolLM2 135M Instruct (Q2)',
      params: '135M',
      paramsM: 135,
      quant: 'Q2_K',
      sizeMB: 84.1,
      chatCapable: true,
      quality: 'low',
      speed: 'fast',
      minRamGB: 1.5,
      minCores: 2,
      prefersSimd: false,
      hinglishGood: false,
      badge: 'Under 100 MB · 84 MB',
      desc: 'Smallest chat-capable GGUF model — ultra-fast download & low RAM.',
      url: 'https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-Q2_K.gguf',
    },
    {
      id: 'smollm2-135m-iq4xs',
      name: 'SmolLM2 135M Instruct (IQ4)',
      params: '135M',
      paramsM: 135,
      quant: 'IQ4_XS',
      sizeMB: 86.7,
      chatCapable: true,
      recommended: true,
      quality: 'medium',
      speed: 'fast',
      minRamGB: 2,
      minCores: 2,
      prefersSimd: false,
      hinglishGood: false,
      badge: 'Recommended <100 MB · 87 MB',
      desc: 'Best sub-100 MB instruction-chat LLM for Android phones.',
      url: 'https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-IQ4_XS.gguf',
    },
    {
      id: 'smollm2-135m',
      name: 'SmolLM2 135M Instruct',
      params: '135M',
      paramsM: 135,
      quant: 'Q4_K_M',
      sizeMB: 100.6,
      chatCapable: true,
      quality: 'medium',
      speed: 'fast',
      minRamGB: 2,
      minCores: 4,
      prefersSimd: false,
      hinglishGood: false,
      badge: '135M Balanced · 101 MB',
      desc: 'Balanced 4-bit instruction-chat LLM for Android phones.',
      url: 'https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-Q4_K_M.gguf',
    },
    {
      id: 'smollm2-135m-q8',
      name: 'SmolLM2 135M Instruct (HQ)',
      params: '135M',
      paramsM: 135,
      quant: 'Q8_0',
      sizeMB: 138.1,
      chatCapable: true,
      quality: 'medium',
      speed: 'normal',
      minRamGB: 2.5,
      minCores: 4,
      prefersSimd: false,
      hinglishGood: false,
      badge: '135M High Precision · 138 MB',
      desc: '8-bit quantized SmolLM2-135M for sharper English replies.',
      url: 'https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-Q8_0.gguf',
    },
    {
      id: 'lfm2-350m',
      name: 'Liquid LFM2 350M',
      params: '350M',
      paramsM: 350,
      quant: 'Q4_K_M',
      sizeMB: 218.7,
      chatCapable: true,
      quality: 'medium',
      speed: 'normal',
      minRamGB: 3,
      minCores: 4,
      prefersSimd: true,
      hinglishGood: false,
      badge: '350M Hybrid · 219 MB',
      desc: 'Fast Liquid hybrid architecture optimized for mobile RAM.',
      url: 'https://huggingface.co/LiquidAI/LFM2-350M-GGUF/resolve/main/LFM2-350M-Q4_K_M.gguf',
    },
    {
      id: 'smollm2-360m',
      name: 'SmolLM2 360M Instruct',
      params: '360M',
      paramsM: 360,
      quant: 'Q4_K_M',
      sizeMB: 258.1,
      chatCapable: true,
      quality: 'medium',
      speed: 'normal',
      minRamGB: 4,
      minCores: 4,
      prefersSimd: true,
      hinglishGood: false,
      badge: '360M Chat · 258 MB',
      desc: 'Balanced on-device chat coherence and natural replies.',
      url: 'https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF/resolve/main/SmolLM2-360M-Instruct-Q4_K_M.gguf',
    },
    {
      id: 'qwen25-500m-q3',
      name: 'Qwen 2.5 500M Instruct (Compact)',
      params: '500M',
      paramsM: 500,
      quant: 'Q3_K_M',
      sizeMB: 412.0,
      chatCapable: true,
      quality: 'high',
      speed: 'slow',
      minRamGB: 5,
      minCores: 6,
      prefersSimd: true,
      hinglishGood: true,
      badge: '500M Hinglish · 412 MB',
      desc: 'Supports casual Hindi/Hinglish & roleplay best under 500M.',
      url: 'https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q3_k_m.gguf',
    },
    {
      id: 'qwen25-500m-q4',
      name: 'Qwen 2.5 500M Instruct',
      params: '500M',
      paramsM: 500,
      quant: 'Q4_K_M',
      sizeMB: 468.6,
      chatCapable: true,
      quality: 'high',
      speed: 'slow',
      minRamGB: 6,
      minCores: 6,
      prefersSimd: true,
      hinglishGood: true,
      badge: '500M Max Quality · 469 MB',
      desc: 'Highest quality 0.5B parameter GGUF model (needs ~750 MB free RAM).',
      url: 'https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf',
    },
  ];

  let _modPromise = null;
  let _wllama = null;
  let _loadedUrl = '';
  let _loadedName = '';
  let _abortController = null;

  async function _loadModule() {
    if (!_modPromise) {
      const mjsUrl = new URL('vendor/wllama/wllama.mjs', global.location.href).href;
      _modPromise = import(mjsUrl);
    }
    return _modPromise;
  }

  function _getWasmAssets() {
    const wasmUrl = new URL('vendor/wllama/wllama.wasm', global.location.href).href;
    return { 'single-thread/wllama.wasm': wasmUrl };
  }

  function validateTinyModelUrl(url) {
    const clean = (url || '').trim();
    if (!clean) throw new Error('Model URL cannot be empty.');
    if (!clean.startsWith('https://')) throw new Error('Only HTTPS GGUF URLs are allowed.');
    if (!/\.gguf(\?|$)/i.test(clean)) throw new Error('Only quantized .gguf files are supported.');
    // Reject obvious >500M parameter models (0.6B, 1B, 1.5B, 3B, 7B, etc.)
    const overLimit = clean.match(/(?:^|[-_/])(0\.[6-9]b|[1-9](?:\.\d+)?b|\d{4,}m)(?:[-_./]|$)/i);
    if (overLimit) {
      throw new Error(`Model tag "${overLimit[1]}" exceeds the 10M–500M tiny model limit.`);
    }
    return clean;
  }

  async function _createWllamaInstance() {
    const mod = await _loadModule();
    const { Wllama, LoggerWithoutDebug } = mod;
    return {
      mod,
      instance: new Wllama(_getWasmAssets(), {
        suppressNativeLog: true,
        allowOffline: true,
        logger: LoggerWithoutDebug,
      }),
    };
  }

  async function listCachedModels() {
    try {
      const { mod } = await _loadModule();
      const mm = new mod.ModelManager({ allowOffline: true });
      const models = await mm.getModels();
      return models.map((m) => ({
        url: m.url,
        sizeMB: +(m.size / (1024 * 1024)).toFixed(1),
        bytes: m.size,
      }));
    } catch (e) {
      return [];
    }
  }

  async function unload() {
    if (_wllama) {
      try {
        await _wllama.exit();
      } catch (e) {}
      _wllama = null;
      _loadedUrl = '';
      _loadedName = '';
    }
  }

  function cancelActiveDownload() {
    if (_abortController) {
      _abortController.abort();
      _abortController = null;
    }
  }

  async function downloadAndLoadModel(modelUrlOrEntry, onProgress) {
    const entry = typeof modelUrlOrEntry === 'string'
      ? TINY_MODEL_CATALOG.find((m) => m.id === modelUrlOrEntry || m.url === modelUrlOrEntry)
      : modelUrlOrEntry;

    const url = validateTinyModelUrl(entry ? entry.url : modelUrlOrEntry);
    const label = entry ? `${entry.name} (${entry.params})` : url.split('/').pop();

    cancelActiveDownload();
    _abortController = new AbortController();

    await unload();
    const { instance } = await _createWllamaInstance();

    try {
      await instance.loadModelFromUrl(url, {
        useCache: true,
        n_ctx: 1024,
        n_batch: 128,
        n_threads: 1,
        signal: _abortController.signal,
        progressCallback: ({ loaded, total }) => {
          if (typeof onProgress === 'function') {
            const pct = total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : 0;
            onProgress({ loaded, total, percent: pct, stage: pct >= 100 ? 'loading' : 'downloading' });
          }
        },
      });
    } catch (err) {
      try { await instance.exit(); } catch (e) {}
      _abortController = null;
      throw err;
    }

    _abortController = null;
    _wllama = instance;
    _loadedUrl = url;
    _loadedName = label;

    try {
      localStorage.setItem('tinyLocalModelUrl', url);
      localStorage.setItem('tinyLocalModelName', label);
    } catch (e) {}

    return { url, name: label };
  }

  async function loadLocalGgufFile(file, onProgress) {
    if (!file) throw new Error('Select a .gguf file.');
    if (!/\.gguf$/i.test(file.name)) throw new Error('Only .gguf model files are supported.');
    if (file.size > 560 * 1024 * 1024) {
      throw new Error('File exceeds ~550 MB limit for 10M–500M quantized tiny models.');
    }
    const header = new Uint8Array(await file.slice(0, 4).arrayBuffer());
    if (header.length < 4 || header[0] !== 0x47 || header[1] !== 0x47 || header[2] !== 0x55 || header[3] !== 0x46) {
      throw new Error('Selected file is not a valid GGUF model (missing GGUF header).');
    }

    await unload();
    const { instance } = await _createWllamaInstance();
    if (typeof onProgress === 'function') {
      onProgress({ loaded: file.size, total: file.size, percent: 100, stage: 'loading' });
    }
    await instance.loadModel([file], { n_ctx: 1024, n_batch: 128, n_threads: 1 });
    _wllama = instance;
    _loadedUrl = `file://${file.name}`;
    _loadedName = file.name;
    return { url: _loadedUrl, name: _loadedName };
  }

  async function deleteCachedModel(url) {
    if (_loadedUrl === url) {
      await unload();
    }
    const { mod } = await _loadModule();
    const mm = new mod.ModelManager({ allowOffline: true });
    await mm.cacheManager.delete(url);
    if (localStorage.getItem('tinyLocalModelUrl') === url) {
      localStorage.removeItem('tinyLocalModelUrl');
      localStorage.removeItem('tinyLocalModelName');
    }
  }

  function isLoaded() {
    return !!(_wllama && _wllama.isModelLoaded());
  }

  function getStatus() {
    return {
      loaded: isLoaded(),
      url: _loadedUrl,
      name: _loadedName || localStorage.getItem('tinyLocalModelName') || '',
      savedUrl: localStorage.getItem('tinyLocalModelUrl') || '',
    };
  }

  async function ensureLoadedSavedModel(onProgress) {
    if (isLoaded()) return true;
    const saved = localStorage.getItem('tinyLocalModelUrl');
    if (!saved || saved.startsWith('file://')) return false;
    const cached = await listCachedModels();
    if (!cached.some((c) => c.url === saved)) return false;
    await downloadAndLoadModel(saved, onProgress);
    return true;
  }

  async function generateReply(chatMessages, options = {}) {
    if (!isLoaded()) {
      const restored = await ensureLoadedSavedModel();
      if (!restored) throw new Error('No local tiny model loaded yet.');
    }

    const nPredict = options.nPredict || 72;
    const sampling = {
      temp: typeof options.temperature === 'number' ? options.temperature : 0.72,
      top_p: 0.9,
      top_k: 40,
      penalty_repeat: 1.15,
    };

    try {
      const text = await _wllama.createChatCompletion(chatMessages, {
        nPredict,
        sampling,
        useCache: true,
      });
      return (text || '').trim();
    } catch (chatErr) {
      // Retry without stale KV cache if context filled up before falling back to raw completion
      try {
        const trimmed = chatMessages.filter((m, i) => m.role === 'system' || i >= chatMessages.length - 3);
        const retryText = await _wllama.createChatCompletion(trimmed, {
          nPredict,
          sampling,
          useCache: false,
        });
        if (retryText && retryText.trim()) return retryText.trim();
      } catch (retryErr) {}
      // Base tiny models without a chat template (e.g. stories15M) fall back cleanly
      const revUser = [...chatMessages].reverse().find((m) => m.role === 'user');
      const lastUser = (revUser && revUser.content) || 'Hey!';
      const speakerLabel = options.companionName || (options.genderMode === 'boyfriend' ? 'Leo' : 'Sofia');
      const rawPrompt = `${lastUser}\n${speakerLabel}: `;
      const text = await _wllama.createCompletion(rawPrompt, {
        nPredict: 48,
        sampling,
      });
      return (text || '').trim();
    }
  }

  function _supportsWasmSimd() {
    try {
      if (typeof WebAssembly === 'undefined' || typeof WebAssembly.validate !== 'function') return false;
      return WebAssembly.validate(new Uint8Array([
        0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
        0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7b,
        0x03, 0x02, 0x01, 0x00,
        0x0a, 0x0a, 0x01, 0x08, 0x00, 0x41, 0x00, 0xfd, 0x0f, 0xfd, 0x62, 0x0b,
      ]));
    } catch (e) {
      return false;
    }
  }

  function detectDeviceProfile(overrides) {
    if (global && global.LocalTinyTTS && typeof global.LocalTinyTTS.detectDeviceProfile === 'function') {
      return global.LocalTinyTTS.detectDeviceProfile(overrides || null);
    }
    if (overrides && typeof overrides === 'object' && overrides.tier) {
      return overrides;
    }
    const nav = typeof navigator !== 'undefined' ? navigator : {};
    const ua = String(nav.userAgent || '');
    const isAndroid = /Android/i.test(ua);
    const isMobile = isAndroid || /Mobile|iPhone|iPad/i.test(ua);
    let nativeSpecs = null;
    try {
      if (global && global.SofiaAndroid && typeof global.SofiaAndroid.getDeviceSpecs === 'function') {
        const raw = global.SofiaAndroid.getDeviceSpecs();
        if (typeof raw === 'string' && raw.trim()) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') nativeSpecs = parsed;
        }
      }
    } catch (e) {}
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection || null;
    const cores = Math.max(1, Number((overrides && overrides.cores) || (nativeSpecs && nativeSpecs.cores) || nav.hardwareConcurrency) || 4);
    const ramGB = Number((overrides && overrides.ramGB) || (nativeSpecs && nativeSpecs.ramGB) || nav.deviceMemory || (isMobile ? 3 : 4));
    const availRamGB = (overrides && typeof overrides.availRamGB === 'number')
      ? overrides.availRamGB
      : (nativeSpecs && typeof nativeSpecs.availRamMB === 'number')
        ? +(nativeSpecs.availRamMB / 1024).toFixed(2)
        : null;
    const wasmSimd = (overrides && typeof overrides.wasmSimd === 'boolean') ? overrides.wasmSimd : _supportsWasmSimd();
    const lowMemory = Boolean((overrides && overrides.lowMemory) || (nativeSpecs && nativeSpecs.lowMemory) || (availRamGB !== null && availRamGB < 0.7));
    const is64Bit = (nativeSpecs && typeof nativeSpecs.is64Bit === 'boolean') ? nativeSpecs.is64Bit : /x86_64|win64|wow64|arm64|aarch64/i.test(ua);
    const connected = (nativeSpecs && typeof nativeSpecs.connected === 'boolean') ? nativeSpecs.connected : (typeof nav.onLine === 'boolean' ? nav.onLine : true);
    const saveData = Boolean((overrides && overrides.saveData) || (conn && conn.saveData));
    let networkType = (overrides && overrides.networkType) || 'unknown';
    if (networkType === 'unknown') {
      if (!connected) networkType = 'offline';
      else if (nativeSpecs && nativeSpecs.isWifi) networkType = 'wifi';
      else if (nativeSpecs && nativeSpecs.metered) networkType = 'cellular';
      else if (conn && conn.type === 'wifi') networkType = 'wifi';
      else if (conn && (conn.type === 'cellular' || /2g|3g|4g/i.test(String(conn.effectiveType || '')))) networkType = 'cellular';
    }
    let tier = 'balanced';
    if (ramGB <= 2.5 || cores <= 2 || !wasmSimd || lowMemory) tier = 'budget';
    else if (ramGB >= 5.5 && cores >= 6 && wasmSimd && !lowMemory) tier = 'flagship';
    return {
      ramGB,
      availRamGB,
      cores,
      wasmSimd,
      isAndroid: isAndroid || Boolean(nativeSpecs),
      isMobile: isMobile || Boolean(nativeSpecs),
      is64Bit,
      lowMemory,
      networkType,
      saveData,
      connected,
      tier,
      source: nativeSpecs ? 'android' : 'browser',
    };
  }

  function recommendModels(opts) {
    const options = opts || {};
    const dev = detectDeviceProfile(options.deviceProfile || null);
    const preferHinglish = Boolean(options.preferHinglish);
    const metered = dev.saveData || dev.networkType === 'cellular';

    const scored = TINY_MODEL_CATALOG.map((m) => {
      let score = 50;
      const reasons = [];
      const fitsDevice = dev.ramGB >= m.minRamGB && dev.cores >= m.minCores && (!m.prefersSimd || dev.wasmSimd) && !dev.lowMemory;

      if (!m.chatCapable) {
        score -= 80;
        reasons.push('story demo only');
      }
      if (fitsDevice) {
        score += 18;
      } else {
        score -= 36;
        reasons.push(`heavy for ${dev.ramGB} GB RAM`);
      }
      if (dev.availRamGB !== null && (dev.availRamGB * 1024) < (m.sizeMB * 1.6)) {
        score -= 22;
        reasons.push('low free RAM');
      }
      if (metered && m.sizeMB > 150) {
        score -= 20;
        reasons.push('large on mobile data');
      }

      if (dev.tier === 'budget') {
        if (m.sizeMB <= 100 && m.chatCapable) {
          score += 34;
          reasons.push('under 100 MB · fast');
        }
        if (m.speed === 'fast') score += 12;
        if (m.quality === 'medium' && m.chatCapable) score += 8;
        if (m.sizeMB > 250) score -= 24;
      } else if (dev.tier === 'balanced') {
        if (m.sizeMB <= 270 && m.chatCapable) score += 18;
        if (m.id === 'smollm2-135m-iq4xs') score += 12;
        if (m.id === 'lfm2-350m' || m.id === 'smollm2-360m') score += 14;
        if (m.speed === 'fast') score += 6;
        if (preferHinglish && m.hinglishGood && dev.ramGB >= 4.5) score += 14;
      } else {
        if (m.quality === 'high') {
          score += 30;
          reasons.push('best quality for flagship');
        } else if (m.quality === 'medium') {
          score += 10;
        }
        if (preferHinglish && m.hinglishGood) {
          score += 20;
          reasons.push('best Hinglish quality');
        }
      }

      return Object.assign({}, m, {
        fitsDevice,
        matchScore: score,
        recommended: false,
        recommendReason: reasons.length > 0 ? reasons.slice(0, 2).join(' · ') : `${dev.ramGB} GB RAM · ${dev.cores} cores ready`,
      });
    }).sort((a, b) => b.matchScore - a.matchScore);

    const bestChat = scored.find((m) => m.chatCapable) || scored[0] || null;
    if (bestChat) {
      bestChat.recommended = true;
      bestChat.recommendReason = `Best fit (${dev.ramGB} GB RAM · ${dev.cores} cores${dev.wasmSimd ? ' · SIMD' : ''})`;
    }

    return { device: dev, models: scored, bestMatch: bestChat };
  }

  global.LocalTinyAI = {
    CATALOG: TINY_MODEL_CATALOG,
    detectDeviceProfile,
    recommendModels,
    validateTinyModelUrl,
    listCachedModels,
    downloadAndLoadModel,
    loadLocalGgufFile,
    deleteCachedModel,
    cancelActiveDownload,
    unload,
    isLoaded,
    getStatus,
    ensureLoadedSavedModel,
    generateReply,
  };
})(typeof window !== 'undefined' ? window : globalThis);
