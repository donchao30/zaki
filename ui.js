/* Zaki — pages façon Stumble Guys : chaque page = une image générée + des zones réelles posées dessus. */
const UI = (() => {
  const PAGES = {
    lobby: ['img/lobby2.jpg', 1344, 752], chars: ['img/casier2.jpg', 1344, 752], maps: ['img/mapsel.jpg', 1280, 716],
    online: ['img/salon.jpg', 1344, 752], salon: ['img/salon.jpg', 1344, 752], shop: ['img/boutique.jpg', 1344, 752], pass: ['img/passe.jpg', 1344, 752],
    settings: ['img/reglages.jpg', 1344, 752], profile: ['img/reglages.jpg', 1344, 752], ranked: ['img/reglages.jpg', 1344, 752], victory: ['img/victoire2.jpg', 1344, 752], wheel: ['img/roue.jpg', 1344, 752]
  };
  const stages = {};
  for (const id in PAGES) {
    const p = document.createElement('div'); p.className = 'page hide'; p.id = id;
    const s = document.createElement('div'); s.className = 'stage'; p.appendChild(s);
    document.body.appendChild(p); stages[id] = s;
  }
  // r = [x1, y1, x2, y2] en pixels de l'image de la page
  function put(page, tag, cls, r, id, text) {
    const [, W, H] = PAGES[page], e = document.createElement(tag);
    if (cls) e.className = cls; if (id) e.id = id; if (text != null) e.textContent = text;
    Object.assign(e.style, { left: (r[0] / W * 100) + '%', top: (r[1] / H * 100) + '%', width: ((r[2] - r[0]) / W * 100) + '%', height: ((r[3] - r[1]) / H * 100) + '%' });
    if (tag === 'button') { e.type = 'button'; if (text == null) e.setAttribute('aria-label', id || ''); }
    stages[page].appendChild(e); return e;
  }
  // ---------- Accueil
  put('lobby', 'button', 'hs', [12, 195, 285, 295], 'lbShop').setAttribute('aria-label', 'Boutique');
  put('lobby', 'button', 'hs', [12, 315, 285, 410], 'bChars').setAttribute('aria-label', 'Casier');
  put('lobby', 'button', 'hs', [12, 433, 285, 530], 'lbPass').setAttribute('aria-label', 'Passe');
  put('lobby', 'button', 'hs', [12, 550, 285, 645], 'bMaps').setAttribute('aria-label', 'Maps');
  put('lobby', 'button', 'hs', [910, 535, 1330, 720], 'bPlay').setAttribute('aria-label', 'Jouer');
  put('lobby', 'button', 'hs ghosths', [470, 250, 845, 600], 'lbPed').setAttribute('aria-label', 'Changer de perso');
  put('lobby', 'div', 'profpanel', [16, 18, 282, 108], 'lbPanel');
  put('lobby', 'img', 'avatar', [26, 26, 100, 100], 'lbAvatar').alt = '';
  put('lobby', 'div', 't left', [112, 24, 274, 58], 'lbName', 'Zak');
  put('lobby', 'div', 't dark', [108, 62, 190, 98], 'lbLvl', 'Niv. 1');
  const xp = put('lobby', 'div', 'xpbar', [194, 66, 274, 96], 'lbXp'); xp.innerHTML = '<i></i><span></span>';
  put('lobby', 'div', 't cover', [894, 20, 1060, 88], 'coins', '0').style.background = '#2e2c77';
  put('lobby', 'div', 't', [582, 592, 750, 646], 'lname', 'RoiZaki');
  put('lobby', 'div', 't cover small', [1038, 652, 1208, 688], 'lbSub', 'Tournoi à 16').style.background = '#511785';
  put('lobby', 'button', 'hs round', [1064, 24, 1120, 84], 'lbPlus').setAttribute('aria-label', 'Acheter des pièces');
  put('lobby', 'div', 't cover gemchip', [290, 20, 456, 88], 'lbGems', '0').style.background = '#2e2c77';
  put('lobby', 'button', 'hs round', [460, 24, 512, 84], 'lbGemPlus').setAttribute('aria-label', 'Acheter des gemmes');
  put('lobby', 'button', 'pillbtn badged rkbtn', [1060, 427, 1326, 487], 'bRanked', '🏆 Classement');
  put('lobby', 'button', 'pillbtn partybtn', [1135, 25, 1330, 82], 'bParty', '🌐 Party');
  put('lobby', 'button', 'roundbtn', [1262, 96, 1326, 160], 'lbGear', '⚙').setAttribute('aria-label', 'Réglages');
  put('lobby', 'button', 'pillbtn badged', [1060, 209, 1326, 269], 'bQuest', '📜 Quêtes');
  put('lobby', 'button', 'whbtn badged', [858, 128, 978, 248], 'bWheel').innerHTML = '<img src="img/shop/roue.webp" alt=""><i></i><b id="bWheelT">Roue</b>';
  put('lobby', 'button', 'pillbtn badged gift', [1060, 318, 1326, 378], 'bGift', '🎁 Cadeau');
  const party = put('lobby', 'div', 'lbparty hide', [422, 10, 900, 92], 'lbParty');
  party.innerHTML = '<button type="button" class="lpquit" id="lbPartyBack">Quitter</button><span class="lpmid"><b id="lbPartyCode"></b><small id="lbPartyStatus"></small></span><button type="button" class="minibtn hide" id="lbPartyPlay">JOUER</button>';
  put('lobby', 'div', 'lbptags', [0, 0, 1344, 752], 'lbPartyTags');

  put('lobby', 'button', 'hs', [16, 18, 282, 108], 'lbProfile').setAttribute('aria-label', 'Mon profil');
  put('lobby', 'span', 'hide', [0, 0, 1, 1], 'lcls');
  // ---------- Casier / Apparences (grille à droite, perso 3D à gauche)
  put('chars', 'div', 'phead chbar', [0, 0, 720, 92], 'chHead');
  put('chars', 'button', 'backred', [28, 12, 150, 78], 'charsBack', '‹');
  put('chars', 'div', 't big ptitle left', [172, 8, 700, 84], 'chTitle', 'CASIER');
  put('chars', 'button', 'chtab on', [40, 116, 150, 226], 'tabChars').setAttribute('aria-label', 'Persos');
  put('chars', 'button', 'chtab', [166, 116, 246, 196], 'tabEmotes', '😄').setAttribute('aria-label', 'Emotes');
  put('chars', 'button', 'chtab', [166, 208, 246, 288], 'tabTrails', '✨').setAttribute('aria-label', 'Traînées');
  put('chars', 'button', 'chtab', [166, 300, 246, 380], 'tabSpecial', '🥊').setAttribute('aria-label', 'Coups spéciaux');
  put('chars', 'div', 'chfloor', [80, 520, 620, 700], 'chFloor');
  put('chars', 'div', 'chtag', [200, 548, 500, 638], 'chTag').innerHTML = '<b id="chName">RoiZaki</b><small id="chCls">Ordinaire</small>';
  put('chars', 'button', 'cheq', [70, 656, 350, 736], 'charsOk', '');
  put('chars', 'div', 't', [70, 656, 350, 736], 'charsOkTxt', 'ÉQUIPER');
  put('chars', 'div', 'emoprev', [220, 200, 420, 420], 'emoPrev', '');
  put('chars', 'div', 'skprev hide', [170, 110, 530, 530], 'skPrev', '');
  put('chars', 'div', 'chpanel', [700, 0, 1344, 752], 'chPanel');
  put('chars', 'button', 'chfilt', [714, 16, 804, 86], 'chFilt', '▾').setAttribute('aria-label', 'Filtrer');
  put('chars', 'div', 'chcats', [714, 94, 1330, 148], 'chCats'); // catégories : un appui = la liste de cette rareté
  put('chars', 'div', 'cgrid', [714, 96, 1330, 736], 'charGrid');
  put('chars', 'div', 'shchip chbal', [820, 20, 1070, 72], 'chCoinsW').innerHTML = '<i><img class="rwcur" src="img/shop/coins.png" alt=""></i><span id="chCoins">0</span>';
  put('chars', 'button', 'hs round hide', [0, 0, 1, 1], 'chPlus').setAttribute('aria-label', 'Boutique');
  // ---------- Choix de la map (carrousel : la map du centre est celle choisie)
  put('maps', 'button', 'pillbtn navy', [28, 18, 190, 82], 'mapsBack', '‹ RETOUR');
  put('maps', 'div', 't cover navy', [1118, 16, 1254, 74], 'mapsMode', '1 manche');
  put('maps', 'div', 't cover navy coinic', [1142, 84, 1254, 132], 'mapsCoins', '0');
  const SLOTS = [[84, 213, 283, 518], [302, 213, 501, 518], [515, 203, 761, 530], [782, 213, 981, 518], [1000, 213, 1199, 518]]; // cartes un peu plus grandes : l'image couvre tout le cadre
  SLOTS.forEach((r, i) => put('maps', 'button', 'mslot' + (i === 2 ? ' mid' : ''), r, 'mslot' + i));
  put('maps', 'button', 'hs round', [8, 318, 68, 378], 'mapsPrev').setAttribute('aria-label', 'Map précédente');
  put('maps', 'button', 'hs round', [1212, 318, 1272, 378], 'mapsNext').setAttribute('aria-label', 'Map suivante');
  put('maps', 'button', 'hs', [312, 595, 575, 685], 'mapsRandom').setAttribute('aria-label', 'Aléatoire');
  put('maps', 'button', 'hs', [605, 590, 950, 690], 'mapsPlay').setAttribute('aria-label', 'Jouer');
  put('maps', 'div', 'hide', [0, 0, 1, 1], 'mapGrid');
  // Libellés dessinés dans l'image : pastilles traduites posées par-dessus (masquées en français)
  const mapCover = (r, id) => { const e = put('maps', 'div', 'map-i18n', r, id); e.setAttribute('aria-hidden', 'true'); return e; };
  mapCover([446, 110, 850, 168], 'mapsTitleCover');
  mapCover([398, 604, 572, 676], 'mapsRandomCover');
  mapCover([708, 604, 914, 674], 'mapsPlayCover');
  const bakedCover = (page, r, id, text) => { const e = put(page, 'div', 'baked-i18n', r, id, text); e.setAttribute('aria-hidden', 'true'); return e; };
  bakedCover('lobby', [1018, 146, 1172, 200], 'lobbyFinishCover', 'ARRIVÉE');
  bakedCover('victory', [300, 8, 984, 168], 'vicTitleCover', 'VICTOIRE !');
  bakedCover('victory', [248, 192, 354, 240], 'vicFinishCover', 'ARRIVÉE');
  bakedCover('victory', [978, 240, 1252, 280], 'vicRewardsCover', 'Récompenses');
  bakedCover('victory', [655, 628, 985, 708], 'vicContinueCover', 'Continuer');
  bakedCover('victory', [214, 632, 466, 716], 'vicReplayCover', 'Rejouer');
  bakedCover('wheel', [400, 28, 950, 168], 'wheelTitleCover', 'ROUE ZAKI');
  // ---------- Groupe (entrée) puis salon sur l'île
  put('online', 'button', 'backred', [22, 14, 118, 86], 'onClose', '‹').setAttribute('aria-label', 'Retour');
  put('online', 'div', 't big ptitle left grtitle', [130, 10, 620, 92], 'onTitle', 'GROUPE');
  put('online', 'div', 'grver', [980, 10, 1324, 92], 'onVer').innerHTML = '<span>Version : —</span><b>Serveur : EU</b>';
  const portal = put('online', 'div', 'grportal', [452, 70, 892, 510], 'onPortal');
  portal.innerHTML = '';
  put('online', 'button', 'grinfo', [28, 564, 80, 616], 'onInfo', 'i').setAttribute('aria-label', 'Comment créer un groupe');
  put('online', 'div', 'grh', [92, 556, 500, 620], 'onCreateL', 'CRÉER UN GROUPE');
  put('online', 'button', 'grbtn', [100, 624, 440, 712], 'onCreate', 'NORMAL');
  put('online', 'div', 'grh', [860, 428, 1310, 492], 'onJoinL', 'REJOINDRE UN GROUPE');
  put('online', 'div', 'grsub', [860, 490, 1310, 528], 'onJoinS', 'Saisir le code du salon');
  const inp = put('online', 'input', 'codein grcode', [880, 536, 1148, 608], 'onInput');
  Object.assign(inp, { maxLength: 4, placeholder: 'CODE', autocomplete: 'off' }); inp.setAttribute('autocapitalize', 'characters'); inp.setAttribute('aria-label', 'Code du salon');
  put('online', 'button', 'grpaste', [1160, 536, 1256, 608], 'onPaste', '📋').setAttribute('aria-label', 'Coller le code');
  put('online', 'button', 'grbtn', [900, 624, 1228, 712], 'onJoin', 'REJOINDRE');
  put('online', 'div', 'hide', [0, 0, 1, 1], 'onCode', '');
  put('online', 'div', 'hide', [0, 0, 1, 1], 'onList');
  const bar = put('online', 'div', 'hide', [0, 0, 1, 1], 'onBar');
  bar.innerHTML = '<p id="onStatus">Crée un salon ou tape le code de ton ami</p><button class="minibtn hide" id="onStart">Tournoi</button><button class="minibtn ghost hide" id="onQuick">1 manche</button>';
  // ---------- Salon des amis : la même room réseau, avec les joueurs prêts
  put('salon', 'button', 'saback', [24, 18, 194, 88], 'saBack', '‹ QUITTER').setAttribute('aria-label', 'Quitter le salon');
  put('salon', 'div', 'satitle', [220, 8, 875, 92], 'saTitle', 'SALON DES AMIS');
  put('salon', 'button', 'pillbtn partybtn', [930, 18, 1185, 86], 'saParty', '🌐 Party');
  put('salon', 'div', 'sacount', [56, 126, 706, 188], 'saCount', 'Joueurs prêts 1/24');
  put('salon', 'div', 'salist', [46, 202, 724, 706], 'saList');
  const codeCard = put('salon', 'div', 'sacodecard', [790, 108, 1318, 342], 'saCodeCard');
  codeCard.innerHTML = '<span>CODE DU SALON</span><b id="saCode">----</b><button type="button" id="saCopy" aria-label="Copier le code du salon"><svg class="saico" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2.5" fill="#fff" stroke="#10529e" stroke-width="1.6"/><path d="M16 5.5V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg><span>COPIER</span></button>';
  const action = put('salon', 'div', 'saaction', [790, 366, 1318, 724], 'saAction');
  action.innerHTML = '<em>JEU NORMAL · TOURNOI</em><strong id="saStatus">En attente de tes amis…</strong><button type="button" id="saPlay" class="saplay">JOUER</button><button type="button" id="saReady" class="saready hide">JE SUIS PRÊT</button><span id="saWait" class="sawait hide">En attente de l’hôte…</span><small id="saHint">Partage le code pour faire venir tes amis.</small>';
  // ---------- Classement (ligues de la saison)
  put('ranked', 'div', 'phead', [0, 0, 1344, 92], 'rkHead');
  put('ranked', 'button', 'backred', [28, 12, 150, 78], 'rkBack', '‹');
  put('ranked', 'div', 't big ptitle', [420, 6, 930, 86], 'rkTitle', 'Classement');
  put('ranked', 'div', 'rkwrap', [28, 112, 1316, 736], 'rkWrap');
  // ---------- Boutique (façon Stumble : menu à gauche, offres en grille, monnaies en haut)
  put('shop', 'div', 'phead floathead', [0, 0, 1344, 100], 'shHead');
  put('shop', 'button', 'backred', [22, 14, 128, 86], 'shopBack', '‹');
  put('shop', 'div', 't big ptitle left shbanner', [140, 10, 560, 90], 'shTitle', 'BOUTIQUE');
  put('shop', 'div', 'shchip', [820, 18, 1070, 80], 'shCoinsW').innerHTML = '<img alt="" src="img/shop/coins.png"><span id="shCoins">0</span>';
  put('shop', 'div', 'shchip', [1086, 18, 1324, 80], 'shGemsW').innerHTML = '<img alt="" src="img/shop/gem.png"><span id="shGems">0</span>';
  put('shop', 'button', 'stab shmenu', [16, 118, 268, 212], 'shMPass').innerHTML = '<img alt="" src="img/shop/passe.png"><span>Passe</span>';
  put('shop', 'button', 'stab shmenu', [16, 228, 268, 322], 'shMOffers').innerHTML = '<img alt="" src="img/shop/coffre.png"><span>Offres</span>';
  put('shop', 'button', 'stab shmenu', [16, 338, 268, 432], 'shMGift').innerHTML = '<img alt="" src="img/shop/cadeau.png"><span>Gratuit !</span>';
  put('shop', 'button', 'stab shmenu on', [16, 448, 268, 542], 'shMGems').innerHTML = '<img alt="" src="img/shop/gem.png"><span>Gemmes</span>';
  put('shop', 'div', 'shtag', [292, 108, 640, 156], 'shTag', 'Offres');
  const card = (id, r, img, name, btnId, btnTxt) => { const c = put('shop', 'div', 'shcard', r, id); c.innerHTML = '<img class="shart" alt="" src="' + img + '"><b>' + name + '</b><button type="button" id="' + btnId + '" class="shbuy">' + btnTxt + '</button>'; return c; };
  card('shC0', [292, 158, 628, 430], 'img/shop/coins.png', 'Pack de pièces', 'sh0', '10 gemmes → 200');
  card('shC1', [644, 158, 980, 430], 'img/shop/poing.png', 'Coups spéciaux', 'sh1', 'Voir');
  card('shC2', [996, 158, 1332, 430], 'img/shop/coffre.png', 'Coffre surprise', 'sh2', '800 pièces');
  card('shC3', [292, 448, 628, 730], 'img/shop/cadeau.png', 'Cadeau du jour', 'sh3', '+30 pièces');
  card('shC4', [644, 448, 980, 730], 'img/shop/passe.png', 'Passe de la semaine', 'shGoPass', 'Voir le Passe');
  card('shC5', [996, 448, 1332, 730], 'img/shop/passe.png', 'Quêtes du jour', 'shGoQ', 'Voir les quêtes');
  [[100, 'gems-1'], [280, 'gems-2'], [480, 'gems-3'], [950, 'gems-4'], [2000, 'gems-5'], [4200, 'gems-6']].forEach(([g, im], i) => { const r = [[292, 158, 628, 430], [644, 158, 980, 430], [996, 158, 1332, 430], [292, 448, 628, 730], [644, 448, 980, 730], [996, 448, 1332, 730]][i]; const d = put('shop', 'div', 'shcard tilt' + (i % 3), r, 'shG' + i); d.innerHTML = '<img class="shart" alt="" src="img/shop/' + im + '.png"><b class="sham">' + g.toLocaleString('fr-FR') + '</b><button type="button" id="shGb' + i + '" class="shbuy">…</button>'; if (i === 3) d.insertAdjacentHTML('beforeend', '<em class="shrib">Populaire</em>'); if (i === 5) d.insertAdjacentHTML('beforeend', '<em class="shrib best">Meilleure valeur</em>'); });
  put('shop', 'span', 'hide', [0, 0, 1, 1], 'sh0b'); put('shop', 'span', 'hide', [0, 0, 1, 1], 'sh2b');
  // ---------- Passe (vitrine à gauche, piste horizontale à droite)
  put('pass', 'div', 'phead floathead', [0, 0, 1344, 100], 'passHead');
  put('pass', 'button', 'backred', [22, 14, 128, 86], 'passBack', '‹');
  put('pass', 'div', 't big ptitle left shbanner', [140, 10, 500, 90], 'passTitle', 'PASSE');
  put('pass', 'button', 'pinfo', [512, 22, 590, 80], 'passInfo', 'i').setAttribute('aria-label', 'Comment ça marche');
  put('pass', 'div', 'pwdays', [22, 96, 160, 132], 'passDays', '');
  put('pass', 'div', 'shchip', [720, 18, 920, 80], 'passXpW').innerHTML = '<span id="passXp">0/25</span>';
  put('pass', 'div', 'shchip', [936, 18, 1124, 80], 'passCoinsW').innerHTML = '<img alt="" src="img/shop/coins.png"><span id="passCoins">0</span>';
  put('pass', 'div', 'shchip', [1140, 18, 1324, 80], 'passGemsW').innerHTML = '<img alt="" src="img/shop/gem.png"><span id="passGems">0</span>';
  put('pass', 'div', 'pwleft', [8, 488, 300, 740], 'pwLeft');
  put('pass', 'div', 'pwtrack', [300, 108, 1336, 740], 'pwWrap');
  // ---------- Réglages
  put('settings', 'button', 'pillbtn navy', [28, 18, 190, 82], 'setClose', '‹ RETOUR');
  put('settings', 'div', 't big ptitle', [420, 12, 930, 92], 'setTitle', 'RÉGLAGES');
  put('settings', 'div', 'swrap', [28, 104, 1316, 736], 'setWrap');
  // ---------- Profil (style 3D Zaki : scène podium à gauche, carte trophée 3D à droite)
  put('profile', 'div', 'phead pfhead', [0, 0, 1344, 88], 'pfHead');
  put('profile', 'button', 'backred pfback', [24, 14, 184, 74], 'pfBack', '‹ RETOUR');
  put('profile', 'div', 't big ptitle pftitle', [420, 4, 924, 84], 'pfTitle', 'PROFIL');
  put('profile', 'button', 'pfslots', [118, 616, 502, 714], 'pfSlots').setAttribute('aria-label', 'Mes émotes');
  put('profile', 'div', 'pfcard', [548, 102, 1320, 738], 'pfCard');

  put('victory', 'div', 't status', [440, 156, 904, 206], 'vStatus', '');
  put('victory', 'div', 't dark', [500, 545, 690, 592], 'vName1', '');
  put('victory', 'div', 't namepill', [284, 300, 464, 336], 'vName2', '');
  put('victory', 'div', 't namepill', [715, 300, 895, 336], 'vName3', '');
  put('victory', 'div', 't left', [1068, 300, 1288, 365], 'vR0', '');
  put('victory', 'div', 't left', [1068, 385, 1288, 450], 'vR1', '');
  put('victory', 'div', 't left', [1068, 470, 1288, 535], 'vR2', '');
  put('victory', 'button', 'hs', [205, 628, 470, 720], 'vReplay').setAttribute('aria-label', 'Rejouer');
  put('victory', 'div', 't cover blue', [282, 648, 458, 702], 'vReplayTxt', 'Accueil');
  put('victory', 'button', 'hs', [545, 610, 1000, 730], 'vNext').setAttribute('aria-label', 'Continuer');

  // Ancres 3D (pieds du perso, hauteur en px de l'image)
  const ANCHORS = { lobby: [[657, 548, 300]], chars: [[360, 500, 340]], pass: [[158, 556, 300]], profile: [[310, 512, 355]], victory: [[595, 447, 190], [374, 514, 160], [805, 514, 160]] };
  const bg = document.getElementById('bg'), bgImg = document.getElementById('bgImg'), bgFill = bg.querySelector('.bgfill');
  if (bg && !document.getElementById('pfBackdrop')) {
    const pb = document.createElement('div'); pb.id = 'pfBackdrop'; pb.className = 'stage pfbg-stage';
    pb.innerHTML = '<div class="pfbg-rays"></div><div class="pfbg-glow"></div><div class="pfbg-sparks"><i>✦</i><i>★</i><i>✦</i><i>★</i><i>✦</i><i>★</i></div><div class="pfbg-pod"><div class="pfbg-ring"></div><div class="pfbg-top"></div><div class="pfbg-base"></div><div class="pfbg-shadow"></div></div>';
    bg.appendChild(pb);
  }
  // ---------- Roue Zaki
  put('wheel', 'button', 'backred', [28, 22, 150, 88], 'whBack', '‹').setAttribute('aria-label', 'Retour');
  put('wheel', 'div', 'shchip', [1108, 24, 1316, 76], 'whC').innerHTML = '<i><img class="rwcur" src="img/shop/coins.png" alt=""></i><span id="whCoins">0</span>';
  put('wheel', 'div', 'shchip', [1108, 88, 1316, 140], 'whG').innerHTML = '<i><img class="rwcur" src="img/shop/gem.png" alt=""></i><span id="whGems">0</span>';
  put('wheel', 'div', 'whwrap', [448, 208, 896, 656], 'whWrap').innerHTML = '<div id="whDisc"><img src="img/shop/roue.webp" alt=""></div><svg id="whPtr" viewBox="0 0 100 100" aria-hidden="true"><path d="M12 30 6 4 28 17 50 0 72 17 94 4 88 30Z" fill="#ffc62e" stroke="#7a4a06" stroke-width="4" stroke-linejoin="round"/><path d="M14 32H86L50 96Z" fill="#8a4dff" stroke="#ffc62e" stroke-width="9" stroke-linejoin="round"/><circle cx="50" cy="16" r="5" fill="#ff6fb8"/></svg>';
  put('wheel', 'div', 'whleft', [960, 520, 1316, 566], 'whLeft', '');
  put('wheel', 'button', 'cheq on', [970, 580, 1306, 672], 'whGo', 'TOURNER');
  put('wheel', 'button', 'pillbtn', [40, 640, 300, 700], 'whOdds', 'Lots et chances');
  put('wheel', 'button', 'hide', [22, 236, 424, 392], 'whAd', '');
  put('wheel', 'div', 'hide', [22, 400, 424, 440], 'whBonus', '');
  put('wheel', 'div', 'whres hide', [0, 0, 1344, 752], 'whRes').innerHTML = '<div class="whcard"><div class="whrays"></div><small id="whRT"></small><div id="whRI"></div><b id="whRN"></b><button type="button" class="cheq on" id="whOk">SUPER !</button></div>';
  let cur = null;
  function open(id) {
    for (const k in PAGES) document.getElementById(k).classList.toggle('hide', k !== id);
    cur = id || null;
    if (cur) { const src = cur === 'online' || cur === 'salon' ? 'img/shop/groupe-zaki.jpg' : PAGES[cur][0]; if (bgImg.getAttribute('src') !== src) { bgImg.src = src; bgFill.style.backgroundImage = 'url(' + src + ')'; } }
    bg.classList.toggle('hide', !cur);
    bg.classList.toggle('plain', cur === 'settings' || cur === 'profile' || cur === 'shop' || cur === 'ranked' || cur === 'chars' || cur === 'pass');
    bg.classList.toggle('sky', cur === 'shop' || cur === 'pass' || cur === 'online' || cur === 'salon');
    bg.classList.toggle('shopbg', cur === 'shop');
    bg.classList.toggle('passbg', cur === 'pass');
    bg.classList.toggle('groupbg', cur === 'online' || cur === 'salon');
    bg.classList.toggle('chbg', cur === 'chars');
    bg.classList.toggle('pwbg', cur === 'pass');
    bg.classList.toggle('profbg', cur === 'profile');
  }
  // point de l'image -> pixels écran
  function toScreen(page, x, y) {
    const st = stages[page].getBoundingClientRect(), [, W, H] = PAGES[page];
    return [st.left + x / W * st.width, st.top + y / H * st.height, st.height / H];
  }
  return { open, get cur() { return cur; }, put, PAGES, ANCHORS, toScreen, SLOTS };
})();
