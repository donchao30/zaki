// Zaki — vérification des achats par le serveur (préparé pour la prochaine version, branche security/server-purchase-verification).
// Tant que window.ZAKI_PURCHASE_VERIFY_URL est vide, ce fichier ne change rien : les achats sont crédités comme avant.
// Quand il est défini (URL du backend zaki-api), window.onZakiPurchase ne crédite plus rien lui-même :
// le jeu envoie la preuve d'achat + le jeton Firebase au serveur, et ne crédite que ce que le serveur a vérifié.
(function () {
  'use strict';
  var API = String(window.ZAKI_PURCHASE_VERIFY_URL || '').replace(/\/+$/, '');
  if (!API) return;
  var legacyCredit = window.onZakiPurchase; // ancien crédit direct, conservé seulement pour diagnostic (jamais appelé ici)
  var MSG = {
    fr: { wait: 'Achat en cours de vérification…', login: 'Connecte-toi pour recevoir ton achat', retry: 'Achat en attente de vérification', bad: 'Achat non reconnu', other: 'Achat lié à un autre compte', already: 'Achat déjà ajouté' },
    en: { wait: 'Checking your purchase…', login: 'Sign in to receive your purchase', retry: 'Purchase awaiting verification', bad: 'Purchase not recognised', other: 'Purchase linked to another account', already: 'Purchase already added' },
    es: { wait: 'Verificando tu compra…', login: 'Inicia sesión para recibir tu compra', retry: 'Compra pendiente de verificación', bad: 'Compra no reconocida', other: 'Compra vinculada a otra cuenta', already: 'Compra ya añadida' },
    pt: { wait: 'A verificar a tua compra…', login: 'Inicia sessão para receberes a tua compra', retry: 'Compra a aguardar verificação', bad: 'Compra não reconhecida', other: 'Compra associada a outra conta', already: 'Compra já adicionada' },
    de: { wait: 'Kauf wird überprüft…', login: 'Melde dich an, um deinen Kauf zu erhalten', retry: 'Kauf wartet auf Überprüfung', bad: 'Kauf nicht erkannt', other: 'Kauf mit anderem Konto verknüpft', already: 'Kauf bereits gutgeschrieben' },
    ar: { wait: 'جارٍ التحقق من عملية الشراء…', login: 'سجّل الدخول لاستلام عملية الشراء', retry: 'الشراء في انتظار التحقق', bad: 'عملية شراء غير معروفة', other: 'الشراء مرتبط بحساب آخر', already: 'تمت إضافة عملية الشراء من قبل' },
    it: { wait: 'Verifica dell\'acquisto in corso…', login: 'Accedi per ricevere il tuo acquisto', retry: 'Acquisto in attesa di verifica', bad: 'Acquisto non riconosciuto', other: 'Acquisto collegato a un altro account', already: 'Acquisto già aggiunto' },
    nl: { wait: 'Aankoop wordt gecontroleerd…', login: 'Log in om je aankoop te ontvangen', retry: 'Aankoop wacht op controle', bad: 'Aankoop niet herkend', other: 'Aankoop gekoppeld aan ander account', already: 'Aankoop al toegevoegd' }
  };
  function lang() { try { var l = (localStorage.getItem('zaki_lang_v1') || document.documentElement.lang || 'fr').slice(0, 2); return MSG[l] ? l : 'fr'; } catch (e) { return 'fr'; } }
  function say(k) { try { window.ZakiIapHost.toast(MSG[lang()][k]); } catch (e) { } }

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }

  function isNative() {
    if (window.AndroidBilling && typeof window.AndroidBilling.purchase === 'function') return 'android';
    if (window.IOSBilling && typeof window.IOSBilling.purchase === 'function') return 'ios';
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosBilling) return 'ios';
    return '';
  }
  function confirmIos(sku, tid) {
    try {
      if (window.IOSBilling && typeof window.IOSBilling.confirm === 'function') { window.IOSBilling.confirm({ sku: sku || '', transactionId: tid ? String(tid) : '' }); return; }
      var h = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosBilling;
      if (h) h.postMessage({ action: 'confirm', sku: sku || '', transactionId: tid ? String(tid) : '' });
    } catch (e) { }
  }
  function confirmAndroid(token) {
    // Nouveau pont Android (prochaine version) : consomme seulement après vérification serveur. L'appli actuelle consomme déjà elle-même.
    try { if (token && window.AndroidBilling && typeof window.AndroidBilling.confirm === 'function') window.AndroidBilling.confirm(String(token)); } catch (e) { }
  }

  function currentUser() {
    try { return window.firebase && window.firebase.apps && window.firebase.apps.length ? window.firebase.auth().currentUser : null; } catch (e) { return null; }
  }
  function waitUser() {
    var u = currentUser();
    if (u) return Promise.resolve(u);
    return new Promise(function (ok) {
      var n = 0; var t = setInterval(function () { var c = currentUser(); if (c || ++n > 20) { clearInterval(t); ok(c); } }, 250);
    });
  }

  function pending() { return lsGet('zaki_iapPending', []); }
  function savePending(list) { lsSet('zaki_iapPending', list.slice(-30)); }
  function addPending(p) { var l = pending().filter(function (x) { return x.id !== p.id; }); l.push(p); savePending(l); }
  function dropPending(id) { savePending(pending().filter(function (x) { return x.id !== id; })); }

  function purchaseId(res, platform) {
    if (platform === 'android') return res.purchaseToken ? 'a:' + res.purchaseToken : '';
    return res.transactionId ? 'i:' + res.transactionId : '';
  }

  // Remise d'un achat vérifié : une seule fois par achat sur cet appareil.
  function deliver(key, sku, gems, passWeek, quiet) {
    var done = lsGet('zaki_iapApplied', []);
    if (done.indexOf(key) >= 0) return false;
    var applied = false;
    if (sku === 'pass_premium') {
      var wk = null; try { wk = window.ZakiIapHost.week(); } catch (e) { }
      if (passWeek == null || wk == null || passWeek === wk) { window.ZakiIapHost.unlockPass(); applied = true; }
      else applied = true; // Passe d'une semaine passée : rien à remettre
    } else if (typeof gems === 'number' && gems > 0 && window.ZakiIapHost.isPack(sku)) {
      gems_add(gems, quiet); applied = true;
    }
    if (applied) { done.push(key); lsSet('zaki_iapApplied', done.slice(-200)); }
    return applied;
  }
  function gems_add(n, quiet) {
    window.ZakiIapHost.addGems(n, quiet);
  }

  var busy = {};
  function verify(p, quiet) {
    if (busy[p.id]) return Promise.resolve();
    busy[p.id] = true;
    if (!quiet) say('wait');
    return waitUser().then(function (u) {
      if (!u) { say('login'); return null; }
      return u.getIdToken().then(function (tok) {
        var body = { platform: p.platform, sku: p.sku, tzOffset: new Date().getTimezoneOffset() };
        if (p.platform === 'android') body.purchaseToken = p.purchaseToken;
        else { if (p.signedTransaction) body.signedTransaction = p.signedTransaction; if (p.transactionId) body.transactionId = String(p.transactionId); }
        return fetch(API + '/api/purchase-verify', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { st: r.status, d: d }; }); });
      });
    }).then(function (r) {
      if (!r) return;
      var d = r.d || {};
      if (r.st === 200 && d.ok) {
        dropPending(p.id);
        var fresh = deliver(d.key, d.sku, d.gems, d.passWeek, quiet && d.status === 'already');
        if (!fresh && !quiet) say('already');
        if (p.platform === 'ios') confirmIos(p.sku, p.transactionId);
        else confirmAndroid(p.purchaseToken);
        syncWallet(true);
        return;
      }
      if (r.st === 409) { dropPending(p.id); say('other'); if (p.platform === 'ios') confirmIos(p.sku, p.transactionId); return; }
      if (r.st === 400 || r.st === 401 || r.st === 403) {
        // 401 = jeton Firebase expiré : on garde en attente ; 400 = preuve refusée
        if (r.st === 400) { dropPending(p.id); say('bad'); } else say('retry');
        return;
      }
      say('retry'); // 202 en attente, 5xx, serveur non configuré : on réessaiera
    }).catch(function () { say('retry'); }).then(function () { delete busy[p.id]; });
  }

  // Récupère les achats vérifiés pas encore remis sur cet appareil (autre téléphone, remise interrompue).
  var walletBusy = false;
  function syncWallet(silent) {
    if (walletBusy) return Promise.resolve();
    var u = currentUser(); if (!u) return Promise.resolve();
    walletBusy = true;
    return u.getIdToken().then(function (tok) {
      return fetch(API + '/api/wallet', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ tzOffset: new Date().getTimezoneOffset() }) });
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.ok || !d.wallet) return;
      (d.wallet.grants || []).forEach(function (g) { deliver(g.key, g.sku, g.gems, g.sku === 'pass_premium' ? d.week === g.passWeek ? g.passWeek : -1 : null, true); });
    }).catch(function () { }).then(function () { walletBusy = false; });
  }

  function retryPending() {
    var l = pending(); if (!l.length) return;
    l.forEach(function (p) { verify(p, true); });
  }

  window.onZakiPurchase = function (res) {
    if (typeof res === 'string') res = { sku: res, ok: true };
    if (!res || res.ok === false || !res.sku) return;
    var platform = res.platform === 'ios' ? 'ios' : (res.purchaseToken ? 'android' : isNative());
    // Appel depuis la console du navigateur, sans boutique native : rien n'est crédité.
    if (!isNative() || !platform) return;
    var id = purchaseId(res, platform);
    if (!id && !(platform === 'ios' && res.signedTransaction)) return; // pas de preuve d'achat = pas de crédit
    var p = { id: id || ('i:' + res.signedTransaction.slice(-32)), platform: platform, sku: String(res.sku), purchaseToken: res.purchaseToken || '', transactionId: res.transactionId || '', signedTransaction: res.signedTransaction || '' };
    addPending(p); // gardé tant que le serveur n'a pas répondu (Android actuel consomme tout de suite)
    verify(p, false);
  };
  window.ZakiPurchases = { retryPending: retryPending, syncWallet: syncWallet, legacyCreditDisabled: true, legacy: typeof legacyCredit === 'function' };

  window.addEventListener('online', retryPending);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { retryPending(); syncWallet(true); } });
  setTimeout(function () { retryPending(); syncWallet(true); }, 6000);
  setInterval(retryPending, 60000);
})();
