/* Zaki — Salon de conversation « PARTY » (Vocal WebRTC + Chat écrit MQTT + Amis en ligne) */
(() => {
  const MAX_MEMBERS = 6;
  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
  ];
  const QUICK_CHATS = ['Prêt !', 'Bien joué !', 'GG !', 'Attends !', 'On relance ?'];
  const COLORS = ['#00d2ff', '#ff5ec4', '#ffd23f', '#38ef7d', '#ff8a1e', '#b47cff'];
  const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const LS_FRIEND_ID = 'zaki_friend_id';
  const LS_FRIENDS = 'zaki_friends_v1';
  const PRESENCE_HB_MS = 8000;
  const PRESENCE_TTL_MS = 22000;
  const INVITE_TTL_MS = 15000;

  const $ = id => document.getElementById(id);
  const fmtTime = ts => {
    const d = new Date(ts || Date.now());
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };
  const randChars = len => {
    let s = '';
    for (let i = 0; i < len; i++) s += CHARS[Math.floor(Math.random() * CHARS.length)];
    return s;
  };
  const newCode = () => randChars(4);
  const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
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

  function getBrokers() {
    if (Array.isArray(window.ZAKI_BROKERS) && window.ZAKI_BROKERS.length) return window.ZAKI_BROKERS;
    return ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
  }

  /* ---------------- Party State ---------------- */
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
    activeTab: 'voice', // 'voice' | 'friends'
    members: new Map(),
    pcs: new Map(),
    audios: new Map(),
    messages: [],
    seenMsgIds: new Set(),
    quickPopOpen: false
  };

  /* ---------------- Friends & Presence State ---------------- */
  function loadFriendId() {
    try {
      const saved = normCode(localStorage.getItem(LS_FRIEND_ID));
      if (saved && saved.length >= 6) return saved.slice(0, 6);
    } catch (e) {}
    const fresh = randChars(6);
    try { localStorage.setItem(LS_FRIEND_ID, fresh); } catch (e) {}
    return fresh;
  }

  function loadFriends() {
    try {
      const raw = localStorage.getItem(LS_FRIENDS);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      const out = [];
      const seen = new Set();
      for (const item of arr) {
        const c = normCode(item && item.code);
        if (!c || c.length < 4 || seen.has(c)) continue;
        seen.add(c);
        out.push({
          code: c,
          name: String(item.name || '').slice(0, 18),
          avatar: String(item.avatar || ''),
          color: String(item.color || hashColor(c)),
          addedAt: Number(item.addedAt) || Date.now()
        });
      }
      return out;
    } catch (e) {
      return [];
    }
  }

  function saveFriends() {
    try {
      localStorage.setItem(LS_FRIENDS, JSON.stringify(FR.friends));
    } catch (e) {}
  }

  const FR = {
    myCode: loadFriendId(),
    friends: loadFriends(),       // [{ code, name, avatar, color, addedAt }]
    presence: new Map(),          // code -> { status, partyCode, name, avatar, color, seen }
    client: null,
    connected: false,
    connecting: false,
    hbTimer: 0,
    pruneTimer: 0,
    lastSig: '',
    pendingInvites: [],           // queued outgoing invites if client still connecting
    currentInvite: null,          // { fromId, fromName, fromAvatar, fromColor, partyCode, ts }
    inviteTimer: 0
  };

  function getMyStatus() {
    if (P.code) return { status: 'party', partyCode: P.code };
    const st = window.__zaki && window.__zaki.state;
    if (st && st !== 'lobby') return { status: 'race', partyCode: '' };
    return { status: 'lobby', partyCode: '' };
  }

  function getFriendLive(f) {
    const pr = FR.presence.get(f.code);
    const alive = pr && pr.status && pr.status !== 'offline' && (Date.now() - pr.seen <= PRESENCE_TTL_MS);
    return {
      code: f.code,
      name: (pr && pr.name) || f.name || f.code,
      avatar: (pr && pr.avatar) || f.avatar || '',
      color: (pr && pr.color) || f.color || hashColor(f.code),
      status: alive ? pr.status : 'offline',
      partyCode: alive ? (pr.partyCode || '') : '',
      seen: pr ? pr.seen : 0
    };
  }

  function getOnlineFriendsCount() {
    let n = 0;
    for (const f of FR.friends) {
      if (getFriendLive(f).status !== 'offline') n++;
    }
    return n;
  }

  function publishPresence(forceOffline = false) {
    if (!FR.client || !FR.client.connected) return;
    const prof = myProfile();
    const st = forceOffline ? { status: 'offline', partyCode: '' } : getMyStatus();
    const payload = {
      code: FR.myCode,
      name: prof.name,
      avatar: prof.avatar,
      color: hashColor(FR.myCode + prof.name),
      status: st.status,
      partyCode: st.partyCode,
      ts: Date.now()
    };
    FR.lastSig = st.status + '|' + st.partyCode + '|' + prof.name;
    try {
      FR.client.publish('zaki/presence/' + FR.myCode, JSON.stringify(payload), { qos: 0 });
    } catch (e) {}
  }

  function pingFriend(code) {
    if (!FR.client || !FR.client.connected || !code) return;
    try {
      FR.client.publish('zaki/invite/' + code, JSON.stringify({ t: 'ping', from: FR.myCode, ts: Date.now() }), { qos: 0 });
    } catch (e) {}
  }

  function subscribeFriend(code) {
    if (!FR.client || !FR.client.connected || !code) return;
    try {
      FR.client.subscribe('zaki/presence/' + code, { qos: 0 }, () => {
        pingFriend(code);
      });
    } catch (e) {}
  }

  function flushPendingInvites() {
    if (!FR.client || !FR.client.connected || !FR.pendingInvites.length) return;
    const list = FR.pendingInvites.splice(0, FR.pendingInvites.length);
    for (const item of list) {
      try {
        FR.client.publish('zaki/invite/' + item.toCode, JSON.stringify(item.payload), { qos: 1 });
      } catch (e) {}
    }
  }

  function ensurePresenceConnected() {
    if (FR.connected || FR.connecting) return;
    if (typeof mqtt === 'undefined') return;
    FR.connecting = true;

    const brokers = getBrokers();
    let idx = 0;
    let settled = false;

    const fail = () => {
      idx++;
      if (idx < brokers.length) tryBroker();
      else {
        FR.connecting = false;
        FR.connected = false;
      }
    };

    const tryBroker = () => {
      let c = null;
      try {
        c = mqtt.connect(brokers[idx], {
          clientId: 'zaki_fr_' + FR.myCode + '_' + Math.random().toString(36).slice(2, 7),
          connectTimeout: 7000,
          reconnectPeriod: 3000,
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
        FR.client = c;
        FR.connected = true;
        FR.connecting = false;
        const subs = ['zaki/invite/' + FR.myCode];
        for (const f of FR.friends) subs.push('zaki/presence/' + f.code);
        c.subscribe(subs, { qos: 1 }, () => {
          publishPresence(false);
          for (const f of FR.friends) pingFriend(f.code);
          flushPendingInvites();
        });
        if (!settled) {
          settled = true;
          startPresenceTimers();
        }
      });

      c.on('message', (tpc, payload) => {
        let o;
        try { o = JSON.parse(payload.toString()); } catch (e) { return; }
        if (tpc.startsWith('zaki/presence/')) {
          onPresenceMsg(tpc.slice('zaki/presence/'.length), o);
        } else if (tpc === 'zaki/invite/' + FR.myCode) {
          onInviteMsg(o);
        }
      });

      c.on('offline', () => {
        if (FR.client === c) FR.connected = false;
      });

      c.on('error', () => {});
    };

    tryBroker();
  }

  function startPresenceTimers() {
    clearInterval(FR.hbTimer);
    clearInterval(FR.pruneTimer);
    FR.hbTimer = setInterval(() => {
      if (FR.connected) publishPresence(false);
    }, PRESENCE_HB_MS);
    FR.pruneTimer = setInterval(() => {
      const now = Date.now();
      let changed = false;
      for (const [code, pr] of FR.presence) {
        if (pr.status !== 'offline' && now - pr.seen > PRESENCE_TTL_MS) {
          pr.status = 'offline';
          pr.partyCode = '';
          changed = true;
        }
      }
      if (changed) {
        renderFriends();
        renderEntryBadges();
      }
    }, 3000);
  }

  function onPresenceMsg(topicCode, o) {
    if (!o) return;
    const code = normCode(o.code || topicCode);
    if (!code || code === FR.myCode) return;
    const saved = FR.friends.find(f => f.code === code);
    if (!saved) return;

    const status = (o.status === 'lobby' || o.status === 'race' || o.status === 'party') ? o.status : 'offline';
    const name = String(o.name || saved.name || code).slice(0, 18);
    const avatar = String(o.avatar || saved.avatar || '');
    const color = String(o.color || saved.color || hashColor(code));

    FR.presence.set(code, {
      status,
      partyCode: status === 'party' ? normCode(o.partyCode).slice(0, 6) : '',
      name,
      avatar,
      color,
      seen: status === 'offline' ? 0 : Date.now()
    });

    // Persist discovered name/avatar so offline entries stay recognizable
    if (name && (saved.name !== name || saved.avatar !== avatar || saved.color !== color)) {
      saved.name = name;
      saved.avatar = avatar;
      saved.color = color;
      saveFriends();
    }

    renderFriends();
    renderEntryBadges();
  }

  function onInviteMsg(o) {
    if (!o) return;
    if (o.t === 'ping') {
      publishPresence(false);
      return;
    }
    if (o.t !== 'invite' || !o.partyCode) return;
    const partyCode = normCode(o.partyCode).slice(0, 6);
    if (partyCode.length < 4) return;
    if (P.code && P.code === partyCode) return; // already in this Party
    if (o.ts && Date.now() - Number(o.ts) > 60000) return;

    // Also refresh sender presence if they are in our friends list
    const fromId = normCode(o.fromId);
    if (fromId && FR.friends.some(f => f.code === fromId)) {
      onPresenceMsg(fromId, {
        code: fromId,
        name: o.fromName,
        avatar: o.fromAvatar,
        color: o.fromColor,
        status: 'party',
        partyCode
      });
    }

    showInviteBanner({
      fromId,
      fromName: String(o.fromName || 'Un ami').slice(0, 18),
      fromAvatar: String(o.fromAvatar || ''),
      fromColor: String(o.fromColor || hashColor(fromId || 'inv')),
      partyCode,
      ts: Date.now()
    });
  }

  function showInviteBanner(inv) {
    FR.currentInvite = inv;
    clearTimeout(FR.inviteTimer);
    const b = $('partyInviteBanner');
    if (!b) return;
    const av = $('partyInvAv');
    const title = $('partyInvTitle');
    const sub = $('partyInvSub');
    if (av) {
      av.textContent = '';
      av.style.background = inv.fromColor || '#00d2ff';
      if (inv.fromAvatar) {
        const img = document.createElement('img');
        img.src = inv.fromAvatar;
        img.alt = '';
        av.appendChild(img);
      } else {
        av.textContent = (inv.fromName || '?')[0].toUpperCase();
      }
    }
    if (title) title.textContent = inv.fromName + ' t’invite dans sa Party';
    if (sub) sub.textContent = 'Code ' + inv.partyCode + ' · Vocal & Chat en direct';
    b.classList.remove('hide');
    FR.inviteTimer = setTimeout(dismissInviteBanner, INVITE_TTL_MS);
  }

  function dismissInviteBanner() {
    clearTimeout(FR.inviteTimer);
    FR.inviteTimer = 0;
    FR.currentInvite = null;
    const b = $('partyInviteBanner');
    if (b) b.classList.add('hide');
  }

  function acceptCurrentInvite() {
    const inv = FR.currentInvite;
    if (!inv || !inv.partyCode) return;
    const code = inv.partyCode;
    dismissInviteBanner();
    connectParty(code, false);
    const inRace = window.__zaki && window.__zaki.state && window.__zaki.state !== 'lobby';
    if (!inRace) openParty();
  }

  function addFriend(rawCode) {
    const code = normCode(rawCode);
    if (code.length < 4) {
      notify('Code ami invalide (4 caractères min.)');
      return false;
    }
    if (code === FR.myCode) {
      notify('C’est ton propre code ami !');
      return false;
    }
    if (FR.friends.some(f => f.code === code)) {
      notify('Cet ami est déjà dans ta liste');
      return false;
    }
    FR.friends.push({
      code,
      name: '',
      avatar: '',
      color: hashColor(code),
      addedAt: Date.now()
    });
    saveFriends();
    ensurePresenceConnected();
    subscribeFriend(code);
    renderFriends();
    renderEntryBadges();
    notify('Ami ' + code + ' ajouté !');
    return true;
  }

  function removeFriend(code) {
    code = normCode(code);
    const idx = FR.friends.findIndex(f => f.code === code);
    if (idx < 0) return;
    const removed = FR.friends[idx];
    FR.friends.splice(idx, 1);
    FR.presence.delete(code);
    saveFriends();
    if (FR.client && FR.client.connected) {
      try { FR.client.unsubscribe('zaki/presence/' + code); } catch (e) {}
    }
    renderFriends();
    renderEntryBadges();
    notify((removed.name || removed.code) + ' retiré des amis');
  }

  function inviteFriend(code) {
    code = normCode(code);
    const f = FR.friends.find(x => x.code === code);
    if (!f) return false;
    const live = getFriendLive(f);

    if (!P.code) {
      connectParty(newCode(), true);
    }

    const prof = myProfile();
    const payload = {
      t: 'invite',
      fromId: FR.myCode,
      fromName: prof.name,
      fromAvatar: prof.avatar,
      fromColor: hashColor(FR.myCode + prof.name),
      partyCode: P.code,
      ts: Date.now()
    };

    ensurePresenceConnected();
    if (FR.client && FR.client.connected) {
      try {
        FR.client.publish('zaki/invite/' + code, JSON.stringify(payload), { qos: 1 });
      } catch (e) {}
    } else {
      FR.pendingInvites.push({ toCode: code, payload });
    }
    notify('Invitation envoyée à ' + (live.name || code));
    return true;
  }

  function copyFriendCode() {
    const done = () => notify('Code ami ' + FR.myCode + ' copié !');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(FR.myCode).then(done).catch(done);
    } else {
      done();
    }
  }

  function setActiveTab(tab) {
    P.activeTab = tab === 'friends' ? 'friends' : 'voice';
    renderActiveTabs();
  }

  /* ---------------- Party MQTT helpers ---------------- */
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

  /* ---------------- Party MQTT Connection ---------------- */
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
    P.activeTab = 'voice';
    P.messages = [];
    P.seenMsgIds.clear();
    P.members.clear();
    syncSelfMember();
    addSystemMessage(isHost ? 'Party créée · Code ' + code : 'Connexion à la Party ' + code + '…');
    renderAll();
    publishPresence(false);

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
        if (P.id < o.id) ensurePeerConnection(o.id, true);
        else ensurePeerConnection(o.id, false);
      }
      renderHeader();
      renderMembers();
      renderActiveTabs();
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
    if (window.__zaki && window.__zaki.qAdd) window.__zaki.qAdd('social');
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
    P.activeTab = 'voice';
    P.quickPopOpen = false;
    P.members.clear();
    P.messages = [];
    P.seenMsgIds.clear();
    if (!silent) {
      publishPresence(false);
      notify('Tu as quitté la Party');
      renderAll();
    }
  }

  /* ---------------- UI Controls ---------------- */
  function openParty() {
    P.open = true;
    P.unread = 0;
    P.quickPopOpen = false;
    ensurePresenceConnected();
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

    const netCode = window.__zaki && window.__zaki.NET && window.__zaki.NET.code;
    const salBtn = $('partySalonJoin');
    if (salBtn) {
      salBtn.classList.toggle('hide', !netCode);
      if (netCode) salBtn.textContent = 'PARTY DU SALON (' + netCode + ')';
    }

    renderHeader();
    renderVoiceBanner();
    renderMembers();
    renderFriends();
    renderActiveTabs();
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

  function renderActiveTabs() {
    const tVoice = $('partyTabVoice');
    const tFriends = $('partyTabFriends');
    const vWrap = $('partyVoiceWrap');
    const fWrap = $('partyFriendsActiveWrap');
    const vCnt = $('partyTabVoiceCnt');
    const fCnt = $('partyTabFriendsCnt');
    const fDot = $('partyTabFriendsDot');

    const online = getOnlineFriendsCount();
    if (vCnt) vCnt.textContent = P.members.size + '/' + MAX_MEMBERS;
    if (fCnt) fCnt.textContent = String(online);
    if (fDot) fDot.classList.toggle('hide', online <= 0);

    const isVoice = P.activeTab !== 'friends';
    if (tVoice) {
      tVoice.classList.toggle('on', isVoice);
      tVoice.setAttribute('aria-selected', isVoice ? 'true' : 'false');
    }
    if (tFriends) {
      tFriends.classList.toggle('on', !isVoice);
      tFriends.setAttribute('aria-selected', !isVoice ? 'true' : 'false');
    }
    if (vWrap) vWrap.classList.toggle('hide', !isVoice);
    if (fWrap) fWrap.classList.toggle('hide', isVoice);
  }

  function buildFriendRow(live, compact) {
    const row = document.createElement('div');
    const rowCls = live.status === 'party' ? ' party' : live.status === 'lobby' ? ' on' : live.status === 'race' ? ' race' : ' off';
    row.className = 'pf-row' + rowCls;
    row.dataset.code = live.code;

    const av = document.createElement('div');
    av.className = 'pf-av';
    av.style.background = live.color || '#00d2ff';
    if (live.avatar) {
      const img = document.createElement('img');
      img.src = live.avatar;
      img.alt = '';
      av.appendChild(img);
    } else {
      av.textContent = (live.name || '?')[0].toUpperCase();
    }
    const dot = document.createElement('span');
    dot.className = 'pf-sdot ' + live.status;
    av.appendChild(dot);

    const info = document.createElement('div');
    info.className = 'pf-info';
    const nm = document.createElement('div');
    nm.className = 'pf-name';
    nm.textContent = live.name;
    if (!compact && live.name !== live.code) {
      const ct = document.createElement('span');
      ct.className = 'pf-code-tag';
      ct.textContent = '#' + live.code;
      nm.appendChild(ct);
    }
    const st = document.createElement('div');
    st.className = 'pf-st ' + live.status;
    if (live.status === 'lobby') st.textContent = 'En ligne';
    else if (live.status === 'party') st.textContent = live.partyCode ? 'En Party · ' + live.partyCode : 'En Party';
    else if (live.status === 'race') st.textContent = 'En course';
    else st.textContent = 'Hors ligne';

    info.appendChild(nm);
    info.appendChild(st);

    const acts = document.createElement('div');
    acts.className = 'pf-acts';

    if (live.status === 'party' && live.partyCode && live.partyCode === P.code) {
      const same = document.createElement('span');
      same.className = 'pf-same';
      same.textContent = 'Dans ta Party';
      acts.appendChild(same);
    } else if (live.status === 'party' && live.partyCode) {
      const jBtn = document.createElement('button');
      jBtn.type = 'button';
      jBtn.className = 'pf-btn join';
      jBtn.textContent = 'Rejoindre';
      jBtn.addEventListener('click', () => connectParty(live.partyCode, false));
      acts.appendChild(jBtn);
    } else if (live.status === 'lobby' || live.status === 'race') {
      const iBtn = document.createElement('button');
      iBtn.type = 'button';
      iBtn.className = 'pf-btn inv';
      iBtn.textContent = 'Inviter';
      iBtn.addEventListener('click', () => inviteFriend(live.code));
      acts.appendChild(iBtn);
    }

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'pf-del';
    del.textContent = '✕';
    del.setAttribute('aria-label', 'Retirer ' + live.name);
    del.addEventListener('click', () => removeFriend(live.code));
    acts.appendChild(del);

    row.appendChild(av);
    row.appendChild(info);
    row.appendChild(acts);
    return row;
  }

  function renderFriends() {
    const myCodeEl = $('partyMyFriendCode');
    if (myCodeEl) myCodeEl.textContent = FR.myCode;

    const order = { party: 0, lobby: 1, race: 2, offline: 3 };
    const list = FR.friends.map(getFriendLive).sort((a, b) => {
      const oa = order[a.status] ?? 3;
      const ob = order[b.status] ?? 3;
      if (oa !== ob) return oa - ob;
      return a.name.localeCompare(b.name);
    });

    const online = list.filter(x => x.status !== 'offline').length;
    const pill = $('partyOnlinePill');
    const txt = $('partyOnlineTxt');
    if (pill) pill.classList.toggle('live', online > 0);
    if (txt) txt.textContent = online + ' en ligne';

    const targets = [
      { el: $('partyFriendsLobbyList'), compact: false },
      { el: $('partyFriendsActiveList'), compact: true }
    ];
    for (const t of targets) {
      if (!t.el) continue;
      t.el.textContent = '';
      if (!list.length) {
        const empty = document.createElement('div');
        empty.className = 'pf-empty';
        empty.textContent = 'Partage ton code ami (' + FR.myCode + ') ou ajoute un ami ci-dessus pour voir qui est en ligne !';
        t.el.appendChild(empty);
        continue;
      }
      for (const live of list) {
        t.el.appendChild(buildFriendRow(live, t.compact));
      }
    }

    renderActiveTabs();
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
    const online = getOnlineFriendsCount();
    const btns = [$('bParty'), $('saParty')];
    for (const b of btns) {
      if (!b) continue;
      b.classList.toggle('live', !!P.code);
      if (P.code) {
        b.innerHTML = '<span class="pb-dot"></span>🎙️ Party (' + P.members.size + ')' + (P.unread > 0 ? '<i class="pb-badge">' + (P.unread > 9 ? '9+' : P.unread) + '</i>' : '');
      } else if (online > 0) {
        b.innerHTML = '🎙️ Party<span class="pb-online" aria-label="' + online + ' ami en ligne"><i class="pbo-dot"></i>' + (online > 9 ? '9+' : online) + '</span>';
      } else {
        b.textContent = '🎙️ Party';
      }
    }
  }

  /* ---------------- Wiring ---------------- */
  function wireFriendInput(inputId, btnId) {
    const inp = $(inputId);
    const btn = $(btnId);
    const submit = () => {
      if (!inp) return;
      if (addFriend(inp.value)) inp.value = '';
    };
    if (btn) btn.addEventListener('click', submit);
    if (inp) {
      inp.addEventListener('input', () => {
        inp.value = normCode(inp.value);
      });
      inp.addEventListener('keydown', ev => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          submit();
        }
      });
    }
  }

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
    bind('partyCopyFriendBtn', copyFriendCode);
    bind('partyTabVoice', () => setActiveTab('voice'));
    bind('partyTabFriends', () => setActiveTab('friends'));
    bind('partyInvJoin', acceptCurrentInvite);
    bind('partyInvIgnore', dismissInviteBanner);
    bind('partyMicBtn', toggleMute);
    bind('partySndBtn', toggleDeafen);
    bind('partyLeaveBtn', () => leaveParty(false));
    bind('partyMicRetry', () => initMic());

    wireFriendInput('partyFriendInput', 'partyAddFriendBtn');
    wireFriendInput('partyFriendInputActive', 'partyAddFriendBtnActive');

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

    // Quick-chat chips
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

    // Keep HUD & presence synced when game transitions between lobby, race and party
    setInterval(() => {
      if (P.code && !P.open) renderHud();
      if (FR.connected) {
        const st = getMyStatus();
        const prof = myProfile();
        const sig = st.status + '|' + st.partyCode + '|' + prof.name;
        if (sig !== FR.lastSig) publishPresence(false);
      }
    }, 500);

    window.addEventListener('beforeunload', () => {
      if (P.code && P.client) pub('state', { t: 'leave', id: P.id }, 0);
      if (FR.connected && FR.client) publishPresence(true);
    });

    renderAll();

    // Auto-connect presence if player already has saved friends
    if (FR.friends.length > 0) {
      ensurePresenceConnected();
    }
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
    setActiveTab,
    addFriend,
    removeFriend,
    inviteFriend,
    receiveInvite: inv => onInviteMsg(Object.assign({ t: 'invite', ts: Date.now() }, inv)),
    ensurePresence: ensurePresenceConnected,
    publishPresence: () => publishPresence(false),
    setSpeaking: (peerId, val) => {
      const m = P.members.get(peerId || P.id);
      if (m) {
        m.speaking = !!val;
        if (!peerId || peerId === P.id) P.speaking = !!val;
        renderMembers();
        renderHud();
      }
    },
    get friendCode() { return FR.myCode; },
    get friends() { return FR.friends.map(getFriendLive); },
    get onlineCount() { return getOnlineFriendsCount(); },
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
        activeTab: P.activeTab,
        friendCode: FR.myCode,
        presenceConnected: FR.connected,
        onlineCount: getOnlineFriendsCount(),
        friends: FR.friends.map(getFriendLive),
        currentInvite: FR.currentInvite,
        members: Array.from(P.members.values()),
        messages: P.messages
      };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireUI);
  else wireUI();
})();
