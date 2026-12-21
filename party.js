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
  const T = (k, v) => (window.__zakiI18n ? window.__zakiI18n.t(k, v) : k);
  const getQuickChats = () => [T('p_q0'), T('p_q1'), T('p_q2'), T('p_q3'), T('p_q4')];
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
    quickPopOpen: false,
    e2ee: {
      supported: typeof crypto !== 'undefined' && !!crypto.subtle,
      ready: false,
      keyPair: null,
      pubJwk: null,
      roomKey: null,
      roomKeyRaw: null,
      safetyCode: '',
      peerPubs: new Map(),
      keySentTo: new Set(),
      pendingOut: [],
      pendingIn: [],
      lastWirePayload: null,
      popoverOpen: false
    }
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
    if (sub) sub.textContent = '🔒 Code ' + inv.partyCode + ' · Vocal & Chat chiffrés';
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
      e2ee: P.e2ee.supported ? 1 : 0,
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

  /* ---------------- WebCrypto E2EE (ECDH P-256 + HKDF-SHA256 + AES-256-GCM) ---------------- */
  const HAS_CRYPTO = typeof crypto !== 'undefined' && !!crypto.subtle;
  const TE = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
  const TD = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;

  function b64Enc(u8) {
    let bin = '';
    for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    return btoa(bin);
  }

  function b64Dec(str) {
    const bin = atob(String(str || ''));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function resetE2EE() {
    P.e2ee.supported = HAS_CRYPTO;
    P.e2ee.ready = false;
    P.e2ee.keyPair = null;
    P.e2ee.pubJwk = null;
    P.e2ee.roomKey = null;
    P.e2ee.roomKeyRaw = null;
    P.e2ee.safetyCode = '';
    P.e2ee.peerPubs.clear();
    P.e2ee.keySentTo.clear();
    P.e2ee.pendingOut = [];
    P.e2ee.pendingIn = [];
    P.e2ee.lastWirePayload = null;
    P.e2ee.popoverOpen = false;
  }

  async function computeSafetyCode(rawBytes) {
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', rawBytes));
    const groups = [];
    for (let i = 0; i < 4; i++) {
      const val = ((hash[i * 2] << 8) | hash[i * 2 + 1]) % 10000;
      groups.push(String(val).padStart(4, '0'));
    }
    return groups.join(' ');
  }

  async function derivePairwiseWrapKey(privKey, peerPubJwk, roomCode) {
    const peerPub = await crypto.subtle.importKey(
      'jwk',
      peerPubJwk,
      { name: 'ECDH', namedCurve: 'P-256' },
      false,
      []
    );
    const sharedBits = await crypto.subtle.deriveBits(
      { name: 'ECDH', public: peerPub },
      privKey,
      256
    );
    const hkdfKey = await crypto.subtle.importKey('raw', sharedBits, 'HKDF', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      {
        name: 'HKDF',
        hash: 'SHA-256',
        salt: TE.encode('zaki-party-e2ee-v1:' + roomCode),
        info: TE.encode('room-key-wrap')
      },
      hkdfKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  function shouldDistributeKey() {
    if (!P.e2ee.ready) return false;
    if (P.isHost) return true;
    for (const m of P.members.values()) {
      if (m.host) return false;
    }
    return true;
  }

  async function sendWrappedRoomKey(peerId, peerPubJwk) {
    if (!HAS_CRYPTO || !P.e2ee.ready || !P.e2ee.roomKeyRaw || !P.e2ee.keyPair || !peerPubJwk || !P.code) return;
    const code = P.code;
    try {
      const wrapKey = await derivePairwiseWrapKey(P.e2ee.keyPair.privateKey, peerPubJwk, code);
      if (P.code !== code) return;
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, wrapKey, P.e2ee.roomKeyRaw);
      if (P.code !== code) return;
      P.e2ee.keySentTo.add(peerId);
      pub('sig', {
        t: 'key',
        from: P.id,
        to: peerId,
        pub: P.e2ee.pubJwk,
        iv: b64Enc(iv),
        wk: b64Enc(new Uint8Array(ct))
      }, 1);
    } catch (e) {}
  }

  async function receiveWrappedRoomKey(msg) {
    if (!HAS_CRYPTO || !msg || !msg.pub || !msg.iv || !msg.wk || !P.code) return;
    const code = P.code;
    // Wait briefly if our own ECDH keypair is still initializing
    if (!P.e2ee.keyPair) {
      for (let i = 0; i < 20 && !P.e2ee.keyPair && P.code === code; i++) {
        await new Promise(r => setTimeout(r, 30));
      }
    }
    if (!P.e2ee.keyPair || P.code !== code) return;
    if (P.e2ee.ready) return;
    try {
      const wrapKey = await derivePairwiseWrapKey(P.e2ee.keyPair.privateKey, msg.pub, code);
      if (P.code !== code) return;
      const rawBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: b64Dec(msg.iv) },
        wrapKey,
        b64Dec(msg.wk)
      );
      if (P.code !== code) return;
      const raw = new Uint8Array(rawBuf);
      const roomKey = await crypto.subtle.importKey(
        'raw',
        raw,
        { name: 'AES-GCM', length: 256 },
        true,
        ['encrypt', 'decrypt']
      );
      const safetyCode = await computeSafetyCode(raw);
      if (P.code !== code) return;
      P.e2ee.roomKey = roomKey;
      P.e2ee.roomKeyRaw = raw;
      P.e2ee.safetyCode = safetyCode;
      P.e2ee.ready = true;
      renderHeader();
      broadcastState('hb');
      await flushE2EEQueues();
    } catch (e) {}
  }

  async function initE2EE(code, isHost) {
    if (!HAS_CRYPTO) {
      P.e2ee.supported = false;
      P.e2ee.ready = false;
      renderHeader();
      return;
    }
    try {
      const kp = await crypto.subtle.generateKey(
        { name: 'ECDH', namedCurve: 'P-256' },
        true,
        ['deriveBits']
      );
      if (P.code !== code) return;
      const fullJwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
      if (P.code !== code) return;
      P.e2ee.keyPair = kp;
      P.e2ee.pubJwk = { kty: fullJwk.kty, crv: fullJwk.crv, x: fullJwk.x, y: fullJwk.y };

      if (isHost) {
        const roomKey = await crypto.subtle.generateKey(
          { name: 'AES-GCM', length: 256 },
          true,
          ['encrypt', 'decrypt']
        );
        if (P.code !== code) return;
        const raw = new Uint8Array(await crypto.subtle.exportKey('raw', roomKey));
        const safetyCode = await computeSafetyCode(raw);
        if (P.code !== code) return;
        P.e2ee.roomKey = roomKey;
        P.e2ee.roomKeyRaw = raw;
        P.e2ee.safetyCode = safetyCode;
        P.e2ee.ready = true;
      }

      renderHeader();
      if (P.connected && P.code === code) {
        broadcastState('join');
      }
      if (P.e2ee.ready) {
        for (const [peerId, peerPub] of P.e2ee.peerPubs.entries()) {
          if (!P.e2ee.keySentTo.has(peerId)) {
            sendWrappedRoomKey(peerId, peerPub);
          }
        }
        await flushE2EEQueues();
      }
    } catch (e) {
      P.e2ee.supported = false;
      P.e2ee.ready = false;
      renderHeader();
    }
  }

  async function encryptAndPublishChat(msg) {
    if (!HAS_CRYPTO || !P.e2ee.ready || !P.e2ee.roomKey || !P.code) return;
    const code = P.code;
    try {
      const inner = {
        mid: msg.mid,
        name: msg.name,
        color: msg.color,
        text: msg.text,
        quick: !!msg.quick
      };
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ctBuf = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        P.e2ee.roomKey,
        TE.encode(JSON.stringify(inner))
      );
      if (P.code !== code) return;
      const wire = {
        e2ee: 1,
        iv: b64Enc(iv),
        ct: b64Enc(new Uint8Array(ctBuf)),
        from: P.id,
        ts: msg.ts
      };
      P.e2ee.lastWirePayload = wire;
      pub('chat', wire, 1);
    } catch (e) {}
  }

  async function decryptAndAppendChat(wire) {
    if (!HAS_CRYPTO || !P.e2ee.ready || !P.e2ee.roomKey || !wire || !wire.iv || !wire.ct) return;
    const code = P.code;
    try {
      const ptBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: b64Dec(wire.iv) },
        P.e2ee.roomKey,
        b64Dec(wire.ct)
      );
      if (P.code !== code) return;
      const inner = JSON.parse(TD.decode(ptBuf));
      if (!inner || !inner.mid || !inner.text) return;
      appendChatMsg({
        mid: inner.mid,
        from: wire.from,
        name: inner.name,
        color: inner.color,
        text: inner.text,
        ts: wire.ts || Date.now(),
        quick: !!inner.quick
      });
    } catch (e) {}
  }

  async function flushE2EEQueues() {
    if (!P.e2ee.ready) return;
    const out = P.e2ee.pendingOut.splice(0, P.e2ee.pendingOut.length);
    for (const m of out) {
      await encryptAndPublishChat(m);
    }
    const inc = P.e2ee.pendingIn.splice(0, P.e2ee.pendingIn.length);
    for (const w of inc) {
      await decryptAndAppendChat(w);
    }
  }

  function toggleE2eePopover(force) {
    if (!P.code) {
      P.e2ee.popoverOpen = false;
    } else if (typeof force === 'boolean') {
      P.e2ee.popoverOpen = force;
    } else {
      P.e2ee.popoverOpen = !P.e2ee.popoverOpen;
    }
    renderHeader();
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
    } else if (msg.t === 'key') {
      await receiveWrappedRoomKey(msg);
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
      joinedAt: me.joinedAt,
      pub: P.e2ee.pubJwk || null,
      hasKey: !!P.e2ee.ready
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
    resetE2EE();
    P.members.clear();
    resetE2EE();
    syncSelfMember();
    addSystemMessage(isHost ? '🔒 Party chiffrée créée · Code ' + code : '🔒 Connexion chiffrée à la Party ' + code + '…');
    initE2EE(code, !!isHost);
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
        P.e2ee.peerPubs.delete(o.id);
        P.e2ee.keySentTo.delete(o.id);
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
      if (o.pub && o.pub.kty === 'EC' && o.pub.x && o.pub.y) {
        P.e2ee.peerPubs.set(o.id, o.pub);
        if (shouldDistributeKey() && (o.hasKey === false || !P.e2ee.keySentTo.has(o.id))) {
          sendWrappedRoomKey(o.id, o.pub);
        }
      }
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

  function appendChatMsg(o) {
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

  function onChatMsg(o) {
    if (!o) return;
    if (o.e2ee === 1 && o.iv && o.ct) {
      P.e2ee.lastWirePayload = o;
      if (o.from === P.id) return;
      if (!P.e2ee.ready || !P.e2ee.roomKey) {
        if (P.e2ee.pendingIn.length < 40) P.e2ee.pendingIn.push(o);
        return;
      }
      decryptAndAppendChat(o);
      return;
    }
    // Fallback plaintext only when WebCrypto is unavailable (non-HTTPS LAN)
    if (!HAS_CRYPTO && o.text && o.mid) {
      appendChatMsg(o);
    }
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
    appendChatMsg(msg);
    if (HAS_CRYPTO) {
      if (P.e2ee.ready && P.e2ee.roomKey) {
        encryptAndPublishChat(msg);
      } else {
        P.e2ee.pendingOut.push(msg);
      }
    } else {
      pub('chat', msg, 1);
    }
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
    P.e2ee.popoverOpen = false;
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
      statusEl.textContent = P.connected ? T('p_online') : P.connecting ? T('p_connecting') : T('p_ready');
    }

    const e2eeBtn = $('partyE2eeBtn');
    const e2eePop = $('partyE2eePop');
    const e2eeCode = $('partyE2eeCode');
    const e2eeProto = $('partyE2eeMsgProto');
    const e2eeHint = $('partyE2eeHint');
    const chatSub = $('partyChatSub');

    if (e2eeBtn) {
      e2eeBtn.classList.toggle('hide', !P.code);
      if (P.code) {
        if (!P.e2ee.supported) {
          e2eeBtn.className = 'p-e2ee-pill warn';
          e2eeBtn.textContent = '🔓 HTTPS requis';
        } else if (P.e2ee.ready) {
          e2eeBtn.className = 'p-e2ee-pill';
          e2eeBtn.textContent = T('p_e2ee_pill');
        } else {
          e2eeBtn.className = 'p-e2ee-pill wait';
          e2eeBtn.textContent = '🔒 Clé…';
        }
        e2eeBtn.setAttribute('aria-expanded', P.e2ee.popoverOpen ? 'true' : 'false');
      }
    }
    if (e2eePop) {
      e2eePop.classList.toggle('hide', !P.code || !P.e2ee.popoverOpen);
    }
    if (e2eeCode) {
      e2eeCode.textContent = P.e2ee.ready && P.e2ee.safetyCode
        ? P.e2ee.safetyCode
        : (P.e2ee.supported ? 'Échange de clé…' : 'Indisponible hors HTTPS');
    }
    if (e2eeProto) {
      e2eeProto.textContent = P.e2ee.supported ? 'AES-256-GCM + ECDH P-256' : 'Non chiffré (HTTP local)';
    }
    if (e2eeHint) {
      e2eeHint.textContent = P.e2ee.supported
        ? 'Identique chez tous les membres de cette Party'
        : 'Ouvre Zaki en HTTPS pour activer AES-256-GCM';
    }
    if (chatSub) {
      chatSub.textContent = P.e2ee.supported ? T('p_chat_e2ee') : T('p_chat_local');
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
    if (live.status === 'lobby') st.textContent = T('p_online');
    else if (live.status === 'party') st.textContent = live.partyCode ? 'En Party · ' + live.partyCode : 'En Party';
    else if (live.status === 'race') st.textContent = 'En course';
    else st.textContent = T('p_offline');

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
      jBtn.textContent = T('p_inv_join');
      jBtn.addEventListener('click', () => connectParty(live.partyCode, false));
      acts.appendChild(jBtn);
    } else if (live.status === 'lobby' || live.status === 'race') {
      const iBtn = document.createElement('button');
      iBtn.type = 'button';
      iBtn.className = 'pf-btn inv';
      iBtn.textContent = T('p_invite');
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
    if (txt) txt.textContent = T('p_online_cnt', { n: online });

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
        empty.textContent = T('p_friends_empty', { code: FR.myCode });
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

  function isGameMusicMuted() {
    if (window.__zakiMusic && typeof window.__zakiMusic.isMuted === 'function') return window.__zakiMusic.isMuted();
    try { const s = JSON.parse(localStorage.getItem('zaki_set') || '{}'); return typeof s.mus === 'number' && s.mus <= 0; } catch (e) { return false; }
  }

  function toggleGameMusic() {
    if (window.__zakiMusic && typeof window.__zakiMusic.toggle === 'function') {
      const muted = window.__zakiMusic.toggle();
      if (typeof toast === 'function') toast(muted ? T('p_mus_toast_off') : T('p_mus_toast_on'));
    }
    renderControls();
    renderHud();
  }

  function renderControls() {
    const micBtn = $('partyMicBtn');
    const sndBtn = $('partySndBtn');
    const musBtn = $('partyMusicBtn');
    if (micBtn) {
      const micOff = P.muted || P.micState !== 'ready';
      micBtn.className = 'p-ctrl ' + (micOff ? 'off' : 'on');
      micBtn.innerHTML = micOff ? '🔇 <span>' + T('p_mic_off') + '</span>' : '🎙️ <span>' + T('p_mic_on') + '</span>';
    }
    if (sndBtn) {
      sndBtn.className = 'p-ctrl ' + (P.deafened ? 'off' : 'blue');
      sndBtn.innerHTML = P.deafened ? '🔇 <span>' + T('p_snd_off') + '</span>' : '🔊 <span>' + T('p_snd_on') + '</span>';
    }
    if (musBtn) {
      const musOff = isGameMusicMuted();
      musBtn.className = 'p-ctrl ' + (musOff ? 'off' : 'mus');
      musBtn.innerHTML = (musOff ? '<svg class="pmus-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><circle cx="6" cy="18" r="3" fill="#fff" opacity=".55"/><circle cx="18" cy="16" r="3" fill="#fff" opacity=".55"/><line x1="3" y1="3" x2="21" y2="21" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>' : '<svg class="pmus-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="18" cy="16" r="3" fill="#fff"/></svg>') + '<span>' + (musOff ? T('p_mus_off') : T('p_mus_on')) + '</span>';
      musBtn.setAttribute('aria-pressed', musOff ? 'true' : 'false');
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
    const musHudBtn = $('partyHudMusic');
    if (musHudBtn) {
      const musOff = isGameMusicMuted();
      musHudBtn.className = 'ph-btn ' + (musOff ? 'off' : 'mus');
      musHudBtn.innerHTML = musOff ? '<svg class="pmus-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><circle cx="6" cy="18" r="3" fill="#fff" opacity=".55"/><circle cx="18" cy="16" r="3" fill="#fff" opacity=".55"/><line x1="3" y1="3" x2="21" y2="21" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>' : '<svg class="pmus-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="18" cy="16" r="3" fill="#fff"/></svg>';
      musHudBtn.setAttribute('aria-label', musOff ? T('p_mus_aria_on') : T('p_mus_aria_off'));
      musHudBtn.setAttribute('aria-pressed', musOff ? 'true' : 'false');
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
        b.innerHTML = '<span class="pb-dot"></span>' + T('lb_party') + ' (' + P.members.size + ')' + (P.unread > 0 ? '<i class="pb-badge">' + (P.unread > 9 ? '9+' : P.unread) + '</i>' : '');
      } else if (online > 0) {
        b.innerHTML = T('lb_party') + '<span class="pb-online" aria-label="' + T('p_online_cnt', { n: online }) + '"><i class="pbo-dot"></i>' + (online > 9 ? '9+' : online) + '</span>';
      } else {
        b.textContent = T('lb_party');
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
    bind('partyMusicBtn', toggleGameMusic);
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
    for (const label of getQuickChats()) {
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
    bind('partyHudMusic', ev => { ev.stopPropagation(); toggleGameMusic(); });
    window.addEventListener('zaki:musicchange', () => { renderControls(); renderHud(); });
    bind('partyHudQuick', ev => {
      ev.stopPropagation();
      P.quickPopOpen = !P.quickPopOpen;
      renderHud();
    });

    // E2EE badge & popover
    bind('partyE2eeBtn', ev => {
      ev.stopPropagation();
      toggleE2eePopover();
    });
    bind('partyE2eeClose', ev => {
      ev.stopPropagation();
      toggleE2eePopover(false);
    });
    const card = $('partyCard');
    if (card) {
      card.addEventListener('click', ev => {
        if (!P.e2ee.popoverOpen) return;
        const pop = $('partyE2eePop');
        const btn = $('partyE2eeBtn');
        if (pop && !pop.contains(ev.target) && (!btn || !btn.contains(ev.target))) {
          toggleE2eePopover(false);
        }
      });
    }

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
  if (window.__zakiI18n) {
    window.__zakiI18n.onChange(() => {
      try {
        const chips = $('partyQuickChips');
        if (chips) {
          const btns = chips.querySelectorAll('button');
          const qs = getQuickChats();
          btns.forEach((b, i) => { if (qs[i]) b.textContent = qs[i]; });
        }
        renderAll();
      } catch (e) {}
    });
  }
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
    toggleE2eePopover,
    get isE2EE() { return !!(P.e2ee.supported && P.e2ee.ready); },
    get safetyCode() { return P.e2ee.safetyCode; },
    get lastWirePayload() { return P.e2ee.lastWirePayload; },
    get e2ee() {
      return {
        supported: P.e2ee.supported,
        ready: P.e2ee.ready,
        isE2EE: !!(P.e2ee.supported && P.e2ee.ready),
        safetyCode: P.e2ee.safetyCode,
        popoverOpen: P.e2ee.popoverOpen,
        lastWirePayload: P.e2ee.lastWirePayload
      };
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
        messages: P.messages,
        e2ee: {
          supported: P.e2ee.supported,
          ready: P.e2ee.ready,
          isE2EE: !!(P.e2ee.supported && P.e2ee.ready),
          safetyCode: P.e2ee.safetyCode,
          popoverOpen: P.e2ee.popoverOpen,
          lastWirePayload: P.e2ee.lastWirePayload
        }
      };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireUI);
  else wireUI();
})();
