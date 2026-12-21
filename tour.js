/* Zaki — Guide interactif de première ouverture (main clignotante + spotlight + bulle 3D) */
(() => {
  const TOUR_KEY = 'zaki_tour_done_v1';

  const STEP_DEFS = [
    {
      sel: '#bPlay',
      title: 'Jouer',
      text: 'Appuie ici pour lancer ta première partie !',
      side: 'left',
      round: false
    },
    {
      sel: '#lbShop',
      title: 'Boutique',
      html: 'Découvre les coffres, pièces et gemmes vertes <img class="zt-gem" src="img/shop/gem.png" alt="">.',
      side: 'right',
      round: false
    },
    {
      sel: '#bChars',
      title: 'Skins & Perso',
      text: 'Choisis ton personnage, tes couleurs et tes émotes.',
      side: 'right',
      round: false
    },
    {
      sel: '#lbPass',
      title: 'Passe',
      text: 'Débloque des récompenses à chaque partie.',
      side: 'right',
      round: false
    },
    {
      sel: '#bQuest',
      title: 'Quêtes du jour',
      text: '4 nouvelles quêtes chaque jour à réclamer ici.',
      side: 'left',
      round: false
    },
    {
      sel: '#bParty',
      title: 'Party',
      text: 'Parle en vocal ou par écrit avec tes amis en ligne.',
      side: 'left',
      round: false
    },
    {
      sel: '#bOnline',
      title: 'Groupe',
      text: 'Crée ou rejoins un Groupe pour jouer ensemble.',
      side: 'left',
      round: false
    },
    {
      sel: '#lbGear',
      title: 'Réglages',
      text: 'Personnalise tes commandes tactiles et tes options.',
      side: 'left',
      round: true
    }
  ];

  const CSS = `
#zakiTour{position:fixed;inset:0;z-index:88;pointer-events:auto;touch-action:manipulation;user-select:none;-webkit-user-select:none;font-family:'Nunito',sans-serif;overflow:hidden}
#zakiTour.hide{display:none!important}
#ztSpot{position:fixed;pointer-events:none;border-radius:16px;border:3px solid #ffe44d;box-shadow:0 0 0 9999px rgba(10,13,44,.60),0 0 0 6px rgba(255,220,56,.44),0 0 24px 5px rgba(45,225,255,.72),inset 0 0 12px rgba(255,244,160,.36);transition:left .22s cubic-bezier(.22,1,.36,1),top .22s cubic-bezier(.22,1,.36,1),width .22s cubic-bezier(.22,1,.36,1),height .22s cubic-bezier(.22,1,.36,1),border-radius .2s ease;animation:ztSpotPulse 1.35s ease-in-out infinite;box-sizing:border-box}
#ztSpot.round{border-radius:50%}
@keyframes ztSpotPulse{
  0%,100%{border-color:#ffe44d;box-shadow:0 0 0 9999px rgba(10,13,44,.60),0 0 0 5px rgba(255,220,56,.40),0 0 18px 4px rgba(45,225,255,.62),inset 0 0 10px rgba(255,244,160,.30)}
  50%{border-color:#fff59d;box-shadow:0 0 0 9999px rgba(10,13,44,.60),0 0 0 9px rgba(255,224,64,.62),0 0 28px 8px rgba(45,225,255,.88),inset 0 0 16px rgba(255,248,185,.50)}
}
#ztHand{position:fixed;width:62px;height:62px;pointer-events:none;z-index:2;transition:left .22s cubic-bezier(.22,1,.36,1),top .22s cubic-bezier(.22,1,.36,1);will-change:transform,left,top}
#ztHand .zt-hwrap{position:relative;width:100%;height:100%;display:block}
#ztHand.dir-right .zt-hwrap{animation:ztTapRight .92s ease-in-out infinite}
#ztHand.dir-left .zt-hwrap{animation:ztTapLeft .92s ease-in-out infinite}
#ztHand.dir-left .zt-hsvg{transform:scaleX(-1)}
#ztHand .zt-hsvg{width:100%;height:100%;display:block;filter:drop-shadow(0 4px 6px rgba(8,14,48,.58))}
#ztHand .zt-ring{position:absolute;width:24px;height:24px;border-radius:50%;top:26px;margin-top:-12px;pointer-events:none}
#ztHand.dir-right .zt-ring{right:-4px}
#ztHand.dir-left .zt-ring{left:-4px}
#ztHand .zt-r1{border:3px solid #ffd426;box-shadow:0 0 10px rgba(255,212,38,.9);animation:ztRipple .92s ease-out infinite}
#ztHand .zt-r2{border:2.5px solid #2be7ff;box-shadow:0 0 10px rgba(43,231,255,.95);animation:ztRipple .92s ease-out .28s infinite}
#ztHand .zt-dot{position:absolute;width:11px;height:11px;border-radius:50%;top:26px;margin-top:-5.5px;background:radial-gradient(circle,#ffffff 0%,#ffe85c 58%,#ff9d00 100%);box-shadow:0 0 10px 3px rgba(255,230,80,.95);animation:ztBlink .92s ease-in-out infinite}
#ztHand.dir-right .zt-dot{right:2px}
#ztHand.dir-left .zt-dot{left:2px}
@keyframes ztTapRight{
  0%,100%{transform:translateX(0) scale(1)}
  45%{transform:translateX(6px) scale(.94)}
  65%{transform:translateX(2px) scale(1.03)}
}
@keyframes ztTapLeft{
  0%,100%{transform:translateX(0) scale(1)}
  45%{transform:translateX(-6px) scale(.94)}
  65%{transform:translateX(-2px) scale(1.03)}
}
@keyframes ztRipple{
  0%{transform:scale(.45);opacity:1}
  100%{transform:scale(1.65);opacity:0}
}
@keyframes ztBlink{
  0%,100%{opacity:.45;transform:scale(.82)}
  45%{opacity:1;transform:scale(1.22)}
}
#ztCard{position:fixed;z-index:3;width:324px;max-width:calc(100vw - 20px);box-sizing:border-box;padding:12px 14px 13px;border-radius:20px;background:linear-gradient(180deg,#2d72ff 0%,#1a42d8 58%,#132a9c 100%);border:3px solid #ffd426;box-shadow:0 5px 0 #0b1b66,0 12px 26px rgba(6,10,42,.62),inset 0 2px 0 rgba(255,255,255,.42);color:#fff;transition:left .22s cubic-bezier(.22,1,.36,1),top .22s cubic-bezier(.22,1,.36,1)}
#ztCard .zt-head{display:flex;align-items:center;gap:8px;margin-bottom:6px}
#ztCard .zt-pill{flex:none;padding:3px 9px;border-radius:999px;background:linear-gradient(180deg,#ffe96a 0%,#ffb916 100%);border:2px solid #fff;box-shadow:0 2px 0 #9e5c00;color:#122059;font:900 12px/1 'Nunito',sans-serif;letter-spacing:.3px}
#ztCard .zt-title{margin:0;font:21px/1.05 'Lilita One',sans-serif;color:#fff;letter-spacing:.4px;-webkit-text-stroke:1.2px #10205c;paint-order:stroke fill;text-shadow:0 2px 0 #10205c}
#ztCard .zt-body{margin:0 0 11px;font:800 13.5px/1.3 'Nunito',sans-serif;color:#f0f7ff;text-shadow:0 1px 0 rgba(8,18,68,.55)}
#ztCard .zt-gem{width:16px;height:16px;vertical-align:-3px;object-fit:contain;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))}
#ztCard .zt-foot{display:flex;align-items:center;justify-content:space-between;gap:10px}
#ztSkip{appearance:none;border:2px solid rgba(190,220,255,.55);background:rgba(12,24,84,.58);color:#dbeaff;border-radius:12px;padding:7px 12px;font:800 13px/1 'Nunito',sans-serif;cursor:pointer;transition:transform .1s ease,background .15s ease}
#ztSkip:active{transform:scale(.95)}
#ztNext{appearance:none;border:2.5px solid #fff;background:linear-gradient(180deg,#64f387 0%,#1ec94e 58%,#139b38 100%);box-shadow:0 4px 0 #0d6625,0 4px 12px rgba(10,80,30,.45);color:#fff;border-radius:14px;padding:7px 18px;font:17px/1.05 'Lilita One',sans-serif;letter-spacing:.4px;-webkit-text-stroke:1px #0d5e23;paint-order:stroke fill;text-shadow:0 2px 0 #0d5e23;cursor:pointer;transition:transform .1s ease}
#ztNext:active{transform:translateY(2px);box-shadow:0 2px 0 #0d6625}
`;

  const HAND_SVG = `<svg class="zt-hsvg" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="ztGlove" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="68%" stop-color="#eef5ff"/>
        <stop offset="100%" stop-color="#c8dcff"/>
      </linearGradient>
      <linearGradient id="ztCuff" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#40b8ff"/>
        <stop offset="100%" stop-color="#1952db"/>
      </linearGradient>
    </defs>
    <!-- Poignet / manchette Zaki -->
    <rect x="6" y="25" width="13" height="30" rx="5.5" fill="url(#ztCuff)" stroke="#10205c" stroke-width="3.6"/>
    <rect x="14.5" y="27" width="4" height="26" rx="2" fill="#ffd426"/>
    <!-- Gant blanc 3D main qui pointe vers la droite -->
    <path d="M18 28 C18 21, 25 16, 33 16 L36 16 C40 16, 43 19, 43 23 L43 25 L66 25 C71 25, 74 28.4, 74 32.5 C74 36.6, 71 40, 66 40 L48 40 L49 41 C52.5 41.5, 54.5 44.5, 54 48 C53.5 50.8, 51.4 52.8, 48.6 53.3 C51 54.6, 51.8 57.6, 50.4 60.2 C49.1 62.6, 46.5 63.8, 43.6 63.6 L29 63.6 C22.5 63.6, 18 58.6, 18 52 Z" fill="url(#ztGlove)" stroke="#10205c" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- Reflet brillant sur l'index -->
    <path d="M44 29.5 L64 29.5" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity=".9"/>
    <!-- Plis des doigts repliés -->
    <path d="M36 45.5 L47 45.5 M35 53 L46.5 53" stroke="#10205c" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Petit détail sur le dos de la main -->
    <path d="M25 35 C27 33, 30 33, 32 35" stroke="#9ec0ff" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  </svg>`;

  let root = null, spotEl = null, handEl = null, cardEl = null;
  let pillEl = null, titleEl = null, bodyEl = null, nextEl = null, skipEl = null;
  let active = false;
  let curSteps = [];
  let curIdx = 0;
  let autoTimer = null;
  let rafPos = 0;

  function ensureDom() {
    if (root) return;
    const st = document.createElement('style');
    st.id = 'zakiTourStyle';
    st.textContent = CSS;
    document.head.appendChild(st);

    root = document.createElement('div');
    root.id = 'zakiTour';
    root.className = 'hide';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Guide de découverte Zaki');

    spotEl = document.createElement('div');
    spotEl.id = 'ztSpot';

    handEl = document.createElement('div');
    handEl.id = 'ztHand';
    handEl.className = 'dir-right';
    handEl.innerHTML = '<span class="zt-hwrap"><i class="zt-ring zt-r1"></i><i class="zt-ring zt-r2"></i><i class="zt-dot"></i>' + HAND_SVG + '</span>';

    cardEl = document.createElement('div');
    cardEl.id = 'ztCard';
    cardEl.innerHTML =
      '<div class="zt-head"><span class="zt-pill" id="ztPill">1 / 8</span><h3 class="zt-title" id="ztTitle"></h3></div>' +
      '<p class="zt-body" id="ztBody"></p>' +
      '<div class="zt-foot"><button type="button" id="ztSkip">Passer</button><button type="button" id="ztNext">Suivant</button></div>';

    root.append(spotEl, handEl, cardEl);
    document.body.appendChild(root);

    pillEl = document.getElementById('ztPill');
    titleEl = document.getElementById('ztTitle');
    bodyEl = document.getElementById('ztBody');
    nextEl = document.getElementById('ztNext');
    skipEl = document.getElementById('ztSkip');

    nextEl.addEventListener('click', (e) => {
      e.stopPropagation();
      next();
    });
    skipEl.addEventListener('click', (e) => {
      e.stopPropagation();
      stop(true);
    });
    root.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    window.addEventListener('resize', scheduleLayout, { passive: true });
    window.addEventListener('orientationchange', scheduleLayout, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleLayout);
  }

  function isInLobby() {
    const lobby = document.getElementById('lobby');
    if (!lobby || lobby.classList.contains('hide')) return false;
    if (window.__zaki && window.__zaki.state && window.__zaki.state !== 'lobby') return false;
    const playui = document.getElementById('playui');
    if (playui && !playui.classList.contains('hide')) return false;
    const ce = document.getElementById('ctlEditor');
    if (ce && !ce.classList.contains('hide')) return false;
    const po = document.getElementById('partyOverlay');
    if (po && !po.classList.contains('hide')) return false;
    return true;
  }

  function isVisibleTarget(sel) {
    const el = document.querySelector(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return null;
    if (r.right <= 0 || r.bottom <= 0 || r.left >= window.innerWidth || r.top >= window.innerHeight) return null;
    return el;
  }

  function collectSteps() {
    const out = [];
    for (const def of STEP_DEFS) {
      if (isVisibleTarget(def.sel)) out.push(def);
    }
    return out;
  }

  function rectsOverlap(a, b, pad = 0) {
    return !(
      a.left + a.width + pad <= b.left ||
      b.left + b.width + pad <= a.left ||
      a.top + a.height + pad <= b.top ||
      b.top + b.height + pad <= a.top
    );
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function layout() {
    if (!active || !curSteps.length) return;
    if (!isInLobby()) {
      stop(false);
      return;
    }
    const def = curSteps[curIdx];
    const el = isVisibleTarget(def.sel);
    if (!el) {
      if (curIdx + 1 < curSteps.length) {
        curIdx++;
        renderStep();
      } else {
        stop(true);
      }
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const raw = el.getBoundingClientRect();

    // 1. Spotlight rect (padded around button, clamped inside viewport)
    const pad = def.round ? 5 : 4;
    const sLeft = clamp(raw.left - pad, 3, vw - 20);
    const sTop = clamp(raw.top - pad, 3, vh - 20);
    const sRight = clamp(raw.right + pad, sLeft + 16, vw - 3);
    const sBottom = clamp(raw.bottom + pad, sTop + 16, vh - 3);
    const spot = { left: sLeft, top: sTop, width: sRight - sLeft, height: sBottom - sTop };

    spotEl.style.left = Math.round(spot.left) + 'px';
    spotEl.style.top = Math.round(spot.top) + 'px';
    spotEl.style.width = Math.round(spot.width) + 'px';
    spotEl.style.height = Math.round(spot.height) + 'px';
    spotEl.classList.toggle('round', !!def.round);

    // 2. Blinking pointing hand (62x62) placed cleanly beside spotlight without clipping
    const hw = 62, hh = 62, hGap = 6;
    const preferLeft = def.side === 'left' || (spot.left + spot.width / 2 > vw / 2);
    let dir = preferLeft ? 'right' : 'left'; // dir-right means hand is on left pointing right ->
    let hLeft, hTop;

    if (preferLeft && spot.left - hGap - hw >= margin) {
      dir = 'right';
      hLeft = spot.left - hGap - hw;
    } else if (!preferLeft && spot.left + spot.width + hGap + hw <= vw - margin) {
      dir = 'left';
      hLeft = spot.left + spot.width + hGap;
    } else if (spot.left - hGap - hw >= margin) {
      dir = 'right';
      hLeft = spot.left - hGap - hw;
    } else {
      dir = 'left';
      hLeft = clamp(spot.left + spot.width + hGap, margin, vw - margin - hw);
    }

    // Align fingertip (y ≈ 26px inside 62px box) with vertical center of target
    hTop = clamp(spot.top + spot.height / 2 - 26, margin, vh - margin - hh);
    const hand = { left: hLeft, top: hTop, width: hw, height: hh };

    handEl.classList.toggle('dir-right', dir === 'right');
    handEl.classList.toggle('dir-left', dir === 'left');
    handEl.style.left = Math.round(hand.left) + 'px';
    handEl.style.top = Math.round(hand.top) + 'px';

    // 3. Measure tip card and place it with zero overlap against spotlight & hand
    const cw = Math.min(324, vw - margin * 2);
    cardEl.style.width = cw + 'px';
    const ch = Math.ceil(cardEl.getBoundingClientRect().height || cardEl.offsetHeight || 148);

    const cGap = 14;
    const groupLeft = Math.min(spot.left, hand.left);
    const groupRight = Math.max(spot.left + spot.width, hand.left + hand.width);
    const groupMidY = spot.top + spot.height / 2;

    const candidates = [];
    // Primary: opposite side of the spotlight+hand cluster
    if (dir === 'right') {
      // Hand is to the left of target -> card further left
      candidates.push({ left: groupLeft - cGap - cw, top: clamp(groupMidY - ch / 2, margin, vh - margin - ch) });
    } else {
      // Hand is to the right of target -> card further right
      candidates.push({ left: groupRight + cGap, top: clamp(groupMidY - ch / 2, margin, vh - margin - ch) });
    }
    // Secondary: centered horizontally above or below
    candidates.push({ left: clamp(vw / 2 - cw / 2, margin, vw - margin - cw), top: clamp(vh / 2 - ch / 2, margin, vh - margin - ch) });
    candidates.push({ left: clamp(spot.left + spot.width / 2 - cw / 2, margin, vw - margin - cw), top: Math.min(spot.top, hand.top) - cGap - ch });
    candidates.push({ left: clamp(spot.left + spot.width / 2 - cw / 2, margin, vw - margin - cw), top: Math.max(spot.top + spot.height, hand.top + hand.height) + cGap });
    // Tertiary: top-left / bottom-left / top-right / bottom-right corners
    candidates.push({ left: margin + 4, top: margin + 4 });
    candidates.push({ left: margin + 4, top: vh - margin - ch - 4 });
    candidates.push({ left: vw - margin - cw - 4, top: margin + 4 });
    candidates.push({ left: vw - margin - cw - 4, top: vh - margin - ch - 4 });

    let chosen = null;
    for (const c of candidates) {
      const box = {
        left: clamp(c.left, margin, vw - margin - cw),
        top: clamp(c.top, margin, vh - margin - ch),
        width: cw,
        height: ch
      };
      if (!rectsOverlap(box, spot, 6) && !rectsOverlap(box, hand, 6)) {
        chosen = box;
        break;
      }
    }
    if (!chosen) {
      chosen = {
        left: clamp(dir === 'right' ? margin : vw - margin - cw, margin, vw - margin - cw),
        top: clamp(vh / 2 - ch / 2, margin, vh - margin - ch),
        width: cw,
        height: ch
      };
    }

    cardEl.style.left = Math.round(chosen.left) + 'px';
    cardEl.style.top = Math.round(chosen.top) + 'px';
  }

  function scheduleLayout() {
    if (!active) return;
    if (rafPos) cancelAnimationFrame(rafPos);
    rafPos = requestAnimationFrame(() => {
      rafPos = 0;
      layout();
    });
  }

  function renderStep() {
    if (!active || !curSteps.length) return;
    const def = curSteps[curIdx];
    const idx = STEP_DEFS.indexOf(def);
    const I18N = window.__zakiI18n;
    pillEl.textContent = (curIdx + 1) + ' / ' + curSteps.length;
    titleEl.textContent = (I18N && idx >= 0) ? I18N.t('tour_' + idx + '_t') : def.title;
    if (I18N && idx >= 0) bodyEl.innerHTML = I18N.t('tour_' + idx + '_b');
    else if (def.html) bodyEl.innerHTML = def.html;
    else bodyEl.textContent = def.text;
    if (skipEl) skipEl.textContent = I18N ? I18N.t('tour_skip') : 'Passer';
    nextEl.textContent = (curIdx === curSteps.length - 1)
      ? (I18N ? I18N.t('tour_done') : "C'est parti !")
      : (I18N ? I18N.t('tour_next') : 'Suivant');
    layout();
    scheduleLayout();
  }

  function start(force = false) {
    if (!force) {
      try { if (localStorage.getItem(TOUR_KEY)) return false; } catch (_) {}
    }
    if (!isInLobby()) return false;
    ensureDom();
    curSteps = collectSteps();
    if (!curSteps.length) return false;
    curIdx = 0;
    active = true;
    root.classList.remove('hide');
    renderStep();
    return true;
  }

  function next() {
    if (!active) return false;
    if (curIdx + 1 < curSteps.length) {
      curIdx++;
      renderStep();
      return true;
    }
    stop(true);
    return false;
  }

  function goTo(index) {
    const i = Math.max(0, Math.floor(Number(index) || 0));
    if (!active) {
      if (!start(true)) return false;
    }
    if (!curSteps.length) return false;
    curIdx = Math.min(i, curSteps.length - 1);
    renderStep();
    return true;
  }

  function stop(markDone = true) {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    if (rafPos) { cancelAnimationFrame(rafPos); rafPos = 0; }
    active = false;
    if (root) root.classList.add('hide');
    if (markDone) {
      try { localStorage.setItem(TOUR_KEY, '1'); } catch (_) {}
    }
  }

  function maybeAutoStart() {
    if (active) return;
    try { if (localStorage.getItem(TOUR_KEY)) return; } catch (_) {}
    if (autoTimer) clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      autoTimer = null;
      if (active) return;
      try { if (localStorage.getItem(TOUR_KEY)) return; } catch (_) {}
      if (!isInLobby()) return;
      start(false);
    }, 500);
  }

  if (window.__zakiI18n) {
    window.__zakiI18n.onChange(() => { if (active) renderStep(); });
  }
  window.__zakiTour = {
    start,
    next,
    goTo,
    stop,
    maybeAutoStart,
    get step() { return active ? curIdx : -1; },
    get total() { return curSteps.length; },
    get active() { return active; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', maybeAutoStart, { once: true });
  } else {
    maybeAutoStart();
  }
})();
