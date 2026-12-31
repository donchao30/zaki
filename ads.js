/* Zaki — pont pubs vidéo récompensées (branche feature/rewarded-ads-wheel, NON ACTIVÉ en production).
   Le jeu appelle window.ZakiAds.ready() et await window.ZakiAds.show('roue', nonce).
   - Android : window.AndroidAds (JavascriptInterface, voir android/.../ZakiAdsBridge.java)
   - iPhone  : window.webkit.messageHandlers.iosAds (voir ios/Zaki/IOSAds.swift)
   - Navigateur : aucun pont => ready() = false => bouton caché.
   - Démo locale uniquement (localhost + ?adsdemo=1) : fausse vidéo de 5 s pour les captures. */
(function () {
  'use strict';
  var pending = null, seq = 0;

  function nativeKind() {
    try { if (window.AndroidAds && typeof window.AndroidAds.show === 'function') return 'android'; } catch (e) { }
    try { if (window.IOSAds && typeof window.IOSAds.show === 'function') return 'ios'; } catch (e) { }
    return null;
  }
  function demoOn() {
    try {
      var h = location.hostname;
      return (h === 'localhost' || h === '127.0.0.1') && /(?:^|[?&])adsdemo=1(?:&|$)/.test(location.search);
    } catch (e) { return false; }
  }
  function demoMode() { try { return new URLSearchParams(location.search).get('admode') || 'ok'; } catch (e) { return 'ok'; } }

  function finish(res) {
    var p = pending; pending = null;
    if (p) p.resolve(res || { ok: false, reason: 'error' });
  }

  // Appelé par le natif : window.ZakiAds._result(id, ok, reason)
  function _result(id, ok, reason) {
    if (!pending || pending.id !== id) return;
    finish({ ok: !!ok, reason: String(reason || (ok ? 'rewarded' : 'error')) });
  }
  // Appelé par le natif quand une pub vient d'être chargée (ou échoue) : rafraîchit le bouton.
  function _state() { try { window.dispatchEvent(new Event('zakiadsstate')); } catch (e) { } }

  function nativeReady(kind) {
    try {
      if (kind === 'android') return !!window.AndroidAds.ready();
      if (kind === 'ios') return typeof window.IOSAds.ready === 'function' ? !!window.IOSAds.ready() : !!window.IOSAds.ready;
    } catch (e) { }
    return false;
  }

  function ready() {
    var k = nativeKind();
    if (k) return nativeReady(k);
    return demoOn();
  }

  function show(placement, nonce) {
    if (pending) return Promise.resolve({ ok: false, reason: 'busy' });
    var id = 'ad' + (++seq);
    var k = nativeKind();
    return new Promise(function (resolve) {
      pending = { id: id, resolve: resolve };
      try {
        if (k === 'android') { window.AndroidAds.show(id, String(placement || ''), String(nonce || '')); return; }
        if (k === 'ios') { window.IOSAds.show(id, String(placement || ''), String(nonce || '')); return; }
        if (demoOn()) { demoShow(id); return; }
      } catch (e) { }
      finish({ ok: false, reason: 'unavailable' });
    });
  }

  // ---------- Démo locale : fausse vidéo de 5 secondes ----------
  var DEMO_T = {
    fr: { tag: 'PUBLICITÉ TEST (simulation)', title: 'Vidéo récompensée', sub: 'Démo : aucune vraie publicité n\u2019est diffusée', reward: 'Récompense dans', close: 'Fermer' },
    en: { tag: 'TEST AD (simulation)', title: 'Rewarded video', sub: 'Demo: no real ad is shown', reward: 'Reward in', close: 'Close' }
  };
  function demoShow() {
    var lang = 'fr'; try { lang = window.__zakiI18n ? window.__zakiI18n.getLang() : 'fr'; } catch (e) { }
    var T = DEMO_T[lang] || DEMO_T.en;
    if (demoMode() === 'none') { setTimeout(function () { finish({ ok: false, reason: 'unavailable' }); }, 600); return; }
    var o = document.createElement('div'); o.id = 'zakiAdDemo';
    o.innerHTML = '<div class="zad-tag"></div><div class="zad-stage"><div class="zad-sky"></div><div class="zad-ball"></div><div class="zad-play">\u25B6</div>'
      + '<div class="zad-title"></div><div class="zad-sub"></div><div class="zad-bar"><i></i></div></div>'
      + '<div class="zad-count"></div><button type="button" class="zad-close" hidden>\u2715</button>';
    o.querySelector('.zad-tag').textContent = T.tag;
    o.querySelector('.zad-title').textContent = T.title;
    o.querySelector('.zad-sub').textContent = T.sub;
    document.body.appendChild(o);
    var left = 5, earned = false, count = o.querySelector('.zad-count'), close = o.querySelector('.zad-close'), bar = o.querySelector('.zad-bar i');
    count.textContent = T.reward + ' ' + left + ' s';
    var t0 = Date.now();
    var iv = setInterval(function () {
      var el = (Date.now() - t0) / 1000;
      bar.style.width = Math.min(100, el / 5 * 100) + '%';
      left = Math.max(0, Math.ceil(5 - el));
      if (left > 0) { count.textContent = T.reward + ' ' + left + ' s'; return; }
      clearInterval(iv); earned = true; count.textContent = '\u2713'; close.hidden = false;
    }, 100);
    close.addEventListener('click', function () { clearInterval(iv); o.remove(); finish({ ok: earned, reason: earned ? 'rewarded' : 'dismissed' }); });
    window.__zakiAdDemo = { close: function () { close.click(); }, earned: function () { return earned; } };
  }

  window.ZakiAds = { ready: ready, show: show, _result: _result, _state: _state, nativeKind: nativeKind, demo: demoOn };
})();
