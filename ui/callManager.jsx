/* ═════════════════════════════════════════════════════════════════════
   Sofia Call Manager (useCallSession Hook)
   Optimizes & manages Voice/Video calls: single shared AudioContext,
   native Android & Web Speech Recognition + TTS turn loop, camera PiP,
   live captions, zero-leak hardware cleanup, and Escape hangup.
   ═════════════════════════════════════════════════════════════════════ */

const { useState, useEffect, useRef, useMemo, useCallback, memo } = React;

const SPEECH_LANG_OPTIONS = [
  { id: 'en-IN', label: 'EN-IN' },
  { id: 'hi-IN', label: 'HI' },
  { id: 'en-US', label: 'EN-US' },
];

function startUnifiedSpeechCapture({
  lang = 'en-IN',
  onState,
  onMicLevel,
  onPartial,
  onResult,
  onError,
  onPermission,
}) {
  let stopped = false;
  let webRec = null;
  let pulseTimer = null;

  const stop = (keepPermCallback = false, skipHardwareStop = false) => {
    if (stopped) return;
    stopped = true;
    if (pulseTimer) {
      clearInterval(pulseTimer);
      pulseTimer = null;
    }
    if (!skipHardwareStop) {
      try {
        if (window.SofiaAndroid && typeof window.SofiaAndroid.stopNativeListen === 'function') {
          window.SofiaAndroid.stopNativeListen();
        }
      } catch (e) {}
    }
    if (window.__onNativeSpeechState) window.__onNativeSpeechState = null;
    if (window.__onNativeSpeechStatus) window.__onNativeSpeechStatus = null;
    if (window.__onNativeMicLevel) window.__onNativeMicLevel = null;
    if (window.__onNativeSpeechPartial) window.__onNativeSpeechPartial = null;
    if (window.__onNativeSpeechResult) window.__onNativeSpeechResult = null;
    if (window.__onNativeSpeechError) window.__onNativeSpeechError = null;
    if (!keepPermCallback && window.__onNativeAudioPermission) window.__onNativeAudioPermission = null;
    if (webRec) {
      const activeRec = webRec;
      webRec = null;
      try {
        activeRec.onresult = null;
        activeRec.onerror = null;
        activeRec.onend = null;
        if (!skipHardwareStop) activeRec.stop();
      } catch (e) {}
    }
    if (onMicLevel) onMicLevel(0);
  };

  // Prefer native Android SpeechRecognizer in APK
  if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.startNativeListen === 'function') {
    let nativeStatus = '';
    window.__onNativeSpeechState = (st) => {
      if (!stopped && onState) onState(st);
    };
    window.__onNativeSpeechStatus = (status) => {
      nativeStatus = status || '';
    };
    window.__onNativeMicLevel = (lvl) => {
      if (!stopped && onMicLevel) onMicLevel(lvl);
    };
    window.__onNativeSpeechPartial = (partial) => {
      if (!stopped && partial && onPartial) onPartial(partial);
    };
    window.__onNativeSpeechResult = (finalText) => {
      if (stopped) return;
      stop(false, true);
      if (finalText && onResult) onResult(finalText);
    };
    window.__onNativeAudioPermission = (granted) => {
      if (onPermission) onPermission(!!granted);
    };
    window.__onNativeSpeechError = (errCode) => {
      if (stopped) return;
      stop(false, true);
      let kind = 'unknown';
      if (errCode === 9) kind = 'permission-denied';
      else if (errCode === 6 || errCode === 7) kind = 'no-speech';
      else if (errCode === 5 || errCode === 8) kind = 'busy';
      else if (errCode === 1 || errCode === 2) kind = 'network';
      else if (errCode === 12 || errCode === 13) kind = 'unavailable';
      if (onError) onError(kind, errCode);
    };

    try {
      const res = window.SofiaAndroid.startNativeListen(lang);
      const started = res === true || res === 'started';
      const status = (typeof res === 'string' && res !== 'started') ? res : nativeStatus;
      if (started) {
        if (onState) onState('listening');
        return stop;
      }
      stop(status === 'permission_needed');
      if (status === 'permission_needed') {
        if (onError) onError('permission-denied', 9);
        return () => {};
      }
      if (status === 'unavailable') {
        if (onError) onError('unavailable', -2);
        return () => {};
      }
    } catch (e) {
      stop();
    }
  }

  // Browser Web Speech API fallback
  const SpeechRec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (SpeechRec) {
    try {
      let delivered = false;
      const rec = new SpeechRec();
      rec.lang = lang || 'en-IN';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;

      rec.onstart = () => {
        if (stopped) return;
        if (onState) onState('listening');
        pulseTimer = setInterval(() => {
          if (!stopped && onMicLevel) {
            onMicLevel(22 + Math.floor(Math.random() * 28));
          }
        }, 180);
      };
      rec.onresult = (event) => {
        if (stopped || delivered) return;
        const last = event.results[event.results.length - 1];
        const t = (last?.[0]?.transcript || '').trim();
        if (t && onPartial) onPartial(t);
        if (last?.isFinal && t) {
          delivered = true;
          stop(false, true);
          if (onResult) onResult(t);
        }
      };
      rec.onerror = (ev) => {
        if (stopped || delivered) return;
        const code = ev?.error || '';
        stop(false, true);
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          if (onError) onError('permission-denied', code);
        } else if (code === 'no-speech' || code === 'aborted') {
          if (onError) onError('no-speech', code);
        } else if (code === 'network') {
          if (onError) onError('network', code);
        } else {
          if (onError) onError('unknown', code);
        }
      };
      rec.onend = () => {
        if (stopped || delivered) return;
        stop(false, true);
        if (onError) onError('no-speech', 'ended');
      };

      webRec = rec;
      rec.start();
      if (onState) onState('listening');
      return stop;
    } catch (e) {
      stop();
    }
  }

  if (onError) onError('unavailable', 'no-speech-api');
  return () => {};
}

const useChatDictation = ({ speechLang = 'en-IN', onFinalTranscript, onErrorToast }) => {
  const [isListening, setIsListening] = useState(false);
  const [partialText, setPartialText] = useState('');
  const stopCaptureRef = useRef(null);
  const partialRef = useRef('');
  partialRef.current = partialText;

  const stopDictation = useCallback(() => {
    if (stopCaptureRef.current) {
      try { stopCaptureRef.current(); } catch (e) {}
      stopCaptureRef.current = null;
    }
    setIsListening(false);
  }, []);

  const beginDictation = useCallback(() => {
    setPartialText('');
    setIsListening(true);
    stopCaptureRef.current = startUnifiedSpeechCapture({
      lang: speechLang,
      onPermission: (granted) => {
        if (granted) {
          setTimeout(() => beginDictation(), 120);
        } else {
          stopDictation();
          if (onErrorToast) onErrorToast('Allow microphone permission to speak.');
        }
      },
      onPartial: (text) => setPartialText(text),
      onResult: (text) => {
        stopCaptureRef.current = null;
        setIsListening(false);
        setPartialText('');
        if (onFinalTranscript) onFinalTranscript(text);
      },
      onError: (kind) => {
        stopCaptureRef.current = null;
        setIsListening(false);
        setPartialText('');
        if (kind === 'permission-denied' && onErrorToast) {
          onErrorToast('Allow microphone permission to speak.');
        } else if (kind === 'unavailable' && onErrorToast) {
          onErrorToast('Voice input unavailable on this device.');
        } else if (kind === 'no-speech' && onErrorToast) {
          onErrorToast("Didn't hear anything — tap mic and speak.");
        } else if (kind === 'network' && onErrorToast) {
          onErrorToast('Speech service needs network connection.');
        }
      },
    });
  }, [onErrorToast, onFinalTranscript, speechLang, stopDictation]);

  const toggleDictation = useCallback(() => {
    if (isListening) {
      const buffered = partialRef.current.trim();
      stopDictation();
      setPartialText('');
      if (buffered && onFinalTranscript) {
        onFinalTranscript(buffered);
      }
      return;
    }
    beginDictation();
  }, [isListening, onFinalTranscript, stopDictation, beginDictation]);

  useEffect(() => () => stopDictation(), [stopDictation]);

  return { isListening, partialText, toggleDictation, stopDictation };
};

const useCallSession = ({
  companionName,
  currentGenderMode,
  onGenerateCallReply,
  onGenerateCallOpener,
  onCallTranscriptTurn,
  onCallLogEvent,
  onCallSummary,
  onErrorToast,
}) => {
  const [activeCall, setActiveCall] = useState(null); // 'Voice' | 'Video' | null
  const [callStatus, setCallStatus] = useState('Idle'); // 'Calling...' | 'Incoming' | 'Connected'
  const [callDirection, setCallDirection] = useState('outgoing'); // 'outgoing' | 'incoming'
  const [callReason, setCallReason] = useState('');
  const [callPhase, setCallPhase] = useState('ringing'); // 'ringing' | 'incoming' | 'listening' | 'thinking' | 'speaking' | 'muted' | 'paused' | 'permission_needed' | 'unavailable'
  const [callTime, setCallTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [videoOn, setVideoOn] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [companionLine, setCompanionLine] = useState('');
  const [speechAvailable, setSpeechAvailable] = useState(true);
  const [speechStatusMsg, setSpeechStatusMsg] = useState('');
  const [speechLang, setSpeechLangState] = useState(() => localStorage.getItem('speechLang') || 'en-IN');
  const [bargeInActive, setBargeInActive] = useState(false);

  const callVideoRef = useRef(null);
  const videoStreamRef = useRef(null);
  const ringAudioCtxRef = useRef(null);
  const ringIntervalRef = useRef(null);
  const connectTimerRef = useRef(null);
  const missedTimerRef = useRef(null);
  const ringVibrateTimerRef = useRef(null);
  const durationIntervalRef = useRef(null);
  const captureStopRef = useRef(null);
  const listenRetryTimerRef = useRef(null);
  const ttsSafetyTimerRef = useRef(null);
  const callSessionIdRef = useRef(0);
  const speechQueueRef = useRef([]);
  const speechGenRef = useRef(0);
  const vadCtxRef = useRef(null);
  const vadStreamRef = useRef(null);
  const vadTimerRef = useRef(null);
  const vadHitsRef = useRef(0);
  const pendingOpenerRef = useRef('');

  // Capture current video frame as compact base64 JPEG from callVideoRef
  const captureVideoFrame = useCallback(() => {
    const video = callVideoRef.current;
    if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return null;
    try {
      const scale = Math.min(1, 640 / video.videoWidth);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
      canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      const isMirrored = (video.classList && video.classList.contains('scale-x-[-1]'))
        || (video.style && video.style.transform && video.style.transform.includes('scaleX(-1)'));
      if (isMirrored) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
      return dataUrl.includes(',') ? dataUrl.split(',')[1] : null;
    } catch (e) {
      return null;
    }
  }, []);
  useEffect(() => {
    if (!videoOn || !videoStreamRef.current) return;
    const v = callVideoRef.current;
    if (!v) return;
    if (v.srcObject !== videoStreamRef.current) v.srcObject = videoStreamRef.current;
    v.play().catch(() => {});
  }, [videoOn]);

  const activeCallRef = useRef(null);
  const callStatusRef = useRef('Idle');
  const callDirectionRef = useRef('outgoing');
  const callReasonRef = useRef('');
  const callPhaseRef = useRef('ringing');
  const isMutedRef = useRef(false);
  const speakerOnRef = useRef(true);
  const busyTurnRef = useRef(false);
  const callTimeRef = useRef(0);
  const emptyRetryCountRef = useRef(0);
  const speechLangRef = useRef(speechLang);

  activeCallRef.current = activeCall;
  callStatusRef.current = callStatus;
  callDirectionRef.current = callDirection;
  callReasonRef.current = callReason;
  callPhaseRef.current = callPhase;
  isMutedRef.current = isMuted;
  speakerOnRef.current = speakerOn;
  callTimeRef.current = callTime;
  speechLangRef.current = speechLang;

  const setSpeechLang = useCallback((nextLang) => {
    setSpeechLangState(nextLang);
    speechLangRef.current = nextLang;
    try { localStorage.setItem('speechLang', nextLang); } catch (e) {}
    if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current && !busyTurnRef.current && callPhaseRef.current === 'listening') {
      if (startListeningRef.current) startListeningRef.current();
    }
  }, []);

  const stopIncomingVibration = useCallback(() => {
    if (ringVibrateTimerRef.current) {
      clearInterval(ringVibrateTimerRef.current);
      ringVibrateTimerRef.current = null;
    }
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.stopRingVibrate === 'function') {
        window.SofiaAndroid.stopRingVibrate();
      }
    } catch (e) {}
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(0);
      }
    } catch (e) {}
  }, []);

  const startIncomingVibration = useCallback(() => {
    stopIncomingVibration();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.startRingVibrate === 'function') {
        window.SofiaAndroid.startRingVibrate();
        return;
      }
    } catch (e) {}
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate([450, 300, 450]);
        ringVibrateTimerRef.current = setInterval(() => {
          try { navigator.vibrate([450, 300, 450]); } catch (e) {}
        }, 1800);
      }
    } catch (e) {}
  }, [stopIncomingVibration]);

  const stopRingAudio = useCallback(() => {
    if (missedTimerRef.current) {
      clearTimeout(missedTimerRef.current);
      missedTimerRef.current = null;
    }
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (ringAudioCtxRef.current) {
      try { ringAudioCtxRef.current.close(); } catch (e) {}
      ringAudioCtxRef.current = null;
    }
    stopIncomingVibration();
  }, [stopIncomingVibration]);

  const playIncomingRingtone = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      ringAudioCtxRef.current = ctx;
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        const res = ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
      const playChime = () => {
        try {
          if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
            const res = ctx.resume();
            if (res && typeof res.catch === 'function') res.catch(() => {});
          }
          const now = ctx.currentTime;
          [
            { freq: 659.25, t: 0, dur: 0.18 },
            { freq: 783.99, t: 0.18, dur: 0.18 },
            { freq: 1046.5, t: 0.36, dur: 0.32 },
            { freq: 783.99, t: 0.78, dur: 0.18 },
            { freq: 1046.5, t: 0.96, dur: 0.34 },
          ].forEach((n) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(n.freq, now + n.t);
            gain.gain.setValueAtTime(0.0001, now + n.t);
            gain.gain.exponentialRampToValueAtTime(0.055, now + n.t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + n.t);
            osc.stop(now + n.t + n.dur + 0.03);
          });
        } catch (e) {}
      };
      playChime();
      ringIntervalRef.current = setInterval(playChime, 2400);
    } catch (e) {}
  }, []);

  const stopBargeInMonitor = useCallback(() => {
    if (vadTimerRef.current) {
      clearInterval(vadTimerRef.current);
      vadTimerRef.current = null;
    }
    vadHitsRef.current = 0;
    setBargeInActive(false);
    if (vadStreamRef.current) {
      vadStreamRef.current.getTracks().forEach((t) => {
        try { t.stop(); } catch (e) {}
      });
      vadStreamRef.current = null;
    }
    if (vadCtxRef.current) {
      try { vadCtxRef.current.close(); } catch (e) {}
      vadCtxRef.current = null;
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    speechGenRef.current += 1;
    speechQueueRef.current = [];
    stopBargeInMonitor();
    if (typeof window !== 'undefined') {
      window.__SofiaSpeechBus = { active: false, source: 'none', getLevel: () => 0, getViseme: () => 0 };
    }
    if (ttsSafetyTimerRef.current) {
      clearTimeout(ttsSafetyTimerRef.current);
      ttsSafetyTimerRef.current = null;
    }
    window.__onNativeTtsDone = null;
    try {
      if (window.LocalTinyTTS && typeof window.LocalTinyTTS.stopSpeak === 'function') {
        window.LocalTinyTTS.stopSpeak();
      }
    } catch (e) {}
    try {
      if (window.SofiaAndroid && typeof window.SofiaAndroid.stopSpeakNative === 'function') {
        window.SofiaAndroid.stopSpeakNative();
      }
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
  }, [stopBargeInMonitor]);

  const stopListening = useCallback(() => {
    if (listenRetryTimerRef.current) {
      clearTimeout(listenRetryTimerRef.current);
      listenRetryTimerRef.current = null;
    }
    if (captureStopRef.current) {
      try { captureStopRef.current(); } catch (e) {}
      captureStopRef.current = null;
    }
    setMicLevel(0);
  }, []);

  const stopCallVideo = useCallback(() => {
    if (videoStreamRef.current) {
      videoStreamRef.current.getTracks().forEach((t) => {
        try { t.stop(); } catch (e) {}
      });
      videoStreamRef.current = null;
    }
    if (callVideoRef.current) {
      try { callVideoRef.current.srcObject = null; } catch (e) {}
    }
    setVideoOn(false);
  }, []);

  const startCallVideo = useCallback(async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
      const attempts = [
        { video: { facingMode: { ideal: 'user' }, width: { ideal: 360 }, height: { ideal: 360 } } },
        { video: { facingMode: 'user' } },
        { video: true },
      ];
      let stream = null;
      for (const c of attempts) {
        try { stream = await navigator.mediaDevices.getUserMedia(c); if (stream) break; } catch (e) {}
      }
      if (!stream) return false;
      if (!activeCallRef.current) {
        stream.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
        return false;
      }
      videoStreamRef.current = stream;
      setVideoOn(true);
      return true;
    } catch (e) {
      setVideoOn(false);
      return false;
    }
  }, []);

  const startListeningRef = useRef(null);

  const splitSpeechSentences = useCallback((txt) => {
    const parts = (txt || '').match(/[^.!?।]+[.!?।]*/g) || [];
    const cleaned = parts.map((p) => p.trim()).filter(Boolean);
    return cleaned.length > 0 ? cleaned : (txt ? [txt] : []);
  }, []);

  const startBargeInMonitor = useCallback((genId) => {
    stopBargeInMonitor();
    // Skip exclusive mic VAD when native Android SpeechRecognizer manages the microphone
    if (typeof window === 'undefined' || (window.SofiaAndroid && typeof window.SofiaAndroid.startNativeListen === 'function')) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const startedAt = Date.now();
    navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      video: false,
    }).then((stream) => {
      if (speechGenRef.current !== genId || !activeCallRef.current || callPhaseRef.current !== 'speaking' || isMutedRef.current) {
        stream.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
        return;
      }
      vadStreamRef.current = stream;
      let ctx = null;
      try {
        ctx = new AudioCtx();
        vadCtxRef.current = ctx;
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        src.connect(analyser);
        const buf = new Uint8Array(analyser.fftSize);
        setBargeInActive(true);
        vadHitsRef.current = 0;
        vadTimerRef.current = setInterval(() => {
          if (speechGenRef.current !== genId || !activeCallRef.current || callPhaseRef.current !== 'speaking' || isMutedRef.current) {
            stopBargeInMonitor();
            return;
          }
          if (Date.now() - startedAt < 650) return;
          analyser.getByteTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i += 1) {
            const v = (buf[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / buf.length);
          if (rms > 0.085) {
            vadHitsRef.current += 1;
            if (vadHitsRef.current >= 3) {
              stopSpeaking();
              emptyRetryCountRef.current = 0;
              setSpeechStatusMsg('Interrupted — listening...');
              if (startListeningRef.current) startListeningRef.current();
            }
          } else {
            vadHitsRef.current = Math.max(0, vadHitsRef.current - 1);
          }
        }, 120);
      } catch (e) {
        stopBargeInMonitor();
      }
    }).catch(() => {});
  }, [stopBargeInMonitor, stopSpeaking]);

  const speakCallText = useCallback((text) => {
    const raw = (text || '').trim();
    setCompanionLine(raw);
    if (!raw || !speakerOnRef.current) {
      if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current) {
        listenRetryTimerRef.current = setTimeout(() => startListeningRef.current && startListeningRef.current(), 220);
      }
      return;
    }

    stopListening();
    stopSpeaking();
    setCallPhase('speaking');
    setSpeechStatusMsg('');

    const cleanSpeech = raw
      .replace(/\[Thinking:[\s\S]*?\]\s*/g, '')
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/<think>[\s\S]*$/gi, '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/[*_`~#]/g, '')
      .replace(/\(\+\d+\s*affection\)/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanSpeech) {
      if (!isMutedRef.current && startListeningRef.current) startListeningRef.current();
      return;
    }

    const myGen = speechGenRef.current;
    speechQueueRef.current = splitSpeechSentences(cleanSpeech);
    startBargeInMonitor(myGen);

    const finishAllSpeech = () => {
      if (speechGenRef.current !== myGen) return;
      stopBargeInMonitor();
      if (typeof window !== 'undefined' && window.__SofiaSpeechBus && window.__SofiaSpeechBus.source === 'fallback_tts') {
        window.__SofiaSpeechBus = { active: false, source: 'none', getLevel: () => 0, getViseme: () => 0 };
      }
      if (ttsSafetyTimerRef.current) {
        clearTimeout(ttsSafetyTimerRef.current);
        ttsSafetyTimerRef.current = null;
      }
      window.__onNativeTtsDone = null;
      if (!activeCallRef.current || callStatusRef.current !== 'Connected') return;
      if (!isMutedRef.current && startListeningRef.current) {
        listenRetryTimerRef.current = setTimeout(() => {
          if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current && !busyTurnRef.current) {
            startListeningRef.current && startListeningRef.current();
          }
        }, 200);
      } else {
        setCallPhase('muted');
      }
    };

    const speakNextChunk = () => {
      if (speechGenRef.current !== myGen || !activeCallRef.current || callStatusRef.current !== 'Connected') return;
      const chunk = speechQueueRef.current.shift();
      if (!chunk) {
        finishAllSpeech();
        return;
      }

      const wordCount = chunk.split(/\s+/).length;
      const onChunkDone = () => {
        if (speechGenRef.current !== myGen) return;
        if (ttsSafetyTimerRef.current) {
          clearTimeout(ttsSafetyTimerRef.current);
          ttsSafetyTimerRef.current = null;
        }
        window.__onNativeTtsDone = null;
        speakNextChunk();
      };
      const startSafetyTimer = () => {
        if (ttsSafetyTimerRef.current) clearTimeout(ttsSafetyTimerRef.current);
        ttsSafetyTimerRef.current = setTimeout(onChunkDone, Math.max(3200, wordCount * 650));
      };

      const fallbackSpeak = () => {
        startSafetyTimer();
        const pitch = currentGenderMode === 'boyfriend' ? 0.94 : 1.1;
        const lang = speechLangRef.current || 'en-IN';
        const activateFallbackBus = (spokenStr) => {
          const startedAt = performance.now();
          let activeWordIdx = -1;
          const clean = String(spokenStr || '');
          const estMs = Math.max(1200, clean.split(/\s+/).length * 380);
          if (typeof window !== 'undefined') {
            window.__SofiaSpeechBus = {
              active: true,
              source: 'fallback_tts',
              text: clean,
              onBoundary: (charIdx) => { activeWordIdx = Number(charIdx) || 0; },
              getLevel: () => {
                const dt = performance.now() - startedAt;
                if (dt > estMs + 1500 || !clean.length) return 0;
                const estimatedIndex = Math.min(clean.length - 1, Math.floor((dt / estMs) * clean.length));
                const pos = activeWordIdx >= 0 ? Math.min(clean.length - 1, activeWordIdx) : estimatedIndex;
                const ch = clean.charAt(pos).toLowerCase();
                if (/[\s.,!?;:]/.test(ch) || /[mbp]/.test(ch)) return 0;
                const phase = (dt % 190) / 190;
                const syllablePulse = Math.sin(Math.PI * phase);
                const baseOpen = /[aeiou]/.test(ch) ? 0.38 : 0.16;
                return Math.max(0, Math.min(0.86, baseOpen + syllablePulse * (/[aeiou]/.test(ch) ? 0.46 : 0.22)));
              },
              getViseme: () => {
                if (!clean.length) return 0;
                const dt = performance.now() - startedAt;
                const estimatedIndex = Math.min(clean.length - 1, Math.floor((dt / estMs) * clean.length));
                const pos = activeWordIdx >= 0 ? Math.min(clean.length - 1, activeWordIdx) : estimatedIndex;
                const ch = clean.charAt(pos).toLowerCase();
                if (/[\s.,!?;:]/.test(ch) || /[mbp]/.test(ch)) return 0;
                if (/[ouw]/.test(ch)) return 2;
                if (/[eiy]/.test(ch)) return 3;
                return 1;
              },
            };
          }
        };

        if (window.SofiaAndroid && typeof window.SofiaAndroid.speakNative === 'function') {
          window.__onNativeTtsDone = onChunkDone;
          try {
            const started = window.SofiaAndroid.speakNative.length >= 3
              ? window.SofiaAndroid.speakNative(chunk, pitch, lang)
              : window.SofiaAndroid.speakNative(chunk);
            if (started) {
              activateFallbackBus(chunk);
              return;
            }
          } catch (e) {}
        }

        if (typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
          try {
            const utter = new SpeechSynthesisUtterance(chunk);
            utter.lang = lang;
            utter.pitch = pitch;
            utter.rate = 1.02;
            utter.onstart = () => activateFallbackBus(chunk);
            utter.onboundary = (ev) => {
              if (window.__SofiaSpeechBus && typeof window.__SofiaSpeechBus.onBoundary === 'function') {
                window.__SofiaSpeechBus.onBoundary(ev.charIndex || 0);
              }
            };
            utter.onend = onChunkDone;
            utter.onerror = onChunkDone;
            activateFallbackBus(chunk);
            window.speechSynthesis.speak(utter);
            return;
          } catch (e) {}
        }

        activateFallbackBus(chunk);
        if (ttsSafetyTimerRef.current) clearTimeout(ttsSafetyTimerRef.current);
        ttsSafetyTimerRef.current = setTimeout(onChunkDone, 1400);
      };

      if (window.LocalTinyTTS && window.LocalTinyTTS.isLoaded()) {
        let fellBack = false;
        const triggerOnce = () => {
          if (!fellBack && speechGenRef.current === myGen && activeCallRef.current && callStatusRef.current === 'Connected') {
            fellBack = true;
            fallbackSpeak();
          }
        };
        window.LocalTinyTTS.speak(chunk, {
          onStarted: startSafetyTimer,
          onEnded: onChunkDone,
          onError: triggerOnce,
        }).then((ok) => {
          if (!ok) triggerOnce();
        });
        return;
      }

      fallbackSpeak();
    };

    speakNextChunk();
  }, [stopListening, stopSpeaking, stopBargeInMonitor, startBargeInMonitor, splitSpeechSentences, currentGenderMode]);

  const sendCallUtterance = useCallback(async (rawText, callOpts = {}) => {
    const text = (rawText || '').trim();
    const isVideoCall = !!callOpts.isVideoCall;
    const imageBase64 = callOpts.imageBase64 || null;
    if (!text || busyTurnRef.current || !activeCallRef.current) return;
    busyTurnRef.current = true;
    emptyRetryCountRef.current = 0;
    stopListening();
    setLiveTranscript(text);
    setSpeechStatusMsg('');
    setCallPhase('thinking');

    try {
      const reply = await onGenerateCallReply(text, { isVideoCall, imageBase64 });
      if (!activeCallRef.current) return;
      if (onCallTranscriptTurn) onCallTranscriptTurn(text, reply);
      busyTurnRef.current = false;
      speakCallText(reply);
    } catch (e) {
      busyTurnRef.current = false;
      if (activeCallRef.current) {
        speakCallText("Wait say that again babe, signal cut out for a second.");
      }
    } finally {
      busyTurnRef.current = false;
    }
  }, [onGenerateCallReply, onCallTranscriptTurn, speakCallText, stopListening]);

  const startListening = useCallback(() => {
    if (!activeCallRef.current || callStatusRef.current !== 'Connected' || busyTurnRef.current) {
      return;
    }
    if (isMutedRef.current) {
      setCallPhase('muted');
      return;
    }
    stopListening();
    setSpeechStatusMsg('');

    captureStopRef.current = startUnifiedSpeechCapture({
      lang: speechLangRef.current,
      onState: (st) => {
        if (!activeCallRef.current) return;
        setSpeechAvailable(true);
        setCallPhase(st === 'processing' ? 'thinking' : 'listening');
      },
      onMicLevel: (lvl) => {
        if (activeCallRef.current) setMicLevel(lvl);
      },
      onPartial: (partial) => {
        if (partial && activeCallRef.current) {
          emptyRetryCountRef.current = 0;
          setLiveTranscript(partial);
          setSpeechStatusMsg('');
        }
      },
      onResult: (finalText) => {
        captureStopRef.current = null;
        if (finalText && activeCallRef.current) {
          const isVideoCall = activeCallRef.current === 'Video';
          const imageBase64 = isVideoCall ? captureVideoFrame() : null;
          sendCallUtterance(finalText, { isVideoCall, imageBase64 });
        }
      },
      onPermission: (granted) => {
        if (!activeCallRef.current) return;
        if (granted) {
          setSpeechAvailable(true);
          emptyRetryCountRef.current = 0;
          setSpeechStatusMsg('');
          if (callStatusRef.current === 'Connected' && !isMutedRef.current) {
            listenRetryTimerRef.current = setTimeout(() => startListeningRef.current && startListeningRef.current(), 250);
          }
        } else {
          setSpeechAvailable(false);
          setCallPhase('permission_needed');
          setSpeechStatusMsg('Microphone permission denied — tap the orb to grant access.');
        }
      },
      onError: (kind) => {
        captureStopRef.current = null;
        if (!activeCallRef.current || callStatusRef.current !== 'Connected' || isMutedRef.current || busyTurnRef.current) return;

        if (kind === 'permission-denied') {
          setSpeechAvailable(false);
          setCallPhase('permission_needed');
          setSpeechStatusMsg('Allow microphone permission, then tap the orb to speak.');
          return;
        }
        if (kind === 'unavailable') {
          setSpeechAvailable(false);
          setCallPhase('unavailable');
          setSpeechStatusMsg('Speech service unavailable on this device — use quick lines below.');
          return;
        }
        if (kind === 'network') {
          setCallPhase('paused');
          setSpeechStatusMsg('Speech recognition needs internet — tap orb to retry.');
          return;
        }

        // Keep live call listening active seamlessly without auto-pausing on silence or recognizer reset
        emptyRetryCountRef.current += 1;
        const delay = kind === 'busy'
          ? 1100
          : emptyRetryCountRef.current >= 4
            ? 1400
            : 450;
        listenRetryTimerRef.current = setTimeout(() => {
          if (activeCallRef.current && callStatusRef.current === 'Connected' && !isMutedRef.current && !busyTurnRef.current) {
            startListeningRef.current && startListeningRef.current();
          }
        }, delay);
      },
    });
  }, [sendCallUtterance, stopListening, captureVideoFrame]);

  startListeningRef.current = startListening;

  const tapCallOrb = useCallback(() => {
    if (!activeCallRef.current || callStatusRef.current !== 'Connected' || busyTurnRef.current) return;
    if (callPhaseRef.current === 'speaking') {
      stopSpeaking();
    }
    if (callPhaseRef.current === 'permission_needed' && window.SofiaAndroid && typeof window.SofiaAndroid.ensureMicPermission === 'function') {
      const ok = window.SofiaAndroid.ensureMicPermission();
      if (!ok) return;
    }
    emptyRetryCountRef.current = 0;
    setIsMuted(false);
    isMutedRef.current = false;
    setSpeechAvailable(true);
    setSpeechStatusMsg('');
    startListening();
  }, [startListening, stopSpeaking]);

  const resolveCallOpener = useCallback(async (direction, reason) => {
    const preset = (pendingOpenerRef.current || '').trim();
    pendingOpenerRef.current = '';
    if (preset) return preset;
    const fallback = currentGenderMode === 'boyfriend'
      ? (direction === 'incoming' ? 'Heyy! Free ho? Bas tumhari aawaz sunne ka mann tha.' : 'Heyy! Good hearing your voice—din kaisa ja raha hai?')
      : (direction === 'incoming' ? 'Heyy! Free ho? Bas tumhari aawaz sunne ka mann tha.' : 'Heyy! Finally called me? Miss kar rahi thi tumhari aawaz.');
    if (typeof onGenerateCallOpener !== 'function') return fallback;
    try {
      const raced = await Promise.race([
        Promise.resolve(onGenerateCallOpener({ direction, reason })),
        new Promise((resolve) => setTimeout(() => resolve(''), 1800)),
      ]);
      return (typeof raced === 'string' && raced.trim()) ? raced.trim() : fallback;
    } catch (e) {
      return fallback;
    }
  }, [currentGenderMode, onGenerateCallOpener]);

  const endCall = useCallback(() => {
    const kind = activeCallRef.current;
    const dir = callDirectionRef.current;
    const reason = callReasonRef.current;
    const dur = callTimeRef.current;
    const wasConnected = callStatusRef.current === 'Connected';
    callSessionIdRef.current += 1;

    if (connectTimerRef.current) {
      clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }

    stopRingAudio();
    stopListening();
    stopSpeaking();
    stopCallVideo();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearIncomingCallNotification === 'function') {
        window.SofiaAndroid.clearIncomingCallNotification();
      }
    } catch (e) {}
    busyTurnRef.current = false;
    emptyRetryCountRef.current = 0;

    setActiveCall(null);
    setCallStatus('Idle');
    setCallDirection('outgoing');
    setCallReason('');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechStatusMsg('');

    if (wasConnected && kind) {
      if (onCallLogEvent) {
        onCallLogEvent({ kind, status: 'completed', duration: dur, direction: dir, reason });
      }
      if (onCallSummary) {
        const fmt = `${String(Math.floor(dur / 60)).padStart(2, '0')}:${String(dur % 60).padStart(2, '0')}`;
        onCallSummary(`${kind} call ended · ${fmt}`);
      }
    }
  }, [onCallLogEvent, onCallSummary, stopCallVideo, stopListening, stopRingAudio, stopSpeaking]);

  const declineIncomingCall = useCallback((opts = {}) => {
    const kind = activeCallRef.current || 'Voice';
    const reason = callReasonRef.current;
    const sendMissed = Boolean(opts.sendMissed);
    callSessionIdRef.current += 1;
    if (connectTimerRef.current) {
      clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
    stopRingAudio();
    stopListening();
    stopSpeaking();
    stopCallVideo();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearIncomingCallNotification === 'function') {
        window.SofiaAndroid.clearIncomingCallNotification();
      }
    } catch (e) {}
    busyTurnRef.current = false;
    emptyRetryCountRef.current = 0;
    pendingOpenerRef.current = '';
    setActiveCall(null);
    setCallStatus('Idle');
    setCallDirection('outgoing');
    setCallReason('');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechStatusMsg('');
    if (onCallLogEvent) {
      onCallLogEvent({ kind, status: sendMissed ? 'missed' : 'declined', duration: 0, direction: 'incoming', reason });
    }
    if (onCallSummary && sendMissed) {
      onCallSummary(`Missed ${kind.toLowerCase()} call from ${companionName || 'Sofia'}`);
    }
  }, [companionName, onCallLogEvent, onCallSummary, stopCallVideo, stopListening, stopRingAudio, stopSpeaking]);

  const answerIncomingCall = useCallback(() => {
    if (!activeCallRef.current || callStatusRef.current === 'Connected') return;
    const sessionId = callSessionIdRef.current;
    const reason = callReasonRef.current;
    stopRingAudio();
    try {
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.clearIncomingCallNotification === 'function') {
        window.SofiaAndroid.clearIncomingCallNotification();
      }
      if (typeof window !== 'undefined' && window.SofiaAndroid && typeof window.SofiaAndroid.ensureMicPermission === 'function') {
        window.SofiaAndroid.ensureMicPermission();
      }
    } catch (e) {}

    callStatusRef.current = 'Connected';
    setCallStatus('Connected');
    setCallPhase('thinking');
    setCallTime(0);
    if (durationIntervalRef.current) clearInterval(durationIntervalRef.current);
    durationIntervalRef.current = setInterval(() => setCallTime((p) => p + 1), 1000);

    resolveCallOpener('incoming', reason).then((greeting) => {
      if (callSessionIdRef.current !== sessionId || !activeCallRef.current || callStatusRef.current !== 'Connected') return;
      if (onCallTranscriptTurn) onCallTranscriptTurn('', greeting, { openerOnly: true });
      speakCallText(greeting);
    });
  }, [onCallTranscriptTurn, resolveCallOpener, speakCallText, stopRingAudio]);

  const startIncomingCall = useCallback((opts = {}) => {
    if (activeCallRef.current) return false;
    const kind = opts.kind || 'Voice';
    const reason = (opts.reason || 'Just wanted to talk').trim();
    const autoAnswer = Boolean(opts.autoAnswer);
    const sessionId = callSessionIdRef.current + 1;
    callSessionIdRef.current = sessionId;
    pendingOpenerRef.current = (opts.openerLine || '').trim();
    emptyRetryCountRef.current = 0;

    activeCallRef.current = kind;
    callStatusRef.current = 'Incoming';
    callDirectionRef.current = 'incoming';
    callReasonRef.current = reason;
    setActiveCall(kind);
    setCallStatus('Incoming');
    setCallDirection('incoming');
    setCallReason(reason);
    setCallPhase('incoming');
    setCallTime(0);
    setIsMuted(false);
    setSpeakerOn(true);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechAvailable(true);
    setSpeechStatusMsg('');

    if (autoAnswer) {
      setTimeout(() => {
        if (callSessionIdRef.current === sessionId && activeCallRef.current) {
          answerIncomingCall();
        }
      }, 120);
      return true;
    }

    playIncomingRingtone();
    startIncomingVibration();
    missedTimerRef.current = setTimeout(() => {
      if (callSessionIdRef.current === sessionId && callStatusRef.current === 'Incoming') {
        declineIncomingCall({ sendMissed: true });
      }
    }, 30000);
    return true;
  }, [answerIncomingCall, declineIncomingCall, playIncomingRingtone, startIncomingVibration]);

  const startCall = useCallback((kind = 'Voice', opts = {}) => {
    if (activeCallRef.current) return;
    const sessionId = callSessionIdRef.current + 1;
    const reason = (opts && opts.reason) || 'user_called';
    const ringMs = opts && opts.shortRing ? 900 : 1800;
    callSessionIdRef.current = sessionId;
    pendingOpenerRef.current = (opts && opts.openerLine) || '';
    emptyRetryCountRef.current = 0;
    activeCallRef.current = kind;
    callStatusRef.current = 'Calling...';
    callDirectionRef.current = 'outgoing';
    callReasonRef.current = reason;
    setActiveCall(kind);
    setCallStatus('Calling...');
    setCallDirection('outgoing');
    setCallReason('');
    setCallPhase('ringing');
    setCallTime(0);
    setIsMuted(false);
    setSpeakerOn(true);
    setLiveTranscript('');
    setCompanionLine('');
    setSpeechAvailable(true);
    setSpeechStatusMsg('');

    const notifyCamOff = () => {
      if (callSessionIdRef.current !== sessionId || activeCallRef.current !== 'Video') return;
      if (onErrorToast) {
        onErrorToast('Your camera is off — showing live companion video.');
      }
    };

    // Pre-request Android mic permission while ringing so connect -> listen (and Video cam prompt) doesn't collide
    let micAlreadyOk = true;
    try {
      if (window.SofiaAndroid && typeof window.SofiaAndroid.ensureMicPermission === 'function') {
        micAlreadyOk = !!window.SofiaAndroid.ensureMicPermission();
      }
    } catch (e) {}

    if (kind === 'Video') {
      if (micAlreadyOk) {
        startCallVideo().then((ok) => {
          if (!ok) notifyCamOff();
        });
      } else {
        const prevHandler = window.__onNativeAudioPermission;
        window.__onNativeAudioPermission = (granted) => {
          if (typeof prevHandler === 'function') prevHandler(granted);
          if (callSessionIdRef.current === sessionId && activeCallRef.current === 'Video') {
            startCallVideo().then((ok) => {
              if (!ok) notifyCamOff();
            });
          }
        };
      }
    }

    // Single shared AudioContext ringback chime
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        ringAudioCtxRef.current = ctx;
        if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
          const res = ctx.resume();
          if (res && typeof res.catch === 'function') res.catch(() => {});
        }
        const playRingBurst = () => {
          try {
            const now = ctx.currentTime;
            [523.25, 659.25].forEach((freq, i) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(freq, now + i * 0.16);
              gain.gain.setValueAtTime(0.035, now + i * 0.16);
              gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.24);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + i * 0.16);
              osc.stop(now + i * 0.16 + 0.24);
            });
          } catch (e) {}
        };
        playRingBurst();
        ringIntervalRef.current = setInterval(playRingBurst, 1800);
      }
    } catch (e) {}

    connectTimerRef.current = setTimeout(() => {
      if (callSessionIdRef.current !== sessionId || !activeCallRef.current) return;
      stopRingAudio();
      callStatusRef.current = 'Connected';
      setCallStatus('Connected');
      setCallPhase('thinking');
      durationIntervalRef.current = setInterval(() => setCallTime((p) => p + 1), 1000);
      resolveCallOpener('outgoing', reason).then((greeting) => {
        if (callSessionIdRef.current !== sessionId || !activeCallRef.current || callStatusRef.current !== 'Connected') return;
        speakCallText(greeting);
      });
    }, ringMs);
  }, [onErrorToast, resolveCallOpener, speakCallText, startCallVideo, stopRingAudio]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      if (next) {
        stopListening();
        setCallPhase('muted');
        setSpeechStatusMsg('');
      } else if (callStatusRef.current === 'Connected') {
        emptyRetryCountRef.current = 0;
        listenRetryTimerRef.current = setTimeout(() => startListeningRef.current && startListeningRef.current(), 120);
      }
      return next;
    });
  }, [stopListening]);

  const toggleSpeaker = useCallback(() => {
    setSpeakerOn((prev) => {
      const next = !prev;
      if (!next) stopSpeaking();
      return next;
    });
  }, [stopSpeaking]);

  const toggleVideo = useCallback(async () => {
    if (videoOn) {
      stopCallVideo();
    } else {
      const ok = await startCallVideo();
      if (!ok && onErrorToast) {
        onErrorToast('Camera unavailable or permission denied.');
      }
    }
  }, [onErrorToast, startCallVideo, stopCallVideo, videoOn]);

  // Escape hangs up active call cleanly + cleanup on unmount
  useEffect(() => {
    if (!activeCall) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        endCall();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCall, endCall]);

  useEffect(() => () => {
    stopRingAudio();
    stopListening();
    stopSpeaking();
    stopCallVideo();
    if (connectTimerRef.current) clearTimeout(connectTimerRef.current);
    if (durationIntervalRef.current) clearInterval(durationIntervalRef.current);
  }, [stopCallVideo, stopListening, stopRingAudio, stopSpeaking]);

  return {
    activeCall,
    callStatus,
    callDirection,
    callReason,
    callPhase,
    callTime,
    isMuted,
    speakerOn,
    videoOn,
    micLevel,
    liveTranscript,
    companionLine,
    speechAvailable,
    speechStatusMsg,
    speechLang,
    setSpeechLang,
    bargeInActive,
    callVideoRef,
    captureVideoFrame,
    startCall,
    startIncomingCall,
    answerIncomingCall,
    declineIncomingCall,
    endCall,
    tapCallOrb,
    toggleMute,
    toggleSpeaker,
    toggleVideo,
    sendCallUtterance,
  };
};
