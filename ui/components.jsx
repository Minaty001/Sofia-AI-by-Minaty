/* ═════════════════════════════════════════════════════════════════════
   Sofia Modular Accessible Components (React.memo + Modal Focus Trap)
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
    book: (
      <>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </>
    ),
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

// ─── Audio Waveform Bubble ──────────────────────────────────────────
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

  return (
    <div className="flex items-center gap-2.5 py-1 px-1.5 rounded-xl bg-black/5 dark:bg-white/10 max-w-[250px]">
      <button
        type="button"
        onClick={() => {
          const next = !isPlaying;
          setIsPlaying(next);
          synthChime(next);
        }}
        aria-label={isPlaying ? 'Pause voice note' : 'Play voice note'}
        className={`touch-target rounded-full flex items-center justify-center btn-press ${
          sender === 'ai'
            ? 'bg-pastelPink-500 text-white dark:bg-plum-500'
            : 'bg-white text-pastelPink-600'
        }`}
      >
        <Icon name={isPlaying ? 'pause' : 'play'} className="w-4 h-4 fill-current" />
      </button>
      <div className="flex items-end gap-[2px] h-7 flex-1" aria-hidden="true">
        {bars.map((b) => (
          <div
            key={b.id}
            className={`w-[2.5px] rounded-full transition-all ${
              sender === 'ai' ? 'bg-pastelPink-500 dark:bg-plum-300' : 'bg-white/90'
            } ${isPlaying ? 'waveform-bar-active' : ''}`}
            style={{ height: `${b.h}%`, animationDelay: `${b.id * 0.04}s`, transformOrigin: 'bottom' }}
          />
        ))}
      </div>
      <span className="text-xs font-mono opacity-90 pr-1">{duration}</span>
    </div>
  );
});

// ─── Memoized Chat Message Bubble ───────────────────────────────────
const ChatMessageBubble = memo(({ msg, isConsecutive, companionAvatar, companionName, userName, onOpenLightbox }) => {
  const isAI = msg.role === 'ai';
  const timeLabel = useMemo(
    () => new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    [msg.timestamp]
  );

  return (
    <div
      className={`flex gap-2.5 max-w-[88%] sm:max-w-[74%] animate-fade-in ${
        isAI ? 'self-start' : 'self-end ml-auto flex-row-reverse'
      } ${isConsecutive ? 'mt-1' : 'mt-3.5'}`}
    >
      {isAI && (
        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-pastelPink-200 dark:border-plum-700">
          {!isConsecutive ? (
            <img src={companionAvatar} alt={companionName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full" />
          )}
        </div>
      )}
      <div className="flex flex-col min-w-0 max-w-full">
        {!isConsecutive && (
          <span
            className={`text-xs font-medium mb-1 px-1 ${isAI ? 'self-start' : 'self-end'}`}
            style={{ color: 'var(--color-text-muted)' }}
          >
            {isAI ? companionName : userName || 'You'}
          </span>
        )}
        <div
          className={`px-3.5 py-2.5 text-[15px] leading-relaxed ${
            isAI ? 'bubble-ai rounded-2xl rounded-tl-sm' : 'bubble-user rounded-2xl rounded-tr-sm'
          }`}
        >
          {msg.type === 'text' && (() => {
            const txt = msg.text || '';
            if (isAI && txt.startsWith('[Thinking:') && txt.includes('\n\n')) {
              const splitIdx = txt.indexOf('\n\n');
              const thoughtBody = txt.slice(10, splitIdx).replace(/\]\s*$/, '').trim();
              const visibleReply = txt.slice(splitIdx + 2).trim();
              return (
                <div className="space-y-1.5">
                  <details className="text-xs opacity-75">
                    <summary className="cursor-pointer font-semibold select-none">{companionName ? `${companionName}'s thought` : 'Thought'}</summary>
                    <p className="mt-1 pl-2 border-l-2 border-pastelPink-300 dark:border-plum-600 italic break-words">{thoughtBody}</p>
                  </details>
                  <p className="break-words whitespace-pre-wrap">{visibleReply}</p>
                </div>
              );
            }
            return (
              <p className="break-words whitespace-pre-wrap">
                {txt}
                {txt === '' && <span className="typing-cursor" aria-hidden="true" />}
              </p>
            );
          })()}
          {msg.type === 'image' && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onOpenLightbox(msg.mediaUrl)}
                className="block rounded-xl overflow-hidden shadow-sm focus-visible:ring-2"
                aria-label="Enlarge shared photo"
              >
                <img src={msg.mediaUrl} alt="Shared photo" className="w-52 h-36 object-cover" />
              </button>
              {msg.text && <p className="text-sm">{msg.text}</p>}
            </div>
          )}
          {msg.type === 'voice' && (
            <div className="space-y-1.5">
              <WaveformMessage duration={msg.duration || '0:05'} sender={msg.role} />
              {msg.text && <p className="text-xs opacity-90">{msg.text}</p>}
            </div>
          )}
        </div>
        <span
          className={`text-[11px] mt-1 px-1 ${isAI ? 'self-start' : 'self-end'}`}
          style={{ color: 'var(--color-text-muted)' }}
        >
          {timeLabel}
        </span>
      </div>
    </div>
  );
});

// ─── Empty-State Quick Starters ─────────────────────────────────────
const QuickStarters = memo(({ providerName, onSelect }) => (
  <div className="mt-4 max-w-xl mx-auto p-4 rounded-2xl surface-card space-y-3">
    <div className="flex items-center justify-between gap-2">
      <p className="text-xs font-bold uppercase tracking-wider text-pastelPink-600 dark:text-plum-300">
        Start Talking
      </p>
      <span className="text-xs font-medium whitespace-nowrap" style={{ color: 'var(--color-text-muted)' }}>
        {providerName}
      </span>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {SUGGESTED_PROMPTS.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onSelect(p.text)}
          className="text-left p-3 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-cream-50 dark:bg-plum-900/60 hover:border-pastelPink-500 dark:hover:border-plum-400 btn-press min-h-[56px]"
        >
          <p className="text-xs font-bold text-pastelPink-600 dark:text-plum-200">{p.title}</p>
          <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-text-secondary)' }}>
            {p.text}
          </p>
        </button>
      ))}
    </div>
  </div>
));

// ─── Top App Bar ────────────────────────────────────────────────────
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
  onOpenFer,
  onOpenGift,
  onStartCall,
  onOpenSettings,
}) => (
  <header className="glass-panel border-b px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0">
    <div className="flex items-center gap-2.5 min-w-0">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="lg:hidden touch-target flex items-center justify-center rounded-xl hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 text-pastelPink-600 dark:text-plum-200 btn-press"
        aria-label="Open menu"
        aria-expanded={sidebarOpen}
      >
        <Icon name="menu" className="w-5 h-5" />
      </button>

      <div className="relative shrink-0">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-pastelPink-300 dark:border-plum-500">
          <img src={companionAvatar} alt={companionName} className="w-full h-full object-cover" />
        </div>
        <span
          className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-plum-950"
          aria-hidden="true"
        />
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="font-heading font-bold text-base truncate text-slate-900 dark:text-white">
            {companionName}
          </h1>
          <span className="shrink-0 whitespace-nowrap text-[11px] bg-pastelPink-100 dark:bg-plum-800 text-pastelPink-700 dark:text-plum-100 px-2 py-0.5 rounded-full font-semibold capitalize">
            {(() => {
              const md = MOD_DEFINITIONS.find((x) => x.key === currentMod);
              if (!md) return currentMod;
              return currentGenderMode === 'boyfriend' && md.bfName ? md.bfName : md.name;
            })()}
          </span>
        </div>
        <p className="text-xs truncate" style={{ color: 'var(--color-text-muted)' }}>
          {isTyping
            ? 'Typing...'
            : ferResult
              ? `Reading your mood: ${ferResult.emotion} · ${providerName}`
              : `${moodLabel} · ${providerName}`}
        </p>
      </div>
    </div>

    <div className="flex items-center gap-1 shrink-0">
      <button
        type="button"
        onClick={onOpenFer}
        className="relative touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press"
        aria-label="Facial emotion scanner"
      >
        <Icon name="camera" className="w-5 h-5" />
        {ferResult && (
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
        )}
      </button>
      <button
        type="button"
        onClick={onOpenGift}
        className="touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press"
        aria-label="Send virtual gift"
      >
        <Icon name="gift" className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => onStartCall('Voice')}
        className="touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press"
        aria-label="Start voice call"
      >
        <Icon name="phone" className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => onStartCall('Video')}
        className="flex touch-target items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press"
        aria-label="Start video call"
      >
        <Icon name="video" className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={onOpenSettings}
        className="touch-target flex items-center justify-center rounded-xl text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press"
        aria-label="Open API and app settings"
      >
        <Icon name="settings" className="w-5 h-5" />
      </button>
    </div>
  </header>
));

// ─── Tabbed Clean Sidebar Drawer ────────────────────────────────────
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
  onOpenMascotGallery,
}) => {
  const [tab, setTab] = useState('vibe');
  const [memInput, setMemInput] = useState('');

  const handleAdd = () => {
    const clean = memInput.trim();
    if (!clean) return;
    onAddMemory(clean);
    setMemInput('');
  };

  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : true));
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <aside
      aria-label="Partner panel"
      aria-hidden={!sidebarOpen && !isDesktop}
      className={`fixed lg:static inset-y-0 left-0 w-[86vw] max-w-[336px] lg:w-[328px] z-40 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none lg:pointer-events-auto'
      } lg:translate-x-0 transition-transform duration-200 ease-out glass-panel border-r flex flex-col h-full`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Compact Header (auto-updates app icon & name from profile) */}
      <div className="px-4 py-3 border-b border-pastelPink-200/40 dark:border-plum-800 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-pastelPink-500 dark:border-plum-400 shrink-0 shadow-sm">
            <img
              src={companionAvatar || 'sofia_avatar.jpg'}
              alt={`${companionName} app icon`}
              onError={(e) => { e.currentTarget.src = 'sofia_avatar.jpg'; }}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="font-heading font-bold text-base truncate block leading-tight text-slate-900 dark:text-white">
              {companionName}
            </span>
            <span className="text-xs block truncate" style={{ color: 'var(--color-text-muted)' }}>
              {lastActiveModeLabel && lastActiveModeLabel !== 'Ready'
                ? lastActiveModeLabel
                : (mode === 'backend'
                  ? 'Local Server'
                  : mode === 'tiny_local'
                    ? 'On-Device Tiny AI'
                    : mode === 'direct'
                      ? 'Direct Cloud'
                      : 'Offline Rules')}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseSidebar}
          className="lg:hidden touch-target flex items-center justify-center rounded-xl hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 text-pastelPink-600 dark:text-plum-200 btn-press"
          aria-label="Close menu"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      {/* Bond Strip (Always visible summary) */}
      <div className="px-4 py-3 border-b border-pastelPink-200/30 dark:border-plum-800/80 shrink-0">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-semibold text-pastelPink-700 dark:text-plum-200">
            Lv.{localState.level} · {intimacyInfo.name}
          </span>
          <span className="font-medium" style={{ color: 'var(--color-text-muted)' }}>
            {localState.affection} pts
          </span>
        </div>
        <div className="w-full h-2 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${intimacyInfo.color} transition-all duration-300`}
            style={{ width: `${Math.max(4, intimacyProgress)}%` }}
          />
        </div>
      </div>

      {/* 3-Tab Segmented Navigation */}
      <div className="px-4 pt-3 shrink-0">
        <div role="tablist" aria-label="Sidebar sections" className="grid grid-cols-3 gap-1 bg-cream-200/80 dark:bg-plum-900 p-1 rounded-xl">
          {[
            { id: 'vibe', label: 'Vibe' },
            { id: 'bond', label: 'Memories' },
            { id: 'prefs', label: 'Prefs' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`min-h-[40px] rounded-lg text-xs font-semibold btn-press ${
                tab === t.id
                  ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm'
                  : 'text-slate-700 dark:text-plum-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4">
        {tab === 'vibe' && (
          <>
            {/* Compact Partner Card */}
            <div className="surface-card rounded-2xl p-4 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-pastelPink-400 dark:border-plum-400 shadow-sm">
                <img src={companionAvatar} alt={companionName} className="w-full h-full object-cover" />
              </div>
              <h2 className="font-heading font-bold text-lg mt-2.5 text-slate-900 dark:text-white">{companionName}</h2>
              {companionBio && (
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {companionBio}
                </p>
              )}
              {ferResult && (
                <div className="mt-2.5 w-full rounded-xl bg-pastelPink-50 dark:bg-plum-900/70 border border-pastelPink-200 dark:border-plum-700 px-3 py-1.5 text-xs font-semibold text-pastelPink-700 dark:text-plum-200">
                  FER Scan: {ferResult.emotion} ({Math.round(ferResult.confidence * 100)}%)
                </div>
              )}
              <div className="flex gap-2 mt-3.5 w-full">
                <button
                  type="button"
                  onClick={onOpenEditProfile}
                  className="flex-1 min-h-[44px] text-xs font-semibold text-pastelPink-700 dark:text-plum-100 border border-pastelPink-300 dark:border-plum-600 rounded-xl px-3 hover:bg-pastelPink-50 dark:hover:bg-plum-800/60 btn-press"
                >
                  Edit Profile
                </button>
                <button
                  type="button"
                  onClick={onOpenFer}
                  className="flex-1 min-h-[44px] text-xs font-semibold bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 dark:hover:bg-plum-500 text-white rounded-xl px-3 flex items-center justify-center gap-1.5 btn-press"
                >
                  <Icon name="camera" className="w-4 h-4" />
                  <span>Mood Scan</span>
                </button>
              </div>
            </div>

            {/* Mood Pills */}
            <div className="surface-card rounded-2xl p-4 space-y-2.5">
              <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white block">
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
                        ? 'border-pastelPink-500 bg-pastelPink-50 dark:bg-plum-700 text-pastelPink-700 dark:text-white'
                        : 'border-pastelPink-200/70 dark:border-plum-800 text-slate-700 dark:text-plum-200'
                    }`}
                  >
                    <Icon name={m.icon} className="w-4 h-4" />
                    <span className="truncate">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Partner Mode & Personality */}
            <div className="surface-card rounded-2xl p-4 space-y-3">
              <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white block">Personality</span>
              <div className="grid grid-cols-2 gap-1.5 bg-cream-200/70 dark:bg-plum-900 p-1 rounded-xl">
                {[
                  { id: 'girlfriend', label: 'Girlfriend' },
                  { id: 'boyfriend', label: 'Boyfriend' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onChangeGender(g.id)}
                    aria-pressed={currentGenderMode === g.id}
                    className={`min-h-[42px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 btn-press ${
                      currentGenderMode === g.id
                        ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm'
                        : 'text-slate-700 dark:text-plum-200'
                    }`}
                  >
                    <Icon name={g.id === 'girlfriend' ? 'heart' : 'user'} className="w-3.5 h-3.5" />
                    <span>{g.label}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {MOD_DEFINITIONS.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => onChangeMod(m.key)}
                    aria-pressed={currentMod === m.key}
                    className={`min-h-[54px] px-2 py-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 btn-press ${
                      currentMod === m.key
                        ? 'border-pastelPink-500 bg-pastelPink-50 dark:bg-plum-700 text-pastelPink-700 dark:text-white'
                        : 'border-pastelPink-200/70 dark:border-plum-800 text-slate-700 dark:text-plum-200'
                    }`}
                  >
                    <Icon name={m.icon} className="w-4 h-4" />
                    <span className="truncate max-w-full">{currentGenderMode === 'boyfriend' && m.bfName ? m.bfName : m.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'bond' && (
          <>
            {/* Bond Metrics Grid */}
            <div className="surface-card rounded-2xl p-4 space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-cream-200/60 dark:bg-plum-900 p-2.5">
                  <div className="text-base font-bold text-slate-900 dark:text-white">{localState.level}</div>
                  <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>Level</div>
                </div>
                <div className="rounded-xl bg-cream-200/60 dark:bg-plum-900 p-2.5">
                  <div className="text-base font-bold text-slate-900 dark:text-white">{localState.streak}d</div>
                  <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>Streak</div>
                </div>
                <div className="rounded-xl bg-cream-200/60 dark:bg-plum-900 p-2.5">
                  <div className="text-base font-bold text-slate-900 dark:text-white">{localState.messagesCount}</div>
                  <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>Texts</div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
                  <span>Next level XP</span>
                  <span>{localState.xp}%</span>
                </div>
                <div className="w-full h-2 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden">
                  <div className="h-full bg-pastelPink-500 dark:bg-plum-400 transition-all" style={{ width: `${localState.xp}%` }} />
                </div>
              </div>
            </div>

            {/* Memories Manager */}
            <div className="surface-card rounded-2xl p-4 space-y-3">
              <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white block">
                Remembered Details
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={memInput}
                  onChange={(e) => setMemInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
                  placeholder="Add detail (e.g. Loves momos)"
                  aria-label="New memory note"
                  className="flex-1 text-base sm:text-xs px-3 py-2.5 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleAdd}
                  className="touch-target px-3.5 rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white text-xs font-semibold btn-press"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {memories.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 text-xs bg-pastelPink-50 dark:bg-plum-900 border border-pastelPink-200 dark:border-plum-700 text-pastelPink-700 dark:text-plum-100 pl-3 pr-1.5 py-1 rounded-full max-w-full"
                  >
                    <span className="truncate">{tag}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveMemory(tag)}
                      aria-label={`Remove ${tag}`}
                      className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center hover:bg-pastelPink-200/70 dark:hover:bg-plum-700"
                    >
                      <Icon name="x" className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements Badges */}
            <div className="surface-card rounded-2xl p-4 space-y-2.5">
              <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white block">Milestones</span>
              {localState.achievements.length === 0 ? (
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  Send a text to unlock your first milestone.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {localState.achievements.map((k) => {
                    const meta = ACHIEVEMENT_META[k] || { title: k, icon: 'star' };
                    return (
                      <span
                        key={k}
                        className="inline-flex items-center gap-1.5 text-xs bg-purple-100 dark:bg-plum-800 text-purple-900 dark:text-plum-100 px-2.5 py-1 rounded-lg font-medium whitespace-nowrap"
                      >
                        <Icon name={meta.icon} className="w-3.5 h-3.5" />
                        <span>{meta.title}</span>
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Adaptive Brain & Background Sleep Learner */}
            {brainStatus && (
              <div className="surface-card rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white">Adaptive Brain</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                    {brainStatus.neural_params > 0 ? `${brainStatus.neural_params}p Neural` : 'Idle Learner'}
                  </span>
                </div>
                <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  Queued: {brainStatus.pending_episodes || 0} · Learned: {brainStatus.consolidated_count || 0} turns
                </p>
                <div className="space-y-1.5">
                  {[
                    { key: 'warmth', label: 'Warmth' },
                    { key: 'teasing', label: 'Playful Tease' },
                    { key: 'hinglish_affinity', label: 'Hinglish Mix' },
                    { key: 'brevity', label: 'Brevity' },
                  ].map((item) => {
                    const pct = Math.round(((brainStatus.traits && brainStatus.traits[item.key]) || 0.5) * 100);
                    return (
                      <div key={item.key}>
                        <div className="flex justify-between text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                          <span>{item.label}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-cream-200 dark:bg-plum-900 rounded-full overflow-hidden">
                          <div className="h-full bg-pastelPink-500 dark:bg-plum-400 transition-all" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onConsolidateBrain}
                    className="flex-1 min-h-[38px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 text-white text-xs font-semibold btn-press"
                  >
                    Learn Now
                  </button>
                  <button
                    type="button"
                    onClick={onForgetBrain}
                    className="px-3 min-h-[38px] rounded-xl border border-pastelPink-300 dark:border-plum-700 text-xs font-semibold text-slate-700 dark:text-plum-200 btn-press"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {tab === 'prefs' && (
          <div className="surface-card rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">Speak Replies (TTS)</div>
                <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>Read texts aloud automatically</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={ttsEnabled}
                aria-label="Speak replies aloud"
                onClick={onToggleTts}
                className={`w-12 h-7 rounded-full p-1 transition-colors ${ttsEnabled ? 'bg-pastelPink-500 dark:bg-plum-500' : 'bg-slate-300 dark:bg-plum-800'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${ttsEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-900 dark:text-white">Texting Tone</span>
              <div className="flex gap-1 bg-cream-200/80 dark:bg-plum-900 p-1 rounded-xl">
                {['cozy', 'teasing'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onChangeStyle(s)}
                    aria-pressed={responseStyle === s}
                    className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold capitalize btn-press ${
                      responseStyle === s ? 'bg-white dark:bg-plum-600 text-pastelPink-600 dark:text-white shadow-sm' : 'text-slate-700 dark:text-plum-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenTinyAi}
              className="w-full min-h-[44px] rounded-xl bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-600 dark:hover:bg-plum-500 text-white text-xs font-semibold flex items-center justify-center gap-2 btn-press"
            >
              <Icon name="cpu" className="w-4 h-4" />
              <span>{tinyAiStatus?.loaded ? `Tiny AI: ${tinyAiStatus.name}` : 'Local Tiny AI (10M–500M)'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenTinyTts}
              className="w-full min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-xs font-semibold text-pastelPink-700 dark:text-plum-100 flex items-center justify-center gap-2 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press"
            >
              <Icon name="volume2" className="w-4 h-4" />
              <span>{tinyTtsStatus?.loaded ? `Voice: ${tinyTtsStatus.name}` : 'Offline Voice Models (Tiny TTS)'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              className="w-full min-h-[44px] rounded-xl border border-pastelPink-300 dark:border-plum-600 text-xs font-semibold text-pastelPink-700 dark:text-plum-100 flex items-center justify-center gap-2 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press"
            >
              <Icon name="sliders" className="w-4 h-4" />
              <span>AI Providers & Connection</span>
            </button>

            {/* Floating 3D Nendoroid Mascot */}
            <div className="surface-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-900 dark:text-white block">Floating 3D Chibi Mascot</span>
                  <span className="text-[11px]" style={{ color: 'var(--color-text-secondary)' }}>
                    {mascotAutoSavedAt > 0
                      ? `Auto-saved${customModelName ? ` · ${customModelName}` : ' · Position & pose'}`
                      : '3D Nendoroid style · Auto-saves state'}
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={mascotEnabled}
                  aria-label="Enable floating companion"
                  onClick={onToggleMascot}
                  className={`w-12 h-7 rounded-full p-1 transition-colors ${mascotEnabled ? 'bg-pastelPink-500 dark:bg-plum-500' : 'bg-slate-300 dark:bg-plum-800'}`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${mascotEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
              </div>
              {mascotEnabled && (() => {
                const activeMascot = ANIME_MASCOT_CHARACTERS.find((c) => c.id === mascotCharacterId) || ANIME_MASCOT_CHARACTERS[0];
                const previewSrc = (customMascotImages && customMascotImages[activeMascot.id]) || activeMascot.thumbUrl || activeMascot.fallbackPortrait || '';
                return (
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/80 dark:bg-plum-950/70 border border-pastelPink-200/70 dark:border-plum-800">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center overflow-hidden shrink-0 border border-white/20"
                        style={{ background: `linear-gradient(155deg, ${activeMascot.hairDark}, ${activeMascot.outfitMain})` }}
                      >
                        {previewSrc ? (
                          <img src={previewSrc} alt={activeMascot.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-xs font-extrabold text-white tracking-wider">
                            {activeMascot.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{activeMascot.name}</div>
                        <div className="text-[11px] truncate" style={{ color: 'var(--color-text-secondary)' }}>
                          {activeMascot.anime}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenMascotGallery}
                        className="px-2.5 py-1.5 rounded-lg bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-500 text-white text-[11px] font-bold shrink-0 btn-press"
                      >
                        Gallery ({ANIME_MASCOT_CHARACTERS.length})
                      </button>
                    </div>

                    <div>
                      <label htmlFor="mascot-character" className="text-[11px] font-semibold text-slate-700 dark:text-plum-200 block mb-1">Quick Switch</label>
                      <select
                        id="mascot-character"
                        value={mascotCharacterId}
                        onChange={(e) => onChangeMascotCharacter(e.target.value)}
                        className="w-full text-base sm:text-xs px-3 py-2 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
                      >
                        {ANIME_MASCOT_CHARACTERS.map((char) => (
                          <option key={char.id} value={char.id}>
                            {char.name} ({char.anime})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold text-slate-700 dark:text-plum-200 block mb-1">Chibi Size</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {MASCOT_SIZES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => onChangeMascotSize?.(s.px)}
                            className={`py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                              mascotSize === s.px
                                ? 'bg-pastelPink-500 dark:bg-plum-500 text-white border-transparent'
                                : 'border-pastelPink-200 dark:border-plum-700 text-slate-700 dark:text-plum-200'
                            }`}
                          >
                            {s.label.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="mascot-boredom" className="text-[11px] font-semibold text-slate-700 dark:text-plum-200 block mb-1">
                        Sleep When Bored
                      </label>
                      <select
                        id="mascot-boredom"
                        value={mascotBoredomMs}
                        onChange={(e) => onChangeMascotBoredomMs?.(Number(e.target.value))}
                        className="w-full text-base sm:text-xs px-3 py-2 rounded-xl border border-pastelPink-200 dark:border-plum-700 bg-white dark:bg-plum-950 text-slate-900 dark:text-white"
                      >
                        {MASCOT_BOREDOM_OPTIONS.map((opt) => (
                          <option key={opt.ms} value={opt.ms}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-3 border-t border-pastelPink-200/40 dark:border-plum-800 flex items-center justify-between gap-1 shrink-0">
        <button
          type="button"
          onClick={onToggleTheme}
          className="touch-target px-3 rounded-xl flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-plum-100 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press"
          aria-label="Switch color theme"
        >
          <Icon name={theme === 'light' ? 'moon' : 'sun'} className="w-4 h-4" />
          <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenSettings}
            className="touch-target flex items-center justify-center rounded-xl hover:bg-pastelPink-50 dark:hover:bg-plum-800 text-pastelPink-600 dark:text-plum-200 btn-press"
            aria-label="Settings"
          >
            <Icon name="settings" className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onReset}
            className="touch-target flex items-center justify-center rounded-xl hover:bg-red-50 dark:hover:bg-plum-800 text-slate-700 dark:text-plum-200 btn-press"
            aria-label="Reset conversation"
          >
            <Icon name="rotateCcw" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </aside>
  );
});

// ─── Mobile-Safe Chat Composer ──────────────────────────────────────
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
}) => (
  <footer
    className="glass-panel border-t px-2.5 sm:px-4 py-2.5 shrink-0"
    style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom, 0px))' }}
  >
    {isListening && (
      <div
        role="status"
        aria-live="polite"
        className="max-w-3xl mx-auto mb-2 px-3 py-1.5 rounded-xl bg-rose-500/15 dark:bg-rose-500/20 border border-rose-400/40 flex items-center justify-between gap-2 text-xs"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shrink-0" aria-hidden="true" />
          <span className="truncate font-medium text-rose-700 dark:text-rose-200">
            {listeningPartial ? `Hearing: "${listeningPartial}"` : 'Listening... speak naturally'}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleVoice}
          className="text-[11px] font-bold text-rose-700 dark:text-rose-200 underline shrink-0"
        >
          Stop
        </button>
      </div>
    )}
    <div className="flex items-end gap-1.5 sm:gap-2 max-w-3xl mx-auto">
      <button
        type="button"
        onClick={onToggleVoice}
        aria-pressed={isListening}
        aria-label={isListening ? 'Stop voice listening' : 'Speak a message'}
        className={`touch-target flex items-center justify-center rounded-full btn-press ${
          isListening
            ? 'bg-rose-500 text-white shadow-sm animate-pulse'
            : 'text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800'
        }`}
      >
        <Icon name="mic" className="w-5 h-5" />
      </button>
      <label
        className="touch-target flex items-center justify-center rounded-full text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-100/70 dark:hover:bg-plum-800 btn-press cursor-pointer"
        aria-label="Send photo"
      >
        <Icon name="image" className="w-5 h-5" />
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
              if (compressed) onSend('Shared a photo', 'image', compressed);
            } catch (err) {
              if (onErrorToast) onErrorToast((err && err.message) || 'Could not load photo.');
            }
          }}
        />
      </label>

      <div className="flex-1 relative flex items-center gap-1 bg-white dark:bg-plum-900 border border-pastelPink-200 dark:border-plum-700 rounded-2xl pl-3.5 pr-1.5 py-1 min-h-[46px]">
        <textarea
          ref={textareaRef}
          rows="1"
          placeholder={`Text ${companionName}...`}
          aria-label={`Message ${companionName}`}
          value={inputValue}
          onChange={(e) => onChangeInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              onSend();
            }
          }}
          className="flex-1 bg-transparent border-0 outline-none text-base sm:text-[15px] leading-snug resize-none max-h-32 py-1.5 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-plum-300"
        />
        <button
          type="button"
          onClick={onToggleEmojiPicker}
          aria-expanded={showEmojiPicker}
          className="touch-target flex items-center justify-center rounded-full text-pastelPink-600 dark:text-plum-200 hover:bg-pastelPink-50 dark:hover:bg-plum-800 btn-press"
          aria-label="Insert emoji"
        >
          <Icon name="smile" className="w-5 h-5" />
        </button>
        {showEmojiPicker && (
          <div
            role="menu"
            aria-label="Emoji picker"
            className="surface-modal absolute bottom-full right-0 mb-2 p-2.5 w-64 rounded-2xl grid grid-cols-6 gap-1 z-50 animate-modal-in"
          >
            {EMOJI_LIST.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => onInsertEmoji(em)}
                className="min-h-[40px] rounded-lg hover:bg-pastelPink-50 dark:hover:bg-plum-800 text-lg btn-press"
                aria-label={`Emoji ${em}`}
              >
                {em}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSend()}
        disabled={!inputValue.trim()}
        aria-label="Send message"
        className={`touch-target rounded-full flex items-center justify-center shadow-sm btn-press ${
          inputValue.trim()
            ? 'bg-pastelPink-500 hover:bg-pastelPink-600 dark:bg-plum-500 dark:hover:bg-plum-400 text-white'
            : 'bg-cream-200 dark:bg-plum-900 text-pastelPink-700/40 dark:text-plum-400/50 cursor-not-allowed'
        }`}
      >
        <Icon name="send" className="w-5 h-5" />
      </button>
    </div>
  </footer>
));

// ─── Live Three.js GLB/VRM 3D Stage Wrapper ───────────────────────────
const Mascot3DStage = memo(({ modelUrl, action, facing, width, height, laserColor, onError, onReady }) => {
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
      action,
      facing,
      size: width,
      height,
      laserColor,
      onLoad: () => {
        setLoaded(true);
        ctrl.setSize(width, height);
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

  useEffect(() => { ctrlRef.current?.setAction(action); }, [action]);
  useEffect(() => { ctrlRef.current?.setFacing(facing); }, [facing]);
  useEffect(() => { ctrlRef.current?.setSize(width, height); }, [width, height]);

  return (
    <div className="relative w-full h-full">
      <div ref={hostRef} className="w-full h-full" />
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full border-2 border-cyan-300 border-t-cyan-600 animate-spin" />
        </div>
      )}
    </div>
  );
});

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

  const stageRef = useRef(null);
  const bodyRef = useRef(null);
  const shadowRef = useRef(null);
  const laserWrapRef = useRef(null);
  const modelCtrlRef = useRef(null);
  const is3DModelRef = useRef(is3DModel);
  useEffect(() => { is3DModelRef.current = is3DModel; }, [is3DModel]);

  const posRef = useRef((() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 400;
    const h = typeof window !== 'undefined' ? window.innerHeight : 720;
    const maxX = Math.max(12, w - stageW - 12);
    const maxY = Math.max(72, h - stageH - 76);
    const hasSaved = savedPos && Number.isFinite(Number(savedPos.x)) && Number.isFinite(Number(savedPos.y));
    const startX = hasSaved ? Math.min(Math.max(12, Number(savedPos.x)), maxX) : Math.max(16, w - stageW - 24);
    const startY = hasSaved ? Math.min(Math.max(72, Number(savedPos.y)), maxY) : Math.max(80, h - stageH - 88);
    return {
      x: startX,
      y: startY,
      vx: safeInitialFacing === -1 ? -58 : 58,
      jumpY: 0,
      jumpVy: 0,
    };
  })());
  const facingRef = useRef(safeInitialFacing);
  const actionRef = useRef(safeInitialAction);
  const lastPosSaveRef = useRef(0);
  const manualLockUntilRef = useRef(0);
  const lastActivityRef = useRef(Date.now());
  const dragRef = useRef({ active: false, pointerId: null, startX: 0, startY: 0, origX: 0, origY: 0, moved: false });
  const quoteTimerRef = useRef(null);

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

  // Subtle pointer gaze tracking for live 3D eye/head bones
  useEffect(() => {
    if (!enabled || !is3DModel) return undefined;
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
  }, [enabled, is3DModel, stageW, stageH]);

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

  // Clamp position inside viewport on resize or size change
  useEffect(() => {
    const clampToViewport = () => {
      const maxX = Math.max(12, window.innerWidth - stageW - 12);
      const maxY = Math.max(72, window.innerHeight - stageH - 76);
      posRef.current.x = Math.min(Math.max(12, posRef.current.x), maxX);
      posRef.current.y = Math.min(Math.max(72, posRef.current.y), maxY);
      syncDomTransforms();
    };
    clampToViewport();
    window.addEventListener('resize', clampToViewport);
    return () => window.removeEventListener('resize', clampToViewport);
  }, [stageW, stageH, syncDomTransforms]);

  const showBubble = useCallback((text, durationMs = 2600) => {
    if (!text) return;
    setQuote(text);
    if (quoteTimerRef.current) clearTimeout(quoteTimerRef.current);
    quoteTimerRef.current = setTimeout(() => setQuote(''), durationMs);
  }, []);

  const triggerSparkles = useCallback((count = 8) => {
    const burst = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      angle: Math.round((i / count) * 360),
      delay: i * 28,
    }));
    setSparkles(burst);
    setTimeout(() => setSparkles([]), 900);
  }, []);

  const wakeAndReact = useCallback((action = 'smile', customQuote = '') => {
    lastActivityRef.current = Date.now();
    manualLockUntilRef.current = Date.now() + 4500;
    setCurrentAction(action);
    triggerSparkles(8);
    const pool = character.quotes || ['Hehe~'];
    const msg = customQuote || (action === 'cute_work' ? character.choreLabel : pool[Math.floor(Math.random() * pool.length)]);
    showBubble(msg);
  }, [character, triggerSparkles, showBubble]);

  // React to incoming chat events (AI reply, gift sent, etc.)
  useEffect(() => {
    if (!enabled || !mascotEvent) return;
    wakeAndReact(mascotEvent.type || 'smile', mascotEvent.text || '');
  }, [enabled, mascotEvent, wakeAndReact]);

  // Track real user activity to trigger sleep only when bored
  useEffect(() => {
    if (!enabled) return;
    const markActive = () => {
      lastActivityRef.current = Date.now();
      if (actionRef.current === 'sleep') {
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
  }, [enabled]);

  // Autonomous behavior & boredom-sleep scheduler
  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(() => {
      if (dragRef.current.active) return;
      const now = Date.now();
      const idleFor = now - lastActivityRef.current;

      if (idleFor >= boredomMs) {
        if (actionRef.current !== 'sleep') {
          setCurrentAction('sleep');
          showBubble('*yawn* So sleepy... Zzz', 2400);
        }
        return;
      }

      if (now < manualLockUntilRef.current) return;

      const autonomousPool = ['walk', 'walk', 'smile', 'read_book', 'cute_work', 'laser_toy', 'flying_kiss', 'jump'];
      const next = autonomousPool[Math.floor(Math.random() * autonomousPool.length)];
      setCurrentAction(next);
      if (next === 'laser_toy') showBubble('Pew pew~!');
      else if (next === 'cute_work' && character.choreLabel) showBubble(character.choreLabel);
    }, 5200);
    return () => clearInterval(interval);
  }, [enabled, boredomMs, character, showBubble]);

  // 60fps ref-driven requestAnimationFrame physics loop (zero per-frame React re-renders)
  useEffect(() => {
    if (!enabled) return;
    let rafId = 0;
    let lastTs = performance.now();

    const step = (ts) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      if (!dragRef.current.active) {
        const act = actionRef.current;
        let dirty = false;

        // Horizontal walking across viewport
        if (act === 'walk') {
          const minX = 12;
          const maxX = Math.max(minX + 10, window.innerWidth - stageW - 12);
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

        // Parabolic jump arc
        if (act === 'jump' || posRef.current.jumpY < 0) {
          if (act === 'jump' && posRef.current.jumpY === 0 && posRef.current.jumpVy === 0) {
            posRef.current.jumpVy = -270;
          }
          posRef.current.jumpVy += 740 * dt;
          posRef.current.jumpY += posRef.current.jumpVy * dt;
          if (posRef.current.jumpY >= 0) {
            posRef.current.jumpY = 0;
            posRef.current.jumpVy = act === 'jump' ? -270 : 0;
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
  }, [enabled, stageW, syncDomTransforms, persistPos]);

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
    const maxX = Math.max(12, window.innerWidth - stageW - 12);
    const maxY = Math.max(64, window.innerHeight - stageH - 68);
    posRef.current.x = Math.min(Math.max(12, dragRef.current.origX + dx), maxX);
    posRef.current.y = Math.min(Math.max(64, dragRef.current.origY + dy), maxY);
    posRef.current.jumpY = 0;
    posRef.current.jumpVy = 0;
    syncDomTransforms();
  }, [stageW, stageH, syncDomTransforms]);

  const handlePointerUp = useCallback((e) => {
    if (!dragRef.current.active) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) {}
    if (wasMoved) {
      persistPos(true);
    } else {
      // Tap interaction: wake up or give happy reaction
      const nextAct = actionRef.current === 'sleep' ? 'smile' : (actionRef.current === 'smile' ? 'flying_kiss' : 'smile');
      wakeAndReact(nextAct);
      onAutoSaveAction?.(nextAct);
      if (onClick) onClick(e);
    }
  }, [wakeAndReact, onAutoSaveAction, persistPos, onClick]);

  if (!enabled) return null;

  const activeMeta = MASCOT_ACTIONS.find((a) => a.id === currentAction) || MASCOT_ACTIONS[1];
  const useSpriteSheet = !customImageUrl && !!character.spriteSheet && !spriteBroken;
  const fallbackSrc = customImageUrl || character.fallbackPortrait || '';
  const initialLaserLen = facing === 1
    ? Math.max(120, Math.min(360, (typeof window !== 'undefined' ? window.innerWidth : 480) - posRef.current.x - stageW))
    : Math.max(120, Math.min(360, posRef.current.x));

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
          className="chibi-quote-bubble pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-bold shadow-md border border-pastelPink-200 dark:border-plum-700 bg-white/95 dark:bg-plum-900/95 text-slate-900 dark:text-white"
          style={{ zIndex: 20 }}
        >
          {quote}
        </div>
      )}

      {/* Quick Action Launcher Toggle */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); setShowDock((v) => !v); }}
        aria-label="Toggle mascot actions"
        title="Chibi actions & characters"
        className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shadow border border-pastelPink-200 dark:border-plum-600 bg-white/95 dark:bg-plum-900/95 text-pastelPink-600 dark:text-plum-200 transition-opacity btn-press ${
          hovered || showDock ? 'opacity-100' : 'opacity-65'
        }`}
        style={{ zIndex: 25 }}
      >
        ✦
      </button>

      {/* Compact Quick Action Dock */}
      {showDock && (
        <div
          className="absolute bottom-full mb-2 right-0 w-56 p-2 rounded-2xl surface-modal shadow-xl border border-pastelPink-200/80 dark:border-plum-700"
          style={{ zIndex: 30 }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-1 pb-1.5 mb-1.5 border-b border-pastelPink-100 dark:border-plum-800">
            <span className="text-[11px] font-bold text-slate-800 dark:text-plum-100 truncate">{character.name}</span>
            <button
              type="button"
              onClick={() => { setShowDock(false); onOpenGallery?.(); }}
              className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pastelPink-500 text-white hover:bg-pastelPink-600"
            >
              Switch
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {MASCOT_ACTIONS.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => {
                  if (act.id === 'sleep') {
                    lastActivityRef.current = Date.now() - boredomMs - 1000;
                    setCurrentAction('sleep');
                    showBubble('Zzz...');
                  } else {
                    wakeAndReact(act.id);
                  }
                  onAutoSaveAction?.(act.id);
                }}
                className={`px-1 py-1.5 rounded-lg text-[10px] font-semibold text-center transition-colors ${
                  currentAction === act.id
                    ? 'bg-pastelPink-500 dark:bg-plum-500 text-white'
                    : 'bg-pastelPink-50/70 dark:bg-plum-900/70 text-slate-700 dark:text-plum-200 hover:bg-pastelPink-100 dark:hover:bg-plum-800'
                }`}
              >
                {act.label.split(' ')[0]}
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
      {currentAction === 'laser_toy' && !isDragging && (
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
              background: `linear-gradient(90deg, #FFFFFF, ${character.laserColor || '#A855F7'})`,
              boxShadow: `0 0 10px 3px ${character.laserColor || '#A855F7'}, 0 0 22px 6px ${character.laserColor || '#A855F7'}66`,
            }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full animate-ping"
            style={{
              left: facing === 1 ? 'calc(100% - 6px)' : '-4px',
              background: character.laserColor || '#A855F7',
            }}
          />
        </div>
      )}

      {/* Live FX: Sleeping Zzz */}
      {currentAction === 'sleep' && !isDragging && (
        <div className="pointer-events-none absolute -top-2 right-1" style={{ zIndex: 16 }}>
          {['Z', 'z', 'z'].map((ch, idx) => (
            <span
              key={idx}
              className="absolute font-black text-indigo-500 dark:text-plum-200"
              style={{
                fontSize: `${15 - idx * 2}px`,
                right: `${idx * 6}px`,
                animation: 'chibi-zzz-float 2.4s ease-in-out infinite',
                animationDelay: `${idx * 0.65}s`,
              }}
            >
              {ch}
            </span>
          ))}
        </div>
      )}

      {/* Live FX: Flying Kiss Hearts */}
      {currentAction === 'flying_kiss' && !isDragging && (
        <div className="pointer-events-none absolute top-4 left-1/2" style={{ zIndex: 16 }}>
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
      {(currentAction === 'read_book' || currentAction === 'cute_work') && !isDragging && (
        <div className="pointer-events-none absolute -top-1 left-2 right-2 h-8" style={{ zIndex: 16 }}>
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

      {/* Character Visual Stage (Live 3D GLB / 1:1 Nendoroid Sprite / Custom / Pending Card) */}
      <div
        ref={bodyRef}
        className={`w-full h-full ${isDragging ? 'chibi-anim-dragged' : is3DModel ? '' : `chibi-anim-${currentAction}`}`}
        style={{
          transform: is3DModel
            ? `translate3d(0, ${Math.round(posRef.current.jumpY)}px, 0)`
            : `perspective(700px) translate3d(0, ${Math.round(posRef.current.jumpY)}px, 0) scaleX(${facing}) rotateY(${facing === 1 ? -4 : 4}deg)`,
          transformOrigin: 'center bottom',
          transition: hovered && !isDragging ? 'filter 180ms ease' : undefined,
          filter: hovered ? 'brightness(1.06)' : currentAction === 'sleep' ? 'brightness(0.86) saturate(0.92)' : undefined,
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
            onReady={(ctrl) => { modelCtrlRef.current = ctrl; }}
            onError={() => setModelBroken(true)}
          />
        ) : useSpriteSheet ? (
          <div
            key={`${character.id}-${currentAction}`}
            role="img"
            aria-label={`${character.name} (${activeMeta.label})`}
            className="chibi-pose-pop relative"
            style={{
              width: `${stageW}px`,
              height: `${stageH}px`,
              filter: 'drop-shadow(0 10px 16px rgba(15,23,42,0.32))',
            }}
          >
            {/* 2.5D Puppet Bone Rig: feathered Head, Torso, and Feet slices */}
            <div
              className={`puppet-slice puppet-feet ${currentAction === 'walk' ? 'puppet-feet-walk' : ''}`}
              style={{
                backgroundImage: `url(${character.spriteSheet})`,
                backgroundSize: '400% 200%',
                backgroundPosition: `${(activeMeta.col / 3) * 100}% ${activeMeta.row * 100}%`,
              }}
            />
            <div
              className="puppet-slice puppet-torso"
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
              border: `1.5px solid ${character.laserColor || '#FB7185'}66`,
              boxShadow: `0 12px 24px rgba(15,23,42,0.36), 0 0 16px ${character.laserColor || '#FB7185'}33`,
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
                background: 'linear-gradient(180deg, transparent, rgba(9,5,18,0.82))',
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
              border: `1.5px solid ${character.laserColor || '#A855F7'}66`,
              transform: facing === -1 ? 'scaleX(-1)' : undefined,
            }}
          >
            <span className="text-[8px] uppercase tracking-wider font-bold text-white/80 px-1.5 py-0.5 rounded-full bg-black/30">
              Wave 2
            </span>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-white shadow-inner"
              style={{
                background: `linear-gradient(145deg, ${character.eyeMain}, ${character.outfitMain})`,
                boxShadow: `0 0 14px ${character.laserColor || '#A855F7'}66`,
              }}
            >
              {character.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
            </div>
            <div className="w-full">
              <div className="text-[10px] font-bold text-white truncate">{character.name}</div>
              <div className="text-[8px] text-white/75 truncate">{activeMeta.label}</div>
            </div>
          </div>
        )}
      </div>

      {/* Sparkle Burst on Tap */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5"
          style={{
            '--angle': `${s.angle}deg`,
            background: character.laserColor || '#FB7185',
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

// ─── Non-Intrusive Achievement Toast ────────────────────────────────
const ToastBanner = ({ toast, onDismiss }) => {
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 left-1/2 -translate-x-1/2 z-40 surface-modal rounded-full px-4 py-2 flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white animate-fade-in max-w-[90vw]"
    >
      <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
        <Icon name="check" className="w-3.5 h-3.5" />
      </span>
      <span className="truncate">{toast}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
        aria-label="Dismiss notification"
      >
        <Icon name="x" className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
