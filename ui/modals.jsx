/* ═════════════════════════════════════════════════════════════════════
   Sofia Accessible Modals (Focus-Trapped, Escape-Safe, High-Contrast)
   ═════════════════════════════════════════════════════════════════════ */

// ─── FER-2013 Facial Emotion Scanner Modal ──────────────────────────
const FerScannerModal = ({
  isOpen,
  onClose,
  companionName,
  cameraActive,
  cameraFacing,
  liveScanActive,
  onToggleLiveScan,
  onToggleFacing,
  ferBusy,
  ferPreviewUrl,
  ferError,
  ferResult,
  videoRef,
  onStartCamera,
  onStopCamera,
  onAnalyze,
  onClearScan,
  onSyncChat,
}) => {
  const handleFilePick = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    onStopCamera();
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') onAnalyze(ev.target.result, false);
    };
    reader.readAsDataURL(file);
  };

  const box = ferResult && ferResult.box ? ferResult.box : null;
  let mirroredBox = null;
  if (box) {
    const srcW = box.srcW || 1;
    const srcH = box.srcH || 1;
    const scale = Math.max(1 / srcW, 1 / srcH);
    const renW = srcW * scale;
    const renH = srcH * scale;
    const offX = (renW - 1) / 2;
    const offY = (renH - 1) / 2;
    const rawX = cameraFacing === 'user' ? Math.max(0, 1 - (box.x + box.w)) : box.x;
    const leftPct = Math.max(0, Math.min(95, (rawX * renW - offX) * 100));
    const topPct = Math.max(0, Math.min(95, (box.y * renH - offY) * 100));
    const widthPct = Math.max(5, Math.min(100 - leftPct, box.w * renW * 100));
    const heightPct = Math.max(5, Math.min(100 - topPct, box.h * renH * 100));
    mirroredBox = { left: `${leftPct}%`, top: `${topPct}%`, width: `${widthPct}%`, height: `${heightPct}%` };
  }

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} titleId="fer-modal-title" maxWidth="max-w-md">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0">
        <div>
          <h2 id="fer-modal-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
            FER-2013 Mood Scan
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            On-device face ROI + contrast-enhanced emotion scan
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
          aria-label="Close mood scanner"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3.5 overflow-y-auto pr-1">
        {!cameraActive ? (
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onStartCamera()}
              className="min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-1.5 px-2 btn-press"
            >
              <Icon name="camera" className="w-4 h-4 shrink-0" />
              <span>Live Cam</span>
            </button>
            <label className="min-h-[44px] rounded-xl border border-[#008069]/40 dark:border-[#00A884]/50 text-[#008069] dark:text-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/30 text-xs font-bold flex items-center justify-center cursor-pointer hover:bg-[#D9FDD3]/70 dark:hover:bg-[#005C4B]/50 px-2 btn-press">
              <span>Snap Photo</span>
              <input type="file" accept="image/*" capture="user" className="hidden" onChange={handleFilePick} />
            </label>
            <label className="min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] text-xs font-bold flex items-center justify-center cursor-pointer hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] px-2 btn-press">
              <span>Gallery</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleFilePick} />
            </label>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => onAnalyze(null, true, { silent: false })}
              disabled={ferBusy}
              className="col-span-2 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press"
            >
              {ferBusy ? 'Scanning...' : 'Capture & Detect'}
            </button>
            <button
              type="button"
              onClick={onToggleLiveScan}
              className={`min-h-[44px] rounded-xl text-xs font-bold border btn-press ${liveScanActive ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] border-[#008069] dark:border-[#00A884]' : 'border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]'}`}
            >
              {liveScanActive ? 'Auto: ON' : 'Auto: OFF'}
            </button>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={onToggleFacing}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] text-xs font-bold btn-press"
                title="Switch front/back camera"
              >
                Flip
              </button>
              <button
                type="button"
                onClick={onStopCamera}
                className="flex-1 min-h-[44px] rounded-xl border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold btn-press"
              >
                Stop
              </button>
            </div>
          </div>
        )}

        {cameraActive && (
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-square max-h-60 mx-auto border border-pastelPink-200 dark:border-plum-700">
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="w-full h-full object-cover"
              style={{ transform: cameraFacing === 'user' ? 'scaleX(-1)' : 'none' }}
            />
            {mirroredBox && (
              <div
                className="pointer-events-none absolute border-2 border-emerald-400 rounded-xl shadow-[0_0_12px_rgba(52,211,153,0.55)] transition-all duration-150"
                style={mirroredBox}
              />
            )}
            {ferResult && (
              <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-sm text-white text-[11px] font-bold">
                <span className="capitalize">{ferResult.emoji} {ferResult.emotion}</span>
                <span>{Math.round((ferResult.confidence || 0) * 100)}%</span>
              </div>
            )}
          </div>
        )}

        {!cameraActive && ferPreviewUrl && (
          <div className="flex items-center justify-center gap-3">
            <div className="rounded-2xl overflow-hidden aspect-square w-36 border border-pastelPink-200 dark:border-plum-700">
              <img src={ferPreviewUrl} alt="Scanned selfie" className="w-full h-full object-cover" />
            </div>
            {ferResult && ferResult.faceCropDataUrl && (
              <div className="flex flex-col items-center gap-1">
                <div className="rounded-xl overflow-hidden w-16 h-16 border-2 border-emerald-400 bg-black">
                  <img src={ferResult.faceCropDataUrl} alt="Detected face ROI" className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  Face ROI
                </span>
              </div>
            )}
          </div>
        )}

        {ferError && (
          <p role="alert" className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 p-3 rounded-xl border border-red-200 dark:border-red-800">
            {ferError}
          </p>
        )}

        {ferResult && (
          <div className="space-y-2.5 bg-[#F0F2F5] dark:bg-[#202C33] p-3.5 rounded-2xl border border-slate-200 dark:border-[#2A3942]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{ferResult.emoji || '😊'}</span>
                <div>
                  <span className="text-sm font-bold text-[#111B21] dark:text-[#E9EDEF] capitalize">
                    {ferResult.emotion}
                  </span>
                  {ferResult.secondary && ferResult.secondary.confidence > 0.14 && (
                    <span className="ml-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-white dark:bg-[#111B21] text-[#3B4A54] dark:text-[#D1D7DB] capitalize">
                      +{ferResult.secondary.emotion}
                    </span>
                  )}
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-[#008069] dark:text-[#00A884]">
                {Math.round(ferResult.confidence * 100)}% conf
              </span>
            </div>
            <div className="space-y-1.5">
              {Object.entries(ferResult.probabilities || {})
                .sort((a, b) => b[1] - a[1])
                .map(([lbl, prob]) => (
                  <div key={lbl} className="flex items-center gap-2 text-xs">
                    <span className="w-20 capitalize text-[#111B21] dark:text-[#E9EDEF]">{lbl}</span>
                    <div className="flex-1 h-2 bg-white dark:bg-[#111B21] rounded-full overflow-hidden">
                      <div className="h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-150" style={{ width: `${Math.round(prob * 100)}%` }} />
                    </div>
                    <span className="w-10 text-right font-mono text-[11px]">{Math.round(prob * 100)}%</span>
                  </div>
                ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onSyncChat}
                className="flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press"
              >
                Share Mood with {companionName}
              </button>
              <button
                type="button"
                onClick={onClearScan}
                className="px-3.5 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] hover:bg-white/70 dark:hover:bg-[#2A3942] btn-press"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </ModalDialog>
  );
};

// ─── Virtual Gift Tray Modal ────────────────────────────────────────
const GiftTrayModal = ({ isOpen, onClose, companionName, giftNote, onChangeGiftNote, onSendGift }) => (
  <ModalDialog isOpen={isOpen} onClose={onClose} titleId="gift-modal-title" maxWidth="max-w-md">
    <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0">
      <h2 id="gift-modal-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
        Send a Gift to {companionName}
      </h2>
      <button
        type="button"
        onClick={onClose}
        className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
        aria-label="Close gifts"
      >
        <Icon name="x" className="w-5 h-5" />
      </button>
    </div>

    <div className="space-y-4 overflow-y-auto pr-1">
      <input
        type="text"
        value={giftNote}
        onChange={(e) => onChangeGiftNote(e.target.value)}
        placeholder="Add an optional sweet note..."
        aria-label="Gift note"
        className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {GIFTS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => onSendGift(g)}
            className="p-3 rounded-2xl border border-slate-200 dark:border-[#2A3942] bg-[#F0F2F5] dark:bg-[#202C33] hover:border-[#008069] dark:hover:border-[#00A884] flex flex-col items-center gap-1 min-h-[76px] btn-press"
          >
            <span className="text-2xl" aria-hidden="true">{g.emoji}</span>
            <span className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]">{g.label}</span>
            <span className="text-[11px] font-semibold text-[#008069] dark:text-[#00A884]">+{g.points} pts</span>
          </button>
        ))}
      </div>
    </div>
  </ModalDialog>
);

// ─── Shared Model Quality/Speed Badges & Device Spec Summary ─────────
const ModelRatingBadges = ({ quality, speed, recommended = false, vision = false, fitsDevice = true }) => {
  const qKey = String(quality || '').toLowerCase();
  const sKey = String(speed || '').toLowerCase();
  const qualityCls = qKey === 'high'
    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200'
    : qKey === 'medium'
      ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200'
      : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200';
  const speedCls = sKey === 'fast'
    ? 'bg-teal-100 text-teal-900 dark:bg-teal-950/80 dark:text-teal-200'
    : sKey === 'normal'
      ? 'bg-sky-100 text-sky-900 dark:bg-sky-950/80 dark:text-sky-200'
      : 'bg-rose-100 text-rose-900 dark:bg-rose-950/80 dark:text-rose-200';

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {recommended && (
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] font-bold">
          Recommended
        </span>
      )}
      {qKey && (
        <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${qualityCls}`}>
          Quality: {formatTierLabel(qKey)}
        </span>
      )}
      {sKey && (
        <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${speedCls}`}>
          Speed: {formatTierLabel(sKey)}
        </span>
      )}
      {vision && (
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900 dark:bg-cyan-950/80 dark:text-cyan-200 font-semibold">
          Vision
        </span>
      )}
      {!fitsDevice && (
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200 font-semibold">
          Heavy for device
        </span>
      )}
    </div>
  );
};

function formatDeviceSummary(dev) {
  if (!dev) return '4 GB RAM · 4 cores · Balanced';
  const parts = [`${dev.ramGB} GB RAM`];
  if (typeof dev.availRamGB === 'number') parts.push(`${dev.availRamGB} GB free`);
  parts.push(`${dev.cores} cores`);
  if (dev.networkType && dev.networkType !== 'unknown') {
    parts.push(dev.networkType === 'wifi' ? 'Wi-Fi' : dev.networkType === 'cellular' ? 'Mobile Data' : 'Offline');
  }
  if (dev.tier) parts.push(formatTierLabel(dev.tier));
  return parts.join(' · ');
}

// ─── Settings & Free Providers Modal ────────────────────────────────
const SettingsModal = ({
  isOpen,
  onClose,
  tempTheme,
  setTempTheme,
  tempMode,
  setTempMode,
  tempBackendUrl,
  setTempBackendUrl,
  tempAuthToken,
  setTempAuthToken,
  tempApiProvider,
  setTempApiProvider,
  tempPollinationsModel,
  setTempPollinationsModel,
  tempGroqKey,
  setTempGroqKey,
  tempGroqModel,
  setTempGroqModel,
  tempOpenrouterKey,
  setTempOpenrouterKey,
  tempOpenrouterModel,
  setTempOpenrouterModel,
  tempOpencodeZenKey,
  setTempOpencodeZenKey,
  tempOpencodeZenModel,
  setTempOpencodeZenModel,
  tempNvidiaKey,
  setTempNvidiaKey,
  tempNvidiaModel,
  setTempNvidiaModel,
  tempThinkingMode,
  setTempThinkingMode,
  backendProvidersInfo,
  apiTestStatus,
  onTestConnection,
  onOpenTinyAi,
  tinyAiStatus,
  onOpenTinyTts,
  tinyTtsStatus,
  notifProps,
  onTestIncomingCall = null,
  onSave,
}) => {
  const deviceProfile = getSafeDeviceProfile();
  const formatModelOpt = (m, recId) => {
    const parts = [];
    if (m.quality) parts.push(formatTierLabel(m.quality));
    if (m.speed) parts.push(formatTierLabel(m.speed));
    if (m.id === recId) parts.push('Recommended');
    return parts.length > 0 ? `${m.label} — ${parts.join(' · ')}` : m.label;
  };
  const renderModelRecommendation = (providerId, selectedModelId, onSelectModel) => {
    const def = FREE_PROVIDERS[providerId];
    if (!def) return null;
    const rec = recommendCloudModel(providerId, deviceProfile, {
      needsVision: providerId === 'nvidia',
      preferReasoning: tempThinkingMode,
    });
    const selected = def.models.find((m) => m.id === selectedModelId) || def.models[0];
    const recId = rec.model ? rec.model.id : '';
    const isRecSelected = Boolean(selected && recId && selected.id === recId);
    return (
      <div className="space-y-2 pt-1">
        {selected && (
          <ModelRatingBadges
            quality={selected.quality}
            speed={selected.speed}
            recommended={isRecSelected}
            vision={Boolean(selected.vision)}
          />
        )}
        {rec.model && !isRecSelected && (
          <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/80 dark:bg-[#111B21]/60 border border-slate-200 dark:border-[#2A3942]">
            <p className="text-[11px] text-[#3B4A54] dark:text-[#D1D7DB] min-w-0">
              Suggested for this device: <span className="font-bold text-[#111B21] dark:text-[#E9EDEF]">{rec.model.label}</span> ({rec.reason})
            </p>
            <button
              type="button"
              onClick={() => onSelectModel(rec.model.id)}
              className="shrink-0 min-h-[44px] px-3 rounded-lg bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] text-[11px] font-bold btn-press"
            >
              Use Recommended
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
  <ModalDialog isOpen={isOpen} onClose={onClose} titleId="settings-modal-title" maxWidth="max-w-lg">
    <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0">
      <div>
        <h2 id="settings-modal-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
          Settings & Free AI
        </h2>
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          Local Server, Direct Cloud (APK), or Offline Brain · v3.1.2
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
        aria-label="Close settings"
      >
        <Icon name="x" className="w-5 h-5" />
      </button>
    </div>

    <div className="space-y-4 overflow-y-auto pr-1 flex-1">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#3B4A54] dark:text-[#D1D7DB] block mb-1.5">Theme</span>
        <div className="grid grid-cols-2 gap-1.5 bg-[#F0F2F5] dark:bg-[#202C33] p-1 rounded-xl">
          {['light', 'dark'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTempTheme(t)}
              className={`min-h-[42px] rounded-lg text-xs font-bold capitalize btn-press ${
                tempTheme === t ? 'bg-white dark:bg-[#00A884] text-[#008069] dark:text-[#0B141A] shadow-sm' : 'text-[#3B4A54] dark:text-[#D1D7DB]'
              }`}
            >
              {t} Mode
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#3B4A54] dark:text-[#D1D7DB] block mb-1.5">Execution Mode</span>
        <div className="grid grid-cols-2 gap-1.5 bg-[#F0F2F5] dark:bg-[#202C33] p-1 rounded-xl">
          {[
            { id: 'direct', label: 'Direct Cloud' },
            { id: 'tiny_local', label: 'Tiny AI (10M–500M)' },
            { id: 'backend', label: 'Local Server' },
            { id: 'local', label: 'Offline Rules' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setTempMode(m.id)}
              className={`min-h-[42px] px-2 rounded-lg text-xs font-bold btn-press ${
                tempMode === m.id ? 'bg-white dark:bg-[#00A884] text-[#008069] dark:text-[#0B141A] shadow-sm' : 'text-[#3B4A54] dark:text-[#D1D7DB]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {tempMode === 'tiny_local' && (
        <div className="p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]">On-Device Tiny GGUF Engine</p>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {tinyAiStatus?.loaded ? `Active: ${tinyAiStatus.name}` : tinyAiStatus?.savedUrl ? 'Cached model available — tap to load' : 'Download a 10M–500M model inside APK'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenTinyAi}
            className="w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-2 btn-press"
          >
            <Icon name="download" className="w-4 h-4" />
            <span>Open Tiny AI Model Downloader</span>
          </button>
        </div>
      )}

      {tempMode === 'backend' && (
        <div className="space-y-2">
          <div>
            <label htmlFor="cfg-backend-url" className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block mb-1">
              FastAPI Server URL
            </label>
            <input
              id="cfg-backend-url"
              type="url"
              value={tempBackendUrl}
              onChange={(e) => setTempBackendUrl(e.target.value)}
              className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
            />
          </div>
          <div>
            <label htmlFor="cfg-auth-token" className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] block mb-1">
              Server Auth Token (Optional for LAN)
            </label>
            <input
              id="cfg-auth-token"
              type="password"
              value={tempAuthToken || ''}
              onChange={(e) => setTempAuthToken && setTempAuthToken(e.target.value)}
              placeholder="APP_AUTH_TOKEN if set on server"
              className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
            />
          </div>
        </div>
      )}

      {(tempMode === 'direct' || tempMode === 'backend') && (
        <div className="space-y-3 p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942]">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884] block">
              Free API Provider
            </span>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white dark:bg-[#111B21] text-[#3B4A54] dark:text-[#D1D7DB] border border-slate-200 dark:border-[#2A3942]">
              {formatDeviceSummary(deviceProfile)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {Object.values(FREE_PROVIDERS).map((p) => {
              const pHealth = backendProvidersInfo && backendProvidersInfo.health && backendProvidersInfo.health[p.id];
              const cooling = Boolean(tempMode === 'backend' && pHealth && pHealth.cooldown_sec > 0);
              return (
              <button
                key={p.id}
                type="button"
                onClick={() => setTempApiProvider(p.id)}
                className={`min-h-[46px] px-3 py-2 rounded-xl border text-left btn-press ${
                  tempApiProvider === p.id
                    ? 'border-[#008069] dark:border-[#00A884] bg-white dark:bg-[#005C4B] text-[#008069] dark:text-[#E9EDEF] shadow-sm'
                    : 'border-slate-200 dark:border-[#2A3942] text-[#111B21] dark:text-[#D1D7DB] hover:bg-white/60 dark:hover:bg-[#2A3942]/60'
                }`}
              >
                <div className="text-xs font-bold flex items-center justify-between gap-1">
                  <span>{p.name}</span>
                  {cooling && <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300">Cooldown</span>}
                </div>
                <div className="text-[11px] opacity-85">{p.badge}</div>
              </button>
              );
            })}
          </div>

          {tempApiProvider === 'pollinations' && (
            <div className="space-y-2">
              <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                Keyless free AI — works inside the Android APK without configuring an API key.
              </p>
              <label htmlFor="cfg-poll-model" className="text-xs font-semibold block">Pollinations Model</label>
              <select
                id="cfg-poll-model"
                value={tempPollinationsModel}
                onChange={(e) => setTempPollinationsModel(e.target.value)}
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              >
                {FREE_PROVIDERS.pollinations.models.map((m) => {
                  const recId = recommendCloudModel('pollinations', deviceProfile, { preferReasoning: tempThinkingMode }).model?.id || '';
                  return <option key={m.id} value={m.id}>{formatModelOpt(m, recId)}</option>;
                })}
              </select>
              {renderModelRecommendation('pollinations', tempPollinationsModel, setTempPollinationsModel)}
            </div>
          )}

          {tempApiProvider === 'groq' && (
            <div className="space-y-2">
              <label htmlFor="cfg-groq-key" className="text-xs font-semibold block">
                Groq API Key {backendProvidersInfo?.configured?.groq && tempMode === 'backend' ? '(Configured on server)' : ''}
              </label>
              <input
                id="cfg-groq-key"
                type="password"
                value={tempGroqKey}
                onChange={(e) => setTempGroqKey(e.target.value)}
                placeholder="gsk_..."
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              />
              <label htmlFor="cfg-groq-model" className="text-xs font-semibold block">Groq Model</label>
              <select
                id="cfg-groq-model"
                value={tempGroqModel}
                onChange={(e) => setTempGroqModel(e.target.value)}
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              >
                {FREE_PROVIDERS.groq.models.map((m) => {
                  const recId = recommendCloudModel('groq', deviceProfile, { preferReasoning: tempThinkingMode }).model?.id || '';
                  return <option key={m.id} value={m.id}>{formatModelOpt(m, recId)}</option>;
                })}
              </select>
              {renderModelRecommendation('groq', tempGroqModel, setTempGroqModel)}
            </div>
          )}

          {tempApiProvider === 'openrouter' && (
            <div className="space-y-2">
              <label htmlFor="cfg-or-key" className="text-xs font-semibold block">OpenRouter API Key</label>
              <input
                id="cfg-or-key"
                type="password"
                value={tempOpenrouterKey}
                onChange={(e) => setTempOpenrouterKey(e.target.value)}
                placeholder="sk-or-..."
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              />
              <label htmlFor="cfg-or-model" className="text-xs font-semibold block">OpenRouter Free Model</label>
              <select
                id="cfg-or-model"
                value={tempOpenrouterModel}
                onChange={(e) => setTempOpenrouterModel(e.target.value)}
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              >
                {FREE_PROVIDERS.openrouter.models.map((m) => {
                  const recId = recommendCloudModel('openrouter', deviceProfile, { preferReasoning: tempThinkingMode }).model?.id || '';
                  return <option key={m.id} value={m.id}>{formatModelOpt(m, recId)}</option>;
                })}
              </select>
              {renderModelRecommendation('openrouter', tempOpenrouterModel, setTempOpenrouterModel)}
            </div>
          )}

          {tempApiProvider === 'opencode_zen' && (
            <div className="space-y-2">
              <label htmlFor="cfg-oc-key" className="text-xs font-semibold block">OpenCode Zen API Key</label>
              <input
                id="cfg-oc-key"
                type="password"
                value={tempOpencodeZenKey}
                onChange={(e) => setTempOpencodeZenKey(e.target.value)}
                placeholder="oc_..."
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              />
              <label htmlFor="cfg-oc-model" className="text-xs font-semibold block">OpenCode Zen Free Model</label>
              <select
                id="cfg-oc-model"
                value={tempOpencodeZenModel}
                onChange={(e) => setTempOpencodeZenModel(e.target.value)}
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              >
                {FREE_PROVIDERS.opencode_zen.models.map((m) => {
                  const recId = recommendCloudModel('opencode_zen', deviceProfile, { preferReasoning: tempThinkingMode }).model?.id || '';
                  return <option key={m.id} value={m.id}>{formatModelOpt(m, recId)}</option>;
                })}
              </select>
              {renderModelRecommendation('opencode_zen', tempOpencodeZenModel, setTempOpencodeZenModel)}
            </div>
          )}

          {tempApiProvider === 'nvidia' && (
            <div className="space-y-2">
              <label htmlFor="cfg-nvidia-key" className="text-xs font-semibold block">NVIDIA API Key</label>
              <input
                id="cfg-nvidia-key"
                type="password"
                value={tempNvidiaKey}
                onChange={(e) => setTempNvidiaKey(e.target.value)}
                placeholder="nvapi-..."
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              />
              <label htmlFor="cfg-nvidia-model" className="text-xs font-semibold block">NVIDIA Vision Model</label>
              <select
                id="cfg-nvidia-model"
                value={tempNvidiaModel}
                onChange={(e) => setTempNvidiaModel(e.target.value)}
                className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
              >
                {FREE_PROVIDERS.nvidia.models.map((m) => {
                  const recId = recommendCloudModel('nvidia', deviceProfile, { needsVision: true, preferReasoning: tempThinkingMode }).model?.id || '';
                  return <option key={m.id} value={m.id}>{formatModelOpt(m, recId)}</option>;
                })}
              </select>
              {renderModelRecommendation('nvidia', tempNvidiaModel, setTempNvidiaModel)}
              <p className="text-xs text-cyan-700 dark:text-cyan-300 font-medium">
                Auto-selected for video calls &amp; image sharing (Nemotron 3.5 Super VL)
              </p>
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Deep Reasoning Mode</span>
            <button
              type="button"
              role="switch"
              aria-checked={tempThinkingMode}
              onClick={() => setTempThinkingMode(!tempThinkingMode)}
              aria-label="Toggle thinking mode"
              className={`w-12 h-7 rounded-full p-1 transition-colors ${tempThinkingMode ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${tempThinkingMode ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={onTestConnection}
              className="w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-white dark:hover:bg-[#2A3942] btn-press"
            >
              Test Connection
            </button>
            {apiTestStatus && (
              <p role="status" className={`mt-1.5 text-xs font-medium ${apiTestStatus.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                {apiTestStatus.msg}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Offline Tiny Neural Voice (Hindi / Hinglish / English) */}
      <div className="p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]">Offline Voice Models (Tiny TTS)</p>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {tinyTtsStatus?.loaded ? `Active offline voice: ${tinyTtsStatus.name}` : 'Hindi, Hinglish & English neural voices with device recommender'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenTinyTts}
          className="w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-white dark:hover:bg-[#2A3942] flex items-center justify-center gap-2 btn-press"
        >
          <Icon name="volume2" className="w-4 h-4" />
          <span>Manage Offline Voice Models (6 Variants)</span>
        </button>
      </div>

      {/* WhatsApp-Style Notifications & Proactive Auto-Messages */}
      {notifProps && notifProps.prefs && (
        <div className="p-3.5 rounded-2xl bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF]">Notifications & Auto-Messages</p>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {notifProps.permState === 'granted'
                  ? 'Alerts enabled · replies work from shade'
                  : notifProps.permState === 'denied'
                    ? 'Blocked in system/browser settings'
                    : notifProps.permState === 'unsupported'
                      ? 'Notifications unsupported on this device'
                      : 'Allow alerts for replies & check-ins'}
              </p>
            </div>
            {notifProps.permState !== 'granted' && notifProps.permState !== 'unsupported' && (
              <button
                type="button"
                onClick={notifProps.requestPermission}
                className="min-h-[40px] px-3 rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold shrink-0 btn-press"
              >
                Enable
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">WhatsApp-Style Notifications</span>
            <button
              type="button"
              role="switch"
              aria-checked={!!notifProps.prefs.enabled}
              aria-label="Toggle WhatsApp-style notifications"
              onClick={() => notifProps.updatePrefs({ enabled: !notifProps.prefs.enabled })}
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${notifProps.prefs.enabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifProps.prefs.enabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Auto-Messages (Khud se msg)</span>
            <button
              type="button"
              role="switch"
              aria-checked={!!notifProps.prefs.autoMsgEnabled}
              aria-label="Toggle proactive auto-messages"
              onClick={() => notifProps.updatePrefs({ autoMsgEnabled: !notifProps.prefs.autoMsgEnabled })}
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${notifProps.prefs.autoMsgEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifProps.prefs.autoMsgEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div>
            <label htmlFor="cfg-notif-interval" className="text-xs font-semibold block mb-1 text-[#111B21] dark:text-[#E9EDEF]">Check-in Frequency</label>
            <select
              id="cfg-notif-interval"
              value={notifProps.prefs.intervalMin}
              onChange={(e) => notifProps.updatePrefs({ intervalMin: Number(e.target.value) || 0 })}
              className="w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF]"
            >
              {NOTIF_INTERVAL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Notification Sound</span>
            <button
              type="button"
              role="switch"
              aria-checked={!!notifProps.prefs.sound}
              aria-label="Toggle notification sound"
              onClick={() => notifProps.updatePrefs({ sound: !notifProps.prefs.sound })}
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${notifProps.prefs.sound ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifProps.prefs.sound ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Respect Sleep Hours (1 AM – 5 AM IST)</span>
            <button
              type="button"
              role="switch"
              aria-checked={!!notifProps.prefs.quietHours}
              aria-label="Respect Delhi sleep hours"
              onClick={() => notifProps.updatePrefs({ quietHours: !notifProps.prefs.quietHours })}
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${notifProps.prefs.quietHours ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifProps.prefs.quietHours ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="border-t border-slate-200 dark:border-[#2A3942] pt-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Auto Voice Calls (Opt-in)</span>
              <button
                type="button"
                role="switch"
                aria-checked={!!notifProps.prefs.autoCallEnabled}
                aria-label="Toggle auto voice calls"
                onClick={() => notifProps.updatePrefs({ autoCallEnabled: !notifProps.prefs.autoCallEnabled })}
                className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${notifProps.prefs.autoCallEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifProps.prefs.autoCallEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div>
              <label htmlFor="cfg-call-interval" className="text-xs font-semibold block mb-1 text-[#111B21] dark:text-[#E9EDEF]">Call After Idle</label>
              <select
                id="cfg-call-interval"
                value={notifProps.prefs.callIntervalMin}
                onChange={(e) => notifProps.updatePrefs({ callIntervalMin: Number(e.target.value) || 0 })}
                className="w-full min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF]"
              >
                {CALL_INTERVAL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Morning Check-In Call (IST)</span>
              <button
                type="button"
                role="switch"
                aria-checked={!!notifProps.prefs.morningCallEnabled}
                aria-label="Toggle morning check-in call"
                onClick={() => notifProps.updatePrefs({ morningCallEnabled: !notifProps.prefs.morningCallEnabled })}
                className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${notifProps.prefs.morningCallEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifProps.prefs.morningCallEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF]">Auto-Call When Asked in Chat</span>
              <button
                type="button"
                role="switch"
                aria-checked={!!notifProps.prefs.callFromChatEnabled}
                aria-label="Toggle auto-call from chat"
                onClick={() => notifProps.updatePrefs({ callFromChatEnabled: !notifProps.prefs.callFromChatEnabled })}
                className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${notifProps.prefs.callFromChatEnabled ? 'bg-[#008069] dark:bg-[#00A884]' : 'bg-slate-300 dark:bg-[#374248]'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifProps.prefs.callFromChatEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={notifProps.sendTestNotification}
              className="w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-white dark:hover:bg-[#2A3942] flex items-center justify-center gap-2 btn-press"
            >
              <Icon name="send" className="w-4 h-4" />
              <span>Send Test Notification</span>
            </button>
            {onTestIncomingCall && (
              <button
                type="button"
                onClick={() => { onClose(); onTestIncomingCall(); }}
                className="w-full min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-2 btn-press"
              >
                <Icon name="phone" className="w-4 h-4" />
                <span>Test Incoming Call</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>

    <div className="flex gap-2 pt-4 shrink-0">
      <button type="button" onClick={onClose} className="flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-xs font-bold btn-press">
        Cancel
      </button>
      <button type="button" onClick={onSave} className="flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold shadow-sm btn-press">
        Save Settings
      </button>
    </div>
  </ModalDialog>
  );
};

// ─── Edit Profile Modal ─────────────────────────────────────────────
const EditProfileModal = ({
  isOpen,
  onClose,
  tempCompanionAvatar,
  setTempCompanionAvatar,
  tempCompanionName,
  setTempCompanionName,
  tempCompanionBio,
  setTempCompanionBio,
  tempUserName,
  setTempUserName,
  tempUserBio,
  setTempUserBio,
  onSave,
}) => {
  const [avatarError, setAvatarError] = useState('');

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} titleId="profile-modal-title" maxWidth="max-w-md">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0">
        <h2 id="profile-modal-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
          Edit Profiles
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
          aria-label="Close edit profile"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3 overflow-y-auto pr-1 flex-1">
        <div className="flex flex-col items-center gap-1.5">
          <label className="relative cursor-pointer">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#008069] dark:border-[#00A884]">
              <img
                src={tempCompanionAvatar || 'sofia_icon.png'}
                alt="Companion avatar"
                onError={(e) => { e.currentTarget.src = 'sofia_icon.png'; }}
                className="w-full h-full object-cover"
              />
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                setAvatarError('');
                try {
                  const compressed = await compressImageFile(f, 256);
                  if (!compressed) throw new Error('Image too large — choose a smaller photo.');
                  setTempCompanionAvatar(compressed);
                } catch (err) {
                  setAvatarError(err?.message || 'Could not load image.');
                } finally {
                  e.target.value = '';
                }
              }}
            />
          </label>
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Tap avatar to change photo</span>
          {avatarError && (
            <p role="alert" className="text-xs text-red-700 dark:text-red-300">{avatarError}</p>
          )}
        </div>

        <div>
          <label htmlFor="prof-partner-name" className="text-xs font-bold block mb-1">Partner Name</label>
          <input
            id="prof-partner-name"
            type="text"
            value={tempCompanionName || ''}
            onChange={(e) => setTempCompanionName(e.target.value)}
            className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF]"
          />
        </div>
        <div>
          <label htmlFor="prof-partner-bio" className="text-xs font-bold block mb-1">Partner Bio</label>
          <textarea
            id="prof-partner-bio"
            rows="2"
            value={tempCompanionBio || ''}
            onChange={(e) => setTempCompanionBio(e.target.value)}
            className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] resize-none"
          />
        </div>
        <div>
          <label htmlFor="prof-user-name" className="text-xs font-bold block mb-1">Your Name</label>
          <input
            id="prof-user-name"
            type="text"
            value={tempUserName || ''}
            onChange={(e) => setTempUserName(e.target.value)}
            placeholder="What should they call you?"
            className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
          />
        </div>
        <div>
          <label htmlFor="prof-user-bio" className="text-xs font-bold block mb-1">About You</label>
          <textarea
            id="prof-user-bio"
            rows="2"
            value={tempUserBio || ''}
            onChange={(e) => setTempUserBio(e.target.value)}
            placeholder="Your hobbies, daily routine, likes..."
            className="w-full text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2] resize-none"
          />
        </div>
      </div>

      <div className="flex gap-2 pt-4 shrink-0">
        <button type="button" onClick={onClose} className="flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-xs font-bold btn-press">
          Cancel
        </button>
        <button type="button" onClick={onSave} className="flex-1 min-h-[44px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press">
          Save Profile
        </button>
      </div>
    </ModalDialog>
  );
};

// ─── Interactive Voice & Video Call Overlay Modal ───────────────────
const CallOverlayModal = ({
  activeCall,
  companionAvatar,
  companionName,
  mascotCharacterId = 'sofia',
  videoCallOutfitId = 'casual',
  customModelUrl = '',
  onChangeMascotCharacter = null,
  onChangeVideoCallOutfit = null,
  moodVal = 0,
  ferResult = null,
  callStatus,
  callDirection = 'outgoing',
  callReason = '',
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
  onChangeSpeechLang,
  onTapOrb,
  callVideoRef,
  onCaptureVideoFrame,
  onToggleMute,
  onToggleSpeaker,
  onToggleVideo,
  onSendCallText,
  onAnswerCall = null,
  onDeclineCall = null,
  onEndCall,
}) => {
  const [quickSay, setQuickSay] = useState('');
  const [showQuickText, setShowQuickText] = useState(false);
  const callPanelRef = useRef(null);
  const dismissCall = callStatus === 'Incoming' && onDeclineCall ? () => onDeclineCall({ sendMissed: false }) : onEndCall;
  useFocusTrap(!!activeCall, callPanelRef, dismissCall);
  if (!activeCall) return null;

  const isVideoMode = activeCall === 'Video';
  const isIncoming = callStatus === 'Incoming';
  const formatted = `${String(Math.floor(callTime / 60)).padStart(2, '0')}:${String(callTime % 60).padStart(2, '0')}`;
  const phaseLabel = isIncoming
    ? (callReason || (isVideoMode ? 'Incoming video call' : 'Incoming voice call'))
    : callStatus !== 'Connected'
      ? callStatus
      : callPhase === 'speaking'
      ? `${companionName} speaking · tap to interrupt`
      : callPhase === 'thinking'
        ? `${companionName} thinking...`
        : callPhase === 'muted'
          ? 'Microphone muted'
          : callPhase === 'permission_needed'
            ? 'Mic permission needed · tap orb'
            : callPhase === 'unavailable'
              ? 'Voice mic unavailable · type below'
              : callPhase === 'paused'
                ? 'Listening paused · tap orb to speak'
                : 'Listening... speak naturally';

  const orbRingClass = callStatus !== 'Connected'
    ? 'border-white/30'
    : callPhase === 'speaking'
      ? 'border-[#00A884] scale-105 shadow-[0_0_28px_rgba(0,168,132,0.5)]'
      : callPhase === 'listening'
        ? 'border-[#53BDEB] shadow-[0_0_28px_rgba(83,189,235,0.4)]'
        : callPhase === 'permission_needed' || callPhase === 'unavailable' || callPhase === 'paused'
          ? 'border-amber-400 border-dashed'
          : 'border-white/30';

  const handleQuickSend = () => {
    const clean = quickSay.trim();
    if (!clean) return;
    setQuickSay('');
    const isVideoCall = activeCall === 'Video';
    const imageBase64 = isVideoCall && onCaptureVideoFrame ? onCaptureVideoFrame() : null;
    onSendCallText(clean, { isVideoCall, imageBase64 });
  };

  return (
    <div
      ref={callPanelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${companionName} ${activeCall} call`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-b from-[#0B141A] via-[#111B21] to-[#0B141A] text-[#E9EDEF] ${isVideoMode ? 'p-0' : 'p-5 sm:p-6'} animate-fade-in`}
      style={isVideoMode ? undefined : {
        paddingTop: 'calc(1.5rem + env(safe-area-inset-top, 0px))',
        paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Full-Bleed Live Anime Companion Stage for Video Calls */}
      {isVideoMode && (
        <div className="absolute inset-0 z-0">
          <VideoCallCompanionStage
            characterId={mascotCharacterId}
            outfitId={videoCallOutfitId}
            customModelUrl={customModelUrl}
            onChangeCharacter={onChangeMascotCharacter}
            onChangeOutfit={onChangeVideoCallOutfit}
            callStatus={callStatus}
            callPhase={callPhase}
            companionLine={companionLine}
            liveTranscript={liveTranscript}
            moodVal={moodVal}
            ferResult={ferResult}
            onTapCharacter={callStatus === 'Connected' && callPhase === 'speaking' ? onTapOrb : null}
          />
        </div>
      )}

      {/* Top Status Bar, Voice Language & Optional Front Camera PiP */}
      <div
        className={`relative z-20 w-full flex items-start justify-between gap-2 ${isVideoMode ? 'px-4 pt-3' : 'max-w-md'}`}
        style={isVideoMode ? { paddingTop: 'calc(0.75rem + env(safe-area-inset-top, 0px))' } : undefined}
      >
        <div className="flex flex-wrap items-center gap-1.5 text-left">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[#D9FDD3] font-semibold">
            <span className={`w-2 h-2 rounded-full ${callStatus === 'Connected' ? 'bg-[#00A884]' : 'bg-amber-400 animate-pulse'}`} />
            <span>{isIncoming ? `Incoming ${activeCall} Call` : `${activeCall} Call · ${callStatus === 'Connected' ? formatted : 'Ringing'}`}</span>
          </span>
          <div className="inline-flex rounded-full bg-black/45 backdrop-blur-md border border-white/10 p-0.5" role="group" aria-label="Speech language">
            {SPEECH_LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeSpeechLang(opt.id)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                  speechLang === opt.id
                    ? 'bg-[#00A884] text-[#0B141A]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {videoOn && (
          <div className="w-24 h-32 rounded-2xl overflow-hidden border-2 border-white/30 bg-black shadow-xl shrink-0">
            <video ref={callVideoRef} playsInline muted autoPlay className="w-full h-full object-cover scale-x-[-1]" />
          </div>
        )}
      </div>

      {/* Center Stage: Voice Orb (Voice Call) OR Floating Captions & Input (Video Call) */}
      <div className={`relative z-20 flex flex-col items-center max-w-md w-full text-center ${isVideoMode ? 'mt-auto px-4 pb-2 space-y-2 pointer-events-none' : 'space-y-4 my-auto'}`}>
        {!isVideoMode && (
          <>
            <button
              type="button"
              onClick={onTapOrb}
              disabled={callStatus !== 'Connected' || callPhase === 'thinking'}
              aria-label={callPhase === 'speaking' ? `Interrupt ${companionName} and speak` : 'Tap to speak or resume microphone'}
              className="relative rounded-full focus-visible:ring-2 focus-visible:ring-emerald-400 btn-press"
            >
              <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 transition-all ${orbRingClass}`}>
                <img
                  src={companionAvatar || 'sofia_icon.png'}
                  alt={companionName}
                  onError={(e) => { e.currentTarget.src = 'sofia_icon.png'; }}
                  className="w-full h-full object-cover"
                />
              </div>
              {(callStatus !== 'Connected' || callPhase === 'speaking' || callPhase === 'listening') && (
                <div className="absolute inset-0 rounded-full ring-pulse" aria-hidden="true" />
              )}
            </button>

            <div>
              <h2 className="font-heading font-bold text-2xl">{companionName}</h2>
              <p className={`text-xs mt-1 font-medium ${
                callPhase === 'listening'
                  ? 'text-emerald-300'
                  : callPhase === 'permission_needed' || callPhase === 'unavailable' || callPhase === 'paused'
                    ? 'text-amber-300'
                    : 'text-plum-200'
              }`}>
                {phaseLabel}
              </p>
            </div>

            {/* Dynamic Voice Bars */}
            <div className="flex items-end justify-center gap-1 h-7" aria-hidden="true">
              {[35, 62, 85, 50, 92, 68, 40].map((base, idx) => {
                const boost = callPhase === 'speaking'
                  ? base
                  : callPhase === 'listening'
                    ? Math.max(20, Math.min(100, base * 0.38 + micLevel * 0.72))
                    : 18;
                return (
                  <span
                    key={idx}
                    className={`w-1.5 rounded-full transition-all duration-150 ${
                      callPhase === 'speaking' ? 'bg-[#00A884] waveform-bar-active' : callPhase === 'listening' ? 'bg-[#53BDEB]' : 'bg-white/25'
                    }`}
                    style={{ height: `${boost}%`, animationDelay: `${idx * 0.08}s` }}
                  />
                );
              })}
            </div>
          </>
        )}

        {/* Live Captions & Actionable Voice Status */}
        <div className={`w-full space-y-1.5 ${isVideoMode ? '' : 'min-h-[76px]'}`}>
          {isVideoMode && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-medium text-emerald-300">
              <span>{phaseLabel}</span>
            </div>
          )}
          {companionLine && (
            <div className={`rounded-2xl px-4 py-2 text-sm text-white/95 leading-snug ${isVideoMode ? 'bg-black/60 backdrop-blur-md border border-white/15 shadow-lg' : 'bg-white/10 border border-white/15 py-2.5'}`}>
              {companionLine}
            </div>
          )}
          {liveTranscript && (
            <p className="text-xs text-emerald-300/95 px-2 leading-snug drop-shadow">
              You: "{liveTranscript}"
            </p>
          )}
          {speechStatusMsg && (
            <p className="text-[11px] text-amber-200/90 bg-amber-500/20 backdrop-blur-md border border-amber-400/25 rounded-xl px-3 py-1.5">
              {speechStatusMsg}
            </p>
          )}
        </div>

        {/* Quick Spoken Line / Tap-to-Talk Backup Input */}
        {callStatus === 'Connected' && (
          <div className={`w-full space-y-1.5 pt-1 ${isVideoMode ? 'pointer-events-auto' : ''}`}>
            {!speechAvailable && (
              <p className="text-[11px] text-white/70">Quick lines &amp; text still trigger voice replies:</p>
            )}
            <div className="flex flex-wrap justify-center gap-1.5">
              {['Hey babe', 'Miss me?', 'Kya chal raha hai?', 'Love you'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    const isVideoCall = activeCall === 'Video';
                    const imageBase64 = isVideoCall && onCaptureVideoFrame ? onCaptureVideoFrame() : null;
                    onSendCallText(chip, { isVideoCall, imageBase64 });
                  }}
                  className="px-3 py-1 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 text-xs font-medium text-white/95 btn-press"
                >
                  {chip}
                </button>
              ))}
              {isVideoMode && speechAvailable && (
                <button
                  type="button"
                  onClick={() => setShowQuickText((v) => !v)}
                  aria-expanded={showQuickText}
                  className={`px-3 py-1 rounded-full border backdrop-blur-md text-xs font-semibold btn-press ${
                    showQuickText
                      ? 'bg-[#00A884] text-[#0B141A] border-[#06CF9C]'
                      : 'bg-black/45 text-white/90 border-white/20 hover:bg-black/65'
                  }`}
                >
                  {showQuickText ? 'Hide Keyboard' : 'Type...'}
                </button>
              )}
            </div>
            {(!isVideoMode || !speechAvailable || showQuickText) && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={quickSay}
                  onChange={(e) => setQuickSay(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleQuickSend(); }}
                  placeholder="Type to say during call..."
                  aria-label="Speak line during call"
                  className="flex-1 text-base sm:text-xs px-3.5 py-2 rounded-full bg-[#202C33]/90 backdrop-blur-md border border-white/15 text-[#E9EDEF] placeholder-[#98A8B2] outline-none focus:border-[#00A884]"
                />
                <button
                  type="button"
                  disabled={!quickSay.trim()}
                  onClick={handleQuickSend}
                  aria-label="Send spoken line"
                  className="touch-target rounded-full bg-[#00A884] hover:bg-[#06CF9C] text-[#0B141A] flex items-center justify-center disabled:opacity-40 btn-press"
                >
                  <Icon name="send" className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Call Controls (Android 48dp+ Safe Spacing) */}
      <div
        className={`relative z-20 ${isVideoMode ? 'w-full flex justify-center pb-4 pt-2 bg-gradient-to-t from-black/75 via-black/35 to-transparent' : ''}`}
        style={isVideoMode ? { paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' } : undefined}
      >
      {isIncoming ? (
        <div className="flex items-center justify-center gap-6 pt-3">
          <button
            type="button"
            onClick={() => (onDeclineCall ? onDeclineCall({ sendMissed: false }) : onEndCall())}
            aria-label="Decline call"
            className="flex flex-col items-center gap-1.5 btn-press"
          >
            <span className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg">
              <Icon name="phoneOff" className="w-7 h-7" />
            </span>
            <span className="text-xs font-semibold text-white/90">Decline</span>
          </button>

          <button
            type="button"
            onClick={() => (onDeclineCall ? onDeclineCall({ sendMissed: false, openMessage: true }) : onEndCall())}
            aria-label="Message instead"
            className="flex flex-col items-center gap-1.5 btn-press"
          >
            <span className="w-14 h-14 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center">
              <Icon name="message" className="w-6 h-6" />
            </span>
            <span className="text-xs font-semibold text-white/85">Message</span>
          </button>

          <button
            type="button"
            onClick={() => onAnswerCall && onAnswerCall()}
            aria-label="Answer call"
            className="flex flex-col items-center gap-1.5 btn-press"
          >
            <span className="w-16 h-16 rounded-full bg-[#00A884] hover:bg-[#06CF9C] text-[#0B141A] flex items-center justify-center shadow-lg animate-pulse">
              <Icon name="phone" className="w-7 h-7" />
            </span>
            <span className="text-xs font-semibold text-emerald-300">Answer</span>
          </button>
        </div>
      ) : (
      <div className="flex items-center justify-center gap-4 pt-3">
        <button
          type="button"
          onClick={onToggleMute}
          aria-pressed={isMuted}
          aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
          className={`w-12 h-12 rounded-full border flex items-center justify-center btn-press ${
            isMuted ? 'bg-red-500/35 border-red-400 text-white' : 'bg-white/15 border-white/25 text-white'
          }`}
        >
          <Icon name={isMuted ? 'micOff' : 'mic'} className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onToggleSpeaker}
          aria-pressed={speakerOn}
          aria-label={speakerOn ? 'Mute speaker voice' : 'Unmute speaker voice'}
          className={`w-12 h-12 rounded-full border flex items-center justify-center btn-press ${
            !speakerOn ? 'bg-amber-500/35 border-amber-400 text-white' : 'bg-white/15 border-white/25 text-white'
          }`}
        >
          <Icon name={speakerOn ? 'volume2' : 'volumeX'} className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onToggleVideo}
          aria-pressed={videoOn}
          aria-label={videoOn ? 'Turn camera off' : 'Turn camera on'}
          className={`w-12 h-12 rounded-full border flex items-center justify-center btn-press ${
            videoOn ? 'bg-[#00A884] border-[#06CF9C] text-[#0B141A]' : 'bg-white/15 border-white/25 text-white'
          }`}
        >
          <Icon name={videoOn ? 'video' : 'videoOff'} className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onEndCall}
          aria-label="End call"
          className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg btn-press"
        >
          <Icon name="phoneOff" className="w-6 h-6" />
        </button>
      </div>
      )}
      </div>
    </div>
  );
};

const LightboxModal = ({ imageUrl, onClose }) => (
  <ModalDialog isOpen={!!imageUrl} onClose={onClose} titleId="lightbox-title" maxWidth="max-w-md">
      <div className="flex items-center justify-between mb-3">
      <h2 id="lightbox-title" className="text-sm font-bold text-[#111B21] dark:text-[#E9EDEF]">Shared Photo</h2>
      <button
        type="button"
        onClick={onClose}
        className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
        aria-label="Close photo"
      >
        <Icon name="x" className="w-5 h-5" />
      </button>
    </div>
    {imageUrl && <img src={imageUrl} alt="Shared preview" className="w-full rounded-2xl object-contain lightbox-max-h" />}
  </ModalDialog>
);

// ─── Local Tiny AI Downloader & On-Device Model Manager Modal ────────
const TinyAiModal = ({
  isOpen,
  onClose,
  tinyAiStatus,
  cachedModels,
  downloadProgress,
  downloadingId,
  tinyError,
  onDownloadModel,
  onCancelDownload,
  onDeleteModel,
  onLoadLocalFile,
}) => {
  const [customUrl, setCustomUrl] = useState('');
  const rawCatalog = (window.LocalTinyAI && window.LocalTinyAI.CATALOG) || [];
  const rec = (typeof window !== 'undefined' && window.LocalTinyAI && typeof window.LocalTinyAI.recommendModels === 'function')
    ? window.LocalTinyAI.recommendModels({ preferHinglish: true })
    : { device: getSafeDeviceProfile(), models: rawCatalog, bestMatch: null };
  const catalog = rec.models || rawCatalog;
  const cachedSet = new Set((cachedModels || []).map((c) => c.url));

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} titleId="tiny-ai-modal-title" maxWidth="max-w-lg">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0">
        <div>
          <h2 id="tiny-ai-modal-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
            Local Tiny AI (10M–500M)
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Download tiny GGUF models directly in APK &amp; run 100% offline
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
          aria-label="Close Local Tiny AI manager"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4 overflow-y-auto pr-1 flex-1">
        {/* Active Status */}
        <div className="rounded-2xl p-3.5 bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]">
              Engine · {formatDeviceSummary(rec.device)}{rec.device && rec.device.wasmSimd ? ' · SIMD' : ''}
            </div>
            <div className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] truncate mt-0.5">
              {tinyAiStatus?.loaded
                ? `Loaded & Active: ${tinyAiStatus.name}`
                : 'No tiny model loaded in RAM yet'}
            </div>
          </div>
          <span className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${
            tinyAiStatus?.loaded
              ? 'bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]'
              : 'bg-slate-200 dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB]'
          }`}>
            {tinyAiStatus?.loaded ? 'Ready Offline' : 'Idle'}
          </span>
        </div>

        {/* Live Download Progress */}
        {downloadProgress && (
          <div role="status" aria-live="polite" className="rounded-2xl p-3.5 surface-card space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
              <span>
                {downloadProgress.stage === 'loading'
                  ? 'Initializing WebAssembly weights...'
                  : `Downloading model (${downloadProgress.percent}%)`}
              </span>
              {downloadProgress.total > 0 && (
                <span className="font-mono text-[11px]">
                  {(downloadProgress.loaded / 1048576).toFixed(1)} / {(downloadProgress.total / 1048576).toFixed(1)} MB
                </span>
              )}
            </div>
            <div className="w-full h-2.5 bg-slate-200 dark:bg-[#2A3942] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-150"
                style={{ width: `${downloadProgress.percent}%` }}
              />
            </div>
            {downloadingId && (
              <button
                type="button"
                onClick={onCancelDownload}
                className="w-full min-h-[40px] rounded-xl border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 text-xs font-bold btn-press"
              >
                Cancel Download
              </button>
            )}
          </div>
        )}

        {tinyError && (
          <p role="alert" className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 p-3 rounded-xl border border-red-200 dark:border-red-800">
            {tinyError}
          </p>
        )}

        {/* Verified 10M–500M GGUF Catalog */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-plum-200">
            Tiny Models (Sorted for Your Device)
          </div>
          {catalog.map((m) => {
            const isCached = cachedSet.has(m.url);
            const isLoaded = tinyAiStatus?.loaded && tinyAiStatus?.url === m.url;
            const isBusy = downloadingId === m.id;
            const fitsDevice = m.fitsDevice !== false;
            return (
              <div
                key={m.id}
                className={`p-3.5 rounded-2xl border transition-colors ${
                  isLoaded
                    ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/30'
                    : m.recommended
                      ? 'border-[#008069]/60 dark:border-[#00A884]/70 bg-white dark:bg-[#202C33]'
                      : 'border-slate-200 dark:border-[#2A3942] bg-white dark:bg-[#202C33]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-bold text-[#111B21] dark:text-[#E9EDEF]">{m.name}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F0F2F5] dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB] font-semibold">
                        {m.params} · {m.quant}
                      </span>
                      {isCached && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">
                          Cached
                        </span>
                      )}
                    </div>
                    <ModelRatingBadges
                      quality={m.quality}
                      speed={m.speed}
                      recommended={Boolean(m.recommended)}
                      fitsDevice={fitsDevice}
                    />
                    <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      {m.desc} ({m.sizeMB} MB{m.recommendReason ? ` · ${m.recommendReason}` : ''})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <button
                    type="button"
                    disabled={!!downloadingId || isLoaded}
                    onClick={() => onDownloadModel(m)}
                    className={`flex-1 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 btn-press ${
                      isLoaded
                        ? 'bg-[#005C4B] text-[#E9EDEF] cursor-default'
                        : downloadingId
                          ? 'bg-slate-200 dark:bg-[#2A3942] text-slate-500 dark:text-[#98A8B2] cursor-not-allowed'
                          : 'bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A]'
                    }`}
                  >
                    <Icon name={isLoaded ? 'check' : 'download'} className="w-4 h-4" />
                    <span>
                      {isLoaded
                        ? 'Active in Chat'
                        : isBusy
                          ? 'Working...'
                          : isCached
                            ? 'Load & Activate'
                            : `Download (${m.sizeMB} MB)`}
                    </span>
                  </button>
                  {isCached && (
                    <button
                      type="button"
                      disabled={!!downloadingId}
                      onClick={() => onDeleteModel(m.url)}
                      aria-label={`Delete cached ${m.name}`}
                      className="touch-target rounded-xl border border-pastelPink-300 dark:border-plum-700 text-red-600 dark:text-red-300 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-950/40 btn-press"
                    >
                      <Icon name="trash" className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom 10M–500M GGUF URL or Local File */}
        <div className="p-3.5 rounded-2xl surface-card space-y-2.5">
          <label htmlFor="custom-gguf-url" className="text-xs font-bold block text-slate-900 dark:text-white">
            Custom 10M–500M GGUF URL or Local File
          </label>
          <div className="flex gap-2">
            <input
              id="custom-gguf-url"
              type="url"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="https://huggingface.co/.../model-q4_k_m.gguf"
              className="flex-1 text-base sm:text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#2A3942] text-[#111B21] dark:text-[#E9EDEF] placeholder-[#54656F] dark:placeholder-[#98A8B2]"
            />
            <button
              type="button"
              disabled={!customUrl.trim() || !!downloadingId}
              onClick={() => onDownloadModel(customUrl.trim())}
              className="touch-target px-3.5 rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold btn-press disabled:opacity-50"
            >
              Get
            </button>
          </div>
          <label className={`w-full min-h-[44px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] flex items-center justify-center gap-2 btn-press ${downloadingId ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942]'}`}>
            <Icon name="download" className="w-4 h-4" />
            <span>Import .gguf File from Phone Storage</span>
            <input
              type="file"
              accept=".gguf"
              disabled={!!downloadingId}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (file) onLoadLocalFile(file);
              }}
            />
          </label>
          {(() => {
            const catalogUrls = new Set(catalog.map((m) => m.url));
            const customCached = (cachedModels || []).filter((c) => !catalogUrls.has(c.url));
            if (customCached.length === 0) return null;
            return (
              <div className="pt-2 border-t border-pastelPink-200/50 dark:border-plum-800 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-plum-300">
                  Cached Custom Models
                </div>
                {customCached.map((c) => (
                  <div key={c.url} className="flex items-center justify-between gap-2 text-xs bg-cream-50 dark:bg-plum-950/60 px-2.5 py-1.5 rounded-xl border border-pastelPink-200/70 dark:border-plum-800">
                    <span className="truncate font-medium text-slate-800 dark:text-plum-100">
                      {c.url.split('/').pop()} ({c.sizeMB} MB)
                    </span>
                    <button
                      type="button"
                      disabled={!!downloadingId}
                      onClick={() => onDeleteModel(c.url)}
                      aria-label={`Delete cached ${c.url.split('/').pop()}`}
                      className="touch-target shrink-0 text-red-600 dark:text-red-300 flex items-center justify-center btn-press"
                    >
                      <Icon name="trash" className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </div>
    </ModalDialog>
  );
};

// ─── Offline Tiny Neural TTS Manager Modal (6 Variants + Device Recommender) ─
const TinyTtsModal = ({
  isOpen,
  onClose,
  tinyTtsStatus,
  cachedVoices,
  downloadProgress,
  downloadingId,
  ttsError,
  currentGenderMode,
  speechLang,
  onDownloadVoice,
  onCancelDownload,
  onDeleteVoice,
  onTestVoice,
}) => {
  const rec = (typeof window !== 'undefined' && window.LocalTinyTTS)
    ? window.LocalTinyTTS.recommendVoices({ genderMode: currentGenderMode, speechLang })
    : { device: { ramGB: 3, cores: 4, wasmSimd: true, tier: 'balanced' }, voices: [], bestMatch: null };
  const cachedSet = new Set((cachedVoices || []).map((v) => v.id));

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} titleId="tiny-tts-modal-title" maxWidth="max-w-lg">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0">
        <div>
          <h2 id="tiny-tts-modal-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
            Offline Tiny Voice (TTS)
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Hindi, Hinglish &amp; English neural speech · runs 100% offline once cached
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
          aria-label="Close Offline Voice Manager"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4 overflow-y-auto pr-1 flex-1">
        {/* Detected Device Profile & Active Status */}
        <div className="rounded-2xl p-3.5 bg-[#F0F2F5] dark:bg-[#202C33] border border-slate-200 dark:border-[#2A3942] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase tracking-wider text-[#008069] dark:text-[#00A884]">
                Voice Engine · {formatDeviceSummary(rec.device)}{rec.device && rec.device.wasmSimd ? ' · SIMD' : ''}
              </div>
              <div className="text-xs font-semibold text-[#111B21] dark:text-[#E9EDEF] truncate mt-0.5">
                {tinyTtsStatus?.loaded
                  ? `Active Offline: ${tinyTtsStatus.name}`
                  : 'Using Android / Browser System Voice (no model loaded)'}
              </div>
            </div>
            <span className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${
              tinyTtsStatus?.loaded
                ? 'bg-[#D9FDD3] dark:bg-[#005C4B] text-[#111B21] dark:text-[#E9EDEF]'
                : 'bg-slate-200 dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB]'
            }`}>
              {tinyTtsStatus?.loaded ? 'Offline Ready' : rec.device.tier.toUpperCase()}
            </span>
          </div>
          {tinyTtsStatus?.loaded && (
            <button
              type="button"
              onClick={onTestVoice}
              className="w-full min-h-[38px] rounded-xl bg-white dark:bg-[#2A3942] border border-[#008069]/40 dark:border-[#00A884]/50 text-xs font-bold text-[#008069] dark:text-[#00A884] flex items-center justify-center gap-1.5 btn-press"
            >
              <Icon name="volume2" className="w-4 h-4" />
              <span>Test Voice Sample (Hinglish &amp; English)</span>
            </button>
          )}
        </div>

        {/* Live Download Progress */}
        {downloadProgress && (
          <div role="status" aria-live="polite" className="rounded-2xl p-3.5 surface-card space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
              <span>
                {downloadProgress.stage === 'engine'
                  ? `Downloading ONNX engine (${downloadProgress.percent}%)`
                  : downloadProgress.stage === 'phonemes'
                    ? `Caching Hindi/English phonemes (${downloadProgress.percent}%)`
                    : downloadProgress.stage === 'loading'
                      ? 'Initializing voice model...'
                      : `Downloading voice weights (${downloadProgress.percent}%)`}
              </span>
              {downloadProgress.total > 0 && (
                <span className="font-mono text-[11px]">
                  {(downloadProgress.loaded / 1048576).toFixed(1)} / {(downloadProgress.total / 1048576).toFixed(1)} MB
                </span>
              )}
            </div>
            <div className="w-full h-2.5 bg-slate-200 dark:bg-[#2A3942] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#008069] dark:bg-[#00A884] transition-all duration-150"
                style={{ width: `${downloadProgress.percent}%` }}
              />
            </div>
            {downloadingId && (
              <button
                type="button"
                onClick={onCancelDownload}
                className="w-full min-h-[38px] rounded-xl border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 text-xs font-bold btn-press"
              >
                Cancel Download
              </button>
            )}
          </div>
        )}

        {ttsError && (
          <p role="alert" className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 p-3 rounded-xl border border-red-200 dark:border-red-800">
            {ttsError}
          </p>
        )}

        {/* 6 Recommended Voice Variants */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-plum-200">
            Tiny Neural Voices (Sorted for Your Device)
          </div>
          {rec.voices.map((v) => {
            const isCached = cachedSet.has(v.id);
            const isLoaded = tinyTtsStatus?.loaded && tinyTtsStatus?.voiceId === v.id;
            const isBusy = downloadingId === v.id;
            return (
              <div
                key={v.id}
                className={`p-3.5 rounded-2xl border transition-colors ${
                  isLoaded
                    ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/30'
                    : v.recommended
                      ? 'border-[#008069]/60 dark:border-[#00A884]/70 bg-white dark:bg-[#202C33]'
                      : 'border-slate-200 dark:border-[#2A3942] bg-white dark:bg-[#202C33]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-bold text-[#111B21] dark:text-[#E9EDEF]">{v.name}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F0F2F5] dark:bg-[#2A3942] text-[#3B4A54] dark:text-[#D1D7DB] font-semibold">
                        {v.langLabel}
                      </span>
                      {isCached && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">
                          Cached Offline
                        </span>
                      )}
                    </div>
                    <ModelRatingBadges
                      quality={v.quality}
                      speed={v.speed}
                      recommended={Boolean(v.recommended)}
                      fitsDevice={rec.device.ramGB >= v.minRamGB && rec.device.cores >= v.minCores && !rec.device.lowMemory}
                    />
                    <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      {v.desc} ({v.sizeMB} MB · {v.recommendReason})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <button
                    type="button"
                    disabled={!!downloadingId || isLoaded}
                    onClick={() => onDownloadVoice(v)}
                    className={`flex-1 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 btn-press ${
                      isLoaded
                        ? 'bg-[#005C4B] text-[#E9EDEF] cursor-default'
                        : downloadingId
                          ? 'bg-slate-200 dark:bg-[#2A3942] text-slate-500 dark:text-[#98A8B2] cursor-not-allowed'
                          : 'bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A]'
                    }`}
                  >
                    <Icon name={isLoaded ? 'check' : 'download'} className="w-4 h-4" />
                    <span>
                      {isLoaded
                        ? 'Active Offline Voice'
                        : isBusy
                          ? 'Preparing...'
                          : isCached
                            ? 'Load & Activate'
                            : `Download (${v.sizeMB} MB)`}
                    </span>
                  </button>
                  {isCached && (
                    <button
                      type="button"
                      disabled={!!downloadingId}
                      onClick={() => onDeleteVoice(v.id)}
                      aria-label={`Delete cached ${v.name}`}
                      className="touch-target rounded-xl border border-pastelPink-300 dark:border-plum-700 text-red-600 dark:text-red-300 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-950/40 btn-press"
                    >
                      <Icon name="trash" className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ModalDialog>
  );
};

// ─── Realistic 3D CGI Companion Gallery Modal ────────────────────────
const MascotGalleryModal = ({
  isOpen,
  onClose,
  selectedId,
  onSelectCharacter,
  videoCallOutfitId = 'casual',
  onChangeVideoCallOutfit = null,
  onStartVideoCall = null,
  customImages = {},
  onUploadImage,
  onClearImage,
  customModelName = '',
  onImportModel,
  onClearModel,
}) => {
  const [seriesFilter, setSeriesFilter] = useState('All');
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);
  const modelInputRef = useRef(null);
  const uploadTargetIdRef = useRef('');

  const visibleChars = useMemo(() => {
    const base = seriesFilter === 'All'
      ? ANIME_MASCOT_CHARACTERS
      : ANIME_MASCOT_CHARACTERS.filter((c) => c.seriesGroup === seriesFilter);
    // Sort playable packs (3D GLB, 8/8 Nendoroid, 4/8 Nendoroid, Custom) first
    const rank = (c) => {
      if (customImages[c.id]) return 1;
      if (c.modelUrl) return 0;
      if (c.spriteSheet && c.sheetPoses !== 4) return 2;
      if (c.spriteSheet) return 3;
      if (c.fallbackPortrait) return 4;
      return 5;
    };
    return [...base].sort((a, b) => rank(a) - rank(b));
  }, [seriesFilter, customImages]);

  const handlePickModel = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const lower = (file.name || '').toLowerCase();
    if (!lower.endsWith('.glb') && !lower.endsWith('.vrm')) {
      setUploadError('Please select a rigged .glb or .vrm 3D model file.');
      return;
    }
    setUploadError('');
    onImportModel?.(file, selectedId);
    onClose();
  };

  const handlePickFile = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    const targetId = uploadTargetIdRef.current;
    if (!file || !targetId) return;
    setUploadError('');
    try {
      const compressed = await compressImageFile(file, 512);
      onUploadImage?.(targetId, compressed);
      onSelectCharacter?.(targetId);
    } catch (err) {
      setUploadError(err?.message || 'Could not process selected image.');
    }
  };

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} titleId="mascot-gallery-title" maxWidth="max-w-2xl">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-3 shrink-0">
        <div>
          <h2 id="mascot-gallery-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
            3D Chibi Character Gallery ({ANIME_MASCOT_CHARACTERS.length})
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Active 3D &amp; Nendoroid companions — auto-saves character, pose, position &amp; imported models.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="touch-target rounded-xl flex items-center justify-center hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB]"
          aria-label="Close character gallery"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePickFile}
      />
      <input
        ref={modelInputRef}
        type="file"
        accept=".glb,.vrm,model/gltf-binary"
        className="hidden"
        onChange={handlePickModel}
      />

      <div className="mb-2.5 flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-cyan-50/70 dark:bg-plum-900/60 border border-cyan-200/70 dark:border-plum-700 shrink-0">
        <div className="min-w-0">
          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
            {customModelName ? `Saved 3D (${selectedId}): ${customModelName}` : `Import 3D Model for ${selectedId.charAt(0).toUpperCase() + selectedId.slice(1)} (.glb / .vrm)`}
          </div>
          <div className="text-[10px]" style={{ color: 'var(--color-text-secondary)' }}>
            {customModelName
              ? 'Stored per character on device · Reloads automatically'
              : 'Per-character save · VRoid J_Bip_* & Mixamo bones + blendshapes'}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => modelInputRef.current?.click()}
            className="px-2.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-[11px] font-bold btn-press"
          >
            Import .glb
          </button>
          {customModelName && (
            <button
              type="button"
              onClick={() => onClearModel?.(selectedId)}
              className="px-2 py-1.5 rounded-xl border border-slate-300 dark:border-plum-700 text-[11px] font-bold text-slate-700 dark:text-plum-200"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {uploadError && (
        <p role="alert" className="mb-2 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 px-3 py-2 rounded-xl border border-red-200 dark:border-red-800 shrink-0">
          {uploadError}
        </p>
      )}

      {/* Video Call Wardrobe & Quick Call Strip */}
      {(() => {
        const selChar = ANIME_MASCOT_CHARACTERS.find((c) => c.id === selectedId);
        const selCfg = (typeof VIDEOCALL_DEFAULT_MANIFEST !== 'undefined' && VIDEOCALL_DEFAULT_MANIFEST[selectedId]) || null;
        const outfitList = selCfg && Array.isArray(selCfg.outfits) ? selCfg.outfits : ['casual', 'office_suit', 'formal_dress', 'nighty', 'swimsuit', 'sports_dress'];
        const activeOutfit = outfitList.includes(videoCallOutfitId) ? videoCallOutfitId : outfitList[0];
        const previewCardUrl = selChar && selChar.thumbUrl
          ? selChar.thumbUrl
          : (selCfg && !selCfg.is3D ? `assets/videocall/${selectedId}/${activeOutfit}.webp` : '');
        return (
          <div className="mb-2.5 flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-emerald-50/70 dark:bg-[#005C4B]/30 border border-emerald-200/80 dark:border-[#00A884]/30 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              {previewCardUrl && (
                <img
                  src={previewCardUrl}
                  alt=""
                  className="w-11 h-14 rounded-xl object-cover object-top bg-white/80 dark:bg-[#111B21] border border-black/10 dark:border-white/10 shrink-0"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate">
                  Video Call Wardrobe
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {VIDEOCALL_OUTFITS.filter((o) => outfitList.includes(o.id)).map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => onChangeVideoCallOutfit?.(o.id)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors ${
                        activeOutfit === o.id
                          ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A] border-transparent'
                          : 'bg-white/80 dark:bg-[#202C33] text-[#3B4A54] dark:text-[#D1D7DB] border-black/10 dark:border-white/10'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {onStartVideoCall && (
              <button
                type="button"
                onClick={onStartVideoCall}
                className="min-h-[40px] px-3 rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center gap-1.5 shrink-0 btn-press"
              >
                <Icon name="video" className="w-3.5 h-3.5" />
                <span>Call</span>
              </button>
            )}
          </div>
        );
      })()}

      {/* Series Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 shrink-0">
        {MASCOT_SERIES_GROUPS.map((grp) => (
          <button
            key={grp}
            type="button"
            onClick={() => setSeriesFilter(grp)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              seriesFilter === grp
                ? 'bg-[#008069] dark:bg-[#00A884] text-white dark:text-[#0B141A]'
                : 'bg-[#F0F2F5] dark:bg-[#202C33] text-[#3B4A54] dark:text-[#D1D7DB] hover:bg-slate-200 dark:hover:bg-[#2A3942]'
            }`}
          >
            {grp}
          </button>
        ))}
      </div>

      {/* Character Cards Grid */}
      <div className="overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {visibleChars.map((char) => {
          const isSelected = char.id === selectedId;
          const customSrc = customImages[char.id] || '';
          const previewSrc = customSrc || char.thumbUrl || char.fallbackPortrait || '';
          return (
            <div
              key={char.id}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center gap-2 ${
                isSelected
                  ? 'border-[#008069] dark:border-[#00A884] bg-[#D9FDD3]/40 dark:bg-[#005C4B]/40 ring-2 ring-[#008069]/30 dark:ring-[#00A884]/35'
                  : 'border-slate-200 dark:border-[#2A3942] bg-white dark:bg-[#202C33]'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  onSelectCharacter(char.id);
                  onClose();
                }}
                className="w-full flex flex-col items-center gap-2 btn-press"
              >
                <div
                  className="relative w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden border border-pastelPink-200/50 dark:border-plum-700/60 shadow-sm"
                  style={{
                    background: previewSrc && char.thumbUrl && !customSrc
                      ? 'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.92), rgba(241,234,248,0.85))'
                      : `radial-gradient(circle at 50% 24%, ${char.hairLight}44, transparent 65%), linear-gradient(160deg, ${char.hairDark}, ${char.outfitMain})`,
                  }}
                >
                  {previewSrc ? (
                    <img
                      src={previewSrc}
                      alt={char.name}
                      className={`w-full h-full ${char.thumbUrl && !customSrc ? 'object-contain p-1' : 'object-cover object-top'}`}
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 px-1 text-center">
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-white"
                        style={{ background: `linear-gradient(145deg, ${char.eyeMain}, ${char.outfitMain})` }}
                      >
                        {char.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                      </span>
                      <span className="text-[9px] font-semibold text-white/75">Wave 2</span>
                    </div>
                  )}
                  <span className={`absolute top-1 right-1 px-1.5 py-0.5 rounded-full text-[8px] font-bold text-white shadow ${
                    customSrc ? 'bg-emerald-600' : char.modelUrl ? 'bg-cyan-600' : char.sheetPoses === 4 ? 'bg-amber-600' : char.spriteSheet ? 'bg-violet-600' : previewSrc ? 'bg-rose-600' : 'bg-slate-700/90'
                  }`}>
                    {customSrc ? 'Custom' : char.modelUrl ? '3D GLB' : char.sheetPoses === 4 ? '4/8 3D' : char.spriteSheet ? '3D Chibi' : previewSrc ? 'Portrait' : 'Soon'}
                  </span>
                </div>
                <div className="w-full text-center">
                  <div className="text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] truncate">{char.name}</div>
                  <div className="text-[10px] font-semibold text-[#008069] dark:text-[#00A884] truncate">{char.anime}</div>
                  <div className="text-[10px] mt-0.5 line-clamp-1" style={{ color: 'var(--color-text-secondary)' }}>
                    {char.tagline}
                  </div>
                  {char.credit && (
                    <div className="text-[9px] mt-0.5 opacity-65 truncate">{char.credit}</div>
                  )}
                </div>
              </button>

              <div className="w-full flex items-center gap-1 pt-1 border-t border-pastelPink-100/70 dark:border-plum-800/70">
                <button
                  type="button"
                  onClick={() => {
                    uploadTargetIdRef.current = char.id;
                    fileInputRef.current?.click();
                  }}
                  className="flex-1 py-1 rounded-lg bg-[#F0F2F5] hover:bg-slate-200 dark:bg-[#2A3942] dark:hover:bg-[#374248] text-[10px] font-bold text-[#111B21] dark:text-[#E9EDEF]"
                >
                  {customSrc ? 'Replace Photo' : 'Upload Photo'}
                </button>
                {customSrc && (
                  <button
                    type="button"
                    onClick={() => onClearImage?.(char.id)}
                    aria-label={`Clear custom photo for ${char.name}`}
                    className="px-2 py-1 rounded-lg border border-pastelPink-200 dark:border-plum-700 text-[10px] font-bold text-red-600 dark:text-red-300"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </ModalDialog>
  );
};

// ─── Real-Time Peer-to-Peer WebRTC Call Modal ────────────────────────
const WebRtcRoomModal = ({ isOpen, onClose, rtc }) => {
  const [roomInput, setRoomInput] = useState(() => generateCallRoomId());
  const formatDur = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (rtc && rtc.rtcActive) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="WebRTC peer-to-peer call"
        className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B141A] text-[#E9EDEF] p-5"
        style={{
          paddingTop: 'calc(1.25rem + env(safe-area-inset-top, 0px))',
          paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))',
        }}
      >
        <div className="flex items-center justify-between gap-2 z-10">
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">Room: {rtc.rtcRoomId}</p>
            <p className="text-xs text-[#98A8B2]">
              {rtc.rtcStatus}{rtc.rtcStatus === 'Connected' ? ` · ${formatDur(rtc.rtcTime)}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={rtc.copyRoomId}
            className="min-h-[44px] px-3.5 rounded-full bg-[#202C33] hover:bg-[#2A3942] border border-white/15 text-xs font-bold btn-press"
          >
            Copy ID
          </button>
        </div>

        <div className="relative flex-1 my-4 rounded-3xl overflow-hidden bg-[#111B21] border border-white/10 flex items-center justify-center">
          <video
            ref={rtc.remoteVideoRef}
            autoPlay
            playsInline
            className={`w-full h-full object-cover ${rtc.rtcHasRemoteVideo ? '' : 'hidden'}`}
          />
          <audio ref={rtc.remoteAudioRef} autoPlay className="hidden" />
          {!rtc.rtcHasRemoteVideo && (
            <div className="text-center p-6 space-y-2">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#202C33] border-2 border-[#00A884] flex items-center justify-center">
                <Icon name={rtc.rtcKind === 'Video' ? 'video' : 'phone'} className="w-8 h-8 text-[#00A884]" />
              </div>
              <p className="text-sm font-semibold">{rtc.rtcStatus}</p>
              <p className="text-xs text-[#98A8B2] max-w-xs">
                Share room ID <strong className="text-[#E9EDEF]">{rtc.rtcRoomId}</strong> so the other person can join from their browser.
              </p>
              {rtc.rtcError && <p role="alert" className="text-xs text-rose-300 mt-2">{rtc.rtcError}</p>}
            </div>
          )}
          {rtc.rtcKind === 'Video' && rtc.rtcVideoOn && (
            <div className="absolute bottom-3 right-3 w-28 h-36 rounded-2xl overflow-hidden border-2 border-white/25 bg-black shadow-lg">
              <video ref={rtc.localVideoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-4 z-10">
          <button
            type="button"
            onClick={rtc.toggleRtcMute}
            aria-label={rtc.rtcMuted ? 'Unmute microphone' : 'Mute microphone'}
            className={`w-14 h-14 rounded-full flex items-center justify-center btn-press ${rtc.rtcMuted ? 'bg-amber-500 text-[#0B141A]' : 'bg-[#202C33] text-[#E9EDEF]'}`}
          >
            <Icon name="mic" className="w-5 h-5" />
          </button>
          {rtc.rtcKind === 'Video' && (
            <button
              type="button"
              onClick={rtc.toggleRtcVideo}
              aria-label={rtc.rtcVideoOn ? 'Turn camera off' : 'Turn camera on'}
              className={`w-14 h-14 rounded-full flex items-center justify-center btn-press ${rtc.rtcVideoOn ? 'bg-[#202C33] text-[#E9EDEF]' : 'bg-amber-500 text-[#0B141A]'}`}
            >
              <Icon name="video" className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => { rtc.endRtcCall(); onClose(); }}
            aria-label="End P2P call"
            className="w-16 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center btn-press"
          >
            <Icon name="phone" className="w-5 h-5 rotate-[135deg]" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} titleId="webrtc-modal-title" maxWidth="max-w-md">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2A3942] pb-3 mb-4 shrink-0">
        <div>
          <h2 id="webrtc-modal-title" className="font-heading font-bold text-lg text-[#111B21] dark:text-[#E9EDEF]">
            Real P2P Call (WebRTC)
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Direct audio/video between 2 browsers via signaling room
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close P2P call dialog"
          className="touch-target flex items-center justify-center rounded-full hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] text-[#54656F] dark:text-[#D1D7DB] btn-press"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="webrtc-room-id" className="text-xs font-semibold block mb-1 text-[#111B21] dark:text-[#E9EDEF]">
            Room ID
          </label>
          <div className="flex gap-2">
            <input
              id="webrtc-room-id"
              type="text"
              value={roomInput}
              onChange={(e) => setRoomInput(e.target.value)}
              placeholder="sofia-abc123"
              className="flex-1 min-h-[44px] text-base sm:text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-[#2A3942] bg-white dark:bg-[#111B21] text-[#111B21] dark:text-[#E9EDEF]"
            />
            <button
              type="button"
              onClick={() => setRoomInput(generateCallRoomId())}
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-[#2A3942] text-xs font-bold text-[#111B21] dark:text-[#E9EDEF] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] btn-press"
            >
              New
            </button>
          </div>
        </div>

        {rtc && rtc.rtcError && (
          <p role="alert" className="text-xs text-rose-700 dark:text-rose-300">{rtc.rtcError}</p>
        )}

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => rtc && rtc.startRtcCall(roomInput, 'Voice')}
            className="min-h-[46px] rounded-xl border border-[#008069]/50 dark:border-[#00A884]/60 text-xs font-bold text-[#008069] dark:text-[#00A884] hover:bg-[#F0F2F5] dark:hover:bg-[#2A3942] flex items-center justify-center gap-2 btn-press"
          >
            <Icon name="phone" className="w-4 h-4" />
            <span>Voice Call</span>
          </button>
          <button
            type="button"
            onClick={() => rtc && rtc.startRtcCall(roomInput, 'Video')}
            className="min-h-[46px] rounded-xl bg-[#008069] hover:bg-[#017561] dark:bg-[#00A884] dark:hover:bg-[#06CF9C] text-white dark:text-[#0B141A] text-xs font-bold flex items-center justify-center gap-2 btn-press"
          >
            <Icon name="video" className="w-4 h-4" />
            <span>Video Call</span>
          </button>
        </div>
        <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
          Both peers need to join the same Room ID against the same running backend (`APP_AUTH_TOKEN` supported automatically).
        </p>
      </div>
    </ModalDialog>
  );
};
