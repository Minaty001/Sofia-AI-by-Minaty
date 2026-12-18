/* ═════════════════════════════════════════════════════════════════════
   Sofia Video Call Live Anime Companion Stage
   Renders large high-res versions of the 4 floating mascot characters
   (Sofia, Yumiella, Hanabi, Vivy) with selectable outfits, real-time
   audio-driven lip-syncing, blinking, facial reactions, body movement,
   and interactive gestures.
   ═════════════════════════════════════════════════════════════════════ */

const VIDEOCALL_OUTFITS = [
  { id: 'casual', label: 'Casual', icon: 'sparkles', backdrop: 'from-rose-950/75 via-[#18222B] to-[#0B141A]', accent: '#FB7185' },
  { id: 'office_suit', label: 'Office Suit', icon: 'briefcase', backdrop: 'from-slate-900 via-[#15202E] to-[#0B141A]', accent: '#60A5FA' },
  { id: 'formal_dress', label: 'Formal', icon: 'star', backdrop: 'from-purple-950/80 via-[#1B152A] to-[#0B141A]', accent: '#C084FC' },
  { id: 'nighty', label: 'Nighty', icon: 'moon', backdrop: 'from-fuchsia-950/75 via-[#211529] to-[#0B141A]', accent: '#F472B6' },
  { id: 'swimsuit', label: 'Swimsuit', icon: 'sun', backdrop: 'from-cyan-950/80 via-[#0E2633] to-[#0B141A]', accent: '#22D3EE' },
  { id: 'sports_dress', label: 'Sports', icon: 'zap', backdrop: 'from-emerald-950/80 via-[#0E241F] to-[#0B141A]', accent: '#34D399' },
];

const VIDEOCALL_GESTURES = [
  { id: 'wave', label: 'Wave', emoji: '👋' },
  { id: 'flying_kiss', label: 'Kiss', emoji: '😘' },
  { id: 'cheer', label: 'Cheer', emoji: '✨' },
  { id: 'shy_blush', label: 'Shy', emoji: '😳' },
  { id: 'think', label: 'Think', emoji: '🤔' },
];

const VIDEOCALL_DEFAULT_MANIFEST = {
  sofia: {
    outfits: ['casual', 'office_suit', 'formal_dress', 'nighty', 'swimsuit', 'sports_dress'],
    landmarks: {
      leftEye: [0.375, 0.286],
      rightEye: [0.548, 0.272],
      eyeW: 0.068,
      eyeH: 0.048,
      mouth: [0.478, 0.376],
      mouthW: 0.062,
      leftBlush: [0.365, 0.334],
      rightBlush: [0.578, 0.320],
      skinHex: '#fddfc9',
      shadowHex: '#e3bdab',
      lipHex: '#d97a7c',
    },
  },
  yumiella: {
    outfits: ['casual', 'office_suit', 'formal_dress', 'nighty'],
    landmarks: {
      leftEye: [0.415, 0.233],
      rightEye: [0.573, 0.233],
      eyeW: 0.064,
      eyeH: 0.044,
      mouth: [0.494, 0.308],
      mouthW: 0.056,
      leftBlush: [0.398, 0.272],
      rightBlush: [0.590, 0.272],
      skinHex: '#fbe3d1',
      shadowHex: '#e1c1b3',
      lipHex: '#d47d86',
    },
  },
  hanabi: {
    outfits: ['casual', 'office_suit', 'formal_dress', 'nighty', 'swimsuit', 'sports_dress'],
    landmarks: {
      leftEye: [0.500, 0.228],
      rightEye: [0.623, 0.236],
      eyeW: 0.052,
      eyeH: 0.032,
      mouth: [0.548, 0.322],
      mouthW: 0.056,
      leftBlush: [0.488, 0.276],
      rightBlush: [0.622, 0.280],
      skinHex: '#f1ccbe',
      shadowHex: '#d4aa9b',
      lipHex: '#cc5a52',
    },
  },
  vivy: {
    is3D: true,
    modelUrl: 'assets/models/vivy.glb',
    outfits: ['casual', 'office_suit', 'formal_dress', 'nighty', 'swimsuit', 'sports_dress'],
    // 2D fallback is the Sofia local portrait, so use its face landmarks too.
    landmarks: { leftEye: [0.375, 0.286], rightEye: [0.548, 0.272], eyeW: 0.068, eyeH: 0.048, mouth: [0.478, 0.376], mouthW: 0.062, leftBlush: [0.365, 0.334], rightBlush: [0.578, 0.320], skinHex: '#fddfc9', shadowHex: '#e3bdab', lipHex: '#d97a7c' },
  },
};

function getCallTimeMood(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 5 && hour < 11) {
    return { id: 'morning', label: 'Morning', icon: '☀️', accent: '#FBBF77', background: 'linear-gradient(180deg, #F4C99F 0%, #9BB6C8 43%, #263B52 100%)' };
  }
  if (hour >= 11 && hour < 17) {
    return { id: 'day', label: 'Daylight', icon: '🌤️', accent: '#7DD3FC', background: 'linear-gradient(180deg, #73B7DE 0%, #B6D1D6 46%, #29475B 100%)' };
  }
  if (hour >= 17 && hour < 20) {
    return { id: 'evening', label: 'Evening', icon: '🌇', accent: '#F59E8B', background: 'linear-gradient(180deg, #C27A79 0%, #63536F 48%, #18283D 100%)' };
  }
  return { id: 'night', label: 'Night', icon: '🌙', accent: '#818CF8', background: 'linear-gradient(180deg, #111A36 0%, #25294D 48%, #09131F 100%)' };
}

function detectCallReaction({ companionLine = '', liveTranscript = '', callPhase = 'listening', callStatus = 'Connected', moodVal = 0, ferResult = null }) {
  const txt = `${String(companionLine || '')} ${callPhase === 'thinking' ? String(liveTranscript || '') : ''}`.toLowerCase();
  if (callStatus !== 'Connected') {
    return { emotion: 'happy', gesture: 'wave', blush: 0.25, label: callStatus === 'Incoming' ? 'Calling you~' : 'Connecting...' };
  }
  if (callPhase === 'thinking') {
    return { emotion: 'thinking', gesture: 'think', blush: 0.12, label: 'Thinking...' };
  }
  if (/\b(kiss|muah|pyaar|love|jaan|baby|darling|miss you|romantic|hug|dil)\b|😘|💋|❤️|💖|💕/.test(txt)) {
    return { emotion: 'love', gesture: 'flying_kiss', blush: 0.88, label: 'Affectionate 💖' };
  }
  if (/\b(shy|blush|cute|sundar|pretty|beautiful|handsome|gorgeous|hot|naughty|sharma)\b|😳|🥰|🙈/.test(txt)) {
    return { emotion: 'shy', gesture: 'shy_blush', blush: 0.95, label: 'Blushing 😳' };
  }
  if (/\b(haha|hehe|lol|funny|yay|awesome|amazing|party|celebrate|happy|excited|maza)\b|😂|🤣|🎉|✨|😊/.test(txt)) {
    return { emotion: 'happy', gesture: 'cheer', blush: 0.45, label: 'Cheerful ✨' };
  }
  if (/\b(what|really|omg|whoa|wait|kya|sach|seriously|surprise)\b|😮|😲|🤯/.test(txt)) {
    return { emotion: 'surprised', gesture: 'smile', blush: 0.3, label: 'Surprised 😮' };
  }
  if (/\b(hi|hello|hey|heyy|morning|night|bye|welcome|namaste)\b|👋/.test(txt)) {
    return { emotion: 'happy', gesture: 'wave', blush: 0.3, label: 'Greeting 👋' };
  }
  if (/\b(sorry|sad|tired|upset|hurt|cry|miss|lonely|take care)\b|🥺|😢/.test(txt)) {
    return { emotion: 'caring', gesture: 'nod', blush: 0.2, label: 'Caring 🤍' };
  }
  if (callPhase === 'listening') {
    const ferEmo = ferResult && ferResult.emotion ? String(ferResult.emotion).toLowerCase() : '';
    if (ferEmo === 'happy') return { emotion: 'happy', gesture: 'listen', blush: 0.4, label: 'Smiling with you' };
    if (ferEmo === 'sad' || ferEmo === 'tired') return { emotion: 'caring', gesture: 'listen', blush: 0.2, label: 'Listening gently' };
    return { emotion: 'neutral', gesture: 'listen', blush: 0.22, label: 'Listening...' };
  }
  if (moodVal >= 2) {
    return { emotion: 'happy', gesture: 'smile', blush: 0.45, label: 'Happy' };
  }
  return { emotion: 'happy', gesture: 'smile', blush: 0.28, label: callPhase === 'speaking' ? 'Speaking' : 'With you' };
}

function drawAnimeFaceOverlay(ctx, w, h, lm, state) {
  ctx.clearRect(0, 0, w, h);
  if (!lm) return;

  const { lipLevel, viseme, blinkAmt, emotion, blushAmt, tapPulse } = state;

  // 1. Soft Anime Cheek Blush
  const totalBlush = Math.min(1, Math.max(0, blushAmt + (tapPulse > 0 ? 0.35 : 0)));
  if (totalBlush > 0.08 && lm.leftBlush && lm.rightBlush) {
    [lm.leftBlush, lm.rightBlush].forEach(([bxN, byN]) => {
      const bx = bxN * w;
      const by = byN * h;
      const rx = w * 0.055;
      const ry = h * 0.022;
      const grad = ctx.createRadialGradient(bx, by, 1, bx, by, rx);
      grad.addColorStop(0, `rgba(255, 105, 135, ${(0.42 * totalBlush).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 105, 135, 0)');
      ctx.save();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      if (totalBlush > 0.55) {
        ctx.strokeStyle = `rgba(244, 63, 94, ${(0.42 * (totalBlush - 0.4)).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, w * 0.003);
        ctx.lineCap = 'round';
        for (let k = -1; k <= 1; k += 1) {
          const sx = bx + k * (w * 0.014);
          ctx.beginPath();
          ctx.moveTo(sx - w * 0.005, by + h * 0.006);
          ctx.lineTo(sx + w * 0.006, by - h * 0.006);
          ctx.stroke();
        }
      }
      ctx.restore();
    });
  }

  // 2. Eye Blink, Wink & Happy Crescent Eyes
  const drawEyeCover = (eyePos, isWinkSide) => {
    const ex = eyePos[0] * w;
    const ey = eyePos[1] * h;
    const ew = (lm.eyeW || 0.062) * w;
    const eh = (lm.eyeH || 0.044) * h;
    const isHappyArc = emotion === 'happy' && blinkAmt < 0.2 && tapPulse > 0;
    const closeAmt = isWinkSide ? Math.max(blinkAmt, 0.96) : (isHappyArc ? 0.96 : blinkAmt);
    if (closeAmt <= 0.05) return;

    ctx.save();
    ctx.globalAlpha = Math.min(1, closeAmt * 1.15);
    // Feathered skin eyelid cover
    const lidGrad = ctx.createRadialGradient(ex, ey, ew * 0.15, ex, ey, ew * 0.72);
    lidGrad.addColorStop(0, lm.skinHex || '#fddfc9');
    lidGrad.addColorStop(0.82, lm.skinHex || '#fddfc9');
    lidGrad.addColorStop(1, 'rgba(253, 223, 201, 0)');
    ctx.fillStyle = lidGrad;
    ctx.beginPath();
    ctx.ellipse(ex, ey, ew * 0.72, eh * 0.78 * closeAmt + 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyelash curve (downward curve for calm blink, upward ^ arc for happy/wink)
    if (closeAmt > 0.45) {
      ctx.strokeStyle = '#3b2420';
      ctx.lineWidth = Math.max(2, w * 0.0052);
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (isWinkSide || isHappyArc || emotion === 'love') {
        ctx.moveTo(ex - ew * 0.44, ey + eh * 0.14);
        ctx.quadraticCurveTo(ex, ey - eh * 0.34, ex + ew * 0.44, ey + eh * 0.14);
      } else {
        ctx.moveTo(ex - ew * 0.44, ey - eh * 0.04);
        ctx.quadraticCurveTo(ex, ey + eh * 0.24 * closeAmt, ex + ew * 0.44, ey - eh * 0.04);
      }
      ctx.stroke();
    }
    ctx.restore();
  };

  if (lm.leftEye && lm.rightEye) {
    const winkLeft = emotion === 'wink' || (emotion === 'love' && tapPulse > 0);
    drawEyeCover(lm.leftEye, winkLeft);
    drawEyeCover(lm.rightEye, false);
  }

  // 3. Real-Time Audio-Driven Mouth Lip-Sync
  if (lm.mouth) {
    const mx = lm.mouth[0] * w;
    const my = lm.mouth[1] * h;
    const mw = (lm.mouthW || 0.058) * w;
    const open = Math.max(0, Math.min(1, lipLevel));
    const kissMode = emotion === 'love' && open < 0.12 && tapPulse > 0;
    const surprisedMode = emotion === 'surprised' && open < 0.15;
    const activeOpen = surprisedMode ? 0.45 : open;

    if (activeOpen > 0.045 || kissMode) {
      ctx.save();
      // Smooth skin patch covering static closed mouth line
      const patchGrad = ctx.createRadialGradient(mx, my, mw * 0.15, mx, my, mw * 0.72);
      patchGrad.addColorStop(0, lm.skinHex || '#fddfc9');
      patchGrad.addColorStop(0.76, lm.skinHex || '#fddfc9');
      patchGrad.addColorStop(1, 'rgba(253, 223, 201, 0)');
      ctx.fillStyle = patchGrad;
      ctx.beginPath();
      ctx.ellipse(mx, my + h * 0.004, mw * 0.76, mw * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      if (kissMode) {
        ctx.strokeStyle = lm.lipHex || '#d97a7c';
        ctx.lineWidth = Math.max(1.8, w * 0.0045);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(mx, my - mw * 0.06, mw * 0.13, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(mx, my + mw * 0.07, mw * 0.13, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
      } else {
        // Viseme mouth shape: 0=closed, 1=aa(wide), 2=oh/oo(round), 3=ee(smile)
        const vType = surprisedMode ? 2 : viseme;
        const mouthRx = vType === 2 ? mw * (0.22 + activeOpen * 0.12) : vType === 3 ? mw * (0.38 + activeOpen * 0.12) : mw * (0.30 + activeOpen * 0.13);
        const mouthRy = vType === 2 ? mw * (0.14 + activeOpen * 0.24) : vType === 3 ? mw * (0.08 + activeOpen * 0.18) : mw * (0.09 + activeOpen * 0.28);

        // Dark rose mouth interior
        ctx.fillStyle = '#7f2432';
        ctx.beginPath();
        if (vType === 2) {
          ctx.ellipse(mx, my + mouthRy * 0.22, mouthRx, mouthRy, 0, 0, Math.PI * 2);
        } else {
          ctx.moveTo(mx - mouthRx, my - mouthRy * 0.15);
          ctx.quadraticCurveTo(mx, my - mouthRy * 0.35, mx + mouthRx, my - mouthRy * 0.15);
          ctx.quadraticCurveTo(mx + mouthRx * 0.88, my + mouthRy * 1.15, mx, my + mouthRy * 1.18);
          ctx.quadraticCurveTo(mx - mouthRx * 0.88, my + mouthRy * 1.15, mx - mouthRx, my - mouthRy * 0.15);
        }
        ctx.fill();

        // Soft pink tongue inside open mouth
        if (activeOpen > 0.25) {
          ctx.save();
          ctx.clip();
          ctx.fillStyle = '#ec7687';
          ctx.beginPath();
          ctx.ellipse(mx, my + mouthRy * 0.88, mouthRx * 0.72, mouthRy * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();

          // Subtle upper anime teeth glint
          if (vType !== 2 && activeOpen > 0.3) {
            ctx.fillStyle = 'rgba(255, 250, 250, 0.92)';
            ctx.fillRect(mx - mouthRx * 0.68, my - mouthRy * 0.32, mouthRx * 1.36, mouthRy * 0.32);
          }
          ctx.restore();
        }

        // Crisp upper lip contour
        ctx.strokeStyle = '#5c262b';
        ctx.lineWidth = Math.max(1.3, w * 0.0032);
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (vType === 2) {
          ctx.ellipse(mx, my + mouthRy * 0.22, mouthRx, mouthRy, 0, 0, Math.PI * 2);
        } else {
          ctx.moveTo(mx - mouthRx, my - mouthRy * 0.15);
          ctx.quadraticCurveTo(mx, my - mouthRy * 0.35, mx + mouthRx, my - mouthRy * 0.15);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}

const VideoCallCompanionStage = memo(({
  characterId = 'sofia',
  outfitId = 'casual',
  onChangeCharacter,
  onChangeOutfit,
  callStatus,
  callPhase,
  companionLine,
  liveTranscript = '',
  moodVal = 0,
  ferResult = null,
  onTapCharacter,
}) => {
  const [manifest, setManifest] = useState(null);
  const [manualGesture, setManualGesture] = useState(null);
  const [tapPulse, setTapPulse] = useState(0);
  const [showWardrobe, setShowWardrobe] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [vivyLoaded, setVivyLoaded] = useState(false);
  const [vivyFailed, setVivyFailed] = useState(false);
  const [timeMood, setTimeMood] = useState(() => getCallTimeMood());

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const vivyWrapRef = useRef(null);
  const vivyCtrlRef = useRef(null);
  const motionWrapRef = useRef(null);
  const manualGestureTimerRef = useRef(null);
  const tapTimerRef = useRef(null);
  const smoothedLipRef = useRef(0);
  const lastLipTickRef = useRef(0);
  const blinkStateRef = useRef({ nextAt: 2200, startedAt: 0 });

  const reducedMotion = useMemo(() => {
    try {
      return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
      return false;
    }
  }, []);

  useEffect(() => {
    const refreshTimeMood = () => setTimeMood(getCallTimeMood());
    refreshTimeMood();
    const timer = setInterval(refreshTimeMood, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('assets/videocall/manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && data.characters) setManifest(data.characters);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const charMeta = useMemo(
    () => ANIME_MASCOT_CHARACTERS.find((c) => c.id === characterId) || ANIME_MASCOT_CHARACTERS.find((c) => c.id === 'sofia') || ANIME_MASCOT_CHARACTERS[0],
    [characterId]
  );

  const defaultCfg = VIDEOCALL_DEFAULT_MANIFEST[charMeta.id] || VIDEOCALL_DEFAULT_MANIFEST.sofia;
  const manifestOutfits = manifest && manifest[charMeta.id] ? manifest[charMeta.id] : null;
  const availableOutfitIds = useMemo(() => {
    if (manifestOutfits) {
      const keys = Object.keys(manifestOutfits);
      if (keys.length > 0) return keys;
    }
    return defaultCfg.outfits || ['casual'];
  }, [defaultCfg, manifestOutfits]);

  const activeOutfitId = availableOutfitIds.includes(outfitId) ? outfitId : availableOutfitIds[0];
  const outfitMeta = useMemo(
    () => VIDEOCALL_OUTFITS.find((o) => o.id === activeOutfitId) || VIDEOCALL_OUTFITS[0],
    [activeOutfitId]
  );

  const activeOutfitEntry = manifestOutfits && manifestOutfits[activeOutfitId] ? manifestOutfits[activeOutfitId] : null;
  const portraitUrl = activeOutfitEntry ? activeOutfitEntry.url : `assets/videocall/${charMeta.id === 'vivy' ? 'sofia' : charMeta.id}/${activeOutfitId}.webp`;
  const landmarks = (activeOutfitEntry && activeOutfitEntry.landmarks) || defaultCfg.landmarks || null;
  const is3D = !!defaultCfg.is3D && !vivyFailed;

  useEffect(() => {
    setVivyFailed(false);
    setVivyLoaded(false);
  }, [charMeta.id]);

  const autoReaction = useMemo(
    () => detectCallReaction({ companionLine, liveTranscript, callPhase, callStatus, moodVal, ferResult }),
    [companionLine, liveTranscript, callPhase, callStatus, moodVal, ferResult]
  );

  const activeGesture = manualGesture || (
    callPhase === 'speaking' && ['smile', 'nod', 'listen'].includes(autoReaction.gesture)
      ? 'talk'
      : autoReaction.gesture
  );
  const activeEmotion = manualGesture === 'flying_kiss'
    ? 'love'
    : manualGesture === 'shy_blush'
      ? 'shy'
      : manualGesture === 'cheer'
        ? 'happy'
        : manualGesture === 'think'
          ? 'thinking'
          : autoReaction.emotion;

  const triggerGesture = useCallback((gestureId) => {
    if (manualGestureTimerRef.current) clearTimeout(manualGestureTimerRef.current);
    setManualGesture(gestureId);
    setTapPulse((p) => p + 1);
    manualGestureTimerRef.current = setTimeout(() => setManualGesture(null), 3200);
  }, []);

  useEffect(() => () => {
    if (manualGestureTimerRef.current) clearTimeout(manualGestureTimerRef.current);
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
  }, []);

  // Mount 3D Vivy engine when Vivy is active
  useEffect(() => {
    if (!is3D) return undefined;
    if (!vivyWrapRef.current || !window.Mascot3DEngine) {
      setVivyFailed(true);
      return undefined;
    }
    setVivyLoaded(false);
    const wrap = vivyWrapRef.current;
    const w = Math.max(260, wrap.clientWidth || 340);
    const h = Math.max(320, wrap.clientHeight || 440);
    const ctrl = window.Mascot3DEngine.mount(wrap, {
      modelUrl: defaultCfg.modelUrl || 'assets/models/vivy.glb',
      fullBody: true,
      targetFps: 30,
      size: w,
      height: h,
      action: activeGesture,
      outfitId: activeOutfitId,
      videoCallMode: true,
      laserColor: charMeta.laserColor || '#38BDF8',
      reducedMotion,
      onLoad: () => setVivyLoaded(true),
      onError: () => { setVivyLoaded(false); setVivyFailed(true); },
    });
    vivyCtrlRef.current = ctrl;

    const onResize = () => {
      if (!vivyWrapRef.current || !vivyCtrlRef.current) return;
      vivyCtrlRef.current.setSize(
        Math.max(260, vivyWrapRef.current.clientWidth || 340),
        Math.max(320, vivyWrapRef.current.clientHeight || 440)
      );
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (vivyCtrlRef.current) {
        vivyCtrlRef.current.dispose();
        vivyCtrlRef.current = null;
      }
    };
  }, [is3D, defaultCfg.modelUrl, charMeta.laserColor, reducedMotion]);

  useEffect(() => {
    if (vivyCtrlRef.current && vivyCtrlRef.current.setOutfit) {
      vivyCtrlRef.current.setOutfit(activeOutfitId);
    }
  }, [activeOutfitId]);

  useEffect(() => {
    if (vivyCtrlRef.current) {
      vivyCtrlRef.current.setAction(activeGesture);
      if (vivyCtrlRef.current.setExpression) {
        vivyCtrlRef.current.setExpression(activeEmotion);
      }
      vivyCtrlRef.current.setGaze(gaze.x, gaze.y);
    }
  }, [activeGesture, activeEmotion, gaze.x, gaze.y]);

  // 60fps Lip-Sync, Blinking & Breathing Loop (2D Canvas + 3D Vivy Sync)
  useEffect(() => {
    let rafId = 0;
    const startTs = performance.now();
    lastLipTickRef.current = startTs;

    const tick = (now) => {
      const t = (now - startTs) / 1000;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastLipTickRef.current) / 1000));
      lastLipTickRef.current = now;
      const bus = typeof window !== 'undefined' ? window.__SofiaSpeechBus : null;
      let targetLip = 0;
      let viseme = 0;
      if (callPhase === 'speaking' && bus && bus.active && typeof bus.getLevel === 'function') {
        targetLip = Math.max(0, Math.min(1, Number(bus.getLevel()) || 0));
        viseme = typeof bus.getViseme === 'function' ? (Number(bus.getViseme()) || 0) : 1;
      }
      const lipSmoothing = 1 - Math.exp(-dt / 0.075);
      smoothedLipRef.current += (targetLip - smoothedLipRef.current) * lipSmoothing;
      if (smoothedLipRef.current < 0.012) smoothedLipRef.current = 0;

      // Drive 3D Vivy lip-sync
      if (is3D && vivyCtrlRef.current && vivyCtrlRef.current.setLipSync) {
        vivyCtrlRef.current.setLipSync(smoothedLipRef.current, viseme);
      }

      // Drive 2D portrait canvas overlay + subtle breathing/speaking bob
      if (!is3D && canvasRef.current && landmarks) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Natural blink every 2.8 - 4.4s
          let blinkAmt = 0;
          const bs = blinkStateRef.current;
          if (now >= bs.nextAt) {
            if (!bs.startedAt) bs.startedAt = now;
            const elapsed = now - bs.startedAt;
            if (elapsed < 160) {
              blinkAmt = elapsed < 80 ? elapsed / 80 : (160 - elapsed) / 80;
            } else {
              bs.startedAt = 0;
              bs.nextAt = now + 2600 + Math.random() * 2000;
            }
          }
          drawAnimeFaceOverlay(ctx, canvas.width, canvas.height, landmarks, {
            lipLevel: smoothedLipRef.current,
            viseme,
            blinkAmt,
            emotion: activeEmotion,
            blushAmt: autoReaction.blush,
            tapPulse,
          });
        }
      }

      if (motionWrapRef.current && !reducedMotion) {
        const breatheY = Math.sin(t * 1.55) * 0.9;
        const speakBob = callPhase === 'speaking' ? Math.sin(t * 5.2) * smoothedLipRef.current * 0.9 : 0;
        const listenNod = callPhase === 'listening' ? Math.sin(t * 1.45) * 0.65 : 0;
        const gesturePulse = activeGesture === 'wave' ? Math.sin(t * 2.2) * 0.35
          : activeGesture === 'cheer' ? Math.max(0, Math.sin(t * 1.8)) * 0.7
            : activeGesture === 'think' ? Math.sin(t * 1.1) * 0.25
              : activeGesture === 'shy_blush' ? Math.sin(t * 0.9) * 0.3 : 0;
        const swayDeg = Math.sin(t * 0.8) * 0.22 + (gaze.x * 1.0) + gesturePulse;
        const tiltX = -gaze.y * 0.8 + (callPhase === 'listening' ? 0.45 : 0);
        const scaleBreath = 1 + Math.sin(t * 1.55) * 0.003;
        motionWrapRef.current.style.transform =
          `perspective(900px) translate3d(${(gaze.x * 2.2).toFixed(1)}px, ${(breatheY + speakBob + listenNod).toFixed(1)}px, 0) ` +
          `rotateY(${(gaze.x * 1.6).toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateZ(${swayDeg.toFixed(2)}deg) scale(${scaleBreath.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [is3D, callPhase, landmarks, activeEmotion, activeGesture, autoReaction.blush, tapPulse, reducedMotion, gaze.x, gaze.y]);

  const handlePointerMove = (e) => {
    if (!stageRef.current || reducedMotion) return;
    const rect = stageRef.current.getBoundingClientRect();
    const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return;
    const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2));
    setGaze({ x: nx, y: ny });
  };

  const handleStageTap = () => {
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    setTapPulse((p) => p + 1);
    tapTimerRef.current = setTimeout(() => setTapPulse(0), 2200);
    if (callPhase === 'speaking' && onTapCharacter) {
      onTapCharacter();
    } else if (!manualGesture) {
      triggerGesture('flying_kiss');
    }
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handlePointerMove}
      onTouchMove={handlePointerMove}
      onMouseLeave={() => setGaze({ x: 0, y: 0 })}
      className={`relative w-full h-full flex flex-col items-center justify-end overflow-hidden bg-gradient-to-b ${outfitMeta.backdrop} select-none`}
      data-time-of-day={timeMood.id}
      style={{ backgroundImage: timeMood.background, backgroundColor: '#0B141A' }}
    >
      {/* Ambient Studio Rim Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto w-72 h-72 rounded-full blur-3xl opacity-35 transition-colors duration-500"
        style={{ background: timeMood.accent, opacity: 0.24 }}
        aria-hidden="true"
      />

      {/* Reaction Mood Pill */}
      <div className="absolute top-14 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white/95 shadow">
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: outfitMeta.accent }} />
        <span>{charMeta.name.split(' ')[0]} · {outfitMeta.label}</span>
        <span className="text-white/60">·</span>
        <span className="text-emerald-300">{autoReaction.label}</span>
        <span className="text-white/60">·</span>
        <span className="text-white/75">{timeMood.icon} {timeMood.label}</span>
      </div>

      {/* Interactive Live Character Viewport */}
      <button
        type="button"
        onClick={handleStageTap}
        aria-label={`Interact with ${charMeta.name} (${autoReaction.label})`}
        className="relative flex-1 w-full flex items-end justify-center overflow-hidden focus:outline-none cursor-pointer"
      >
        {/* Gesture FX Particles */}
        {!reducedMotion && (activeGesture === 'flying_kiss' || activeEmotion === 'love') && (
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className="absolute text-xl"
                style={{
                  left: `${36 + idx * 9}%`,
                  bottom: '46%',
                  animation: 'chibi-heart-fly 1.7s ease-out infinite',
                  animationDelay: `${idx * 0.32}s`,
                }}
              >
                💖
              </span>
            ))}
          </div>
        )}
        {!reducedMotion && (activeGesture === 'cheer' || activeEmotion === 'happy') && (
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className="absolute text-base"
                style={{
                  left: `${28 + idx * 21}%`,
                  top: `${24 + (idx % 2) * 14}%`,
                  animation: 'chibi-mote-rise 1.9s ease-out infinite',
                  animationDelay: `${idx * 0.4}s`,
                }}
              >
                ✨
              </span>
            ))}
          </div>
        )}
        {!reducedMotion && activeGesture === 'wave' && (
          <div className="pointer-events-none absolute top-[22%] right-[22%] z-20 text-2xl animate-bounce" aria-hidden="true">
            👋
          </div>
        )}
        {!reducedMotion && activeGesture === 'think' && (
          <div className="pointer-events-none absolute top-[18%] right-[22%] z-20 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white border border-white/25 animate-pulse" aria-hidden="true">
            💭 ...
          </div>
        )}

        {is3D ? (
          <div className="relative w-full h-full max-w-[440px] flex items-end justify-center">
            <div ref={vivyWrapRef} className="w-full h-full min-h-[340px]" />
            {!vivyLoaded && (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-white/70">
                Loading 3D {charMeta.name}...
              </div>
            )}
          </div>
        ) : (
          <div ref={motionWrapRef} className="relative h-[94%] max-h-[600px] aspect-[3/4] flex items-end justify-center" style={{ transformOrigin: 'center bottom', willChange: 'transform' }}>
            <img
              src={portraitUrl}
              alt={`${charMeta.name} in ${outfitMeta.label}`}
              className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,0,0,0.65)] pointer-events-none"
            />
            <canvas
              ref={canvasRef}
              width={480}
              height={640}
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            />
          </div>
        )}
      </button>

      {/* Quick Gesture + Wardrobe Bar */}
      <div className="relative z-20 w-full max-w-md px-3 pb-2 flex flex-col gap-1.5">
        {showWardrobe && (
          <div className="rounded-2xl bg-black/70 backdrop-blur-xl border border-white/15 p-2.5 space-y-2 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between gap-1 overflow-x-auto pb-0.5">
              {ANIME_MASCOT_CHARACTERS.map((ch) => {
                const active = ch.id === charMeta.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onChangeCharacter && onChangeCharacter(ch.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap border transition-all btn-press ${
                      active
                        ? 'bg-[#00A884] text-[#0B141A] border-[#06CF9C]'
                        : 'bg-white/10 text-white/90 border-white/15 hover:bg-white/20'
                    }`}
                  >
                    {ch.thumbUrl && (
                      <img src={ch.thumbUrl} alt="" className="w-4 h-4 rounded-full object-cover" />
                    )}
                    <span>{ch.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {VIDEOCALL_OUTFITS.filter((o) => availableOutfitIds.includes(o.id)).map((o) => {
                const active = o.id === activeOutfitId;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => onChangeOutfit && onChangeOutfit(o.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap border transition-all btn-press ${
                      active
                        ? 'bg-white text-[#0B141A] border-white shadow'
                        : 'bg-white/10 text-white/85 border-white/15 hover:bg-white/20'
                    }`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1 overflow-x-auto">
            {VIDEOCALL_GESTURES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => triggerGesture(g.id)}
                title={g.label}
                aria-label={`Gesture: ${g.label}`}
                className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md transition-all btn-press flex items-center gap-1 whitespace-nowrap ${
                  activeGesture === g.id
                    ? 'bg-[#00A884]/90 text-[#0B141A] border-[#06CF9C]'
                    : 'bg-black/45 text-white/90 border-white/15 hover:bg-black/65'
                }`}
              >
                <span>{g.emoji}</span>
                <span className="hidden sm:inline text-[11px]">{g.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowWardrobe((v) => !v)}
            aria-expanded={showWardrobe}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold border backdrop-blur-md whitespace-nowrap btn-press flex items-center gap-1.5 shrink-0 ${
              showWardrobe
                ? 'bg-white text-[#0B141A] border-white'
                : 'bg-black/55 text-white border-white/20 hover:bg-black/75'
            }`}
          >
            <Icon name="sparkles" className="w-3.5 h-3.5" />
            <span>Dresses ({availableOutfitIds.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
});
