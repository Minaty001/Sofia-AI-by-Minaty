/* ═════════════════════════════════════════════════════════════════════
   Sofia WebRTC Peer-to-Peer Audio/Video Call Hook
   Uses /ws/call/{room_id} solely for SDP/ICE signaling; media streams P2P.
   ═════════════════════════════════════════════════════════════════════ */

const WEBRTC_ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

function generateCallRoomId() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = 'sofia-';
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function buildSignalingWsUrl(backendUrl, roomId, authToken) {
  const base = (backendUrl || (typeof window !== 'undefined' ? window.location.origin : 'http://127.0.0.1:8000')).replace(/\/+$/, '');
  const wsBase = base.replace(/^https:\/\//i, 'wss://').replace(/^http:\/\//i, 'ws://');
  const q = authToken && authToken.trim() ? `?token=${encodeURIComponent(authToken.trim())}` : '';
  return `${wsBase}/ws/call/${encodeURIComponent(roomId)}${q}`;
}

const useWebRtcCall = ({ backendUrl, authToken, onErrorToast }) => {
  const [rtcActive, setRtcActive] = useState(false);
  const [rtcKind, setRtcKind] = useState('Video');
  const [rtcRoomId, setRtcRoomId] = useState('');
  const [rtcStatus, setRtcStatus] = useState('Idle');
  const [rtcMuted, setRtcMuted] = useState(false);
  const [rtcVideoOn, setRtcVideoOn] = useState(true);
  const [rtcTime, setRtcTime] = useState(0);
  const [rtcError, setRtcError] = useState('');
  const [rtcHasRemoteVideo, setRtcHasRemoteVideo] = useState(false);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const remoteAudioRef = useRef(null);
  const wsRef = useRef(null);
  const pcRef = useRef(null);
  const localStreamRef = useRef(null);
  const remoteStreamRef = useRef(null);
  const pendingIceRef = useRef([]);
  const initiatorRef = useRef(false);
  const timerRef = useRef(null);
  const rtcActiveRef = useRef(false);
  const makingOfferRef = useRef(false);

  rtcActiveRef.current = rtcActive;

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const cleanupMediaAndPeer = useCallback((resetUi = true) => {
    stopTimer();
    pendingIceRef.current = [];
    makingOfferRef.current = false;
    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      try {
        if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'hangup' }));
      } catch (e) {}
      try {
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        ws.close();
      } catch (e) {}
    }
    if (pcRef.current) {
      const pc = pcRef.current;
      pcRef.current = null;
      try {
        pc.onicecandidate = null;
        pc.ontrack = null;
        pc.onconnectionstatechange = null;
        pc.close();
      } catch (e) {}
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => {
        try { t.stop(); } catch (e) {}
      });
      localStreamRef.current = null;
    }
    remoteStreamRef.current = null;
    if (localVideoRef.current) try { localVideoRef.current.srcObject = null; } catch (e) {}
    if (remoteVideoRef.current) try { remoteVideoRef.current.srcObject = null; } catch (e) {}
    if (remoteAudioRef.current) try { remoteAudioRef.current.srcObject = null; } catch (e) {}
    if (resetUi) {
      setRtcActive(false);
      setRtcStatus('Idle');
      setRtcTime(0);
      setRtcMuted(false);
      setRtcHasRemoteVideo(false);
    }
  }, [stopTimer]);

  const sendSignal = useCallback((obj) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === 1) {
      try { ws.send(JSON.stringify(obj)); } catch (e) {}
    }
  }, []);

  const flushPendingIce = useCallback(async (pc) => {
    const queued = pendingIceRef.current.splice(0, pendingIceRef.current.length);
    for (let i = 0; i < queued.length; i += 1) {
      try { await pc.addIceCandidate(new RTCIceCandidate(queued[i])); } catch (e) {}
    }
  }, []);

  const startRtcCall = useCallback(async (rawRoomId, kind = 'Video') => {
    if (rtcActiveRef.current) return;
    const cleanRoom = (rawRoomId || '').trim() || generateCallRoomId();
    if (!/^[A-Za-z0-9_-]{3,40}$/.test(cleanRoom)) {
      const msg = 'Room ID must be 3–40 letters, numbers, hyphens, or underscores.';
      setRtcError(msg);
      if (onErrorToast) onErrorToast(msg);
      return;
    }
    if (typeof RTCPeerConnection === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const msg = 'WebRTC or media devices are unavailable in this browser.';
      setRtcError(msg);
      if (onErrorToast) onErrorToast(msg);
      return;
    }
    if (!/^https?:\/\//i.test(backendUrl || '')) {
      const msg = 'Set a running backend URL in Settings for WebRTC room signaling.';
      setRtcError(msg);
      if (onErrorToast) onErrorToast(msg);
      return;
    }

    setRtcError('');
    setRtcRoomId(cleanRoom);
    setRtcKind(kind);
    setRtcVideoOn(kind === 'Video');
    setRtcMuted(false);
    setRtcTime(0);
    setRtcHasRemoteVideo(false);
    setRtcStatus('Requesting media...');
    setRtcActive(true);
    rtcActiveRef.current = true;

    let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: kind === 'Video' ? { facingMode: { ideal: 'user' }, width: { ideal: 640 }, height: { ideal: 480 } } : false,
      });
    } catch (e) {
      const msg = 'Camera or microphone permission denied.';
      setRtcError(msg);
      cleanupMediaAndPeer(true);
      if (onErrorToast) onErrorToast(msg);
      return;
    }

    if (!rtcActiveRef.current) {
      stream.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
      return;
    }
    localStreamRef.current = stream;
    if (localVideoRef.current && kind === 'Video') {
      localVideoRef.current.srcObject = stream;
      localVideoRef.current.play().catch(() => {});
    }

    const pc = new RTCPeerConnection({ iceServers: WEBRTC_ICE_SERVERS });
    pcRef.current = pc;
    stream.getTracks().forEach((track) => pc.addTrack(track, stream));

    pc.onicecandidate = (evt) => {
      if (evt.candidate) sendSignal({ type: 'ice', candidate: evt.candidate.toJSON ? evt.candidate.toJSON() : evt.candidate });
    };

    pc.ontrack = (evt) => {
      const rStream = (evt.streams && evt.streams[0]) || remoteStreamRef.current || new MediaStream();
      if (!evt.streams || !evt.streams[0]) rStream.addTrack(evt.track);
      remoteStreamRef.current = rStream;
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = rStream;
        remoteVideoRef.current.play().catch(() => {});
      }
      if (remoteAudioRef.current) {
        remoteAudioRef.current.srcObject = rStream;
        remoteAudioRef.current.play().catch(() => {});
      }
      if (evt.track && evt.track.kind === 'video') setRtcHasRemoteVideo(true);
    };

    pc.onconnectionstatechange = () => {
      if (!rtcActiveRef.current) return;
      const st = pc.connectionState;
      if (st === 'connected') {
        setRtcStatus('Connected');
        if (!timerRef.current) {
          timerRef.current = setInterval(() => setRtcTime((t) => t + 1), 1000);
        }
      } else if (st === 'connecting') {
        setRtcStatus('Connecting...');
      } else if (st === 'disconnected') {
        setRtcStatus('Reconnecting...');
      } else if (st === 'failed') {
        setRtcStatus('Failed');
        setRtcError('P2P connection failed (network/NAT restriction).');
      }
    };

    const createAndSendOffer = async () => {
      if (makingOfferRef.current || !pcRef.current) return;
      makingOfferRef.current = true;
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        sendSignal({ type: 'offer', sdp: pc.localDescription });
      } catch (e) {
        setRtcError('Could not create WebRTC offer.');
      } finally {
        makingOfferRef.current = false;
      }
    };

    setRtcStatus('Joining room...');
    const wsUrl = buildSignalingWsUrl(backendUrl, cleanRoom, authToken);
    let ws = null;
    try {
      ws = new WebSocket(wsUrl);
    } catch (e) {
      setRtcError('Could not open signaling WebSocket.');
      cleanupMediaAndPeer(true);
      return;
    }
    wsRef.current = ws;

    ws.onmessage = async (evt) => {
      let msg = null;
      try { msg = JSON.parse(evt.data); } catch (e) { return; }
      if (!msg || !pcRef.current) return;
      if (msg.type === 'joined') {
        initiatorRef.current = !!msg.initiator;
        setRtcStatus(msg.peers > 0 ? 'Connecting...' : 'Waiting for peer...');
      } else if (msg.type === 'peer-joined') {
        setRtcStatus('Connecting...');
        if (initiatorRef.current) await createAndSendOffer();
      } else if (msg.type === 'offer' && msg.sdp) {
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
          await flushPendingIce(pc);
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          sendSignal({ type: 'answer', sdp: pc.localDescription });
        } catch (e) {
          setRtcError('Failed handling call offer.');
        }
      } else if (msg.type === 'answer' && msg.sdp) {
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
          await flushPendingIce(pc);
        } catch (e) {
          setRtcError('Failed handling call answer.');
        }
      } else if (msg.type === 'ice' && msg.candidate) {
        if (pc.remoteDescription && pc.remoteDescription.type) {
          try { await pc.addIceCandidate(new RTCIceCandidate(msg.candidate)); } catch (e) {}
        } else {
          pendingIceRef.current.push(msg.candidate);
        }
      } else if (msg.type === 'peer-left' || msg.type === 'hangup') {
        stopTimer();
        setRtcHasRemoteVideo(false);
        setRtcStatus('Peer left');
      }
    };

    ws.onerror = () => {
      setRtcError('Signaling server unreachable. Check backend URL & auth token.');
      setRtcStatus('Failed');
    };

    ws.onclose = (evt) => {
      if (rtcActiveRef.current && evt && evt.code === 1013) {
        const msg = 'Room already has 2 participants.';
        setRtcError(msg);
        if (onErrorToast) onErrorToast(msg);
        cleanupMediaAndPeer(true);
      } else if (rtcActiveRef.current && evt && evt.code === 1008) {
        const msg = evt.reason || 'Signaling connection rejected.';
        setRtcError(msg);
        if (onErrorToast) onErrorToast(msg);
        cleanupMediaAndPeer(true);
      }
    };
  }, [backendUrl, authToken, onErrorToast, cleanupMediaAndPeer, sendSignal, flushPendingIce, stopTimer]);

  const endRtcCall = useCallback(() => {
    cleanupMediaAndPeer(true);
  }, [cleanupMediaAndPeer]);

  const toggleRtcMute = useCallback(() => {
    setRtcMuted((prev) => {
      const next = !prev;
      if (localStreamRef.current) {
        localStreamRef.current.getAudioTracks().forEach((t) => { t.enabled = !next; });
      }
      return next;
    });
  }, []);

  const toggleRtcVideo = useCallback(() => {
    setRtcVideoOn((prev) => {
      const next = !prev;
      if (localStreamRef.current) {
        localStreamRef.current.getVideoTracks().forEach((t) => { t.enabled = next; });
      }
      return next;
    });
  }, []);

  const copyRoomId = useCallback(async () => {
    if (!rtcRoomId) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(rtcRoomId);
        if (onErrorToast) onErrorToast(`Copied room ID: ${rtcRoomId}`);
        return;
      }
    } catch (e) {}
    if (onErrorToast) onErrorToast(`Share room ID: ${rtcRoomId}`);
  }, [rtcRoomId, onErrorToast]);

  useEffect(() => () => cleanupMediaAndPeer(false), [cleanupMediaAndPeer]);

  // Attach local stream when video element mounts after state switch
  useEffect(() => {
    if (rtcActive && rtcVideoOn && localStreamRef.current && localVideoRef.current) {
      if (localVideoRef.current.srcObject !== localStreamRef.current) {
        localVideoRef.current.srcObject = localStreamRef.current;
      }
      localVideoRef.current.play().catch(() => {});
    }
  }, [rtcActive, rtcVideoOn]);

  return {
    rtcActive,
    rtcKind,
    rtcRoomId,
    rtcStatus,
    rtcMuted,
    rtcVideoOn,
    rtcTime,
    rtcError,
    rtcHasRemoteVideo,
    localVideoRef,
    remoteVideoRef,
    remoteAudioRef,
    startRtcCall,
    endRtcCall,
    toggleRtcMute,
    toggleRtcVideo,
    copyRoomId,
    setRtcError,
  };
};
