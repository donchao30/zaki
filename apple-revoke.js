// Zaki — Révocation du jeton « Sign in with Apple » (App Store Guideline 5.1.1(v)).
// Ne s'active que lorsque window.ZAKI_APPLE_REVOKE_URL est défini (URL de base du backend Vercel).
(function () {
  let reauthWithoutCode = false;

  function getBaseUrl() {
    const raw = (window.ZAKI_APPLE_REVOKE_URL || '').trim();
    if (!raw) return '';
    return raw.replace(/\/api\/apple-revoke\/?$/, '').replace(/\/+$/, '');
  }

  function detectPlatform() {
    const h = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.IOSAuth;
    if ((window.IOSAuth && typeof window.IOSAuth.signIn === 'function') || (h && typeof h.postMessage === 'function')) {
      return 'ios';
    }
    if (window.AndroidAuth && typeof window.AndroidAuth.signIn === 'function') {
      return 'android';
    }
    return 'web';
  }

  function isAppleUser(u) {
    return Boolean(u && Array.isArray(u.providerData) && u.providerData.some(p => p && p.providerId === 'apple.com'));
  }

  function markSignInCode(code) {
    if (code) {
      window.__zakiAppleCode = String(code);
      window.__zakiApplePlatform = detectPlatform();
      reauthWithoutCode = false;
    } else {
      window.__zakiAppleCode = '';
    }
  }

  function markReauthWithoutCode() {
    reauthWithoutCode = true;
  }

  function onSignIn(u, authorizationCode) {
    markSignInCode(authorizationCode);
    const base = getBaseUrl();
    const platform = detectPlatform();
    if (!base || !u || !authorizationCode || platform === 'web') {
      return Promise.resolve({ skipped: true });
    }
    return u.getIdToken().then(idToken => fetch(base + '/api/apple-token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + idToken
      },
      body: JSON.stringify({ authorizationCode: String(authorizationCode), platform })
    })).then(r => {
      if (!r.ok) throw new Error('apple-token ' + r.status);
      // Code à usage unique déjà échangé et stocké côté serveur (chiffré)
      window.__zakiAppleCode = '';
      return { ok: true, stored: true };
    }).catch(err => {
      console.warn('stockage jeton Apple', err && err.message);
      return { ok: false, error: err && err.message };
    });
  }

  function revokeBeforeDelete(u) {
    const base = getBaseUrl();
    if (!base || !isAppleUser(u)) {
      return Promise.resolve({ skipped: true });
    }
    const platform = window.__zakiApplePlatform || detectPlatform();
    const code = window.__zakiAppleCode || '';

    return u.getIdToken().then(idToken => fetch(base + '/api/apple-revoke', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + idToken
      },
      body: JSON.stringify({ authorizationCode: code, platform })
    })).then(r => r.json().catch(() => ({})).then(data => ({ status: r.status, ok: r.ok, data })))
      .then(res => {
        if (res.ok && res.data && res.data.ok) {
          window.__zakiAppleCode = '';
          reauthWithoutCode = false;
          return { ok: true, revoked: Boolean(res.data.revoked) };
        }
        if (res.status === 409 && res.data && res.data.error === 'reauth_required') {
          if (platform === 'web') {
            // La popup Firebase web ne fournit pas le code d'autorisation Apple au client.
            console.warn('révocation Apple : aucun jeton natif stocké pour cet utilisateur web');
            return { ok: true, skipped: 'web_no_code' };
          }
          if (reauthWithoutCode) {
            reauthWithoutCode = false;
            const e = new Error('apple-revoke-no-code');
            e.code = 'zaki/apple-revoke-failed';
            throw e;
          }
          const e = new Error('apple-reauth-required');
          e.code = 'zaki/apple-reauth-required';
          throw e;
        }
        const e = new Error((res.data && res.data.error) || ('apple-revoke-' + res.status));
        e.code = 'zaki/apple-revoke-failed';
        throw e;
      }).catch(err => {
        if (err && (err.code === 'zaki/apple-reauth-required' || err.code === 'zaki/apple-revoke-failed')) {
          throw err;
        }
        const e = new Error((err && err.message) || 'apple-revoke-network');
        e.code = 'zaki/apple-revoke-failed';
        throw e;
      });
  }

  window.ZakiAppleRevoke = {
    getBaseUrl,
    detectPlatform,
    isAppleUser,
    markSignInCode,
    markReauthWithoutCode,
    onSignIn,
    revokeBeforeDelete
  };
})();
