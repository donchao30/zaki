// Zaki — vérification des achats par le serveur (préparé pour la prochaine version, branche security/server-purchase-verification).
// Tant que window.ZAKI_PURCHASE_VERIFY_URL est vide, ce fichier ne change rien : les achats sont crédités comme avant.
// Quand il est défini (URL du backend zaki-api), window.onZakiPurchase ne crédite plus rien lui-même :
// le jeu envoie la preuve d'achat + le jeton Firebase au serveur, et ne crédite que ce que le serveur a vérifié.
(function () {
  'use strict';
  var API = String(window.ZAKI_PURCHASE_VERIFY_URL || '').replace(/\/+$/, '');
  if (!API) {
    // Vérification désactivée : le jeu crédite comme avant. La nouvelle appli Android ne consomme plus l'achat elle-même,
    // donc on le consomme ici (sinon Google le rembourse au bout de 3 jours). Sans effet si l'appli l'a déjà consommé.
    var legacyHandler = window.onZakiPurchase;
    if (typeof legacyHandler === 'function') {
      window.onZakiPurchase = function (res) {
        legacyHandler(res);
        try {
          var tok = res && typeof res === 'object' ? res.purchaseToken : '';
          if (tok && window.AndroidBilling && typeof window.AndroidBilling.confirm === 'function') window.AndroidBilling.confirm(String(tok));
        } catch (e) { }
      };
    }
    return;
  }
  var legacyCredit = window.onZakiPurchase; // ancien crédit direct, conservé seulement pour diagnostic (jamais appelé ici)
  var MSG = {
    fr: { wait: 'Achat en cours de vérification…', login: 'Connecte-toi pour recevoir ton achat', retry: 'Achat en attente de vérification', bad: 'Achat non reconnu', other: 'Achat lié à un autre compte', already: 'Achat déjà ajouté', refund: 'Remboursement : gemmes retirées', refundPass: 'Remboursement : Passe Premium retiré' },
    en: { wait: 'Checking your purchase…', login: 'Sign in to receive your purchase', retry: 'Purchase awaiting verification', bad: 'Purchase not recognised', other: 'Purchase linked to another account', already: 'Purchase already added', refund: 'Refund: gems removed', refundPass: 'Refund: Premium Pass removed' },
    es: { wait: 'Verificando tu compra…', login: 'Inicia sesión para recibir tu compra', retry: 'Compra pendiente de verificación', bad: 'Compra no reconocida', other: 'Compra vinculada a otra cuenta', already: 'Compra ya añadida', refund: 'Reembolso: gemas retiradas', refundPass: 'Reembolso: Pase Premium retirado' },
    pt: { wait: 'A verificar a tua compra…', login: 'Inicia sessão para receberes a tua compra', retry: 'Compra a aguardar verificação', bad: 'Compra não reconhecida', other: 'Compra associada a outra conta', already: 'Compra já adicionada', refund: 'Reembolso: gemas retiradas', refundPass: 'Reembolso: Passe Premium retirado' },
    de: { wait: 'Kauf wird überprüft…', login: 'Melde dich an, um deinen Kauf zu erhalten', retry: 'Kauf wartet auf Überprüfung', bad: 'Kauf nicht erkannt', other: 'Kauf mit anderem Konto verknüpft', already: 'Kauf bereits gutgeschrieben', refund: 'Erstattung: Edelsteine entfernt', refundPass: 'Erstattung: Premium-Pass entfernt' },
    ar: { wait: 'جارٍ التحقق من عملية الشراء…', login: 'سجّل الدخول لاستلام عملية الشراء', retry: 'الشراء في انتظار التحقق', bad: 'عملية شراء غير معروفة', other: 'الشراء مرتبط بحساب آخر', already: 'تمت إضافة عملية الشراء من قبل', refund: 'تم الاسترداد: أُزيلت الجواهر', refundPass: 'تم الاسترداد: أُزيلت التذكرة المميزة' },
    it: { wait: 'Verifica dell\'acquisto in corso…', login: 'Accedi per ricevere il tuo acquisto', retry: 'Acquisto in attesa di verifica', bad: 'Acquisto non riconosciuto', other: 'Acquisto collegato a un altro account', already: 'Acquisto già aggiunto', refund: 'Rimborso: gemme rimosse', refundPass: 'Rimborso: Pass Premium rimosso' },
    nl: { wait: 'Aankoop wordt gecontroleerd…', login: 'Log in om je aankoop te ontvangen', retry: 'Aankoop wacht op controle', bad: 'Aankoop niet herkend', other: 'Aankoop gekoppeld aan ander account', already: 'Aankoop al toegevoegd', refund: 'Terugbetaling: edelstenen verwijderd', refundPass: 'Terugbetaling: Premium-pas verwijderd' },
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

  // Remboursements signalés par le serveur : retire ce qui avait été remis sur cet appareil (gemmes jamais sous 0).
  // Si Apple annule le remboursement (REFUND_REVERSED), l'achat redevient valide et il est rendu.
  function applyRefunds(wallet, week) {
    var refunded = {};
    (wallet.refunds || []).forEach(function (r) { refunded[r.key] = r; });
    var applied = lsGet('zaki_iapApplied', []);
    var taken = lsGet('zaki_iapRefunded', {});
    var changed = false;
    Object.keys(refunded).forEach(function (key) {
      if (applied.indexOf(key) < 0 || taken[key]) return;
      var r = refunded[key];
      if (r.sku === 'pass_premium') {
        var removed = false;
        try { removed = !!window.ZakiIapHost.revokePass(r.passWeek); } catch (e) { }
        taken[key] = { sku: r.sku, passWeek: r.passWeek, passRemoved: removed };
        if (removed) say('refundPass');
      } else {
        var n = typeof r.gems === 'number' ? r.gems : 0;
        var removedGems = 0;
        try { removedGems = window.ZakiIapHost.removeGems(n) || 0; } catch (e) { }
        taken[key] = { sku: r.sku, gems: removedGems };
        if (removedGems > 0) say('refund');
      }
      changed = true;
    });
    Object.keys(taken).forEach(function (key) {
      if (refunded[key]) return;
      var g = (wallet.grants || []).filter(function (x) { return x.key === key && !x.refunded; })[0];
      if (!g) return; // toujours remboursé, ou achat inconnu : on ne rend rien
      var t = taken[key];
      if (t.sku === 'pass_premium') { try { if (t.passRemoved && t.passWeek === week) window.ZakiIapHost.unlockPass(); } catch (e) { } }
      else if (t.gems > 0) { try { window.ZakiIapHost.addGems(t.gems, true); } catch (e) { } }
      delete taken[key];
      changed = true;
    });
    if (changed) lsSet('zaki_iapRefunded', taken);
  }
  function isRefunded(wallet, key) {
    return (wallet.refunds || []).some(function (r) { return r.key === key; });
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
      if (r.st === 400 && d.error === 'purchase_refunded') { dropPending(p.id); say('bad'); if (p.platform === 'ios') confirmIos(p.sku, p.transactionId); else confirmAndroid(p.purchaseToken); return; }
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
      applyRefunds(d.wallet, d.week);
      (d.wallet.grants || []).forEach(function (g) {
        if (g.refunded || isRefunded(d.wallet, g.key)) return;
        deliver(g.key, g.sku, g.gems, g.sku === 'pass_premium' ? d.week === g.passWeek ? g.passWeek : -1 : null, true);
      });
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
  // Suppression de compte : efface/anonymise les achats du joueur côté serveur AVANT de supprimer le compte.
  // En cas d'échec, la promesse est rejetée et le jeu n'efface rien (le joueur peut réessayer).
  function forgetBeforeDelete(user) {
    if (!user || typeof user.getIdToken !== 'function') return Promise.reject(new Error('nouser'));
    return user.getIdToken().then(function (tok) {
      return fetch(API + '/api/account-purchases-delete', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: '{}' });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.status === 200 && d && d.ok) return true;
        throw new Error('purchases_delete_failed:' + r.status);
      });
    });
  }

  window.ZakiPurchases = { retryPending: retryPending, syncWallet: syncWallet, forgetBeforeDelete: forgetBeforeDelete, legacyCreditDisabled: true, legacy: typeof legacyCredit === 'function' };

  window.addEventListener('online', retryPending);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { retryPending(); syncWallet(true); } });
  setTimeout(function () { retryPending(); syncWallet(true); }, 6000);
  setInterval(retryPending, 60000);
})();
