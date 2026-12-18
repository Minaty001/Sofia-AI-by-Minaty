/* ═════════════════════════════════════════════════════════════════════
   Sofia Modular Accessible Components — WhatsApp Web & Android Edition
   (React.memo + Modal Focus Trap + Delhi IST Routine + Optimized Mascot)
   ═════════════════════════════════════════════════════════════════════ */

// ─── Unified Outline Vector Icon Family (1.75px stroke) ─────────────
const Icon = ({ name, className = 'w-5 h-5 shrink-0' }) => {
  const paths = {
    heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </>
    ),
    flame: <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />,
    shieldHeart: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="M12 13.5c-1.8-1.3-3-2.5-3-4a1.8 1.8 0 0 1 3-1.3 1.8 1.8 0 0 1 3 1.3c0 1.5-1.2 2.7-3 4Z" />
      </>
    ),
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
    cloudRain: (
      <>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M16 14v6M8 14v6M12 16v6" />
      </>
    ),
    skull: (
      <>
        <circle cx="9" cy="12" r="1" />
        <circle cx="15" cy="12" r="1" />
        <path d="M8 20v2h8v-2" />
        <path d="m12.5 17-.5-1-.5 1h1z" />
        <path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20" />
      </>
    ),
    message: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
    send: <path d="m22 2-7 20-4-9-9-4Z" />,
    mic: (
      <>
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </>
    ),
    image: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </>
    ),
    paperclip: <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />,
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
    arrowLeft: (
      <>
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
      </>
    ),
    moreVertical: (
      <>
        <circle cx="12" cy="5" r="1.25" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
        <circle cx="12" cy="19" r="1.25" fill="currentColor" stroke="none" />
      </>
    ),
    camera: (
      <>
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        <circle cx="12" cy="13" r="3" />
      </>
    ),
    gift: (
      <>
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M12 8v13" />
        <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
        <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
      </>
    ),
    smile: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" x2="9.01" y1="9" y2="9" />
        <line x1="15" x2="15.01" y1="9" y2="9" />
      </>
    ),
    moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </>
    ),
    menu: (
      <>
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="18" x2="20" y2="18" />
      </>
    ),
    x: <path d="M18 6 6 18M6 6l12 12" />,
    settings: (
      <>
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    plus: <path d="M5 12h14M12 5v14" />,
    rotateCcw: (
      <>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </>
    ),
    play: <path d="m5 3 14 9-14 9V3z" />,
    pause: <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />,
    sparkles: <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />,
    chevronDown: <path d="m6 9 6 6 6-6" />,
    check: <path d="M20 6 9 17l-5-5" />,
    checkDouble: (
      <>
        <path d="M18 6 7 17l-5-5" />
        <path d="m22 10-7.5 7.5L13 16" />
      </>
    ),
    sliders: (
      <>
        <line x1="4" x2="4" y1="21" y2="14" />
        <line x1="4" x2="4" y1="10" y2="3" />
        <line x1="12" x2="12" y1="21" y2="12" />
        <line x1="12" x2="12" y1="8" y2="3" />
        <line x1="20" x2="20" y1="21" y2="16" />
        <line x1="20" x2="20" y1="12" y2="3" />
        <line x1="2" x2="6" y1="14" y2="14" />
        <line x1="10" x2="14" y1="8" y2="8" />
        <line x1="18" x2="22" y1="16" y2="16" />
      </>
    ),
    download: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
      </>
    ),
    cpu: (
      <>
        <rect width="16" height="16" x="4" y="4" rx="2" />
        <rect width="6" height="6" x="9" y="9" rx="1" />
        <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
      </>
    ),
    trash: (
      <>
        <path d="M3 6h18" />
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      </>
    ),
    video: (
      <>
        <path d="m22 8-6 4 6 4V8Z" />
        <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
      </>
    ),
    book: <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />,
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    footprints: (
      <>
        <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
        <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
      </>
    ),
    grid: (
      <>
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </>
    ),
    videoOff: (
      <>
        <path d="M10.66 6H14a2 2 0 0 1 2 2v2.34l1 1L22 8v8" />
        <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2l10 10Z" />
        <line x1="2" x2="22" y1="2" y2="22" />
      </>
    ),
    micOff: (
      <>
        <line x1="2" x2="22" y1="2" y2="22" />
        <path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" />
        <path d="M5 10v2a7 7 0 0 0 12 5" />
        <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
        <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </>
    ),
    volume2: (
      <>
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </>
    ),
    volumeX: (
      <>
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="22" x2="16" y1="9" y2="15" />
        <line x1="16" x2="22" y1="9" y2="15" />
      </>
    ),
    phoneOff: (
      <>
        <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67" />
        <path d="M2 2l20 20" />
        <path d="M4.76 4.76A2 2 0 0 0 2 6.53v3a2 2 0 0 0 1.72 2 12.84 12.84 0 0 1 2.81.7 2 2 0 0 1 1.45 1.97" />
      </>
    ),
  };

  const svgContent = paths[name];
  if (!svgContent) return null;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {svgContent}
    </svg>
  );
};

// ─── Shared Presence Badge Helper (Color + Icon Shape, Never Color Alone) ─
const PresenceBadge = ({ delhiRoutine, size = 'sm' }) => {
  const isSleeping = !!delhiRoutine?.isSleeping;
  const isSleepy = !!delhiRoutine?.isSleepy && !isSleeping;
  if (isSleeping) {
    return (
      <span
        className={`absolute -bottom-0.5 -right-0.5 ${size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5'} rounded-full bg-indigo-600 text-white border-2 border-[#F0F2F5] dark:border-[#202C33] flex items-center justify-center`}
        aria-hidden="true"
      >
        <Icon name="moon" className="w-2 h-2" />
      </span>
    );
  }
  return (
    <span
      className={`absolute bottom-0 right-0 ${size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3'} rounded-full ${
        isSleepy ? 'bg-amber-400' : 'bg-[#00A884]'
      } border-2 border-[#F0F2F5] dark:border-[#202C33]`}
      aria-hidden="true"
    />
  );
};

// ─── Focus-Trapped Accessible Dialog Wrapper ─────────────────────────
function useFocusTrap(isOpen, panelRef, onClose) {
  const openerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement;
    const panel = panelRef.current;

    const getFocusable = () => {
      if (!panel) return [];
      return Array.from(
        panel.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    };

    const timer = setTimeout(() => {
      if (panel && typeof panel.focus === 'function') {
        panel.focus();
      }
    }, 10);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (typeof onCloseRef.current === 'function') onCloseRef.current();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      if (openerRef.current && typeof openerRef.current.focus === 'function') {
        openerRef.current.focus();
      }
    };
  }, [isOpen, panelRef]);
}

const ModalDialog = ({ isOpen, onClose, titleId, maxWidth = 'max-w-md', children }) => {
  const panelRef = useRef(null);
  useFocusTrap(isOpen, panelRef, onClose);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      style={{ backgroundColor: 'var(--color-scrim)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`surface-modal w-full ${maxWidth} rounded-t-3xl sm:rounded-3xl p-5 flex flex-col modal-max-h animate-modal-in`}
        style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

// ─── WhatsApp Date Separator Pill ───────────────────────────────────
const DateSeparatorPill = memo(({ label }) => {
  if (!label) return null;
  return (
    <div className="flex justify-center w-full self-center my-2 px-2 select-none" role="separator" aria-label={label}>
      <span className="wa-date-pill">
        {label}
      </span>
    </div>
  );
});

// ─── Audio Waveform Bubble (WhatsApp Voice Note Style) ──────────────
const WaveformMessage = memo(({ duration, sender = 'ai' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const bars = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ id: i, h: 24 + ((i * 37) % 66) })), []);

  const seconds = useMemo(() => {
    const parts = (duration || '0:04').split(':');
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  }, [duration]);

  const synthChime = (playing) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(playing ? 440 : 330, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(playing ? 880 : 220, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {}
  };

  useEffect(() => () => {
    if (audioCtxRef.current) {
      try { audioCtxRef.current.close(); } catch (e) {}
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setTimeout(() => {
      setIsPlaying(false);
      synthChime(false);
    }, seconds * 1000);
    return () => clearTimeout(t);
  }, [isPlaying, seconds]);

  const isAI = sender === 'ai';

  return (
    <div className="flex items-center gap-2.5 py-0.5 max-w-[260px]">
      <button
        type="button"
        onClick={() => {
          const next = !isPlaying;
          setIsPlaying(next);
          synthChime(next);
        }}
        aria-label={isPlaying ? 'Pause voice note' : 'Play voice note'}
        className="touch-target rounded-full flex items-center justify-center shrink-0 btn-press bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21]"
      >
        <Icon name={isPlaying ? 'pause' : 'play'} className="w-4 h-4 fill-current" />
      </button>
      <div className="flex items-end gap-[2px] h-7 flex-1 min-w-[110px]" aria-hidden="true">
        {bars.map((b) => (
          <div
            key={b.id}
            className={`w-[2.5px] rounded-full transition-colors ${
              isPlaying
                ? 'bg-[#008069] dark:bg-[#00A884] waveform-bar-active'
                : isAI
                  ? 'bg-[#54656F]/65 dark:bg-[#98A8B2]/75'
                  : 'bg-[#42565E]/70 dark:bg-[#C5DDD6]/80'
            }`}
            style={{ height: `${b.h}%`, animationDelay: `${b.id * 0.04}s`, transformOrigin: 'bottom' }}
          />
        ))}
      </div>
      <span
        className={`text-[11px] font-mono pr-0.5 whitespace-nowrap ${
          isAI ? 'text-[#54656F] dark:text-[#98A8B2]' : 'text-[#42565E] dark:text-[#C5DDD6]'
        }`}
      >
        {duration}
      </span>
    </div>
  );
});

// ─── Memoized WhatsApp Chat Message Bubble ──────────────────────────
const ChatMessageBubble = memo(({ msg, isConsecutive, companionAvatar, companionName, userName, onOpenLightbox, onStartCall }) => {
  const isAI = msg.role === 'ai';
  const timeLabel = useMemo(() => {
    const d = new Date(msg.timestamp);
    try {
      return d.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });
    } catch (e) {
      const ist = new Date(d.getTime() + (330 * 60 * 1000));
      const h = ist.getUTCHours();
      const hh = String(h % 12 || 12).padStart(2, '0');
      const mm = String(ist.getUTCMinutes()).padStart(2, '0');
      return `${hh}:${mm} ${h >= 12 ? 'pm' : 'am'}`;
    }
  }, [msg.timestamp]);

  // High-contrast meta colors (>=5.5:1 on both light and dark bubbles)
  const metaColorClass = isAI
    ? 'text-[#54656F] dark:text-[#98A8B2]'
    : 'text-[#42565E] dark:text-[#C5DDD6]';

  const renderMeta = (extraClass = '') => (
    <span
      className={`wa-bubble-meta inline-flex items-center gap-1 text-[11px] leading-none whitespace-nowrap select-none ${metaColorClass} ${extraClass}`}
    >
      <span>{timeLabel}</span>
      {!isAI && (
        <Icon
          name="checkDouble"
          className="w-[15px] h-[15px] wa-read-tick text-[#53BDEB] shrink-0"
        />
      )}
    </span>
  );

  // First message of a group carries WhatsApp's asymmetric tail; subsequent ones use .wa-bubble-no-tail
  const bubbleShapeClass = isAI
    ? `wa-bubble-in ${isConsecutive ? 'wa-bubble-no-tail' : ''}`
    : `wa-bubble-out ${isConsecutive ? 'wa-bubble-no-tail' : ''}`;

  return (
    <div
      className={`wa-msg-row flex w-fit max-w-[85%] sm:max-w-[70%] lg:max-w-[65%] animate-fade-in ${
        isAI ? 'self-start' : 'self-end ml-auto'
      } ${isConsecutive ? 'mt-0.5' : 'mt-2'}`}
    >
      <div
        className={`relative min-w-0 max-w-full ${
          msg.type === 'image' ? 'p-1.5' : 'px-3 py-1.5'
        } text-[15px] leading-[1.42] ${bubbleShapeClass}`}
      >
        {msg.type === 'text' && (() => {
          const txt = msg.text || '';
          if (isAI && txt.startsWith('[Thinking:') && txt.includes('\n\n')) {
            const splitIdx = txt.indexOf('\n\n');
            const thoughtBody = txt.slice(10, splitIdx).replace(/\]\s*$/, '').trim();
            const visibleReply = txt.slice(splitIdx + 2).trim();
            return (
              <div className="space-y-1.5">
                <details className="text-xs opacity-85">
                  <summary className="cursor-pointer font-semibold select-none">
                    {companionName ? `${companionName}'s thought` : 'Thought'}
                  </summary>
                  <p className="mt-1 pl-2 border-l-2 border-[#008069] dark:border-[#00A884] italic break-words">
                    {thoughtBody}
                  </p>
                </details>
                <div className="flex flex-wrap items-end gap-x-2">
                  <p className="min-w-0 flex-auto break-words whitespace-pre-wrap">{visibleReply}</p>
                  {renderMeta('ml-auto shrink-0 pt-1')}
                </div>
              </div>
            );
          }
          return (
            <div className="flex flex-wrap items-end gap-x-2">
              <p className="min-w-0 flex-auto break-words whitespace-pre-wrap">
                {txt}
                {txt === '' && <span className="typing-cursor" aria-hidden="true" />}
              </p>
              {renderMeta('ml-auto shrink-0 pt-1')}
            </div>
          );
        })()}

        {msg.type === 'image' && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onOpenLightbox(msg.mediaUrl)}
              className="block rounded-md overflow-hidden focus-visible:ring-2 focus-visible:ring-[#008069] dark:focus-visible:ring-[#00A884]"
              aria-label="Enlarge shared photo"
            >
              <img src={msg.mediaUrl} alt="Shared photo" className="w-56 sm:w-64 max-h-60 object-cover block" />
            </button>
            <div className="flex flex-wrap items-end gap-x-2 px-1.5 pb-0.5">
              {msg.text ? (
                <p className="min-w-0 flex-auto text-[14.5px] break-words whitespace-pre-wrap">{msg.text}</p>
              ) : (
                <span className="flex-auto" aria-hidden="true" />
              )}
              {renderMeta('ml-auto shrink-0 pt-0.5')}
            </div>
          </div>
        )}

        {msg.type === 'voice' && (
          <div className="space-y-1 px-0.5">
            <WaveformMessage duration={msg.duration || '0:05'} sender={msg.role} />
            <div className="flex flex-wrap items-end gap-x-2">
              {msg.text ? (
                <p className="min-w-0 flex-auto text-[13px] opacity-90 break-words">{msg.text}</p>
              ) : (
                <span className="flex-auto" aria-hidden="true" />
              )}
              {renderMeta('ml-auto shrink-0')}
            </div>
          </div>
        )}

        {msg.type === 'call_log' && (() => {
          const missed = msg.callStatus === 'missed' || msg.callStatus === 'declined';
          const callKind = msg.callKind || 'Voice';
          const title = missed
            ? (msg.callStatus === 'missed' ? `Missed ${callKind.toLowerCase()} call` : `Declined ${callKind.toLowerCase()} call`)
            : `${msg.callDirection === 'incoming' ? 'Incoming' : 'Outgoing'} ${callKind.toLowerCase()} call`;
          return (
            <div className="flex items-center gap-3 py-0.5 min-w-[200px]">
              <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${missed ? 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300' : 'bg-emerald-100 text-[#008069] dark:bg-emerald-950/70 dark:text-[#00A884]'}`}>
                <Icon name={missed ? 'phoneOff' : (callKind === 'Video' ? 'video' : 'phone')} className="w-4 h-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className={`text-[13.5px] font-semibold leading-tight ${missed ? 'text-red-700 dark:text-red-300' : 'text-[#111B21] dark:text-[#E9EDEF]'}`}>
                  {title}
                </p>
                <p className="text-[11px] opacity-80 mt-0.5 flex items-center gap-1.5">
                  <span>{msg.text || (missed ? 'Tap to call back' : 'Connected')}</span>
                  <span aria-hidden="true">·</span>
                  <span>{timeLabel}</span>
                </p>
              </div>
              {onStartCall && (
                <button
                  type="button"
                  onClick={() => onStartCall(callKind)}
                  aria-label="Call back"
                  className="shrink-0 min-h-[44px] px-3 rounded-xl bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-[11px] font-bold btn-press"
                >
                  Call back
                </button>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
});

// ─── Time-Aware Quick Starters ──────────────────────────────────────
const QuickStarters = memo(({ providerName, onSelect, delhiRoutine = null }) => {
  const starters = useMemo(() => {
    if (delhiRoutine?.isSleeping) {
      return [
        { id: 'rt-sleep-1', title: 'Check in', text: 'Awake?' },
        { id: 'rt-sleep-2', title: 'Good night', text: 'Good night!' },
        { id: 'rt-sleep-3', title: 'Rest well', text: 'So jao babe' },
        { id: 'rt-sleep-4', title: 'Wishes', text: 'Sweet dreams' },
      ];
    }
    if (delhiRoutine?.isSleepy) {
      return [
        { id: 'rt-sleepy-1', title: 'Bedtime', text: 'So jao babe' },
        { id: 'rt-sleepy-2', title: 'Good night', text: 'Good night!' },
        { id: 'rt-sleepy-3', title: 'Still up?', text: 'Awake?' },
        { id: 'rt-sleepy-4', title: 'Wishes', text: 'Sweet dreams' },
      ];
    }
    if (delhiRoutine?.isMorning) {
      return [
        { id: 'rt-morn-1', title: 'Morning', text: 'Good morning!' },
        { id: 'rt-morn-2', title: 'Chai time', text: 'Chai ready?' },
        { id: 'rt-morn-3', title: 'Day plan', text: 'Aaj ka plan kya hai?' },
        { id: 'rt-morn-4', title: 'Check in', text: 'Uth gaye kya?' },
      ];
    }
    if (delhiRoutine?.phase === 'afternoon') {
      return [
        { id: 'rt-aft-1', title: 'Lunch', text: 'Lunch kiya kya?' },
        { id: 'rt-aft-2', title: 'Check in', text: 'Kya scene hai aaj?' },
        { id: 'rt-aft-3', title: 'Break', text: 'Chai break le lo na?' },
        { id: 'rt-aft-4', title: 'Tease', text: 'Miss kiya kya mujhe aaj?' },
      ];
    }
    if (delhiRoutine?.phase === 'evening') {
      return [
        { id: 'rt-eve-1', title: 'Evening chai', text: 'Evening chai ready?' },
        { id: 'rt-eve-2', title: 'Your day', text: 'Aaj ka din kaisa gaya?' },
        { id: 'rt-eve-3', title: 'Unwind', text: 'Walk pe chalein?' },
        { id: 'rt-eve-4', title: 'Tease', text: 'Miss kiya kya mujhe?' },
      ];
    }
    if (delhiRoutine?.phase === 'night') {
      return [
        { id: 'rt-night-1', title: 'Dinner', text: 'Dinner ho gaya?' },
        { id: 'rt-night-2', title: 'Cozy talk', text: 'Aaj ka best part batao' },
        { id: 'rt-night-3', title: 'Terrace vibe', text: 'Chhat pe hawa kaisi hai?' },
        { id: 'rt-night-4', title: 'Check in', text: 'Neend aa rahi hai kya?' },
      ];
    }
    return SUGGESTED_PROMPTS;
  }, [delhiRoutine?.phase, delhiRoutine?.isMorning, delhiRoutine?.isSleepy, delhiRoutine?.isSleeping]);

  return (
    <div className="self-center w-full mt-3 max-w-xl mx-auto p-3.5 rounded-2xl bg-white/95 dark:bg-[#202C33]/95 border border-black/10 dark:border-white/10 shadow-sm space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]">
          {delhiRoutine?.greeting || 'Start Talking'}
        </p>
        <span className="text-[11px] font-medium whitespace-nowrap text-[#54656F] dark:text-[#98A8B2]">
          {providerName}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {starters.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelect(p.text)}
            className="text-left px-3 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-[#F0F2F5]/80 dark:bg-[#111B21]/75 hover:border-[#008069] dark:hover:border-[#00A884] btn-press min-h-[48px]"
          >
            <p className="text-[11px] font-bold text-[#008069] dark:text-[#00A884] truncate">{p.title}</p>
            <p className="text-[13px] mt-0.5 truncate text-[#111B21] dark:text-[#E9EDEF]">
              {p.text}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
});

// ─── Top App Bar (Authentic WhatsApp Chat Header) ───────────────────
const TopAppBar = memo(({
  sidebarOpen,
  onOpenSidebar,
  companionAvatar,
  companionName,
  currentMod,
  currentGenderMode,
  providerName,
  isTyping,
  ferResult,
  moodLabel,
  delhiRoutine = null,
  companionStatusOverride = '',
  onOpenFer,
  onOpenGift,
  onStartCall,
  onReceiveCall = null,
  onOpenWebRtc = null,
  onOpenSettings,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDocClick = (e) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('pointerdown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const statusText = isTyping
    ? 'typing...'
    : companionStatusOverride
      ? companionStatusOverride
      : delhiRoutine?.statusLabel
        ? delhiRoutine.statusLabel
        : ferResult
          ? `Mood: ${ferResult.emotion} · ${providerName}`
          : `${moodLabel} · ${providerName}`;

  const modDef = MOD_DEFINITIONS.find((x) => x.key === currentMod);
  const modeLabel = modDef
    ? (currentGenderMode === 'boyfriend' && modDef.bfName ? modDef.bfName : modDef.name)
    : currentMod;

  return (
    <header className="wa-header border-b border-black/10 dark:border-white/10 bg-[#F0F2F5] dark:bg-[#202C33] px-1.5 sm:px-4 py-1.5 flex items-center justify-between gap-1 sm:gap-2 shrink-0 min-h-[56px] sm:min-h-[60px] z-20">
      <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="lg:hidden touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press shrink-0"
          aria-label="Open chats and menu"
          aria-expanded={sidebarOpen}
        >
          <Icon name="arrowLeft" className="w-5 h-5" />
        </button>

        <div className="relative shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-black/10 dark:border-white/15 bg-white dark:bg-[#111B21]">
            <img
              src={companionAvatar || 'sofia_icon.png'}
              alt=""
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'sofia_icon.png';
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <PresenceBadge delhiRoutine={delhiRoutine} size="sm" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="font-heading font-semibold text-[16px] leading-tight truncate text-[#111B21] dark:text-[#E9EDEF]">
              {companionName}
            </h1>
            <span className="hidden sm:inline-flex shrink-0 whitespace-nowrap text-[11px] bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF] px-2 py-0.5 rounded-full font-medium">
              {modeLabel}
            </span>
          </div>
          <p
            className={`text-[12px] leading-tight truncate mt-0.5 ${
              isTyping
                ? 'font-semibold text-[#008069] dark:text-[#00A884]'
                : 'text-[#54656F] dark:text-[#98A8B2]'
            }`}
          >
            {statusText}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-0 sm:gap-1 shrink-0">
        <button
          type="button"
          onClick={() => onStartCall('Video')}
          className="relative touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press"
          aria-label="Start video call"
          title="Start live anime video call"
        >
          <Icon name="video" className="w-5 h-5" />
          <span className="absolute top-2.5 right-2 w-2 h-2 rounded-full bg-[#00A884] ring-2 ring-[#F0F2F5] dark:ring-[#202C33]" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onStartCall('Voice')}
          className="touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press"
          aria-label="Start voice call"
        >
          <Icon name="phone" className="w-5 h-5" />
        </button>
        <div ref={menuWrapRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="More chat actions and settings"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="relative touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press"
          >
            <Icon name="moreVertical" className="w-5 h-5" />
            {ferResult && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#00A884]" aria-hidden="true" />
            )}
          </button>
          {menuOpen && (
            <div
              role="menu"
              aria-label="Chat options"
              className="surface-modal absolute right-0 top-full mt-1 w-52 rounded-xl py-1.5 z-50 animate-modal-in bg-white dark:bg-[#233138] border border-black/10 dark:border-white/10 shadow-xl"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => { setMenuOpen(false); onOpenGift?.(); }}
                className="w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
              >
                <Icon name="gift" className="w-4 h-4 text-[#008069] dark:text-[#00A884]" />
                <span>Send virtual gift</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => { setMenuOpen(false); onOpenFer?.(); }}
                className="w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
              >
                <Icon name="camera" className="w-4 h-4 text-[#008069] dark:text-[#00A884]" />
                <span>Mood scan (FER)</span>
              </button>
              {onReceiveCall && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => { setMenuOpen(false); onReceiveCall(); }}
                  className="w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
                >
                  <Icon name="phone" className="w-4 h-4 text-[#008069] dark:text-[#00A884]" />
                  <span>Receive call from {companionName}</span>
                </button>
              )}
              {onOpenWebRtc && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => { setMenuOpen(false); onOpenWebRtc(); }}
                  className="w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
                >
                  <Icon name="video" className="w-4 h-4 text-[#008069] dark:text-[#00A884]" />
                  <span>Real P2P Call (WebRTC)</span>
                </button>
              )}
              <button
                type="button"
                role="menuitem"
                onClick={() => { setMenuOpen(false); onOpenSettings?.(); }}
                className="w-full min-h-[44px] px-4 flex items-center gap-3 text-sm text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-left"
              >
                <Icon name="settings" className="w-4 h-4 text-[#008069] dark:text-[#00A884]" />
                <span>API &amp; app settings</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
});

// ─── WhatsApp Web Persistent Left Pane / Mobile Drawer ──────────────
const SidebarPanel = memo(({
  sidebarOpen,
  onCloseSidebar,
  mode,
  lastActiveModeLabel,
  companionAvatar,
  companionName,
  companionBio,
  currentGenderMode,
  onChangeGender,
  currentMod,
  onChangeMod,
  moodVal,
  onChangeMood,
  ferResult,
  intimacyInfo,
  intimacyProgress,
  localState,
  memories,
  onAddMemory,
  onRemoveMemory,
  ttsEnabled,
  onToggleTts,
  responseStyle,
  onChangeStyle,
  theme,
  onToggleTheme,
  onOpenEditProfile,
  onOpenFer,
  onOpenGift = null,
  onOpenWebRtc = null,
  onOpenSettings,
  onOpenTinyAi,
  tinyAiStatus,
  onOpenTinyTts,
  tinyTtsStatus,
  brainStatus,
  onConsolidateBrain,
  onForgetBrain,
  onReset,
  mascotEnabled,
  onToggleMascot,
  mascotCharacterId,
  onChangeMascotCharacter,
  mascotSize,
  onChangeMascotSize,
  mascotBoredomMs,
  onChangeMascotBoredomMs,
  customMascotImages,
  mascotAutoSavedAt = 0,
  customModelName = '',
  videoCallOutfitId = 'casual',
  onChangeVideoCallOutfit = null,
  onStartVideoCall = null,
  onOpenMascotGallery,
  delhiRoutine = null,
  isDesktopSplit = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [memInput, setMemInput] = useState('');
  const [openSections, setOpenSections] = useState({ vibes: true, bond: false, memories: false, tools: true });
  const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : true));

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleAdd = () => {
    const clean = memInput.trim();
    if (!clean) return;
    onAddMemory(clean);
    setMemInput('');
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredMods = useMemo(() => {
    if (!q) return MOD_DEFINITIONS;
    return MOD_DEFINITIONS.filter((m) => {
      const displayName = currentGenderMode === 'boyfriend' && m.bfName ? m.bfName : m.name;
      return (
        displayName.toLowerCase().includes(q) ||
        m.name.toLowerCase().includes(q) ||
        m.desc.toLowerCase().includes(q)
      );
    });
  }, [q, currentGenderMode]);

  const showPrimaryRow = !q ||
    (companionName || '').toLowerCase().includes(q) ||
    (delhiRoutine?.shortStatus || '').toLowerCase().includes(q) ||
    'chat'.includes(q);

  const toolMatches = (keywords) => !q || keywords.some((kw) => kw.includes(q));

  const statusSubline = delhiRoutine?.shortStatus ||
    (lastActiveModeLabel && lastActiveModeLabel !== 'Ready'
      ? lastActiveModeLabel
      : mode === 'backend'
        ? 'Local Server'
        : mode === 'tiny_local'
          ? 'On-Device Tiny AI'
          : mode === 'direct'
            ? 'Direct Cloud'
            : 'Offline Rules');

  const activeMascot = ANIME_MASCOT_CHARACTERS.find((c) => c.id === mascotCharacterId) || ANIME_MASCOT_CHARACTERS[0];
  const previewSrc = (customMascotImages && customMascotImages[activeMascot.id]) || activeMascot.thumbUrl || activeMascot.fallbackPortrait || '';

  return (
    <aside
      aria-label="Chats and companion panel"
      aria-hidden={!sidebarOpen && !isDesktop && !isDesktopSplit}
      className={`wa-sidebar fixed lg:static inset-y-0 left-0 w-[88vw] max-w-[340px] ${
        isDesktopSplit ? 'lg:w-[356px] xl:w-[380px]' : 'lg:w-[348px] xl:w-[376px]'
      } lg:shrink-0 z-40 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none lg:pointer-events-auto'
      } lg:translate-x-0 transition-transform duration-200 ease-out bg-white dark:bg-[#111B21] border-r border-black/10 dark:border-white/10 flex flex-col h-full`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* WhatsApp Sidebar Top Header */}
      <div className="wa-header px-2.5 sm:px-3 py-1.5 min-h-[56px] sm:min-h-[60px] bg-[#F0F2F5] dark:bg-[#202C33] border-b border-black/10 dark:border-white/10 flex items-center justify-between gap-1 sm:gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shrink-0 bg-white dark:bg-[#111B21]">
            <img
              src={companionAvatar || 'sofia_icon.png'}
              alt={`${companionName} app icon`}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'sofia_icon.png';
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-heading font-bold text-[18px] tracking-tight truncate text-[#111B21] dark:text-[#E9EDEF]">
            Chats
          </span>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onToggleMascot}
            aria-pressed={mascotEnabled}
            className={`touch-target flex items-center justify-center rounded-full btn-press ${
              mascotEnabled
                ? 'text-[#008069] dark:text-[#00A884] bg-[#D9FDD3]/80 dark:bg-[#005C4B]/70'
                : 'text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10'
            }`}
            aria-label={mascotEnabled ? 'Hide floating mascot' : 'Show floating mascot'}
            title="Toggle floating companion"
          >
            <Icon name="sparkles" className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press"
            aria-label="Open settings"
          >
            <Icon name="settings" className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onCloseSidebar}
            className="lg:hidden touch-target flex items-center justify-center rounded-full text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press"
            aria-label="Close menu"
          >
            <Icon name="x" className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* WhatsApp Search Bar */}
      <div className="px-3 py-2 border-b border-black/5 dark:border-white/5 bg-white dark:bg-[#111B21] shrink-0">
        <div className="flex items-center gap-2.5 bg-[#F0F2F5] dark:bg-[#202C33] rounded-lg px-3 min-h-[40px]">
          <Icon name="search" className="w-4 h-4 text-[#54656F] dark:text-[#98A8B2] shrink-0" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vibes & tools"
            aria-label="Search vibes & tools"
            className="flex-1 min-w-0 bg-transparent border-0 outline-none text-base sm:text-[13.5px] py-1.5 text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#54656F] dark:text-[#98A8B2] hover:bg-black/10 dark:hover:bg-white/10"
            >
              <Icon name="x" className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Chat List + Bond/Tools Area */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        {/* Primary Active Companion Chat Row */}
        {showPrimaryRow && (
          <button
            type="button"
            onClick={() => { if (!isDesktop) onCloseSidebar?.(); }}
            className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left bg-[#F0F2F5] dark:bg-[#2A3942] border-b border-black/5 dark:border-white/5 hover:bg-[#E9EDEF] dark:hover:bg-[#31414B] transition-colors min-h-[68px]"
          >
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-black/10 dark:border-white/15 bg-white dark:bg-[#111B21]">
                <img
                  src={companionAvatar || 'sofia_icon.png'}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'sofia_icon.png';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <PresenceBadge delhiRoutine={delhiRoutine} size="md" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[15.5px] truncate text-[#111B21] dark:text-[#E9EDEF]">
                  {companionName}
                </span>
                <span className="text-[11px] font-medium shrink-0 text-[#008069] dark:text-[#00A884]">
                  {delhiRoutine?.timeStr || 'IST'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-0.5">
                <span className="text-[13px] truncate text-[#3B4A54] dark:text-[#D1D7DB]">
                  {statusSubline}
                </span>
                <span className="shrink-0 inline-flex items-center justify-center px-2 h-5 rounded-full text-[11px] font-bold bg-[#008069] text-white dark:bg-[#00A884] dark:text-[#111B21]">
                  Lv.{localState.level}
                </span>
              </div>
            </div>
          </button>
        )}

        {/* Personality Mode Rows (WhatsApp Contact Thread Style) */}
        {filteredMods.length > 0 && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => toggleSection('vibes')}
              aria-expanded={!!q || openSections.vibes}
              className="w-full px-4 py-1.5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]">
                Vibes &amp; Personas
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-[#54656F] dark:text-[#98A8B2]">
                <span>{filteredMods.length} modes</span>
                <Icon name="chevronDown" className={`w-3.5 h-3.5 transition-transform ${(!!q || openSections.vibes) ? 'rotate-180' : ''}`} />
              </span>
            </button>
            {(!!q || openSections.vibes) && (
            <div role="group" aria-label="Personality modes">
              {filteredMods.map((m) => {
                const isActive = currentMod === m.key;
                const label = currentGenderMode === 'boyfriend' && m.bfName ? m.bfName : m.name;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => onChangeMod(m.key)}
                    aria-pressed={isActive}
                    className={`w-full px-3.5 py-2.5 flex items-center gap-3 text-left border-b border-black/5 dark:border-white/5 transition-colors min-h-[60px] ${
                      isActive
                        ? 'bg-[#F0F2F5] dark:bg-[#2A3942]'
                        : 'hover:bg-[#F5F6F6] dark:hover:bg-[#202C33]/80'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                        isActive
                          ? 'bg-[#008069] border-[#008069] text-white dark:bg-[#00A884] dark:border-[#00A884] dark:text-[#111B21]'
                          : 'bg-[#E9EDEF] border-black/5 text-[#3B4A54] dark:bg-[#202C33] dark:border-white/10 dark:text-[#D1D7DB]'
                      }`}
                    >
                      <Icon name={m.icon} className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[14.5px] truncate text-[#111B21] dark:text-[#E9EDEF]">
                          {label}
                        </span>
                        {isActive && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#D9FDD3] text-[#111B21] dark:bg-[#005C4B] dark:text-[#E9EDEF] shrink-0">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-[12.5px] truncate text-[#54656F] dark:text-[#98A8B2] mt-0.5">
                        {m.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            )}
          </div>
        )}

        {/* Bond, Mood, Memories & Companion Tools Sections */}
        <div className="p-3 space-y-2.5">
          {/* Bond & Mood Accordion */}
          {toolMatches(['bond', 'affection', 'profile', 'bio', 'mood', 'girlfriend', 'boyfriend', 'level', 'streak']) && (
            <div className="surface-card rounded-2xl bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection('bond')}
                aria-expanded={!!q || openSections.bond}
                className="w-full min-h-[44px] px-3.5 flex items-center justify-between gap-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <span className="font-heading font-semibold text-xs uppercase tracking-wider text-[#008069] dark:text-[#00A884]">
                  Bond &amp; Mood
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#54656F] dark:text-[#98A8B2]">
                  <span>Lv.{localState.level} · {MOOD_STATES[moodVal]?.label || 'Cozy'}</span>
                  <Icon name="chevronDown" className={`w-4 h-4 transition-transform ${(!!q || openSections.bond) ? 'rotate-180' : ''}`} />
                </span>
              </button>
              {(!!q || openSections.bond) && (
                <div className="px-3.5 pb-3.5 pt-1 space-y-3 border-t border-black/5 dark:border-white/5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#111B21] dark:text-[#E9EDEF]">
                      Lv.{localState.level} · {intimacyInfo.name}
                    </span>
                    <span className="font-medium text-[#54656F] dark:text-[#98A8B2]">
                      {localState.affection} pts · {localState.streak}d streak
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#E9EDEF] dark:bg-[#111B21] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-300"
                      style={{ width: `${Math.max(4, intimacyProgress)}%` }}
                    />
                  </div>
                  {companionBio && (
                    <p className="text-xs leading-relaxed text-[#3B4A54] dark:text-[#D1D7DB]">
                      {companionBio}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={onOpenEditProfile}
                      className="flex-1 min-h-[44px] text-xs font-semibold rounded-xl border border-black/15 dark:border-white/15 text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
                    >
                      Edit Profile
                    </button>
                    <button
                      type="button"
                      onClick={onOpenFer}
                      className="flex-1 min-h-[44px] text-xs font-semibold rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21] flex items-center justify-center gap-1.5 btn-press"
                    >
                      <Icon name="camera" className="w-4 h-4" />
                      <span>Mood Scan</span>
                    </button>
                  </div>

                  {/* Partner Mode Switch */}
                  <div className="grid grid-cols-2 gap-1 bg-[#F0F2F5] dark:bg-[#111B21] p-1 rounded-xl">
                    {[
                      { id: 'girlfriend', label: 'Girlfriend' },
                      { id: 'boyfriend', label: 'Boyfriend' },
                    ].map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => onChangeGender(g.id)}
                        aria-pressed={currentGenderMode === g.id}
                        className={`min-h-[44px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 btn-press ${
                          currentGenderMode === g.id
                            ? 'bg-white dark:bg-[#2A3942] text-[#008069] dark:text-[#00A884] shadow-sm'
                            : 'text-[#3B4A54] dark:text-[#D1D7DB]'
                        }`}
                      >
                        <Icon name={g.id === 'girlfriend' ? 'heart' : 'user'} className="w-3.5 h-3.5" />
                        <span>{g.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Mood Pills */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block">
                      {currentGenderMode === 'girlfriend' ? 'Her Current Mood' : 'His Current Mood'}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {MOOD_STATES.map((m, idx) => (
                        <button
                          key={m.label}
                          type="button"
                          onClick={() => onChangeMood(idx)}
                          aria-pressed={moodVal === idx}
                          className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-2 btn-press ${
                            moodVal === idx
                              ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/70 dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]'
                              : 'border-black/10 dark:border-white/10 text-[#3B4A54] dark:text-[#D1D7DB]'
                          }`}
                        >
                          <Icon name={m.icon} className="w-4 h-4 shrink-0" />
                          <span className="truncate">{m.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Memories & Adaptive Brain Accordion */}
          {toolMatches(['memory', 'memories', 'remember', 'brain', 'learn', 'milestones']) && (
            <div className="surface-card rounded-2xl bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection('memories')}
                aria-expanded={!!q || openSections.memories}
                className="w-full min-h-[44px] px-3.5 flex items-center justify-between gap-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <span className="font-heading font-semibold text-xs uppercase tracking-wider text-[#008069] dark:text-[#00A884]">
                  Memories &amp; Brain
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#54656F] dark:text-[#98A8B2]">
                  <span>{memories.length} notes</span>
                  <Icon name="chevronDown" className={`w-4 h-4 transition-transform ${(!!q || openSections.memories) ? 'rotate-180' : ''}`} />
                </span>
              </button>
              {(!!q || openSections.memories) && (
                <div className="px-3.5 pb-3.5 pt-2 space-y-3 border-t border-black/5 dark:border-white/5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={memInput}
                      onChange={(e) => setMemInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
                      placeholder="Add detail (e.g. Loves momos)"
                      aria-label="New memory note"
                      className="flex-1 min-w-0 text-base sm:text-xs px-3 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-[#F0F2F5] dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
                    />
                    <button
                      type="button"
                      onClick={handleAdd}
                      className="touch-target px-3.5 rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21] text-xs font-semibold btn-press shrink-0"
                    >
                      Add
                    </button>
                  </div>
                  {memories.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {memories.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 text-xs bg-[#F0F2F5] dark:bg-[#111B21] border border-black/10 dark:border-white/10 text-[#111B21] dark:text-[#E9EDEF] pl-2.5 pr-1 py-0.5 rounded-full max-w-full"
                        >
                          <span className="truncate">{tag}</span>
                          <button
                            type="button"
                            onClick={() => onRemoveMemory(tag)}
                            aria-label={`Remove ${tag}`}
                            className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[#54656F] dark:text-[#98A8B2] hover:bg-black/10 dark:hover:bg-white/10"
                          >
                            <Icon name="x" className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {localState.achievements.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {localState.achievements.map((k) => {
                        const meta = ACHIEVEMENT_META[k] || { title: k, icon: 'star' };
                        return (
                          <span
                            key={k}
                            className="inline-flex items-center gap-1 text-[11px] bg-[#D9FDD3]/80 dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF] px-2.5 py-1 rounded-lg font-medium whitespace-nowrap"
                          >
                            <Icon name={meta.icon} className="w-3 h-3" />
                            <span>{meta.title}</span>
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {brainStatus && (
                    <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Adaptive Brain</span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]">
                          {brainStatus.neural_params > 0 ? `${brainStatus.neural_params}p` : 'Idle Learner'}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#54656F] dark:text-[#98A8B2]">
                        Queued: {brainStatus.pending_episodes || 0} · Learned: {brainStatus.consolidated_count || 0} turns
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={onConsolidateBrain}
                          className="flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21] text-xs font-semibold btn-press"
                        >
                          Learn Now
                        </button>
                        <button
                          type="button"
                          onClick={onForgetBrain}
                          className="px-3.5 min-h-[44px] rounded-xl border border-black/15 dark:border-white/15 text-xs font-semibold text-[#3B4A54] dark:text-[#D1D7DB] btn-press"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Companion, Video Wardrobe & Tools Accordion */}
          {toolMatches(['tools', 'tts', 'voice', 'tiny', 'ai', 'gift', 'fer', 'mascot', 'chibi', 'gallery', 'theme', 'dark', 'light', 'reset', 'settings', 'tone', 'dress', 'video']) && (
            <div className="surface-card rounded-2xl bg-white dark:bg-[#202C33] border border-black/10 dark:border-white/10 overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection('tools')}
                aria-expanded={!!q || openSections.tools}
                className="w-full min-h-[44px] px-3.5 flex items-center justify-between gap-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <span className="font-heading font-semibold text-xs uppercase tracking-wider text-[#008069] dark:text-[#00A884]">
                  Companion &amp; Tools
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#54656F] dark:text-[#98A8B2]">
                  <span>{activeMascot.name.split(' ')[0]}</span>
                  <Icon name="chevronDown" className={`w-4 h-4 transition-transform ${(!!q || openSections.tools) ? 'rotate-180' : ''}`} />
                </span>
              </button>
              {(!!q || openSections.tools) && (
                <div className="px-3.5 pb-3.5 pt-2 space-y-2.5 border-t border-black/5 dark:border-white/5">

                  <div className="flex items-center justify-between gap-3 py-1">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Speak Replies (TTS)</div>
                      <div className="text-[11px] text-[#54656F] dark:text-[#98A8B2]">Read texts aloud</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={ttsEnabled}
                      aria-label="Speak replies aloud"
                      onClick={onToggleTts}
                      className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                        ttsEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-400 dark:bg-[#3B4A54]'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform ${ttsEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 py-1">
                    <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Texting Tone</span>
                    <div className="flex gap-1 bg-[#F0F2F5] dark:bg-[#111B21] p-1 rounded-xl">
                      {['cozy', 'teasing'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => onChangeStyle(s)}
                          aria-pressed={responseStyle === s}
                          className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold capitalize btn-press ${
                            responseStyle === s
                              ? 'bg-white dark:bg-[#2A3942] text-[#008069] dark:text-[#00A884] shadow-sm'
                              : 'text-[#3B4A54] dark:text-[#D1D7DB]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {onOpenGift && (
                    <button
                      type="button"
                      onClick={onOpenGift}
                      className="w-full min-h-[44px] rounded-xl border border-black/10 dark:border-white/15 px-3 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center gap-2.5 hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
                    >
                      <Icon name="gift" className="w-4 h-4 text-[#008069] dark:text-[#00A884]" />
                      <span>Send Virtual Gift</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onOpenTinyAi}
                    className="w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21] px-3 text-xs font-semibold flex items-center gap-2.5 btn-press"
                  >
                    <Icon name="cpu" className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tinyAiStatus?.loaded ? `Tiny AI: ${tinyAiStatus.name}` : 'Tiny AI (On-Device)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenTinyTts}
                    className="w-full min-h-[44px] rounded-xl border border-black/10 dark:border-white/15 px-3 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center gap-2.5 hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
                  >
                    <Icon name="volume2" className="w-4 h-4 text-[#008069] dark:text-[#00A884] shrink-0" />
                    <span className="truncate">{tinyTtsStatus?.loaded ? `Voice: ${tinyTtsStatus.name}` : 'Offline Voice (Tiny TTS)'}</span>
                  </button>

                  {onOpenWebRtc && (
                    <button
                      type="button"
                      onClick={onOpenWebRtc}
                      className="w-full min-h-[44px] rounded-xl border border-black/10 dark:border-white/15 px-3 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center gap-2.5 hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
                    >
                      <Icon name="video" className="w-4 h-4 text-[#008069] dark:text-[#00A884] shrink-0" />
                      <span className="truncate">Real P2P Call (WebRTC)</span>
                    </button>
                  )}

                  {/* Floating & Video Call Companion */}
                  <div className="rounded-xl bg-[#F0F2F5] dark:bg-[#111B21] border border-black/10 dark:border-white/10 p-3 space-y-2.5">
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-[#202C33] border border-black/5 dark:border-white/10">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden shrink-0"
                        style={{ background: `linear-gradient(155deg, ${activeMascot.hairDark}, ${activeMascot.outfitMain})` }}
                      >
                        {previewSrc ? (
                          <img src={previewSrc} alt="" className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-xs font-extrabold text-white">
                            {activeMascot.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate">{activeMascot.name}</div>
                        <div className="text-[11px] truncate text-[#54656F] dark:text-[#98A8B2]">{activeMascot.anime}</div>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenMascotGallery}
                        className="min-h-[40px] px-3 rounded-lg bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21] text-xs font-bold shrink-0 btn-press"
                      >
                        Gallery ({ANIME_MASCOT_CHARACTERS.length})
                      </button>
                    </div>

                    {onChangeVideoCallOutfit && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-[#111B21] dark:text-[#E9EDEF]">Video Call Dress</span>
                          {onStartVideoCall && (
                            <button
                              type="button"
                              onClick={onStartVideoCall}
                              className="px-2.5 py-1 rounded-full bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-[10px] font-bold btn-press"
                            >
                              Video Call
                            </button>
                          )}
                        </div>
                        <select
                          aria-label="Video call dress"
                          value={videoCallOutfitId}
                          onChange={(e) => onChangeVideoCallOutfit(e.target.value)}
                          className="w-full min-h-[40px] text-base sm:text-xs px-3 py-1.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#202C33] text-[#111B21] dark:text-[#E9EDEF]"
                        >
                          {VIDEOCALL_OUTFITS.filter((o) => {
                            const cfg = typeof VIDEOCALL_DEFAULT_MANIFEST !== 'undefined' ? VIDEOCALL_DEFAULT_MANIFEST[mascotCharacterId] : null;
                            return !cfg || !cfg.outfits || cfg.outfits.includes(o.id);
                          }).map((o) => (
                            <option key={o.id} value={o.id}>{o.label}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-black/10 dark:border-white/10">
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block">Floating Companion</span>
                        <span className="text-[11px] text-[#54656F] dark:text-[#98A8B2] block truncate">
                          {mascotAutoSavedAt > 0
                            ? `Auto-saved${customModelName ? ` · ${customModelName}` : ' · Position & pose'}`
                            : '3D Nendoroid · Auto-saves'}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={mascotEnabled}
                        aria-label="Enable floating companion"
                        onClick={onToggleMascot}
                        className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                          mascotEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-400 dark:bg-[#3B4A54]'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white transition-transform ${mascotEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
                      </button>
                    </div>

                    {mascotEnabled && (
                      <div className="space-y-2.5 pt-1">
                        <select
                          aria-label="Mascot character"
                          value={mascotCharacterId}
                          onChange={(e) => onChangeMascotCharacter(e.target.value)}
                          className="w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#202C33] text-[#111B21] dark:text-[#E9EDEF]"
                        >
                          {ANIME_MASCOT_CHARACTERS.map((char) => (
                            <option key={char.id} value={char.id}>
                              {char.name} ({char.anime})
                            </option>
                          ))}
                        </select>

                        <div className="grid grid-cols-3 gap-1.5">
                          {MASCOT_SIZES.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => onChangeMascotSize?.(s.px)}
                              className={`min-h-[40px] rounded-lg text-xs font-semibold border transition-colors ${
                                mascotSize === s.px
                                  ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#111B21] border-transparent'
                                  : 'bg-white dark:bg-[#202C33] border-black/10 dark:border-white/10 text-[#3B4A54] dark:text-[#D1D7DB]'
                              }`}
                            >
                              {s.label.split(' ')[0]}
                            </button>
                          ))}
                        </div>

                        <select
                          aria-label="Sleep when bored timer"
                          value={mascotBoredomMs}
                          onChange={(e) => onChangeMascotBoredomMs?.(Number(e.target.value))}
                          className="w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#202C33] text-[#111B21] dark:text-[#E9EDEF]"
                        >
                          {MASCOT_BOREDOM_OPTIONS.map((opt) => (
                            <option key={opt.ms} value={opt.ms}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Theme & Reset Row */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="min-h-[44px] px-3 rounded-xl border border-black/10 dark:border-white/15 flex items-center justify-center gap-2 text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
                    >
                      <Icon name={theme === 'light' ? 'moon' : 'sun'} className="w-4 h-4" />
                      <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onReset}
                      className="min-h-[44px] px-3 rounded-xl border border-rose-500/30 text-rose-700 dark:text-rose-300 flex items-center justify-center gap-2 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/40 btn-press"
                    >
                      <Icon name="rotateCcw" className="w-4 h-4" />
                      <span>Reset Chat</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
});

// ─── Mobile-Safe WhatsApp Chat Composer ─────────────────────────────
const ChatComposer = memo(({
  companionName,
  companionAvatar,
  inputValue,
  onChangeInput,
  onSend,
  isListening,
  listeningPartial,
  onToggleVoice,
  showEmojiPicker,
  onToggleEmojiPicker,
  onInsertEmoji,
  onErrorToast,
  textareaRef,
}) => {
  const [pendingImage, setPendingImage] = useState(null);
  const canSend = !!(inputValue.trim() || pendingImage);

  // Auto-grow textarea up to 128px cleanly without layout thrashing
  useEffect(() => {
    const el = textareaRef && textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(128, Math.max(38, el.scrollHeight))}px`;
  }, [inputValue, textareaRef]);

  const restoreComposerFocus = () => {
    const field = textareaRef && textareaRef.current;
    if (!field) return;
    const restore = () => {
      if (!textareaRef.current) return;
      try { textareaRef.current.focus({ preventScroll: true }); }
      catch (e) { textareaRef.current.focus(); }
      const end = textareaRef.current.value.length;
      try { textareaRef.current.setSelectionRange(end, end); } catch (e) {}
    };
    // Android WebView may dismiss the IME after the click/Enter event even
    // when the textarea is synchronously refocused. Restore after React's
    // state commit and once more after the IME blur cycle has settled.
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(restore));
      setTimeout(restore, 70);
    } else {
      setTimeout(restore, 70);
    }
  };

  const submitComposer = () => {
    if (pendingImage) {
      const img = pendingImage;
      setPendingImage(null);
      onSend(inputValue.trim(), 'image', img);
      restoreComposerFocus();
      return;
    }
    if (!inputValue.trim()) return;
    onSend();
    restoreComposerFocus();
  };

  return (
    <footer
      className="wa-composer bg-[#F0F2F5] dark:bg-[#202C33] border-t border-black/10 dark:border-white/10 px-2 sm:px-3 py-2 shrink-0 z-20"
      style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))' }}
    >
      {pendingImage && (
        <div className="max-w-4xl mx-auto mb-2 px-2.5 py-2 rounded-2xl bg-white dark:bg-[#2A3942] border border-black/10 dark:border-white/10 flex items-center justify-between gap-2.5 shadow-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={pendingImage} alt="Attached photo preview" className="w-11 h-11 rounded-xl object-cover shrink-0 border border-black/10 dark:border-white/10" />
            <span className="text-xs text-[#3B4A54] dark:text-[#E9EDEF] truncate">
              {inputValue.trim() ? 'Will read photo & answer your question' : 'Ask about this photo, or send to react'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPendingImage(null)}
            aria-label="Remove attached photo"
            className="touch-target rounded-full flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/10 dark:hover:bg-white/10 shrink-0 btn-press"
          >
            <Icon name="x" className="w-4 h-4" />
          </button>
        </div>
      )}

      {isListening && (
        <div
          role="status"
          aria-live="polite"
          className="max-w-4xl mx-auto mb-2 px-3 py-1.5 rounded-xl bg-rose-500/15 dark:bg-rose-500/20 border border-rose-500/40 flex items-center justify-between gap-2 text-xs"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse shrink-0" aria-hidden="true" />
            <span className="truncate font-medium text-rose-800 dark:text-rose-200">
              {listeningPartial ? `Hearing: "${listeningPartial}"` : 'Listening... speak naturally'}
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleVoice}
            className="text-xs font-bold text-rose-800 dark:text-rose-200 underline shrink-0 min-h-[32px] px-1"
          >
            Stop
          </button>
        </div>
      )}

      <div className="flex items-end gap-2 max-w-4xl mx-auto">
        {/* WhatsApp Rounded Message Pill */}
        <div className="flex-1 min-w-0 relative flex items-end gap-0.5 bg-white dark:bg-[#2A3942] rounded-[24px] px-1 py-0.5 min-h-[48px] shadow-sm border border-black/5 dark:border-white/5">
          <button
            type="button"
            onClick={onToggleEmojiPicker}
            aria-expanded={showEmojiPicker}
            className="touch-target flex items-center justify-center rounded-full text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press shrink-0"
            aria-label="Insert emoji"
          >
            <Icon name="smile" className="w-[22px] h-[22px]" />
          </button>

          {showEmojiPicker && (
            <div
              role="menu"
              aria-label="Emoji picker"
              className="surface-modal absolute bottom-full left-0 mb-2 p-2.5 w-64 max-w-[calc(100vw-24px)] rounded-2xl grid grid-cols-6 gap-1 z-50 animate-modal-in bg-white dark:bg-[#233138] border border-black/10 dark:border-white/10 shadow-xl"
            >
              {EMOJI_LIST.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => onInsertEmoji(em)}
                  className="min-h-[40px] rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#182229] text-lg btn-press"
                  aria-label={`Emoji ${em}`}
                >
                  {em}
                </button>
              ))}
            </div>
          )}

          <textarea
            ref={textareaRef}
            autoComplete="off"
            enterKeyHint="send"
            rows="1"
            placeholder={pendingImage ? 'Add a caption or ask...' : `Message ${companionName}`}
            aria-label={`Message ${companionName}`}
            value={inputValue}
            onChange={(e) => onChangeInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
              e.preventDefault();
              if (e.isComposing || e.keyCode === 229 || e.repeat) return;
              submitComposer();
            }}
            className="flex-1 min-w-0 bg-transparent border-0 outline-none text-base sm:text-[15px] leading-snug resize-none max-h-32 py-2.5 px-1 text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
          />

          <label
            className="touch-target flex items-center justify-center rounded-full text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press cursor-pointer shrink-0"
            aria-label="Attach photo"
          >
            <Icon name="paperclip" className="w-[21px] h-[21px]" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files && e.target.files[0];
                e.target.value = '';
                if (!file) return;
                try {
                  const compressed = await compressImageFile(file, 720);
                  if (compressed) {
                    setPendingImage(compressed);
                    if (textareaRef && textareaRef.current) textareaRef.current.focus();
                  }
                } catch (err) {
                  if (onErrorToast) onErrorToast((err && err.message) || 'Could not load photo.');
                }
              }}
            />
          </label>
        </div>

        {/* WhatsApp Round Emerald Action Circle: Send or Mic */}
        {canSend ? (
          <button
            type="button"
            onPointerDown={(e) => { if (e.pointerType === 'mouse') e.preventDefault(); }}
            onMouseDown={(e) => e.preventDefault()}
            onClick={submitComposer}
            aria-label="Send message"
            className="w-12 h-12 sm:w-11 sm:h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center shrink-0 shadow-sm btn-press bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21]"
          >
            <Icon name="send" className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleVoice}
            aria-pressed={isListening}
            aria-label={isListening ? 'Stop voice listening' : 'Speak a message'}
            className={`w-12 h-12 sm:w-11 sm:h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center shrink-0 shadow-sm btn-press ${
              isListening
                ? 'bg-rose-600 text-white animate-pulse'
                : 'bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:hover:bg-[#06CF9C] dark:text-[#111B21]'
            }`}
          >
            <Icon name="mic" className="w-5 h-5" />
          </button>
        )}
      </div>
    </footer>
  );
});

// ─── Live Three.js GLB/VRM 3D Stage Wrapper ───────────────────────────
const Mascot3DStage = memo(({
  modelUrl,
  action,
  facing,
  width,
  height,
  laserColor,
  isSleeping = false,
  reducedMotion = false,
  onError,
  onReady,
}) => {
  const hostRef = useRef(null);
  const ctrlRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    if (!hostRef.current || !window.Mascot3DEngine) {
      onError?.();
      return undefined;
    }
    const ctrl = window.Mascot3DEngine.mount(hostRef.current, {
      modelUrl,
      fullBody: true,
      targetFps: 30,
      action,
      size: width,
      height,
      laserColor,
      isSleeping,
      reducedMotion,
      onLoad: () => {
        setLoaded(true);
        ctrl.setSize(width, height);
        ctrl.setSleeping?.(isSleeping);
        ctrl.setReducedMotion?.(reducedMotion);
        onReady?.(ctrl);
      },
      onError: () => onError?.(),
    });
    ctrlRef.current = ctrl;
    onReady?.(ctrl);
    return () => {
      onReady?.(null);
      ctrl.dispose();
      ctrlRef.current = null;
    };
  }, [modelUrl, laserColor]);

  useEffect(() => { ctrlRef.current?.setAction?.(action); }, [action]);
  useEffect(() => { ctrlRef.current?.setFacing?.(facing); }, [facing]);
  useEffect(() => { ctrlRef.current?.setSize?.(width, height); }, [width, height]);
  useEffect(() => { ctrlRef.current?.setSleeping?.(isSleeping); }, [isSleeping]);
  useEffect(() => { ctrlRef.current?.setReducedMotion?.(reducedMotion); }, [reducedMotion]);

  return (
    <div className="relative w-full h-full">
      <div ref={hostRef} className="w-full h-full" />
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full border-2 border-[#00A884]/40 border-t-[#00A884] animate-spin" />
        </div>
      )}
    </div>
  );
});

// ─── Viewport Bounds Constants (Keep Clear of WhatsApp Header & Composer) ─
const MASCOT_BOUND_SIDE = 12;
const MASCOT_BOUND_TOP = 68;
const MASCOT_BOUND_BOTTOM = 84;

function clampMascotCoords(x, y, stageW, stageH) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 400;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  const maxX = Math.max(MASCOT_BOUND_SIDE, vw - stageW - MASCOT_BOUND_SIDE);
  const maxY = Math.max(MASCOT_BOUND_TOP, vh - stageH - MASCOT_BOUND_BOTTOM);
  return {
    x: Math.min(Math.max(MASCOT_BOUND_SIDE, x), maxX),
    y: Math.min(Math.max(MASCOT_BOUND_TOP, y), maxY),
  };
}

// ─── 3D Nendoroid + Live GLB Floating Anime Mascot Engine ────────────
const ChibiMascot = memo(({
  enabled = true,
  characterId = 'sofia',
  size = 96,
  boredomMs = 25000,
  mascotEvent = null,
  customImageUrl = '',
  customModelUrl = '',
  savedPos = null,
  initialAction = 'smile',
  delhiRoutine = null,
  onWakeCompanion = null,
  onAutoSavePos = null,
  onAutoSaveAction = null,
  onClick,
  onOpenGallery,
}) => {
  const character = useMemo(
    () => ANIME_MASCOT_CHARACTERS.find((c) => c.id === characterId) || ANIME_MASCOT_CHARACTERS[0],
    [characterId]
  );
  const activeModelUrl = customModelUrl || (!customImageUrl ? character.modelUrl : '');
  const [modelBroken, setModelBroken] = useState(false);
  const is3DModel = !!activeModelUrl && !modelBroken;
  const stageW = size;
  const stageH = is3DModel ? Math.round(size * 1.48) : size;
  const safeInitialAction = MASCOT_ACTIONS.some((a) => a.id === initialAction) ? initialAction : 'smile';
  const safeInitialFacing = savedPos && (savedPos.facing === -1 || savedPos.facing === 1) ? savedPos.facing : 1;

  const [currentAction, setCurrentAction] = useState(safeInitialAction);
  const [facing, setFacing] = useState(safeInitialFacing); // 1 = right, -1 = left
  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showDock, setShowDock] = useState(false);
  const [quote, setQuote] = useState('');
  const [sparkles, setSparkles] = useState([]);
  const [spriteBroken, setSpriteBroken] = useState(false);
  const [dockAlign, setDockAlign] = useState({ vertical: 'top', horizontal: 'right' });

  const [docHidden, setDocHidden] = useState(() => (typeof document !== 'undefined' ? document.hidden : false));
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVis = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (ev) => setReducedMotion(ev.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else if (mq.removeListener) mq.removeListener(onChange);
    };
  }, []);

  const stageRef = useRef(null);
  const bodyRef = useRef(null);
  const shadowRef = useRef(null);
  const laserWrapRef = useRef(null);
  const launcherRef = useRef(null);
  const modelCtrlRef = useRef(null);
  const is3DModelRef = useRef(is3DModel);
  useEffect(() => { is3DModelRef.current = is3DModel; }, [is3DModel]);

  const posRef = useRef((() => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 400;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    const hasSaved = savedPos && Number.isFinite(Number(savedPos.x)) && Number.isFinite(Number(savedPos.y));
    const rawX = hasSaved ? Number(savedPos.x) : vw - stageW - 24;
    const rawY = hasSaved ? Number(savedPos.y) : vh - stageH - 92;
    const clamped = clampMascotCoords(rawX, rawY, stageW, stageH);
    return {
      x: clamped.x,
      y: clamped.y,
      vx: safeInitialFacing === -1 ? -54 : 54,
      jumpY: 0,
      jumpVy: 0,
    };
  })());

  const facingRef = useRef(safeInitialFacing);
  const actionRef = useRef(safeInitialAction);
  const lastPosSaveRef = useRef(0);
  const manualLockUntilRef = useRef(0);
  const wokeUntilRef = useRef(0);
  const lastRoutineKeyRef = useRef('');
  const lastTapRef = useRef(0);
  const lastActivityRef = useRef(Date.now());
  const dragRef = useRef({ active: false, pointerId: null, startX: 0, startY: 0, origX: 0, origY: 0, moved: false });
  const dragRafRef = useRef(0);
  const quoteTimerRef = useRef(null);
  const sparkleTimerRef = useRef(null);
  const dockIdleTimerRef = useRef(null);

  const persistPos = useCallback((force = false) => {
    if (!onAutoSavePos) return;
    const now = Date.now();
    if (!force && now - lastPosSaveRef.current < 2500) return;
    lastPosSaveRef.current = now;
    onAutoSavePos({
      x: Math.round(posRef.current.x),
      y: Math.round(posRef.current.y),
      facing: facingRef.current,
    });
  }, [onAutoSavePos]);

  const syncDomTransforms = useCallback(() => {
    const p = posRef.current;
    const f = facingRef.current;
    if (stageRef.current) {
      stageRef.current.style.transform = `translate3d(${Math.round(p.x)}px, ${Math.round(p.y)}px, 0)`;
    }
    if (bodyRef.current) {
      bodyRef.current.style.transform = is3DModelRef.current
        ? `translate3d(0, ${Math.round(p.jumpY)}px, 0)`
        : `perspective(700px) translate3d(0, ${Math.round(p.jumpY)}px, 0) scaleX(${f}) rotateY(${f === 1 ? -4 : 4}deg)`;
    }
    if (shadowRef.current) {
      const s = Math.max(0.52, 1 + p.jumpY / 130);
      shadowRef.current.style.transform = `translateX(-50%) scale(${s.toFixed(3)})`;
    }
    if (laserWrapRef.current) {
      let muzzleX = f === 1 ? stageW * 0.84 : stageW * 0.16;
      let muzzleY = stageH * (is3DModelRef.current ? 0.36 : 0.60);
      if (is3DModelRef.current && modelCtrlRef.current && modelCtrlRef.current.getMuzzleNormalized) {
        const m = modelCtrlRef.current.getMuzzleNormalized();
        if (m) {
          muzzleX = m.x * stageW;
          muzzleY = m.y * stageH;
        }
      }
      const len = f === 1
        ? Math.max(120, Math.min(360, window.innerWidth - p.x - muzzleX))
        : Math.max(120, Math.min(360, p.x + muzzleX));
      laserWrapRef.current.style.top = `${Math.round(muzzleY)}px`;
      laserWrapRef.current.style.width = `${Math.round(len)}px`;
      laserWrapRef.current.style.left = f === 1
        ? `${Math.round(muzzleX)}px`
        : `${Math.round(muzzleX - len)}px`;
    }
  }, [stageW, stageH]);

  const scheduleDragTransform = useCallback(() => {
    if (dragRafRef.current) return;
    dragRafRef.current = requestAnimationFrame(() => {
      dragRafRef.current = 0;
      syncDomTransforms();
    });
  }, [syncDomTransforms]);

  // Clean up timers and pending drag rAF on unmount
  useEffect(() => () => {
    if (dragRafRef.current) cancelAnimationFrame(dragRafRef.current);
    if (quoteTimerRef.current) clearTimeout(quoteTimerRef.current);
    if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
    if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
  }, []);

  // Subtle pointer gaze tracking for live 3D eye/head bones (paused when hidden or reducedMotion)
  useEffect(() => {
    if (!enabled || !is3DModel || docHidden || reducedMotion) return undefined;
    const onMove = (e) => {
      if (!modelCtrlRef.current || !modelCtrlRef.current.setGaze) return;
      const cx = posRef.current.x + stageW * 0.5;
      const cy = posRef.current.y + stageH * 0.25;
      const gx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const gy = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));
      modelCtrlRef.current.setGaze(gx, gy);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enabled, is3DModel, docHidden, reducedMotion, stageW, stageH]);

  // Reset fallback flags when switching characters
  useEffect(() => {
    setSpriteBroken(false);
    setModelBroken(false);
  }, [character.id]);

  // Keep actionRef synced & apply transforms on pose change
  useEffect(() => {
    actionRef.current = currentAction;
    syncDomTransforms();
  }, [currentAction, syncDomTransforms]);

  // Clamp position safely inside WhatsApp bounds on resize, orientationchange, or size change
  useEffect(() => {
    const clampToViewport = () => {
      const clamped = clampMascotCoords(posRef.current.x, posRef.current.y, stageW, stageH);
      posRef.current.x = clamped.x;
      posRef.current.y = clamped.y;
      syncDomTransforms();
    };
    clampToViewport();
    window.addEventListener('resize', clampToViewport);
    window.addEventListener('orientationchange', clampToViewport);
    return () => {
      window.removeEventListener('resize', clampToViewport);
      window.removeEventListener('orientationchange', clampToViewport);
    };
  }, [stageW, stageH, syncDomTransforms]);

  const showBubble = useCallback((text, durationMs = 2600) => {
    if (!text) return;
    setQuote(text);
    if (quoteTimerRef.current) clearTimeout(quoteTimerRef.current);
    quoteTimerRef.current = setTimeout(() => setQuote(''), durationMs);
  }, []);

  const triggerSparkles = useCallback((count = 6) => {
    if (reducedMotion) return;
    const burst = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      angle: Math.round((i / count) * 360),
      delay: i * 32,
    }));
    setSparkles(burst);
    if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
    sparkleTimerRef.current = setTimeout(() => setSparkles([]), 860);
  }, [reducedMotion]);

  const wakeAndReact = useCallback((action = 'smile', customQuote = '', notifyWake = false) => {
    const wasSleeping = actionRef.current === 'sleep';
    lastActivityRef.current = Date.now();
    manualLockUntilRef.current = Date.now() + 6000;
    if (wasSleeping || notifyWake) {
      wokeUntilRef.current = Date.now() + 60000;
    }
    setCurrentAction(action);
    triggerSparkles(6);
    const pool = character.quotes || ['Hehe~'];
    const msg = customQuote || (action === 'cute_work' ? character.choreLabel : pool[Math.floor(Math.random() * pool.length)]);
    showBubble(msg);
    if ((wasSleeping || notifyWake) && typeof onWakeCompanion === 'function') {
      onWakeCompanion();
    }
  }, [character, triggerSparkles, showBubble, onWakeCompanion]);

  // Delhi IST routine-aware auto-sleep / morning greet behavior
  useEffect(() => {
    if (!enabled || !delhiRoutine || dragRef.current.active) return;
    const routinePhase = delhiRoutine.phase || '';
    const isSleepTime = !!(delhiRoutine.isSleeping || delhiRoutine.isSleepy);
    const prevKey = lastRoutineKeyRef.current;

    if (isSleepTime) {
      if (Date.now() > wokeUntilRef.current && actionRef.current !== 'sleep') {
        setCurrentAction('sleep');
        if (prevKey !== `sleep:${routinePhase}`) {
          showBubble(
            delhiRoutine.isSleeping ? 'So gayi hoon... Zzz' : 'Neend aa rahi hai... Zzz',
            2800
          );
        }
      }
      lastRoutineKeyRef.current = `sleep:${routinePhase}`;
      return;
    }

    if (delhiRoutine.isMorning && prevKey !== `morning:${routinePhase}`) {
      if (actionRef.current === 'sleep' || prevKey.startsWith('sleep:')) {
        setCurrentAction('smile');
      }
      showBubble(delhiRoutine.greeting || 'Good morning!', 2800);
      lastRoutineKeyRef.current = `morning:${routinePhase}`;
      return;
    }

    if (routinePhase && prevKey !== `phase:${routinePhase}`) {
      lastRoutineKeyRef.current = `phase:${routinePhase}`;
    }
  }, [enabled, delhiRoutine?.phase, delhiRoutine?.isSleeping, delhiRoutine?.isSleepy, delhiRoutine?.isMorning, delhiRoutine?.greeting, showBubble]);

  // React to incoming chat events (AI reply, gift sent, etc.)
  useEffect(() => {
    if (!enabled || !mascotEvent) return;
    wakeAndReact(mascotEvent.type || 'smile', mascotEvent.text || '', false);
  }, [enabled, mascotEvent, wakeAndReact]);

  // Dock auto-hide after 5s idle & viewport-safe alignment
  const resetDockIdleTimer = useCallback(() => {
    if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
    dockIdleTimerRef.current = setTimeout(() => {
      setShowDock(false);
    }, 5000);
  }, []);

  useEffect(() => {
    if (!showDock) {
      if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
      return undefined;
    }
    const vw = typeof window !== 'undefined' ? window.innerWidth : 400;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    setDockAlign({
      vertical: posRef.current.y > vh * 0.45 ? 'top' : 'bottom',
      horizontal: posRef.current.x + stageW * 0.5 > vw * 0.5 ? 'right' : 'left',
    });
    resetDockIdleTimer();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowDock(false);
        launcherRef.current?.focus?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (dockIdleTimerRef.current) clearTimeout(dockIdleTimerRef.current);
    };
  }, [showDock, stageW, resetDockIdleTimer]);

  // Track real user activity to wake from boredom sleep (not override Delhi sleep time)
  useEffect(() => {
    if (!enabled) return undefined;
    const markActive = () => {
      lastActivityRef.current = Date.now();
      const inDelhiSleep = !!(delhiRoutine?.isSleeping || delhiRoutine?.isSleepy);
      if (actionRef.current === 'sleep' && !inDelhiSleep) {
        setCurrentAction('smile');
      }
    };
    window.addEventListener('pointerdown', markActive, { passive: true });
    window.addEventListener('keydown', markActive, { passive: true });
    window.addEventListener('touchstart', markActive, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', markActive);
      window.removeEventListener('keydown', markActive);
      window.removeEventListener('touchstart', markActive);
    };
  }, [enabled, delhiRoutine?.isSleeping, delhiRoutine?.isSleepy]);

  // Autonomous behavior & boredom-sleep scheduler (paused when document.hidden or reducedMotion)
  useEffect(() => {
    if (!enabled || docHidden || reducedMotion) return undefined;
    const interval = setInterval(() => {
      if (dragRef.current.active || document.hidden) return;
      const now = Date.now();
      const idleFor = now - lastActivityRef.current;

      if ((delhiRoutine?.isSleeping || delhiRoutine?.isSleepy) && now > wokeUntilRef.current) {
        if (actionRef.current !== 'sleep') {
          setCurrentAction('sleep');
        }
        return;
      }

      if (idleFor >= boredomMs) {
        if (actionRef.current !== 'sleep') {
          setCurrentAction('sleep');
          showBubble('*yawn* So sleepy... Zzz', 2400);
        }
        return;
      }

      if (now < manualLockUntilRef.current) return;

      const autonomousPool = ['smile', 'walk', 'read_book', 'cute_work', 'flying_kiss'];
      const choices = autonomousPool.filter((id) => id !== actionRef.current);
      const next = choices[Math.floor(Math.random() * choices.length)] || 'smile';
      setCurrentAction(next);
      if (next === 'laser_toy') showBubble('Pew pew~!');
      else if (next === 'cute_work' && character.choreLabel) showBubble(character.choreLabel);
    }, 8200);
    return () => clearInterval(interval);
  }, [enabled, docHidden, reducedMotion, boredomMs, character, delhiRoutine?.isSleeping, delhiRoutine?.isSleepy, showBubble]);

  // 60fps ref-driven requestAnimationFrame physics loop (paused when hidden or reducedMotion)
  useEffect(() => {
    if (!enabled || docHidden || reducedMotion) return undefined;
    let rafId = 0;
    let lastTs = performance.now();

    const step = (ts) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      if (!dragRef.current.active) {
        const act = actionRef.current;
        let dirty = false;

        if (act === 'walk') {
          const minX = MASCOT_BOUND_SIDE;
          const maxX = Math.max(minX + 10, window.innerWidth - stageW - MASCOT_BOUND_SIDE);
          posRef.current.x += posRef.current.vx * dt;
          let nextFacing = facingRef.current;
          if (posRef.current.x <= minX) {
            posRef.current.x = minX;
            posRef.current.vx = Math.abs(posRef.current.vx);
            nextFacing = 1;
          } else if (posRef.current.x >= maxX) {
            posRef.current.x = maxX;
            posRef.current.vx = -Math.abs(posRef.current.vx);
            nextFacing = -1;
          } else {
            nextFacing = posRef.current.vx >= 0 ? 1 : -1;
          }
          if (nextFacing !== facingRef.current) {
            facingRef.current = nextFacing;
            setFacing(nextFacing);
            persistPos(true);
          } else {
            persistPos(false);
          }
          dirty = true;
        }

        if (act === 'jump' || posRef.current.jumpY < 0) {
          if (act === 'jump' && posRef.current.jumpY === 0 && posRef.current.jumpVy === 0) {
            posRef.current.jumpVy = -260;
          }
          posRef.current.jumpVy += 740 * dt;
          posRef.current.jumpY += posRef.current.jumpVy * dt;
          if (posRef.current.jumpY >= 0) {
            posRef.current.jumpY = 0;
            posRef.current.jumpVy = act === 'jump' ? -260 : 0;
          }
          dirty = true;
        }

        if (dirty) {
          syncDomTransforms();
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [enabled, docHidden, reducedMotion, stageW, syncDomTransforms, persistPos]);

  const handlePointerDown = useCallback((e) => {
    if (e.target && e.target.closest && e.target.closest('button')) return;
    lastActivityRef.current = Date.now();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: posRef.current.x,
      origY: posRef.current.y,
      moved: false,
    };
    setIsDragging(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }
    const clamped = clampMascotCoords(
      dragRef.current.origX + dx,
      dragRef.current.origY + dy,
      stageW,
      stageH
    );
    posRef.current.x = clamped.x;
    posRef.current.y = clamped.y;
    posRef.current.jumpY = 0;
    posRef.current.jumpVy = 0;
    scheduleDragTransform();
  }, [stageW, stageH, scheduleDragTransform]);

  const handlePointerUp = useCallback((e) => {
    if (!dragRef.current.active) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);
    if (dragRafRef.current) {
      cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = 0;
    }
    syncDomTransforms();
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) {}
    if (wasMoved) {
      persistPos(true);
    } else {
      const now = Date.now();
      const isDoubleTap = now - lastTapRef.current < 340;
      lastTapRef.current = now;
      if (actionRef.current === 'sleep') {
        wakeAndReact('smile', isDoubleTap ? 'Good morning! Uth gayi~' : 'Hmm... uth gayi tumhare liye!', true);
        onAutoSaveAction?.('smile');
      } else {
        const nextAct = isDoubleTap ? 'flying_kiss' : (actionRef.current === 'smile' ? 'flying_kiss' : 'smile');
        wakeAndReact(nextAct, '', false);
        onAutoSaveAction?.(nextAct);
      }
      if (onClick) onClick(e);
    }
  }, [syncDomTransforms, wakeAndReact, onAutoSaveAction, persistPos, onClick]);

  if (!enabled) return null;

  const isSleepingNow = currentAction === 'sleep';
  const activeMeta = MASCOT_ACTIONS.find((a) => a.id === currentAction) || MASCOT_ACTIONS[1];
  const useSpriteSheet = !customImageUrl && !!character.spriteSheet && !spriteBroken;
  const fallbackSrc = customImageUrl || character.fallbackPortrait || '';
  const initialLaserLen = facing === 1
    ? Math.max(120, Math.min(360, (typeof window !== 'undefined' ? window.innerWidth : 480) - posRef.current.x - stageW))
    : Math.max(120, Math.min(360, posRef.current.x));

  const dockActions = MASCOT_ACTIONS.filter((a) => a.id !== 'sleep').slice(0, 6);

  return (
    <div
      ref={stageRef}
      className="chibi-widget-stage"
      style={{
        left: 0,
        top: 0,
        width: `${stageW}px`,
        height: `${stageH}px`,
        transform: `translate3d(${Math.round(posRef.current.x)}px, ${Math.round(posRef.current.y)}px, 0)`,
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${character.name} floating chibi companion`}
    >
      {/* Speech / Thought Quote Bubble */}
      {quote && (
        <div
          className="chibi-quote-bubble pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-md border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#202C33]/95 text-[#111B21] dark:text-[#E9EDEF]"
          style={{ zIndex: 20 }}
        >
          {quote}
        </div>
      )}

      {/* Quick Action Dock Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setShowDock((v) => !v);
        }}
        aria-label={showDock ? 'Hide mascot actions' : 'Toggle mascot actions'}
        aria-expanded={showDock}
        title="Companion actions & characters"
        className={`absolute -top-2.5 -right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-md border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#202C33]/95 text-[#008069] dark:text-[#00A884] transition-opacity btn-press ${
          hovered || showDock ? 'opacity-100' : 'opacity-80'
        }`}
        style={{ zIndex: 25 }}
      >
        <Icon name={isSleepingNow ? 'moon' : 'sparkles'} className="w-4 h-4" />
      </button>

      {/* High-Contrast Collapsible Action Dock */}
      {showDock && (
        <div
          role="toolbar"
          aria-label="Mascot quick actions"
          onPointerDown={(e) => { e.stopPropagation(); resetDockIdleTimer(); }}
          onFocus={resetDockIdleTimer}
          onKeyDown={resetDockIdleTimer}
          className={`mascot-dock absolute ${
            dockAlign.vertical === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
          } ${
            dockAlign.horizontal === 'right' ? 'right-0' : 'left-0'
          } w-64 p-2.5 shadow-xl bg-white/95 dark:bg-[#202C33]/95 border border-black/15 dark:border-white/15 space-y-2`}
          style={{ zIndex: 35, borderRadius: '18px' }}
        >
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-black/10 dark:border-white/10">
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate">{character.name}</div>
              <div className="text-[11px] text-[#54656F] dark:text-[#98A8B2]">Auto-saved</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowDock(false);
                launcherRef.current?.focus?.();
              }}
              aria-label="Close mascot actions"
              className="touch-target rounded-full flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/5 dark:hover:bg-white/10 btn-press shrink-0"
            >
              <Icon name="x" className="w-4 h-4" />
            </button>
          </div>

          {/* Primary Controls: Sleep/Wake + Gallery */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => {
                resetDockIdleTimer();
                if (isSleepingNow) {
                  wakeAndReact('smile', 'Uth gayi! Kya scene hai?', true);
                  onAutoSaveAction?.('smile');
                } else {
                  wokeUntilRef.current = 0;
                  lastActivityRef.current = Date.now() - boredomMs - 1000;
                  setCurrentAction('sleep');
                  showBubble('So rahi hoon... Zzz');
                  onAutoSaveAction?.('sleep');
                }
              }}
              className={`min-h-[44px] px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 btn-press ${
                isSleepingNow
                  ? 'bg-[#008069] hover:bg-[#017561] text-white dark:bg-[#00A884] dark:text-[#111B21]'
                  : 'bg-[#F0F2F5] dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#E2E6EA] dark:hover:bg-[#2A3942]'
              }`}
            >
              <Icon name={isSleepingNow ? 'sun' : 'moon'} className="w-4 h-4" />
              <span>{isSleepingNow ? 'Wake Up' : 'Sleep'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowDock(false);
                onOpenGallery?.();
              }}
              className="min-h-[44px] px-2.5 rounded-xl bg-[#F0F2F5] dark:bg-[#111B21] hover:bg-[#E2E6EA] dark:hover:bg-[#2A3942] text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] flex items-center justify-center gap-1.5 btn-press"
            >
              <Icon name="grid" className="w-4 h-4 text-[#008069] dark:text-[#00A884]" />
              <span>Gallery</span>
            </button>
          </div>

          {/* Top Quick Action Pills (44px accessible targets) */}
          <div className="grid grid-cols-3 gap-1.5">
            {dockActions.map((act) => (
              <button
                key={act.id}
                type="button"
                aria-pressed={currentAction === act.id}
                onClick={() => {
                  resetDockIdleTimer();
                  wakeAndReact(act.id, '', false);
                  onAutoSaveAction?.(act.id);
                }}
                className={`min-h-[44px] px-1.5 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-0.5 btn-press ${
                  currentAction === act.id
                    ? 'bg-[#008069] text-white dark:bg-[#00A884] dark:text-[#111B21]'
                    : 'bg-[#F0F2F5] dark:bg-[#111B21] text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-[#E2E6EA] dark:hover:bg-[#2A3942]'
                }`}
              >
                <Icon name={act.icon} className="w-3.5 h-3.5" />
                <span className="truncate max-w-full">{act.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Ground Shadow */}
      <div
        ref={shadowRef}
        className="pointer-events-none absolute left-1/2 -bottom-1.5 rounded-full"
        style={{
          width: `${Math.round(stageW * 0.58)}px`,
          height: `${Math.round(stageW * 0.13)}px`,
          background: 'rgba(15, 23, 42, 0.28)',
          filter: 'blur(4px)',
          transform: 'translateX(-50%) scale(1)',
        }}
      />

      {/* Live FX: Toy Laser Beam + Ricochet Target */}
      {currentAction === 'laser_toy' && !isDragging && !reducedMotion && (
        <div
          ref={laserWrapRef}
          className="pointer-events-none absolute"
          style={{
            top: `${Math.round(stageH * (is3DModel ? 0.36 : 0.60))}px`,
            left: facing === 1 ? `${Math.round(stageW * 0.84)}px` : `${Math.round(stageW * 0.16 - initialLaserLen)}px`,
            width: `${Math.round(initialLaserLen)}px`,
            height: '18px',
            transform: 'translateY(-50%)',
            zIndex: 15,
          }}
        >
          <div
            className="chibi-laser-beam w-full h-1.5 mt-1.5 rounded-full"
            style={{
              background: `linear-gradient(90deg, #FFFFFF, ${character.laserColor || '#00A884'})`,
              boxShadow: `0 0 10px 3px ${character.laserColor || '#00A884'}, 0 0 22px 6px ${character.laserColor || '#00A884'}66`,
            }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full animate-ping"
            style={{
              left: facing === 1 ? 'calc(100% - 6px)' : '-4px',
              background: character.laserColor || '#00A884',
            }}
          />
        </div>
      )}

      {/* Live FX: Sleeping Zzz */}
      {isSleepingNow && !isDragging && (
        <div className="pointer-events-none absolute -top-2 right-1" style={{ zIndex: 16 }} aria-hidden="true">
          {['Z', 'z', 'z'].map((ch, idx) => (
            <span
              key={idx}
              className={`absolute font-black text-indigo-600 dark:text-indigo-300 ${reducedMotion ? '' : 'mascot-zzz'}`}
              style={{
                fontSize: `${15 - idx * 2}px`,
                right: `${idx * 6}px`,
                top: reducedMotion ? `${-idx * 10}px` : undefined,
                animationDelay: reducedMotion ? undefined : `${idx * 0.65}s`,
              }}
            >
              {ch}
            </span>
          ))}
        </div>
      )}

      {/* Live FX: Flying Kiss Hearts */}
      {currentAction === 'flying_kiss' && !isDragging && !reducedMotion && (
        <div className="pointer-events-none absolute top-4 left-1/2" style={{ zIndex: 16 }} aria-hidden="true">
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              className="absolute text-rose-500"
              style={{
                fontSize: `${14 + idx * 2}px`,
                transform: facing === -1 ? 'scaleX(-1)' : undefined,
                animation: 'chibi-heart-fly 1.5s ease-out infinite',
                animationDelay: `${idx * 0.38}s`,
              }}
            >
              💖
            </span>
          ))}
        </div>
      )}

      {/* Live FX: Book / Cute Work Motes */}
      {(currentAction === 'read_book' || currentAction === 'cute_work') && !isDragging && !reducedMotion && (
        <div className="pointer-events-none absolute -top-1 left-2 right-2 h-8" style={{ zIndex: 16 }} aria-hidden="true">
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              className="absolute text-xs"
              style={{
                left: `${18 + idx * 28}%`,
                animation: 'chibi-mote-rise 1.8s ease-out infinite',
                animationDelay: `${idx * 0.45}s`,
              }}
            >
              {currentAction === 'read_book' ? '✨' : '🌸'}
            </span>
          ))}
        </div>
      )}

      {/* Character Visual Stage */}
      <div
        ref={bodyRef}
        className="w-full h-full"
        style={{
          transform: is3DModel
            ? `translate3d(0, ${Math.round(posRef.current.jumpY)}px, 0)`
            : `perspective(700px) translate3d(0, ${Math.round(posRef.current.jumpY)}px, 0) scaleX(${facing}) rotateY(${facing === 1 ? -4 : 4}deg)`,
          transformOrigin: 'center bottom',
        }}
      >
        <div
          className={`w-full h-full ${
            isDragging
              ? 'chibi-anim-dragged'
              : isSleepingNow && !reducedMotion
                ? 'mascot-sleep-bob'
                : is3DModel || reducedMotion
                  ? ''
                  : `chibi-anim-${currentAction}`
          }`}
          style={{
            transformOrigin: 'center bottom',
            transition: hovered && !isDragging ? 'filter 180ms ease' : undefined,
            filter: hovered ? 'brightness(1.06)' : isSleepingNow ? 'brightness(0.86) saturate(0.92)' : undefined,
          }}
        >
        {is3DModel ? (
          <Mascot3DStage
            modelUrl={activeModelUrl}
            action={currentAction}
            facing={facing}
            width={stageW}
            height={stageH}
            laserColor={character.laserColor}
            isSleeping={isSleepingNow}
            reducedMotion={reducedMotion || docHidden}
            onReady={(ctrl) => { modelCtrlRef.current = ctrl; }}
            onError={() => setModelBroken(true)}
          />
        ) : useSpriteSheet ? (
          <div
            key={`${character.id}-${currentAction}`}
            role="img"
            aria-label={`${character.name} (${activeMeta.label})`}
            className={`${reducedMotion ? '' : 'chibi-pose-pop'} relative`}
            style={{
              width: `${stageW}px`,
              height: `${stageH}px`,
              filter: 'drop-shadow(0 10px 16px rgba(15,23,42,0.32))',
            }}
          >
            {/* 2.5D Puppet Bone Rig: feathered Head, Torso, and Feet slices */}
            <div
              className={`puppet-slice puppet-feet puppet-feet-${currentAction} ${currentAction === 'walk' && !reducedMotion ? 'puppet-feet-walk' : ''}`}
              style={{
                backgroundImage: `url(${character.spriteSheet})`,
                backgroundSize: '400% 200%',
                backgroundPosition: `${(activeMeta.col / 3) * 100}% ${activeMeta.row * 100}%`,
              }}
            />
            <div
              className={`puppet-slice puppet-torso puppet-torso-${currentAction}`}
              style={{
                backgroundImage: `url(${character.spriteSheet})`,
                backgroundSize: '400% 200%',
                backgroundPosition: `${(activeMeta.col / 3) * 100}% ${activeMeta.row * 100}%`,
              }}
            />
            <div
              className={`puppet-slice puppet-head puppet-head-${currentAction}`}
              style={{
                backgroundImage: `url(${character.spriteSheet})`,
                backgroundSize: '400% 200%',
                backgroundPosition: `${(activeMeta.col / 3) * 100}% ${activeMeta.row * 100}%`,
              }}
            />
            <img
              src={character.spriteSheet}
              alt=""
              className="hidden"
              onError={() => setSpriteBroken(true)}
            />
          </div>
        ) : fallbackSrc ? (
          <div
            className="realistic-stage-card w-full h-full"
            style={{
              border: `1.5px solid ${character.laserColor || '#00A884'}66`,
              boxShadow: `0 12px 24px rgba(15,23,42,0.36), 0 0 16px ${character.laserColor || '#00A884'}33`,
            }}
          >
            <img
              src={fallbackSrc}
              alt={character.name}
              className="w-full h-full object-cover object-top select-none pointer-events-none"
              style={{ transform: facing === -1 ? 'scaleX(-1)' : undefined }}
            />
            <div
              className="absolute inset-x-0 bottom-0 px-2 py-1 text-center text-[10px] font-bold text-white truncate"
              style={{
                background: 'linear-gradient(180deg, transparent, rgba(11,20,26,0.86))',
                transform: facing === -1 ? 'scaleX(-1)' : undefined,
              }}
            >
              {character.name} · {activeMeta.label}
            </div>
          </div>
        ) : (
          <div
            className="realistic-stage-card w-full h-full flex flex-col items-center justify-between p-2 text-center"
            style={{
              background: `radial-gradient(circle at 50% 24%, ${character.hairLight}44, transparent 60%), linear-gradient(165deg, ${character.hairDark}EE, ${character.outfitMain}EE)`,
              border: `1.5px solid ${character.laserColor || '#00A884'}66`,
              transform: facing === -1 ? 'scaleX(-1)' : undefined,
            }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-white shadow-inner mt-2"
              style={{
                background: `linear-gradient(145deg, ${character.eyeMain}, ${character.outfitMain})`,
                boxShadow: `0 0 14px ${character.laserColor || '#00A884'}66`,
              }}
            >
              {character.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
            </div>
            <div className="w-full">
              <div className="text-[10px] font-bold text-white truncate">{character.name}</div>
              <div className="text-[9px] text-white/80 truncate">{activeMeta.label}</div>
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Sparkle Burst on Tap */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5"
          style={{
            '--angle': `${s.angle}deg`,
            background: character.laserColor || '#00A884',
            clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
            animation: 'chibi-sparkle-burst 0.75s ease-out forwards',
            animationDelay: `${s.delay}ms`,
            zIndex: 22,
          }}
        />
      ))}
    </div>
  );
});

// ─── Non-Intrusive WhatsApp-Styled Toast Notification ───────────────
const ToastBanner = ({ toast, onDismiss }) => {
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 left-1/2 -translate-x-1/2 z-40 surface-modal rounded-full px-3.5 py-2 flex items-center gap-2 text-xs font-semibold bg-white dark:bg-[#233138] text-[#111B21] dark:text-[#E9EDEF] border border-black/10 dark:border-white/10 shadow-lg animate-fade-in max-w-[92vw]"
    >
      <span className="w-5 h-5 rounded-full bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#111B21] flex items-center justify-center shrink-0">
        <Icon name="check" className="w-3.5 h-3.5" />
      </span>
      <span className="truncate">{toast}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="w-7 h-7 rounded-full flex items-center justify-center text-[#54656F] dark:text-[#D1D7DB] hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
        aria-label="Dismiss notification"
      >
        <Icon name="x" className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
