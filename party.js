/* Zaki — Salon de conversation « PARTY » (Vocal WebRTC + Chat écrit MQTT + Amis en ligne) */
(() => {
  const MAX_MEMBERS = 6;
  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun.cloudflare.com:3478' },
    { urls: 'stun:openrelay.metered.ca:80' },
    {
      urls: [
        'turn:openrelay.metered.ca:80',
        'turn:openrelay.metered.ca:80?transport=tcp',
        'turn:openrelay.metered.ca:443',
        'turn:openrelay.metered.ca:443?transport=tcp',
        'turns:openrelay.metered.ca:443?transport=tcp'
      ],
      username: 'openrelayproject',
      credential: 'openrelayproject'
    }
  ];
  const RTC_CONFIG = {
    iceServers: ICE_SERVERS,
    bundlePolicy: 'max-bundle',
    rtcpMuxPolicy: 'require',
    iceCandidatePoolSize: 4
  };
  const QUICK_CHATS = ['Prêt !', 'Bien joué !', 'GG !', 'Attends !', 'On relance ?'];
  const COLORS = ['#00d2ff', '#ff5ec4', '#ffd23f', '#38ef7d', '#ff8a1e', '#b47cff'];
  const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const LS_FRIEND_ID = 'zaki_friend_id';
  const LS_FRIENDS = 'zaki_friends_v1';
  const PRESENCE_HB_MS = 8000;
  const PRESENCE_TTL_MS = 22000;
  const INVITE_TTL_MS = 15000;
  const LS_SPEAKER = 'zaki_party_speaker_v1';
  const LS_BLOCKED = 'zaki_party_blocked_v1';
  const LS_REPORTS = 'zaki_party_reports_v1';
  const REPORT_MAIL = 'zakbhs30@outlook.fr';
  const LS_CALL_RECENTS = 'zaki_call_recents_v1';
  const LS_PUSH_TOKEN = 'zaki_push_token_v1';
  const CALL_TIMEOUT_MS = 30000;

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
    gameRoom: '',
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
    playCtx: null,
    relayProc: null,
    relayGain: null,
    relaySrc: null,
    relayBuf: [],
    relaySeq: 0,
    relayHangUntil: 0,
    analyser: null,
    micState: 'idle', // idle | requesting | ready | denied
    muted: false,
    deafened: false,
    speakerphone: (() => { try { return localStorage.getItem(LS_SPEAKER) !== '0'; } catch (e) { return true; } })(),
    relayMasterGain: null,
    speaking: false,
    unread: 0,
    activeTab: 'voice', // 'voice' | 'friends'
    members: new Map(),
    pcs: new Map(),
    peerMeta: new Map(),
    audios: new Map(),
    audioPool: [],
    audioBlocked: false,
    audioUnlocked: false,
    messages: [],
    seenMsgIds: new Set(),
    quickPopOpen: false,
    e2ee: {
      supported: typeof crypto !== 'undefined' && !!crypto.subtle,
      ready: false,
      epoch: 0,
      rekeyCount: 0,
      ratchetStep: 0,
      topicHash: '',
      keyPair: null,
      pubJwk: null,
      roomKeyRaw: null,
      voiceKey: null,
      voiceKeyEp: 0,
      sendChain: null,
      recvChains: new Map(),
      sendLock: Promise.resolve(),
      recvLocks: new Map(),
      rekeyLock: Promise.resolve(),
      safetyCode: '',
      peerPubs: new Map(),
      keySentTo: new Map(),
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

  /* ---------------- Block / Report (App Store UGC) ---------------- */
  function loadBlocked() {
    try {
      const raw = localStorage.getItem(LS_BLOCKED);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      const out = [];
      const seen = new Set();
      for (const item of arr) {
        if (!item) continue;
        const friendCode = normCode(item.friendCode);
        const id = String(item.id || '').slice(0, 40);
        const key = friendCode || id;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        out.push({
          id,
          friendCode,
          name: String(item.name || '').slice(0, 18),
          avatar: String(item.avatar || ''),
          color: String(item.color || hashColor(key)),
          preMuted: !!item.preMuted,
          blockedAt: Number(item.blockedAt) || Date.now()
        });
      }
      return out;
    } catch (e) {
      return [];
    }
  }

  function saveBlocked() {
    try { localStorage.setItem(LS_BLOCKED, JSON.stringify(BL.list)); } catch (e) {}
  }

  const BL = { list: loadBlocked() };

  function findBlocked(info) {
    if (!info) return null;
    const friendCode = normCode(info.friendCode);
    const id = String(info.id || info.from || '');
    for (const b of BL.list) {
      if (friendCode && b.friendCode && friendCode === b.friendCode) return b;
      if (id && b.id && id === b.id) return b;
    }
    return null;
  }

  function isBlockedIdentity(info) {
    return !!findBlocked(info);
  }

  function isMemberBlocked(m) {
    return !!(m && m.id !== P.id && isBlockedIdentity(m));
  }

  function isPeerBlocked(peerId) {
    if (!peerId || peerId === P.id) return false;
    const m = P.members.get(peerId);
    if (m) return isMemberBlocked(m);
    return isBlockedIdentity({ id: peerId });
  }

  function isFriendBlocked(code) {
    code = normCode(code);
    return !!(code && isBlockedIdentity({ friendCode: code }));
  }

  function rememberBlockedSession(info) {
    const rec = findBlocked(info);
    if (!rec) return;
    const id = String((info && (info.id || info.from)) || '');
    const friendCode = normCode(info && info.friendCode);
    let dirty = false;
    if (id && rec.id !== id) { rec.id = id; dirty = true; }
    if (friendCode && rec.friendCode !== friendCode) { rec.friendCode = friendCode; dirty = true; }
    if (info && info.name && rec.name !== info.name) { rec.name = String(info.name).slice(0, 18); dirty = true; }
    if (dirty) saveBlocked();
  }

  function setPeerAudioEnabled(peerId, enabled) {
    const au = P.audios.get(peerId);
    if (au) {
      try {
        if (au.srcObject && au.srcObject.getAudioTracks) {
          au.srcObject.getAudioTracks().forEach(t => { t.enabled = !!enabled; });
        }
      } catch (e) {}
    }
    const pc = P.pcs.get(peerId);
    if (pc && pc.getReceivers) {
      try {
        pc.getReceivers().forEach(r => {
          if (r.track && r.track.kind === 'audio') r.track.enabled = !!enabled;
        });
      } catch (e) {}
    }
  }

  function applyBlockToPeer(peerId) {
    const m = P.members.get(peerId);
    if (m) m.localMuted = true;
    setPeerAudioEnabled(peerId, false);
    applyRemoteAudioState(peerId);
  }

  function applyUnblockToPeer(peerId, restoreMuted) {
    const m = P.members.get(peerId);
    if (m) m.localMuted = !!restoreMuted;
    setPeerAudioEnabled(peerId, !restoreMuted);
    applyRemoteAudioState(peerId);
  }

  function refreshBlockedEffects() {
    for (const m of P.members.values()) {
      if (m.id === P.id) continue;
      if (isMemberBlocked(m)) applyBlockToPeer(m.id);
    }
    renderMembers();
    renderMessages(false);
    renderFriends();
    renderHud();
  }

  function hideModOverlay() {
    const ov = $('partyModOverlay');
    if (ov) {
      ov.classList.add('hide');
      ov.textContent = '';
    }
  }

  function showModOverlay(build) {
    const ov = $('partyModOverlay');
    if (!ov) return;
    ov.textContent = '';
    const card = document.createElement('div');
    card.className = 'pmod-card';
    build(card);
    ov.appendChild(card);
    ov.classList.remove('hide');
  }

  function openBlockedList() {
    showModOverlay(card => {
      const h = document.createElement('h3');
      h.id = 'partyModTitle';
      h.textContent = T('p_blocked_h');
      card.appendChild(h);
      const list = document.createElement('div');
      list.className = 'pmod-list';
      if (!BL.list.length) {
        const empty = document.createElement('p');
        empty.textContent = T('p_blocked_empty');
        card.appendChild(empty);
      } else {
        for (const b of BL.list) {
          const row = document.createElement('div');
          row.className = 'pmod-item';
          const nm = document.createElement('b');
          nm.textContent = b.name || b.friendCode || b.id;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pmod-btn ok';
          btn.textContent = T('p_unblock');
          btn.addEventListener('click', () => {
            unblockPlayer(b);
            openBlockedList();
          });
          row.appendChild(nm);
          row.appendChild(btn);
          list.appendChild(row);
        }
        card.appendChild(list);
      }
      const acts = document.createElement('div');
      acts.className = 'pmod-acts';
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'pmod-btn no';
      close.textContent = T('p_mod_cancel');
      close.addEventListener('click', hideModOverlay);
      acts.appendChild(close);
      card.appendChild(acts);
    });
  }

  function confirmBlock(info) {
    if (!info || info.id === P.id) {
      notify(T('p_block_self'));
      return;
    }
    const name = String(info.name || T('p_call_unknown')).slice(0, 18);
    showModOverlay(card => {
      const h = document.createElement('h3');
      h.id = 'partyModTitle';
      h.textContent = T('p_block');
      const p = document.createElement('p');
      p.textContent = T('p_block_confirm', { name });
      const acts = document.createElement('div');
      acts.className = 'pmod-acts';
      const no = document.createElement('button');
      no.type = 'button';
      no.className = 'pmod-btn no';
      no.textContent = T('p_mod_cancel');
      no.addEventListener('click', hideModOverlay);
      const ok = document.createElement('button');
      ok.type = 'button';
      ok.className = 'pmod-btn bad';
      ok.textContent = T('p_mod_confirm');
      ok.addEventListener('click', () => {
        blockPlayer(info);
        hideModOverlay();
      });
      acts.appendChild(no);
      acts.appendChild(ok);
      card.appendChild(h);
      card.appendChild(p);
      card.appendChild(acts);
    });
  }

  function blockPlayer(info) {
    if (!info) return false;
    const id = String(info.id || info.from || '');
    if (id && id === P.id) {
      notify(T('p_block_self'));
      return false;
    }
    const member = id ? P.members.get(id) : null;
    const friendCode = normCode(info.friendCode || (member && member.friendCode));
    const name = String(info.name || (member && member.name) || '').slice(0, 18);
    if (isBlockedIdentity({ id, friendCode })) {
      refreshBlockedEffects();
      return true;
    }
    BL.list.push({
      id,
      friendCode,
      name,
      avatar: String(info.avatar || (member && member.avatar) || ''),
      color: String(info.color || (member && member.color) || hashColor(friendCode || id || name)),
      preMuted: !!(member && member.localMuted),
      blockedAt: Date.now()
    });
    saveBlocked();
    if (id) applyBlockToPeer(id);
    if (friendCode) {
      const idx = FR.friends.findIndex(f => f.code === friendCode);
      if (idx >= 0) {
        FR.friends.splice(idx, 1);
        FR.presence.delete(friendCode);
        saveFriends();
        if (FR.client && FR.client.connected) {
          try { FR.client.unsubscribe('zaki/presence/' + friendCode); } catch (e) {}
        }
      }
    }
    if (FR.currentInvite && isFriendBlocked(FR.currentInvite.fromId)) dismissInviteBanner();
    refreshBlockedEffects();
    notify(T('p_block_ok', { name: name || friendCode || id }));
    return true;
  }

  function unblockPlayer(info) {
    const rec = findBlocked(info) || info;
    if (!rec) return;
    const restoreMuted = !!rec.preMuted;
    BL.list = BL.list.filter(b => b !== rec && !(rec.friendCode && b.friendCode === rec.friendCode) && !(rec.id && b.id === rec.id));
    saveBlocked();
    for (const m of P.members.values()) {
      if (m.id !== P.id && ((rec.id && m.id === rec.id) || (rec.friendCode && m.friendCode === rec.friendCode))) {
        applyUnblockToPeer(m.id, restoreMuted);
      }
    }
    refreshBlockedEffects();
    notify(T('p_unblock_ok', { name: rec.name || rec.friendCode || rec.id }));
  }

  function loadReports() {
    try {
      const raw = localStorage.getItem(LS_REPORTS);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveReport(entry) {
    const list = loadReports();
    list.push(entry);
    while (list.length > 50) list.shift();
    try { localStorage.setItem(LS_REPORTS, JSON.stringify(list)); } catch (e) {}
  }

  function openReportMail(entry) {
    const reasonLabel = T('p_report_' + (entry.reason || 'other'));
    const subject = 'Zaki Party — ' + T('p_report') + ' — ' + (entry.targetName || '');
    const body = [
      T('tx_report'),
      T('tx_rep_date') + ': ' + new Date(entry.ts).toISOString(),
      T('tx_rep_room') + ': ' + (entry.partyCode || ''),
      T('tx_player') + ': ' + (entry.targetName || ''),
      T('tx_rep_session') + ': ' + (entry.targetId || ''),
      T('tx_rep_friend') + ': ' + (entry.targetFriendCode || ''),
      T('tx_rep_reason') + ': ' + reasonLabel,
      T('tx_rep_comment') + ': ' + (entry.comment || ''),
      T('tx_message') + ': ' + (entry.messageText || '')
    ].join('\n');
    const href = 'mailto:' + REPORT_MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    try {
      const a = document.createElement('a');
      a.href = href;
      a.rel = 'noopener';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      try { window.location.href = href; } catch (e2) {}
    }
  }

  function openReport(info) {
    if (!info || info.id === P.id) return;
    const member = info.id ? P.members.get(info.id) : null;
    const name = String(info.name || (member && member.name) || T('p_call_unknown')).slice(0, 18);
    const reasons = [
      ['lang', 'p_report_lang'],
      ['harass', 'p_report_harass'],
      ['spam', 'p_report_spam'],
      ['cheat', 'p_report_cheat'],
      ['other', 'p_report_other']
    ];
    showModOverlay(card => {
      const h = document.createElement('h3');
      h.id = 'partyModTitle';
      h.textContent = T('p_report_h', { name });
      const lbl = document.createElement('p');
      lbl.textContent = T('p_report_reason');
      const box = document.createElement('div');
      box.className = 'pmod-reasons';
      let chosen = '';
      for (const [val, key] of reasons) {
        const lab = document.createElement('label');
        lab.className = 'pmod-reason';
        const inp = document.createElement('input');
        inp.type = 'radio';
        inp.name = 'partyReportReason';
        inp.value = val;
        inp.addEventListener('change', () => { chosen = val; });
        const sp = document.createElement('span');
        sp.textContent = T(key);
        lab.appendChild(inp);
        lab.appendChild(sp);
        box.appendChild(lab);
      }
      const ta = document.createElement('textarea');
      ta.maxLength = 200;
      ta.placeholder = T('p_report_comment');
      ta.setAttribute('aria-label', T('p_report_comment'));
      const checkLab = document.createElement('label');
      checkLab.className = 'pmod-check';
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = true;
      const checkSp = document.createElement('span');
      checkSp.textContent = T('p_report_also_block');
      checkLab.appendChild(check);
      checkLab.appendChild(checkSp);
      const acts = document.createElement('div');
      acts.className = 'pmod-acts';
      const no = document.createElement('button');
      no.type = 'button';
      no.className = 'pmod-btn no';
      no.textContent = T('p_mod_cancel');
      no.addEventListener('click', hideModOverlay);
      const ok = document.createElement('button');
      ok.type = 'button';
      ok.className = 'pmod-btn ok';
      ok.textContent = T('p_report_send');
      ok.addEventListener('click', () => {
        if (!chosen) {
          notify(T('p_report_need_reason'));
          return;
        }
        const entry = {
          ts: Date.now(),
          partyCode: P.code || '',
          targetId: String(info.id || info.from || ''),
          targetFriendCode: normCode(info.friendCode || (member && member.friendCode)),
          targetName: name,
          reason: chosen,
          comment: String(ta.value || '').trim().slice(0, 200),
          messageText: String(info.text || '').slice(0, 160),
          reporterFriendCode: FR.myCode
        };
        saveReport(entry);
        if (check.checked) blockPlayer({
          id: entry.targetId,
          friendCode: entry.targetFriendCode,
          name: entry.targetName,
          avatar: info.avatar || (member && member.avatar) || '',
          color: info.color || (member && member.color) || ''
        });
        hideModOverlay();
        notify(T('p_report_done'));
        openReportMail(entry);
      });
      acts.appendChild(no);
      acts.appendChild(ok);
      card.appendChild(h);
      card.appendChild(lbl);
      card.appendChild(box);
      card.appendChild(ta);
      card.appendChild(checkLab);
      card.appendChild(acts);
    });
  }

  function targetFromMember(m) {
    return {
      id: m.id,
      friendCode: m.friendCode || '',
      name: m.name,
      avatar: m.avatar,
      color: m.color
    };
  }

  function targetFromMessage(msg) {
    const m = msg && msg.from ? P.members.get(msg.from) : null;
    return {
      id: msg.from,
      from: msg.from,
      friendCode: (msg.friendCode || (m && m.friendCode) || ''),
      name: msg.name || (m && m.name) || '',
      avatar: (m && m.avatar) || '',
      color: msg.color || (m && m.color) || '',
      text: msg.text || ''
    };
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
          subscribeMyCallTopic();
          flushPendingCallPubs();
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
        } else if (CALL.myTopic && tpc === CALL.myTopic) {
          onCallMsg(o);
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
    if (fromId && isFriendBlocked(fromId)) return;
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
    if (isFriendBlocked(code)) {
      notify(T('p_friend_blocked'));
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
    if (isFriendBlocked(code)) {
      notify(T('p_friend_blocked'));
      return false;
    }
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
  const topic = suffix => 'zakigame7/p2/' + P.e2ee.topicHash + '/' + suffix;

  function pub(suffix, obj, qos = 0) {
    if (!P.client || !P.client.connected || !P.code || !P.e2ee.topicHash) return;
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
      localMuted: false,
      friendCode: FR.myCode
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
      for (const [peerId, pc] of P.pcs) {
        attachLocalTrackToPeer(peerId, pc, true);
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
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser();
      an.fftSize = 256;
      an.smoothingTimeConstant = 0.65;
      src.connect(an);
      P.audioCtx = ctx;
      P.analyser = an;
      if (hasAnyRelayPeer() && !P.muted) ensureRelayCapture();
      const buf = new Uint8Array(an.frequencyBinCount);
      P.vadTimer = setInterval(() => {
        if (!P.analyser || !P.code) return;
        if (P.muted || P.micState !== 'ready' || P.members.size <= 1) {
          if (P.speaking) setLocalSpeaking(false);
          return;
        }
        P.analyser.getByteFrequencyData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i];
        const avg = sum / buf.length;
        const active = avg > 18;
        if (active !== P.speaking) setLocalSpeaking(active);
      }, 180);
    } catch (e) {}
  }

  function stopVAD() {
    stopRelayCapture();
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

  /* ---------------- WebCrypto E2EE (Signal-level: ECDH P-256 + HKDF-SHA256 Symmetric Ratchet + AES-256-GCM + Rekey + SHA-256 Topic) ---------------- */
  const HAS_CRYPTO = typeof crypto !== 'undefined' && !!crypto.subtle;
  const TE = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
  const TD = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
  const MAX_SKIP_KEYS = 32;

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

  function zeroBytes(u8) {
    if (u8 && typeof u8.fill === 'function') {
      try { u8.fill(0); } catch (e) {}
    }
  }

  function clearRatchetChains() {
    if (P.e2ee.sendChain) {
      zeroBytes(P.e2ee.sendChain.chainKey);
      P.e2ee.sendChain = null;
    }
    for (const ch of P.e2ee.recvChains.values()) {
      zeroBytes(ch.chainKey);
      if (ch.skippedKeys) {
        for (const sk of ch.skippedKeys.values()) zeroBytes(sk);
        ch.skippedKeys.clear();
      }
    }
    P.e2ee.recvChains.clear();
    P.e2ee.recvLocks.clear();
  }

  function dropPeerRatchet(peerId) {
    const ch = P.e2ee.recvChains.get(peerId);
    if (ch) {
      zeroBytes(ch.chainKey);
      if (ch.skippedKeys) {
        for (const sk of ch.skippedKeys.values()) zeroBytes(sk);
        ch.skippedKeys.clear();
      }
      P.e2ee.recvChains.delete(peerId);
    }
    P.e2ee.recvLocks.delete(peerId);
  }

  function resetE2EE() {
    zeroBytes(P.e2ee.roomKeyRaw);
    clearRatchetChains();
    P.e2ee.supported = HAS_CRYPTO;
    P.e2ee.ready = false;
    P.e2ee.epoch = 0;
    P.e2ee.rekeyCount = 0;
    P.e2ee.ratchetStep = 0;
    P.e2ee.topicHash = '';
    P.e2ee.keyPair = null;
    P.e2ee.pubJwk = null;
    P.e2ee.roomKeyRaw = null;
    P.e2ee.voiceKey = null;
    P.e2ee.voiceKeyEp = 0;
    P.e2ee.sendLock = Promise.resolve();
    P.e2ee.rekeyLock = Promise.resolve();
    P.e2ee.safetyCode = '';
    P.e2ee.peerPubs.clear();
    P.e2ee.keySentTo.clear();
    P.e2ee.pendingOut = [];
    P.e2ee.pendingIn = [];
    P.e2ee.lastWirePayload = null;
    P.e2ee.popoverOpen = false;
  }

  async function computeTopicHash(code) {
    if (HAS_CRYPTO && TE) {
      const buf = await crypto.subtle.digest('SHA-256', TE.encode('zaki-party-v2:' + code));
      const u8 = new Uint8Array(buf);
      let hex = '';
      for (let i = 0; i < u8.length; i++) hex += u8[i].toString(16).padStart(2, '0');
      return hex.slice(0, 32);
    }
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    const s = 'zaki-party-v2:' + code;
    for (let i = 0; i < s.length; i++) {
      h1 = Math.imul(h1 ^ s.charCodeAt(i), 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ s.charCodeAt(i), 0x85ebca6b) >>> 0;
    }
    return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).repeat(2).slice(0, 32);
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

  async function hkdfDeriveBytes(ikmBytes, saltStr, infoStr, lengthBytes = 32) {
    const baseKey = await crypto.subtle.importKey('raw', ikmBytes, 'HKDF', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      {
        name: 'HKDF',
        hash: 'SHA-256',
        salt: TE.encode(saltStr),
        info: TE.encode(infoStr)
      },
      baseKey,
      lengthBytes * 8
    );
    return new Uint8Array(bits);
  }

  async function deriveInitialChainKey(roomKeyRaw, epoch, senderId) {
    return hkdfDeriveBytes(
      roomKeyRaw,
      'zaki-party-ratchet-v2:ep:' + epoch,
      'chain-init:' + senderId,
      32
    );
  }

  async function ratchetStepKeys(chainKeyBytes, epoch, senderId, msgIndex) {
    const salt = 'zaki-party-step-v2:' + epoch + ':' + senderId + ':' + msgIndex;
    const msgKeyBytes = await hkdfDeriveBytes(chainKeyBytes, salt, 'msg-key', 32);
    const nextChainKey = await hkdfDeriveBytes(chainKeyBytes, salt, 'next-chain-key', 32);
    // Forward Secrecy: immediately overwrite old chainKey in memory
    zeroBytes(chainKeyBytes);
    return { msgKeyBytes, nextChainKey };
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
        salt: TE.encode('zaki-party-e2ee-v2:' + roomCode),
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

  async function sendWrappedRoomKey(peerId, peerPubJwk, targetEpoch) {
    if (!HAS_CRYPTO || !P.e2ee.ready || !P.e2ee.roomKeyRaw || !P.e2ee.keyPair || !peerPubJwk || !P.code) return;
    const code = P.code;
    const ep = targetEpoch || P.e2ee.epoch || 1;
    const keySnapshot = new Uint8Array(P.e2ee.roomKeyRaw);
    try {
      const wrapKey = await derivePairwiseWrapKey(P.e2ee.keyPair.privateKey, peerPubJwk, code);
      if (P.code !== code || P.e2ee.epoch !== ep) return;
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv, additionalData: TE.encode('ep:' + ep) },
        wrapKey,
        keySnapshot
      );
      if (P.code !== code || P.e2ee.epoch !== ep) return;
      P.e2ee.keySentTo.set(peerId, ep);
      pub('sig', {
        t: 'key',
        from: P.id,
        to: peerId,
        ep,
        pub: P.e2ee.pubJwk,
        iv: b64Enc(iv),
        wk: b64Enc(new Uint8Array(ct))
      }, 1);
    } catch (e) {
    } finally {
      zeroBytes(keySnapshot);
    }
  }

  async function receiveWrappedRoomKey(msg) {
    if (!HAS_CRYPTO || !msg || !msg.pub || !msg.iv || !msg.wk || !P.code) return;
    const code = P.code;
    const ep = Math.max(1, Number(msg.ep) || 1);
    if (!P.e2ee.keyPair) {
      for (let i = 0; i < 20 && !P.e2ee.keyPair && P.code === code; i++) {
        await new Promise(r => setTimeout(r, 30));
      }
    }
    if (!P.e2ee.keyPair || P.code !== code) return;
    if (P.e2ee.ready && ep <= P.e2ee.epoch) return;
    try {
      const wrapKey = await derivePairwiseWrapKey(P.e2ee.keyPair.privateKey, msg.pub, code);
      if (P.code !== code) return;
      const rawBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: b64Dec(msg.iv), additionalData: TE.encode('ep:' + ep) },
        wrapKey,
        b64Dec(msg.wk)
      );
      if (P.code !== code || (P.e2ee.ready && ep <= P.e2ee.epoch)) return;
      const raw = new Uint8Array(rawBuf);
      const safetyCode = await computeSafetyCode(raw);
      if (P.code !== code || (P.e2ee.ready && ep <= P.e2ee.epoch)) {
        zeroBytes(raw);
        return;
      }
      const wasReady = P.e2ee.ready;
      zeroBytes(P.e2ee.roomKeyRaw);
      clearRatchetChains();
      P.e2ee.roomKeyRaw = raw;
      P.e2ee.epoch = ep;
      refreshVoiceKey(raw, ep);
      if (wasReady) P.e2ee.rekeyCount++;
      P.e2ee.ratchetStep = 0;
      P.e2ee.safetyCode = safetyCode;
      P.e2ee.ready = true;
      P.e2ee.keySentTo.clear();
      renderHeader();
      broadcastState('hb');
      await flushE2EEQueues();
    } catch (e) {}
  }

  function rotateRoomKey() {
    if (!HAS_CRYPTO || !P.e2ee.ready || !P.code || !shouldDistributeKey()) return Promise.resolve();
    const code = P.code;
    P.e2ee.rekeyLock = P.e2ee.rekeyLock.then(async () => {
      if (!HAS_CRYPTO || !P.e2ee.ready || P.code !== code || !shouldDistributeKey()) return;
      const raw = crypto.getRandomValues(new Uint8Array(32));
      const newEpoch = (P.e2ee.epoch || 1) + 1;
      const safetyCode = await computeSafetyCode(raw);
      if (P.code !== code) {
        zeroBytes(raw);
        return;
      }
      zeroBytes(P.e2ee.roomKeyRaw);
      clearRatchetChains();
      P.e2ee.roomKeyRaw = raw;
      P.e2ee.epoch = newEpoch;
      refreshVoiceKey(raw, newEpoch);
      P.e2ee.rekeyCount++;
      P.e2ee.ratchetStep = 0;
      P.e2ee.safetyCode = safetyCode;
      P.e2ee.keySentTo.clear();
      renderHeader();
      broadcastState('hb');
      // Distribute new epoch key exclusively to remaining active members
      for (const [peerId] of P.members.entries()) {
        if (peerId === P.id) continue;
        const peerPub = P.e2ee.peerPubs.get(peerId);
        if (peerPub) {
          sendWrappedRoomKey(peerId, peerPub, newEpoch);
        }
      }
    }).catch(() => {});
    return P.e2ee.rekeyLock;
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
        const raw = crypto.getRandomValues(new Uint8Array(32));
        const safetyCode = await computeSafetyCode(raw);
        if (P.code !== code) {
          zeroBytes(raw);
          return;
        }
        P.e2ee.roomKeyRaw = raw;
        P.e2ee.epoch = 1;
        refreshVoiceKey(raw, 1);
        P.e2ee.rekeyCount = 0;
        P.e2ee.ratchetStep = 0;
        P.e2ee.safetyCode = safetyCode;
        P.e2ee.ready = true;
      }

      renderHeader();
      if (P.connected && P.code === code) {
        broadcastState('join');
      }
      if (P.e2ee.ready) {
        for (const [peerId, peerPub] of P.e2ee.peerPubs.entries()) {
          if (P.e2ee.keySentTo.get(peerId) !== P.e2ee.epoch) {
            sendWrappedRoomKey(peerId, peerPub, P.e2ee.epoch);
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

  function encryptAndPublishChat(msg) {
    if (!HAS_CRYPTO || !P.code) return Promise.resolve();
    const code = P.code;
    P.e2ee.sendLock = P.e2ee.sendLock.then(async () => {
      if (P.code !== code) return;
      if (!P.e2ee.ready || !P.e2ee.roomKeyRaw || !P.e2ee.epoch) {
        P.e2ee.pendingOut.push(msg);
        return;
      }
      let msgKeyBytes = null;
      try {
        const ep = P.e2ee.epoch;
        if (!P.e2ee.sendChain || P.e2ee.sendChain.epoch !== ep) {
          const initKey = await deriveInitialChainKey(P.e2ee.roomKeyRaw, ep, P.id);
          if (P.code !== code || P.e2ee.epoch !== ep) {
            zeroBytes(initKey);
            return;
          }
          P.e2ee.sendChain = { epoch: ep, chainKey: initKey, nextIndex: 0 };
        }
        const n = P.e2ee.sendChain.nextIndex;
        const step = await ratchetStepKeys(P.e2ee.sendChain.chainKey, ep, P.id, n);
        msgKeyBytes = step.msgKeyBytes;
        P.e2ee.sendChain.chainKey = step.nextChainKey;
        P.e2ee.sendChain.nextIndex = n + 1;

        const aesKey = await crypto.subtle.importKey(
          'raw',
          msgKeyBytes,
          { name: 'AES-GCM', length: 256 },
          false,
          ['encrypt']
        );
        const inner = {
          mid: msg.mid,
          name: msg.name,
          color: msg.color,
          text: msg.text,
          quick: !!msg.quick,
          friendCode: FR.myCode
        };
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ctBuf = await crypto.subtle.encrypt(
          { name: 'AES-GCM', iv, additionalData: TE.encode(ep + ':' + n + ':' + P.id) },
          aesKey,
          TE.encode(JSON.stringify(inner))
        );
        if (P.code !== code) return;
        const wire = {
          e2ee: 2,
          ep,
          n,
          iv: b64Enc(iv),
          ct: b64Enc(new Uint8Array(ctBuf)),
          from: P.id,
          ts: msg.ts
        };
        P.e2ee.ratchetStep++;
        P.e2ee.lastWirePayload = wire;
        pub('chat', wire, 1);
        if (P.e2ee.popoverOpen) renderHeader();
      } catch (e) {
      } finally {
        zeroBytes(msgKeyBytes);
      }
    }).catch(() => {});
    return P.e2ee.sendLock;
  }

  function decryptAndAppendChat(wire) {
    if (!HAS_CRYPTO || !wire || !wire.iv || !wire.ct || !wire.from || !P.code) return Promise.resolve();
    const code = P.code;
    const senderId = String(wire.from);
    const prev = P.e2ee.recvLocks.get(senderId) || Promise.resolve();
    const next = prev.then(async () => {
      if (P.code !== code) return;
      const ep = Number(wire.ep) || 0;
      const n = Number(wire.n);
      if (wire.e2ee !== 2 || ep < 1 || !Number.isInteger(n) || n < 0) return;

      if (!P.e2ee.ready || !P.e2ee.roomKeyRaw || ep > P.e2ee.epoch) {
        if (P.e2ee.pendingIn.length < 40) P.e2ee.pendingIn.push(wire);
        return;
      }
      if (ep < P.e2ee.epoch) return;

      let msgKeyBytes = null;
      try {
        let ch = P.e2ee.recvChains.get(senderId);
        if (!ch || ch.epoch !== ep) {
          if (ch) dropPeerRatchet(senderId);
          const initKey = await deriveInitialChainKey(P.e2ee.roomKeyRaw, ep, senderId);
          if (P.code !== code || P.e2ee.epoch !== ep) {
            zeroBytes(initKey);
            return;
          }
          ch = { epoch: ep, chainKey: initKey, nextIndex: 0, skippedKeys: new Map() };
          P.e2ee.recvChains.set(senderId, ch);
        }

        if (n < ch.nextIndex) {
          const skipped = ch.skippedKeys.get(n);
          if (!skipped) return;
          ch.skippedKeys.delete(n);
          msgKeyBytes = skipped;
        } else {
          if (n - ch.nextIndex > MAX_SKIP_KEYS) return;
          while (ch.nextIndex < n) {
            const idx = ch.nextIndex;
            const step = await ratchetStepKeys(ch.chainKey, ep, senderId, idx);
            ch.chainKey = step.nextChainKey;
            ch.nextIndex = idx + 1;
            ch.skippedKeys.set(idx, step.msgKeyBytes);
            if (ch.skippedKeys.size > MAX_SKIP_KEYS) {
              const oldest = ch.skippedKeys.keys().next().value;
              zeroBytes(ch.skippedKeys.get(oldest));
              ch.skippedKeys.delete(oldest);
            }
          }
          const step = await ratchetStepKeys(ch.chainKey, ep, senderId, n);
          msgKeyBytes = step.msgKeyBytes;
          ch.chainKey = step.nextChainKey;
          ch.nextIndex = n + 1;
        }

        const aesKey = await crypto.subtle.importKey(
          'raw',
          msgKeyBytes,
          { name: 'AES-GCM', length: 256 },
          false,
          ['decrypt']
        );
        const ptBuf = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: b64Dec(wire.iv), additionalData: TE.encode(ep + ':' + n + ':' + senderId) },
          aesKey,
          b64Dec(wire.ct)
        );
        if (P.code !== code) return;
        const inner = JSON.parse(TD.decode(ptBuf));
        if (!inner || !inner.mid || !inner.text) return;
        P.e2ee.ratchetStep++;
        appendChatMsg({
          mid: inner.mid,
          from: senderId,
          name: inner.name,
          color: inner.color,
          text: inner.text,
          ts: wire.ts || Date.now(),
          quick: !!inner.quick,
          friendCode: inner.friendCode || ''
        });
        if (P.e2ee.popoverOpen) renderHeader();
      } catch (e) {
      } finally {
        zeroBytes(msgKeyBytes);
      }
    }).catch(() => {});
    P.e2ee.recvLocks.set(senderId, next);
    return next;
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

  /* ---------------- Mobile Audio Pool, iOS Unlock & E2EE Voice Relay ---------------- */
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  const VOICE_RELAY_SR = 8000;
  const VOICE_RELAY_CHUNK = 2000; // 250 ms à 8 kHz (2 Ko en µ-law)
  const VOICE_RELAY_WAIT_MS = 4500;
  let _unlockListenerBound = false;

  async function refreshVoiceKey(rawKey, ep) {
    if (!HAS_CRYPTO || !rawKey || !ep) {
      P.e2ee.voiceKey = null;
      P.e2ee.voiceKeyEp = 0;
      return;
    }
    try {
      const base = await crypto.subtle.importKey('raw', rawKey, 'HKDF', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        {
          name: 'HKDF',
          hash: 'SHA-256',
          salt: TE.encode('zaki-party-voice-v1:' + (P.code || '')),
          info: TE.encode('zaki-party-voice-key:ep:' + ep)
        },
        base,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
      if (P.e2ee.epoch === ep) {
        P.e2ee.voiceKey = key;
        P.e2ee.voiceKeyEp = ep;
      }
    } catch (e) {}
  }

  function encodeMuLawSample(s) {
    const BIAS = 0x84, CLIP = 32635;
    let pcm = Math.max(-1, Math.min(1, s)) * 32767;
    let sign = 0;
    if (pcm < 0) { sign = 0x80; pcm = -pcm; }
    if (pcm > CLIP) pcm = CLIP;
    pcm = (pcm | 0) + BIAS;
    let exp = 7;
    for (let mask = 0x4000; (pcm & mask) === 0 && exp > 0; exp--, mask >>= 1) {}
    const mant = (pcm >> (exp + 3)) & 0x0f;
    return (~(sign | (exp << 4) | mant)) & 0xff;
  }

  function decodeMuLawByte(b) {
    const u = (~b) & 0xff;
    const sign = u & 0x80;
    const exp = (u >> 4) & 0x07;
    const mant = u & 0x0f;
    let t = ((mant << 3) + 0x84) << exp;
    t -= 0x84;
    return (sign ? -t : t) / 32768;
  }

  function ensurePlayContext() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!P.playCtx || P.playCtx.state === 'closed') {
      try { P.playCtx = new AC(); } catch (e) { P.playCtx = null; }
    }
    if (P.playCtx && P.playCtx.state === 'suspended') {
      P.playCtx.resume().catch(() => {});
    }
    return P.playCtx;
  }

  function ensureAudioPool() {
    let pool = $('partyAudioPool');
    if (!pool) {
      pool = document.createElement('div');
      pool.id = 'partyAudioPool';
      pool.setAttribute('aria-hidden', 'true');
      pool.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden;';
      document.body.appendChild(pool);
    }
    while (P.audioPool.length < MAX_MEMBERS) {
      const au = document.createElement('audio');
      au.autoplay = true;
      au.playsInline = true;
      au.setAttribute('autoplay', '');
      au.setAttribute('playsinline', '');
      au.setAttribute('webkit-playsinline', '');
      au.muted = false;
      au.volume = 1;
      pool.appendChild(au);
      P.audioPool.push(au);
    }
    return pool;
  }

  function getOrCreatePeerAudio(peerId) {
    let au = P.audios.get(peerId);
    if (au) return au;
    ensureAudioPool();
    // Préfère un élément <audio> déjà déverrouillé par un clic utilisateur (critique sur iOS Safari)
    au = P.audioPool.find(a => !a.dataset.peerId && a.dataset.unlocked === '1')
      || P.audioPool.find(a => !a.dataset.peerId);
    if (!au) {
      au = document.createElement('audio');
      au.autoplay = true;
      au.playsInline = true;
      au.setAttribute('autoplay', '');
      au.setAttribute('playsinline', '');
      au.setAttribute('webkit-playsinline', '');
      au.muted = false;
      au.volume = 1;
      ensureAudioPool().appendChild(au);
      P.audioPool.push(au);
    }
    au.dataset.peerId = peerId;
    try { au.removeAttribute('src'); } catch (e) {}
    P.audios.set(peerId, au);
    return au;
  }

  function recheckAudioBlocked() {
    let anyBlocked = false;
    for (const [, au] of P.audios) {
      if (au && au.srcObject && au.paused) {
        anyBlocked = true;
        break;
      }
    }
    if (P.audioBlocked !== anyBlocked) {
      P.audioBlocked = anyBlocked;
      renderVoiceBanner();
    }
  }

  function playRemoteAudio(peerId, au) {
    if (!au || !au.srcObject) return;
    applyRemoteAudioState(peerId);
    let p;
    try { p = au.play(); } catch (e) { p = null; }
    if (p && typeof p.then === 'function') {
      p.then(() => {
        au.dataset.unlocked = '1';
        recheckAudioBlocked();
      }).catch(err => {
        if (err && (err.name === 'NotAllowedError' || err.name === 'AbortError')) {
          P.audioBlocked = true;
          bindAudioUnlockGesture();
          renderVoiceBanner();
        }
      });
    }
  }

  function unlockPartyAudio() {
    P.audioUnlocked = true;
    ensureAudioPool();
    ensurePlayContext();
    if (P.audioCtx && P.audioCtx.state === 'suspended') {
      P.audioCtx.resume().catch(() => {});
    }
    // Déverrouille synchroniquement les <audio> pré-alloués pendant le geste utilisateur (iOS Safari)
    for (const au of P.audioPool) {
      if (!au || au.srcObject || au.dataset.unlocked === '1') continue;
      try {
        au.muted = false;
        au.volume = 1;
        au.src = SILENT_WAV;
        const p = au.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            au.dataset.unlocked = '1';
            if (!au.srcObject) {
              try { au.pause(); au.removeAttribute('src'); } catch (e) {}
            }
          }).catch(() => {});
        }
      } catch (e) {}
    }
    for (const [peerId, au] of P.audios) {
      if (au && au.srcObject) playRemoteAudio(peerId, au);
    }
  }

  function bindAudioUnlockGesture() {
    if (_unlockListenerBound) return;
    _unlockListenerBound = true;
    const onGesture = () => {
      if (!P.code) return;
      ensurePlayContext();
      if (P.audioCtx && P.audioCtx.state === 'suspended') {
        P.audioCtx.resume().catch(() => {});
      }
      if (P.audioBlocked || P.audioPool.some(a => a && !a.srcObject && a.dataset.unlocked !== '1') || Array.from(P.audios.values()).some(a => a && a.srcObject && a.paused)) {
        unlockPartyAudio();
      }
    };
    window.addEventListener('pointerdown', onGesture, { passive: true, capture: true });
    window.addEventListener('touchstart', onGesture, { passive: true, capture: true });
    window.addEventListener('click', onGesture, { passive: true, capture: true });
  }

  function hasAnyRelayPeer() {
    for (const [, meta] of P.peerMeta) {
      if (meta && meta.relayActive) return true;
    }
    return false;
  }

  function stopRelayCapture() {
    if (P.relayProc) {
      try { P.relayProc.onaudioprocess = null; P.relayProc.disconnect(); } catch (e) {}
      P.relayProc = null;
    }
    if (P.relaySrc) {
      try { P.relaySrc.disconnect(); } catch (e) {}
      P.relaySrc = null;
    }
    if (P.relayGain) {
      try { P.relayGain.disconnect(); } catch (e) {}
      P.relayGain = null;
    }
    P.relayBuf = [];
  }

  async function sendRelayChunk(u8) {
    if (!P.code || !P.connected || !hasAnyRelayPeer()) return;
    const seq = ++P.relaySeq;
    for (const [, meta] of P.peerMeta) {
      if (meta && meta.relayActive) meta.relayPacketsSent++;
    }
    if (P.e2ee.ready && P.e2ee.voiceKey && HAS_CRYPTO) {
      try {
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, P.e2ee.voiceKey, u8);
        pub('voice', {
          e2ee: 2,
          ep: P.e2ee.voiceKeyEp,
          from: P.id,
          seq,
          sr: VOICE_RELAY_SR,
          iv: b64Enc(iv),
          ct: b64Enc(new Uint8Array(ct))
        }, 0);
        return;
      } catch (e) {}
    }
    pub('voice', { e2ee: 0, from: P.id, seq, sr: VOICE_RELAY_SR, d: b64Enc(u8) }, 0);
  }

  function ensureRelayCapture() {
    if (P.relayProc || !P.audioCtx || !P.stream || P.muted || P.micState !== 'ready' || !hasAnyRelayPeer() || typeof P.audioCtx.createScriptProcessor !== 'function') return;
    try {
      const ctx = P.audioCtx;
      const src = ctx.createMediaStreamSource(P.stream);
      const proc = ctx.createScriptProcessor(4096, 1, 1);
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const ratio = (ctx.sampleRate || 48000) / VOICE_RELAY_SR;
      proc.onaudioprocess = ev => {
        if (!P.code || !P.connected || P.muted || P.micState !== 'ready' || !hasAnyRelayPeer()) {
          P.relayBuf.length = 0;
          return;
        }
        const input = ev.inputBuffer.getChannelData(0);
        let sq = 0;
        for (let i = 0; i < input.length; i += 4) sq += input[i] * input[i];
        const rms = Math.sqrt(sq / Math.max(1, input.length / 4));
        const now = Date.now();
        if (rms > 0.005) P.relayHangUntil = now + 450;
        if (now > P.relayHangUntil) {
          P.relayBuf.length = 0;
          return;
        }
        for (let pos = 0; pos < input.length; pos += ratio) {
          const idx = Math.min(input.length - 1, Math.floor(pos));
          P.relayBuf.push(encodeMuLawSample(input[idx]));
          if (P.relayBuf.length >= VOICE_RELAY_CHUNK) {
            const chunk = new Uint8Array(P.relayBuf.splice(0, VOICE_RELAY_CHUNK));
            sendRelayChunk(chunk);
          }
        }
      };
      src.connect(proc);
      proc.connect(gain);
      gain.connect(ctx.destination);
      P.relaySrc = src;
      P.relayProc = proc;
      P.relayGain = gain;
    } catch (e) {}
  }

  async function onVoiceMsg(o) {
    if (!o || !o.from || o.from === P.id || !P.code) return;
    if (P.deafened) return;
    const m = P.members.get(o.from);
    if (!m || m.localMuted || isMemberBlocked(m) || isPeerBlocked(o.from)) return;
    const pc = P.pcs.get(o.from);
    const meta = P.peerMeta.get(o.from);
    // Si WebRTC est déjà connecté pour ce pair, on ignore le relais (zéro double son / écho)
    if (pc && (pc.iceConnectionState === 'connected' || pc.iceConnectionState === 'completed')) return;
    if (meta) {
      if (!meta.relayActive) {
        meta.relayActive = true;
        renderMembers();
      }
      meta.relayPacketsReceived++;
    }
    let u8 = null;
    if (o.e2ee === 2 && o.iv && o.ct) {
      if (!P.e2ee.voiceKey || !HAS_CRYPTO) return;
      try {
        const plain = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: b64Dec(o.iv) },
          P.e2ee.voiceKey,
          b64Dec(o.ct)
        );
        u8 = new Uint8Array(plain);
      } catch (e) { return; }
    } else if (o.d) {
      try { u8 = b64Dec(o.d); } catch (e) { return; }
    }
    if (!u8 || !u8.length) return;
    const ctx = ensurePlayContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    try {
      const sr = Number(o.sr) || VOICE_RELAY_SR;
      const ab = ctx.createBuffer(1, u8.length, sr);
      const ch = ab.getChannelData(0);
      for (let i = 0; i < u8.length; i++) ch[i] = decodeMuLawByte(u8[i]);
      const src = ctx.createBufferSource();
      src.buffer = ab;
      src.connect(ensureRelayMasterGain(ctx) || ctx.destination);
      const now = ctx.currentTime;
      let startAt = meta && meta.nextPlayAt ? meta.nextPlayAt : now + 0.06;
      if (startAt < now + 0.015 || startAt > now + 0.55) startAt = now + 0.06;
      src.start(startAt);
      if (meta) meta.nextPlayAt = startAt + ab.duration;
    } catch (e) {}
  }

  /* ---------------- WebRTC Peer Mesh (Unified Plan Clean + Perfect Negotiation + ICE Queue + E2EE Relay Fallback) ---------------- */
  function getAudioTransceiver(pc, meta) {
    if (!pc || !pc.getTransceivers) return null;
    const list = pc.getTransceivers();
    // Priorité absolue au transceiver déjà associé à un mid (évite les transceivers orphelins Unified Plan)
    const active = list.find(t =>
      t.mid !== null && (
        (t.receiver && t.receiver.track && t.receiver.track.kind === 'audio') ||
        (t.sender && t.sender.track && t.sender.track.kind === 'audio')
      )
    );
    if (active) {
      if (meta) meta.audioTransceiver = active;
      return active;
    }
    if (meta && meta.audioTransceiver && list.includes(meta.audioTransceiver)) return meta.audioTransceiver;
    const any = list.find(t =>
      (t.receiver && t.receiver.track && t.receiver.track.kind === 'audio') ||
      (t.sender && t.sender.track && t.sender.track.kind === 'audio')
    ) || null;
    if (meta && any) meta.audioTransceiver = any;
    return any;
  }

  function closePeer(peerId) {
    const meta = P.peerMeta.get(peerId);
    if (meta) {
      clearTimeout(meta.iceRestartTimer);
      clearTimeout(meta.relayWatchdog);
      meta.iceRestartTimer = 0;
      meta.relayWatchdog = 0;
      P.peerMeta.delete(peerId);
    }
    const pc = P.pcs.get(peerId);
    if (pc) {
      try {
        pc.onicecandidate = null;
        pc.ontrack = null;
        pc.onnegotiationneeded = null;
        pc.oniceconnectionstatechange = null;
        pc.onconnectionstatechange = null;
        pc.close();
      } catch (e) {}
      P.pcs.delete(peerId);
    }
    const au = P.audios.get(peerId);
    if (au) {
      try { au.pause(); au.srcObject = null; delete au.dataset.peerId; } catch (e) {}
      P.audios.delete(peerId);
    }
    if (!hasAnyRelayPeer()) stopRelayCapture();
    recheckAudioBlocked();
  }

  async function flushIceQueue(peerId, pc, meta) {
    if (!pc || !meta || !meta.iceQueue.length) return;
    const q = meta.iceQueue.splice(0, meta.iceQueue.length);
    for (const cand of q) {
      try { await pc.addIceCandidate(new RTCIceCandidate(cand)); } catch (e) {}
    }
  }

  async function negotiatePeer(peerId, iceRestart = false) {
    const pc = P.pcs.get(peerId);
    const meta = P.peerMeta.get(peerId);
    if (!pc || !meta || !P.code) return;
    if (meta.makingOffer) return;
    if (!iceRestart && pc.signalingState !== 'stable') return;
    try {
      meta.makingOffer = true;
      // S'assure qu'il existe exactement 1 transceiver audio avant de créer une offre
      if (pc.addTransceiver && !getAudioTransceiver(pc, meta)) {
        const localTrack = P.stream && P.stream.getAudioTracks ? P.stream.getAudioTracks()[0] : null;
        try {
          meta.audioTransceiver = localTrack
            ? pc.addTransceiver(localTrack, { direction: 'sendrecv', streams: [P.stream] })
            : pc.addTransceiver('audio', { direction: 'sendrecv' });
        } catch (e) {}
      }
      if (iceRestart && typeof pc.restartIce === 'function') {
        try { pc.restartIce(); } catch (e) {}
      }
      const offer = await pc.createOffer(iceRestart ? { iceRestart: true } : undefined);
      if (pc.signalingState !== 'stable' && !iceRestart) return;
      await pc.setLocalDescription(offer);
      pub('sig', { t: 'offer', from: P.id, to: peerId, sdp: pc.localDescription }, 1);
    } catch (e) {
    } finally {
      meta.makingOffer = false;
    }
  }

  function scheduleIceRestart(peerId, delayMs) {
    const meta = P.peerMeta.get(peerId);
    const pc = P.pcs.get(peerId);
    if (!meta || !pc || !P.code) return;
    if (meta.iceRestartTimer) return;
    meta.iceRestartTimer = setTimeout(() => {
      meta.iceRestartTimer = 0;
      const curPc = P.pcs.get(peerId);
      const curMeta = P.peerMeta.get(peerId);
      if (!curPc || !curMeta || !P.code || !P.members.has(peerId)) return;
      const st = curPc.iceConnectionState;
      const cs = curPc.connectionState;
      if (st === 'connected' || st === 'completed') return;
      if (st !== 'failed' && st !== 'disconnected' && cs !== 'failed') return;
      const now = Date.now();
      if (now - curMeta.lastRestartAt < 2500) return;
      curMeta.lastRestartAt = now;
      curMeta.restartAttempts++;
      if (curMeta.restartAttempts <= 4) {
        negotiatePeer(peerId, true);
      } else {
        closePeer(peerId);
        if (P.code && P.members.has(peerId)) {
          ensurePeerConnection(peerId, P.id < peerId);
        }
      }
    }, delayMs);
  }

  function attachLocalTrackToPeer(peerId, pc, shouldRenegotiate) {
    if (!pc || !P.stream) return;
    const track = P.stream.getAudioTracks()[0];
    if (!track) return;
    const meta = P.peerMeta.get(peerId);
    const transceiver = getAudioTransceiver(pc, meta);

    let needNeg = false;
    if (transceiver && transceiver.sender) {
      try {
        if (transceiver.direction !== 'sendrecv') {
          transceiver.direction = 'sendrecv';
          needNeg = true;
        }
      } catch (e) {}
      if (transceiver.sender.track !== track) {
        try {
          const rep = transceiver.sender.replaceTrack(track);
          if (rep && typeof rep.then === 'function') {
            rep.then(() => {
              const curDir = transceiver.currentDirection;
              if (shouldRenegotiate && (needNeg || (curDir && curDir !== 'sendrecv' && curDir !== 'sendonly'))) {
                negotiatePeer(peerId, false);
              }
            }).catch(() => {
              if (shouldRenegotiate) negotiatePeer(peerId, false);
            });
          } else if (shouldRenegotiate && needNeg) {
            negotiatePeer(peerId, false);
          }
          return;
        } catch (e) {
          needNeg = true;
        }
      } else if (transceiver.currentDirection && transceiver.currentDirection !== 'sendrecv' && transceiver.currentDirection !== 'sendonly') {
        needNeg = true;
      }
    } else if (pc.currentRemoteDescription || (meta && meta.polite)) {
      const senders = pc.getSenders ? pc.getSenders() : [];
      const existing = senders.find(s => s.track && s.track.kind === 'audio');
      if (existing) {
        if (existing.track !== track) {
          try { existing.replaceTrack(track).catch(() => {}); } catch (e) {}
        }
      } else {
        try {
          if (pc.addTransceiver) {
            const tr = pc.addTransceiver(track, { direction: 'sendrecv', streams: [P.stream] });
            if (meta) meta.audioTransceiver = tr;
          } else {
            pc.addTrack(track, P.stream);
          }
          needNeg = true;
        } catch (e) {}
      }
    }

    if (shouldRenegotiate && needNeg) {
      negotiatePeer(peerId, false);
    }
  }

  function ensurePeerConnection(peerId, shouldOffer) {
    if (typeof RTCPeerConnection === 'undefined') return null;
    let pc = P.pcs.get(peerId);
    if (pc) return pc;
    try {
      pc = new RTCPeerConnection(RTC_CONFIG);
    } catch (e) {
      try { pc = new RTCPeerConnection({ iceServers: ICE_SERVERS }); } catch (e2) { return null; }
    }
    const meta = {
      polite: P.id < peerId,
      makingOffer: false,
      ignoreOffer: false,
      isSettingRemoteAnswerPending: false,
      iceQueue: [],
      iceRestartTimer: 0,
      relayWatchdog: 0,
      relayActive: false,
      relayPacketsSent: 0,
      relayPacketsReceived: 0,
      nextPlayAt: 0,
      restartAttempts: 0,
      lastRestartAt: 0,
      remoteStream: null,
      audioTransceiver: null
    };
    P.pcs.set(peerId, pc);
    P.peerMeta.set(peerId, meta);

    // Watchdog 4.5s : si le NAT 4G/5G bloque WebRTC ICE/TURN, active le relais vocal chiffré E2EE
    meta.relayWatchdog = setTimeout(() => {
      meta.relayWatchdog = 0;
      const curPc = P.pcs.get(peerId);
      const curMeta = P.peerMeta.get(peerId);
      if (!curPc || !curMeta || !P.code || !P.members.has(peerId)) return;
      const st = curPc.iceConnectionState;
      if (st !== 'connected' && st !== 'completed') {
        curMeta.relayActive = true;
        ensureRelayCapture();
        renderMembers();
      }
    }, VOICE_RELAY_WAIT_MS);

    // CRITIQUE Unified Plan : seul l'offrant crée le transceiver initial avant l'offre.
    // Le répondeur attend setRemoteDescription(offer) pour réutiliser le transceiver mid=0 (zéro double m=audio !).
    if (shouldOffer) {
      const localTrack = P.stream && P.stream.getAudioTracks ? P.stream.getAudioTracks()[0] : null;
      if (pc.addTransceiver) {
        try {
          meta.audioTransceiver = localTrack
            ? pc.addTransceiver(localTrack, { direction: 'sendrecv', streams: [P.stream] })
            : pc.addTransceiver('audio', { direction: 'sendrecv' });
        } catch (e) {
          if (localTrack) try { pc.addTrack(localTrack, P.stream); } catch (e2) {}
        }
      } else if (localTrack) {
        try { pc.addTrack(localTrack, P.stream); } catch (e) {}
      }
    }

    pc.onicecandidate = ev => {
      if (ev.candidate) {
        pub('sig', { t: 'ice', from: P.id, to: peerId, c: ev.candidate.toJSON ? ev.candidate.toJSON() : ev.candidate }, 0);
      }
    };

    pc.onnegotiationneeded = () => {
      if (pc.currentRemoteDescription && pc.signalingState === 'stable' && !meta.makingOffer) {
        negotiatePeer(peerId, false);
      }
    };

    pc.ontrack = ev => {
      if (ev.track && ev.track.kind !== 'audio') return;
      const stream = (ev.streams && ev.streams[0]) || (ev.track ? new MediaStream([ev.track]) : null);
      if (!stream) return;
      meta.remoteStream = stream;
      const au = getOrCreatePeerAudio(peerId);
      if (au.srcObject !== stream) au.srcObject = stream;
      if (isPeerBlocked(peerId)) applyBlockToPeer(peerId);
      playRemoteAudio(peerId, au);
      if (ev.track) {
        ev.track.onunmute = () => playRemoteAudio(peerId, au);
      }
    };

    pc.oniceconnectionstatechange = () => {
      const st = pc.iceConnectionState;
      if (st === 'connected' || st === 'completed') {
        clearTimeout(meta.iceRestartTimer);
        clearTimeout(meta.relayWatchdog);
        meta.iceRestartTimer = 0;
        meta.relayWatchdog = 0;
        meta.restartAttempts = 0;
        meta.relayActive = false;
        if (!hasAnyRelayPeer()) stopRelayCapture();
        const au = P.audios.get(peerId);
        if (au && au.srcObject && au.paused) playRemoteAudio(peerId, au);
        renderMembers();
      } else if (st === 'failed') {
        meta.relayActive = true;
        ensureRelayCapture();
        scheduleIceRestart(peerId, 400);
        renderMembers();
      } else if (st === 'disconnected') {
        scheduleIceRestart(peerId, 4000);
      }
    };

    pc.onconnectionstatechange = () => {
      const st = pc.connectionState;
      if (st === 'connected') {
        clearTimeout(meta.iceRestartTimer);
        clearTimeout(meta.relayWatchdog);
        meta.iceRestartTimer = 0;
        meta.relayWatchdog = 0;
        meta.restartAttempts = 0;
        meta.relayActive = false;
        if (!hasAnyRelayPeer()) stopRelayCapture();
        const au = P.audios.get(peerId);
        if (au && au.srcObject && au.paused) playRemoteAudio(peerId, au);
        renderMembers();
      } else if (st === 'failed') {
        meta.relayActive = true;
        ensureRelayCapture();
        scheduleIceRestart(peerId, 500);
        renderMembers();
      } else if (st === 'closed') {
        if (P.pcs.get(peerId) === pc) closePeer(peerId);
      }
    };

    if (shouldOffer) {
      negotiatePeer(peerId, false);
    }
    return pc;
  }

  function applyRemoteAudioState(peerId) {
    const m = P.members.get(peerId);
    const blocked = isPeerBlocked(peerId);
    const silent = P.deafened || blocked || !!(m && m.localMuted);
    setPeerAudioEnabled(peerId, !silent);
    const au = P.audios.get(peerId);
    if (!au) return;
    applySpeakerphoneToAudio(au);
    au.muted = silent;
  }

  function applyAllRemoteAudio() {
    for (const peerId of P.audios.keys()) applyRemoteAudioState(peerId);
  }

  async function onSignal(msg) {
    if (!msg || msg.to !== P.id || !msg.from || msg.from === P.id) return;
    if (msg.t === 'offer' && msg.sdp) {
      const pc = ensurePeerConnection(msg.from, false);
      const meta = P.peerMeta.get(msg.from);
      if (!pc || !meta) return;
      const readyForOffer = !meta.makingOffer && (pc.signalingState === 'stable' || meta.isSettingRemoteAnswerPending);
      const offerCollision = !readyForOffer;
      meta.ignoreOffer = !meta.polite && offerCollision;
      if (meta.ignoreOffer) return;
      try {
        if (offerCollision && pc.signalingState !== 'stable') {
          try { await pc.setLocalDescription({ type: 'rollback' }); } catch (e) {}
        }
        await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
        await flushIceQueue(msg.from, pc, meta);
        // Réutilise exactement le transceiver mid=0 créé par l'offre distante et attache le micro AVANT createAnswer()
        const tr = getAudioTransceiver(pc, meta);
        if (tr) {
          try { tr.direction = 'sendrecv'; } catch (e) {}
          const localTrack = P.stream && P.stream.getAudioTracks ? P.stream.getAudioTracks()[0] : null;
          if (localTrack && tr.sender && tr.sender.track !== localTrack) {
            try { await tr.sender.replaceTrack(localTrack); } catch (e) {}
          }
        } else if (P.stream) {
          attachLocalTrackToPeer(msg.from, pc, false);
        }
        const ans = await pc.createAnswer();
        await pc.setLocalDescription(ans);
        pub('sig', { t: 'answer', from: P.id, to: msg.from, sdp: pc.localDescription }, 1);
      } catch (e) {}
    } else if (msg.t === 'answer' && msg.sdp) {
      const pc = P.pcs.get(msg.from);
      const meta = P.peerMeta.get(msg.from);
      if (!pc || !meta) return;
      if (pc.signalingState !== 'have-local-offer') return;
      try {
        meta.isSettingRemoteAnswerPending = true;
        await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
        meta.isSettingRemoteAnswerPending = false;
        await flushIceQueue(msg.from, pc, meta);
        if (P.stream) attachLocalTrackToPeer(msg.from, pc, false);
      } catch (e) {
        meta.isSettingRemoteAnswerPending = false;
      }
    } else if (msg.t === 'key') {
      await receiveWrappedRoomKey(msg);
    } else if (msg.t === 'ice' && msg.c) {
      const pc = P.pcs.get(msg.from) || ensurePeerConnection(msg.from, false);
      const meta = P.peerMeta.get(msg.from);
      if (!pc || !meta) return;
      if (!pc.remoteDescription || !pc.remoteDescription.type) {
        if (meta.iceQueue.length < 120) meta.iceQueue.push(msg.c);
        return;
      }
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
      gameRoom: P.isHost ? P.gameRoom : '',
      friendCode: FR.myCode,
      joinedAt: me.joinedAt,
      pub: P.e2ee.pubJwk || null,
      hasKey: !!P.e2ee.ready,
      ep: P.e2ee.epoch || 0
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
    resetE2EE();
    syncSelfMember();
    addSystemMessage(isHost ? '🔒 Party chiffrée créée · Code ' + code : '🔒 Connexion chiffrée à la Party ' + code + '…');
    initE2EE(code, !!isHost);
    renderAll();
    publishPresence(false);

    bindAudioUnlockGesture();
    unlockPartyAudio();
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
        c.subscribe([topic('state'), topic('chat'), topic('sig'), topic('voice')], { qos: 1 }, () => {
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
        else if (tpc.endsWith('/voice')) onVoiceMsg(o);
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

    computeTopicHash(code).then(th => {
      if (P.code !== code) return;
      P.e2ee.topicHash = th;
      tryBroker();
    }).catch(() => {
      if (P.code !== code) return;
      fail();
    });
  }

  function startHeartbeats() {
    clearInterval(P.hbTimer);
    clearInterval(P.pruneTimer);
    P.hbTimer = setInterval(() => {
      if (P.code && P.connected) {
        broadcastState('hb');
        for (const [id] of P.members) {
          if (id === P.id) continue;
          const pc = P.pcs.get(id);
          if (!pc) {
            ensurePeerConnection(id, P.id < id);
          } else if (P.stream) {
            const hasLocal = (pc.getSenders ? pc.getSenders() : []).some(s => s.track && s.track.kind === 'audio');
            if (!hasLocal) attachLocalTrackToPeer(id, pc, true);
          }
        }
      }
    }, 4000);
    P.pruneTimer = setInterval(() => {
      if (!P.code) return;
      const now = Date.now();
      let changed = false;
      for (const [id, m] of P.members) {
        if (id === P.id) continue;
        if (now - m.seen > 15000) {
          P.members.delete(id);
          P.e2ee.peerPubs.delete(id);
          P.e2ee.keySentTo.delete(id);
          dropPeerRatchet(id);
          closePeer(id);
          addSystemMessage(m.name + ' a quitté la Party');
          changed = true;
        }
      }
      if (changed) {
        if (shouldDistributeKey() && P.e2ee.ready) rotateRoomKey();
        renderAll();
      }
    }, 3000);
  }

  function onStateMsg(o) {
    if (!o || !o.id || o.id === P.id) return;
    if (o.friendCode) o.friendCode = normCode(o.friendCode);
    if (isBlockedIdentity({ id: o.id, friendCode: o.friendCode })) rememberBlockedSession({ id: o.id, friendCode: o.friendCode, name: o.name });
    if (o.t === 'who') {
      broadcastState('hb');
      return;
    }
    if ((o.t === 'play_together' || o.t === 'play_together_req' || o.t === 'speak') && isBlockedIdentity({ id: o.id, friendCode: o.friendCode || ((P.members.get(o.id) || {}).friendCode) })) {
      return;
    }
    if (o.t === 'leave') {
      const prev = P.members.get(o.id);
      if (prev) {
        P.members.delete(o.id);
        P.e2ee.peerPubs.delete(o.id);
        P.e2ee.keySentTo.delete(o.id);
        dropPeerRatchet(o.id);
        closePeer(o.id);
        addSystemMessage(prev.name + ' a quitté la Party');
        if (shouldDistributeKey() && P.e2ee.ready) rotateRoomKey();
        renderAll();
      }
      return;
    }
    if (o.t === 'play_together') {
      const room = normCode(o.room || P.code);
      if (!room) return;
      P.gameRoom = room;
      const who = String(o.by || (P.members.get(o.id) && P.members.get(o.id).name) || 'Hôte').slice(0, 18);
      addSystemMessage(T('p_play_sys_join', { name: who }));
      renderControls();
      if (!P.isHost && window.__zaki && typeof window.__zaki.playTogetherJoin === 'function') {
        const ok = window.__zaki.playTogetherJoin(room);
        if (ok) {
          closeParty();
          notify(T('p_play_toast_join', { name: who }));
        }
      }
      return;
    }
    if (o.t === 'play_together_req') {
      const who = String(o.by || (P.members.get(o.id) && P.members.get(o.id).name) || 'Ami').slice(0, 18);
      addSystemMessage(T('p_play_sys_req', { name: who }));
      if (P.isHost) notify(T('p_play_sys_req', { name: who }));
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
        localMuted: prev ? !!prev.localMuted : false,
        friendCode: normCode(o.friendCode) || (prev && prev.friendCode) || ''
      };
      if (isMemberBlocked(rec)) rec.localMuted = true;
      P.members.set(o.id, rec);
      if (isMemberBlocked(rec)) applyBlockToPeer(o.id);
      if (o.pub && o.pub.kty === 'EC' && o.pub.x && o.pub.y) {
        P.e2ee.peerPubs.set(o.id, o.pub);
        const peerEp = Number(o.ep) || 0;
        if (shouldDistributeKey() && (o.hasKey === false || peerEp < P.e2ee.epoch || P.e2ee.keySentTo.get(o.id) !== P.e2ee.epoch)) {
          sendWrappedRoomKey(o.id, o.pub, P.e2ee.epoch);
        }
      }
      if (!existed) {
        addSystemMessage(rec.name + ' a rejoint la Party');
        if (o.t === 'join') broadcastState('hb');
        if (P.id < o.id) ensurePeerConnection(o.id, true);
        else ensurePeerConnection(o.id, false);
      } else if (!P.pcs.has(o.id)) {
        ensurePeerConnection(o.id, P.id < o.id);
      }
      if (o.gameRoom && !P.isHost) P.gameRoom = normCode(o.gameRoom);
      renderHeader();
      renderMembers();
      renderActiveTabs();
      renderControls();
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
      quick: !!o.quick,
      friendCode: normCode(o.friendCode) || ((P.members.get(o.from) || {}).friendCode || '')
    });
    if (P.messages.length > 80) P.messages.shift();
    const blockedMsg = !isMe && isBlockedIdentity({ id: o.from, friendCode: o.friendCode || ((P.members.get(o.from) || {}).friendCode) });
    if (!P.open && !isMe && !blockedMsg) {
      P.unread = Math.min(99, P.unread + 1);
      renderHud();
      renderEntryBadges();
    }
    renderMessages(true);
  }

  function onChatMsg(o) {
    if (!o) return;
    if (o.e2ee === 2 && o.iv && o.ct) {
      P.e2ee.lastWirePayload = o;
      if (o.from === P.id) return;
      if (!P.e2ee.ready || !P.e2ee.roomKeyRaw || (Number(o.ep) || 0) > P.e2ee.epoch) {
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
      quick: !!quick,
      friendCode: FR.myCode
    };
    appendChatMsg(msg);
    if (HAS_CRYPTO) {
      if (P.e2ee.ready && P.e2ee.roomKeyRaw) {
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
      const oldClient = P.client;
      pub('state', { t: 'leave', id: P.id }, 1);
      setTimeout(() => { try { oldClient.end(true); } catch (e) {} }, 180);
    }
    clearInterval(P.hbTimer);
    clearInterval(P.pruneTimer);
    P.hbTimer = 0;
    P.pruneTimer = 0;
    P.client = null;
    for (const id of Array.from(P.pcs.keys())) closePeer(id);
    P.peerMeta.clear();
    P.audioBlocked = false;
    stopMic();
    P.code = '';
    P.isHost = false;
    P.gameRoom = '';
    P.connected = false;
    P.connecting = false;
    P.unread = 0;
    P.activeTab = 'voice';
    P.quickPopOpen = false;
    P.members.clear();
    P.messages = [];
    P.seenMsgIds.clear();
    resetE2EE();
    if (!silent) {
      publishPresence(false);
      notify('Tu as quitté la Party');
      renderAll();
    }
  }

  /* ---------------- UI Controls ---------------- */
  function openParty() {
    unlockPartyAudio();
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
    hideModOverlay();
    const ov = $('partyOverlay');
    if (ov) ov.classList.add('hide');
    renderHud();
    renderEntryBadges();
  }

  function toggleMute() {
    unlockPartyAudio();
    if (P.micState === 'denied' || P.micState === 'idle') {
      initMic();
      return;
    }
    P.muted = !P.muted;
    if (P.muted) { P.speaking = false; stopRelayCapture(); }
    else if (hasAnyRelayPeer()) { ensureRelayCapture(); }
    applyLocalMicTrack();
    broadcastState('hb');
    renderControls();
    renderMembers();
    renderHud();
  }

  function toggleDeafen() {
    P.deafened = !P.deafened;
    applyAllRemoteAudio();
    if (!P.deafened) unlockPartyAudio();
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
      e2eeProto.textContent = P.e2ee.supported ? 'ECDH P-256 · Ratchet AES-256-GCM' : 'Non chiffré (HTTP local)';
    }
    const e2eeEpochEl = $('partyE2eeEpochVal');
    if (e2eeEpochEl) {
      if (P.e2ee.ready && P.e2ee.epoch > 0) {
        const fmt = T('p_e2ee_epoch_fmt') || 'Époque #{ep} · Clé #{step}';
        e2eeEpochEl.textContent = fmt.replace('{ep}', String(P.e2ee.epoch)).replace('{step}', String(P.e2ee.ratchetStep));
      } else {
        e2eeEpochEl.textContent = P.e2ee.supported ? '…' : '—';
      }
    }
    if (e2eeHint) {
      e2eeHint.textContent = P.e2ee.supported
        ? (T('p_e2ee_hint') || 'Identique chez tous les membres de cette Party')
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

    if (!(live.status === 'party' && live.partyCode && live.partyCode === P.code)) {
      const cBtn = document.createElement('button');
      cBtn.type = 'button';
      cBtn.className = 'pf-btn call';
      cBtn.textContent = '📞';
      cBtn.setAttribute('aria-label', T('p_call_btn') + ' ' + live.name);
      cBtn.addEventListener('click', () => startOutgoingCall(live.code, live.name));
      acts.appendChild(cBtn);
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
    const list = FR.friends.filter(f => !isFriendBlocked(f.code)).map(getFriendLive).sort((a, b) => {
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
    const txt = $('partyMicBannerTxt');
    const retry = $('partyMicRetry');
    if (!P.code) {
      b.classList.add('hide');
      return;
    }
    if (P.micState === 'requesting') {
      b.classList.remove('hide');
      if (txt) txt.textContent = 'Activation du micro…';
      if (retry) retry.classList.add('hide');
      return;
    }
    if (P.micState === 'denied') {
      b.classList.remove('hide');
      if (txt) txt.textContent = 'Micro non autorisé — le chat écrit reste actif';
      if (retry) { retry.textContent = 'Réessayer'; retry.classList.remove('hide'); }
      return;
    }
    if (P.audioBlocked) {
      b.classList.remove('hide');
      if (txt) txt.textContent = '🔊 Appuie pour activer le son';
      if (retry) { retry.textContent = 'Activer'; retry.classList.remove('hide'); }
      return;
    }
    b.classList.add('hide');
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
      st.className = 'pm-st' + (m.speaking && !isMemberBlocked(m) ? ' live' : m.muted || m.localMuted || isMemberBlocked(m) ? ' muted' : '');
      const peerPc = !isMe ? P.pcs.get(m.id) : null;
      const peerMeta = !isMe ? P.peerMeta.get(m.id) : null;
      const rtcOk = !!(peerPc && (peerPc.iceConnectionState === 'connected' || peerPc.iceConnectionState === 'completed'));
      const relayOk = !!(peerMeta && peerMeta.relayActive);
      if (!isMe && isMemberBlocked(m)) { st.textContent = T('p_blocked_status'); st.classList.add('blocked'); }
      else if (m.localMuted) st.textContent = 'Muet (pour toi)';
      else if (m.speaking) st.textContent = 'En train de parler…';
      else if (m.muted) st.textContent = 'Micro coupé';
      else if (!isMe && !rtcOk && relayOk) st.textContent = 'Vocal actif (relais)';
      else if (!isMe && !rtcOk) st.textContent = 'Connexion vocale…';
      else st.textContent = 'Vocal actif';

      info.appendChild(top);
      info.appendChild(st);

      const right = document.createElement('div');
      right.className = 'pm-right';
      if (m.speaking && !m.localMuted && !isMemberBlocked(m)) {
        const eq = document.createElement('span');
        eq.className = 'pm-eq';
        eq.innerHTML = '<i></i><i></i><i></i>';
        right.appendChild(eq);
      }
      const blocked = !isMe && isMemberBlocked(m);
      if (blocked) row.classList.add('blocked');
      if (!isMe) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pm-mute' + (m.localMuted || blocked ? ' off' : '');
        btn.textContent = (m.localMuted || blocked) ? '🔇' : '🔊';
        btn.setAttribute('aria-label', m.localMuted ? 'Rétablir le son de ' + m.name : 'Couper le son de ' + m.name);
        btn.disabled = blocked;
        btn.addEventListener('click', () => togglePeerMute(m.id));
        right.appendChild(btn);
        const rBtn = document.createElement('button');
        rBtn.type = 'button';
        rBtn.className = 'pm-mod rep';
        rBtn.textContent = '⚑';
        rBtn.title = T('p_report');
        rBtn.setAttribute('aria-label', T('p_report') + ' ' + m.name);
        rBtn.addEventListener('click', () => openReport(targetFromMember(m)));
        right.appendChild(rBtn);
        const bBtn = document.createElement('button');
        bBtn.type = 'button';
        bBtn.className = 'pm-mod ' + (blocked ? 'unb' : 'blk');
        bBtn.textContent = blocked ? '✓' : '🚫';
        bBtn.title = blocked ? T('p_unblock') : T('p_block');
        bBtn.setAttribute('aria-label', (blocked ? T('p_unblock') : T('p_block')) + ' ' + m.name);
        bBtn.addEventListener('click', () => blocked ? unblockPlayer(targetFromMember(m)) : confirmBlock(targetFromMember(m)));
        right.appendChild(bBtn);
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

  function playTogether() {
    if (!P.code) return false;
    if (window.__zaki && typeof window.__zaki.canPlayOnline === 'function' && !window.__zaki.canPlayOnline()) {
      notify(T('p_parent_blocked'));
      return false;
    }
    const prof = myProfile();
    if (P.isHost) {
      P.gameRoom = P.code;
      const ok = window.__zaki && typeof window.__zaki.playTogetherHost === 'function' ? window.__zaki.playTogetherHost(P.code) : false;
      if (!ok) return false;
      pub('state', { t: 'play_together', id: P.id, room: P.code, by: prof.name, ts: Date.now() }, 1);
      addSystemMessage(T('p_play_sys_host', { name: prof.name, code: P.code }));
      closeParty();
      renderControls();
      renderHud();
      return true;
    }
    const targetRoom = P.gameRoom || P.code;
    const ok = window.__zaki && typeof window.__zaki.playTogetherJoin === 'function' ? window.__zaki.playTogetherJoin(targetRoom) : false;
    if (!ok) return false;
    if (!P.gameRoom) pub('state', { t: 'play_together_req', id: P.id, by: prof.name, ts: Date.now() }, 1);
    closeParty();
    renderControls();
    renderHud();
    return true;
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
    const playBtn = $('partyPlayBtn');
    if (playBtn) {
      const joining = !P.isHost && !!P.gameRoom;
      playBtn.className = 'p-playbtn' + (P.gameRoom ? ' inroom' : '');
      playBtn.innerHTML = '🎮 <span>' + (joining ? T('p_join_game') : T('p_play_together')) + '</span>';
    }
    if (micBtn) {
      const micOff = P.muted || P.micState !== 'ready';
      micBtn.className = 'p-ctrl ' + (micOff ? 'off' : 'on');
      micBtn.innerHTML = micOff ? '🔇 <span>' + T('p_mic_off') + '</span>' : '🎙️ <span>' + T('p_mic_on') + '</span>';
    }
    if (sndBtn) {
      sndBtn.className = 'p-ctrl ' + (P.deafened ? 'off' : 'blue');
      sndBtn.innerHTML = P.deafened ? '🔇 <span>' + T('p_snd_off') + '</span>' : '🔊 <span>' + T('p_snd_on') + '</span>';
    }
    const spkBtn = $('partySpkBtn');
    if (spkBtn) {
      spkBtn.className = 'p-ctrl ' + (P.speakerphone ? 'spk-on' : 'spk-ear');
      spkBtn.innerHTML = P.speakerphone ? '🔊 <span>' + T('p_spk_on') + '</span>' : '📞 <span>' + T('p_spk_ear') + '</span>';
      spkBtn.setAttribute('aria-pressed', P.speakerphone ? 'true' : 'false');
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
      if (!m.me && isBlockedIdentity({ id: m.from, friendCode: m.friendCode })) continue;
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
      if (!m.me) {
        const acts = document.createElement('div');
        acts.className = 'pc-acts';
        const rBtn = document.createElement('button');
        rBtn.type = 'button';
        rBtn.textContent = T('p_report');
        rBtn.addEventListener('click', () => openReport(targetFromMessage(m)));
        const bBtn = document.createElement('button');
        bBtn.type = 'button';
        bBtn.textContent = T('p_block');
        bBtn.addEventListener('click', () => confirmBlock(targetFromMessage(m)));
        acts.appendChild(rBtn);
        acts.appendChild(bBtn);
        wrap.appendChild(acts);
      }
      box.appendChild(wrap);
    }
    if (scroll) scrollMessagesToBottom();
  }

  let _lastHudLayoutKey = '', _lastHudMusOff = null, _lastHudMicOff = null, _lastHudLabel = null;
  function renderHud(forceLayout) {
    const hud = $('partyHud');
    if (!hud) return;
    const inParty = !!P.code;
    const showHud = inParty && !P.open;
    hud.classList.toggle('hide', !showHud);
    if (!showHud) {
      _lastHudLayoutKey = '';
      const pop = $('partyQuickPop');
      if (pop) pop.classList.add('hide');
      return;
    }

    const gState = (window.__zaki && window.__zaki.state) || 'lobby';
    const inRace = gState !== 'lobby';
    hud.classList.toggle('inrace', !!inRace);
    const hqEl = $('hq');
    const layoutKey = gState + '|' + !!(hqEl && hqEl.offsetParent);
    if (forceLayout || layoutKey !== _lastHudLayoutKey) {
      _lastHudLayoutKey = layoutKey;
      if (window.__zaki && window.__zaki.applyPartyHudLayout) window.__zaki.applyPartyHudLayout(!!inRace);
    }

    const speakers = Array.from(P.members.values()).filter(m => m.speaking && !m.localMuted && !isMemberBlocked(m));
    const label = $('partyHudLabel');
    const eq = $('partyHudEq');
    const dot = $('partyHudDot');
    const nextLabel = speakers.length ? speakers[0].name : ('PARTY · ' + P.members.size);
    if (nextLabel !== _lastHudLabel) {
      _lastHudLabel = nextLabel;
      if (label) label.textContent = nextLabel;
    }
    if (speakers.length) {
      if (eq) eq.classList.remove('hide');
      if (dot) dot.classList.add('speaking');
    } else {
      if (eq) eq.classList.add('hide');
      if (dot) dot.classList.remove('speaking');
    }

    const micBtn = $('partyHudMic');
    if (micBtn) {
      const micOff = P.muted || P.micState !== 'ready';
      if (micOff !== _lastHudMicOff) {
        _lastHudMicOff = micOff;
        micBtn.className = 'ph-btn ' + (micOff ? 'off' : 'on');
        micBtn.textContent = micOff ? '🔇' : '🎙️';
      }
    }
    const musHudBtn = $('partyHudMusic');
    if (musHudBtn) {
      const musOff = isGameMusicMuted();
      if (musOff !== _lastHudMusOff) {
        _lastHudMusOff = musOff;
        musHudBtn.className = 'ph-btn ' + (musOff ? 'off' : 'mus');
        musHudBtn.innerHTML = musOff ? '<svg class="pmus-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><circle cx="6" cy="18" r="3" fill="#fff" opacity=".55"/><circle cx="18" cy="16" r="3" fill="#fff" opacity=".55"/><line x1="3" y1="3" x2="21" y2="21" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>' : '<svg class="pmus-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="18" cy="16" r="3" fill="#fff"/></svg>';
        musHudBtn.setAttribute('aria-label', musOff ? T('p_mus_aria_on') : T('p_mus_aria_off'));
        musHudBtn.setAttribute('aria-pressed', musOff ? 'true' : 'false');
      }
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
    bind('partyPlayBtn', playTogether);
    bind('partyMusicBtn', toggleGameMusic);
    bind('partySpkBtn', toggleSpeakerphone);
    bind('zakiCallSpkBtn', toggleSpeakerphone);
    bind('zakiCallAccept', () => {
      if (CALL.incoming) acceptIncomingCall(CALL.incoming.roomCode, CALL.incoming.callerName, CALL.incoming.callId);
    });
    bind('zakiCallDecline', () => {
      declineIncomingCall(CALL.incoming ? CALL.incoming.callId : '');
    });
    bind('partyOutCallCancel', () => cancelOutgoingCall(false));
    wireCallInput('partyCallInput', 'partyCallBtn');
    wireCallInput('partyCallInputActive', 'partyCallBtnActive');
    renderCallRecents();
    renderControls();
    checkIncomingCallDeepLink();
    bind('partyLeaveBtn', () => leaveParty(false));
    bind('partyBlockedBtn', openBlockedList);
    const blockedBtn = $('partyBlockedBtn');
    if (blockedBtn) blockedBtn.textContent = T('p_blocked_btn');
    const modOv = $('partyModOverlay');
    if (modOv) {
      modOv.addEventListener('click', ev => {
        if (ev.target === modOv) hideModOverlay();
      });
    }
    document.addEventListener('keydown', ev => {
      if (ev.key !== 'Escape') return;
      const ov = $('partyModOverlay');
      if (ov && !ov.classList.contains('hide')) {
        ev.preventDefault();
        hideModOverlay();
      }
    });
    bind('partyMicRetry', () => {
      if (P.audioBlocked) unlockPartyAudio();
      else initMic();
    });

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
    let _lastSyncedGameState = '';
    setInterval(() => {
      const gState = (window.__zaki && window.__zaki.state) || 'lobby';
      if (P.code && !P.open && gState !== _lastSyncedGameState) {
        _lastSyncedGameState = gState;
        renderHud();
      }
      if (FR.connected) {
        const st = getMyStatus();
        const prof = myProfile();
        const sig = st.status + '|' + st.partyCode + '|' + prof.name;
        if (sig !== FR.lastSig) publishPresence(false);
      }
    }, 1000);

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
      renderOutCallBar();
      renderCallOverlay();
      renderCallRecents();
      const blockedBtn = $('partyBlockedBtn');
      if (blockedBtn) blockedBtn.textContent = T('p_blocked_btn');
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
  /* ---------------- Speakerphone / Earpiece Routing ---------------- */
  function ensureRelayMasterGain(ctx) {
    if (!ctx) return null;
    if (!P.relayMasterGain || P.relayMasterGain.context !== ctx) {
      try {
        P.relayMasterGain = ctx.createGain();
        P.relayMasterGain.gain.value = P.speakerphone ? 1.0 : 0.42;
        P.relayMasterGain.connect(ctx.destination);
      } catch (e) {
        P.relayMasterGain = null;
      }
    }
    return P.relayMasterGain;
  }

  function routeAudioSink(au, isSpeaker) {
    if (!au || typeof au.setSinkId !== 'function') return;
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.enumerateDevices !== 'function') {
      try { au.setSinkId('default').catch(() => {}); } catch (e) {}
      return;
    }
    navigator.mediaDevices.enumerateDevices().then(devs => {
      const outs = devs.filter(d => d.kind === 'audiooutput' && d.deviceId);
      if (!outs.length) return;
      let chosen = null;
      if (isSpeaker) {
        chosen = outs.find(d => /speaker|haut|altavoz|lautsprecher/i.test(d.label || '')) || outs.find(d => d.deviceId === 'default') || outs[0];
      } else {
        chosen = outs.find(d => /ear|receiver|communications|headset|ecouteur|écouteur/i.test(d.label || '')) || outs.find(d => d.deviceId === 'communications') || outs.find(d => d.deviceId === 'default') || outs[0];
      }
      if (chosen && chosen.deviceId) {
        au.setSinkId(chosen.deviceId).catch(() => {});
      }
    }).catch(() => {});
  }

  function applySpeakerphoneToAudio(au) {
    if (!au) return;
    try { au.volume = P.speakerphone ? 1.0 : 0.42; } catch (e) {}
    routeAudioSink(au, P.speakerphone);
  }

  function notifyNativeSpeakerphone(enabled) {
    const val = !!enabled;
    try {
      if (window.ZakiNative && typeof window.ZakiNative.setSpeakerphone === 'function') {
        window.ZakiNative.setSpeakerphone(val);
      }
    } catch (e) {}
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.zakiNative) {
        window.webkit.messageHandlers.zakiNative.postMessage({ action: 'setSpeakerphone', enabled: val });
      }
    } catch (e) {}
  }

  function setSpeakerphone(enabled, opts) {
    const o = opts || {};
    const val = !!enabled;
    P.speakerphone = val;
    try { localStorage.setItem(LS_SPEAKER, val ? '1' : '0'); } catch (e) {}
    if (!o.fromNative) notifyNativeSpeakerphone(val);
    for (const au of P.audios.values()) applySpeakerphoneToAudio(au);
    for (const au of P.audioPool) applySpeakerphoneToAudio(au);
    if (P.relayMasterGain) {
      try { P.relayMasterGain.gain.value = val ? 1.0 : 0.42; } catch (e) {}
    }
    renderControls();
    renderCallOverlay();
    if (o.toast) notify(T(val ? 'p_spk_toast_on' : 'p_spk_toast_ear'));
    return val;
  }

  function toggleSpeakerphone() {
    return setSpeakerphone(!P.speakerphone, { toast: true });
  }

  /* ---------------- WhatsApp-style Calls + Native Lock-Screen Bridge ---------------- */
  function loadCallRecents() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_CALL_RECENTS) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.filter(r => r && r.code).slice(0, 4);
    } catch (e) { return []; }
  }

  function saveCallRecents() {
    try { localStorage.setItem(LS_CALL_RECENTS, JSON.stringify(CALL.recents.slice(0, 4))); } catch (e) {}
  }

  function recordRecentCall(code, name) {
    const c = normCode(code);
    if (!c) return;
    const label = (name && String(name).trim()) || c;
    CALL.recents = [{ code: c, name: label, ts: Date.now() }]
      .concat(CALL.recents.filter(r => r.code !== c))
      .slice(0, 4);
    saveCallRecents();
    renderCallRecents();
  }

  function loadPushToken() {
    try { return JSON.parse(localStorage.getItem(LS_PUSH_TOKEN) || 'null'); } catch (e) { return null; }
  }

  const CALL = {
    myTopic: '',
    outgoing: null,
    incoming: null,
    pendingPubs: [],
    recents: loadCallRecents(),
    pushToken: loadPushToken(),
    ringCtx: null,
    ringTimer: 0
  };

  async function sha256Hex(str) {
    const txt = String(str || '');
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {}
    }
    let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
    for (let i = 0; i < txt.length; i++) {
      h1 = Math.imul(h1 ^ txt.charCodeAt(i), 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ txt.charCodeAt(i), 0x85ebca6b) >>> 0;
    }
    return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).repeat(4);
  }

  async function computeCallTopic(id) {
    const clean = normCode(id);
    if (!clean) return '';
    const hex = await sha256Hex(clean);
    return 'zakigame7/call/' + hex;
  }

  async function subscribeMyCallTopic() {
    if (!FR.myCode) return;
    if (!CALL.myTopic) CALL.myTopic = await computeCallTopic(FR.myCode);
    if (CALL.myTopic && FR.client && FR.connected) {
      try { FR.client.subscribe(CALL.myTopic, { qos: 1 }); } catch (e) {}
    }
  }

  function flushPendingCallPubs() {
    if (!FR.client || !FR.connected || !CALL.pendingPubs.length) return;
    const queue = CALL.pendingPubs.splice(0);
    for (const item of queue) {
      try { FR.client.publish(item.topic, JSON.stringify(item.payload), { qos: 1 }); } catch (e) {}
    }
  }

  async function publishCallSignal(targetId, payload) {
    const topic = await computeCallTopic(targetId);
    if (!topic) return;
    if (FR.client && FR.connected) {
      try { FR.client.publish(topic, JSON.stringify(payload), { qos: 1 }); } catch (e) {}
    } else {
      CALL.pendingPubs.push({ topic, payload });
      ensurePresenceConnected();
    }
  }

  function playRingBurst() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!CALL.ringCtx || CALL.ringCtx.state === 'closed') CALL.ringCtx = new AC();
      const ctx = CALL.ringCtx;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      const notes = [
        { f: 523.25, t: 0.0, d: 0.22 },
        { f: 659.25, t: 0.24, d: 0.28 },
        { f: 783.99, t: 0.56, d: 0.34 }
      ];
      for (const n of notes) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, now + n.t);
        g.gain.setValueAtTime(0.0001, now + n.t);
        g.gain.exponentialRampToValueAtTime(P.speakerphone ? 0.14 : 0.06, now + n.t + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.02);
      }
    } catch (e) {}
  }

  function startRingtone() {
    stopRingtone();
    playRingBurst();
    CALL.ringTimer = setInterval(playRingBurst, 2200);
  }

  function stopRingtone() {
    if (CALL.ringTimer) {
      clearInterval(CALL.ringTimer);
      CALL.ringTimer = 0;
    }
    if (CALL.ringCtx) {
      try { CALL.ringCtx.close(); } catch (e) {}
      CALL.ringCtx = null;
    }
  }

  function renderOutCallBar() {
    const bar = $('partyOutCallBar');
    const txt = $('partyOutCallTxt');
    if (!bar) return;
    if (!CALL.outgoing) {
      bar.classList.add('hide');
      return;
    }
    bar.classList.remove('hide');
    if (txt) txt.textContent = T('p_call_calling', { name: CALL.outgoing.targetName || CALL.outgoing.targetId });
  }

  function renderCallRecents() {
    const box = $('partyCallRecents');
    if (!box) return;
    if (!CALL.recents.length) {
      box.classList.add('hide');
      box.innerHTML = '';
      return;
    }
    box.classList.remove('hide');
    box.innerHTML = '';
    const lbl = document.createElement('span');
    lbl.className = 'pf-rec-lbl';
    lbl.textContent = T('p_call_recents');
    box.appendChild(lbl);
    for (const r of CALL.recents) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'pf-rec-chip';
      chip.textContent = '📞 ' + (r.name && r.name !== r.code ? r.name : r.code);
      chip.addEventListener('click', () => startOutgoingCall(r.code, r.name));
      box.appendChild(chip);
    }
  }

  function renderCallOverlay() {
    const ov = $('zakiCallOverlay');
    if (!ov) return;
    const spkBtn = $('zakiCallSpkBtn');
    if (spkBtn) {
      spkBtn.className = 'zc-btn spk ' + (P.speakerphone ? 'spk-on' : 'spk-ear');
      spkBtn.innerHTML = P.speakerphone ? '🔊 <span>' + T('p_spk_on') + '</span>' : '📞 <span>' + T('p_spk_ear') + '</span>';
      spkBtn.setAttribute('aria-pressed', P.speakerphone ? 'true' : 'false');
    }
    if (!CALL.incoming) {
      ov.classList.add('hide');
      return;
    }
    const inc = CALL.incoming;
    const av = $('zakiCallAvatar');
    const nm = $('zakiCallName');
    const rm = $('zakiCallRoom');
    const sub = $('zakiCallSub');
    const badge = $('zakiCallBadge');
    if (badge) badge.textContent = T('p_call_incoming_badge');
    if (sub) sub.textContent = T('p_call_incoming_sub');
    if (nm) nm.textContent = inc.callerName || T('p_call_unknown');
    if (rm) rm.textContent = '#' + (inc.roomCode || '----');
    if (av) {
      av.innerHTML = '';
      av.style.background = hashColor(inc.callerName || inc.roomCode || 'Z');
      const imgSrc = inc.callerAvatar || (inc.callerSkin ? 'thumbs/' + String(inc.callerSkin).replace(/[^a-z0-9_-]/gi, '') + '.png' : '');
      if (imgSrc) {
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = '';
        img.onerror = () => { av.innerHTML = ''; av.textContent = (inc.callerName || 'Z')[0].toUpperCase(); };
        av.appendChild(img);
      } else {
        av.textContent = (inc.callerName || 'Z')[0].toUpperCase();
      }
    }
    ov.classList.remove('hide');
  }

  function startOutgoingCall(rawTarget, displayName) {
    const targetId = normCode(rawTarget);
    if (!targetId) return false;
    if (targetId === FR.myCode) {
      notify(T('p_call_self'));
      return false;
    }
    if (isFriendBlocked(targetId)) {
      notify(T('p_friend_blocked'));
      return false;
    }
    const friend = FR.friends.find(f => f.code === targetId);
    const targetName = (displayName && String(displayName).trim()) || (friend && friend.name) || targetId;
    recordRecentCall(targetId, targetName);

    unlockPartyAudio();
    if (!P.code) connectParty(newCode(), true);
    if (CALL.outgoing) cancelOutgoingCall(true);

    const callId = 'call_' + Date.now().toString(36) + '_' + randChars(4);
    const me = myProfile();
    const roomCode = P.code;
    const payload = {
      t: 'call_ring',
      callId,
      roomCode,
      callerId: FR.myCode,
      callerName: me.name,
      callerAvatar: me.avatar || '',
      ts: Date.now()
    };

    const timer = setTimeout(() => {
      if (CALL.outgoing && CALL.outgoing.callId === callId) {
        cancelOutgoingCall(true);
        notify(T('p_call_no_answer'));
      }
    }, CALL_TIMEOUT_MS);

    CALL.outgoing = { callId, targetId, targetName, roomCode, timer };
    renderOutCallBar();
    publishCallSignal(targetId, payload);

    // Optional native bridge & Firestore signal for locked-screen FCM/PushKit wake-up
    const nativePayload = { callId, targetId, roomCode, callerName: me.name, callerId: FR.myCode };
    try {
      if (window.ZakiNative && typeof window.ZakiNative.startOutgoingCall === 'function') {
        window.ZakiNative.startOutgoingCall(JSON.stringify(nativePayload));
      }
    } catch (e) {}
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.zakiNative) {
        window.webkit.messageHandlers.zakiNative.postMessage(Object.assign({ action: 'startOutgoingCall' }, nativePayload));
      }
    } catch (e) {}
    try {
      if (window.firebase && typeof window.firebase.firestore === 'function' && window.firebase.apps && window.firebase.apps.length) {
        sha256Hex(targetId).then(targetHash => {
          window.firebase.firestore().collection('callSignals').doc(callId).set({
            callId,
            targetHash,
            roomCode,
            callerId: FR.myCode,
            callerName: me.name,
            createdAt: Date.now()
          }).catch(() => {});
        }).catch(() => {});
      }
    } catch (e) {}

    return true;
  }

  function cancelOutgoingCall(silent) {
    const out = CALL.outgoing;
    if (!out) return;
    clearTimeout(out.timer);
    CALL.outgoing = null;
    renderOutCallBar();
    publishCallSignal(out.targetId, { t: 'call_cancel', callId: out.callId, from: FR.myCode });
    if (!silent) notify(T('p_call_cancelled'));
  }

  function receiveIncomingCall(data) {
    const d = data || {};
    const roomCode = normCode(d.roomCode || d.room || '');
    if (!roomCode) return { ok: false, reason: 'missing_roomCode' };
    const callId = String(d.callId || ('in_' + Date.now().toString(36)));
    const callerName = String(d.callerName || T('p_call_unknown')).trim() || T('p_call_unknown');
    const callerId = normCode(d.callerId || '');
    const callerAvatar = d.callerAvatar || '';
    const callerSkin = d.callerSkin || '';
    if (callerId && isFriendBlocked(callerId)) return { ok: false, reason: 'blocked' };

    if (d.autoAccept) {
      CALL.incoming = { callId, roomCode, callerId, callerName, callerAvatar, callerSkin, timer: 0 };
      acceptIncomingCall(roomCode, callerName, callId);
      return { ok: true, callId, roomCode, autoAccept: true };
    }

    if (CALL.incoming && CALL.incoming.timer) clearTimeout(CALL.incoming.timer);
    const timer = setTimeout(() => {
      if (CALL.incoming && CALL.incoming.callId === callId) {
        stopRingtone();
        CALL.incoming = null;
        renderCallOverlay();
      }
    }, CALL_TIMEOUT_MS);

    CALL.incoming = { callId, roomCode, callerId, callerName, callerAvatar, callerSkin, timer };
    renderCallOverlay();
    startRingtone();
    return { ok: true, callId, roomCode, autoAccept: false };
  }

  function acceptIncomingCall(roomCode, callerName, callId) {
    const inc = CALL.incoming;
    const code = normCode(roomCode || (inc && inc.roomCode) || '');
    const cid = callId || (inc && inc.callId) || '';
    const callerId = inc ? inc.callerId : '';
    if (inc && inc.timer) clearTimeout(inc.timer);
    CALL.incoming = null;
    stopRingtone();
    renderCallOverlay();

    if (callerId) {
      publishCallSignal(callerId, { t: 'call_accept', callId: cid, roomCode: code, from: FR.myCode, name: myProfile().name });
    }
    try {
      if (window.ZakiNative && typeof window.ZakiNative.onCallAccepted === 'function') {
        window.ZakiNative.onCallAccepted(cid, code);
      }
    } catch (e) {}
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.zakiNative) {
        window.webkit.messageHandlers.zakiNative.postMessage({ action: 'callAccepted', callId: cid, roomCode: code });
      }
    } catch (e) {}

    if (code) {
      unlockPartyAudio();
      P.muted = false;
      notifyNativeSpeakerphone(P.speakerphone);
      connectParty(code, false);
      openParty();
    }
    return { ok: !!code, roomCode: code, callerName: callerName || (inc && inc.callerName) || '' };
  }

  function declineIncomingCall(callId) {
    const inc = CALL.incoming;
    const cid = callId || (inc && inc.callId) || '';
    const callerId = inc ? inc.callerId : '';
    if (inc && inc.timer) clearTimeout(inc.timer);
    CALL.incoming = null;
    stopRingtone();
    renderCallOverlay();

    if (callerId) {
      publishCallSignal(callerId, { t: 'call_decline', callId: cid, from: FR.myCode, name: myProfile().name });
    }
    try {
      if (window.ZakiNative && typeof window.ZakiNative.onCallDeclined === 'function') {
        window.ZakiNative.onCallDeclined(cid);
      }
    } catch (e) {}
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.zakiNative) {
        window.webkit.messageHandlers.zakiNative.postMessage({ action: 'callDeclined', callId: cid });
      }
    } catch (e) {}
    return { ok: true, callId: cid };
  }

  function onCallMsg(o) {
    if (!o || !o.t) return;
    if (o.t === 'call_ring' && o.roomCode) {
      if (o.callerId && normCode(o.callerId) === FR.myCode) return;
      if (o.callerId && isFriendBlocked(o.callerId)) return;
      if (P.code && normCode(o.roomCode) === P.code) return;
      receiveIncomingCall({
        callId: o.callId,
        roomCode: o.roomCode,
        callerId: o.callerId,
        callerName: o.callerName,
        callerAvatar: o.callerAvatar,
        callerSkin: o.callerSkin,
        autoAccept: false
      });
    } else if (o.t === 'call_cancel') {
      if (CALL.incoming && (!o.callId || CALL.incoming.callId === o.callId)) {
        if (CALL.incoming.timer) clearTimeout(CALL.incoming.timer);
        CALL.incoming = null;
        stopRingtone();
        renderCallOverlay();
      }
    } else if (o.t === 'call_accept') {
      if (CALL.outgoing && (!o.callId || CALL.outgoing.callId === o.callId)) {
        clearTimeout(CALL.outgoing.timer);
        const nm = o.name || CALL.outgoing.targetName || CALL.outgoing.targetId;
        CALL.outgoing = null;
        renderOutCallBar();
        notify(T('p_call_answered', { name: nm }));
      }
    } else if (o.t === 'call_decline') {
      if (CALL.outgoing && (!o.callId || CALL.outgoing.callId === o.callId)) {
        clearTimeout(CALL.outgoing.timer);
        const nm = o.name || CALL.outgoing.targetName || CALL.outgoing.targetId;
        CALL.outgoing = null;
        renderOutCallBar();
        notify(T('p_call_declined', { name: nm }));
      }
    }
  }

  function registerPushToken(platform, token) {
    const plat = String(platform || '').toLowerCase();
    const tok = String(token || '').trim();
    if (!tok) return { ok: false, reason: 'missing_token' };
    const rec = { platform: plat || 'unknown', token: tok, callId: FR.myCode, updatedAt: Date.now() };
    CALL.pushToken = rec;
    try { localStorage.setItem(LS_PUSH_TOKEN, JSON.stringify(rec)); } catch (e) {}
    try {
      if (window.firebase && typeof window.firebase.firestore === 'function' && window.firebase.apps && window.firebase.apps.length) {
        sha256Hex(FR.myCode).then(docId => {
          window.firebase.firestore().collection('pushTokens').doc(docId).set(rec, { merge: true }).catch(() => {});
        }).catch(() => {});
      }
    } catch (e) {}
    return { ok: true, platform: rec.platform, callId: FR.myCode };
  }

  function wireCallInput(inputId, btnId) {
    const inp = $(inputId);
    const btn = $(btnId);
    const submit = () => {
      if (!inp) return;
      const v = normCode(inp.value);
      if (!v) return;
      if (startOutgoingCall(v)) inp.value = '';
    };
    if (btn) btn.addEventListener('click', submit);
    if (inp) {
      inp.addEventListener('input', () => { inp.value = normCode(inp.value); });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    }
  }

  function checkIncomingCallDeepLink() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const roomCode = normCode(params.get('incomingCall') || '');
      if (!roomCode) return;
      const callerName = params.get('caller') || T('p_call_unknown');
      const callerSkin = params.get('skin') || '';
      const callId = params.get('callId') || ('dl_' + Date.now().toString(36));
      const autoAccept = params.get('autoAccept') === '1' || params.get('autoAccept') === 'true';
      params.delete('incomingCall');
      params.delete('caller');
      params.delete('skin');
      params.delete('callId');
      params.delete('autoAccept');
      const qs = params.toString();
      const cleanUrl = window.location.pathname + (qs ? '?' + qs : '') + (window.location.hash || '');
      try { window.history.replaceState(null, '', cleanUrl); } catch (e) {}
      receiveIncomingCall({ callId, roomCode, callerName, callerSkin, autoAccept });
    } catch (e) {}
  }

  window.ZakiNativeCall = {
    registerPushToken,
    receiveIncomingCall,
    acceptCall: acceptIncomingCall,
    declineCall: declineIncomingCall,
    setSpeakerphoneState: enabled => {
      const val = setSpeakerphone(!!enabled, { fromNative: true });
      return { ok: true, speakerphone: val };
    },
    getPlayerCallId: () => FR.myCode
  };

  window.__zakiParty = {
    open: openParty,
    close: closeParty,
    create: code => connectParty(code || newCode(), true),
    join: code => connectParty(code, false),
    leave: () => leaveParty(false),
    sendChat,
    playTogether,
    toggleMute,
    toggleDeafen,
    setSpeakerphone,
    toggleSpeakerphone,
    startOutgoingCall,
    cancelOutgoingCall,
    get speakerphone() { return P.speakerphone; },
    get callState() { return { incoming: CALL.incoming ? { callId: CALL.incoming.callId, roomCode: CALL.incoming.roomCode, callerName: CALL.incoming.callerName } : null, outgoing: CALL.outgoing ? { callId: CALL.outgoing.callId, targetId: CALL.outgoing.targetId, targetName: CALL.outgoing.targetName, roomCode: CALL.outgoing.roomCode } : null, pushToken: CALL.pushToken, recents: CALL.recents }; },
    setActiveTab,
    addFriend,
    removeFriend,
    blockPlayer,
    unblockPlayer,
    openReport,
    openBlockedList,
    get blocked() { return BL.list.slice(); },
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
    unlockAudio: unlockPartyAudio,
    async peerStates() {
      const out = {};
      for (const [peerId, pc] of P.pcs) {
        const au = P.audios.get(peerId) || null;
        const recvTracks = (pc.getReceivers ? pc.getReceivers() : [])
          .map(r => r.track)
          .filter(t => t && t.kind === 'audio');
        const sendTracks = (pc.getSenders ? pc.getSenders() : [])
          .map(s => s.track)
          .filter(t => t && t.kind === 'audio');
        let bytesReceived = 0;
        let packetsReceived = 0;
        let bytesSent = 0;
        let packetsSent = 0;
        try {
          const stats = await pc.getStats();
          stats.forEach(s => {
            if (s.type === 'inbound-rtp' && (s.kind === 'audio' || s.mediaType === 'audio')) {
              bytesReceived += Number(s.bytesReceived || 0);
              packetsReceived += Number(s.packetsReceived || 0);
            } else if (s.type === 'outbound-rtp' && (s.kind === 'audio' || s.mediaType === 'audio')) {
              bytesSent += Number(s.bytesSent || 0);
              packetsSent += Number(s.packetsSent || 0);
            }
          });
        } catch (e) {}
        const meta = P.peerMeta.get(peerId) || null;
        const transceivers = pc.getTransceivers ? pc.getTransceivers().length : 0;
        const hasRemoteTrack = recvTracks.some(t => t.readyState === 'live');
        const remoteTrackMuted = recvTracks.length ? recvTracks.every(t => t.muted) : true;
        out[peerId] = {
          transceivers,
          relayActive: !!(meta && meta.relayActive),
          relayPacketsSent: meta ? meta.relayPacketsSent : 0,
          relayPacketsReceived: meta ? meta.relayPacketsReceived : 0,
          ice: pc.iceConnectionState,
          conn: pc.connectionState || pc.iceConnectionState,
          sig: pc.signalingState,
          hasLocalTrack: sendTracks.some(t => t.readyState === 'live'),
          hasRemoteTrack,
          remoteTrackMuted,
          audioAttached: !!(au && au.isConnected),
          playsInline: !!(au && au.playsInline),
          audioPaused: au ? !!au.paused : true,
          audioMuted: au ? !!au.muted : true,
          audioVolume: au ? Number(au.volume) : 0,
          remoteAudioPlaying: !!(au && au.isConnected && au.srcObject && !au.paused && !au.muted && au.volume > 0),
          bytesReceived,
          packetsReceived,
          bytesSent,
          packetsSent
        };
      }
      return out;
    },
    get isE2EE() { return !!(P.e2ee.supported && P.e2ee.ready); },
    get safetyCode() { return P.e2ee.safetyCode; },
    get epoch() { return P.e2ee.epoch; },
    get ratchetStep() { return P.e2ee.ratchetStep; },
    get topicHash() { return P.e2ee.topicHash; },
    get rekeyCount() { return P.e2ee.rekeyCount; },
    get lastWirePayload() { return P.e2ee.lastWirePayload; },
    get e2ee() {
      return {
        supported: P.e2ee.supported,
        ready: P.e2ee.ready,
        isE2EE: !!(P.e2ee.supported && P.e2ee.ready),
        epoch: P.e2ee.epoch,
        ratchetStep: P.e2ee.ratchetStep,
        sendIndex: P.e2ee.sendChain ? P.e2ee.sendChain.nextIndex : 0,
        topicHash: P.e2ee.topicHash,
        rekeyCount: P.e2ee.rekeyCount,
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
        isHost: P.isHost,
        gameRoom: P.gameRoom,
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
          epoch: P.e2ee.epoch,
          ratchetStep: P.e2ee.ratchetStep,
          sendIndex: P.e2ee.sendChain ? P.e2ee.sendChain.nextIndex : 0,
          topicHash: P.e2ee.topicHash,
          rekeyCount: P.e2ee.rekeyCount,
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
