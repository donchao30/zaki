/* Zaki — Salon de conversation « PARTY » (Vocal WebRTC + Chat écrit MQTT) */
(() => {
  const MAX_MEMBERS = 6;
  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
  ];
  const QUICK_CHATS = ['Prêt !', 'Bien joué !', 'GG !', 'Attends !', 'On relance ?'];
  const COLORS = ['#00d2ff', '#ff5ec4', '#ffd23f', '#38ef7d', '#ff8a1e', '#b47cff'];
  const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s);
  const fmtTime = ts => {
    const d = new Date(ts || Date.now());
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };
  const newCode = () => {
    let s = '';
    for (let i = 0; i < 4; i++) s += CHARS[Math.floor(Math.random() * CHARS.length)];
    return s;
  };
  const notify = msg => {
    if (window.__zaki && typeof window.__zaki.toast === 'function') window.__zaki.toast(msg);
  };
  const myProfile = () => {
    const nameEl = $('lbName');
    const avEl = $('lbAvatar');
    const name = (nameEl && nameEl.textContent && nameEl.textContent.trim()) || 'Joueur';
    const avatar = (avEl && avEl.getAttribute('src')) || '';
    return { name, avatar };
  };
  const hashColor = str => {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    return COLORS[Math.abs(h) % COLORS.length];
  };

  const P = {
    id: 'p_' + Math.random().toString(36).slice(2, 10),
    code: '',
    isHost: false,
    joinedAt: 0,
    open: false,
    connected: false,
    connecting: false,
    client: null,
    hbTimer: 0,
    pruneTimer: 0,
    vadTimer: 0,
    stream: null,
    audioCtx: null,
    analyser: null,
    micState: 'idle', // idle | requesting | ready | denied
    muted: false,
    deafened: false,
    speaking: false,
    unread: 0,
    members: new Map(), // id -> { id, name, avatar, color, muted, speaking, host, joinedAt, seen, localMuted }
    pcs: new Map(),     // peerId -> RTCPeerConnection
    audios: new Map(),  // peerId -> HTMLAudioElement
    messages: [],
    seenMsgIds: new Set(),
    quickPopOpen: false
  };

  const topic = suffix => 'zaki/party/' + P.code + '/' + suffix;

  function pub(suffix, obj, qos = 0) {
    if (!P.client || !P.client.connected || !P.code) return;
    try {
      P.client.publish(topic(suffix), JSON.stringify(obj), { qos });
    } catch (e) {}
  }

  function selfRecord() {
    const prof = myProfile();
    return {
      id: P.id,
      name: prof.name,
      avatar: prof.avatar,
      color: hashColor(P.id + prof.name),
      muted: P.muted || P.micState !== 'ready',
      speaking: P.speaking && !P.muted && P.micState === 'ready',
      host: P.isHost,
      joinedAt: P.joinedAt,
      seen: Date.now(),
      localMuted: false
    };
  }

  function syncSelfMember() {
    if (!P.code) return;
    P.members.set(P.id, selfRecord());
  }

  /* ---------------- Web Audio + Microphone ---------------- */
  async function initMic() {
    if (P.stream) {
      P.micState = 'ready';
      applyLocalMicTrack();
      renderVoiceBanner();
      return true;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      P.micState = 'denied';
      renderVoiceBanner();
      renderMembers();
      renderHud();
      return false;
    }
    P.micState = 'requesting';
    renderVoiceBanner();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      P.stream = stream;
      P.micState = 'ready';
      applyLocalMicTrack();
      startVAD(stream);
      // Attach track to any existing peer connections
      for (const [, pc] of P.pcs) {
        const senders = pc.getSenders ? pc.getSenders() : [];
        for (const track of stream.getAudioTracks()) {
          if (!senders.some(s => s.track && s.track.kind === 'audio')) {
            try { pc.addTrack(track, stream); } catch (e) {}
          }
        }
      }
      renderVoiceBanner();
      renderControls();
      renderMembers();
      renderHud();
      broadcastState('hb');
      return true;
    } catch (err) {
      P.micState = 'denied';
      renderVoiceBanner();
      renderControls();
      renderMembers();
      renderHud();
      return false;
    }
  }

  function applyLocalMicTrack() {
    if (!P.stream) return;
    for (const t of P.stream.getAudioTracks()) t.enabled = !P.muted;
  }

  function startVAD(stream) {
    stopVAD();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser();
      an.fftSize = 256;
      an.smoothingTimeConstant = 0.65;
      src.connect(an);
      P.audioCtx = ctx;
      P.analyser = an;
      const buf = new Uint8Array(an.frequencyBinCount);
      P.vadTimer = setInterval(() => {
        if (!P.analyser || !P.code) return;
        if (P.muted || P.micState !== 'ready') {
          if (P.speaking) setLocalSpeaking(false);
          return;
        }
        P.analyser.getByteFrequencyData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i];
        const avg = sum / buf.length;
        const active = avg > 18;
        if (active !== P.speaking) setLocalSpeaking(active);
      }, 110);
    } catch (e) {}
  }

  function stopVAD() {
    clearInterval(P.vadTimer);
    P.vadTimer = 0;
    if (P.audioCtx) {
      try { P.audioCtx.close(); } catch (e) {}
      P.audioCtx = null;
    }
    P.analyser = null;
  }

  function setLocalSpeaking(val) {
    P.speaking = !!val;
    const me = P.members.get(P.id);
    if (me) me.speaking = P.speaking;
    renderMembers();
    renderHud();
    pub('state', { t: 'speak', id: P.id, speaking: P.speaking }, 0);
  }

  function stopMic() {
    stopVAD();
    if (P.stream) {
      for (const t of P.stream.getTracks()) try { t.stop(); } catch (e) {}
      P.stream = null;
    }
    P.micState = 'idle';
    P.speaking = false;
  }

  /* ---------------- WebRTC Peer Mesh ---------------- */
  function closePeer(peerId) {
    const pc = P.pcs.get(peerId);
    if (pc) {
      try { pc.onicecandidate = null; pc.ontrack = null; pc.close(); } catch (e) {}
      P.pcs.delete(peerId);
    }
    const au = P.audios.get(peerId);
    if (au) {
      try { au.pause(); au.srcObject = null; au.remove(); } catch (e) {}
      P.audios.delete(peerId);
    }
  }

  function ensurePeerConnection(peerId, shouldOffer) {
    if (typeof RTCPeerConnection === 'undefined') return null;
    let pc = P.pcs.get(peerId);
    if (pc) return pc;
    try {
      pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    } catch (e) {
      return null;
    }
    P.pcs.set(peerId, pc);

    if (P.stream) {
      for (const track of P.stream.getAudioTracks()) {
        try { pc.addTrack(track, P.stream); } catch (e) {}
      }
    } else if (pc.addTransceiver) {
      try { pc.addTransceiver('audio', { direction: 'recvonly' }); } catch (e) {}
    }

    pc.onicecandidate = ev => {
      if (ev.candidate) {
        pub('sig', { t: 'ice', from: P.id, to: peerId, c: ev.candidate.toJSON ? ev.candidate.toJSON() : ev.candidate }, 0);
      }
    };

    pc.ontrack = ev => {
      const stream = ev.streams && ev.streams[0];
      if (!stream) return;
      let au = P.audios.get(peerId);
      if (!au) {
        au = document.createElement('audio');
        au.autoplay = true;
        au.playsInline = true;
        au.style.display = 'none';
        document.body.appendChild(au);
        P.audios.set(peerId, au);
      }
      au.srcObject = stream;
      applyRemoteAudioState(peerId);
      au.play().catch(() => {});
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
        closePeer(peerId);
      }
    };

    if (shouldOffer) {
      pc.createOffer().then(offer => pc.setLocalDescription(offer)).then(() => {
        pub('sig', { t: 'offer', from: P.id, to: peerId, sdp: pc.localDescription }, 1);
      }).catch(() => {});
    }
    return pc;
  }

  function applyRemoteAudioState(peerId) {
    const au = P.audios.get(peerId);
    if (!au) return;
    const m = P.members.get(peerId);
    au.muted = P.deafened || !!(m && m.localMuted);
  }

  function applyAllRemoteAudio() {
    for (const peerId of P.audios.keys()) applyRemoteAudioState(peerId);
  }

  async function onSignal(msg) {
    if (!msg || msg.to !== P.id || !msg.from || msg.from === P.id) return;
    if (msg.t === 'offer' && msg.sdp) {
      const pc = ensurePeerConnection(msg.from, false);
      if (!pc) return;
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
        const ans = await pc.createAnswer();
        await pc.setLocalDescription(ans);
        pub('sig', { t: 'answer', from: P.id, to: msg.from, sdp: pc.localDescription }, 1);
      } catch (e) {}
    } else if (msg.t === 'answer' && msg.sdp) {
      const pc = P.pcs.get(msg.from);
      if (!pc) return;
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
      } catch (e) {}
    } else if (msg.t === 'ice' && msg.c) {
      const pc = P.pcs.get(msg.from);
      if (!pc) return;
      try {
        await pc.addIceCandidate(new RTCIceCandidate(msg.c));
      } catch (e) {}
    }
  }

  /* ---------------- MQTT Connection ---------------- */
  function getBrokers() {
    if (Array.isArray(window.ZAKI_BROKERS) && window.ZAKI_BROKERS.length) return window.ZAKI_BROKERS;
    return ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
  }

  function broadcastState(kind) {
    syncSelfMember();
    const me = P.members.get(P.id);
    if (!me) return;
    pub('state', {
      t: kind,
      id: me.id,
      name: me.name,
      avatar: me.avatar,
      color: me.color,
      muted: me.muted,
      speaking: me.speaking,
      host: me.host,
      joinedAt: me.joinedAt
    }, kind === 'join' ? 1 : 0);
  }

  function connectParty(code, isHost) {
    leaveParty(true);
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (code.length < 4) {
      notify('Code invalide (4 caractères min.)');
      return;
    }
    if (typeof mqtt === 'undefined') {
      notify('Module réseau indisponible');
      return;
    }

    P.code = code;
    P.isHost = !!isHost;
    P.joinedAt = Date.now();
    P.connecting = true;
    P.connected = false;
    P.unread = 0;
    P.messages = [];
    P.seenMsgIds.clear();
    P.members.clear();
    syncSelfMember();
    addSystemMessage(isHost ? 'Party créée · Code ' + code : 'Connexion à la Party ' + code + '…');
    renderAll();

    // Request mic asynchronously without blocking MQTT connect
    initMic();

    const brokers = getBrokers();
    let idx = 0;
    let settled = false;

    const fail = () => {
      idx++;
      if (idx < brokers.length) tryBroker();
      else {
        P.connecting = false;
        P.connected = false;
        addSystemMessage('Connexion au relais impossible. Vérifie Internet.');
        renderAll();
      }
    };

    const tryBroker = () => {
      if (P.code !== code) return;
      let c = null;
      try {
        c = mqtt.connect(brokers[idx], {
          clientId: 'zaki_party_' + Math.random().toString(36).slice(2, 10),
          connectTimeout: 7000,
          reconnectPeriod: 2500,
          clean: true,
          keepalive: 30
        });
      } catch (e) {
        c = null;
      }
      if (!c) { fail(); return; }
      const timer = setTimeout(() => {
        if (!settled) {
          try { c.end(true); } catch (e) {}
          fail();
        }
      }, 8000);

      c.on('connect', () => {
        clearTimeout(timer);
        if (P.code !== code) { try { c.end(true); } catch (e) {} return; }
        P.client = c;
        P.connected = true;
        P.connecting = false;
        c.subscribe([topic('state'), topic('chat'), topic('sig')], { qos: 1 }, () => {
          if (P.code !== code) return;
          broadcastState('join');
          pub('state', { t: 'who', id: P.id }, 0);
        });
        if (!settled) {
          settled = true;
          startHeartbeats();
        }
        renderAll();
      });

      c.on('message', (tpc, payload) => {
        if (P.code !== code) return;
        let o;
        try { o = JSON.parse(payload.toString()); } catch (e) { return; }
        if (tpc.endsWith('/state')) onStateMsg(o);
        else if (tpc.endsWith('/chat')) onChatMsg(o);
        else if (tpc.endsWith('/sig')) onSignal(o);
      });

      c.on('offline', () => {
        if (P.client === c) {
          P.connected = false;
          renderHeader();
          renderHud();
        }
      });

      c.on('error', () => {});
    };

    tryBroker();
  }

  function startHeartbeats() {
    clearInterval(P.hbTimer);
    clearInterval(P.pruneTimer);
    P.hbTimer = setInterval(() => {
      if (P.code && P.connected) broadcastState('hb');
    }, 4000);
    P.pruneTimer = setInterval(() => {
      if (!P.code) return;
      const now = Date.now();
      let changed = false;
      for (const [id, m] of P.members) {
        if (id === P.id) continue;
        if (now - m.seen > 15000) {
          P.members.delete(id);
          closePeer(id);
          addSystemMessage(m.name + ' a quitté la Party');
          changed = true;
        }
      }
      if (changed) renderAll();
    }, 3000);
  }

  function onStateMsg(o) {
    if (!o || !o.id || o.id === P.id) return;
    if (o.t === 'who') {
      broadcastState('hb');
      return;
    }
    if (o.t === 'leave') {
      const prev = P.members.get(o.id);
      if (prev) {
        P.members.delete(o.id);
        closePeer(o.id);
        addSystemMessage(prev.name + ' a quitté la Party');
        renderAll();
      }
      return;
    }
    if (o.t === 'speak') {
      const m = P.members.get(o.id);
      if (m) {
        m.speaking = !!o.speaking;
        m.seen = Date.now();
        renderMembers();
        renderHud();
      }
      return;
    }
    if (o.t === 'join' || o.t === 'hb') {
      const existed = P.members.has(o.id);
      if (!existed && P.members.size >= MAX_MEMBERS) return;
      const prev = P.members.get(o.id);
      const rec = {
        id: o.id,
        name: String(o.name || 'Joueur').slice(0, 18),
        avatar: String(o.avatar || ''),
        color: o.color || hashColor(o.id),
        muted: !!o.muted,
        speaking: !!o.speaking,
        host: !!o.host,
        joinedAt: o.joinedAt || Date.now(),
        seen: Date.now(),
        localMuted: prev ? !!prev.localMuted : false
      };
      P.members.set(o.id, rec);
      if (!existed) {
        addSystemMessage(rec.name + ' a rejoint la Party');
        if (o.t === 'join') broadcastState('hb');
        // Initiate WebRTC deterministically
        if (P.id < o.id) ensurePeerConnection(o.id, true);
        else ensurePeerConnection(o.id, false);
      }
      renderHeader();
      renderMembers();
      renderHud();
      renderEntryBadges();
    }
  }

  function onChatMsg(o) {
    if (!o || !o.text || !o.mid) return;
    if (P.seenMsgIds.has(o.mid)) return;
    P.seenMsgIds.add(o.mid);
    const isMe = o.from === P.id;
    P.messages.push({
      mid: o.mid,
      from: o.from,
      name: String(o.name || 'Joueur').slice(0, 18),
      color: o.color || hashColor(o.from || 'x'),
      text: String(o.text).slice(0, 160),
      ts: o.ts || Date.now(),
      me: isMe,
      quick: !!o.quick
    });
    if (P.messages.length > 80) P.messages.shift();
    if (!P.open && !isMe) {
      P.unread = Math.min(99, P.unread + 1);
      renderHud();
      renderEntryBadges();
    }
    renderMessages(true);
  }

  function addSystemMessage(text) {
    P.messages.push({ sys: true, text, ts: Date.now() });
    if (P.messages.length > 80) P.messages.shift();
    renderMessages(true);
  }

  function sendChat(text, quick = false) {
    text = String(text || '').trim().slice(0, 160);
    if (!text || !P.code) return;
    const prof = myProfile();
    const msg = {
      mid: P.id + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      from: P.id,
      name: prof.name,
      color: hashColor(P.id + prof.name),
      text,
      ts: Date.now(),
      quick: !!quick
    };
    onChatMsg(msg);
    pub('chat', msg, 1);
  }

  function leaveParty(silent = false) {
    if (P.code && P.client) {
      pub('state', { t: 'leave', id: P.id }, 0);
      try { P.client.end(true); } catch (e) {}
    }
    clearInterval(P.hbTimer);
    clearInterval(P.pruneTimer);
    P.hbTimer = 0;
    P.pruneTimer = 0;
    P.client = null;
    for (const id of Array.from(P.pcs.keys())) closePeer(id);
    stopMic();
    P.code = '';
    P.isHost = false;
    P.connected = false;
    P.connecting = false;
    P.unread = 0;
    P.quickPopOpen = false;
    P.members.clear();
    P.messages = [];
    P.seenMsgIds.clear();
    if (!silent) {
      notify('Tu as quitté la Party');
      renderAll();
    }
  }

  /* ---------------- UI Controls ---------------- */
  function openParty() {
    P.open = true;
    P.unread = 0;
    P.quickPopOpen = false;
    const ov = $('partyOverlay');
    if (ov) ov.classList.remove('hide');
    renderAll();
    scrollMessagesToBottom();
  }

  function closeParty() {
    P.open = false;
    const ov = $('partyOverlay');
    if (ov) ov.classList.add('hide');
    renderHud();
    renderEntryBadges();
  }

  function toggleMute() {
    if (P.micState === 'denied' || P.micState === 'idle') {
      initMic();
      return;
    }
    P.muted = !P.muted;
    if (P.muted) P.speaking = false;
    applyLocalMicTrack();
    broadcastState('hb');
    renderControls();
    renderMembers();
    renderHud();
  }

  function toggleDeafen() {
    P.deafened = !P.deafened;
    applyAllRemoteAudio();
    renderControls();
    renderHud();
  }

  function togglePeerMute(peerId) {
    const m = P.members.get(peerId);
    if (!m) return;
    m.localMuted = !m.localMuted;
    applyRemoteAudioState(peerId);
    renderMembers();
  }

  function copyCode() {
    if (!P.code) return;
    const done = () => notify('Code ' + P.code + ' copié !');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(P.code).then(done).catch(done);
    } else {
      done();
    }
  }

  /* ---------------- Rendering ---------------- */
  function renderAll() {
    const inParty = !!P.code;
    const lobbyView = $('partyLobbyView');
    const activeView = $('partyActiveView');
    if (lobbyView) lobbyView.classList.toggle('hide', inParty);
    if (activeView) activeView.classList.toggle('hide', !inParty);

    // Show multiplayer salon shortcut if player is in an online salon
    const netCode = window.__zaki && window.__zaki.NET && window.__zaki.NET.code;
    const salBtn = $('partySalonJoin');
    if (salBtn) {
      salBtn.classList.toggle('hide', !netCode);
      if (netCode) salBtn.textContent = 'PARTY DU SALON (' + netCode + ')';
    }

    renderHeader();
    renderVoiceBanner();
    renderMembers();
    renderControls();
    renderMessages(false);
    renderHud();
    renderEntryBadges();
  }

  function renderHeader() {
    const codeWrap = $('partyCodeWrap');
    const codeVal = $('partyCodeVal');
    const countEl = $('partyCountVal');
    const statusEl = $('partyNetDot');
    const minBtn = $('partyMinBtn');

    if (codeWrap) codeWrap.classList.toggle('hide', !P.code);
    if (codeVal) codeVal.textContent = P.code || '----';
    if (countEl) countEl.textContent = P.members.size + ' / ' + MAX_MEMBERS;
    if (minBtn) minBtn.classList.toggle('hide', !P.code);
    if (statusEl) {
      statusEl.className = 'p-dot ' + (P.connected ? 'on' : P.connecting ? 'wait' : 'off');
      statusEl.textContent = P.connected ? 'En ligne' : P.connecting ? 'Connexion…' : 'Prêt';
    }
  }

  function renderVoiceBanner() {
    const b = $('partyMicBanner');
    if (!b) return;
    if (!P.code || P.micState === 'ready' || P.micState === 'idle') {
      b.classList.add('hide');
      return;
    }
    b.classList.remove('hide');
    const txt = $('partyMicBannerTxt');
    const retry = $('partyMicRetry');
    if (P.micState === 'requesting') {
      if (txt) txt.textContent = 'Activation du micro…';
      if (retry) retry.classList.add('hide');
    } else {
      if (txt) txt.textContent = 'Micro non autorisé — le chat écrit reste actif';
      if (retry) retry.classList.remove('hide');
    }
  }

  function renderMembers() {
    const list = $('partyMemberList');
    if (!list) return;
    const arr = Array.from(P.members.values()).sort((a, b) => {
      if (a.id === P.id) return -1;
      if (b.id === P.id) return 1;
      return (a.joinedAt || 0) - (b.joinedAt || 0);
    });
    list.textContent = '';
    for (const m of arr) {
      const isMe = m.id === P.id;
      const row = document.createElement('div');
      row.className = 'pm-row' + (m.speaking ? ' speaking' : '');

      const av = document.createElement('div');
      av.className = 'pm-av' + (m.speaking ? ' speaking' : '');
      av.style.background = m.color || '#00d2ff';
      if (m.avatar) {
        const img = document.createElement('img');
        img.src = m.avatar;
        img.alt = '';
        av.appendChild(img);
      } else {
        av.textContent = (m.name || '?')[0].toUpperCase();
      }

      const info = document.createElement('div');
      info.className = 'pm-info';
      const top = document.createElement('div');
      top.className = 'pm-name';
      const nm = document.createElement('span');
      nm.textContent = m.name;
      top.appendChild(nm);
      if (isMe) {
        const tag = document.createElement('em');
        tag.className = 'pm-you';
        tag.textContent = 'Toi';
        top.appendChild(tag);
      }
      if (m.host) {
        const cr = document.createElement('em');
        cr.className = 'pm-host';
        cr.textContent = '👑 Hôte';
        top.appendChild(cr);
      }
      const st = document.createElement('div');
      st.className = 'pm-st' + (m.speaking ? ' live' : m.muted || m.localMuted ? ' muted' : '');
      if (m.localMuted) st.textContent = 'Muet (pour toi)';
      else if (m.speaking) st.textContent = 'En train de parler…';
      else if (m.muted) st.textContent = 'Micro coupé';
      else st.textContent = 'Vocal actif';

      info.appendChild(top);
      info.appendChild(st);

      const right = document.createElement('div');
      right.className = 'pm-right';
      if (m.speaking && !m.localMuted) {
        const eq = document.createElement('span');
        eq.className = 'pm-eq';
        eq.innerHTML = '<i></i><i></i><i></i>';
        right.appendChild(eq);
      }
      if (!isMe) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pm-mute' + (m.localMuted ? ' off' : '');
        btn.textContent = m.localMuted ? '🔇' : '🔊';
        btn.setAttribute('aria-label', m.localMuted ? 'Rétablir le son de ' + m.name : 'Couper le son de ' + m.name);
        btn.addEventListener('click', () => togglePeerMute(m.id));
        right.appendChild(btn);
      }

      row.appendChild(av);
      row.appendChild(info);
      row.appendChild(right);
      list.appendChild(row);
    }
  }

  function renderControls() {
    const micBtn = $('partyMicBtn');
    const sndBtn = $('partySndBtn');
    if (micBtn) {
      const micOff = P.muted || P.micState !== 'ready';
      micBtn.className = 'p-ctrl ' + (micOff ? 'off' : 'on');
      micBtn.innerHTML = micOff ? '🔇 <span>Micro coupé</span>' : '🎙️ <span>Micro ON</span>';
    }
    if (sndBtn) {
      sndBtn.className = 'p-ctrl ' + (P.deafened ? 'off' : 'blue');
      sndBtn.innerHTML = P.deafened ? '🔇 <span>Son coupé</span>' : '🔊 <span>Son ON</span>';
    }
  }

  function scrollMessagesToBottom() {
    const box = $('partyMsgList');
    if (box) box.scrollTop = box.scrollHeight;
  }

  function renderMessages(scroll) {
    const box = $('partyMsgList');
    if (!box) return;
    box.textContent = '';
    if (!P.messages.length) {
      const empty = document.createElement('div');
      empty.className = 'pc-empty';
      empty.textContent = 'Envoie un message ou utilise un raccourci ci-dessous !';
      box.appendChild(empty);
      return;
    }
    for (const m of P.messages) {
      if (m.sys) {
        const s = document.createElement('div');
        s.className = 'pc-sys';
        s.textContent = m.text;
        box.appendChild(s);
        continue;
      }
      const wrap = document.createElement('div');
      wrap.className = 'pc-msg' + (m.me ? ' me' : '');
      const meta = document.createElement('div');
      meta.className = 'pc-meta';
      const who = document.createElement('b');
      who.textContent = m.name;
      if (!m.me) who.style.color = m.color || '#7ef2ff';
      const tm = document.createElement('span');
      tm.textContent = fmtTime(m.ts);
      meta.appendChild(who);
      meta.appendChild(tm);
      const bub = document.createElement('div');
      bub.className = 'pc-bub' + (m.quick ? ' quick' : '');
      bub.textContent = m.text;
      wrap.appendChild(meta);
      wrap.appendChild(bub);
      box.appendChild(wrap);
    }
    if (scroll) scrollMessagesToBottom();
  }

  function renderHud() {
    const hud = $('partyHud');
    if (!hud) return;
    const inParty = !!P.code;
    const showHud = inParty && !P.open;
    hud.classList.toggle('hide', !showHud);
    if (!showHud) {
      const pop = $('partyQuickPop');
      if (pop) pop.classList.add('hide');
      return;
    }

    const inRace = window.__zaki && window.__zaki.state && window.__zaki.state !== 'lobby';
    hud.classList.toggle('inrace', !!inRace);
    if (window.__zaki && window.__zaki.applyPartyHudLayout) window.__zaki.applyPartyHudLayout(!!inRace);

    const speakers = Array.from(P.members.values()).filter(m => m.speaking && !m.localMuted);
    const label = $('partyHudLabel');
    const eq = $('partyHudEq');
    const dot = $('partyHudDot');
    if (speakers.length) {
      if (label) label.textContent = speakers[0].name;
      if (eq) eq.classList.remove('hide');
      if (dot) dot.classList.add('speaking');
    } else {
      if (label) label.textContent = 'PARTY · ' + P.members.size;
      if (eq) eq.classList.add('hide');
      if (dot) dot.classList.remove('speaking');
    }

    const micBtn = $('partyHudMic');
    if (micBtn) {
      const micOff = P.muted || P.micState !== 'ready';
      micBtn.className = 'ph-btn ' + (micOff ? 'off' : 'on');
      micBtn.textContent = micOff ? '🔇' : '🎙️';
    }

    const badge = $('partyHudUnread');
    if (badge) {
      badge.classList.toggle('hide', P.unread <= 0);
      badge.textContent = P.unread > 9 ? '9+' : String(P.unread);
    }

    const pop = $('partyQuickPop');
    if (pop) pop.classList.toggle('hide', !P.quickPopOpen);
  }

  function renderEntryBadges() {
    const btns = [$('bParty'), $('saParty')];
    for (const b of btns) {
      if (!b) continue;
      b.classList.toggle('live', !!P.code);
      if (P.code) {
        b.innerHTML = '<span class="pb-dot"></span>🎙️ Party (' + P.members.size + ')' + (P.unread > 0 ? '<i class="pb-badge">' + (P.unread > 9 ? '9+' : P.unread) + '</i>' : '');
      } else {
        b.textContent = '🎙️ Party';
      }
    }
  }

  /* ---------------- Wiring ---------------- */
  function wireUI() {
    const bind = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
    bind('bParty', openParty);
    bind('saParty', openParty);
    bind('partyCloseBtn', closeParty);
    bind('partyMinBtn', closeParty);
    bind('partyCreateBtn', () => connectParty(newCode(), true));
    bind('partySalonJoin', () => {
      const c = window.__zaki && window.__zaki.NET && window.__zaki.NET.code;
      if (c) connectParty(c, false);
    });
    bind('partyJoinBtn', () => {
      const inp = $('partyCodeInput');
      if (inp) connectParty(inp.value, false);
    });
    bind('partyPasteBtn', () => {
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(t => {
          const inp = $('partyCodeInput');
          if (inp && t) inp.value = t.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
        }).catch(() => {});
      }
    });
    bind('partyCopyBtn', copyCode);
    bind('partyMicBtn', toggleMute);
    bind('partySndBtn', toggleDeafen);
    bind('partyLeaveBtn', () => leaveParty(false));
    bind('partyMicRetry', () => initMic());

    // Chat form
    const chatForm = $('partyChatForm');
    const chatInp = $('partyChatInput');
    if (chatForm && chatInp) {
      chatForm.addEventListener('submit', ev => {
        ev.preventDefault();
        sendChat(chatInp.value, false);
        chatInp.value = '';
      });
    }

    // Code input Enter key
    const codeInp = $('partyCodeInput');
    if (codeInp) {
      codeInp.addEventListener('input', () => {
        codeInp.value = codeInp.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      });
      codeInp.addEventListener('keydown', ev => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          connectParty(codeInp.value, false);
        }
      });
    }

    // Quick-chat chips (both in panel and in-race popover)
    const chipsWrap = $('partyQuickChips');
    const popWrap = $('partyQuickPop');
    for (const label of QUICK_CHATS) {
      if (chipsWrap) {
        const c = document.createElement('button');
        c.type = 'button';
        c.className = 'pq-chip';
        c.textContent = label;
        c.addEventListener('click', () => sendChat(label, true));
        chipsWrap.appendChild(c);
      }
      if (popWrap) {
        const c2 = document.createElement('button');
        c2.type = 'button';
        c2.className = 'pq-chip';
        c2.textContent = label;
        c2.addEventListener('click', () => {
          sendChat(label, true);
          P.quickPopOpen = false;
          renderHud();
          notify('Envoyé : ' + label);
        });
        popWrap.appendChild(c2);
      }
    }

    // HUD buttons
    bind('partyHudMain', openParty);
    bind('partyHudMic', ev => { ev.stopPropagation(); toggleMute(); });
    bind('partyHudQuick', ev => {
      ev.stopPropagation();
      P.quickPopOpen = !P.quickPopOpen;
      renderHud();
    });

    // Backdrop click minimizes
    const ov = $('partyOverlay');
    if (ov) {
      ov.addEventListener('click', ev => {
        if (ev.target === ov) closeParty();
      });
    }

    // Keep HUD synced when game transitions between lobby and race
    setInterval(() => {
      if (P.code && !P.open) renderHud();
    }, 500);

    window.addEventListener('beforeunload', () => {
      if (P.code && P.client) pub('state', { t: 'leave', id: P.id }, 0);
    });

    renderAll();
  }

  // Expose debug / test API
  window.__zakiParty = {
    open: openParty,
    close: closeParty,
    create: code => connectParty(code || newCode(), true),
    join: code => connectParty(code, false),
    leave: () => leaveParty(false),
    sendChat,
    toggleMute,
    toggleDeafen,
    setSpeaking: (peerId, val) => {
      const m = P.members.get(peerId || P.id);
      if (m) {
        m.speaking = !!val;
        if (!peerId || peerId === P.id) P.speaking = !!val;
        renderMembers();
        renderHud();
      }
    },
    get state() {
      return {
        id: P.id,
        code: P.code,
        open: P.open,
        connected: P.connected,
        micState: P.micState,
        muted: P.muted,
        deafened: P.deafened,
        unread: P.unread,
        members: Array.from(P.members.values()),
        messages: P.messages
      };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireUI);
  else wireUI();
})();
