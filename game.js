'use strict';
{
const $ = id => document.getElementById(id);
const TR = (k, v) => (window.__zakiI18n ? window.__zakiI18n.t(k, v) : k);
const T = THREE;

/* ---------- Données ---------- */
const CHARS = [
  ['BaseZaki', 'base', 0x6fd3ff, 'Légendaire'], ['ChatZaki', 'chat', 0xffa64d, 'Légendaire'], ['BananeZaki', 'banane', 0xffe14d, 'Légendaire'],
  ['DinoZaki', 'dino', 0x5cc96b, 'Légendaire'], ['PizzaZaki', 'pizza', 0xff9f1c, 'Légendaire'], ['PandaZaki', 'panda', 0xf4f4f4, 'Légendaire'],
  ['PirateZaki', 'pirate', 0xe24b4a, 'Légendaire'], ['FootZaki', 'foot', 0x3c7bd8, 'Légendaire'],
  ['NinjaZaki', 'ninja', 0x2b2b3a, 'Premium'], ['RoboZaki', 'robo', 0x4d8bff, 'Premium'], ['DragonZaki', 'dragon', 0xd8452c, 'Premium'],
  ['VampiZaki', 'vampi', 0x9b7fd4, 'Légendaire'], ['ZombiZaki', 'zombi', 0x8fd16a, 'Légendaire'], ['MagiZaki', 'magi', 0x3c5bd8, 'Premium'],
  ['AstroZaki', 'astro', 0xdfe8f0, 'Premium'], ['PhénixZaki', 'phenix', 0xff6a2c, 'Premium'], ['GlaceZaki', 'glace', 0x9fe8ff, 'Premium'],
  ['DiamantZaki', 'diamant', 0xe8f6ff, 'Premium'], ['RoiZaki', 'roi', 0xffd23f, 'Premium'], ['ReineZaki', 'reine', 0xff7ac8, 'Premium'],
  ['PèreNoëlZaki', 'perenoel', 0xd62828, 'Premium'], ['MèreNoëlZaki', 'merenoel', 0xc2185b, 'Premium'], ['LutinZaki', 'lutin', 0x2e9e4f, 'Légendaire'],
  ['RenneZaki', 'renne', 0x8b5a2b, 'Légendaire'], ['BonhommeNeigeZaki', 'bonhomme', 0xffffff, 'Légendaire'],
  ['CyberNinjaZaki', 'cyberninja', 0x2ee6ff, 'Épique'],
  ['AlienZaki', 'alien', 0x3fd83a, 'Épique'],
  ['FromageZaki', 'fromage', 0xffc414, 'Inhabituel'],
  ['PoussinZaki', 'poussin', 0xffcd1e, 'Rare'],
  ['CookieZaki', 'cookie', 0xd69650, 'Inhabituel'],
  ['DiablotinZaki', 'diablotin', 0xe11e19, 'Épique'],
  ['DonutZaki', 'donut', 0xff6eaf, 'Inhabituel'],
  ['CitrouilleZaki', 'citrouille', 0xfa7814, 'Inhabituel'],
  ['FraiseZaki', 'fraise', 0xe11923, 'Inhabituel'],
  ['AvocatZaki', 'avocat', 0x327823, 'Inhabituel'],
  ['CroissantZaki', 'croissant', 0xe6a046, 'Inhabituel'],
  ['PopcornZaki', 'popcorn', 0xe12328, 'Inhabituel'],
  ['AnanasZaki', 'ananas', 0xfac828, 'Inhabituel'],
  ['BurgerZaki', 'burger', 0xe1963c, 'Inhabituel'],
  ['BrocoliZaki', 'brocoli', 0x3c9632, 'Inhabituel'],
  ['CupcakeZaki', 'cupcake', 0xffa0c8, 'Inhabituel'],
  ['CactusZaki', 'cactus', 0x32aa3c, 'Inhabituel'],
  ['SlimeZaki', 'slime', 0x5adc3c, 'Inhabituel'],
  ['FantômeZaki', 'fantome', 0xf5f5ff, 'Épique'],
  ['ChampiZaki', 'champi', 0xe12328, 'Inhabituel'],
  ['BonbonZaki', 'bonbon', 0xfa50a0, 'Inhabituel'],
  ['PingouinZaki', 'pingouin', 0x28468c, 'Rare'],
  ['MéduseZaki', 'meduse', 0xaf6ee6, 'Rare'],
  ['FuguZaki', 'fugu', 0xf5cd5a, 'Rare'],
  ['CadeauZaki', 'cadeau', 0xeb373c, 'Inhabituel'],
  ['SoleilZaki', 'soleil', 0xff8c14, 'Inhabituel'],
  ['ÉtoileMerZaki', 'etoilemer', 0xfa8c5a, 'Rare'],
  ['GâteauZaki', 'gateau', 0xffa0be, 'Inhabituel'],
  ['CyclopeZaki', 'cyclope', 0x46aaeb, 'Épique'],
  ['HotDogZaki', 'hotdog', 0xe6a555, 'Inhabituel'],
  ['SushiZaki', 'sushi', 0xfafaf5, 'Inhabituel'],
  ['TacoZaki', 'taco', 0xfac83c, 'Inhabituel'],
  ['FritesZaki', 'frites', 0xe12328, 'Inhabituel'],
  ['PieuvreZaki', 'pieuvre', 0xf58cbe, 'Rare'],
  ['CrabeZaki', 'crabe', 0xeb4632, 'Rare'],
  ['BaleineZaki', 'baleine', 0x3c82dc, 'Rare'],
  ['TortueZaki', 'tortue', 0x6ec846, 'Rare'],
  ['PoulpeZaki', 'poulpe', 0x5a78e6, 'Rare'],
  ['SapinZaki', 'sapin', 0x288c3c, 'Inhabituel'],
  ['TournesolZaki', 'tournesol', 0x46aa3c, 'Inhabituel'],
  ['BallonZaki', 'ballon', 0xf078d2, 'Inhabituel'],
  ['ÉtoileZaki', 'etoile', 0xffc81e, 'Inhabituel'],
  ['SaturneZaki', 'saturne', 0xd7aa78, 'Inhabituel'],
  ['OvniZaki', 'ovni', 0xbec3d2, 'Inhabituel'],
  ['TroisYeuxZaki', 'troisyeux', 0x8c46dc, 'Épique'],
  ['YétiZaki', 'yeti', 0xebf5ff, 'Épique'],
  ['HibouZaki', 'hibou', 0x965f37, 'Rare'],
  ['LapinZaki', 'lapin', 0xfaafd2, 'Rare'],
  ['HérissonZaki', 'herisson', 0xe6be8c, 'Rare'],
  ['DauphinZaki', 'dauphin', 0x4696e1, 'Rare'],
  ['PainÉpiceZaki', 'painepice', 0xbe733c, 'Inhabituel'],
  ['HippocampeZaki', 'hippocampe', 0xfabe28, 'Rare'],
  ['FleurZaki', 'fleur', 0x6ec83c, 'Inhabituel'],
  ['FloconZaki', 'flocon', 0xc8e6ff, 'Inhabituel'],
  ['LunaireZaki', 'lunaire', 0x8c919b, 'Épique'],
  ['ComèteZaki', 'comete', 0x8cd2fa, 'Épique'],
  ['MétéoreZaki', 'meteore', 0x5f5f69, 'Épique'],
  ['MomieZaki', 'momie', 0xf0ebdc, 'Épique'],
  ['GolemZaki', 'golem', 0xaad7f5, 'Épique'],
  ['SucreOrgeZaki', 'sucreorge', 0xfffafa, 'Épique'],
  ['ArcEnCielZaki', 'arcenciel', 0x965adc, 'Épique'],
  ['OrageZaki', 'orage', 0x96a5be, 'Épique'],
  ['DiscoZaki', 'disco', 0xd2d7eb, 'Épique'],
  ['KoalaZaki', 'koala', 0x8c9bb4, 'Rare'],
  ['LionZaki', 'lion', 0xf5a03c, 'Rare'],
  ['RenardZaki', 'renard', 0xf06e28, 'Rare'],
  ['TigreZaki', 'tigre', 0xf59628, 'Rare'],
  ['RatonZaki', 'raton', 0x9696a0, 'Rare'],
  ['ÉléphantZaki', 'elephant', 0x96a0b4, 'Rare'],
  ['FlamantZaki', 'flamant', 0xfa78a0, 'Rare'],
  ['CrocoZaki', 'croco', 0x46aa3c, 'Rare'],
  ['LoupZaki', 'loup', 0x8c96aa, 'Rare'],
  ['MaraisZaki', 'marais', 0x6eaa3c, 'Épique'],
  ['OmbreZaki', 'ombre', 0x231437, 'Épique'],
  ['LaveZaki', 'lave', 0x3c1e19, 'Épique'],
  ['ŒufZaki', 'oeuf', 0xffbed2, 'Inhabituel'],
  ['BouleNeigeZaki', 'bouleneige', 0x82c8fa, 'Inhabituel'],
  ['AutomneZaki', 'automne', 0xeb6e23, 'Inhabituel'],
  ['ParesseuxZaki', 'paresseux', 0x966e4b, 'Rare'],
  ['RequinZaki', 'requin', 0x4c9be6, 'Épique'],
  ['LicorneZaki', 'licorne', 0xc1a6ec, 'Épique'],
  ['GrenouilleNinjaZaki', 'grenouille', 0x4cbb2f, 'Épique'],
  ['SqueletteZaki', 'squelette', 0xe9a08e, 'Épique'],
  ['LoupGarouZaki', 'loupgarou', 0x763a1a, 'Épique'],
  ['SorcièreZaki', 'sorciere', 0x5a2d90, 'Épique'],
  ['GargouilleZaki', 'gargouille', 0x80848e, 'Épique'],
  ['FéeZaki', 'fee', 0xff8a84, 'Épique'],
  ['GénieZaki', 'genie', 0x4f9ef0, 'Épique'],
  ['SirèneZaki', 'sirene', 0x2dbd9e, 'Épique'],
  ['SorcierZaki', 'sorcier', 0x3e2a5c, 'Épique'],
  ['RoiDoréZaki', 'roidore', 0xf5b51e, 'Épique'],
  ['GriffonZaki', 'griffon', 0xd8702a, 'Épique'],
  ['TrollZaki', 'troll', 0x78a83a, 'Épique'],
  ['AngeZaki', 'ange', 0xf8f0e8, 'Épique'],
  ['DruideZaki', 'druide', 0x86c83c, 'Épique'],
  ['GalaxieZaki', 'galaxie', 0x5a32c8, 'Épique'],
  ['PoissonZaki', 'poisson', 0xff7a14, 'Rare'],
  ['CorailZaki', 'corail', 0x3cc8d8, 'Épique'],
  ['FuséeZaki', 'fusee', 0xe8322c, 'Épique'],
  ['SamouraïZaki', 'samourai', 0xd8262e, 'Épique'],
  ['ChefZaki', 'chef', 0xff9a2a, 'Rare'],
  ['ChevalierZaki', 'chevalier', 0xb9c0cb, 'Épique'],
  ['MageZaki', 'mage', 0x7a3fc8, 'Épique'],
  ['RoboDJZaki', 'robodj', 0x8ab0dc, 'Épique'],
  ['CorsaireZaki', 'corsaire', 0x6a3a1e, 'Épique'],
  ['SuperZaki', 'super', 0x2f6fd8, 'Épique'],
  ['PompierZaki', 'pompier', 0xd92b26, 'Rare'],
  ['DocteurZaki', 'docteur', 0x7cc8ec, 'Rare'],
  ['AgentZaki', 'agent', 0x24408c, 'Rare'],
  ['ChantierZaki', 'chantier', 0xff8a1a, 'Rare'],
  ['FermierZaki', 'fermier', 0x3e78d0, 'Rare'],
  ['PeintreZaki', 'peintre', 0xe0302a, 'Rare'],
  ['MécanoZaki', 'mecano', 0x8a8f98, 'Rare'],
  ['SavantZaki', 'savant', 0x8adcea, 'Rare'],
  ['FacteurZaki', 'facteur', 0x8ab8ea, 'Rare'],
  ['SauveteurZaki', 'sauveteur', 0xe8302a, 'Rare'],
  ['PiloteZaki', 'pilote', 0x1f2f6a, 'Rare'],
  ['CowboyZaki', 'cowboy', 0x8a5226, 'Rare'],
  ['RockeurZaki', 'rockeur', 0xf07ab8, 'Rare'],
  ['DJZaki', 'dj', 0x9a6ae0, 'Rare'],
  ['BoulangerZaki', 'boulanger', 0xf2c890, 'Rare'],
  ['ElfeZaki', 'elfe', 0x4ab83a, 'Épique'],
  ['NainZaki', 'nain', 0xb06a3a, 'Épique'],
  ['PrincesseZaki', 'princesse', 0xa6bfe8, 'Épique'],
  ['PaladinZaki', 'paladin', 0xc4cad4, 'Épique'],
  ['BasketZaki', 'basket', 0xff7a2a, 'Rare'],
  ['TennisZaki', 'tennis', 0xf8f8f8, 'Rare'],
  ['BoxeurZaki', 'boxeur', 0xe0302a, 'Rare'],
  ['SkateurZaki', 'skateur', 0xffd23a, 'Rare'],
  ['SurfeurZaki', 'surfeur', 0x2f6fd8, 'Rare'],
  ['SkieurZaki', 'skieur', 0x46c83a, 'Rare'],
  ['KaratéZaki', 'karate', 0xf8f8f6, 'Rare'],
  ['NageurZaki', 'nageur', 0x3ad0c8, 'Rare'],
  ['CyclisteZaki', 'cycliste', 0x8a4ae0, 'Rare'],
  ['BaseballZaki', 'baseball', 0xc0c4cc, 'Rare'],
  ['GolfeurZaki', 'golfeur', 0xf08ac0, 'Rare'],
  ['SumoZaki', 'sumo', 0xe8d0a8, 'Rare'],
  ['PomPomZaki', 'pompom', 0xe0302a, 'Rare'],
  ['HockeyZaki', 'hockey', 0x2f6fd8, 'Rare'],
  ['Pilote FZaki', 'pilotef', 0xffd21e, 'Rare'],
  ['GrimpeurZaki', 'grimpeur', 0xff8a2a, 'Rare'],
  ['CosmoZaki', 'cosmo', 0xeef0f4, 'Épique'],
  ['CyborgZaki', 'cyborg', 0xa8b0bc, 'Épique'],
  ['PirateEspaceZaki', 'pirateespace', 0x2e3f7a, 'Épique'],
  ['LaserZaki', 'laser', 0xb4bcc8, 'Épique'],
  ['MéchaZaki', 'mecha', 0xeceef2, 'Épique'],
  ['AndroïdeZaki', 'androide', 0x3ee0ff, 'Épique'],
  ['ChatCosmiqueZaki', 'chatcosmique', 0xf29a46, 'Épique'],
  ['ScaphandreZaki', 'scaphandre', 0xd8963a, 'Épique'],
  ['MarinZaki', 'marin', 0x2a50b0, 'Rare'],
  ['CapitaineZaki', 'capitaine', 0x5a8ad8, 'Rare'],
  ['AmiralZaki', 'amiral', 0x24409a, 'Rare'],
  ['BouéeZaki', 'bouee', 0xf04a2a, 'Rare'],
  ['SpationauteZaki', 'spationaute', 0xf2f2f6, 'Épique'],
  ['CornetZaki', 'cornet', 0xff9ac0, 'Inhabituel'],
  ['PandaRouxZaki', 'pandaroux', 0xd8642a, 'Rare'],
  ['PoireZaki', 'poire', 0xb8d83a, 'Inhabituel'],
  ['BraiseZaki', 'braise', 0xd8302a, 'Épique'],
  ['JardinierZaki', 'jardin', 0x9ad84a, 'Rare'],
  ['PastèqueZaki', 'pasteque', 0x3aa83a, 'Inhabituel'],
  ['PommeZaki', 'pomme', 0xe8302a, 'Inhabituel'],
  ['OrangeZaki', 'orange', 0xff8a1a, 'Inhabituel'],
  ['CitronZaki', 'citron', 0xffe02a, 'Inhabituel'],
  ['PêcheZaki', 'peche', 0xffa070, 'Inhabituel'],
  ['KiwiZaki', 'kiwi', 0x8a6a3a, 'Inhabituel'],
  ['CeriseZaki', 'cerise', 0xd8142a, 'Inhabituel'], // premier skin passé en 3D (fait avec Blender)
  ['Toupidou', 'toupie', 0xc22a5e, 'Épique'], // skins assortis aux maps Tournicotron, Glouglouville, Ronflopolis, Gribouillistan et Flipperator
  ['Maestro Zinzin', 'maestro', 0x9c2048, 'Légendaire'],
  ['Savonou', 'savon', 0xffb0c4, 'Épique'],
  ['Capitaine Coincoin', 'coincoin', 0xffd21e, 'Légendaire'],
  ['Dormidou', 'dormidou', 0xb498e8, 'Épique'],
  ['Réveillator', 'reveil', 0xe0201e, 'Légendaire'],
  ['Gribouillon', 'gribouille', 0xfffaf0, 'Légendaire'],
  ['Tiltador', 'tiltador', 0xc4cee0, 'Légendaire']
];
const CLS = { 'Commun': '#8a8a99', 'Inhabituel': '#3fb84a', 'Rare': '#3d7bff', 'Épique': '#9b4dff', 'Légendaire': '#ff8a1c', 'Premium': '#d4a000', 'Noël': '#d62828' };
const store = {
  get(k, d) { try { const v = localStorage.getItem('zaki_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('zaki_' + k, JSON.stringify(v)); } catch (e) { } if (k !== 'cloudT') cloudDirty(); }
};
const CHAR0 = Math.max(0, CHARS.findIndex(c => c[1] === 'poire')); // perso de départ : un skin offert
let myChar = store.get('char', CHAR0); if (!(myChar >= 0 && myChar < CHARS.length)) myChar = CHAR0;
let coins = store.get('coins', 0);

/* ---------- Rendu ---------- */
const host = $('game');
const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
renderer.setClearColor(0x000000, 0);
const SET = Object.assign({ mus: 60, sfx: 70, vib: true, gfx: 2, btn: 50, fps: 60, showFps: false, bopa: 100, camSens: 50, camInv: false, camDist: 50, joyMode: 'dynamic' }, (() => { try { return JSON.parse(localStorage.getItem('zaki_set')) || {}; } catch (e) { return {}; } })());
// netteté : on vise la vraie résolution de l'écran, puis on baisse tout seul si le téléphone rame
let pxTarget = 1, pxCur = 1;
function applyGfx() { const d = window.devicePixelRatio || 1; pxTarget = SET.gfx === 0 ? Math.min(d, 1) : SET.gfx === 1 ? Math.min(d, 1.6) : Math.min(d, 2.2); pxCur = pxTarget; renderer.setPixelRatio(pxCur); }
let fpsAcc = 0, fpsN = 0;
function autoRes(dtReal) {
  if (state !== 'play') return; fpsAcc += dtReal; fpsN++;
  if (fpsAcc < 2) return; const fps = fpsN / fpsAcc * (SET.fps === 30 ? 2 : 1); fpsAcc = 0; fpsN = 0;
  if (fps < 45 && pxCur > 1) { pxCur = Math.max(1, pxCur - 0.25); renderer.setPixelRatio(pxCur); }
  else if (fps > 57 && pxCur < pxTarget) { pxCur = Math.min(pxTarget, pxCur + 0.25); renderer.setPixelRatio(pxCur); }
}
applyGfx();
renderer.outputEncoding = T.sRGBEncoding;
host.appendChild(renderer.domElement);
const scene = new T.Scene();
scene.background = new T.Color(0x5aa8ff).convertSRGBToLinear();
scene.fog = new T.Fog(new T.Color(0xffc8a8).convertSRGBToLinear(), 70, 210);
// ciel en dégradé (4 teintes), recoloré selon l'univers de chaque map
const skyGeo = new T.SphereGeometry(300, 32, 20);
skyGeo.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(skyGeo.attributes.position.count * 3), 3));
function setSky(t, m, h, l) {
  const top = new T.Color(t).convertSRGBToLinear(), mid = new T.Color(m).convertSRGBToLinear(), hor = new T.Color(h).convertSRGBToLinear(), low = new T.Color(l).convertSRGBToLinear();
  const pa = skyGeo.attributes.position, ca = skyGeo.attributes.color, c = new T.Color();
  for (let i = 0; i < pa.count; i++) {
    const y = pa.getY(i) / 300;
    if (y > 0.25) c.copy(mid).lerp(top, Math.min(1, (y - 0.25) / 0.55));
    else if (y > 0) c.copy(hor).lerp(mid, y / 0.25);
    else c.copy(hor).lerp(low, Math.min(1, -y / 0.4));
    ca.setXYZ(i, c.r, c.g, c.b);
  }
  ca.needsUpdate = true;
}
{ const sky = new T.Mesh(skyGeo, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, fog: false, depthWrite: false })); sky.renderOrder = -1; scene.add(sky); window.__sky = sky; }
/* ---- fonds 2D cartoon par map (images Higgsfield) : ciel tout autour + décor sous la map ---- */
const PANOS = { toboggan: 0xbfe6ec, marteaux: 0xd8e4f4, bonbon: 0xfdc1e0, nuit: 0x6a52b8, atelier: 0xc4dcea, volcan: 0xdc6e58, arcenciel: 0xfad9fa, pirate: 0xe3a85b, jungle: 0xc4d088, hexa: 0x9a64d8, couronne: 0xf7de76, foraine: 0x57348a, tourni: 0xf6b48c, glou: 0xcbe9ff, ronf: 0xd8b8e8, grib: 0xdcecf4, flip: 0x3a1c7c };
const PANO_URL = new RegExp('(?:^|/)(?:' + Object.keys(PANOS).join('|') + ')\\.glb$'); // clé de map -> couleur de brume (horizon de l'image)
let PANO_ON = false;
const skyPano = new T.Mesh(new T.SphereGeometry(320, 48, 24), new T.MeshBasicMaterial({ color: 0xffffff, side: T.BackSide, fog: false, depthWrite: false }));
skyPano.renderOrder = -1; skyPano.visible = false; scene.add(skyPano);
skyPano.onBeforeRender = (r, sc, c) => { skyPano.position.copy(c.position); skyPano.updateMatrixWorld(); };
const panoTex = {};
function setPano(key) {
  PANO_ON = PANOS[key] != null;
  skyPano.visible = false; window.__sky.visible = true;
  if (!PANO_ON) return;
  const show = tx => { if (UKEY !== key) return; skyPano.material.map = tx; skyPano.material.needsUpdate = true; skyPano.visible = true; window.__sky.visible = false; };
  if (panoTex[key]) return show(panoTex[key]);
  new T.TextureLoader().load('img/fonds/' + key + '.jpg', tx => { tx.encoding = T.sRGBEncoding; panoTex[key] = tx; show(tx); });
}
// retire les mers/lacs/neige/lave posés sous la map (le fond 2D les remplace)
function seaStrip(w, from) {
  const flat = /^(PlaneGeometry|CircleGeometry|RingGeometry|PlaneBufferGeometry|CircleBufferGeometry|RingBufferGeometry)$/;
  w.children.slice(from).forEach(o => {
    if (!o.isMesh || o.position.y > 0) return;
    const t = o.geometry && o.geometry.type || '';
    if ((flat.test(t) && Math.abs(Math.abs(o.rotation.x) - Math.PI / 2) < 0.01) || (t === 'CylinderGeometry' && o.position.y < -1.5 && o.position.y > -4)) w.remove(o);
  });
}
const cam = new T.PerspectiveCamera(60, 1, 0.3, 400); // near 0.3 : meilleure précision de profondeur sur mobile (anti-scintillement)
const hemi = new T.HemisphereLight(0xfff0dc, 0xb05a8a, 0.62); scene.add(hemi);
const sun = new T.DirectionalLight(0xffd9a8, 0.72); sun.position.set(14, 30, -12); scene.add(sun);
const rim = new T.DirectionalLight(0xff8fc8, 0.22); rim.position.set(-12, 8, 20); scene.add(rim);
/* ---- univers : chaque map a son monde (ciel, brume, lumière) ---- */
const UNIV = {
  def:      { cl: 0xffffff, gd: [0x7ad83f, 0xc04f9c, 0xa63d88], items: ['arbre', 'champignon', 'palmier', 'cadeau', 'arbre', 'champignon'], sky: [0x2f7dff, 0x8fc8ff, 0xffc49a, 0xff8fb0], fog: 0xffc8a8, fn: 70, ff: 210, hemi: [0xfff0dc, 0xb05a8a, 0.62], sun: [0xffd9a8, 0.72], rim: [0xff8fc8, 0.22] },
  // plage tropicale : grand ciel bleu, horizon sable, mer turquoise en bas
  toboggan: { cl: 0xffffff, gd: [0xffd98a, 0xe89a4a, 0xc87a3a], items: ['palmier', 'cadeau', 'palmier', 'champignon', 'palmier', 'cadeau'], sky: [0x0a6cff, 0x5ec8ff, 0xfff1c2, 0x18c8d0], fog: 0xbff0ff, fn: 80, ff: 230, hemi: [0xfff6e0, 0x2aa8b8, 0.66], sun: [0xfff0c8, 0.8], rim: [0x7fe8ff, 0.2] },
  // nouveau royaume céleste : ciel vif, nuages roses et îles verdoyantes
  arcenciel: { cl: 0xffffff, gd: [0x39d20d, 0xb95a32, 0x71301f], items: ['sucette', 'cupcake', 'cadeau', 'sucette', 'arbre', 'cadeau'], sky: [0x048bff, 0x16c8ff, 0x82ecff, 0x6655dd], fog: 0x82e5ff, fn: 100, ff: 270, hemi: [0xffffff, 0x563498, 0.58], sun: [0xfff3d0, 0.72], rim: [0xff68d0, 0.2] },
  // royaume des marteaux : ciel bleu très vif, mer de nuages et lumière dorée comme l'image de fond
  marteaux: { cl: 0xffffff, gd: [0x42d838, 0xa63fc8, 0x7130b0], items: ['tour', 'arbre', 'tour', 'champignon', 'arbre', 'tour'], sky: [0x078bff, 0x25c8ff, 0x8cecff, 0xff8fd0], fog: 0x86dfff, fn: 85, ff: 250, hemi: [0xffffff, 0x5a2fb0, 0.64], sun: [0xfff0c8, 0.82], rim: [0xff8fd0, 0.24] },
  // pays des bonbons : ciel rose barbe à papa
  bonbon:   { cl: 0xffe6f4, gd: [0xff8fd0, 0x8a4a2a, 0x6a321a], items: ['sucette', 'cupcake', 'sucette', 'cadeau', 'cupcake', 'sucette'], sky: [0xff4fa6, 0xff9fd2, 0xffe3f2, 0xffb0dc], fog: 0xffc4e4, fn: 70, ff: 210, hemi: [0xfff0f8, 0xff7ac8, 0.66], sun: [0xffe6f2, 0.72], rim: [0xffffff, 0.2] },
  // espace : nuit étoilée violette
  hexa:     { cl: null, gd: [0xb7a6ff, 0x5a3a9a, 0x3a2470], items: ['champignon', 'cadeau', 'champignon', 'cadeau', 'champignon', 'cadeau'], sky: [0x05031a, 0x1a0a4a, 0x5a1a8a, 0x0a0420], fog: 0x2a1258, fn: 80, ff: 260, hemi: [0xd8d0ff, 0x3a1a6a, 0.72], sun: [0xfff0ff, 0.78], rim: [0x5fd6ff, 0.45] },
  // royaume d'or : ciel doré
  // forêt enchantée la nuit : ciel bleu nuit, lune, lucioles
  nuit:     { cl: 0x4a5090, gd: [0x2f7a5a, 0x3a2a6a, 0x2a1a50], items: ['champignon', 'arbre', 'champignon', 'cadeau', 'champignon', 'arbre'], sky: [0x050828, 0x16246a, 0x5a3a96, 0x0a0f30], fog: 0x3a3a86, fn: 55, ff: 200, hemi: [0x9aaeff, 0x3a1a5a, 0.8], sun: [0xc8d8ff, 0.7], rim: [0xff7ad8, 0.4] },
  // atelier enneigé du Père Glouton : ciel d'hiver clair, neige
  atelier:  { cl: 0xffffff, gd: [0xf4fbff, 0x8fb0d8, 0x6a8ab8], items: ['arbre', 'cadeau', 'arbre', 'cadeau', 'arbre', 'cadeau'], sky: [0x2f6fe8, 0x7fbcff, 0xdcefff, 0x9cc8ee], fog: 0xc8e2ff, fn: 70, ff: 220, hemi: [0xffffff, 0x8fb0d8, 0.78], sun: [0xfff4e0, 0.85], rim: [0x9fd8ff, 0.35] },
  // fête foraine : nuit violette, ampoules chaudes
  foraine:  { cl: 0x6a5ab0, gd: [0x7a3fd0, 0x6a2a86, 0x3a2470], items: ['cadeau', 'cadeau', 'cadeau', 'cadeau', 'cadeau', 'cadeau'], sky: [0x120c3a, 0x3a2478, 0x9a4ed0, 0x1a2a80], fog: 0x57348a, fn: 80, ff: 260, hemi: [0xe0d0ff, 0x6a3a8a, 0.86], sun: [0xffe2c0, 0.62], rim: [0xff6ad0, 0.4] },
  tourni:   { cl: 0xffe0b0, gd: [0xc87838, 0x8a4a24, 0x6a3424], items: ['cadeau'], sky: [0x4a58a8, 0xffa878, 0xffd68c, 0xc87a80], fog: 0xf6b48c, fn: 90, ff: 260, hemi: [0xfff0d8, 0xb06a6a, 0.84], sun: [0xffe0b0, 0.8], rim: [0xff9a6a, 0.35] },
  glou:     { cl: 0xffffff, gd: [0x9fdcff, 0xb79cff, 0x8ad4ff], items: ['cadeau'], sky: [0x8fc8ff, 0xc4e4ff, 0xdff2ff, 0x9fdcff], fog: 0xcbe9ff, fn: 90, ff: 260, hemi: [0xffffff, 0xa8dcec, 0.86], sun: [0xfff8f0, 0.68], rim: [0x9fe8ff, 0.3] },
  ronf:     { cl: 0xd8c8ff, gd: [0xb49cf0, 0x7a5ac0, 0x5a3a9a], items: ['cadeau'], sky: [0x2c1e68, 0x563ea8, 0xa080dc, 0x8cced6], fog: 0xb8b4e8, fn: 90, ff: 260, hemi: [0xe8e0ff, 0x6a5ab0, 0.86], sun: [0xfff0d8, 0.62], rim: [0x9ad8ff, 0.4] },
  grib:     { cl: 0xffffff, gd: [0xfff6df, 0xe8a04a, 0xb87a34], items: ['cadeau'], sky: [0x9ed4f6, 0xd6eefa, 0xfff8e4, 0xf4e2be], fog: 0xdcecf4, fn: 90, ff: 260, hemi: [0xffffff, 0xd8c8a8, 0.8], sun: [0xfff8e8, 0.78], rim: [0xbfe0ff, 0.3] },
  flip:     { cl: 0x5a3ab0, gd: [0x3a2a9a, 0x1a1250, 0x0c0830], items: ['cadeau'], sky: [0x0c082c, 0x1c0e58, 0x46188c, 0x1a0e50], fog: 0x3a1c7c, fn: 90, ff: 280, hemi: [0xc8c0ff, 0x4a2a9a, 0.86], sun: [0xffffff, 0.6], rim: [0xff5ad0, 0.5] },
  // volcan au crépuscule : ciel rouge-orangé, lave en bas
  volcan:   { cl: 0xffb0a0, gd: [0x4a8a3a, 0x5a3a3a, 0x3a2626], items: ['palmier', 'tonneau', 'palmier', 'arbre', 'palmier', 'tonneau'], sky: [0x3a0a3a, 0x9a2a4a, 0xff8a3c, 0x6a1a1a], fog: 0xa04a4a, fn: 60, ff: 210, hemi: [0xffd8c0, 0x6a2a2a, 0.8], sun: [0xffc890, 0.85], rim: [0xff5a1a, 0.45] },
  pirate:   { cl: 0xffd0b0, gd: [0xffd98a, 0xb0623a, 0x8a4a2e], items: ['palmier', 'tonneau', 'palmier', 'canon', 'palmier', 'tonneau'], sky: [0x3a1a6a, 0xd8507a, 0xffa860, 0xff7a5a], fog: 0xff9a7a, fn: 60, ff: 210, hemi: [0xffe0c0, 0x6a3a5a, 0.7], sun: [0xffc080, 0.95], rim: [0xff7ab0, 0.3] },
  jungle:   { cl: 0xe8ffe0, gd: [0x3fbf3a, 0x5a3a1a, 0x3a2410], items: ['arbre', 'palmier', 'arbre', 'champignon', 'arbre', 'palmier'], sky: [0x1f8f6a, 0x7fd8a0, 0xfff0b0, 0x4fb070], fog: 0xa8e098, fn: 45, ff: 175, hemi: [0xfff6d0, 0x2a6a2a, 0.7], sun: [0xffe6a0, 0.9], rim: [0xc8ff8a, 0.25] },
  couronne: { cl: 0xffffff, gd: [0xffe066, 0xe0a020, 0xb07a10], items: ['tour', 'cadeau', 'arbre', 'tour', 'cadeau', 'palmier'], sky: [0x1e9cff, 0x63cfff, 0xc8f2ff, 0xfff2c8], fog: 0xbfe8ff, fn: 70, ff: 230, hemi: [0xffffff, 0xffd23f, 0.66], sun: [0xfff0c0, 0.85], rim: [0xffd23f, 0.30] }
};
let UKEY = 'def';
function applyUniverse(k) {
  const u = UNIV[k] || UNIV.def; UKEY = UNIV[k] ? k : 'def';
  setSky(...u.sky); clouds.visible = u.cl != null; if (u.cl != null) cloudMat.color.set(u.cl).convertSRGBToLinear(); scene.fog.color.set(u.fog).convertSRGBToLinear(); scene.fog.near = u.fn; scene.fog.far = u.ff;
  setPano(UKEY); if (PANO_ON) { clouds.visible = false; scene.fog.color.set(PANOS[UKEY]).convertSRGBToLinear(); scene.fog.near = 120; scene.fog.far = 340; }
  hemi.color.set(u.hemi[0]); hemi.groundColor.set(u.hemi[1]); hemi.intensity = u.hemi[2];
  sun.color.set(u.sun[0]); sun.intensity = u.sun[1]; rim.color.set(u.rim[0]); rim.intensity = u.rim[1];
}
// couleurs chaudes et vives : on ravive les teintes pastel des maps (plus saturées, moins délavées, un peu plus chaudes)
function warmColor(col) {
  const h = {}; col.getHSL(h);
  if (h.s < 0.08 && h.l > 0.85) { col.setHSL(0.11, 0.9, 0.9); return col; } // blanc pur -> crème chaude
  let s = Math.min(1, h.s * 1.35 + 0.18), l = h.l;
  if (l > 0.62) l = 0.62 + (l - 0.62) * 0.45; // les pastels deviennent des vraies couleurs
  let hh = h.h; if (hh > 0.45 && hh < 0.7) hh -= 0.015; // bleus un peu moins froids
  col.setHSL(hh, s, l); return col;
}
const showScene = new T.Scene(), showCam = new T.PerspectiveCamera(30, 1, 0.1, 100);
showCam.position.set(0, 0, 10); showCam.lookAt(0, 0, 0);
showScene.add(new T.HemisphereLight(0xffffff, 0xb0a0ff, 0.85));
{ const d = new T.DirectionalLight(0xffffff, 0.75); d.position.set(3, 5, 8); showScene.add(d); const f = new T.DirectionalLight(0xffe6f5, 0.3); f.position.set(-4, 2, 5); showScene.add(f); }
function resize() { const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w > h ? 58 : 72; cam.updateProjectionMatrix(); showCam.aspect = w / h; showCam.updateProjectionMatrix(); if (typeof syncPartyHud === 'function') syncPartyHud(true); }
let lastW = 0, lastH = 0;
function checkSize() { const w = host.clientWidth, h = host.clientHeight; if (w && h && (w !== lastW || h !== lastH)) { lastW = w; lastH = h; resize(); } }
window.addEventListener('resize', checkSize); window.addEventListener('orientationchange', () => setTimeout(checkSize, 300));
if (window.visualViewport) window.visualViewport.addEventListener('resize', checkSize);
checkSize();
const matCache = {};
const LM = c => matCache[c] || (matCache[c] = new T.MeshLambertMaterial({ color: new T.Color(c).convertSRGBToLinear() }));
const pmCache = {};
const PM = (c, sh) => pmCache[c + '_' + (sh || 60)] || (pmCache[c + '_' + (sh || 60)] = new T.MeshPhongMaterial({ color: new T.Color(c).convertSRGBToLinear(), shininess: sh || 60, specular: 0x444444 }));
// boîte aux bords arrondis (look jouet)
function rbox(w, h, d, r, mat) {
  r = Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01);
  const s = new T.Shape(), x = -w / 2 + r, y = -h / 2 + r, W = w - 2 * r, H = h - 2 * r;
  s.moveTo(x, y); s.lineTo(x + W, y); s.lineTo(x + W, y + H); s.lineTo(x, y + H); s.lineTo(x, y);
  const geo = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3, curveSegments: 4 });
  geo.translate(0, 0, -(d - 2 * r) / 2);
  return new T.Mesh(geo, mat);
}
function starShape(ro, ri) { const st = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? ri : ro; i ? st.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr) : st.moveTo(Math.cos(a) * rr, -Math.sin(a) * rr); } return st; }
/* nuages : gros cumulus moelleux (fond plat, dessous ombré), teintés selon l'univers, absents dans l'espace */
const cloudMat = new T.MeshLambertMaterial({ color: 0xffffff, vertexColors: true, emissive: 0x404040 }), clouds = new T.Group(); scene.add(clouds);
function cloudGeo(seed) {
  const R = rng(seed), parts = [], n = 7 + Math.floor(R() * 4), len = 5 + R() * 4;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), x = (t - 0.5) * len * 2, mid = 1 - Math.abs(t - 0.5) * 2;
    const r = 1.4 + mid * 1.8 + R() * 0.8, g = new T.SphereGeometry(r, 18, 12);
    g.translate(x + (R() - 0.5), r * 0.35 + mid * 0.9 + R() * 0.4, (R() - 0.5) * 2); parts.push(g);
  }
  for (let i = 0; i < 3; i++) { const r = 1.6 + R() * 1.2, g = new T.SphereGeometry(r, 18, 12); g.translate((R() - 0.5) * len, 2.4 + R() * 1.2, (R() - 0.5) * 1.5); parts.push(g); }
  let geo = T.BufferGeometryUtils ? T.BufferGeometryUtils.mergeBufferGeometries(parts.map(p => p.toNonIndexed()), false) : parts[0];
  const pa = geo.attributes.position, na = geo.attributes.normal, cols = new Float32Array(pa.count * 3), lo = new T.Color(0xc9cfee).convertSRGBToLinear(), hi = new T.Color(0xffffff), c = new T.Color();
  for (let i = 0; i < pa.count; i++) {
    let y = pa.getY(i); if (y < 0.2) { y = 0.2; pa.setY(i, y); na.setXYZ(i, na.getX(i) * 0.3, -1, na.getZ(i) * 0.3); }
    c.copy(lo).lerp(hi, Math.min(1, Math.max(0, (y - 0.2) / 2.6))); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new T.BufferAttribute(cols, 3));
  return geo;
}
{
  const geos = [1, 2, 3, 4, 5].map(cloudGeo), R = rng(77);
  for (let i = 0; i < 40; i++) {
    const side = R() < 0.5 ? -1 : 1, m = new T.Mesh(geos[i % 5], cloudMat);
    m.position.set(side * (20 + R() * 50), -18 + R() * 26, -40 + R() * 280); m.rotation.y = R() * 6.28; m.scale.setScalar(0.9 + R() * 1.1);
    clouds.add(m);
  }
}
applyUniverse('def');

/* ---------- Persos 3D ---------- */
const loader = T.GLTFLoader ? new T.GLTFLoader() : null;
const looks = {}, loading = {};
function bean(c) {
  const g = new T.Group();
  const b = new T.Mesh(new T.SphereGeometry(0.5, 20, 16), LM(c)); b.scale.set(1, 1.35, 1); b.position.y = 0.68; g.add(b);
  const v = new T.Mesh(new T.SphereGeometry(0.3, 16, 12), LM(0x1b1b2f)); v.scale.set(1.15, 0.62, 0.6); v.position.set(0, 0.95, 0.33); g.add(v);
  [-0.11, 0.11].forEach(x => {
    const e = new T.Mesh(new T.SphereGeometry(0.06, 8, 8), new T.MeshBasicMaterial({ color: 0xffffff })); e.position.set(x, 0.98, 0.51); g.add(e);
    const f = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), LM(0x1b1b2f)); f.position.set(x * 2, 0.1, 0); g.add(f);
  });
  g.userData.bones = null; g.userData.isBean = true; return g;
}
const qTmp = new T.Quaternion(), axX = new T.Vector3(1, 0, 0);
const H_FIX = { toupie: 1.2 / 1.2, maestro: 1.42 / 1.2, savon: 1.36 / 1.2, coincoin: 1.26 / 1.2, dormidou: 1.36 / 1.2, reveil: 1.24 / 1.2, gribouille: 1.3 / 1.2, tiltador: 1.26 / 1.2, cyberninja: 1.19 / 1.2, alien: 1.32 / 1.2, jardinier: 1.1 / 1.2, fromage: 1.1 / 1.2, poussin: 1.09 / 1.2, cookie: 1.06 / 1.2, diablotin: 1.16 / 1.2, donut: 1.07 / 1.2, citrouille: 1.28 / 1.2, fraise: 1.18 / 1.2, avocat: 1.043 / 1.2, croissant: 0.906 / 1.2, popcorn: 1.091 / 1.2, ananas: 1.202 / 1.2, burger: 1.013 / 1.2, brocoli: 1.086 / 1.2, cupcake: 1.255 / 1.2, cactus: 1.166 / 1.2, slime: 0.960 / 1.2, fantome: 1.064 / 1.2, champi: 1.190 / 1.2, bonbon: 1.041 / 1.2, pingouin: 1.049 / 1.2, meduse: 1.043 / 1.2, fugu: 1.076 / 1.2, cadeau: 1.161 / 1.2, soleil: 1.256 / 1.2, etoilemer: 1.136 / 1.2, gateau: 1.130 / 1.2, cyclope: 1.236 / 1.2, hotdog: 1.105 / 1.2, sushi: 0.954 / 1.2, taco: 0.967 / 1.2, frites: 1.159 / 1.2, pieuvre: 1.228 / 1.2, crabe: 1.103 / 1.2, baleine: 1.182 / 1.2, tortue: 1.105 / 1.2, poulpe: 1.084 / 1.2, sapin: 1.217 / 1.2, tournesol: 1.299 / 1.2, ballon: 1.217 / 1.2, etoile: 1.187 / 1.2, saturne: 1.043 / 1.2, ovni: 1.136 / 1.2, troisyeux: 1.070 / 1.2, yeti: 1.097 / 1.2, hibou: 1.090 / 1.2, lapin: 1.300 / 1.2, herisson: 1.188 / 1.2, dauphin: 1.125 / 1.2, painepice: 1.043 / 1.2, hippocampe: 1.176 / 1.2, fleur: 1.248 / 1.2, flocon: 1.075 / 1.2, lunaire: 1.054 / 1.2, comete: 1.168 / 1.2, meteore: 1.034 / 1.2, momie: 1.043 / 1.2, golem: 1.154 / 1.2, sucreorge: 1.207 / 1.2, arcenciel: 1.076 / 1.2, orage: 1.125 / 1.2, disco: 1.146 / 1.2, koala: 1.074 / 1.2, lion: 1.207 / 1.2, renard: 1.172 / 1.2, tigre: 1.095 / 1.2, raton: 1.112 / 1.2, elephant: 1.033 / 1.2, flamant: 1.105 / 1.2, croco: 1.033 / 1.2, loup: 1.152 / 1.2, marais: 1.212 / 1.2, ombre: 1.200 / 1.2, lave: 1.134 / 1.2, oeuf: 1.054 / 1.2, bouleneige: 1.084 / 1.2, automne: 1.125 / 1.2, paresseux: 1.033 / 1.2, requin: 1.196 / 1.2, licorne: 1.344 / 1.2, grenouille: 1.171 / 1.2, squelette: 1.166 / 1.2, loupgarou: 1.251 / 1.2, sorciere: 1.456 / 1.2, gargouille: 1.196 / 1.2, fee: 1.156 / 1.2, genie: 1.438 / 1.2, sirene: 1.168 / 1.2, sorcier: 1.255 / 1.2, roidore: 1.331 / 1.2, griffon: 1.252 / 1.2, troll: 1.136 / 1.2, ange: 1.367 / 1.2, druide: 1.035 / 1.2, galaxie: 1.136 / 1.2, poisson: 1.287 / 1.2, corail: 1.358 / 1.2, fusee: 1.466 / 1.2, samourai: 1.359 / 1.2, chef: 1.476 / 1.2, chevalier: 1.163 / 1.2, mage: 1.575 / 1.2, robodj: 1.215 / 1.2, corsaire: 1.268 / 1.2, super: 1.136 / 1.2, pompier: 1.279 / 1.2, docteur: 1.136 / 1.2, agent: 1.175 / 1.2, chantier: 1.270 / 1.2, fermier: 1.184 / 1.2, peintre: 1.169 / 1.2, mecano: 1.245 / 1.2, savant: 1.136 / 1.2, facteur: 1.175 / 1.2, sauveteur: 1.136 / 1.2, pilote: 1.175 / 1.2, cowboy: 1.183 / 1.2, rockeur: 1.335 / 1.2, dj: 1.223 / 1.2, boulanger: 1.516 / 1.2, elfe: 1.337 / 1.2, nain: 1.358 / 1.2, princesse: 1.251 / 1.2, paladin: 1.136 / 1.2, basket: 1.136 / 1.2, tennis: 1.337 / 1.2, boxeur: 1.136 / 1.2, skateur: 1.365 / 1.2, surfeur: 1.240 / 1.2, skieur: 1.185 / 1.2, karate: 1.136 / 1.2, nageur: 1.136 / 1.2, cycliste: 1.246 / 1.2, baseball: 1.186 / 1.2, golfeur: 1.257 / 1.2, sumo: 1.214 / 1.2, pompom: 1.266 / 1.2, hockey: 1.269 / 1.2, pilotef: 1.136 / 1.2, grimpeur: 1.236 / 1.2, cosmo: 1.136 / 1.2, cyborg: 1.234 / 1.2, pirateespace: 1.268 / 1.2, laser: 1.136 / 1.2, mecha: 1.136 / 1.2, androide: 1.136 / 1.2, chatcosmique: 1.202 / 1.2, scaphandre: 1.206 / 1.2, marin: 1.176 / 1.2, capitaine: 1.195 / 1.2, amiral: 1.175 / 1.2, bouee: 1.176 / 1.2, spationaute: 1.136 / 1.2, cornet: 1.321 / 1.2, pandaroux: 1.136 / 1.2, poire: 1.279 / 1.2, braise: 1.322 / 1.2, jardin: 1.164 / 1.2, pasteque: 1.149 / 1.2, pomme: 1.189 / 1.2, orange: 1.229 / 1.2, citron: 1.269 / 1.2, peche: 1.229 / 1.2, kiwi: 1.076 / 1.2, cerise: 1.367 / 1.2 }; // skins Blender : même taille que les autres (le corps de base mesure 1.2 avec ses mèches)
function prepModel(root, key) {
  root.updateMatrixWorld(true);
  let sk = null; const sks = [];
  root.traverse(o => {
    if (o.isSkinnedMesh) { if (!sk) sk = o; sks.push(o); }
    if (o.isMesh) {
      o.frustumCulled = false;
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      ms.forEach(m => { if (!m) return; if ('metalness' in m) m.metalness = Math.min(m.metalness, 0.05); if ('roughness' in m) m.roughness = Math.max(m.roughness, 0.6); });
    }
  });
  root.updateMatrixWorld(true);
  const box = new T.Box3(), v = new T.Vector3();
  if (sk && sk.boneTransform) {
    // toutes les parties du perso comptent (un skin multi-matériaux est découpé en plusieurs morceaux)
    sks.forEach(m => { const pos = m.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 500));
      for (let i = 0; i < pos.count; i += step) { m.boneTransform(i, v); v.applyMatrix4(m.matrixWorld); box.expandByPoint(v); } });
  } else box.setFromObject(root);
  const size = new T.Vector3(); box.getSize(size);
  if (!(size.y > 0) || !isFinite(size.y)) throw new Error('taille');
  const s = 1.35 / size.y * (H_FIX[key] || 1);
  const inner = new T.Group(); inner.add(root);
  inner.scale.setScalar(s);
  inner.position.set(-(box.min.x + box.max.x) / 2 * s, -box.min.y * s, -(box.min.z + box.max.z) / 2 * s);
  const holder = new T.Group(); holder.add(inner);
  const bones = {};
  ['LeftUpLeg', 'RightUpLeg', 'LeftArm', 'RightArm', 'Spine01'].forEach(n => { const o = root.getObjectByName(n); if (o) bones[n] = { o, q: o.quaternion.clone() }; });
  holder.userData.bones = Object.keys(bones).length ? bones : null;
  holder.userData.h = 1.35; // hauteur réelle (pieds à 0) : Box3 se trompe sur les modèles animés
  holder.userData.isRealSkin = true;
  return holder;
}
function isRealLook(l) { return !!(l && l.userData && l.userData.isRealSkin); }
function cloneSkin(holder) {
  if (!isRealLook(holder)) return null;
  const origNodes = [], cloneNodes = [];
  holder.traverse(o => origNodes.push(o));
  const copy = holder.clone(true);
  copy.traverse(o => cloneNodes.push(o));
  const map = new Map();
  for (let i = 0; i < origNodes.length; i++) map.set(origNodes[i], cloneNodes[i]);
  for (let i = 0; i < origNodes.length; i++) {
    const o = origNodes[i], c = cloneNodes[i];
    if (o.isSkinnedMesh && o.skeleton) {
      const bones = o.skeleton.bones.map(b => map.get(b) || b);
      c.bind(new T.Skeleton(bones, o.skeleton.boneInverses.map(m => m.clone())), c.bindMatrix);
    }
  }
  const bones = {};
  if (holder.userData.bones) {
    for (const k in holder.userData.bones) {
      const e = holder.userData.bones[k], co = map.get(e.o);
      if (co) bones[k] = { o: co, q: e.q.clone() };
    }
  }
  copy.userData.bones = Object.keys(bones).length ? bones : null;
  copy.userData.h = holder.userData.h || 1.35;
  copy.userData.isRealSkin = true;
  copy.userData.isClone = true;
  return copy;
}
function animLook(h, ph, amt) {
  const b = h.userData.bones; if (!b) return;
  const sw = Math.sin(ph) * amt;
  const set = (n, a) => { const e = b[n]; if (!e) return; qTmp.setFromAxisAngle(axX, a); e.o.quaternion.copy(e.q).multiply(qTmp); };
  set('LeftUpLeg', sw * 0.7); set('RightUpLeg', -sw * 0.7); set('LeftArm', -sw * 0.35); set('RightArm', sw * 0.35);
}
// raretés (du plus commun au plus rare)
const RAR6 = { O: ['Ordinaire', 0, '#b9c2d0'], U: ['Inhabituel', 100, '#5fd86b'], R: ['Rare', 200, '#4fa3ff'], E: ['Épique', 400, '#b26cff'], L: ['Légendaire', 700, '#ffb020'], M: ['Mythique', 1200, '#ff3fa0'] };
const SKINS2D = []; // skins en image (verrouillés), modélisés en 3D au fur et à mesure
let skPick = -1;
const CHAR_RAR = { 'Commun': 'O', 'Inhabituel': 'U', 'Noël': 'U', 'Rare': 'R', 'Épique': 'E', 'Légendaire': 'L', 'Premium': 'M' };
function loadChar(i) {
  if (looks[i]) return Promise.resolve(looks[i]);
  if (loading[i]) return loading[i];
  loading[i] = new Promise(res => {
    const fallback = () => { looks[i] = bean(CHARS[i][2]); res(looks[i]); };
    if (!loader) return fallback();
    const timer = setTimeout(fallback, 25000);
    try {
      loader.load('models/' + CHARS[i][1] + '.glb', g => {
        clearTimeout(timer); if (looks[i]) return;
        try { looks[i] = prepModel(g.scene, CHARS[i][1]); } catch (e) { looks[i] = bean(CHARS[i][2]); }
        res(looks[i]);
      }, undefined, () => { clearTimeout(timer); if (!looks[i]) fallback(); });
    } catch (e) { clearTimeout(timer); fallback(); }
  });
  return loading[i];
}

/* ---------- Monde (maps) ---------- */
let meteorT = 0;
let blinks = [], BKEY = '';
let world = null, plats = [], sweepers = [], blocks = [], movers = [], spawners = [], balls = [], cps = [], finishZ = null, crown = null, hexes = [];
// la couronne se pose sur la tête du gagnant (et le suit jusqu'au podium)
function crownOnHead(r) { // la couronne s'envole et vient se poser sur la tête du gagnant
  if (!crown || crown.head || crown.fly) return;
  const tgt = r.look || r.inner, ht = headTop(tgt);
  crown.fly = { r, t: 0, from: crown.g.getWorldPosition(new T.Vector3()), s0: crown.g.getWorldScale(new T.Vector3()).y || 1, headY: tgt.localToWorld(new T.Vector3(0, ht, 0)).y - r.pos.y };
  if (crown.g.parent !== world) { world.attach(crown.g); }
  burst(r.pos.x, r.pos.y + 2, r.pos.z, 20); if (r === me) sfx('win');
}
function crownFly(dt) {
  const F = crown.fly, r = F.r; F.t = Math.min(1, F.t + dt / (window.__crownDur || 1.1));
  const t = F.t, e = 1 - Math.pow(1 - t, 3), s = F.s0 + (0.3 - F.s0) * e;
  const hx = r.pos.x, hz = r.pos.z, hy = r.pos.y + F.headY - 0.12 + 0.9 * s;
  const up = Math.max(F.from.y, hy) + 2.2;
  // monte au-dessus de sa tête, tourne, puis descend doucement et se pose
  const k = Math.min(1, t / 0.55), y = t < 0.55 ? F.from.y + (up - F.from.y) * Math.sin(k * Math.PI / 2) : up + (hy - up) * (1 - Math.cos((t - 0.55) / 0.45 * Math.PI / 2));
  crown.g.position.set(F.from.x + (hx - F.from.x) * Math.min(1, t / 0.55), y, F.from.z + (hz - F.from.z) * Math.min(1, t / 0.55));
  crown.g.scale.setScalar(s); crown.g.rotation.set(0, (1 - e) * 9, 0);
  if (t >= 1) { crown.fly = null; crownAttach(r); r.squashT = 0.3; }
}
// haut de la tête, dans le repère du perso (modèles animés : hauteur connue ; sinon boîte englobante)
function headTop(tgt) {
  tgt.updateMatrixWorld(true);
  if (tgt.userData && tgt.userData.h) return tgt.userData.h;
  const bb = new T.Box3().setFromObject(tgt), c = bb.getCenter(new T.Vector3());
  return tgt.worldToLocal(new T.Vector3(c.x, bb.max.y, c.z)).y;
}
function crownAttach(r) {
  if (!crown || crown.head) return;
  const tgt = r.look || r.inner, ty = headTop(tgt), ws = tgt.getWorldScale(new T.Vector3()).y || 1, k = 0.3 / ws;
  if (crown.g.parent) crown.g.parent.remove(crown.g);
  crown.g.position.set(0, ty - 0.12 / ws + 0.9 * k, 0); crown.g.rotation.set(0, 0, 0); crown.g.scale.setScalar(k);
  tgt.add(crown.g); crown.head = true; burst(r.pos.x, r.pos.y + 2.2, r.pos.z, 30);
}
function clearWorld() {
  if (EL) { EL = null; show('elimTag', false); }
  if (crown && crown.head && crown.g.parent) crown.g.parent.remove(crown.g);
  if (world) scene.remove(world);
  world = new T.Group(); scene.add(world);
  plats = []; sweepers = []; blocks = []; movers = []; spawners = []; balls = []; cps = []; finishZ = null; crown = null; hexes = []; blinks = [];
  floaters = []; crowd = []; cannons = []; parts = []; doneSeen = 0; meteorT = 0; trailPool.length = 0; peels = [];
}
function box(w, h, d, c, x, y, z) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), LM(c)); m.position.set(x, y, z); world.add(m); return m; }
function plat(x0, x1, z0, z1, top, c, o) {
  o = o || {};
  const m = box(x1 - x0, 1, z1 - z0, c, (x0 + x1) / 2, top - 0.5, (z0 + z1) / 2); m.visible = VIS;
  const p = { x0, x1, z0, z1, top, kind: o.kind || '', rail: !!o.rail, mesh: m, alive: true };
  plats.push(p);
  if (o.rail && VIS) [x0, x1].forEach(x => box(0.3, 0.35, z1 - z0, 0xffffff, x, top + 0.12, (z0 + z1) / 2));
  if (o.kind === 'pad') { // trampoline : cadre violet, toile élastique, ressorts — s'écrase quand on rebondit
    const w = x1 - x0, d = z1 - z0, g = new T.Group(); g.position.set((x0 + x1) / 2, top - 0.42, (z0 + z1) / 2); world.add(g);
    const fr = rbox(w, 0.3, d, 0.12, PM(0x8a4dff)); fr.position.y = 0.15; g.add(fr);
    const tr = new T.Group(); tr.position.y = 0.3; g.add(tr);
    const mem = rbox(w - 0.3, 0.14, d - 0.3, 0.06, PM(c, 90)); mem.position.y = 0.1; tr.add(mem);
    const ring = new T.Mesh(new T.TorusGeometry(Math.min(w, d) * 0.28, 0.06, 6, 24), PM(0xffffff)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.19; tr.add(ring);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { for (let k = 0; k < 3; k++) { const s = new T.Mesh(new T.TorusGeometry(0.11, 0.035, 5, 10), PM(0xffd23f)); s.rotation.x = Math.PI / 2; s.position.set(sx * (w / 2 - 0.3), 0.05 - k * 0.1, sz * (d / 2 - 0.3)); g.add(s); } });
    p.tramp = tr;
  }
  return p;
}
let VIS = true;
function discPlat(x, z, r, top, c) {
  const m = new T.Mesh(new T.CylinderGeometry(r, r, 0.9, 32), LM(c)); m.position.set(x, top - 0.45, z); m.visible = VIS; world.add(m);
  const p = { hex: true, cx: x, cz: z, rad: r, top, mesh: m, alive: true, t: -1, c, disc: true }; plats.push(p); return p;
}
const neonMats = {};
function hexTile(x, z, top, c, neon) {
  if (neon) { // espace : dalle de métal sombre, dessus lumineux néon
    const body = 0x2e2560, m = new T.Mesh(new T.CylinderGeometry(1.36, 1.2, 0.6, 6), PM(body, 90)); m.position.set(x, top - 0.3, z); world.add(m);
    const nm = neonMats[c] || (neonMats[c] = new T.MeshPhongMaterial({ color: new T.Color(c).convertSRGBToLinear(), emissive: new T.Color(c).convertSRGBToLinear().multiplyScalar(0.45), shininess: 100, specular: 0xffffff }));
    const capm = new T.Mesh(new T.CylinderGeometry(1.1, 1.24, 0.08, 6), nm); capm.position.y = 0.32; m.add(capm);
    const inner = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 0.02, 6), PM(body, 90)); inner.position.y = 0.37; m.add(inner);
    const p = { hex: true, cx: x, cz: z, rad: 1.45, top, mesh: m, alive: true, t: -1, c: body, vy: 0 };
    plats.push(p); hexes.push(p); return p;
  }
  const m = new T.Mesh(new T.CylinderGeometry(1.36, 1.2, 0.6, 6), PM(c, 50)); m.position.set(x, top - 0.3, z); world.add(m);
  const tc = new T.Color(c); tc.lerp(new T.Color(0xffffff), 0.35);
  const capm = new T.Mesh(new T.CylinderGeometry(1.16, 1.3, 0.08, 6), PM(tc.getHex(), 80)); capm.position.y = 0.32; m.add(capm);
  const p = { hex: true, cx: x, cz: z, rad: 1.45, top, mesh: m, alive: true, t: -1, c, vy: 0 };
  plats.push(p); hexes.push(p); return p;
}
function mover(x, w, z0, z1, top, amp, spd, ph, c) {
  const p = plat(x - w / 2, x + w / 2, z0, z1, top, c);
  if (p.mesh) {
    p.mesh.visible = true; p.mesh.material = PM(c || 0xffc21a, 50);
    const d = z1 - z0, tp = rbox(w - 0.35, 0.16, d - 0.35, 0.07, PM(0xffe58a, 70)); tp.position.y = 0.55; p.mesh.add(tp);
    for (let i = 0; i < 6; i++) { const hx = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.05, 6), PM(0xffd23f, 70)); hx.position.set(-w / 2 + 0.7 + (i % 3) * (w - 1.4) / 2, 0.66, (i < 3 ? -1 : 1) * d * 0.22); p.mesh.add(hx); }
    [-1, 1].forEach(sd => { const ar = new T.Mesh(new T.ConeGeometry(0.32, 0.6, 3), PM(0xffffff)); ar.rotation.z = sd * -Math.PI / 2; ar.rotation.y = Math.PI / 2; ar.position.set(sd * (w / 2 - 0.45), 0.7, 0); ar.scale.z = 0.3; p.mesh.add(ar); });
  }
  Object.assign(p, { mov: true, bx: x, hw: w / 2, amp, spd, ph, vx: 0, cx: x }); movers.push(p); return p;
}
function sweeper(z, w, y, L, cx) {
  y = y || 0; L = L || 5.8; cx = cx || 0;
  const g = new T.Group(); g.position.set(cx, y, z); world.add(g);
  const base = new T.Mesh(new T.CylinderGeometry(1.15, 1.25, 0.18, 28), PM(0x8a4dff)); base.position.y = 0.09; g.add(base);
  const rim = new T.Mesh(new T.TorusGeometry(1.2, 0.08, 8, 32), PM(0xffd23f)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.18; g.add(rim);
  const piv = new T.Group(); g.add(piv);
  for (let k = 0; k < 4; k++) { const s = new T.Mesh(new T.CylinderGeometry(0.58, 0.62, 0.34, 20), PM(k % 2 ? 0xffffff : 0xff4fa6)); s.position.y = 0.35 + k * 0.34; piv.add(s); }
  const cap = new T.Mesh(new T.SphereGeometry(0.62, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), PM(0xffd23f, 90)); cap.position.y = 1.7; piv.add(cap);
  const st = new T.Mesh(new T.ExtrudeGeometry(starShape(0.42, 0.18), { depth: 0.12, bevelEnabled: false }), PM(0xff4fa6)); st.rotation.x = -Math.PI / 2; st.position.y = 2.25; piv.add(st);
  for (let k = 0; k < 10; k++) { const seg = new T.Mesh(new T.CylinderGeometry(k % 2 ? 0.36 : 0.41, k % 2 ? 0.36 : 0.41, L * 2 / 10 - 0.02, 16), PM(k % 2 ? 0xffffff : 0xff6fbf)); seg.rotation.z = Math.PI / 2; seg.position.set(-L + L * 2 / 10 * (k + 0.5), 0.9, 0); piv.add(seg); }
  [-L, L].forEach(x => { const c = new T.Mesh(new T.SphereGeometry(0.56, 16, 12), PM(0xff3d9a, 90)); c.position.set(x, 0.9, 0); piv.add(c); const b = new T.Mesh(new T.TorusGeometry(0.5, 0.09, 8, 20), PM(0xffd23f)); b.position.set(x, 0.9, 0); b.rotation.y = Math.PI / 2; piv.add(b); });
  sweepers.push({ z, w, y, L, cx, a0: z * 0.37, a: z * 0.37, piv });
}
function block(z, bx, amp, spd, ph, o) {
  o = o || {};
  const y = o.y || 0, hammer = !!o.hammer, hw = hammer ? 0.75 : 1.5, hd = hammer ? 0.75 : 0.8, h = 1.6;
  let m;
  if (o.mk && !hammer) { m = new T.Group(); m.position.set(bx, 0, z); world.add(m); } // habillage fourni par la map
  else if (hammer) {
    // pendule : boule rose à étoile sous un portique violet/jaune
    m = new T.Group(); world.add(m);
    // marteau géant : tête rayée rose/blanc, bouts jaunes à étoile, manche violet (comme l'illustration)
    const head = new T.Group(); head.position.y = -6.3; m.add(head);
    for (let k = 0; k < 5; k++) { const s = new T.Mesh(new T.CylinderGeometry(0.85, 0.85, 0.46, 20), PM(k % 2 ? 0xffffff : 0xff4fa6, 80)); s.rotation.x = Math.PI / 2; s.position.z = -0.92 + k * 0.46; head.add(s); }
    [-1, 1].forEach(sd => {
      const cap = new T.Mesh(new T.CylinderGeometry(0.95, 0.95, 0.2, 24), PM(0xffd23f, 90)); cap.rotation.x = Math.PI / 2; cap.position.z = sd * 1.25; head.add(cap);
      const disc = new T.Mesh(new T.CircleGeometry(0.62, 24), LM(0x8a4dff)); disc.position.z = sd * 1.36; disc.rotation.y = sd > 0 ? 0 : Math.PI; head.add(disc);
      const st = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? 0.2 : 0.48; i ? st.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr) : st.moveTo(Math.cos(a) * rr, -Math.sin(a) * rr); }
      const star = new T.Mesh(new T.ShapeGeometry(st), LM(0xffd23f)); star.position.z = sd * 1.37; star.rotation.y = sd > 0 ? 0 : Math.PI; head.add(star);
    });
    const pole = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 5.6, 10), LM(0x8a4dff)); pole.position.y = -3.0; m.add(pole);
    [-1.2, -4.6].forEach(py => { const r2 = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.3, 12), LM(0xffd23f)); r2.position.y = py; m.add(r2); });
    m.position.set(bx, y + 7.6, z);
    const sp = o.span || 7;
    const beam = new T.Mesh(new T.CylinderGeometry(0.32, 0.32, sp, 12), LM(0xffd23f)); beam.rotation.z = Math.PI / 2; beam.position.set(0, y + 7.6, z); world.add(beam);
    [-sp / 2, sp / 2].forEach(px => { const p = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 7.8, 12), LM(0x8a4dff)); p.position.set(px, y + 3.9, z); world.add(p); });
  } else {
    m = new T.Group(); m.position.set(bx, 0, z); world.add(m);
    if (o.c) { // guimauve moelleuse
      const b = rbox(3, h, 1.6, 0.45, PM(o.c, 20)); b.position.y = y + h / 2; m.add(b);
      const sw = new T.Mesh(new T.TorusGeometry(0.55, 0.09, 8, 24), PM(0xff9ed2)); sw.position.set(0, y + h / 2, -0.82); m.add(sw);
    } else { // double gant de boxe sur un cadre jaune
      const fr = rbox(3, 0.5, 1.2, 0.2, PM(0xffd23f)); fr.position.y = y + 0.25; m.add(fr);
      [-0.75, 0.75].forEach(gx => {
        const gl = new T.Mesh(new T.SphereGeometry(0.72, 20, 14), PM(0xe8213b, 80)); gl.scale.set(1, 0.95, 1.15); gl.position.set(gx, y + 1.05, -0.15); m.add(gl);
        const th = new T.Mesh(new T.SphereGeometry(0.28, 12, 10), PM(0xe8213b, 80)); th.position.set(gx + (gx > 0 ? -0.55 : 0.55), y + 0.95, -0.35); m.add(th);
        const cuff = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.45, 16), PM(0xffffff)); cuff.rotation.x = Math.PI / 2; cuff.position.set(gx, y + 1.05, 0.62); m.add(cuff);
        const ln = new T.Mesh(new T.BoxGeometry(0.5, 0.06, 0.05), PM(0xffffff)); ln.position.set(gx, y + 1.35, -0.92); m.add(ln);
      });
    }
    // vrais objets 3D Higgsfield : guimauve en colère / gants de boxe
    const wm = world, mm = m, keep = o.c ? 0 : 1;
    loadProp(o.c ? 'guimauve' : 'gant').then(p => {
      if (!p || world !== wm) return;
      while (mm.children.length > keep) mm.remove(mm.children[mm.children.length - 1]);
      if (o.c) [-0.78, 0.78].forEach((gx, i) => { const c = p.clone(); c.scale.setScalar(1.62); c.rotation.y = Math.PI + (i ? -0.12 : 0.12); c.position.set(gx, y, 0); mm.add(c); });
      else [-1, 1].forEach(sd => { const c = p.clone(); c.scale.setScalar(1.5); c.rotation.z = -sd * Math.PI / 2; c.position.set(sd * 0.05, y + 1.05, 0); mm.add(c); });
    });
  }
  blocks.push({ z, bx, amp, spd, ph, x: bx, y, hw, hd, h, hammer, m, vx: 0, mk: !!o.mk });
}
function ballZone(zs, ze, x0, x1, every, top) { spawners.push({ zs, ze, x0, x1, every, top: top || 0, t: 1 }); }
/* objets roulants Higgsfield : ballon de plage, donut, tonneau, pièce d'or, météorite (selon MAP.roll) */
const ROLL = {
  ballonplage: { s: 2.1 },
  donut: { s: 2.35, ry: -Math.PI / 2 + 0.6 },
  piece: { s: 2.35, ry: Math.PI / 2 - 0.6 },
  tonneau: { s: 2.25, rz: Math.PI / 2 },
  cadeau: { s: 2.0 }
};
const rollTpl = {};
function rollPrep(kind) {
  if (!kind || rollTpl[kind] || kind === 'meteorite' || kind === 'lune') return;
  const d = ROLL[kind]; if (!d) return;
  loadProp(kind).then(p => {
    if (!p) return;
    const o = new T.Group(), c = p.clone(); c.position.y = -0.5; o.add(c);
    if (d.ry) o.rotation.y = d.ry; if (d.rz) o.rotation.z = d.rz;
    o.scale.setScalar(d.s); rollTpl[kind] = o;
  });
}
let meteorMat = null;
function meteorMesh() {
  if (!meteorMat) {
    let map = null;
    try {
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const x = cv.getContext && cv.getContext('2d');
      if (x && x.fillRect) {
        x.fillStyle = '#6a3fa0'; x.fillRect(0, 0, 256, 128);
        x.strokeStyle = '#ff7a1a'; x.lineWidth = 5; const R = rng(5);
        for (let i = 0; i < 26; i++) { x.beginPath(); let px = R() * 256, py = R() * 128; x.moveTo(px, py); for (let k = 0; k < 3; k++) { px += (R() - 0.5) * 60; py += (R() - 0.5) * 40; x.lineTo(px, py); } x.stroke(); }
        x.fillStyle = '#4a2a7a'; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(R() * 256, R() * 128, 6 + R() * 10, 0, 6.3); x.fill(); }
        map = new T.CanvasTexture(cv); map.encoding = T.sRGBEncoding;
      }
    } catch (e) { map = null; }
    meteorMat = new T.MeshPhongMaterial({ color: map ? 0xffffff : 0x7a4ab0, map, emissive: 0xff5a00, emissiveIntensity: 0.25, emissiveMap: map, shininess: 20, flatShading: true });
  }
  const m = new T.Mesh(new T.IcosahedronGeometry(1.1, 1), meteorMat);
  const fire = new T.Mesh(new T.ConeGeometry(0.9, 3.2, 12, 1, true), new T.MeshBasicMaterial({ color: 0xffa020, transparent: true, opacity: 0.55, depthWrite: false }));
  fire.position.y = 2.0; m.add(fire);
  return m;
}
function meteorTick(dt) {
  meteorT -= dt; if (meteorT > 0) return;
  meteorT = 3.6 + Math.random() * 1.8;
  if (MAP.time - clock < 14) return;
  const live = field ? field.filter(r => !r.out) : []; if (!live.length) return;
  const r = live[(Math.random() * live.length) | 0];
  const cand = hexes.filter(p => p.alive && p.t < 0 && Math.abs(p.top - r.pos.y) < 3 && Math.hypot(p.cx - r.pos.x, p.cz - r.pos.z) < 6);
  if (!cand.length) return;
  const p = cand[(Math.random() * cand.length) | 0], b = rollMesh();
  b.m.position.set(p.cx, p.top + 30, p.cz); b.hex = p; balls.push(b);
}
let moonMat = null;
function moonRock() { // boule de lune lumineuse qui roule (map de nuit)
  if (!moonMat) {
    let map = null;
    try {
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const x = cv.getContext && cv.getContext('2d');
      if (x && x.fillRect) { x.fillStyle = '#dfe8ff'; x.fillRect(0, 0, 256, 128); const R = rng(12); for (let i = 0; i < 22; i++) { const cx = R() * 256, cy = R() * 128, r = 5 + R() * 14; x.fillStyle = '#aeb8e8'; x.beginPath(); x.arc(cx, cy, r, 0, 6.3); x.fill(); x.fillStyle = '#c8d2f6'; x.beginPath(); x.arc(cx - r * 0.2, cy - r * 0.2, r * 0.7, 0, 6.3); x.fill(); } map = new T.CanvasTexture(cv); map.encoding = T.sRGBEncoding; }
    } catch (e) { map = null; }
    moonMat = new T.MeshPhongMaterial({ color: map ? 0xffffff : 0xdfe8ff, map, emissive: 0x8fa8ff, emissiveIntensity: 0.55, emissiveMap: map, shininess: 30 });
  }
  const m = new T.Mesh(new T.SphereGeometry(1.05, 24, 16), moonMat);
  const halo = new T.Mesh(new T.SphereGeometry(1.35, 16, 12), new T.MeshBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: 0.18, depthWrite: false })); m.add(halo);
  return m;
}
function rollMesh() {
  const kind = MAP && MAP.roll, g = new T.Group();
  let spin;
  if (kind === 'meteorite' || kind === 'lave') { spin = meteorMesh(); }
  else if (kind === 'lune') { spin = moonRock(); }
  else if (MAP_ROLL[kind]) { spin = new T.Group(); spin.add(MAP_ROLL[kind].clone()); }
  else if (rollTpl[kind]) { spin = new T.Group(); spin.add(rollTpl[kind].clone()); }
  else spin = new T.Mesh(ballGeo, ballMats[(Math.random() * 4) | 0]);
  g.add(spin); world.add(g);
  return { m: g, spin };
}
const ballGeo = new T.SphereGeometry(1, 24, 16), ballCols = [0xff4fa6, 0x3fb4ff, 0xffd23f, 0x8a4dff];
const ballMats = ballCols.map(c => {
  let map = null;
  try {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const x = cv.getContext && cv.getContext('2d');
    if (x && x.fillRect) {
      x.fillStyle = '#' + c.toString(16).padStart(6, '0'); x.fillRect(0, 0, 256, 128);
      x.fillStyle = '#ffffff'; x.fillRect(0, 54, 256, 20);
      x.fillStyle = c === 0xffd23f ? '#ff4fa6' : '#ffd23f';
      for (let i = 0; i < 4; i++) { const cx = 32 + i * 64, cy = i % 2 ? 26 : 102; x.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, rr = k % 2 ? 7 : 16; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); }
      map = new T.CanvasTexture(cv); map.encoding = T.sRGBEncoding;
    }
  } catch (e) { map = null; }
  return new T.MeshPhongMaterial({ color: map ? 0xffffff : new T.Color(c).convertSRGBToLinear(), map, shininess: 90, specular: 0x555555 });
});
function finishLine(z, top) {
  top = top || 0; finishZ = z;
  if (!VIS) return;
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) box(1, 0.06, 1, (i + k) % 2 ? 0x1b1b2f : 0xffffff, -5.5 + i, top + 0.03, z + 0.5 + k);
  box(0.9, 6.5, 0.9, 0xff5ea8, -6.5, top + 3.25, z); box(0.9, 6.5, 0.9, 0xff5ea8, 6.5, top + 3.25, z); box(14, 1.1, 1.1, 0xffd23f, 0, top + 6.6, z);
}
function nightArch(z) { // arche de départ néon
  [-6.6, 6.6].forEach(x => { const p = new T.Mesh(new T.CylinderGeometry(0.3, 0.35, 7.5, 12), PM(0x2a2050)); p.position.set(x, 3.75, z); world.add(p); const n = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 6.5, 12, 1, true), GM(0x5fe8ff, 0.9)); n.scale.set(1.02, 1, 1.02); n.position.set(x, 3.75, z); world.add(n); });
  const bar = new T.Mesh(new T.TorusGeometry(6.6, 0.3, 10, 40, Math.PI), GM(0xff4fd8, 0.9)); bar.position.set(0, 7.5, z); world.add(bar);
}
function startArch(z) { box(0.6, 7.5, 0.6, 0x2ec4b6, -6.4, 3.75, z); box(0.6, 7.5, 0.6, 0x2ec4b6, 6.4, 3.75, z); box(13.4, 0.6, 0.6, 0x2ec4b6, 0, 7.6, z); }
function crownAt(x, y, z) {
  const g = new T.Group(); g.position.set(x, y, z); world.add(g);
  const gold = new T.MeshLambertMaterial({ color: 0xffd23f, emissive: 0x553300 });
  const ring = new T.Mesh(new T.CylinderGeometry(0.75, 0.6, 0.5, 16, 1, true), gold); g.add(ring);
  for (let i = 0; i < 5; i++) { const c = new T.Mesh(new T.ConeGeometry(0.18, 0.5, 6), gold); const a = i / 5 * Math.PI * 2; c.position.set(Math.cos(a) * 0.65, 0.45, Math.sin(a) * 0.65); g.add(c); }
  crown = { x, y, z, g };
  loadProp('couronne').then(p => { if (!p || crown.g !== g) return; while (g.children.length) g.remove(g.children[0]); const o = p.clone(); o.scale.setScalar(1.9); o.position.y = -0.9; g.add(o); });
}
const cp = (z, x0, x1, y, xs) => cps.push({ z, x0: x0 == null ? -3.5 : x0, x1: x1 == null ? 3.5 : x1, y: y || 0, xs });
const lanes = [-4.5, -1.5, 1.5, 4.5];
const nearest = (arr, v) => arr.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a, arr[0]);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wander = (r, lo, hi) => { if (r.tt < 0) { r.tx = lo + Math.random() * (hi - lo); r.tt = 1 + Math.random() * 2; } return r.tx; };

const MAPS = {
  toboggan: {
    name: 'Toboggan Turbo', type: 'race', time: 180, tag: 'Course', col: '#ff7ac8', glb: 'maps/toboggan.glb', floor: 'bois', img: 'img/toboggan3d.jpg', roll: 'ballonplage',
    build() {
      plat(-6, 6, -9, 14, 0, 0xffb3e1, { rail: true });
      this.segs = [[14, 26, 0], [26, 38, -2.5], [38, 50, 0], [50, 60, 2.5]];
      this.segs.forEach(([a, b, cx]) => plat(cx - 6, cx + 6, a, b, 0, 0xffd6ec, { rail: true }));
      sweeper(32, 1.5, 0, 5.8, -2.5); sweeper(48, -1.8, 0, 5.8, 0);
      plat(-6, 6, 63, 98.3, 0, 0xff9ed2, { rail: true }); ballZone(97, 64, -4.8, 4.8, 1.3);
      lanes.forEach(x => plat(x - 1, x + 1, 98.3, 100, 0.2, 0x2ec4b6, { kind: 'pad' }));
      const holes = [[1], [2], [0], [3], [1], [2]]; this.rows = [];
      for (let i = 0; i < 6; i++) {
        const zc = 107.5 + i * 5, xs = [];
        for (let j = 0; j < 4; j++) { if (holes[i].includes(j)) continue; discPlat(lanes[j], zc, 2.2, 0, (i + j) % 2 ? 0xff9a2e : 0xff6fbf); xs.push(lanes[j]); }
        this.rows.push({ z0: zc - 2.2, z1: zc + 2.2, xs });
      }
      plat(-6, 6, 137, 175, 0, 0x7fd6ff, { rail: true }); sweeper(150, 2.0); sweeper(163, -2.3);
      plat(-6, 6, 175, 198, 0, 0xffe066, { rail: true }); extToboggan(this, 198);
      cp(-6); cp(15, -2, 2); cp(64, -3.5, 2.5); cp(107.5, 0, 0, 0, this.rows[0].xs); cp(138, -3.5, 2.5); cp(176);
    },
    botX(r) {
      const z = r.pos.z;
      if (z > 10 && z < 61) { const sg = this.segs.find(q => z < q[1] + 1.5) || this.segs[3]; return sg[2] + clamp(r.tx - sg[2], -2, 2) * 0.5; }
      if (z > 84 && z < 100.5) return nearest(lanes, r.tx) + (r.miss ? 1.5 : 0);
      const ri = this.rows.findIndex(w => w.z1 > z + 0.3);
      if (z >= 100.5 && z < 136 && ri >= 0) {
        if (r.miss2) return nearest(lanes, r.tx);
        const a = this.rows[ri].xs, b = this.rows[ri + 1] ? this.rows[ri + 1].xs : a, both = a.filter(x => b.includes(x));
        return nearest(both.length ? both : b, r.tx);
      }
      return wander(r, -4.5, 4.5);
    },
    noJump: z => z > 94 && z < 133
  },
  marteaux: {
    name: 'Marteaux Fous', type: 'race', time: 180, tag: 'Course', col: '#e24b4a', glb: 'maps/marteaux.glb', floor: 'pierre', img: 'img/marteaux3d.jpg', roll: 'tonneau',
    build() {
      plat(-6, 6, -9, 14, 0, 0xffb3e1, { rail: true });
      plat(-3, 3, 14, 26.5, 0, 0xffd23f, { rail: true });
      discPlat(0, 33, 7, 0, 0xff9ed2); sweeper(33, 1.5, 0, 6.4);
      plat(-2.5, 2.5, 39.5, 52, 0, 0xff6fbf); block(46, 0, 2.0, 1.6, 0, { hammer: true, span: 7 });
      plat(-6, 6, 52, 81.6, 0, 0xffd6ec, { rail: true });
      block(58, 0, 3.4, 1.4, 0); block(64, 0, 3.4, 1.7, 2); block(70, 0, 3.4, 1.5, 4); block(76, 0, 3.4, 1.9, 1);
      discPlat(0, 88, 7, 0, 0xffd6ec); sweeper(88, -1.9, 0, 6.4);
      plat(-6, 6, 93.5, 97, 0, 0xffd23f);
      plat(-5, -2, 95, 125, 0, 0xc77dff); plat(2, 5, 95, 125, 0, 0xc77dff);
      block(104, -3.5, 2.4, 1.8, 0, { hammer: true, span: 13 }); block(112, 3.5, 2.4, 1.6, 1, { hammer: true, span: 13 });
      block(121, -3.5, 2.4, 2.0, 2, { hammer: true, span: 13 }); block(121, 3.5, 2.4, 2.0, 0.5, { hammer: true, span: 13 });
      plat(-6, 6, 125, 162, 0, 0x7fd6ff, { rail: true }); ballZone(147.5, 126, -4.8, 4.8, 1.5); extMarteaux(this, 162);
      cp(-6); cp(15, -1.5, 1.5); cp(27, -1.5, 1.5); cp(40.5, -1, 1); cp(53); cp(82.5, -1, 1); cp(96, 0, 0, 0, [-3.5, 3.5]); cp(126);
    },
    botX(r) {
      const z = r.pos.z;
      if (z > 8 && z < 27) return clamp(r.tx, -1.5, 1.5) * 0.5;
      if (z >= 27 && z < 40) return clamp(wander(r, -2.5, 2.5), -6.5 * Math.sqrt(Math.max(0, 1 - ((z - 33) / 7) ** 2)) * 0.6, 6.5 * Math.sqrt(Math.max(0, 1 - ((z - 33) / 7) ** 2)) * 0.6);
      if (z >= 40 && z < 52) return 0;
      if (z >= 76 && z < 95) return clamp(wander(r, -1.5, 1.5), -1.5, 1.5) * (z < 83 || z > 92 ? 0.4 : 1);
      if (z > 93 && z < 126) return nearest([-3.5, 3.5], r.tx);
      return wander(r, -4.5, 4.5);
    }
  },
  bonbon: {
    name: 'Bonbon Land', type: 'race', time: 180, tag: 'Course', col: '#2ec4b6', glb: 'maps/bonbon.glb', floor: 'chocolat', img: 'img/bonbon3d.jpg', roll: 'donut',
    build() {
      plat(-6, 6, -9, 15.2, 0, 0xffb3e1, { rail: true });
      const holes = [[2], [0], [3], [1], [2], [0], [3]]; this.rows = [];
      for (let i = 0; i < 7; i++) {
        const zc = 16.8 + i * 3.3, xs = [];
        for (let j = 0; j < 4; j++) { if (holes[i].includes(j)) continue; discPlat(lanes[j], zc, 1.95, 0, (i + j) % 2 ? 0xffc21a : 0xffdb4d); xs.push(lanes[j]); }
        this.rows.push({ z0: zc - 1.95, z1: zc + 1.95, xs });
      }
      plat(-6, 6, 38, 56, 0, 0xff9ed2, { rail: true }); sweeper(48, 1.7);
      [-4, 0, 4].forEach(x => plat(x - 1.3, x + 1.3, 56, 58.5, 0.2, 0xff6fbf, { kind: 'pad' }));
      plat(-5, 5, 64, 100, 0, 0xff9ed2, { rail: true });
      [[72, 2, 1.4, 0], [80, -2.5, 1.7, 2], [88, 1, 1.5, 4], [96, -1.5, 1.9, 1]].forEach(([z, x, s, p]) => block(z, 0, 3.2, s, p, { c: 0xfff3f8 }));
      this.m1 = mover(0, 4.5, 101.8, 107.8, 0, 2.2, 1.0, 0, 0xff9a2e); this.m2 = mover(0, 4.5, 109.6, 115.6, 0, 2.2, -1.2, 2, 0x3fb4ff);
      plat(-6, 6, 117.4, 158, 0, 0xb8f0ff, { rail: true }); ballZone(147.5, 118.5, -4.8, 4.8, 1.3); extBonbon(this, 158);
      cp(-6); cp(16.8, 0, 0, 0, this.rows[0].xs); cp(39); cp(65); cp(98.5, -1, 1); cp(118);
    },
    botX(r) {
      const z = r.pos.z;
      const ri = this.rows.findIndex(w => w.z1 > z + 0.3);
      if (z > 13 && z < 38.5 && ri >= 0) {
        if (r.miss2) return nearest(lanes, r.tx);
        const a = this.rows[ri].xs, b = this.rows[ri + 1] ? this.rows[ri + 1].xs : a, both = a.filter(x => b.includes(x));
        return nearest(both.length ? both : b, r.tx);
      }
      if (z > 50 && z < 59) return nearest([-4, 0, 4], r.tx) + (r.miss ? 1.8 : 0);
      if (z >= 98 && z < 108.4) return this.m1.cx;
      if (z >= 108.4 && z < 116.5) return this.m2.cx;
      if (z > 59 && z < 100) return clamp(wander(r, -3.5, 3.5), -3.8, 3.8);
      return wander(r, -4.5, 4.5);
    },
    noJump: z => (z > 13 && z < 39) || (z > 52 && z < 60)
  },
  nuit: {
    name: 'Nuit Magique', type: 'race', time: 180, tag: 'Course', col: '#4a3aff', img: 'img/nuit3d.jpg', roll: 'lune', dglb: 'maps/nuit.glb',
    build() {
      nplat(-6, 6, -9, 14, 0, { rail: true }); nightArch(11);
      nplat(-6, 6, 14, 40, 0, { rail: true }); sweeper(21, 1.6); sweeper(33, -1.9);
      const holes = [[2], [0], [3], [1]], cols = [0xff4fd8, 0x2ee6ff, 0x8aff4a, 0xffb020]; this.rows = [];
      for (let i = 0; i < 4; i++) {
        const zc = 42.2 + i * 4.4, xs = [];
        for (let j = 0; j < 4; j++) { if (holes[i].includes(j)) continue; mushroomDisc(lanes[j], zc, 2.2, 0, cols[(i + j) % 4]); xs.push(lanes[j]); }
        this.rows.push({ z0: zc - 2.2, z1: zc + 2.2, xs });
      }
      nplat(-6, 6, 57.4, 96, 0, { rail: true }); ballZone(88, 59, -4.8, 4.8, 1.4);
      [-4, 0, 4].forEach(x => { const p = plat(x - 1.3, x + 1.3, 96, 98.5, 0.2, 0x2ee6ff, { kind: 'pad' }); if (p.mesh) p.mesh.visible = false; });
      nplat(-6, 6, 101.5, 166, 0, { rail: true }); extNuit(this, 166);
      block(112, 0, 3.4, 1.5, 0); block(120, 0, 3.4, 1.8, 2); block(128, 0, 3.4, 1.6, 4);
      sweeper(141, 2.0);
      cp(-6); cp(15); cp(42.2, 0, 0, 0, this.rows[0].xs); cp(58.5); cp(103); cp(134);
    },
    botX(r) {
      const z = r.pos.z;
      const ri = this.rows.findIndex(w => w.z1 > z + 0.3);
      if (z > 37 && z < 58 && ri >= 0) {
        if (r.miss2) return nearest(lanes, r.tx);
        const a = this.rows[ri].xs, b = this.rows[ri + 1] ? this.rows[ri + 1].xs : a, both = a.filter(x => b.includes(x));
        return nearest(both.length ? both : b, r.tx);
      }
      if (z > 90 && z < 99) return nearest([-4, 0, 4], r.tx) + (r.miss ? 1.8 : 0);
      return wander(r, -4.5, 4.5);
    },
    noJump: z => (z > 37 && z < 58) || (z > 90 && z < 99)
  },
  atelier: {
    name: "L'Atelier du Père Glouton", type: 'race', time: 180, tag: 'Course', col: '#e23b3b', img: 'img/atelier3d.jpg', roll: 'cadeau', dglb: 'maps/atelier.glb', tick: atelierTick, hit: atelierHit,
    build() { atelierBuild(this); },
    botX(r) { return atelierBot(this, r); },
    noJump: z => z > 191 && z < 200
  },
  foraine: {
    name: 'Fête Foraine', type: 'race', time: 200, tag: 'Course', col: '#7a3fd0', img: 'img/foraine3d.jpg', roll: 'ballonplage', dglb: 'maps/foraine.glb', tick: foraineTick, hit: foraineHit,
    build() { foraineBuild(this); },
    botX(r) { return foraineBot(this, r); },
    noJump: z => (z > 119 && z < 127) || (z > 137 && z < 144) || (z > 154 && z < 161) || (z > 170 && z < 232)
  },
  tourni: {
    name: 'Tournicotron', type: 'survival', time: 120, tag: 'Survie', col: '#c4483c', img: 'img/tourni3d.jpg', dglb: 'maps/tourni.glb', tick: tourniTick, hit: tourniHit, botS: tourniBot,
    build() { tourniBuild(this); },
    spawn(i, n) { const a = i / n * Math.PI * 2, d = 6.4 + (i % 3) * 2.3; return [Math.cos(a) * d, 1, 10 + Math.sin(a) * d]; }
  },
  glou: {
    name: 'Glouglouville', deep: true, type: 'survival', time: 95, tag: 'Survie', col: '#1496aa', img: 'img/glou3d.jpg', dglb: 'maps/glou.glb', tick: glouTick, hit() { }, botS: glouBot, deathY() { return (this.wy == null ? -4 : this.wy) - 0.7; },
    build() { glouBuild(this); },
    spawn(i, n) { return [-8.75 + (i % 6) * 3.5, 1, 4 + ((i / 6) | 0) * 2.6]; }
  },
  ronf: {
    name: 'Ronflopolis', deep: true, type: 'race', time: 200, tag: 'Course', col: '#7850c8', img: 'img/ronf3d.jpg', dglb: 'maps/ronf.glb', tick: ronfTick, hit: ronfHit,
    build() { ronfBuild(this); }, botX(r) { return ronfBot(this, r); }, noJump: z => (z > 26 && z < 52.4) || (z > 156 && z < 212)
  },
  grib: {
    name: 'Gribouillistan', deep: true, type: 'race', time: 200, tag: 'Course', col: '#e16e1e', img: 'img/grib3d.jpg', roll: 'colle', tube: [-1.5, 1.8], dglb: 'maps/grib.glb', tick: gribTick, hit: gribHit,
    build() { gribBuild(this); }, botX(r) { return gribBot(this, r); }, noJump: z => z > 168 && z < 206
  },
  flip: {
    name: 'Flipperator', type: 'final', type0: 'final', finY: 12, time: 130, tag: 'Finale', col: '#d728a0', img: 'img/flip3d.jpg', roll: 'bille', dglb: 'maps/flip.glb', tick: flipTick, hit: flipHit, ballY: z => flipY(z),
    build() { flipBuild(this); }, botX(r) { return flipBot(this, r); }
  },
  volcan: {
    name: 'Volcan Pétillant', type: 'race', time: 200, tag: 'Course', col: '#ff6a1a', img: 'img/volcan3d.jpg', roll: 'lave', dglb: 'maps/volcan.glb', tick: volcanTick, hit: volcanHit,
    build() { volcanBuild(this); },
    botX(r) { return volcanBot(this, r); }
  },
  arcenciel: {
    name: 'Royaume Arc-en-ciel', type: 'race', time: 180, tag: 'Course', col: '#8b5cff', glb: 'maps/arcenciel.glb', img: 'img/arcenciel3d.jpg', roll: 'ballonplage',
    build() {
      // Collisions invisibles alignées sur le modèle GLB entièrement modélisé.
      plat(-6, 6, -9, 14, 0, 0xff8fd0, { rail: true });
      const bridge = [-4, 0, 4], bridgeCols = [0xff5f9e, 0xffd23f, 0x35c9ff];
      bridge.forEach((x, i) => plat(x - 1.35, x + 1.35, 14, 43.5, 0, bridgeCols[i]));

      // Pas japonais sur des nuages : une place manque à chaque rangée.
      const holes = [[1], [2], [0], [1]], cloudCols = [0xffffff, 0xffc7ec, 0xb8f0ff]; this.rows = [];
      for (let i = 0; i < 4; i++) {
        const zc = 46 + i * 5, xs = [];
        for (let j = 0; j < 4; j++) {
          if (holes[i].includes(j)) continue;
          discPlat(lanes[j], zc, 2.2, 0, cloudCols[(i + j) % cloudCols.length]); xs.push(lanes[j]);
        }
        this.rows.push({ z0: zc - 2.2, z1: zc + 2.2, xs });
      }

      // Première île d'obstacles, puis deux plateformes mobiles au-dessus du vide.
      plat(-6, 6, 63.5, 98, 0, 0xa8edff, { rail: true });
      sweeper(76, 1.65); block(87, 0, 3.4, 1.55, 0, { c: 0xffffff }); sweeper(94, -1.85);
      this.m1 = mover(0, 4.4, 100, 106, 0, 2.2, 1.15, 0, 0xff8fd0);
      this.m2 = mover(0, 4.4, 108, 114, 0, 2.2, -1.15, 1.5, 0xffd23f);

      // Île des balles de plage et montée finale vers le portail.
      plat(-6, 6, 116, 153, 0, 0xffa8dc, { rail: true });
      ballZone(150, 118, -4.8, 4.8, 1.35); sweeper(137, 1.9);
      const steps = [[155, 161, 0.4, 0xffd23f], [163, 169, 0.8, 0x67e8ff], [171, 177, 1.2, 0xc98aff]];
      steps.forEach(([z0, z1, y, c]) => plat(-5, 5, z0, z1, y, c, { rail: true }));
      plat(-6, 6, 179, 196, 1.2, 0xffe66e, { rail: true }); finishLine(188, 1.2);
      cp(-6); cp(15, -4, 4); cp(46, 0, 0, 0, this.rows[0].xs); cp(66); cp(99, -2.5, 3.5); cp(117); cp(155); cp(179, -3, 3, 1.2);
    },
    botX(r) {
      const z = r.pos.z;
      if (z > 12 && z < 43) return nearest([-4, 0, 4], r.tx);
      const ri = this.rows.findIndex(w => w.z1 > z + 0.3);
      if (z >= 42 && z < 65 && ri >= 0) {
        if (r.miss2) return nearest(lanes, r.tx);
        const a = this.rows[ri].xs, b = this.rows[ri + 1] ? this.rows[ri + 1].xs : a, both = a.filter(x => b.includes(x));
        return nearest(both.length ? both : b, r.tx);
      }
      if (z > 97 && z < 116) return moverBot(r, [this.m1, this.m2], 98);
      if (z > 152) return 0;
      return wander(r, -4.3, 4.3);
    },
    noJump: z => z > 43.5 && z < 63.5
  },
  pirate: {
    name: "L'Île aux Pirates", type: 'race', time: 180, tag: 'Course', col: '#c8742a', glb: 'maps/pirate.glb', img: 'img/pirate3d.jpg', roll: 'tonneau',
    build() {
      // Parcours unique : crique -> bouées-trampolines -> galion -> la planche -> tonneaux en descente -> grotte du crâne -> pont en zigzag -> montagne du trésor
      plat(-6, 6, -9, 9, 0, 0xffe7a8, { rail: true });
      [-4, 0, 4].forEach(x => plat(x - 1.3, x + 1.3, 10, 12.6, 0.2, 0xe8302a, { kind: 'pad' }));
      plat(-6, 6, 17, 54, 4, 0xb5763a, { rail: true });
      sweeper(27, 1.6, 4); block(36, 0, 3.4, 1.5, 0, { y: 4, c: 0x8a5a2a }); sweeper(45, -1.8, 4);
      ballZone(53, 18, -4.6, 4.6, 1.7, 4);
      plat(-0.9, 0.9, 54, 64.2, 4, 0xc98a4a);
      this.rows = [[67, 3.0, [1, 2, 3]], [71.5, 2.4, [0, 1, 3]], [76, 1.9, [0, 2, 3]], [80.5, 1.5, [0, 1, 2]]].map(([zc, top, js]) => {
        const xs = js.map(j => lanes[j]); xs.forEach(x => discPlat(x, zc, 2.3, top, 0x9a5e2c)); return { z0: zc - 2.3, z1: zc + 2.3, xs };
      });
      plat(-6, 6, 83, 118, 1.5, 0xb5763a, { rail: true });
      block(92, 0, 3.4, 1.6, 0, { y: 1.5, c: 0x8a5a2a }); block(100, 0, 3.4, 1.9, 2, { y: 1.5, c: 0x8a5a2a }); sweeper(109, 1.9, 1.5);
      ballZone(116, 86, -4.6, 4.6, 1.6, 1.5);
      this.zig = [[118, 124, -1.6], [123, 129, 1.6], [128, 134, -1.6], [133, 138, 0]];
      this.zig.forEach(([z0, z1, x]) => plat(x - 1.8, x + 1.8, z0, z1, 1.5, 0xc98a4a));
      plat(-5, 5, 138, 146, 2.6, 0xffd98a); plat(-5, 5, 148, 154, 3.7, 0xffd98a);
      [-3.5, 0, 3.5].forEach(x => plat(x - 1.3, x + 1.3, 156, 158.6, 3.9, 0xe8302a, { kind: 'pad' }));
      plat(-6, 6, 161, 190, 8, 0xffc21a, { rail: true }); finishLine(180, 8);
      cp(-6); cp(18, -3, 3, 4); cp(55, -0.3, 0.3, 4); cp(84, -3, 3, 1.5); cp(118.5, -2.4, -0.8, 1.5); cp(139, -3, 3, 2.6); cp(162, -3, 3, 8);
    },
    botX(r) {
      const z = r.pos.z;
      if (z < 16) return nearest([-4, 0, 4], r.tx);
      if (z > 52 && z < 65) return 0;
      if (z >= 64 && z < 83) {
        const ri = this.rows.findIndex(w => w.z1 > z + 0.3); if (ri < 0) return 0;
        const a = this.rows[ri].xs, b = this.rows[ri + 1] ? this.rows[ri + 1].xs : a, both = a.filter(x => b.includes(x));
        return nearest(both.length ? both : b, r.tx);
      }
      if (z >= 117 && z < 138) { const sg = this.zig.find(q => z + 1.2 < q[1]) || this.zig[3]; return sg[2]; }
      if (z > 145 && z < 161) return nearest([-3.5, 0, 3.5], r.tx);
      return wander(r, -4.2, 4.2);
    },
    noJump: z => (z > 52 && z < 83) || (z > 117 && z < 138) || (z > 154 && z < 161)
  },
  jungle: {
    name: 'Temple de la Jungle', type: 'race', time: 180, tag: 'Course', col: '#2fae3a', glb: 'maps/jungle.glb', img: 'img/jungle3d.jpg', roll: 'piece', hide: /^PIR_(pyramide_1875|mousse_18(35|40|45|50|55|60|65|70))$/, // pyramide_1875 = dalle sommitale du GLB à y 6.4 : elle recouvrait le pont d'arrivée (plat à 5), persos enfoncés et décor enterré ; mousse_18xx = gros carrés verts posés sur le pont
    build() {
      // Parcours unique : place du temple -> nénuphars sur la rivière -> escalade de l'arbre géant -> pont de la canopée -> escalier du temple -> couloir des totems -> pyramide de l'idole d'or
      plat(-6, 6, -9, 11, 0, 0xa8a690, { rail: true });
      this.pads = [[0, 13], [-2, 16.6], [0, 20.2], [2, 23.8], [0, 27.4], [-2, 31], [0, 34.6]];
      this.pads.forEach(([x, z]) => discPlat(x, z, 2.4, 0, 0x3fcf4a));
      plat(-6, 6, 37, 44, 0, 0x2a6a2a, { rail: true });
      this.steps = [[44, 49, -6, 6, 0.8], [49, 53, -6, 6, 1.7], [53, 57, -6, 6, 2.6], [57, 61, -6, 6, 3.5], [61, 65, -6, 6, 4.4], [65, 67.2, -6, 6, 5.3]];
      this.steps.forEach(([z0, z1, x0, x1, top]) => plat(x0, x1, z0, z1, top, 0x7a4a26));
      plat(-6, 6, 67, 72, 6, 0x9a5e2c, { rail: true }); plat(-3, 3, 72, 100, 6, 0x9a5e2c, { rail: true }); plat(-6, 6, 100, 106, 6, 0x9a5e2c, { rail: true });
      sweeper(80, 1.6, 6); sweeper(92, -1.9, 6);
      [[106, 111, 5], [111, 116, 4], [116, 121, 3], [121, 126, 2]].forEach(([z0, z1, top]) => plat(-5, 5, z0, z1, top, 0xa8a690, { rail: true }));
      block(113.5, 0, 3.3, 1.5, 0, { y: 4, c: 0x8a8a78 }); block(123.5, 0, 3.3, 1.8, 2, { y: 2, c: 0x8a8a78 });
      plat(-6, 6, 126, 160, 1, 0xa8a690, { rail: true });
      block(135, 0, 3.4, 1.6, 0, { y: 1, c: 0x8a8a78 }); sweeper(146, 1.9, 1); ballZone(158, 128, -4.6, 4.6, 1.5, 1);
      [[160, 164, 2], [164, 168, 3], [168, 172, 4]].forEach(([z0, z1, top]) => plat(-5, 5, z0, z1, top, 0xa8a690, { rail: true }));
      plat(-6, 6, 172, 190, 5, 0xffc21a, { rail: true }); finishLine(182, 5);
      cp(-6); cp(38, -3, 3); cp(45, -3, 3, 0.8); cp(68, -3, 3, 6); cp(101, -3, 3, 6); cp(127, -3, 3, 1); cp(173, -3, 3, 5);
    },
    botX(r) {
      const z = r.pos.z;
      if (z > 9 && z < 37) { const n = this.pads.find(([x, pz]) => pz > z + 0.6) || this.pads[this.pads.length - 1]; return n[0]; }
      if (z > 70 && z < 101) return wander(r, -2, 2);
      return wander(r, -4, 4);
    },
    noJump: z => z > 9 && z < 37
  },
  hexa: {
    name: 'Hexa Chute', type: 'survival', time: 120, tag: 'Survie', col: '#9b4dff', glb: 'maps/hexa.glb', img: 'img/hexa3d.jpg', roll: 'meteorite', meteors: true, hide: /^(CLD\d+_|ISL\d+_)/,
    build() {
      const layers = [0, -6, -12, -18], cols = [[0x2ee6ff, 0x18b8ff], [0xff4fd8, 0xd63ad0], [0x8aff4a, 0x4fe060], [0xffb020, 0xff7a1a]];
      layers.forEach((y, li) => {
        for (let q = -5; q <= 5; q++) for (let rr = -5; rr <= 5; rr++) {
          if (Math.abs(q + rr) > 5) continue;
          hexTile(2.4 * (q + rr / 2), 2.08 * rr + 10, y, cols[li][(q + rr + 8) % 2], true);
        }
      });
    },
    spawn(i, n) { const a = i / n * Math.PI * 2 + (i % 2) * 0.4, d = 3 + (i % 3) * 2.6; return [Math.cos(a) * d, 1, 10 + Math.sin(a) * d]; }
  },
  couronne: {
    name: 'Tour Dorée', type: 'final', type0: 'final', finY: 4.5, time: 130, tag: 'Course', col: '#d4a000', glb: 'maps/couronne.glb', floor: 'marbre', img: 'img/couronne3d.jpg', roll: 'piece',
    build() {
      plat(-6, 6, -9, 10, 0, 0xffb3e1, { rail: true });
      plat(-4, 4, 12, 18, 1.3, 0xffd23f); plat(-4, 4, 19.6, 25.6, 2.6, 0xff9ed2); plat(-4, 4, 27.2, 33, 3.9, 0xa7e04a);
      plat(-6, 6, 33, 55, 3.9, 0x9be37a, { rail: true }); sweeper(41, 2.0, 3.9); ballZone(54.5, 34, -4.8, 4.8, 1.7, 3.9);
      this.m1 = mover(0, 4, 58, 62, 3.9, 3, 1.3, 0, 0xc77dff); this.m2 = mover(0, 4, 65, 69, 3.9, 3, -1.6, 1.5, 0x4d8bff);
      plat(-5, 5, 71, 86, 4.7, 0xff9f1c, { rail: true }); block(77, 0, 2.6, 1.5, 0, { y: 4.7 }); block(82, 0, 2.6, 1.8, 2, { y: 4.7 });
      discPlat(0, 93, 6.5, 6.0, 0xffe9a0);
      // suite du parcours : pont doré, disques qui montent, terrasse d'arrivée
      gplat(-5, 5, 99.3, 126, 6.0, { rail: true }); sweeper(113, 1.9, 6.0);
      this.steps = [[-1.6, 128.6, 6.6], [1.6, 132.6, 7.2], [-1.6, 136.6, 7.8]];
      this.steps.forEach(([x, z, y]) => gdisc(x, z, 2.5, y));
      gplat(-5, 5, 138.8, 166, 7.8, { rail: true }); ballZone(160, 143.5, -3.8, 3.8, 1.9, 7.8);
      if (FINAL) crownAt(0, 9.3, 154); else { finishLine(154, 7.8); goldArch(154, 7.8); }
      cp(-6); cp(12, -2, 2, 1.3); cp(34, -3, 3, 3.9); cp(72, -3, 3, 4.7); cp(88, -1.5, 1.5, 6.0); cp(100, -3, 3, 6.0); cp(140, -3, 3, 7.8);
    },
    botX(r) {
      const z = r.pos.z;
      if (z > 6 && z < 34) return 0;
      if (z >= 55 && z < 63) return this.m1.cx;
      if (z >= 63 && z < 70) return this.m2.cx;
      if (z >= 86 && z < 99) return 0;
      if (z >= 125 && z < 138.8) { const s = this.steps.find(q => q[1] + 2.2 > z) || this.steps[2]; return s[0]; }
      return wander(r, -3.5, 3.5);
    }
  }
};
/* ---- deuxième moitié des courses (plus longues, comme Stumble) ---- */
const THEMES = {
  toboggan: { floor: 'bois', rail: 0xffffff, under: 0x2ec4b6, disc: 0xf2c27e, pad: 0x2ec4b6, arch: [0xff7ac8, 0xffd23f] },
  marteaux: { floor: 'pierre', rail: 0xffd23f, under: 0x8f7fb0, disc: 0xd9c7a8, pad: 0xffd23f, arch: [0xb06cff, 0xffd23f] },
  bonbon: { floor: 'chocolat', rail: 0xff6fbf, under: 0xffffff, disc: 0x7a3a18, pad: 0xff6fbf, arch: [0xff4fa6, 0xffffff] }
};
function xplat(th, x0, x1, z0, z1, top, o) {
  o = o || {}; const p = plat(x0, x1, z0, z1, top, th.disc, {}); p._hasVis = true;
  const geo = new T.BoxGeometry(x1 - x0, 1.2, z1 - z0); geo.translate((x0 + x1) / 2, top - 0.6, (z0 + z1) / 2); worldUV(geo, 6);
  world.add(new T.Mesh(geo, floorMat(th.floor)));
  const under = new T.Mesh(new T.BoxGeometry(x1 - x0 - 0.6, 0.6, z1 - z0 - 0.6), PM(th.under)); under.position.set((x0 + x1) / 2, top - 1.45, (z0 + z1) / 2); world.add(under);
  if (o.rail) {
    p.rail = true;
    [x0, x1].forEach(x => {
      const bar = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, z1 - z0, 10), PM(th.rail, 90)); bar.rotation.x = Math.PI / 2; bar.position.set(x, top + 0.85, (z0 + z1) / 2); world.add(bar);
      for (let z = z0 + 0.5; z <= z1; z += 3) { const post = new T.Mesh(new T.CylinderGeometry(0.09, 0.11, 0.9, 8), PM(th.rail, 90)); post.position.set(x, top + 0.42, z); world.add(post); }
    });
  }
  return p;
}
function xdisc(th, x, z, r, top) {
  const p = discPlat(x, z, r, top, th.disc); p._hasVis = true;
  const geo = new T.CylinderGeometry(r, r, 0.9, 40); geo.translate(x, top - 0.45, z); worldUV(geo, 6); world.add(new T.Mesh(geo, floorMat(th.floor)));
  const rim = new T.Mesh(new T.TorusGeometry(r, 0.13, 8, 40), PM(th.rail, 90)); rim.rotation.x = Math.PI / 2; rim.position.set(x, top - 0.02, z); world.add(rim);
  const stem = new T.Mesh(new T.CylinderGeometry(r * 0.3, r * 0.45, 14, 16), PM(th.under)); stem.position.set(x, top - 7.9, z); world.add(stem);
  return p;
}
function xarch(th, z, top) {
  [-6.4, 6.4].forEach(x => { const c = new T.Mesh(new T.CylinderGeometry(0.45, 0.55, 7, 14), PM(th.arch[0], 80)); c.position.set(x, top + 3.5, z); world.add(c); });
  const bar = new T.Mesh(new T.TorusGeometry(6.4, 0.4, 10, 40, Math.PI), PM(th.arch[1], 90)); bar.position.set(0, top + 7, z); world.add(bar);
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const t = new T.Mesh(new T.BoxGeometry(1, 0.05, 1), PM((i + k) % 2 ? 0x1b1b2f : 0xffffff)); t.position.set(-5.5 + i, top + 0.03, z + 0.5 + k); world.add(t); }
}
// ===== Fins de parcours : une fin DIFFÉRENTE par map =====
const starOn = gr => ((time + gr * 2.5) % 5 + 5) % 5 < 3;
const starLeft = gr => 3 - ((time + gr * 2.5) % 5 + 5) % 5;
function water(z0, z1, y, c, op) { if (PANO_ON && z1 - z0 > 40) { const g = new T.Group(); g.material = new T.MeshBasicMaterial(); return g; } const m = new T.Mesh(new T.PlaneGeometry(36, z1 - z0), new T.MeshPhongMaterial({ color: c, transparent: true, opacity: op || 0.85, shininess: 120, specular: 0x886655 })); m.rotation.x = -Math.PI / 2; m.position.set(0, y, (z0 + z1) / 2); world.add(m); return m; }
function stripes(x, y, z, h, r, c1, c2, n) { for (let k = 0; k < n; k++) { const s = new T.Mesh(new T.CylinderGeometry(r, r, h / n, 16), PM(k % 2 ? c2 : c1, 80)); s.position.set(x, y + h / n * (k + 0.5), z); world.add(s); } }
function sandPlat(x0, x1, z0, z1, top) {
  const p = plat(x0, x1, z0, z1, top, 0xf3d38c, { rail: true }); if (p.mesh) p.mesh.visible = false;
  const geo = new T.BoxGeometry(x1 - x0, 1.4, z1 - z0); const m = new T.Mesh(geo, PM(0xf6dc9a, 20)); m.position.set((x0 + x1) / 2, top - 0.7, (z0 + z1) / 2); world.add(m);
  for (let i = 0; i < 18; i++) { const sh = new T.Mesh(new T.SphereGeometry(0.12 + (i % 3) * 0.05, 8, 6), PM([0xffffff, 0xffb3c7, 0xffe066][i % 3])); sh.scale.y = 0.4; sh.position.set(x0 + 0.6 + ((i * 37) % 100) / 100 * (x1 - x0 - 1.2), top + 0.02, z0 + ((i * 61) % 100) / 100 * (z1 - z0)); world.add(sh); }
  [x0, x1].forEach(x => { for (let z = z0 + 1; z < z1; z += 2.5) { const post = new T.Mesh(new T.CylinderGeometry(0.12, 0.14, 1, 8), PM(0xb9854f)); post.position.set(x, top + 0.5, z); world.add(post); } const rope = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, z1 - z0, 6), PM(0xffffff)); rope.rotation.x = Math.PI / 2; rope.position.set(x, top + 0.9, (z0 + z1) / 2); world.add(rope); });
  return p;
}
function parasol(x, y, z, c) { const pole = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 3, 8), PM(0xffffff)); pole.position.set(x, y + 1.5, z); world.add(pole); const top = new T.Mesh(new T.ConeGeometry(1.6, 0.8, 12), PM(c, 60)); top.position.set(x, y + 3.2, z); world.add(top); }
function waveArch(z, top) { // arche vague : deux planches de surf + vague bleue écumante
  [[-6.4, 0xff7ac8], [6.4, 0xffd23f]].forEach(([x, c]) => { const b = rbox(1.6, 7.4, 0.5, 0.35, PM(c, 90)); b.position.set(x, top + 3.7, z); b.rotation.z = x < 0 ? 0.08 : -0.08; world.add(b); const st = new T.Mesh(new T.BoxGeometry(0.25, 7, 0.52), PM(0xffffff)); st.position.copy(b.position); st.rotation.z = b.rotation.z; world.add(st); });
  const wv = new T.Mesh(new T.TorusGeometry(6.4, 0.7, 12, 40, Math.PI), PM(0x2ea8ff, 90)); wv.position.set(0, top + 6.8, z); world.add(wv);
  for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI, f = new T.Mesh(new T.SphereGeometry(0.45 + (i % 2) * 0.2, 12, 8), PM(0xffffff, 40)); f.position.set(Math.cos(a) * 6.4, top + 6.8 + Math.sin(a) * 6.4 + 0.55, z - 0.2); world.add(f); }
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const t = new T.Mesh(new T.BoxGeometry(1, 0.05, 1), PM((i + k) % 2 ? 0x1b5f9e : 0xffffff)); t.position.set(-5.5 + i, top + 0.03, z + 0.5 + k); world.add(t); }
}
function castleArch(z, top) { // porte de château : deux tours crénelées, drapeaux, herse
  [-6.6, 6.6].forEach(x => {
    const tw = new T.Mesh(new T.CylinderGeometry(1.5, 1.7, 9, 16), floorMat('pierre')); tw.position.set(x, top + 4.5, z); world.add(tw);
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28, c = new T.Mesh(new T.BoxGeometry(0.6, 0.8, 0.6), PM(0xd9c7a8)); c.position.set(x + Math.cos(a) * 1.4, top + 9.4, z + Math.sin(a) * 1.4); world.add(c); }
    const roof = new T.Mesh(new T.ConeGeometry(1.8, 2.6, 16), PM(0xe24b4a, 70)); roof.position.set(x, top + 11.1, z); world.add(roof);
    const fl = new T.Mesh(new T.BoxGeometry(1.2, 0.7, 0.05), PM(0xffd23f)); fl.position.set(x + 0.6, top + 12.9, z); world.add(fl);
    const fp = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 1.6, 6), PM(0x5a4030)); fp.position.set(x, top + 12.8, z); world.add(fp);
  });
  const wall = new T.Mesh(new T.BoxGeometry(11.6, 2, 1.4), floorMat('pierre')); wall.position.set(0, top + 8, z); world.add(wall);
  for (let i = 0; i < 6; i++) { const c = new T.Mesh(new T.BoxGeometry(0.9, 0.8, 1.4), PM(0xd9c7a8)); c.position.set(-5 + i * 2, top + 9.4, z); world.add(c); }
  for (let i = 0; i < 7; i++) { const bar = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1.4, 6), PM(0x4a4a5a)); bar.position.set(-4.5 + i * 1.5, top + 6.3, z); world.add(bar); }
  const shield = new T.Mesh(new T.CircleGeometry(0.9, 24), PM(0xffd23f, 90)); shield.position.set(0, top + 8, z - 0.72); shield.rotation.y = Math.PI; world.add(shield);
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const t = new T.Mesh(new T.BoxGeometry(1, 0.05, 1), PM((i + k) % 2 ? 0x8a1c1c : 0xffd23f)); t.position.set(-5.5 + i, top + 0.03, z + 0.5 + k); world.add(t); }
}
function caneArch(z, top) { // arche en sucres d'orge
  [-6.4, 6.4].forEach(x => { stripes(x, top, z, 7, 0.42, 0xff2d55, 0xffffff, 14); const hook = new T.Mesh(new T.TorusGeometry(1.1, 0.42, 10, 20, Math.PI), PM(0xff2d55, 80)); hook.position.set(x + (x < 0 ? 1.1 : -1.1), top + 7, z); hook.rotation.y = x < 0 ? Math.PI : 0; world.add(hook); });
  const band = new T.Mesh(new T.BoxGeometry(10.2, 1.3, 0.4), PM(0xff6fbf, 80)); band.position.set(0, top + 8.6, z); world.add(band);
  [-4, -2, 0, 2, 4].forEach((x, i) => { const b = new T.Mesh(new T.SphereGeometry(0.5, 14, 10), PM([0xffd23f, 0x2ee6ff, 0x8aff4a, 0xff9a2e, 0xb06cff][i], 90)); b.position.set(x, top + 9.5, z); world.add(b); });
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const t = new T.Mesh(new T.BoxGeometry(1, 0.05, 1), PM((i + k) % 2 ? 0x5a2a12 : 0xffc0e0)); t.position.set(-5.5 + i, top + 0.03, z + 0.5 + k); world.add(t); }
}
function portalArch(z, top) { // portail lumineux de la nuit
  const ring = new T.Mesh(new T.TorusGeometry(5.6, 0.45, 14, 60), GM(0x5fe8ff, 1)); ring.position.set(0, top + 5.6, z); world.add(ring);
  const ring2 = new T.Mesh(new T.TorusGeometry(6.3, 0.18, 10, 60), GM(0xff4fd8, 1)); ring2.position.set(0, top + 5.6, z); world.add(ring2);
  const veil = new T.Mesh(new T.CircleGeometry(5.4, 48), new T.MeshBasicMaterial({ color: 0x8a6bff, transparent: true, opacity: 0.18, depthWrite: false, side: T.DoubleSide })); veil.position.set(0, top + 5.6, z); world.add(veil);
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, st = new T.Mesh(new T.ExtrudeGeometry(starShape(0.45, 0.2), { depth: 0.1, bevelEnabled: false }), GM(0xffe066, 1)); st.position.set(Math.cos(a) * 7.2, top + 5.6 + Math.sin(a) * 7.2, z); world.add(st); }
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const t = new T.Mesh(new T.BoxGeometry(1, 0.05, 1), (i + k) % 2 ? GM(0x5fe8ff, 0.8) : PM(0x1b1440)); t.position.set(-5.5 + i, top + 0.03, z + 0.5 + k); world.add(t); }
}
function lollipop(x, z, r, top, c1, c2) {
  const p = discPlat(x, z, r, top, c1); if (p.mesh) p.mesh.visible = false;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x2 = cv.getContext('2d');
  x2.fillStyle = '#' + new T.Color(c1).getHexString(); x2.fillRect(0, 0, 128, 128); try { x2.strokeStyle = '#' + new T.Color(c2).getHexString(); x2.lineWidth = 11; x2.beginPath();
  for (let a = 0; a < 6 * Math.PI; a += 0.1) { const rr = a / (6 * Math.PI) * 60; x2.lineTo(64 + Math.cos(a) * rr, 64 + Math.sin(a) * rr); } x2.stroke(); } catch (e) { }
  const tex = new T.CanvasTexture(cv);
  const d = new T.Mesh(new T.CylinderGeometry(r, r, 0.7, 36), [PM(c1, 80), new T.MeshPhongMaterial({ map: tex, shininess: 90 }), PM(c1, 80)]); d.position.set(x, top - 0.35, z); world.add(d);
  const st = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 12, 10), PM(0xffffff)); st.position.set(x, top - 6.7, z); world.add(st);
  return p;
}
function starPad(x, z, top, gr) {
  const p = plat(x - 1.6, x + 1.6, z - 1.6, z + 1.6, top, 0xffe066); if (p.mesh) p.mesh.visible = false;
  const col = gr ? 0xff7ad9 : 0x5fe8ff, mat = new T.MeshPhongMaterial({ color: new T.Color(col).convertSRGBToLinear(), emissive: new T.Color(col).convertSRGBToLinear().multiplyScalar(0.5), transparent: true, opacity: 1 });
  const m = new T.Mesh(new T.ExtrudeGeometry(starShape(2.0, 1.05), { depth: 0.5, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1 }), mat); m.rotation.x = -Math.PI / 2; m.position.set(x, top - 0.6, z); world.add(m);
  blinks.push({ p, m, mat, gr }); return p;
}
// --- Toboggan : la Lagune (radeaux, descente en paliers, ponts en zigzag, plage) ---
function extToboggan(M, S) {
  const th = THEMES.toboggan, P = (a, b, c, d, e, o) => xplat(th, a, b, c, d, e, o);
  water(S + 2, S + 112, -3.2, 0x2ec4f0, 0.8);
  P(-6, 6, S, S + 6, 0, { rail: true });
  const rafts = [mover(0, 4.5, S + 8, S + 12.5, 0, 2.6, 1.1, 0, 0xc98a4b), mover(0, 4.5, S + 14.5, S + 19, 0, 2.6, -1.3, 1.6, 0xc98a4b), mover(0, 4.5, S + 21, S + 25.5, 0, 2.6, 1.5, 3.2, 0xc98a4b)];
  P(-5, 5, S + 27.5, S + 36, 0, { rail: true }); P(-5, 5, S + 36, S + 43, -0.8, { rail: true }); P(-5, 5, S + 43, S + 50, -1.6, { rail: true }); P(-5, 5, S + 50, S + 57, -2.4, { rail: true });
  sweeper(S + 46.5, 1.9, -1.6, 4.6);
  const zig = [[S + 57, S + 64, -1.6], [S + 63, S + 70, 1.6], [S + 69, S + 76, -1.6], [S + 75, S + 80.5, 0]];
  zig.forEach(([a, b, c]) => P(c - 1.8, c + 1.8, a, b, -2.4));
  sandPlat(-6, 6, S + 80.5, S + 110, -2.4); ballZone(S + 97, S + 81, -4.8, 4.8, 1.5, -2.4);
  finishZ = S + 100; waveArch(S + 100, -2.4);
  parasol(-4.6, -2.4, S + 104, 0xff4fa6); parasol(4.6, -2.4, S + 106, 0x2ee6ff);
  cp(S + 1); cp(S + 28, -3, 3); cp(S + 58, -2.6, -0.6, -2.4); cp(S + 81.5, -3, 3, -2.4);
  M.ext = { S, finTop: -2.4, end: S + 110, bot(r) {
    const z = r.pos.z;
    if (z < S + 27) return moverBot(r, rafts, S + 6);
    if (z > S + 55 && z < S + 80.5) { const sg = zig.find(q => z + 1.5 < q[1]) || zig[3]; return sg[2]; }
    return wander(r, -3.5, 3.5);
  } };
}
// --- Marteaux : le Château (pont des marteaux, gants, escalier, pont-levis, cour) ---
function extMarteaux(M, S) {
  const th = THEMES.marteaux, P = (a, b, c, d, e, o) => xplat(th, a, b, c, d, e, o);
  P(-2.5, 2.5, S, S + 28, 0); block(S + 8, 0, 2.0, 1.6, 0, { hammer: true, span: 7 }); block(S + 16, 0, 2.0, 1.9, 2.1, { hammer: true, span: 7 }); block(S + 24, 0, 2.0, 1.7, 4.2, { hammer: true, span: 7 });
  P(-6, 6, S + 28, S + 42, 0, { rail: true }); block(S + 33, 0, 3.4, 1.6, 0); block(S + 38.5, 0, 3.4, 1.9, 2.5);
  const steps = [];
  for (let i = 0; i < 5; i++) { const a = S + 43 + i * 3.6; P(-4, 4, a, a + 2.6, 0.8 * (i + 1)); steps.push(a); }
  P(-4, 4, S + 61, S + 64.5, 4);
  const bridge = [mover(0, 4.2, S + 66.5, S + 70.5, 4, 2.4, 1.2, 0, 0x8f6a46), mover(0, 4.2, S + 72.5, S + 76.5, 4, 2.4, -1.4, 2, 0x8f6a46)];
  P(-6, 6, S + 78.5, S + 110, 4, { rail: true }); sweeper(S + 87, 2.0, 4); ballZone(S + 97, S + 90, -4.8, 4.8, 2.2, 4);
  finishZ = S + 100; castleArch(S + 100, 4);
  cp(S + 1, -1.5, 1.5); cp(S + 29); cp(S + 61.5, -2.5, 2.5, 4); cp(S + 79, -3, 3, 4);
  M.ext = { S, finTop: 4, end: S + 110, bot(r) {
    const z = r.pos.z;
    if (z < S + 28) return wander(r, -0.8, 0.8);
    if (z > S + 62 && z < S + 78.5) return moverBot(r, bridge, S + 64.5);
    if (z > S + 41 && z < S + 62) return 0;
    return wander(r, -3.5, 3.5);
  } };
}
// --- Bonbon : sucettes géantes, rivière de chocolat, biscuits flottants ---
function extBonbon(M, S) {
  const th = THEMES.bonbon, P = (a, b, c, d, e, o) => xplat(th, a, b, c, d, e, o);
  const pops = [], xs = [-2.6, 2.2, -1.8, 2.6, -2.4, 1.6, -2.6, 0], ys = [0.3, 0.7, 1.1, 1.5, 1.5, 1.1, 0.7, 0.3], cc = [[0xff4fa6, 0xffffff], [0x2ee6ff, 0xffffff], [0xffd23f, 0xff6fbf], [0x8aff4a, 0xffffff], [0xb06cff, 0xffe066], [0xff9a2e, 0xffffff], [0xff4fa6, 0x2ee6ff], [0x2ee6ff, 0xff6fbf]];
  for (let i = 0; i < 8; i++) { lollipop(xs[i], S + 3 + i * 4.3, 2.15, ys[i], cc[i][0], cc[i][1]); pops.push({ x: xs[i], z: S + 3 + i * 4.3 }); }
  P(-6, 6, S + 36.6, S + 44, 0, { rail: true });
  { const riv = water(S + 44, S + 72, -1.4, 0x3d1606, 1); riv.material = new T.MeshBasicMaterial({ color: 0x4a1c08 });
    for (let i = 0; i < 14; i++) { const sw = new T.Mesh(new T.TorusGeometry(0.9 + (i % 3) * 0.5, 0.12, 6, 24), new T.MeshBasicMaterial({ color: 0x8a4a22 })); sw.rotation.x = -Math.PI / 2; sw.scale.y = 0.6; sw.position.set(((i * 53) % 24) - 12, -1.38, S + 45 + ((i * 37) % 26)); world.add(sw); } }
  const bisc = [mover(0, 4.8, S + 46, S + 50.5, 0, 2.2, 0.9, 0, 0xd9a066), mover(0, 4.8, S + 52.3, S + 56.8, 0, 2.2, -1.0, 1.5, 0xd9a066), mover(0, 4.8, S + 58.6, S + 63.1, 0, 2.2, 1.1, 3, 0xd9a066), mover(0, 4.8, S + 64.9, S + 70.2, 0, 2.2, -0.9, 4.5, 0xd9a066)];
  P(-6, 6, S + 72, S + 110, 0, { rail: true });
  block(S + 80, 0, 3.2, 1.5, 0, { c: 0xfff3f8 }); block(S + 87, 0, 3.2, 1.8, 2, { c: 0xfff3f8 }); ballZone(S + 97, S + 89, -4.8, 4.8, 1.6);
  finishZ = S + 100; caneArch(S + 100, 0);
  cp(S - 4); cp(S + 37); cp(S + 73);
  M.ext = { S, finTop: 0, end: S + 110, bot(r) {
    const z = r.pos.z;
    if (z < S + 36) { const n = pops.find(q => q.z > z + 0.8); return n ? n.x : 0; }
    if (z > S + 42 && z < S + 72) return moverBot(r, bisc, S + 44);
    return wander(r, -3.5, 3.5);
  } };
}
// --- Nuit : étoiles qui clignotent, pont de lune, trampolines, portail lumineux ---
function extNuit(M, S) {
  const rows = [];
  for (let i = 0; i < 6; i++) { const z = S + 3.2 + i * 4.0, s = [-3.4, 0, 3.4].map((x, j) => ({ x, g: (i + j) % 2 })); s.forEach(q => starPad(q.x, z, 0, q.g)); rows.push({ z, s }); }
  const curve = [];
  for (let k = 0; k < 5; k++) { const a = S + 27 + k * 2.1, c = 2.2 * Math.sin(k / 4 * Math.PI); nplat(c - 1.7, c + 1.7, a, a + 2.3, 0); curve.push([a, a + 2.3, c]); }
  mushroomDisc(0, S + 43, 5.6, 0, 0x8a6bff); sweeper(S + 43, 1.8, 0, 5.2);
  for (let k = 0; k < 5; k++) { const a = S + 48.4 + k * 2.1, c = -2.2 * Math.sin(k / 4 * Math.PI); nplat(c - 1.7, c + 1.7, a, a + 2.3, 0); curve.push([a, a + 2.3, c]); }
  nplat(-6, 6, S + 59, S + 79, 0, { rail: true }); ballZone(S + 77, S + 60, -4.8, 4.8, 1.6);
  [-4, 0, 4].forEach(x => nplat(x - 1.3, x + 1.3, S + 79, S + 81.5, 0.2, { kind: 'pad' }));
  nplat(-6, 6, S + 84, S + 110, 3, { rail: true });
  finishZ = S + 100; portalArch(S + 100, 3);
  cp(S - 4); cp(S + 59.5); cp(S + 85, -3, 3, 3);
  M.ext = { S, finTop: 3, end: S + 110, bot(r) {
    const z = r.pos.z;
    if (z < S + 26) {
      if (!r.grounded) return r.tx;
      const nx = rows.find(w => w.z - 1.6 > z + 0.2); if (!nx) return 0;
      const ok = nx.s.filter(s => starOn(s.g) && starLeft(s.g) > 1.0);
      const gp = r.gp && blinks.find(b => b.p === r.gp), safeHere = !gp || starLeft(gp.gr) > 0.6;
      const near = l => l.reduce((a, b) => Math.abs(b.x - r.pos.x) < Math.abs(a.x - r.pos.x) ? b : a).x;
      if (ok.length) return near(ok);
      if (safeHere) { r.extHold = true; r.holdZ = gp ? (gp.p.z0 + gp.p.z1) / 2 : null; return gp ? (gp.p.x0 + gp.p.x1) / 2 : r.pos.x; }
      return near(nx.s);
    }
    if (z < S + 59) { if (z > S + 37.6 && z < S + 48.4) return wander(r, -3, 3); const sg = curve.find(q => z + 1.2 < q[1]) || curve[curve.length - 1]; return sg[2]; }
    if (z > S + 72 && z < S + 82) return nearest([-4, 0, 4], r.tx);
    return wander(r, -3.5, 3.5);
  } };
}
function moverBot(r, list, dockEnd) {
  const z = r.pos.z, nxt = list.find(m => m.z0 > z + 0.3);
  if (!nxt) return r.pos.x;
  const edge = nxt.z0 - z, lead = nxt.cx + nxt.vx * 0.35;
  if (edge < 2.6 && Math.abs(lead - r.pos.x) > 1.1 && r.grounded) { r.extHold = true; if (r.gp && r.gp.mov) { r.holdZ = (r.gp.z0 + r.gp.z1) / 2; return r.gp.cx; } }
  return lead;
}
function extBot(r) { return MAP.ext.bot(r); }
const extNoJump = z => MAP.ext && false;
/* ---- pièces dorées (suite de la Tour Dorée) : marbre et or, toujours visibles ---- */
function gplat(x0, x1, z0, z1, top, o) {
  o = o || {}; const p = plat(x0, x1, z0, z1, top, 0xfff4e0, {});
  const geo = new T.BoxGeometry(x1 - x0, 1.2, z1 - z0); geo.translate((x0 + x1) / 2, top - 0.6, (z0 + z1) / 2); worldUV(geo, 6);
  world.add(new T.Mesh(geo, floorMat('marbre')));
  const under = new T.Mesh(new T.BoxGeometry(x1 - x0 - 0.6, 0.6, z1 - z0 - 0.6), PM(0xe0a020)); under.position.set((x0 + x1) / 2, top - 1.45, (z0 + z1) / 2); world.add(under);
  if (o.rail) {
    p.rail = true;
    [x0, x1].forEach(x => {
      const bar = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, z1 - z0, 10), PM(0xffd23f, 90)); bar.rotation.x = Math.PI / 2; bar.position.set(x, top + 0.85, (z0 + z1) / 2); world.add(bar);
      for (let z = z0 + 0.5; z <= z1; z += 3) { const post = new T.Mesh(new T.CylinderGeometry(0.09, 0.11, 0.9, 8), PM(0xffd23f, 90)); post.position.set(x, top + 0.42, z); world.add(post); }
    });
  }
  return p;
}
function gdisc(x, z, r, top) {
  const p = discPlat(x, z, r, top, 0xfff4e0);
  const geo = new T.CylinderGeometry(r, r, 0.9, 40); geo.translate(x, top - 0.45, z); worldUV(geo, 6); world.add(new T.Mesh(geo, floorMat('marbre')));
  const rim = new T.Mesh(new T.TorusGeometry(r, 0.14, 8, 40), PM(0xffd23f, 90)); rim.rotation.x = Math.PI / 2; rim.position.set(x, top - 0.02, z); world.add(rim);
  const stem = new T.Mesh(new T.CylinderGeometry(r * 0.35, r * 0.5, 14, 16), PM(0xffe9a0)); stem.position.set(x, top - 7.9, z); world.add(stem);
  return p;
}
function goldArch(z, top) {
  const gm = PM(0xffd23f, 90);
  [-5.6, 5.6].forEach(x => { const c = new T.Mesh(new T.CylinderGeometry(0.42, 0.5, 6.6, 14), gm); c.position.set(x, top + 3.3, z); world.add(c); const b = new T.Mesh(new T.SphereGeometry(0.62, 16, 12), PM(0xff4fa6, 70)); b.position.set(x, top + 6.9, z); world.add(b); });
  const bar = new T.Mesh(new T.TorusGeometry(5.6, 0.36, 10, 40, Math.PI), gm); bar.position.set(0, top + 6.6, z); world.add(bar);
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const t = new T.Mesh(new T.BoxGeometry(0.92, 0.05, 0.92), PM((i + k) % 2 ? 0x1b1b2f : 0xffffff)); t.position.set(-5.06 + i * 0.92, top + 0.03, z + 0.46 + k * 0.92); world.add(t); }
}
/* ---- pièces de la map de nuit : dalles bleu nuit, rambardes néon, lanternes, champignons lumineux ---- */
const glowMats = {};
const GM = (c, k) => glowMats[c + '_' + k] || (glowMats[c + '_' + k] = new T.MeshPhongMaterial({ color: new T.Color(c).convertSRGBToLinear(), emissive: new T.Color(c).convertSRGBToLinear().multiplyScalar(k == null ? 0.6 : k), shininess: 80 }));
function nplat(x0, x1, z0, z1, top, o) {
  o = o || {};
  const p = plat(x0, x1, z0, z1, top, 0x33377a, { kind: o.kind });
  if (p.mesh) { const g = p.mesh.geometry.clone(); g.translate(p.mesh.position.x, p.mesh.position.y, p.mesh.position.z); worldUV(g, 6); p.mesh.geometry = g; p.mesh.position.set(0, 0, 0); p.mesh.material = floorMat('nuit'); }
  if (o.rail) {
    p.rail = true;
    [x0, x1].forEach(x => {
      const tube = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, z1 - z0, 8), GM(0xb06cff, 0.9)); tube.rotation.x = Math.PI / 2; tube.position.set(x, top + 0.75, (z0 + z1) / 2); world.add(tube);
      const edge = new T.Mesh(new T.BoxGeometry(0.16, 0.08, z1 - z0), GM(0x5fe8ff, 1)); edge.position.set(x + (x < 0 ? 0.1 : -0.1), top + 0.04, (z0 + z1) / 2); world.add(edge);
      for (let z = z0 + 1; z < z1; z += 6) {
        const post = new T.Mesh(new T.CylinderGeometry(0.07, 0.09, 1.6, 8), PM(0x2a2050)); post.position.set(x, top + 0.8, z); world.add(post);
        const lamp = new T.Mesh(new T.SphereGeometry(0.24, 14, 10), GM(0xffc86a, 1)); lamp.position.set(x, top + 1.7, z); world.add(lamp);
        const glow = new T.Mesh(new T.SphereGeometry(0.5, 12, 8), new T.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.22, depthWrite: false })); glow.position.copy(lamp.position); world.add(glow);
      }
    });
  }
  return p;
}
function mushroomDisc(x, z, r, top, c) {
  const p = discPlat(x, z, r, top, c); if (p.mesh) p.mesh.visible = false;
  const g = new T.Group(); g.position.set(x, top, z); world.add(g);
  const cap = new T.Mesh(new T.CylinderGeometry(r, r * 0.92, 0.5, 32), GM(c, 0.35)); cap.position.y = -0.25; g.add(cap);
  const dome = new T.Mesh(new T.SphereGeometry(r, 32, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), GM(c, 0.35)); dome.scale.y = 0.45; dome.position.y = -0.5; g.add(dome);
  const top2 = new T.Mesh(new T.CircleGeometry(r * 0.98, 32), GM(c, 0.45)); top2.rotation.x = -Math.PI / 2; top2.position.y = 0.005; g.add(top2);
  const R = rng(Math.round(x * 13 + z * 7));
  for (let k = 0; k < 6; k++) { const a = R() * 6.28, d = R() * r * 0.7; const dot = new T.Mesh(new T.CircleGeometry(0.18 + R() * 0.16, 14), GM(0xffffff, 0.5)); dot.rotation.x = -Math.PI / 2; dot.position.set(Math.cos(a) * d, 0.012, Math.sin(a) * d); g.add(dot); }
  const stem = new T.Mesh(new T.CylinderGeometry(r * 0.28, r * 0.36, 9, 16), GM(0xf4e8d0, 0.25)); stem.position.y = -5; g.add(stem);
  return p;
}
/* ---- L'Atelier du Père Glouton : tapis roulants, canons à cadeaux, pont de glace, presses à emballer, saut dans la hotte ---- */
const ATL_LANES = [-4, 0, 4];
const atlLift = u => { u = ((u % 3) + 3) % 3; return u < 0.7 ? 0.15 : u < 1.7 ? 0.15 + 3.05 * (u - 0.7) : u < 2.7 ? 3.2 : 3.2 - 3.05 * (u - 2.7) / 0.3; };
let atlChevGeo = null;
function atlConveyor(x0, x1, z0, z1, top, conv, col, rail) {
  const p = plat(x0, x1, z0, z1, top, col || 0x4a4f6a, { rail: !!rail }); p.conv = conv;
  if (!atlChevGeo) { const s = new T.Shape(); s.moveTo(-0.7, 0); s.lineTo(0, 0.55); s.lineTo(0.7, 0); s.lineTo(0.7, -0.3); s.lineTo(0, 0.25); s.lineTo(-0.7, -0.3); s.closePath(); atlChevGeo = new T.ShapeGeometry(s); }
  const mat = GM(conv > 0 ? 0x8aff4a : 0xffd23f, 0.7), list = [], cx = (x0 + x1) / 2, cols = x1 - x0 > 6 ? [cx - 3, cx, cx + 3] : [cx];
  for (let z = 0; z < z1 - z0 - 0.6; z += 2.5) cols.forEach(x => { const m = new T.Mesh(atlChevGeo, mat); m.rotation.x = -Math.PI / 2; if (conv > 0) m.rotation.z = Math.PI; m.position.set(x, top + 0.02, z0 + z); world.add(m); list.push({ m, z }); });
  p.chev = list; return p;
}
function atlPress(x, z, top, ph, c) {
  const g = new T.Group(); world.add(g);
  const bx = rbox(3.2, 2.2, 2.4, 0.18, PM(c, 70)); bx.position.y = 1.1; g.add(bx);
  const rb1 = new T.Mesh(new T.BoxGeometry(3.26, 2.26, 0.4), PM(0xffd23f, 90)); rb1.position.y = 1.1; g.add(rb1);
  const rb2 = new T.Mesh(new T.BoxGeometry(0.4, 2.26, 2.46), PM(0xffd23f, 90)); rb2.position.y = 1.1; g.add(rb2);
  const bow = new T.Mesh(new T.TorusGeometry(0.45, 0.16, 8, 18), PM(0xffd23f, 90)); bow.position.y = 2.4; g.add(bow);
  const rod = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 7, 10), PM(0x8a8fa8, 90)); rod.position.y = 5.6; g.add(rod);
  g.position.set(x, top + 3.2, z);
  return { x, z, top, ph, g, lift: 3.2 };
}
function atelierBuild(M) {
  M.presses = []; M.convs = [];
  plat(-6, 6, -9, 14, 0, 0xd6e8ff, { rail: true });
  // 1. tapis roulants : les côtés reculent, le milieu avance (mais deux barres tournent au milieu)
  M.convs.push(atlConveyor(-6, -2, 14, 56, 0, -1.7), atlConveyor(-2, 2, 14, 56, 0, 2.2, 0x3a6a4a), atlConveyor(2, 6, 14, 56, 0, -1.7)); [-6, 6].forEach(x => box(0.3, 0.35, 42, 0xffd23f, x, 0.12, 35));
  sweeper(28, 1.5, 0, 5.8); sweeper(44, -1.7, 0, 5.8);
  // 2. canons à cadeaux : les paquets dévalent la piste
  plat(-6, 6, 56, 104, 0, 0xd6e8ff, { rail: true }); ballZone(103, 57, -4.8, 4.8, 1.1);
  // 3. pont de glace (on glisse !) avec deux barres qui tournent
  plat(-6, 6, 104, 109, 0, 0xd6e8ff, { rail: true });
  const ice = plat(-3.6, 3.6, 109, 149, 0, 0x9fe4ff); ice.ice = true; if (ice.mesh) { ice.mesh.material = new T.MeshPhongMaterial({ color: new T.Color(0x9fe4ff).convertSRGBToLinear(), emissive: new T.Color(0x2a6a8a).convertSRGBToLinear(), shininess: 140, specular: 0xffffff, transparent: true, opacity: 0.92 }); }
  sweeper(124, 1.0, 0, 3.8); sweeper(140, -0.85, 0, 3.8);
  // 4. presses à emballer : trois couloirs, rythmes décalés
  plat(-6, 6, 149, 196, 0, 0xd6e8ff, { rail: true });
  M.rows = [160, 169, 178, 187];
  M.rows.forEach((z, i) => ATL_LANES.forEach((x, j) => M.presses.push(atlPress(x, z, 0, i * 1.0 + j * 1.0, [0xe23b3b, 0x2ea84a, 0x3f7bff][(i + j) % 3]))));
  // 5. cheminées-trampolines vers l'étage
  ATL_LANES.forEach(x => plat(x - 1.3, x + 1.3, 196, 198.5, 0.2, 0xe23b3b, { kind: 'pad' }));
  plat(-6, 6, 201, 210, 3, 0xd6e8ff, { rail: true });
  // 6. dernier tapis qui recule + cadeaux qui roulent
  M.convs.push(atlConveyor(-6, 6, 210, 252, 3, -1.6, 0, true)); ballZone(251, 211, -4.8, 4.8, 1.5, 3);
  // 7. fin : on saute dans la hotte géante
  plat(-6, 6, 252, 261, 3, 0xd6e8ff, { rail: true });
  plat(-6, 6, 261, 264, 4.2, 0xffffff, { rail: true });
  plat(-5, 5, 264, 276, 2.4, 0xb3202a, { rail: true });
  finishZ = 265.5;
  if (VIS) atlSack(270, 2.4);
  caneArch(264.6, 4.2);
  cp(-6); cp(15); cp(57); cp(105, -1, 1); cp(150); cp(202, -3, 3, 3); cp(253, -3, 3, 3);
  if (VIS) for (const p of plats) { // relief : socles de glace sous la piste, congères sur les bords
    if (p.hex || p.kind === 'pad' || p.mov) continue;
    const w = p.x1 - p.x0, d = p.z1 - p.z0, cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2, u = new T.Mesh(new T.BoxGeometry(w - 0.4, 2.6, d - 0.4), PM(p.ice ? 0x5aa8e0 : 0x8fb8e8, 30)); u.position.set(cx, p.top - 2.3, cz); world.add(u);
    const t = new T.Mesh(new T.ConeGeometry(Math.min(w, d) * 0.35, 3.2, 6), PM(0x6a9ad0, 30)); t.rotation.x = Math.PI; t.position.set(cx, p.top - 5.2, cz); world.add(t);
    if (p.ice && p.mesh) { // vraie glace : dalle translucide veinée, fissures, givre sur les bords et stalactites
      p.mesh.material = iceMat();
      const cap = rbox(w + 0.18, 0.16, d + 0.18, 0.07, iceMat()); cap.position.set(cx, p.top + 0.012, cz); world.add(cap);
      const R = rng(Math.round((p.x0 + 7) * 29 + (p.z0 + 3) * 43));
      for (let k = 0; k < 14; k++) { const crack = new T.Mesh(new T.BoxGeometry(0.045 + R() * 0.035, 0.018, 0.7 + R() * 2.6), k % 3 ? GM(0xeaffff, 0.65) : GM(0x9fe8ff, 0.8)); crack.position.set(cx + (R() - 0.5) * (w - 0.9), p.top + 0.10, cz + (R() - 0.5) * (d - 0.9)); crack.rotation.y = (R() - 0.5) * 2.4; world.add(crack); }
      for (const sd of [-1, 1]) for (let z = p.z0 + 2; z < p.z1 - 1; z += 5) { const frost = new T.Mesh(new T.SphereGeometry(0.30 + R() * 0.22, 10, 7), snowMat()); frost.scale.set(1.7, 0.30, 0.8); frost.position.set(sd < 0 ? p.x0 - 0.04 : p.x1 + 0.04, p.top + 0.055, z + (R() - 0.5)); world.add(frost); }
      for (const sd of [-1, 1]) for (let z = p.z0 + 4; z < p.z1 - 2; z += 9) { const ic = new T.Mesh(new T.ConeGeometry(0.13 + R() * 0.07, 0.7 + R() * 0.8, 7), iceMat()); ic.rotation.x = Math.PI; ic.position.set(sd < 0 ? p.x0 + 0.28 : p.x1 - 0.28, p.top - 0.9, z + (R() - 0.5)); world.add(ic); }
      for (let k = 0; k < 8; k++) { const sparkle = new T.Mesh(new T.SphereGeometry(0.055 + R() * 0.05, 6, 5), GM(0xffffff, 1)); sparkle.position.set(cx + (R() - 0.5) * (w - 1), p.top + 0.13, cz + (R() - 0.5) * (d - 1)); world.add(sparkle); }
    }
    if (!p.conv && !p.ice && p.mesh) { // vraie neige : surface arrondie, bosses, congères et stalactites de glace
      p.mesh.material = snowMat();
      const cap = rbox(w + 0.22, 0.20, d + 0.22, 0.10, snowMat()); cap.position.set(cx, p.top + 0.015, cz); world.add(cap);
      const R = rng(Math.round((p.x0 + 19) * 37 + (p.z0 + 11) * 53));
      const bn = 2 + (w * d > 70 ? 2 : 0);
      for (let k = 0; k < bn; k++) { const sx = cx + (R() - 0.5) * (w - 1.2), sz = cz + (R() - 0.5) * (d - 1.2), s = 0.34 + R() * 0.42; const b = new T.Mesh(new T.SphereGeometry(s, 12, 8), snowMat()); b.scale.y = 0.48; b.position.set(sx, p.top + 0.12, sz); world.add(b); }
      if (d > 9) for (const sd of [-1, 1]) for (let z = p.z0 + 2.5; z < p.z1 - 1.5; z += 6.5) { const drift = new T.Mesh(new T.SphereGeometry(0.68 + R() * 0.34, 12, 8), snowMat()); drift.scale.set(1.9, 0.46, 1.0); drift.position.set(sd < 0 ? p.x0 - 0.12 : p.x1 + 0.12, p.top + 0.05, z + (R() - 0.5)); world.add(drift); }
      if (((p.z0 | 0) % 3) === 0) for (const sd of [-1, 1]) { const ic = new T.Mesh(new T.ConeGeometry(0.16, 0.9 + R() * 0.7, 7), PM(0xbfe8ff, 60)); ic.rotation.x = Math.PI; ic.position.set(sd < 0 ? p.x0 + 0.35 : p.x1 - 0.35, p.top - 1.0, p.z0 + 1.2 + R() * Math.max(1, d - 2.4)); world.add(ic); }
    }
  }
}
function atlSack(z, top) { // hotte géante : sac rouge ouvert, bord de fourrure, corde dorée
  const s = new T.Mesh(new T.CylinderGeometry(6.4, 5.4, 6, 28, 1, true), new T.MeshPhongMaterial({ color: new T.Color(0xc8202e).convertSRGBToLinear(), shininess: 30, side: T.DoubleSide })); s.position.set(0, top - 1.2, z); world.add(s);
  const fur = new T.Mesh(new T.TorusGeometry(6.4, 0.55, 10, 36), PM(0xffffff, 10)); fur.rotation.x = Math.PI / 2; fur.position.set(0, top + 1.8, z); world.add(fur);
  const rope = new T.Mesh(new T.TorusGeometry(6.1, 0.16, 8, 36), PM(0xffd23f, 90)); rope.rotation.x = Math.PI / 2; rope.position.set(0, top + 0.9, z); world.add(rope);
  const bot = new T.Mesh(new T.CircleGeometry(5.4, 28), PM(0x7a1018)); bot.rotation.x = -Math.PI / 2; bot.position.set(0, top - 4.1, z); world.add(bot);
}
function atelierTick() {
  const M = MAP; if (!M || !M.presses) return;
  for (const q of M.presses) { q.lift = atlLift(time * 1.0 + q.ph); q.g.position.y = q.top + q.lift; }
  for (const p of M.convs) if (p.chev) { const L = Math.floor((p.z1 - p.z0 - 0.6) / 2.5 + 1) * 2.5; for (const c of p.chev) { const z = ((c.z + p.conv * time) % L + L) % L; c.m.position.z = p.z0 + 0.3 + z; c.m.visible = z < p.z1 - p.z0 - 0.6; } }
}
function atelierHit(r) {
  const M = MAP; if (!M || !M.presses || r.inv > 0) return;
  for (const q of M.presses) {
    if (q.lift > 1.5 || Math.abs(r.pos.x - q.x) > 1.9 || Math.abs(r.pos.z - q.z) > 1.55 || Math.abs(r.pos.y - q.top) > 1.2) continue;
    r.pos.z = q.z - 1.6; r.vel.set((Math.sign(r.pos.x - q.x) || 1) * 2, 5, -8); r.stun = 0.7; r.inv = 0.6; r.grounded = false;
    if (r === me) { buzz(35); sfx('punch'); }
    return;
  }
}
function atelierBot(M, r) {
  const z = r.pos.z;
  if (z > 10 && z < 56) return r.react > 0.55 ? 0 : (r.miss ? 4 : -4);
  if (z >= 100 && z < 150) return 0;
  if (z >= 152 && z < 190) {
    const rows = M.rows, rz = rows.find(v => v + 1.6 > z); if (rz == null) return wander(r, -4, 4);
    const eta = Math.max(0, (rz - 1.6 - z) / 5.6), ok = ATL_LANES.filter(x => { const t = time + eta, ph = M.presses.find(q => q.z === rz && q.x === x).ph; return atlLift(t + ph) > 1.9 && atlLift(t + ph + 0.7) > 1.9; });
    if (ok.length) return nearest(ok, r.pos.x);
    if (rz - z < 3.6 && r.grounded) { r.extHold = true; r.holdZ = rz - 4; }
    return nearest(ATL_LANES, r.tx);
  }
  if (z >= 190 && z < 200) return nearest(ATL_LANES, r.tx) + (r.miss ? 1.8 : 0);
  if (z >= 250) return 0;
  return wander(r, -4, 4);
}
/* ---- Le Volcan Pétillant : pierres qui montent et descendent, geysers, montée du cratère, crête aux rochers de lave, bouche du volcan ---- */
const VLC_LANES = [-4, 0, 4];
const vlcGey = t => ((t % 3) + 3) % 3; // 0..3 : jaillit de 2.0 à 2.8, gargouille avant
const vlcOn = (t, ph) => { const u = vlcGey(t + ph); return u > 1.9 && u < 2.9; };
function vlcStones(M, z0, top, rows, seed) {
  for (let i = 0; i < rows; i++) VLC_LANES.forEach((x, j) => {
    const zz = z0 + i * 5.4, p = plat(x - 1.6, x + 1.6, zz, zz + 3.2, top, [0x6a4a5a, 0x7a5060, 0x5a4058][(i + j) % 3]);
    p.vert = { base: top, ph: seed + i * 0.8 + j * 2.1 };
    if (p.mesh) { const s = new T.Mesh(new T.CylinderGeometry(1.5, 0.9, 3.4, 7), PM(0x3a2a34, 20)); s.position.y = -2.1; p.mesh.add(s); const g = new T.Mesh(new T.BoxGeometry(3.25, 0.12, 3.25), GM(0xff7a1a, 0.9)); g.position.y = -0.45; p.mesh.add(g); }
    M.verts.push(p);
  });
}
function volcanBuild(M) {
  M.verts = []; M.geys = [];
  plat(-6, 6, -9, 14, 0, 0x7a5a6a, { rail: true });
  vlcStones(M, 15, 0, 12, 0);                                   // 1. pierres flottantes qui montent et descendent
  plat(-6, 6, 78, 150, 0, 0x7a5a6a, { rail: true }); ballZone(149, 79, -4.8, 4.8, 1.5); // 2. champ de geysers (et rochers)
  M.geyRows = [88, 96, 104, 112, 120, 128, 136, 144];
  M.geyRows.forEach((z, i) => VLC_LANES.forEach((x, j) => {
    const ph = (i * 1.1 + j * 0.9) % 3, g = new T.Group(); g.position.set(x, 0, z); world.add(g);
    const ring = new T.Mesh(new T.TorusGeometry(1.15, 0.28, 8, 20), PM(0x3a2a34, 20)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.1; g.add(ring);
    const hole = new T.Mesh(new T.CircleGeometry(1.0, 20), GM(0xff5a1a, 1)); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.04; g.add(hole);
    const col = new T.Group(); g.add(col); // jet de lave : enveloppe rouge, cœur jaune incandescent
    const sk = new T.Mesh(new T.CylinderGeometry(0.6, 0.95, 1, 12, 1, true), new T.MeshBasicMaterial({ color: 0xff2a00, transparent: true, opacity: 0.92, fog: false })); sk.position.y = 0.5; col.add(sk);
    const core = new T.Mesh(new T.CylinderGeometry(0.3, 0.5, 1, 10, 1, true), new T.MeshBasicMaterial({ color: 0xffd23f, fog: false })); core.position.y = 0.5; col.add(core);
    const drops = []; for (let k = 0; k < 4; k++) { const d = new T.Mesh(new T.SphereGeometry(0.28 - k * 0.03, 8, 6), new T.MeshBasicMaterial({ color: k % 2 ? 0xff4a0a : 0xffb020, fog: false })); d.visible = false; g.add(d); drops.push(d); }
    M.geys.push({ x, z, ph, col, drops, row: i });
  }));
  for (let k = 0; k < 10; k++) plat(-4.5, 4.5, 150 + k * 3, 153 + k * 3, 0.3 * (k + 1), [0x7a5a6a, 0x6e5060][k % 2], { rail: true }); // 3. montée du cratère
  plat(-3, 3, 180, 250, 3, 0x6a4a5a, { rail: true }); ballZone(249, 181, -2.4, 2.4, 0.6, 3); // 4. crête : rochers de lave qui dévalent
  plat(-6, 6, 250, 254, 3, 0x7a5a6a, { rail: true });
  vlcStones(M, 255, 3, 8, 1.3);                                 // 5. dernières pierres, au bord du cratère
  plat(-6, 6, 297, 322, 3, 0x7a5a6a, { rail: true });           // 6. fin : la bouche du volcan
  finishZ = 312; if (VIS) vlcArch(312, 3);
  cp(-6); cp(79); cp(151, -2, 2, 0.3); cp(181, -2, 2, 3); cp(251, -3, 3, 3); cp(298, -3, 3, 3);
  if (VIS) for (const p of plats) { // relief : piliers de basalte sous la piste
    if (p.hex || p.vert || p.kind === 'pad' || p.mov) continue;
    const w = p.x1 - p.x0, d = p.z1 - p.z0, cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2, u = new T.Mesh(new T.BoxGeometry(w - 0.4, 3, d - 0.4), PM(0x4a3440, 25)); u.position.set(cx, p.top - 2.5, cz); world.add(u);
    const c = new T.Mesh(new T.ConeGeometry(Math.min(w, d) * 0.4, 4, 6), PM(0x3a2a34, 25)); c.rotation.x = Math.PI; c.position.set(cx, p.top - 6, cz); world.add(c);
    if (p.mesh) { // pierre volcanique : basalte sombre, fissures de lave et blocs irréguliers
      p.mesh.material = basaltMat();
      const cap = rbox(w + 0.16, 0.18, d + 0.16, 0.06, basaltMat()); cap.position.set(cx, p.top + 0.012, cz); world.add(cap);
      const R = rng(Math.round((p.x0 + 31) * 41 + (p.z0 + 17) * 67));
      for (let k = 0; k < 6; k++) { const crack = new T.Mesh(new T.BoxGeometry(0.12 + R() * 0.08, 0.035, 1.0 + R() * 2.4), GM(k % 2 ? 0xff6a1a : 0xffd23f, 1)); crack.position.set(cx + (R() - 0.5) * (w - 1.2), p.top + 0.14, cz + (R() - 0.5) * (d - 1.2)); crack.rotation.y = (R() - 0.5) * 1.6; world.add(crack); }
      for (let k = 0; k < 6; k++) { const sd = k % 2 ? 1 : -1, rock = new T.Mesh(new T.DodecahedronGeometry(0.28 + R() * 0.30, 0), PM(k % 3 ? 0x2d2028 : 0x4a3440, 14)); rock.position.set(sd < 0 ? p.x0 + 0.22 : p.x1 - 0.22, p.top + 0.12, p.z0 + 0.8 + R() * Math.max(1, d - 1.6)); rock.rotation.set(R() * 3, R() * 3, R() * 3); world.add(rock); }
      for (const sd of [-1, 1]) { const seam = new T.Mesh(new T.BoxGeometry(0.06, 0.03, d * (0.35 + R() * 0.25)), GM(0xff5a1a, 1)); seam.position.set(sd < 0 ? p.x0 + 0.10 : p.x1 - 0.10, p.top + 0.13, cz + (R() - 0.5) * d * 0.25); world.add(seam); }
      if (R() < 0.55) { const ember = new T.Mesh(new T.SphereGeometry(0.12 + R() * 0.10, 8, 6), GM(0xffb020, 1)); ember.position.set(cx + (R() - 0.5) * w, p.top + 0.16, cz + (R() - 0.5) * d); world.add(ember); }
    }
  }
}
function vlcArch(z, top) { // bouche du volcan : deux cônes de roche, anneau de lave, drapeau à damier
  [-7, 7].forEach(x => { const c = new T.Mesh(new T.ConeGeometry(2.6, 10, 9), PM(0x4a3440, 25)); c.position.set(x, top + 5, z); world.add(c); const l = new T.Mesh(new T.ConeGeometry(1.0, 1.6, 9), GM(0xff7a1a, 1)); l.position.set(x, top + 9.6, z); world.add(l); });
  const ring = new T.Mesh(new T.TorusGeometry(6.6, 0.9, 10, 32, Math.PI), PM(0x5a3a44, 25)); ring.position.set(0, top + 6.5, z); world.add(ring);
  const lava = new T.Mesh(new T.TorusGeometry(6.6, 0.35, 8, 32, Math.PI), GM(0xff6a1a, 1)); lava.position.set(0, top + 6.5, z - 0.75); world.add(lava);
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const t = new T.Mesh(new T.BoxGeometry(1, 0.05, 1), PM((i + k) % 2 ? 0x2a1a20 : 0xffd23f)); t.position.set(-5.5 + i, top + 0.03, z + 0.5 + k); world.add(t); }
}
function volcanTick() {
  const M = MAP; if (!M || !M.verts) return;
  for (const p of M.verts) { p.top = p.vert.base + 0.6 * (1 - Math.cos(time * 1.4 + p.vert.ph)); if (p.mesh) p.mesh.position.y = p.top - 0.5; }
  for (const g of M.geys) { const u = vlcGey(time + g.ph), h = u > 1.9 && u < 2.9 ? 6 : u > 1.3 && u <= 1.9 ? 0.3 + 0.25 * Math.sin(time * 30) : 0.05; g.col.scale.y = h; for (let k = 0; k < g.drops.length; k++) { const d = g.drops[k], on = h > 1, f = ((time * 1.3 + k * 0.25) % 1); d.visible = on || h > 0.2; if (d.visible) { const a = k * 1.7 + g.ph, hy = on ? 6.5 * Math.sin(f * Math.PI) + 0.3 : 0.25 + 0.2 * Math.abs(Math.sin(time * 9 + k)); d.position.set(Math.cos(a) * (on ? 0.6 + f * 1.2 : 0.5), hy, Math.sin(a) * (on ? 0.6 + f * 1.2 : 0.5)); } } }
}
function volcanHit(r) {
  const M = MAP; if (!M || !M.geys || r.inv > 0) return;
  for (const g of M.geys) {
    if (!vlcOn(time, g.ph) || Math.abs(r.pos.y) > 1.5 || Math.hypot(r.pos.x - g.x, r.pos.z - g.z) > 1.3) continue;
    r.vel.set((Math.sign(r.pos.x - g.x) || 1) * 2, 11, -5); r.stun = 0.7; r.inv = 0.7; r.grounded = false;
    if (r === me) { buzz(35); sfx('punch'); }
    return;
  }
}
function volcanBot(M, r) {
  const z = r.pos.z;
  if (z > 10 && z < 78) return nearest(VLC_LANES, r.tx);
  if (z >= 80 && z < 146) {
    const rz = M.geyRows.find(v => v + 1.4 > z); if (rz == null) return wander(r, -4, 4);
    const eta = Math.max(0, (rz - 1.4 - z) / 5.6), i = M.geyRows.indexOf(rz);
    const ok = VLC_LANES.filter(x => { const g = M.geys.find(q => q.row === i && q.x === x); return !vlcOn(time + eta, g.ph) && !vlcOn(time + eta + 0.6, g.ph); });
    const free = [-2, 2].concat(ok); return nearest(free, r.pos.x);
  }
  if (z >= 250 && z < 297) return nearest(VLC_LANES, r.tx);
  if (z >= 178 && z < 250) return wander(r, -2, 2);
  return wander(r, -3.5, 3.5);
}
/* ---- La Fête Foraine : stands, autos tamponneuses, tasses tournantes, trampolines près de la grande roue, toboggan géant sur le ventre ---- */
const FOR_LANES = [-4.6, 0, 4.6], FOR_CARS = [
  { cx: -3.4, cz: 53, ax: 3.2, az: 3.2, w: 0.85, v: 0.6, p: 0, c: 0xff4fa6 }, { cx: 3.4, cz: 55, ax: 3.2, az: 4, w: -0.75, v: 0.7, p: 1.4, c: 0x2a8fe0 }, { cx: 0, cz: 63, ax: 6, az: 2.2, w: 0.7, v: 1.1, p: 2.6, c: 0xffc62e },
  { cx: -3.2, cz: 71, ax: 3.4, az: 4, w: -0.9, v: 0.65, p: 0.8, c: 0x25c9c0 }, { cx: 3.6, cz: 73, ax: 3, az: 4.5, w: 0.8, v: 0.75, p: 3.7, c: 0xff8a2a }, { cx: 0, cz: 78, ax: 6, az: 1.8, w: -0.65, v: 1.2, p: 5, c: 0xe8303f }];
const forCar = (c, t) => ({ x: c.cx + c.ax * Math.sin(t * c.w + c.p), z: c.cz + c.az * Math.cos(t * c.v + c.p * 1.7) });
// profil du toboggan : départ doux, deux grosses pentes, puis un tremplin
const FS = { z0: 172, z1: 224, L: 47, H: 14.4 };
const forSlideY = z => { const u = z - FS.z0; if (u <= 0) return FS.H; if (u < FS.L) { const t = u / FS.L; return FS.H * (1 - t + 0.06 * Math.sin(4 * Math.PI * t)); } const k = (u - FS.L) / (FS.z1 - FS.z0 - FS.L); return k * k; };
const forGrade = z => (forSlideY(z - 0.1) - forSlideY(z + 0.1)) / 0.2;
const forTex = {};
function forMat(kind) { // sols : damier crème/caramel, piste sombre des autos tamponneuses
  if (forTex[kind]) return forTex[kind];
  const cv = document.createElement('canvas'), N = 256; cv.width = cv.height = N; const x = cv.getContext && cv.getContext('2d'); let map = null;
  if (x && x.fillRect) {
    const A = kind === 'auto' ? ['#3c3a5c', '#302d4c', '#5a5684'] : ['#ffe3b4', '#f0b878', '#d8955a'];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = A[(i + j) % 2]; x.fillRect(i * 128, j * 128, 128, 128); x.strokeStyle = A[2]; x.lineWidth = 3; x.strokeRect(i * 128, j * 128, 128, 128); x.fillStyle = 'rgba(255,255,255,0.10)'; x.fillRect(i * 128 + 8, j * 128 + 8, 112, 10); }
    map = new T.CanvasTexture(cv); map.encoding = T.sRGBEncoding; map.wrapS = map.wrapT = T.RepeatWrapping; map.anisotropy = 4;
  }
  return forTex[kind] = new T.MeshPhongMaterial({ color: map ? 0xffffff : 0xf0c890, map, shininess: kind === 'auto' ? 90 : 30, specular: 0x333333 });
}
let forSparkT = null;
function forSpark() { // étincelle ronde et douce
  if (forSparkT) return forSparkT;
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext && c.getContext('2d');
  if (x && x.createRadialGradient) { const g = x.createRadialGradient(16, 16, 1, 16, 16, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); }
  return forSparkT = new T.CanvasTexture(c);
}
function forMerge(from) { // regroupe le décor fixe par matière : beaucoup moins de travail pour le téléphone
  if (!T.BufferGeometryUtils) return; const G = new Map();
  world.children.slice(from).forEach(o => { if (!o.isMesh || !o.visible || o.isInstancedMesh || o.children.length || Array.isArray(o.material) || plats.some(p => p.mesh === o)) return; if (!G.has(o.material)) G.set(o.material, []); G.get(o.material).push(o); });
  G.forEach((L, mat) => {
    if (L.length < 2) return;
    const gs = L.map(o => { o.updateMatrix(); let g = o.geometry.clone(); g.applyMatrix4(o.matrix); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && !(k === 'uv' && mat.map)) g.deleteAttribute(k); if (g.index) g = g.toNonIndexed(); return g; });
    const m = T.BufferGeometryUtils.mergeBufferGeometries(gs, false); if (!m) return; L.forEach(o => world.remove(o)); world.add(new T.Mesh(m, mat));
  });
}
function forBulbs(M, x, y, z) { M.bulbs.push([x, y, z]); }
function fplat(M, x0, x1, z0, z1, top, o) { // quai de fête : damier, bandeau bleu à ampoules, rambardes jaunes
  o = o || {}; const p = plat(x0, x1, z0, z1, top, 0xffe3b4), w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  p.mesh.visible = false; if (o.rail) p.rail = true;
  const g = new T.BoxGeometry(w, 0.5, d); g.translate(cx, top - 0.25, cz); worldUV(g, 4); world.add(new T.Mesh(g, forMat(o.kind || 'sol')));
  const band = rbox(w + 0.5, 0.7, d + 0.1, 0.12, PM(0x2a8fe0, 70)); band.position.set(cx, top - 0.8, cz); world.add(band);
  const under = rbox(w - 0.8, 0.9, d - 0.8, 0.2, PM(0x6a2a86, 40)); under.position.set(cx, top - 1.5, cz); world.add(under);
  for (const sd of [-1, 1]) {
    const ex = sd < 0 ? x0 : x1; for (let z = z0 + 0.7; z < z1; z += 1.5) forBulbs(M, ex + sd * 0.3, top - 0.8, z);
    if (o.rail) {
      for (const h of [0.5, 1.0]) { const b = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, d, 8), PM(0xffc62e, 80)); b.rotation.x = Math.PI / 2; b.position.set(ex, top + h, cz); world.add(b); }
      for (let z = z0 + 0.3; z <= z1; z += 3.1) { const c = new T.Mesh(new T.CylinderGeometry(0.17, 0.2, 1.3, 10), PM(0xffc62e, 80)); c.position.set(ex, top + 0.6, z); world.add(c); }
    }
  }
  for (let x = x0 + 0.8; x < x1; x += 1.5) forBulbs(M, x, top - 0.8, z0 - 0.1);
  return p;
}
function forArch(M, z, top, half, c1, c2) { // arche à colonnes torsadées et ampoules
  [-half, half].forEach(x => {
    for (let k = 0; k < 8; k++) { const s = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 0.75, 16), PM(k % 2 ? 0xffc62e : c1, 70)); s.position.set(x, top + 0.38 + k * 0.75, z); world.add(s); }
    const b = new T.Mesh(new T.SphereGeometry(0.85, 18, 12), GM(0xffd98a, 0.75)); b.position.set(x, top + 6.7, z); world.add(b);
  });
  const S = new T.Shape(); S.absarc(0, 0, half + 0.5, 0, Math.PI, false); S.absarc(0, 0, half - 1.5, Math.PI, 0, true); S.closePath();
  const a = new T.Mesh(new T.ExtrudeGeometry(S, { depth: 0.7, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 1, curveSegments: 24 }), PM(c2, 70)); a.scale.y = 0.62; a.position.set(0, top + 6, z - 0.35); world.add(a);
  for (let i = 0; i <= 18; i++) { const t = i / 18 * Math.PI; for (const R of [half + 0.2, half - 1.2]) forBulbs(M, Math.cos(t) * R, top + 6 + Math.sin(t) * R * 0.62, z - 0.55); }
  const st = new T.Mesh(new T.ExtrudeGeometry(starShape(1.25, 0.55), { depth: 0.25, bevelEnabled: false }), GM(0xffd23f, 0.6)); st.position.set(0, top + 6 + (half - 0.5) * 0.62, z - 0.75); world.add(st);
}
function forSlideMesh(M) {
  const cols = [0xff3b4a, 0xff8a2a, 0xffd23f, 0x4fd05a, 0x25c9e0, 0x3f7bff, 0xa04fff], n = cols.length, W = 16, lw = W / n, NZ = 72, SEC = 6;
  const zs = []; for (let i = 0; i <= NZ; i++) zs.push(FS.z0 + (FS.z1 - FS.z0) * i / NZ);
  const ribbon = (pts, mat) => { // pts(z) -> liste de [x, dy] le long d'une section
    const m = pts.length, P = [], I = []; zs.forEach(z => { const y = forSlideY(z); pts.forEach(([x, dy]) => P.push(x, y + dy, z)); });
    for (let i = 0; i < NZ; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + 1, c = a + m, e = c + 1; I.push(a, c, b, b, c, e); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const o = new T.Mesh(g, mat); world.add(o); return o;
  };
  const glow = c => { const q = new T.Color(c).convertSRGBToLinear(); return new T.MeshPhongMaterial({ color: q, emissive: q.clone().multiplyScalar(0.27), shininess: 60, specular: 0x2a2a2a, side: T.DoubleSide }); };
  cols.forEach((c, i) => { const x0 = -W / 2 + i * lw, pts = []; for (let k = 0; k <= SEC; k++) { const t = k / SEC; pts.push([x0 + t * lw, 0.16 * Math.pow(Math.abs(t * 2 - 1), 4)]); } ribbon(pts, glow(c)); });
  for (const sd of [-1, 1]) { // bords gonflables roses et boudin lumineux
    const pts = []; for (let k = 0; k <= 8; k++) { const a = Math.PI * k / 8; pts.push([sd * (W / 2 + 0.55) - sd * 0.6 * Math.cos(a), 1.15 * Math.sin(a) + 0.02]); } ribbon(pts, glow(0xff5fb8));
    ribbon([[sd * (W / 2 + 1.15), 0.05], [sd * (W / 2 + 1.15), -1.1]], glow(0x2a8fe0));
    for (let i = 1; i < 40; i++) { const z = FS.z0 + (FS.z1 - FS.z0) * i / 40; forBulbs(M, sd * (W / 2 + 1.25), forSlideY(z) - 0.55, z); }
  }
  ribbon([[-W / 2 - 1.1, -1.1], [W / 2 + 1.1, -1.1]], new T.MeshPhongMaterial({ color: new T.Color(0x6a2a86).convertSRGBToLinear(), side: T.DoubleSide }));
}
function foraineBuild(M) {
  M.bulbs = []; M.cars = FOR_CARS.map(c => ({ ...c, x: c.cx, z: c.cz, g: null })); M.cups = []; M.fw = []; M.wheel = M.ride = null; M.cabs = [];
  fplat(M, -6, 6, -9, 14, 0, { rail: true }); forArch(M, 11, 0, 7.2, 0xff4fa6, 0x2a8fe0);
  fplat(M, -6, 6, 14, 46, 0, { rail: true }); block(21, 0, 3.4, 1.5, 0); block(29, 0, 3.4, 1.8, 2); sweeper(38, 1.7);   // 1. l'allée des stands
  fplat(M, -8, 8, 46, 84, 0, { rail: true, kind: 'auto' });                                                          // 2. les autos tamponneuses
  M.buns = [[-3.8, 62, 0], [4, 65, 0], [0, 70.5, 0], [0, 56, 0]].map(([x, z]) => ({ x, z, R: 1.15, y: 0, c: 0xff4fc0 }));
  [[-3.2, 87.3], [3.2, 87.3], [-6.3, 93.2], [0, 93.2], [6.3, 93.2], [-3.2, 99.1], [3.2, 99.1], [-6.3, 105], [0, 105], [6.3, 105]].forEach(([x, z], i) => { // 3. les tasses
    const p = discPlat(x, z, 2.9, 0, 0xff9ed2); p.mesh.visible = false; p.spin = (i % 2 ? -1 : 1) * (0.9 + (i % 3) * 0.25); M.cups.push({ p, a: i, c: [0xff7ab8, 0x5fd0ff, 0xffd23f, 0x7be08a, 0xb98aff][i % 5] });
  });
  M.cupRows = [[87.3, [-3.2, 3.2]], [93.2, [-6.3, 0, 6.3]], [99.1, [-3.2, 3.2]], [105, [-6.3, 0, 6.3]]];
  const pads = (z, top) => FOR_LANES.forEach((x, i) => plat(x - 1.7, x + 1.7, z, z + 2.6, top + 0.2, [0xff4fa6, 0x25c9e0, 0xffd23f][i], { kind: 'pad' }));
  fplat(M, -6.5, 6.5, 108.3, 124, 0, { rail: true }); sweeper(116, 1.8); pads(124, 0);                                 // 4. on grimpe à côté de la grande roue
  fplat(M, -6.5, 6.5, 128.6, 141, 4.8, { rail: true }); block(134.5, 0, 3.6, 1.7, 1, { y: 4.8 }); pads(141, 4.8);
  fplat(M, -6.5, 6.5, 145.6, 158, 9.6, { rail: true }); sweeper(151.5, -1.9, 9.6); pads(158, 9.6);
  fplat(M, -8, 8, 162.6, 172, 14.4, { rail: true }); forArch(M, 171.2, 14.4, 9, 0xe8303f, 0x7a3fd0);
  const sl = plat(-8, 8, FS.z0, FS.z1, 14.4, 0xffffff); sl.mesh.visible = false; sl.slope = forSlideY; forSlideMesh(M);  // 5. LE toboggan géant, sur le ventre
  M.slide = { z0: FS.z0, z1: FS.z1, y: forSlideY, grade: forGrade };
  [[-4.5, 187], [3.6, 189.5], [-0.2, 197], [-5.6, 204], [5.4, 205.5], [1.2, 211.5]].forEach(([x, z]) => M.buns.push({ x, z, R: 1.0, y: forSlideY(z), sl: true, c: 0xffd23f }));
  M.boost = [[-1, 183], [5.8, 196.5], [-3, 209]];
  fplat(M, -8, 8, 230, 250, 0, { rail: true }); fplat(M, -8, 8, 250, 284, 0, { rail: true }); ballZone(268, 236, -6.5, 6.5, 1.5); sweeper(256, 1.9, 0, 6.6); // 6. arrivée sous le feu d'artifice
  finishZ = 270; forArch(M, 270, 0, 9.2, 0xff4fa6, 0xe8303f);
  for (let i = 0; i < 16; i++) for (let k = 0; k < 3; k++) box(1, 0.05, 1, (i + k) % 2 ? 0x26223a : 0xffffff, -7.5 + i, 0.03, 270.5 + k);
  cp(-6); cp(47); cp(82.4, -5, 5); cp(109.5); cp(129.6, -3.5, 3.5, 4.8); cp(146.6, -3.5, 3.5, 9.6); cp(164, -5, 5, 14.4); cp(233, -5, 5);
  forMerge(0);
  // champignons rebondissants
  for (const b of M.buns) {
    const g = new T.Group(), tilt = b.sl ? Math.atan(forGrade(b.z)) : 0; g.position.set(b.x, b.y, b.z); g.rotation.x = tilt; world.add(g); b.g = g; b.t = 0;
    const cols = b.sl ? [0xff4fa6, 0xffffff] : [0x4fe8ff, 0xffffff];
    for (let k = 0; k < 3; k++) { const s = new T.Mesh(new T.TorusGeometry(b.R - 0.32, 0.32, 10, 24), k === 1 || b.sl ? PM(cols[k % 2], 80) : GM(cols[0], 0.35)); s.rotation.x = Math.PI / 2; s.position.y = 0.3 + k * 0.42; g.add(s); }
    const cap = new T.Mesh(new T.CylinderGeometry(b.R - 0.3, b.R - 0.3, 1.1, 20), GM(b.c, 0.5)); cap.position.y = 0.7; g.add(cap);
    const st = new T.Mesh(new T.ShapeGeometry(starShape(b.R * 0.6, b.R * 0.26)), PM(0xffffff)); st.rotation.x = -Math.PI / 2; st.position.y = 1.27; g.add(st);
    if (!b.sl) { const rg = new T.Mesh(new T.RingGeometry(b.R + 0.15, b.R + 0.4, 28), new T.MeshBasicMaterial({ color: 0x4fe8ff })); rg.rotation.x = -Math.PI / 2; rg.position.y = 0.03; g.add(rg); }
  }
  M.chev = []; if (!atlChevGeo) { const s = new T.Shape(); s.moveTo(-0.7, 0); s.lineTo(0, 0.55); s.lineTo(0.7, 0); s.lineTo(0.7, -0.3); s.lineTo(0, 0.25); s.lineTo(-0.7, -0.3); s.closePath(); atlChevGeo = new T.ShapeGeometry(s); }
  for (const [x, z] of M.boost) for (let k = 0; k < 3; k++) { const zz = z + k * 1.1, h = new T.Group(); h.position.set(x, forSlideY(zz) + 0.1, zz); h.rotation.x = Math.atan(forGrade(zz)); const m = new T.Mesh(atlChevGeo, new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide, transparent: true })); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI; m.scale.setScalar(1.7); h.add(m); world.add(h); M.chev.push({ m, k }); }
  // ampoules : deux groupes qui clignotent en alternance
  M.bulbM = [0, 1].map(k => {
    const L = M.bulbs.filter((_, i) => i % 2 === k), mt = new T.MeshBasicMaterial({ color: 0xffe2a0 }), im = new T.InstancedMesh(new T.SphereGeometry(0.17, 7, 5), mt, L.length), mx = new T.Matrix4();
    L.forEach((q, i) => { mx.makeTranslation(q[0], q[1], q[2]); im.setMatrixAt(i, mx); }); im.frustumCulled = false; world.add(im); return mt;
  });
  // bordure néon de la piste
  [[-7.7, 65, 0.18, 37.6], [7.7, 65, 0.18, 37.6], [0, 46.3, 15.4, 0.18], [0, 83.7, 15.4, 0.18]].forEach(([x, z, w, d]) => { const m = new T.Mesh(new T.BoxGeometry(w, 0.08, d), GM(0xff4fd8, 1)); m.position.set(x, 0.04, z); world.add(m); });
  // feux d'artifice
  [[-13, 20, 282], [12, 25, 290], [0, 30, 300], [-20, 27, 262], [20, 21, 268]].forEach(([x, y, z], i) => {
    const n = 130, P = new Float32Array(n * 3), D = []; const R = rng(i * 7 + 3); for (let k = 0; k < n; k++) { const u = R() * 2 - 1, a = R() * 6.283, q = Math.sqrt(1 - u * u), s = 7 + R() * 3; D.push([q * Math.cos(a) * s, u * s, q * Math.sin(a) * s]); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); const o = new T.Points(g, new T.PointsMaterial({ color: new T.Color([0xff5ac8, 0x4fe0ff, 0xffd040, 0x7dff7a, 0xff8a5a][i]).convertSRGBToLinear(), size: 1.5, map: forSpark(), transparent: true, depthWrite: false, fog: false })); o.position.set(x, y, z); o.frustumCulled = false; world.add(o); M.fw.push({ o, D, ph: i * 0.63 });
  });
  // objets Blender animés
  const w = world, put = (n, f) => loadMapGlb('maps/foraine_' + n + '.glb', null, null).then(g => { if (g && world === w) f(g); });
  const tint = (g, c) => { const o = g.clone(); o.children = o.children.slice(); o.traverse(m => { if (m.isMesh && m.material.name === 'corps') m.material = PM(c, 90); }); return o; };
  put('auto', g => M.cars.forEach(c => { c.g = tint(g, c.c); w.add(c.g); }));
  put('tasse', g => M.cups.forEach(c => { c.g = tint(g, c.c); c.g.position.set(c.p.cx, 0, c.p.cz); w.add(c.g); }));
  put('roue', g => { M.wheel = g; g.position.set(24, 14, 134); w.add(g); });
  put('cabine', g => { M.cabs = []; for (let i = 0; i < 10; i++) { const o = tint(g, [0xffc62e, 0xb06cff, 0x25c9c0, 0xff8a2a, 0xff4fa6][i % 5]); M.cabs.push(o); w.add(o); } });
  put('manege', g => { M.ride = g; g.position.set(-25, -1.4, 112); w.add(g); });
}
function foraineTick(dt) {
  const M = MAP; if (!M || !M.cars) return;
  for (const c of M.cars) { const p = forCar(c, time), q = forCar(c, time + 0.05); c.x = p.x; c.z = p.z; c.vx = (q.x - p.x) / 0.05; c.vz = (q.z - p.z) / 0.05; if (c.g) { c.g.position.set(p.x, 0, p.z); c.g.rotation.y = Math.atan2(c.vx, c.vz); } }
  for (const c of M.cups) if (c.g) c.g.rotation.y = c.a + c.p.spin * time;
  if (M.wheel) M.wheel.rotation.z = time * 0.16;
  M.cabs.forEach((o, i) => { const a = i / 10 * Math.PI * 2 + time * 0.16; o.position.set(24 + 12 * Math.cos(a), 14 + 12 * Math.sin(a), 134); });
  if (M.ride) M.ride.rotation.y = time * 0.5;
  M.bulbM.forEach((m, k) => { const on = Math.floor(time * 2.2) % 2 === k; m.color.setHex(on ? 0xfff0c0 : 0xd98a3a); });
  M.chev.forEach(c => { c.m.material.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(time * 9 - c.k * 1.3)); });
  for (const b of M.buns) { if (b.t > 0) b.t = Math.max(0, b.t - dt * 4); const k = 1 + 0.22 * Math.sin(b.t * Math.PI); b.g.scale.set(k, 2 - k, k); }
  for (const f of M.fw) { const u = ((time * 0.42 + f.ph) % 1.6) / 1.6, e = 1 - Math.pow(1 - Math.min(1, u * 1.5), 3), A = f.o.geometry.attributes.position; for (let i = 0; i < f.D.length; i++) { const d = f.D[i]; A.setXYZ(i, d[0] * e, d[1] * e - u * u * 5, d[2] * e); } A.needsUpdate = true; f.o.material.opacity = Math.max(0, 1 - u * 1.15); }
}
function foraineHit(r) {
  const M = MAP; if (!M || !M.cars) return;
  for (const c of M.cars) { // auto tamponneuse : gros choc, on est éjecté
    const dx = r.pos.x - c.x, dz = r.pos.z - c.z, d = Math.hypot(dx, dz) || 0.01, R = 1.95; if (d > R || r.pos.y > 1.3 || r.pos.y < -0.6) continue;
    const nx = dx / d, nz = dz / d; r.pos.x = c.x + nx * R; r.pos.z = c.z + nz * R;
    if (r.inv <= 0) { r.vel.set(nx * 9 + (c.vx || 0) * 0.5, 4.5, nz * 8 + (c.vz || 0) * 0.5); r.stun = 0.5; r.inv = 0.5; r.grounded = false; hitBuzz(r, [40, 20, 30]); if (r === me) sfx('punch'); }
  }
  for (const b of M.buns) { // champignon : il fait rebondir
    const dx = r.pos.x - b.x, dz = r.pos.z - b.z, d = Math.hypot(dx, dz) || 0.01, R = b.R + 0.5; if (d > R || Math.abs(r.pos.y - b.y) > 1.5) continue;
    let nx = dx / d, nz = dz / d; if (b.sl && Math.abs(nx) < 0.35) { nx = (nx < 0 || (nx === 0 && b.x > 0) ? -1 : 1) * 0.6; nz = -0.8; }
    r.pos.x = b.x + nx * R; r.pos.z = b.z + nz * R; b.t = 1;
    if (b.sl) { r.vel.x = nx * 11; r.vel.z = Math.max(3, r.vel.z * 0.4); if (r === me && !(r.inv > 0)) { buzz(25); sfx('punch'); } r.inv = Math.max(r.inv, 0.25); }
    else if (r.inv <= 0) { r.vel.set(nx * 10, 5, nz * 9); r.stun = 0.35; r.inv = 0.4; r.grounded = false; if (r === me) { buzz(25); sfx('punch'); } }
  }
  if (onSlide(r)) {
    r.pos.x = clamp(r.pos.x, -7.5, 7.5);
    if (r.grounded) for (const [x, z] of M.boost) if (Math.abs(r.pos.x - x) < 1.4 && r.pos.z > z - 0.6 && r.pos.z < z + 2.8) r.vel.z = Math.max(r.vel.z, 21);
    if (!(r.fly > 0) && r.pos.z > FS.z1 - 0.6) { r.vel.y = Math.max(r.vel.y, 8.5); r.vel.z = Math.max(r.vel.z, 11); r.grounded = false; r.airT = 1; r.fly = 1.4; if (r === me) { buzz(30); sfx('jump'); } } // le tremplin propulse
  }
}
function foraineBot(M, r) {
  const z = r.pos.z;
  if (z > 43 && z < 83) { // il cherche le meilleur passage entre les autos
    if (r.tt > 0 && r.forT > 0 && Math.abs(z - r.forZ) < 1.5) return r.tx;
    let best = 0, bs = 1e9; for (let x = -6.6; x <= 6.6; x += 1.65) { let s = Math.abs(x - r.pos.x) * 0.25 + Math.random() * (1.2 - r.react); for (let k = 1; k < 5; k++) { const zz = z + k * 1.6, t = time + k * 0.26; for (const c of M.cars) { const p = forCar(c, t), d = Math.hypot(p.x - x, p.z - zz); if (d < 2.6) s += (2.6 - d) * 2; } for (const b of M.buns) { const d = Math.hypot(b.x - x, b.z - zz); if (!b.sl && d < 2) s += (2 - d) * 1.5; } } if (s < bs) { bs = s; best = x; } }
    r.tt = 0.25; r.forT = 1; r.forZ = z; return best;
  }
  if (z >= 83 && z < 107) { const row = M.cupRows.find(q => q[0] > z + 0.6); return row ? nearest(row[1], r.pos.x) : wander(r, -4, 4); }
  if ((z > 118 && z < 128) || (z > 136.5 && z < 145) || (z > 153.5 && z < 162)) return nearest(FOR_LANES, r.pos.x) + (r.miss && z < 128 ? 2.2 : 0);
  if (z > 171 && z < 226) { const b = M.buns.find(q => q.sl && q.z > z && q.z - z < 9 && Math.abs(q.x - r.pos.x) < 1.9); if (b && r.react > 0.35) return clamp(b.x + (r.pos.x >= b.x ? 2.6 : -2.6), -7, 7); return wander(r, -6.5, 6.5); }
  if (z >= 226) return wander(r, -6, 6);
  return wander(r, -4.4, 4.4);
}
const FOR_AX = new T.Vector3(0, 0, 1);
function slidePose(r, dt) { // toboggan : le perso plonge sur le ventre, bras en avant
  const on = onSlide(r) && r.pos.y < MAP.slide.y(r.pos.z) + 2.2, to = on ? 1 : 0; r.slP = (r.slP || 0) + (to - (r.slP || 0)) * Math.min(1, dt * 12); if (r.slP < 0.02) return;
  const a = 1.42 + Math.atan(MAP.slide.grade(clamp(r.pos.z, MAP.slide.z0 + 0.2, MAP.slide.z1 - 0.2)));
  r.inner.rotation.x = r.inner.rotation.x * (1 - r.slP) + a * r.slP; r.inner.position.y = 0.42 * r.slP; r.inner.rotation.z = clamp(-r.vel.x * 0.04, -0.35, 0.35) * r.slP;
  const b = r.look && r.look.userData.bones; if (b) for (const n of ['LeftArm', 'RightArm']) if (b[n]) { qTmp.setFromAxisAngle(FOR_AX, (n === 'LeftArm' ? 1 : -1) * 2.1 * r.slP); b[n].o.quaternion.copy(b[n].q).multiply(qTmp); }
}
/* ================= 5 maps : Tournicotron, Glouglouville, Ronflopolis, Gribouillistan, Flipperator ================= */
// temps écoulé depuis le « GO ! », identique chez l'hôte et chez les invités
function mapEl(M) { if (state !== 'play' && state !== 'end') { M.t0 = null; return 0; } const e = time - (M.time - clock); if (M.t0 == null || (state === 'play' && e < M.t0)) M.t0 = e; return Math.max(0, time - M.t0); }
const mapTexC = {};
function mapTex(kind) { // sols dessinés : patchwork, papier à carreaux
  if (mapTexC[kind]) return mapTexC[kind];
  const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext && cv.getContext('2d'); let map = null; const R = rng(kind.length * 7);
  if (x && x.fillRect) {
    if (kind === 'quilt') { const C = ['#ff9ac0', '#8ee0c8', '#b49cf0', '#ffd98a', '#8cc4ff', '#ffb0a0', '#c8f0a0', '#f4c0f0']; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const X = i * 128, Y = j * 128, t = (i * 3 + j * 5) % 4; x.fillStyle = C[(i * 3 + j * 5 + (j >> 1)) % 8]; x.fillRect(X, Y, 128, 128); x.fillStyle = 'rgba(255,255,255,0.38)'; if (t === 0) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { x.beginPath(); x.arc(X + 16 + a * 32, Y + 16 + b * 32, 7, 0, 6.3); x.fill(); } if (t === 1) for (let a = 0; a < 4; a++) { x.fillRect(X + a * 32, Y, 14, 128); x.fillRect(X, Y + a * 32, 128, 14); } if (t === 2) for (let a = 0; a < 4; a++) x.fillRect(X + a * 32, Y, 14, 128); x.strokeStyle = 'rgba(255,255,255,0.95)'; x.lineWidth = 4; x.setLineDash([12, 8]); x.strokeRect(X + 6, Y + 6, 116, 116); x.setLineDash([]); } }
    else if (kind === 'papier') { x.fillStyle = '#efdfb8'; x.fillRect(0, 0, N, N); x.strokeStyle = '#6f9fdc'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, N); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(N, i * 64); x.stroke(); } x.strokeStyle = '#f0606a'; x.lineWidth = 7; x.beginPath(); x.moveTo(3, 0); x.lineTo(3, N); x.stroke(); }
    else if (kind === 'flip') { x.fillStyle = '#1b1a58'; x.fillRect(0, 0, N, N); x.strokeStyle = '#3a3fb0'; x.lineWidth = 5; for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * 256, 0); x.lineTo(i * 256, N); x.stroke(); x.beginPath(); x.moveTo(0, i * 256); x.lineTo(N, i * 256); x.stroke(); } x.fillStyle = '#5a5ae0'; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.beginPath(); x.arc(128 + i * 256, 128 + j * 256, 9, 0, 6.3); x.fill(); } }
    map = new T.CanvasTexture(cv); map.encoding = T.sRGBEncoding; map.wrapS = map.wrapT = T.RepeatWrapping; map.anisotropy = 4;
  }
  return mapTexC[kind] = new T.MeshPhongMaterial({ color: kind === 'flip' ? 0x9a90c0 : kind === 'papier' ? 0xe8e8e8 : 0xe0e0e0, map, shininess: kind === 'flip' ? 90 : 12, specular: kind === 'flip' ? 0x5555aa : 0x111111, emissive: kind === 'flip' ? 0x0c0c26 : 0x000000 });
}
function mplat(M, x0, x1, z0, z1, top, o) { // plateforme habillée : matière, bandeau, dessous, rambardes
  o = o || {}; const p = plat(x0, x1, z0, z1, top, 0xffffff), w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; p.mesh.visible = false; if (o.rail != null) p.rail = true; if (o.ice) p.ice = true; if (o.deep) p.deep = o.deep;
  const g = new T.BoxGeometry(w, 0.6, d); g.translate(cx, top - 0.3, cz); if (typeof o.mat === 'string') worldUV(g, o.sz || 8); world.add(new T.Mesh(g, typeof o.mat === 'string' ? mapTex(o.mat) : PM(o.mat, 60)));
  if (o.trim != null) { const b = rbox(w + 0.5, 0.75, d + 0.12, 0.18, PM(o.trim, 60)); b.position.set(cx, top - 0.92, cz); world.add(b); }
  if (o.under != null) { const u = rbox(w - 0.7, 1.4, d - 0.7, 0.3, PM(o.under, 30)); u.position.set(cx, top - 1.95, cz); world.add(u); }
  if (o.rail != null) for (const ex of [x0, x1]) { for (const h of [0.55, 1.05]) { const b = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, d, 8), PM(o.rail, 80)); b.rotation.x = Math.PI / 2; b.position.set(ex, top + h, cz); world.add(b); } for (let z = z0 + 0.3; z <= z1; z += 3.2) { const c = new T.Mesh(new T.SphereGeometry(0.26, 10, 8), PM(o.post || o.rail, 80)); c.position.set(ex, top + 1.3, z); world.add(c); const q = new T.Mesh(new T.CylinderGeometry(0.14, 0.17, 1.3, 8), PM(o.rail, 80)); q.position.set(ex, top + 0.6, z); world.add(q); } }
  return p;
}
const mapCol = (n, C) => loadMapGlb('maps/' + n + '.glb', null, null).then(g => { if (g) g.traverse(m => { if (m.isMesh && C[m.material.name] != null) m.material.color.setHex(C[m.material.name]).convertSRGBToLinear(); }); });
const mPut = (n, f) => { const w = world; loadMapGlb('maps/' + n + '.glb', null, null).then(g => { if (g && world === w) f(g); }); };
const mTint = (g, c) => { const o = g.clone(); o.traverse(m => { if (m.isMesh && m.material.name === 'corps') m.material = PM(c, 90); }); return o; };
function mkSlide(M, o) { // toboggan générique : profil doux, deux pentes, tremplin
  const z1 = o.z0 + o.L + o.kick, y = z => { const u = z - o.z0; if (u <= 0) return o.H; if (u < o.L) { const t = u / o.L; return o.H * (1 - t + 0.06 * Math.sin(4 * Math.PI * t)); } const k = (u - o.L) / o.kick; return k * k * 0.9; };
  const S = M.slide = { z0: o.z0, z1, y, grade: z => (y(z - 0.1) - y(z + 0.1)) / 0.2, half: o.half, boost: o.boost || [] };
  const p = plat(-o.half, o.half, o.z0, z1, o.H, 0xffffff); p.mesh.visible = false; p.slope = y;
  const NZ = 64, zs = []; for (let i = 0; i <= NZ; i++) zs.push(o.z0 + (z1 - o.z0) * i / NZ);
  const glow = c => { const q = new T.Color(c).convertSRGBToLinear(); return new T.MeshPhongMaterial({ color: q, emissive: q.clone().multiplyScalar(0.2), shininess: 50, specular: 0x2a2a2a, side: T.DoubleSide }); };
  const ribbon = (pts, mat, sel) => { const m = pts.length, P = [], I = []; zs.forEach(z => { const h = y(z); pts.forEach(([x, dy]) => P.push(x, h + dy, z)); }); for (let i = 0; i < NZ; i++) { if (sel && !sel(i)) continue; for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + 1, c = a + m, e = c + 1; I.push(a, c, b, b, c, e); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); world.add(new T.Mesh(g, mat)); };
  const n = o.cols.length, h = o.half;
  if (o.bands) o.cols.forEach((c, k) => ribbon([[-h, 0.25], [-h * 0.8, 0.05], [-h * 0.4, 0], [0, 0], [h * 0.4, 0], [h * 0.8, 0.05], [h, 0.25]], glow(c), i => ((i / 4) | 0) % n === k));
  else o.cols.forEach((c, i) => { const lw = 2 * h / n, x0 = -h + i * lw, pts = []; for (let k = 0; k <= 6; k++) { const t = k / 6; pts.push([x0 + t * lw, 0.14 * Math.pow(Math.abs(t * 2 - 1), 4)]); } ribbon(pts, glow(c)); });
  for (const sd of [-1, 1]) { const pts = []; for (let k = 0; k <= 8; k++) { const a = Math.PI * k / 8; pts.push([sd * (h + 0.55) - sd * 0.6 * Math.cos(a), 1.2 * Math.sin(a) + 0.02]); } if (o.bands) o.cols.forEach((c, k) => ribbon(pts, glow(c), i => ((i / 4) | 0) % n === k)); else ribbon(pts, glow(o.rim)); ribbon([[sd * (h + 1.15), 0.05], [sd * (h + 1.15), -1.1]], glow(o.rim)); }
  ribbon([[-h - 1.1, -1.1], [h + 1.1, -1.1]], glow(o.rim));
  M.chev = []; if (!atlChevGeo) { const s = new T.Shape(); s.moveTo(-0.7, 0); s.lineTo(0, 0.55); s.lineTo(0.7, 0); s.lineTo(0.7, -0.3); s.lineTo(0, 0.25); s.lineTo(-0.7, -0.3); s.closePath(); atlChevGeo = new T.ShapeGeometry(s); }
  for (const [x, z] of S.boost) for (let k = 0; k < 3; k++) { const zz = z + k * 1.1, g = new T.Group(); g.position.set(x, y(zz) + 0.12, zz); g.rotation.x = Math.atan(S.grade(zz)); const m = new T.Mesh(atlChevGeo, new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide, transparent: true })); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI; m.scale.setScalar(1.7); g.add(m); world.add(g); M.chev.push({ m, k }); }
}
function slideHit(r) {
  const S = MAP.slide; if (!S || !onSlide(r)) return; r.pos.x = clamp(r.pos.x, -S.half + 0.45, S.half - 0.45);
  if (r.grounded) for (const [x, z] of S.boost) if (Math.abs(r.pos.x - x) < 1.4 && r.pos.z > z - 0.6 && r.pos.z < z + 2.8) r.vel.z = Math.max(r.vel.z, 20);
  if (!(r.fly > 0) && r.pos.z > S.z1 - 0.6) { r.vel.y = Math.max(r.vel.y, 8.5); r.vel.z = Math.max(r.vel.z, 11); r.grounded = false; r.airT = 1; r.fly = 1.4; if (r === me) { buzz(30); sfx('jump'); } }
}
function mkBun(M, b, c1, c2, cap) { // champignon rebondissant
  const g = new T.Group(); g.position.set(b.x, b.y, b.z); if (b.tilt) g.rotation.x = b.tilt; world.add(g); b.g = g; b.t = 0; b.x0 = b.x;
  for (let k = 0; k < 3; k++) { const s = new T.Mesh(new T.TorusGeometry(b.R - 0.32, 0.32, 10, 22), k === 1 ? PM(c2, 80) : GM(c1, 0.55)); s.rotation.x = Math.PI / 2; s.position.y = 0.3 + k * 0.42; g.add(s); }
  const q = new T.Mesh(new T.CylinderGeometry(b.R - 0.3, b.R - 0.3, 1.1, 20), GM(cap, 0.55)); q.position.y = 0.7; g.add(q); const st = new T.Mesh(new T.ShapeGeometry(starShape(b.R * 0.6, b.R * 0.26)), PM(0xffffff)); st.rotation.x = -Math.PI / 2; st.position.y = 1.27; g.add(st);
  const rg = new T.Mesh(new T.RingGeometry(b.R + 0.15, b.R + 0.45, 28), new T.MeshBasicMaterial({ color: c1 })); rg.rotation.x = -Math.PI / 2; rg.position.y = 0.05; g.add(rg);
}
function bunHit(r, M) {
  for (const b of M.buns) { const dx = r.pos.x - b.x, dz = r.pos.z - b.z, d = Math.hypot(dx, dz) || 0.01, R = b.R + 0.5; if (d > R || Math.abs(r.pos.y - b.y) > 1.5) continue; const nx = dx / d, nz = dz / d; r.pos.x = b.x + nx * R; r.pos.z = b.z + nz * R; b.t = 1; if (r.inv <= 0) { r.vel.set(nx * 10, 5, nz * 9); r.stun = 0.35; r.inv = 0.4; r.grounded = false; if (r === me) { buzz(25); sfx('punch'); } } }
}
const mobPos = (c, t) => { const u = ((t * c.v + c.p) % 2 + 2) % 2, k = u < 1 ? u : 2 - u; return { x: c.x0 + (c.x1 - c.x0) * k, dir: u < 1 ? 1 : -1 }; };
function mobHit(r, L, R, h) { // moutons, canards... qui traversent la piste
  for (const c of L) { const dx = r.pos.x - c.x, dz = r.pos.z - c.z, d = Math.hypot(dx, dz) || 0.01, ry = r.pos.y - (c.y || 0); if (d > R || ry > h || ry < -0.8) continue; const nx = dx / d, nz = dz / d; r.pos.x = c.x + nx * R; r.pos.z = c.z + nz * R; if (r.inv <= 0) { r.vel.set(nx * 8 + (c.dir || 0) * 3, 4.5, nz * 8); r.stun = 0.5; r.inv = 0.5; r.grounded = false; hitBuzz(r, [40, 20, 30]); if (r === me) sfx('punch'); } }
}
function bestLane(r, lo, hi, danger, step) { // les bots choisissent le passage le plus sûr
  if (r.lnT > time && r.lnT < time + 1) return r.tx; let best = r.pos.x, bs = 1e9;
  for (let x = lo; x <= hi + 0.01; x += step || 1.6) { let s = Math.abs(x - r.pos.x) * 0.22 + Math.random() * (1.3 - r.react); for (let k = 1; k < 6; k++) s += danger(x, r.pos.z + k * 1.5, time + k * 0.25); if (s < bs) { bs = s; best = x; } }
  r.lnT = time + 0.25; return best;
}
function barJump(r, s, inp, p) { // le bot saute au bon moment par-dessus une barre qui arrive, en courant vers elle ; p = chance de réussir
  const h = barHit(s, r.pos.x, r.pos.z), sg = Math.sign(h.t * s.w) || 1, qx = r.pos.x - (s.cx || 0) - h.dx * h.t, qz = r.pos.z - s.z - h.dz * h.t, mx = h.dz * sg, mz = -h.dx * sg;
  if (!r.grounded && r.bjOk && r.bjK) { inp.x = -mx; inp.z = -mz; return; } if (Math.abs(r.pos.y - s.y) > 1 || qx * mx + qz * mz < 0) { r.bjK = 0; return; }
  const v = Math.max(0.3, Math.abs((s.w - (r.gp && r.gp.spin || 0)) * h.t)) + 4, t = (h.d - 0.92) / v; if (t < 0.6 && !r.bjK) { r.bjK = 1; r.bjOk = Math.random() < p; r.bjT = 0.215 + Math.random() * 0.05; } if (t > 0.8) r.bjK = 0;
  if (r.bjK && r.bjOk && t < 0.5) { inp.x = -mx; inp.z = -mz; if (t < r.bjT && r.grounded) inp.jump = true; }
}

/* ---- A. Tournicotron : boîte à musique géante, trois anneaux qui tournent de plus en plus vite ---- */
const TRN = [{ r0: 0, r1: 6.65, d: 1, w: 0.26, a: 0.0075, m: 0.8 }, { r0: 6.65, r1: 10.65, d: -1, w: 0.2, a: 0.006, m: 0.6, out: 72 }, { r0: 10.65, r1: 14.8, d: 1, w: 0.16, a: 0.005, m: 0.42, out: 38 }];
const accel = (e, w, a, m) => { const t = (m - w) / a; return e < t ? w * e + a * e * e / 2 : w * t + a * t * t / 2 + m * (e - t); };
function tourniBuild(M) {
  ['tourni', 'tourni_cle', 'tourni_roue', 'tourni_anneau1', 'tourni_anneau2', 'tourni_anneau3'].forEach(n => mapCol(n, { creme: 0xffeccc, cuivre: 0xd08a4a, cuivref: 0x8a5230, peau: 0xffd8c0, framb: 0xc0305e, sarcelle: 0x22a49c }));
  M.rings = TRN.map((q, i) => { const p = discPlat(0, 10, q.r1, 0, 0xffffff); p.mesh.visible = false; p.rin = q.r0; p.spin = 0; return { ...q, p, g: null, vy: 0, i }; });
  sweeper(10, 0.42, 0, 13.6); sweeper(10, -0.55, 1.95, 9.5); const [a, b] = sweepers; a.fn = () => accel(M.el || 0, 0.42, 0.0095, 1.5) + 0.2; b.fn = () => -accel(M.el || 0, 0.55, 0.006, 1.1) - 0.9; M.arms = [a, b]; b.piv.parent.children.filter(o => o !== b.piv).forEach(o => { o.visible = false; });
  mPut('tourni_cle', g => { M.cle = g; g.position.set(0, 0, 10); world.add(g); });
  [1, 2, 3].forEach(i => mPut('tourni_anneau' + i, g => { M.rings[i - 1].g = g; g.scale.z = M.rings[i - 1].d; /* les flèches suivent le sens de l'anneau */ g.position.set(0, 0, 10); world.add(g); }));
  mPut('tourni_roue', g => { M.gears = [[17.6, -2.6, 2, 0.55, 1], [-17.4, -3, 5, 0.7, -1], [-15.5, -3.2, 22, 0.6, 1], [16.5, -2.8, 19.5, -0.6, -1], [0, -4.4, -6.5, 0, 1]].map(([x, y, z, ry, s]) => { const o = g.clone(); o.position.set(x, y, z); o.rotation.y = Math.atan2(x, z - 10); o.scale.setScalar(1.25); world.add(o); return { o, s }; }); });
}
function tourniTick() {
  const M = MAP; if (!M || !M.rings) return; const e = M.el = mapEl(M);
  for (const q of M.rings) {
    const w = Math.min(q.m, q.w + q.a * e); q.p.spin = q.d * w; const on = !q.out || e < q.out; q.p.alive = on;
    if (q.g) { q.g.rotation.y = q.d * accel(e, q.w, q.a, q.m); if (q.out && e > q.out - 3.5 && on) q.g.position.y = Math.sin(time * 40) * 0.07; else if (!on) { const f = e - q.out; q.g.position.y = -12 * f * f; q.g.visible = f < 3; } else { q.g.position.y = 0; q.g.visible = true; } }
    if (q.out && state === 'play' && Math.abs(e - (q.out - 3.5)) < 0.05 && M.warn !== q.i) { M.warn = q.i; toast('Attention, le bord va tomber !'); }
  }
  M.arms[0].w = Math.min(1.5, 0.42 + 0.0095 * e); M.arms[1].y = 1.95 + Math.max(0, 26 - e) * 0.3; M.arms[1].piv.parent.position.y = M.arms[1].y; M.arms[1].w = -Math.min(1.1, 0.55 + 0.006 * e); if (e === 0) M.warn = -1;
  if (M.cle) M.cle.rotation.y = -time * 0.6; if (M.gears) for (const q of M.gears) q.o.rotation.z = time * 0.5 * q.s;
}
function tourniHit(r) { const dx = r.pos.x, dz = r.pos.z - 10, d = Math.hypot(dx, dz) || 0.01; if (d < 3.1 && r.pos.y < 5 && r.pos.y > -1) { r.pos.x = dx / d * 3.1; r.pos.z = 10 + dz / d * 3.1; } }
function tourniBot(r, inp) {
  const M = MAP, e = M.el || 0, dx = r.pos.x, dz = r.pos.z - 10, d = Math.hypot(dx, dz) || 0.01, lim = e > 66 ? 6.3 : e > 32 ? 10.2 : 14.2;
  if (r.gR == null || r.tt < 0) { r.gR = 4 + Math.random() * (lim - 5.2); r.gA = (Math.random() - 0.5) * 1.4; r.tt = 1.5 + Math.random() * 2.5; } r.gR = Math.min(r.gR, lim - 1.1);
  const nx = dx / d, nz = dz / d, sp = r.gp && r.gp.spin ? r.gp.spin * d : 0, k = clamp((r.gR - d) * 0.8, -1, 1), t = clamp(r.gA - sp * 0.12, -1, 1); inp.x = nx * k + nz * t; inp.z = nz * k - nx * t; const l = Math.hypot(inp.x, inp.z); if (l > 1) { inp.x /= l; inp.z /= l; }
  barJump(r, M.arms[0], inp, (r.bot ? 0.86 : 0.93) + r.react * 0.07 - e * 0.0026); return inp;
}

/* ---- B. Glouglouville : la baignoire se remplit, on grimpe sur les savons ---- */
function glouLayout() { // rangées : z, profondeur, hauteur, colonnes présentes
  const R = [], X = [-7.5, -2.5, 2.5, 7.5], T = [[0, 1, 2, 3], [0, 1, 3], [1, 2, 3], [0, 1, 2, 3], [0, 2, 3], [0, 1, 2]]; let z = 18, y = 0;
  for (let i = 0; i < 20; i++) { y += 1.1; const big = i === 6 || i === 13; if (big) { R.push({ z0: z, z1: z + 9.6, y, big: true, xs: X }); z += 9.6; } else { R.push({ z0: z, z1: z + 3, y, xs: T[i % 6].map(k => X[k]), slip: i % 5 === 3 }); z += 3; } }
  return { R, z, y };
}
const GLO = glouLayout(), GLO_TOP = GLO.y + 1.1;
const glouW = e => Math.min(GLO_TOP - 1.0, -4 + Math.max(0, e - 4) * 0.36 + Math.pow(Math.max(0, e - 4), 2) * 0.0056);
function glouBuild(M) {
  const ZV = 0x7440e6, ZG = 0xffc02a, ZL = 0xb79cff; // bleu eau + violet et doré de Zaki
  mapCol('glou', { creme: 0xd4e4fa, blanc: 0xffffff, mousse: 0xffffff, rose: 0x9fdcff, menthe: 0x9fdcff, turq: ZV, bleu: ZV, violet: ZV, jaune: ZG, citron: ZG, orange: ZG, gris: 0xc9bff0 });
  M.el = 0; const C = [0x7fd0ff, 0xc4e9ff, 0x9fdcff, 0xc4e9ff, 0x7fd0ff, 0x9fdcff];
  mplat(M, -11, 11, 1, 18, 0, { mat: ZG, trim: ZV });
  for (let i = 0; i < 40; i++) { const R = rng(i + 4), h = new T.Mesh(new T.CylinderGeometry(0.2 + R() * 0.5, 0.2 + R() * 0.5, 0.05, 12), PM(0xf0a818, 20)); h.position.set((R() - 0.5) * 20, 0.02, 2 + R() * 15); world.add(h); }
  GLO.R.forEach((q, i) => q.xs.forEach((x, j) => {
    const p = plat(x - 2.5, x + 2.5, q.z0, q.z1, q.y, 0xffffff), c = C[(i * 2 + j * 3) % 6]; p.mesh.visible = false; p.deep = 3.4; if (q.slip) p.ice = true; const b = rbox(4.8, 3.4, q.z1 - q.z0 - 0.06, 0.32, PM(q.big ? ZG : i % 5 === 1 ? ZL : c, q.slip ? 130 : 60)); b.position.set(x, q.y - 1.7, (q.z0 + q.z1) / 2); world.add(b);
    if (j === 0 && !q.big) for (const mx of [-7.5, -2.5, 2.5, 7.5]) if (!q.xs.includes(mx)) { const lo = plat(mx - 2.55, mx + 2.55, q.z0, q.z1, q.y - 1.1, 0xffffff); lo.mesh.visible = false; lo.deep = 2.4; const u = rbox(5.0, 2.4, 3, 0.3, PM(0xffffff, 40)); u.position.set(mx, q.y - 2.3, (q.z0 + q.z1) / 2); world.add(u); } // creux de mousse : on ne tombe pas, mais il faut contourner
    if (!q.big) { const m = rbox(2.6, 0.12, 1.2, 0.05, PM(0xffffff, 80)); m.position.set(x, q.y + 0.0, (q.z0 + q.z1) / 2); world.add(m); }
    if (q.slip) for (let k = 0; k < 5; k++) { const R = rng(i * 9 + j * 5 + k), f = new T.Mesh(new T.SphereGeometry(0.25 + R() * 0.3, 9, 6), PM(0xffffff, 30)); f.scale.y = 0.4; f.position.set(x + (R() - 0.5) * 4, q.y + 0.05, q.z0 + 0.4 + R() * 2.2); world.add(f); }
  }));
  const tz = GLO.z; M.topZ = tz + 6; mplat(M, -8, 8, tz, tz + 12, GLO_TOP, { mat: ZL, trim: ZV, deep: 3 }); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, f = new T.Mesh(new T.SphereGeometry(0.7, 10, 8), PM(0xffffff, 20)); f.position.set(Math.cos(a) * 8, GLO_TOP - 0.6, tz + 6 + Math.sin(a) * 6); world.add(f); }
  const b1 = GLO.R[6], b2 = GLO.R[13]; sweeper((b1.z0 + b1.z1) / 2, 1.3, b1.y, 4.4, -5); sweeper((b1.z0 + b1.z1) / 2, -1.3, b1.y, 4.4, 5); sweeper((b2.z0 + b2.z1) / 2, -1.5, b2.y, 4.4, -5); sweeper((b2.z0 + b2.z1) / 2, 1.5, b2.y, 4.4, 5); sweeper(tz + 6, 1.7, GLO_TOP, 7.4); M.topArm = sweepers[4];
  forMerge(0);
  const g = new T.PlaneGeometry(74, 140, 18, 30); M.water = new T.Mesh(g, new T.MeshPhongMaterial({ color: new T.Color(0x35c4ec).convertSRGBToLinear(), emissive: new T.Color(0x1a7aa8).convertSRGBToLinear(), transparent: true, opacity: 0.86, shininess: 140, specular: 0xffffff, side: T.DoubleSide })); M.water.rotation.x = -Math.PI / 2; M.water.position.set(0, -4, 42); world.add(M.water);
  M.foam = []; const R = rng(8), fm = PM(0xffffff, 15); for (let i = 0; i < 46; i++) { const f = new T.Mesh(new T.SphereGeometry(0.6 + R() * 1.1, 10, 7), fm), x = (R() < 0.5 ? -1 : 1) * (11 + R() * 14), z = -8 + R() * 104; f.scale.y = 0.55; f.position.set(x, 0, z); world.add(f); M.foam.push({ f, x, z, ph: R() * 6 }); }
  M.bub = []; const bm = new T.MeshPhongMaterial({ color: 0xd8f4ff, transparent: true, opacity: 0.34, shininess: 160, specular: 0xffffff, depthWrite: false }); for (let i = 0; i < 26; i++) { const f = new T.Mesh(new T.SphereGeometry(0.35 + R() * 0.8, 14, 10), bm); world.add(f); M.bub.push({ f, x: (R() - 0.5) * 34, z: R() * 96, v: 1.2 + R() * 1.6, ph: R() * 40 }); }
  M.ducks = []; mPut('glou_canard', q => { [[-16, 6, 1.5], [16, 20, 1.2], [-17, 44, 1.7], [17, 58, 1.3], [-15, 80, 1.2], [15, -4, 1.9]].forEach(([x, z, s], i) => { const o = q.clone(); o.scale.setScalar(s); world.add(o); M.ducks.push({ o, x, z, i }); }); });
  M.jet = new T.Mesh(new T.CylinderGeometry(1.5, 2.1, 46, 16, 1, true), new T.MeshPhongMaterial({ color: new T.Color(0x7fe4ff).convertSRGBToLinear(), emissive: new T.Color(0x2a9ac8).convertSRGBToLinear(), transparent: true, opacity: 0.8, shininess: 120, side: T.DoubleSide })); world.add(M.jet);
}
function glouTick() {
  const M = MAP; if (!M || !M.water) return; const e = M.el = mapEl(M), w = M.wy = glouW(e); M.water.position.y = w;
  const P = M.water.geometry.attributes.position; if (!M.wx) M.wx = Float32Array.from(P.array); for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(M.wx[i * 3] * 0.35 + time * 1.7) * 0.2 + Math.cos(M.wx[i * 3 + 1] * 0.3 - time * 1.3) * 0.2); P.needsUpdate = true;
  for (const f of M.foam) f.f.position.set(f.x + Math.sin(time * 0.4 + f.ph) * 0.8, w + 0.15 + Math.sin(time * 1.4 + f.ph) * 0.15, f.z);
  for (const b of M.bub) { const h = ((time * b.v + b.ph) % 34); b.f.position.set(b.x + Math.sin(time + b.ph) * 0.8, w + h, b.z); b.f.visible = h < 32; }
  for (const d of M.ducks) { d.o.position.set(d.x + Math.sin(time * 0.3 + d.i * 2) * 2, w - 0.2 + Math.sin(time * 1.6 + d.i) * 0.2, d.z + Math.cos(time * 0.24 + d.i) * 3); d.o.rotation.set(Math.sin(time * 1.6 + d.i) * 0.08, Math.sin(time * 0.3 + d.i) * 1.2 + Math.PI, 0); }
  M.jet.position.set(-27, w + 23, 45); M.jet.rotation.y = time * 3; M.jet.scale.y = Math.max(0.05, (30.5 - w) / 46); M.jet.position.y = (30.5 + w) / 2;
}
function glouBot(r, inp) {
  const M = MAP, z = r.pos.z, e = M.el || 0;
  if (z > GLO.z + 1.5) { const s = M.topArm; if (r.tt < 0) { r.tx = (Math.random() - 0.5) * 10; r.gz = M.topZ + (Math.random() - 0.5) * 7; r.tt = 1.2 + Math.random() * 2; } inp.x = clamp((r.tx - r.pos.x) * 0.6, -1, 1); inp.z = clamp((r.gz - z) * 0.6, -1, 1); barJump(r, s, inp, 0.68 + r.react * 0.22); return inp; }
  const y = r.grounded ? r.pos.y : (r.gy || 0); r.gy = y; const q = GLO.R.find(k => k.y > y + 0.25 && k.z1 > z - 0.1), xs = q ? q.xs : [-4, 0, 4]; if (r.lane == null) r.lane = clamp(r.pos.x + (Math.random() - 0.5) * 7, -8, 8);
  const tx = q ? nearest(xs, r.pos.x + (r.lane - r.pos.x) * 0.35) + clamp(r.lane * 0.12, -1, 1) : clamp(r.pos.x, -6, 6), nz = q ? q.z0 : GLO.z, side = nz < z - 0.05, off = Math.abs(tx - r.pos.x);
  if (r.wait > 0) { r.wait -= 1 / 60; inp.z = 0; inp.x = 0; } else { if (Math.random() < 0.012 * (1.2 - r.react)) r.wait = 0.3 + Math.random() * 1.0; // les moins bons hésitent
    inp.x = clamp((tx - r.pos.x) * 0.9, -1, 1); inp.z = side ? 0 : off > 2.3 && nz - z < 1 ? -0.1 : 1; if (r.grounded && (side ? off < 4.2 : nz - z < 1.3 && off < 2.4) && (q ? q.y : GLO_TOP) > r.pos.y + 0.3) inp.jump = true; }
  for (const s of sweepers) if (Math.abs(z - s.z) < 5 && Math.abs(r.pos.x - (s.cx || 0)) < 5) barJump(r, s, inp, 0.5 + r.react * 0.4); return inp;
}

/* ---- C. Ronflopolis : lit géant, moutons, oreillers trampolines, réveils, vent de la lune, chaussette-toboggan ---- */
const RON_L = [-4.6, 0, 4.6];
function ronfBuild(M) {
  ['ronf', 'ronf_mouton'].forEach(n => mapCol(n, { nuage: 0xf0eaff, mousse: 0xffffff, blanc: 0xffffff, lavande: 0xb8a4f4, menthe: 0x9af0dc, creme: 0xfff0dc }));
  const Q = { mat: 'quilt', sz: 8, trim: 0xb87a44, under: 0x7a5ac0, rail: 0xb87a44, post: 0xffd98a }; M.mob = []; const sheep = (z, v, p, y) => { for (const k of [0, 1]) M.mob.push({ z, x0: -5.6, x1: 5.6, v, p: p + k, y: y || 0, g: null }); };
  mplat(M, -8, 8, -9.6, 14, 0, Q); mplat(M, -6.5, 6.5, 14, 30, 0, Q); sheep(19.5, 0.36, 0); sheep(25.5, 0.42, 0.5);
  const pad = (z0, z1) => RON_L.forEach((x, i) => { const p = plat(x - 1.95, x + 1.95, z0, z1, 0.2, 0xffffff, { kind: 'pad' }); p.pil = [0xff9ac0, 0x8ee0c8, 0xb49cf0, 0xffd98a, 0x8cc4ff][(i + (z0 | 0)) % 5]; M.pil.push(p); }); M.pil = [];
  pad(30.2, 34.8); pad(36.4, 41.4); pad(44.4, 49.4);
  mplat(M, -6.5, 6.5, 52.3, 92, 0, Q); M.bells = [60, 69, 78]; M.bells.forEach((z, i) => block(z, 0, 3.7, 1.5 + i * 0.2, i * 1.6, { hammer: true, span: 13, mk: true })); sheep(86, 0.44, 0.2);
  mplat(M, -5, 5, 92, 124, 0, { ...Q, rail: null }); M.wind = [95, 122];
  for (let i = 0; i < 8; i++) mplat(M, -5.5, 5.5, 124 + i * 3, 127 + i * 3, 1.1 * (i + 1), { mat: [0xb49cf0, 0x8ee0c8, 0xff9ac0, 0xffe08a][i % 4], trim: 0xffffff, deep: 3 });
  mplat(M, -6.5, 6.5, 148, 158, 8.8, { ...Q, deep: 3 }); mkSlide(M, { z0: 158, L: 42, kick: 5, H: 8.8, half: 6.5, bands: true, cols: [0xff7ab0, 0xfff0d8, 0x5fd0c0, 0xfff0d8, 0x9a7cf0, 0xfff0d8], rim: 0xfff0d8, boost: [[-3, 166], [3.2, 178], [-1, 190]] });
  mplat(M, -7.5, 7.5, 211, 262, 0, Q); sheep(222, 0.4, 0); sheep(229, 0.5, 0.6); block(237, 0, 4.2, 1.8, 0, { hammer: true, span: 15, mk: true }); M.bells.push(237); finishZ = 250;
  for (let i = 0; i < 15; i++) for (let k = 0; k < 2; k++) box(1, 0.05, 1, (i + k) % 2 ? 0x5a3a9a : 0xffffff, -7 + i, 0.03, 250.5 + k);
  cp(-6); cp(28); cp(53.4); cp(93, -2, 2); cp(149, -4, 4, 8.8); cp(213, -4, 4); forMerge(0);
  for (const p of M.pil) p.mesh.visible = false; mPut('ronf_oreiller', g => M.pil.forEach(p => { p.tramp.parent.visible = false; const o = mTint(g, p.pil); o.position.set((p.x0 + p.x1) / 2, -0.75, (p.z0 + p.z1) / 2); o.scale.z = (p.z1 - p.z0) / 5; world.add(o); p.o3 = o; }));
  mPut('ronf_mouton', g => M.mob.forEach(c => { c.g = g.clone(); world.add(c.g); })); mPut('ronf_reveil', g => blocks.forEach(b => { if (!b.mk) return; b.m.children.slice().forEach(o => b.m.remove(o)); const o = g.clone(); o.scale.setScalar(0.92); b.m.add(o); }));
  mPut('ronf_lit', g => { g.position.set(0, -0.3, 251.5); g.scale.set(1.1, 1.55, 1.1); const lit = g; lit.children.forEach(o => { o.material.side = T.DoubleSide; }); world.add(lit); lit.visible = false; });
  const w1 = PM(0xb87a44, 60); [-8.4, 8.4].forEach(x => { const c = new T.Mesh(new T.CylinderGeometry(0.7, 0.8, 9, 14), w1); c.position.set(x, 4.5, 250); world.add(c); const s = new T.Mesh(new T.SphereGeometry(1.15, 16, 12), GM(0xffd98a, 0.5)); s.position.set(x, 9.6, 250); world.add(s); }); const S = new T.Shape(); S.absarc(0, 0, 8.4, 0, Math.PI, false); S.absarc(0, 0, 6.2, Math.PI, 0, true); const ar = new T.Mesh(new T.ExtrudeGeometry(S, { depth: 0.7, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 1, curveSegments: 22 }), PM(0x9a7cf0, 60)); ar.scale.y = 0.55; ar.position.set(0, 8, 249.65); world.add(ar); for (let i = 1; i < 8; i++) { const a = i / 8 * Math.PI, st = new T.Mesh(new T.ExtrudeGeometry(starShape(0.62, 0.28), { depth: 0.2, bevelEnabled: false }), GM(0xffe27a, 0.6)); st.position.set(Math.cos(a) * 7.3, 8 + Math.sin(a) * 7.3 * 0.55, 249.3); world.add(st); }
  M.gust = []; const gm = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }); for (let i = 0; i < 22; i++) { const R = rng(i + 60), o = new T.Mesh(new T.BoxGeometry(2.4 + R() * 2, 0.07, 0.07), gm); world.add(o); M.gust.push({ o, y: 0.5 + R() * 4, z: 95 + R() * 27, p: R() * 30, v: 17 + R() * 9 }); } M.gm = gm;
  M.zz = []; for (let i = 0; i < 3; i++) { const g = new T.Group(), m = GM(0xffffff, 0.8); [[0, 0.8, 1.6, 0.35, 0], [0, 0, 2.0, 0.35, 0.78], [0, -0.8, 1.6, 0.35, 0]].forEach(([x, y, w, h, a]) => { const b = new T.Mesh(new T.BoxGeometry(w, h, 0.35), m); b.position.set(x, y, 0); b.rotation.z = a; g.add(b); }); world.add(g); M.zz.push(g); }
}
const ronWind = t => { const u = ((t % 4.4) + 4.4) % 4.4; return u < 2.2 ? 0 : u < 2.6 ? (u - 2.2) / 0.4 : u < 4.0 ? 1 : (4.4 - u) / 0.4; };
function ronfTick() {
  const M = MAP; if (!M || !M.mob) return;
  for (const c of M.mob) { const p = mobPos(c, time), h = Math.abs(Math.sin(time * 5 + c.p * 9)); c.x = p.x; c.dir = p.dir; if (c.g) { c.g.position.set(p.x, (c.y || 0) + h * 0.7, c.z); c.g.rotation.set(0, p.dir > 0 ? 0 : Math.PI, Math.sin(time * 10 + c.p) * 0.09); } }
  for (const p of M.pil) if (p.o3) { const k = p.squash || 0; p.o3.scale.y = 1 - k * 0.5; }
  const w = ronWind(time); M.gm.opacity = 0.6 * w; for (const g of M.gust) g.o.position.set(-16 + ((time * g.v + g.p) % 34), g.y, g.z);
  M.zz.forEach((g, i) => { const u = ((time * 0.35 + i / 3) % 1); g.position.set(-24 + u * 9, 24 + u * 11, 138); g.scale.setScalar(0.6 + u * 1.5); g.rotation.z = Math.sin(time * 2 + i) * 0.2; }); if (M.chev) M.chev.forEach(c => { c.m.material.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(time * 9 - c.k * 1.3)); });
}
function ronfHit(r, dt) { const M = MAP; if (!M || !M.mob) return; mobHit(r, M.mob, 1.45, 1.35); if (r.pos.z > M.wind[0] && r.pos.z < M.wind[1] && r.pos.y > -1 && r.pos.y < 6) r.pos.x += ronWind(time) * 4.3 * (dt || 0.0167); slideHit(r); }
function ronfBot(M, r) {
  const z = r.pos.z; if (z > 26 && z < 51.5) return nearest(RON_L, r.pos.x) + (r.miss && z < 36 ? 2 : 0);
  if (z > 90 && z < 123) return -1.6 - ronWind(time + 0.3) * (2.2 + r.react * 1.6);
  const near = M.mob.some(c => c.z > z - 1 && c.z - z < 9); if (near) return bestLane(r, -5, 5, (x, zz, t) => { let s = 0; for (const c of M.mob) { const d = Math.hypot(mobPos(c, t).x - x, c.z - zz); if (d < 2.3) s += (2.3 - d) * 2; } return s; });
  if (z > 156 && z < 206) return wander(r, -5, 5); return wander(r, -4.2, 4.2);
}

/* ---- D. Gribouillistan : cahier géant, ponts-crayons, règle, gommes, avions en papier, peinture qui glisse, taille-crayon ---- */
const GRI_L = [-4.6, 0, 4.6];
function gribBuild(M) {
  ['grib', 'grib_avion', 'grib_colle', 'grib_gomme'].forEach(n => mapCol(n, { papier: 0xfffaf0, blanc: 0xffffff }));
  const Q = { mat: 'papier', sz: 8, trim: 0x2a7ae0, under: 0xe8a04a, rail: 0xffc62e, post: 0xe8303f }, regle = s => { mPut('grib_regle', g => { s.piv.children.slice().forEach(o => s.piv.remove(o)); s.piv.parent.children.filter(o => o !== s.piv).forEach(o => { o.visible = false; }); const o = g.clone(); o.scale.x = s.L / 6.1; s.piv.add(o); }); };
  const gom = (z, a, v, p, y) => { block(z, 0, a, v, p, { y: y || 0, mk: true }); }; const ruler = (z, w, y, L) => { sweeper(z, w, y, L); regle(sweepers[sweepers.length - 1]); };
  mplat(M, -8, 8, -9.6, 14, 0, Q); GRI_L.forEach(x => { const p = plat(x - 1.2, x + 1.2, 13.9, 31.1, 0, 0xffffff); p.mesh.visible = false; });
  mplat(M, -6.5, 6.5, 31, 66, 0, Q); ruler(39, 1.6); gom(48, 3.6, 1.5, 0); gom(56, 3.6, -1.7, 2);
  M.av = [mover(0, 6.6, 68, 74.6, 0.1, 2.2, 0.9, 0), mover(0, 6.6, 76.6, 83.2, 0.1, 2.2, -1.0, 1.6)];
  mplat(M, -6.5, 6.5, 85.2, 126, 0, Q); ballZone(125, 87, -4, 3.7, 2.3); M.pud = [];
  [[-3, 94, 3.1, 0xff5a7a], [3.2, 100, 3, 0x3a9aff], [-1.6, 107.5, 3.4, 0xffc61a], [3.4, 115, 2.9, 0x5ac84a], [-3.4, 118.5, 2.8, 0xa05aff]].forEach(([x, z, r, c]) => { const p = discPlat(x, z, r, 0.02, c); p.mesh.visible = false; p.ice = true; const R = rng(z | 0), S = new T.Shape(); for (let i = 0; i <= 26; i++) { const a = i / 26 * 6.283, q = r * (i % 26 % 3 === 0 ? 1.12 : 0.9) * (0.94 + R() * 0.12); i ? S.lineTo(Math.cos(a) * q, Math.sin(a) * q) : S.moveTo(Math.cos(a) * q, Math.sin(a) * q); } const m = new T.Mesh(new T.ShapeGeometry(S), PM(c, 140)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.035, z); world.add(m); for (let k = 0; k < 5; k++) { const a = R() * 6.28, d = r * (1.2 + R() * 0.4), q = new T.Mesh(new T.CircleGeometry(0.16 + R() * 0.3, 12), PM(c, 140)); q.rotation.x = -Math.PI / 2; q.position.set(x + Math.cos(a) * d, 0.035, z + Math.sin(a) * d); world.add(q); } });
  const BK = [0xe8303f, 0x2a8fe0, 0x4fd05a, 0xffc62e, 0x7a3fd0, 0xff8a2a]; for (let i = 0; i < 6; i++) { mplat(M, -5.5, 5.5, 126 + i * 3, 129 + i * 3, 1.1 * (i + 1), { mat: BK[i], trim: 0xfff4dc, under: BK[i], deep: 3 }); }
  mplat(M, -6.5, 6.5, 144, 170, 6.6, { ...Q, deep: 3 }); ruler(151, 1.8, 6.6); ruler(162, -1.9, 6.6);
  mkSlide(M, { z0: 170, L: 26, kick: 5, H: 6.6, half: 6.5, cols: [0xff5a7a, 0xff9a2a, 0xffd23f, 0x5ac84a, 0x3a9aff, 0xa05aff], rim: 0xfff4dc, boost: [[0, 178], [-4, 186]] });
  mplat(M, -7.5, 7.5, 206, 262, 0, Q); gom(216, 4.2, 1.9, 0); ruler(230, 2.0); ballZone(243, 208, -5, 4.7, 2.4); finishZ = 246;
  for (let i = 0; i < 15; i++) for (let k = 0; k < 2; k++) box(1, 0.05, 1, (i + k) % 2 ? 0x2a5ae0 : 0xffffff, -7 + i, 0.03, 246.5 + k);
  cp(-6, -4.6, 4.6); cp(12.4, 0, 0, 0, GRI_L); cp(32); cp(64.5); cp(86.4); cp(145, -4, 4, 6.6); cp(207.4, -4, 4); forMerge(0);
  mPut('grib_crayon', g => { GRI_L.forEach((x, i) => { const o = mTint(g, [0xe8303f, 0x2a8fe0, 0x4fd05a][i]); o.position.set(x, 0, 22.6); o.scale.set(1.42, 1.3, 1.03); world.add(o); }); [-8.7, 8.7].forEach((x, i) => { const o = mTint(g, i ? 0x2a8fe0 : 0xe8303f); o.position.set(x, 4.4, 246); o.rotation.x = -Math.PI / 2; o.scale.set(1.5, 1.5, 0.72); world.add(o); }); });
  mPut('grib_gomme', g => blocks.forEach(b => { if (!b.mk) return; b.m.children.slice().forEach(o => b.m.remove(o)); const o = g.clone(); o.scale.set(0.8, 0.9, 0.86); o.position.y = b.y; b.m.add(o); }));
  mPut('grib_avion', g => M.av.forEach(p => { p.mesh.children.slice().forEach(o => p.mesh.remove(o)); p.mesh.material = new T.MeshBasicMaterial({ visible: false }); const o = g.clone(); o.traverse(m => { if (m.isMesh) m.material.side = T.DoubleSide; }); o.scale.set(1.2, 1, 1.07); o.position.set(0, 0.53, -0.4); p.mesh.add(o); p.pl = o; }));
  const ban = new T.Group(), cols = [0xe8303f, 0xffc62e, 0x2a8fe0, 0x4fd05a, 0xff8a2a]; for (let i = 0; i < 12; i++) { const t = i / 11, s = new T.Shape(); s.moveTo(-0.7, 0); s.lineTo(0.7, 0); s.lineTo(0, -1.5); const m = new T.Mesh(new T.ShapeGeometry(s), new T.MeshLambertMaterial({ color: new T.Color(cols[i % 5]).convertSRGBToLinear(), side: T.DoubleSide })); m.position.set(-7.7 + 15.4 * t, 10.4 - 6 * t * (1 - t), 246); ban.add(m); } world.add(ban);
  loadMapGlb('maps/grib_colle.glb', null, null).then(g => { MAP_ROLL.colle = g; });
}
const MAP_ROLL = {};
function gribTick() { const M = MAP; if (!M || !M.av) return; for (const p of M.av) if (p.pl) { p.pl.rotation.z = Math.cos(time * p.spd + p.ph) * -0.12 * Math.sign(p.spd); p.pl.position.y = 0.53; } if (M.chev) M.chev.forEach(c => { c.m.material.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(time * 9 - c.k * 1.3)); }); }
function gribHit(r) { slideHit(r); }
function gribBot(M, r) {
  const z = r.pos.z; if (z > 9 && z < 32) { if (r.pl == null || z < 9.6) r.pl = nearest(GRI_L, r.pos.x + (Math.random() - 0.5) * 3); return r.pl + (r.miss && z > 18 && z < 21 ? 1.6 : 0); }
  if (z > 64 && z < 84) return moverBot(r, M.av, 0); if (z > 168 && z < 202) return wander(r, -5, 5); return wander(r, -4.2, 4.2);
}

/* ---- E. Flipperator : flipper géant à escalader, la couronne tout en haut ---- */
const FLP = [[-10, 0], [14, 0], [44, 5.1], [64, 5.1], [94, 10.2], [110, 10.2], [126, 13.4], [146, 13.4]];
const flipY = z => { for (let i = 1; i < FLP.length; i++) if (z <= FLP[i][0]) { const [a, b] = FLP[i - 1], [c, d] = FLP[i]; return b + (d - b) * clamp((z - a) / (c - a), 0, 1); } return 13.4; };
const flipA = t => { const u = ((t % 2.6) + 2.6) % 2.6; return u < 0.14 ? u / 0.14 : u < 0.5 ? 1 : u < 1.0 ? 1 - (u - 0.5) / 0.5 : 0; };
function flipBuild(M) {
  const S = (x0, x1, z0, z1) => { const p = plat(x0, x1, z0, z1, 0, 0xffffff); p.mesh.visible = false; p.slope = flipY; p.rail = false;
    const cuts = [z0, ...FLP.map(f => f[0]).filter(z => z > z0 && z < z1), z1], P = [], I = [], U = []; cuts.forEach((z, i) => { const y = flipY(z); P.push(x0, y, z, x1, y, z); U.push(x0 / 8, z / 8, x1 / 8, z / 8); if (i) { const a = i * 2 - 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); const h = g.toNonIndexed(); h.computeVertexNormals(); world.add(new T.Mesh(h, mapTex('flip'))); const P2 = P.map((v, i) => i % 3 === 1 ? v - 1.6 : v), g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.Float32BufferAttribute(P2, 3)); g2.setIndex(I); g2.computeVertexNormals(); world.add(new T.Mesh(g2, new T.MeshPhongMaterial({ color: 0x140a3a, side: T.DoubleSide }))); };
  S(-9.4, 9.4, -10, 25); S(-9.4, -3, 25, 30); S(3, 9.4, 25, 30); S(-9.4, 9.4, 30, 146);
  const hole = GM(0xff3a7a, 1); [[-3, 27.5, 0.2, 5], [3, 27.5, 0.2, 5], [0, 25, 6, 0.2], [0, 30, 6, 0.2]].forEach(([x, z, w, d]) => { const m = new T.Mesh(new T.BoxGeometry(w, 0.12, d), hole); m.position.set(x, flipY(z) + 0.05, z); m.rotation.x = -Math.atan(0.17); world.add(m); });
  M.arr = []; [[0, 6], [0, 9], [0, 36], [0, 40], [-5, 66], [5, 66], [0, 80], [0, 84], [0, 112], [0, 116], [0, 120]].forEach(([x, z], i) => { const s = new T.Shape(); s.moveTo(-1.6, 0); s.lineTo(0, 1.2); s.lineTo(1.6, 0); s.lineTo(1.6, -0.7); s.lineTo(0, 0.5); s.lineTo(-1.6, -0.7); s.closePath(); const m = new T.Mesh(new T.ShapeGeometry(s), new T.MeshBasicMaterial({ color: [0x4fe8ff, 0xff5ad0, 0xffe04a][i % 3], side: T.DoubleSide, transparent: true })), h = new T.Group(), gr = (flipY(z + 0.5) - flipY(z - 0.5)); h.position.set(x, flipY(z) + 0.07, z); h.rotation.x = -Math.atan(gr); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI; m.scale.y = 1; h.add(m); world.add(h); M.arr.push({ m, i }); });
  M.buns = [[-5.5, 34], [0, 34.5], [5.5, 34], [-3, 40], [3, 40], [-6, 70], [0, 71], [6, 70], [-3, 77, 2.6], [4, 83, 3], [-5, 88, 2.4], [2, 90, 3], [-4, 115], [4, 115], [0, 121.5, 4.5]].map(([x, z, amp], i) => ({ x, z, R: 1.2, y: flipY(z), amp: amp || 0, v: 1.1 + (i % 3) * 0.25, p: i, tilt: -Math.atan(flipY(z + 0.5) - flipY(z - 0.5)) }));
  sweeper(51, 1.7, 5.1, 7.6); sweeper(59, -1.9, 5.1, 7.6); sweeper(102, 2.1, 10.2, 7.8); ballZone(126, 66, -7.5, 7.5, 1.35, 13.4); ballZone(62, 31, -7.5, 7.5, 2.2, 5.1);
  [[6.75, 13.72], [6.5, 14], [5.1, 14.25], [4.9, 14.5]].forEach(([r, y]) => { discPlat(0, 140, r, y, 0xffd23f).mesh.visible = false; }); // podium plein : on monte dessus
  if (FINAL) crownAt(0, 15.7, 135); else { finishZ = 132; for (let i = 0; i < 18; i++) for (let k = 0; k < 2; k++) box(1, 0.05, 1, (i + k) % 2 ? 0x1b1b4f : 0xffffff, -8.5 + i, 13.43, 132.5 + k); }
  cp(-6, -5, 5); cp(31, -5, 5, flipY(31)); cp(47, -5, 5, 5.1); cp(65, -5, 5, flipY(65)); cp(96, -5, 5, 10.2); cp(127.5, -5, 5, 13.4); forMerge(0);
  M.buns.forEach((b, i) => mkBun(M, b, [0x4fe8ff, 0xff5ad0, 0x9aff5a][i % 3], 0xffffff, [0x2a78ff, 0xe8249a, 0x3ac04a][i % 3]));
  M.bats = [[-7.9, 18, 1], [7.9, 18, -1]].map(([x, z, s]) => ({ x, z, s, y: flipY(z), g: null })); mPut('flip_bat', g => M.bats.forEach(b => { b.g = g.clone(); b.g.position.set(b.x, b.y, b.z); b.g.rotation.x = -Math.atan(0.17); /* couché sur la pente */ world.add(b.g); }));
  loadMapGlb('maps/flip_bille.glb', null, null).then(g => { MAP_ROLL.bille = g; });
}
const batA = (b, t) => { const a = 0.5 - flipA(t) * 1.0; return b.s > 0 ? a : Math.PI - a; }; // angle du batteur (au repos il descend vers les joueurs, puis il claque vers le haut)
function flipTick(dt) {
  const M = MAP; if (!M || !M.bats) return; for (const b of M.bats) if (b.g) b.g.rotation.y = batA(b, time);
  for (const b of M.buns) { if (b.amp) { b.x = b.x0 + b.amp * Math.sin(time * b.v + b.p); b.g.position.x = b.x; } if (b.t > 0) b.t = Math.max(0, b.t - dt * 4); const k = 1 + 0.22 * Math.sin(b.t * Math.PI); b.g.scale.set(k, 2 - k, k); }
  for (const a of M.arr) a.m.material.opacity = 0.3 + 0.7 * Math.max(0, Math.sin(time * 5 - a.i * 0.9));
}
function flipHit(r) {
  const M = MAP; if (!M || !M.bats) return; bunHit(r, M); if (r.pos.y > flipY(r.pos.z) - 2) r.pos.x = clamp(r.pos.x, -8.5, 8.5); if (r.pos.z < -9.5) r.pos.z = -9.5; if (r.pos.z > 137.5) r.pos.z = 137.5;
  for (const b of M.bats) { const a = batA(b, time), ux = Math.cos(a), uz = -Math.sin(a), px = r.pos.x - b.x, pz = r.pos.z - b.z, t = clamp(px * ux + pz * uz, 0, 5.7), dx = px - ux * t, dz = pz - uz * t, d = Math.hypot(dx, dz) || 0.01, ry = r.pos.y - b.y; if (d > 1.35 || ry > 1.5 || ry < -0.8) continue;
    const u = ((time % 2.6) + 2.6) % 2.6; if (u < 0.32) { if (!(r.fly > 0)) { r.pos.z += 0.3; r.vel.set(ux * 1.5 * b.s * 0, 9, 13); r.grounded = false; r.fly = 0.85; r.inv = 0.5; if (r === me) { buzz(40); sfx('jump'); } } } else { r.pos.x = b.x + ux * t + dx / d * 1.35; r.pos.z = b.z + uz * t + dz / d * 1.35; } }
}
function flipBot(M, r) {
  const z = r.pos.z; if (z > 125) { if (z > 132 && MAP.type === 'final') { r.extHold = true; r.holdZ = 135; } return 0; }
  if (z > 9 && z < 19) return r.react > 0.5 ? 0 : wander(r, -5, 5); if (z >= 19 && z < 31) return r.pos.x >= 0 ? 5.8 : -5.8;
  return bestLane(r, -7.4, 7.4, (x, zz, t) => { let s = 0; for (const b of M.buns) { const bx = b.amp ? b.x0 + b.amp * Math.sin(t * b.v + b.p) : b.x, d = Math.hypot(bx - x, b.z - zz); if (d < 2.3) s += (2.3 - d) * 1.6; } for (const b of balls) { const p = b.m.position, bz = p.z - 7 * (t - time), d = Math.hypot(p.x - x, bz - zz); if (d < 2.2) s += (2.2 - d) * 1.6; } return s; }, 1.85);
}
const RACES = ['toboggan', 'marteaux', 'bonbon', 'nuit', 'atelier', 'volcan', 'arcenciel', 'pirate', 'jungle', 'foraine', 'ronf', 'grib'];
/* ---- objets 3D Higgsfield (props) : remplacent les formes simples du décor ---- */
const PROP_HIDE = /^(CLD\d+_|ISL\d+_|ISN\d+_|BLP_|DEC_donut|DEC_spr\d|DEC_l(stick|pop|sw)\d|DEC_gum\d|ENV_pad\d|ENV_bear)/;
const PROP_FIX = { donut: [Math.PI / 2, 0, 0], sucette: [Math.PI / 2, 0, 0], tr_etoile: [0, Math.PI / 2, 0], tr_coeur: [0, Math.PI / 2, 0], tr_flocon: [0, Math.PI / 2, 0], tr_flamme: [0, Math.PI / 2, 0], tr_piece: [0, Math.PI / 2, 0] };
const propCache = {};
const PROP_COL = { peau_banane: 1, chaussure_foot: 1 }; // objets Blender sans texture : on garde leurs couleurs
function loadProp(name) {
  if (!propCache[name]) propCache[name] = new Promise(res => {
    if (!loader) return res(null);
    loader.load('props/' + name + '.glb', gl => {
      try {
        const inner = gl.scene, fx = PROP_FIX[name]; if (fx) inner.rotation.set(fx[0], fx[1], fx[2]);
        inner.traverse(o => { if (o.isMesh) { if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); const map = o.material && o.material.map; if (map) map.encoding = T.sRGBEncoding; o.material = new T.MeshLambertMaterial({ map: map || null, color: map ? 0xffffff : PROP_COL[name] && o.material && o.material.color ? o.material.color.getHex() : 0xff6fbf, emissive: map ? 0xffffff : 0x000000, emissiveMap: map || null, emissiveIntensity: 0.16 }); } });
        const wrap = new T.Group(); wrap.add(inner); wrap.updateMatrixWorld(true);
        const b = new T.Box3().setFromObject(wrap), c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3());
        inner.position.set(-c.x, -b.min.y, -c.z);
        const k = 1 / (s.y || 1); const norm = new T.Group(); norm.add(wrap); wrap.scale.setScalar(k); norm.userData.aspect = s.x / (s.y || 1);
        res(norm);
      } catch (e) { res(null); }
    }, undefined, () => res(null));
  });
  return propCache[name];
}
// pose un objet : base au sol en (x, y, z), hauteur h, tourné de ry (0 = face vers le joueur qui arrive)
function prop(name, x, y, z, h, ry, w) {
  w = w || world;
  return loadProp(name).then(p => { if (!p || world !== w) return null; const o = p.clone(); o.position.set(x, y, z); o.scale.setScalar(h); o.rotation.y = Math.PI + (ry || 0); w.add(o); return o; });
}
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function propIslands(z0, z1, seed, w, yb) {
  const R = rng(seed);
  for (let z = z0; z < z1; z += 13) for (const side of [-1, 1]) {
    if (R() < 0.18) continue;
    const o = prop('ile', side * (19 + R() * 12), yb != null ? yb - R() * 2 : -9 - R() * 7, z + R() * 6, 7 + R() * 5, R() * 6.28, w);
    o.then(m => { if (m) floaters.push({ o: m, by: m.position.y, amp: 0.35 + R() * 0.3, sp: 0.5 + R() * 0.4, ph: R() * 6 }); });
  }
}
function ringIslands(cx, cz, w) { const R = rng(7); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28 + R() * 0.2, d = 27 + R() * 12; prop('ile', cx + Math.cos(a) * d, -16 + R() * 12, cz + Math.sin(a) * d, 8 + R() * 5, R() * 6.28, w).then(m => { if (m) floaters.push({ o: m, by: m.position.y, amp: 0.4, sp: 0.5 + R() * 0.3, ph: R() * 6 }); }); } }
/* ---- décor vivant : jardins, spectateurs, ballons, montgolfières, canons à confettis ---- */
let floaters = [], crowd = [], cannons = [], parts = [], doneSeen = 0;
// jardin flottant hors piste (plus bas que la piste, on ne peut pas marcher dessus)
function garden(w, x, z, wd, dp, y) {
  const g = new T.Group(); g.position.set(x, y, z); w.add(g);
  const gd = (UNIV[UKEY] || UNIV.def).gd;
  const top = new T.Mesh(new T.CylinderGeometry(1, 1, 0.7, 28), LM(gd[0])); top.scale.set(wd / 2, 1, dp / 2); top.position.y = -0.35; g.add(top);
  const rim = new T.Mesh(new T.CylinderGeometry(1, 0.55, 2.6, 28), LM(gd[1])); rim.scale.set(wd / 2 * 0.97, 1, dp / 2 * 0.97); rim.position.y = -1.95; g.add(rim);
  const tip = new T.Mesh(new T.ConeGeometry(1, 2.2, 20), LM(gd[2])); tip.scale.set(wd / 2 * 0.53, 1, dp / 2 * 0.53); tip.rotation.x = Math.PI; tip.position.y = -4.35; g.add(tip);
  floaters.push({ o: g, by: y, amp: 0.12, sp: 0.6, ph: x + z });
  return g;
}
function onGarden(g, name, dx, dz, h, ry) { return loadProp(name).then(p => { if (!p) return; const o = p.clone(); o.position.set(dx, 0, dz); o.scale.setScalar(h); o.rotation.y = Math.PI + (ry || 0); g.add(o); return o; }); }
function balloons(w, x, y, z, s) {
  const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(s || 1); w.add(g);
  const cols = [0xff4fa6, 0xffd23f, 0x8a4dff, 0x3fb4ff, 0xff9a2e, 0x7bff8a];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.28, bx = Math.cos(a) * 0.55, bz = Math.sin(a) * 0.55, by = 2.6 + (i % 2) * 0.5;
    const b = new T.Mesh(new T.SphereGeometry(0.48, 16, 12), new T.MeshPhongMaterial({ color: new T.Color(cols[i]).convertSRGBToLinear(), shininess: 80, specular: 0x666666 }));
    b.scale.y = 1.18; b.position.set(bx, by, bz); g.add(b);
    const st = new T.Mesh(new T.CylinderGeometry(0.015, 0.015, by - 0.45, 4), LM(0xffffff)); st.position.set(bx / 2, (by - 0.45) / 2, bz / 2); st.rotation.z = -bx * 0.3; st.rotation.x = bz * 0.3; g.add(st);
  }
  floaters.push({ o: g, by: y, amp: 0.15, sp: 1.6, ph: x * 0.3 + z, sway: 0.08 });
  return g;
}
function hotAir(w, x, y, z, h) { const R = rng(Math.round(x * 7 + z)); prop('montgolfiere', x, y, z, h, R() * 6, w).then(m => { if (m) floaters.push({ o: m, by: y, amp: 1.2, sp: 0.35, ph: R() * 6 }); }); }
function rainbow(w, x, y, z, r) {
  const g = new T.Group(), cols = [0xff4f8f, 0xff9a2e, 0xffdf38, 0x54dc70, 0x35c9ff, 0x8b5cff];
  cols.forEach((c, i) => {
    const band = new T.Mesh(new T.TorusGeometry(r - i * 0.52, 0.3, 6, 56, Math.PI), new T.MeshBasicMaterial({ color: new T.Color(c).convertSRGBToLinear(), fog: false }));
    g.add(band);
  });
  g.position.set(x, y, z); w.add(g); return g;
}
function cloneLook(i) {
  return loadChar(i).then(l => {
    if (!l || !T.SkeletonUtils) return null;
    const ud = l.userData; l.userData = {};
    let c; try { c = T.SkeletonUtils.clone(l); } catch (e) { c = null; } finally { l.userData = ud; }
    if (!c) return null;
    if (ud.bones) { const b = {}; for (const n in ud.bones) { const o = c.getObjectByName(n); if (o) { o.quaternion.copy(ud.bones[n].q); b[n] = { o, q: ud.bones[n].q.clone() }; } } c.userData.bones = b; }
    c.userData.h = ud.h;
    c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.scale.setScalar(1);
    return c;
  });
}
// spectateurs : persos de la partie qui sautent et applaudissent au bord
function fans(g, spots, w) {
  const ids = (field && field.length ? field : runners).map(r => r.ci);
  spots.forEach(([dx, dz, ry], k) => {
    const ci = ids[(k * 5 + 3) % Math.max(1, ids.length)];
    if (ci == null) return;
    cloneLook(ci).then(c => { if (!c || world !== w) return; c.position.set(dx, 0, dz); c.rotation.y = ry; c.scale.setScalar(1.15); g.add(c); crowd.push({ o: c, ph: k * 1.7 }); });
  });
}
function cannon(g, dx, dz, ry) { onGarden(g, 'canon', dx, dz, 2.4, ry).then(o => { if (o) cannons.push(o); }); }
// confettis 3D
/* ---- emotes en course (bulle au-dessus du perso, vue aussi en ligne) ---- */
const emoTex = {};
function emoSprite(e) {
  if (!emoTex[e]) {
    let tex = null;
    try { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext && cv.getContext('2d'); if (x && x.fillText) { x.fillStyle = '#ffffff'; x.beginPath(); x.arc(64, 60, 56, 0, 6.3); x.fill(); x.beginPath(); x.moveTo(50, 110); x.lineTo(64, 126); x.lineTo(78, 110); x.fill(); x.font = '76px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 64, 64); tex = new T.CanvasTexture(cv); tex.encoding = T.sRGBEncoding; } } catch (er) { tex = null; }
    emoTex[e] = new T.SpriteMaterial({ map: tex, color: tex ? 0xffffff : 0xffd23f, depthTest: false, fog: false });
  }
  const s = new T.Sprite(emoTex[e]); s.renderOrder = 10; return s;
}
function showEmote(r, e) {
  if (r === me && state !== 'lobby') qAdd('emote');
  if (!r || !r.mesh) return;
  if (r.emo) r.mesh.remove(r.emo.s);
  const s = emoSprite(e); s.position.y = 2.7; s.scale.setScalar(0.01); r.mesh.add(s); r.emo = { s, t: 0 };
  if (r === me) sfx('tap');
}
function myEmote(k) {
  const id = myEmotes[k], e = EMOTES.find(x => x.id === id); if (!e || !me) return;
  showEmote(me, e.e); show('emoWheel', false);
  if (NET.role === 'host') netSend({ t: 'emo', i: runners.indexOf(me), e: e.e }); else if (NET.role === 'guest') netSend({ t: 'emo', id: NET.id, e: e.e });
}
function emoUpdate(dt) {
  for (const r of runners) {
    if (!r.emo) continue; const o = r.emo; o.t += dt;
    const k = o.t < 0.25 ? o.t / 0.25 * 1.25 : o.t < 0.4 ? 1.25 - (o.t - 0.25) / 0.15 * 0.25 : o.t > 2.2 ? Math.max(0, 1 - (o.t - 2.2) / 0.3) : 1;
    o.s.scale.setScalar(1.3 * k); o.s.position.y = 2.7 + Math.sin(o.t * 6) * 0.06;
    if (o.t > 2.5) { r.mesh.remove(o.s); r.emo = null; }
  }
}
/* ---- traînées derrière le perso : petites formes 3D qui tournent puis rapetissent ---- */
const TRAIL_GLB = { etoiles: 'tr_etoile', coeurs: 'tr_coeur', neige: 'tr_flocon', feu: 'tr_flamme', or: 'tr_piece' };
const trailPool = [], trailMdl = {}; let trailT = 0;
function trailOf(r) { const id = r === me ? myTrail : (NET.role === 'host' && r.peer) ? r.peer.tr : (NET.role === 'guest' && NET.trs) ? NET.trs[runners.indexOf(r)] : null; return id && id !== 'none' ? TRAILS.find(t => t.id === id) : null; }
// modèle 3D de la traînée, centré (chargé une seule fois, null tant qu'il charge)
function trailModel(id) {
  if (!(id in trailMdl)) { trailMdl[id] = null; loadProp(TRAIL_GLB[id]).then(p => { if (!p) return; const g = new T.Group(); p.position.y = -0.5; g.add(p); trailMdl[id] = g; }); }
  return trailMdl[id];
}
// Casier : aperçu du coup spécial choisi, joué en boucle par le skin (même s'il est verrouillé)
const spPrev = { g: null, glove: null, peel: null, bub: null, t: 0, id: null };
function showSpecialUpdate(dt) {
  const o = UI.cur === 'chars' && tab === 'special' && spPick ? showLooks.find(q => q.k === 0) : null;
  const P = spPrev;
  if (!P.g) { P.g = new T.Group(); showScene.add(P.g); }
  if (!o) { P.g.visible = false; P.id = null; return; }
  if (P.id !== spPick.id) { P.id = spPick.id; P.t = 0; }
  if (!P.glove && SPM.gant) { P.glove = SPM.gant.clone(); P.glove.scale.setScalar(0.6); P.glove.rotation.x = Math.PI / 2; P.g.add(P.glove); }
  if (!P.peel && SPM.peau_banane) { P.peel = SPM.peau_banane.clone(); P.g.add(P.peel); }
  if (!P.bub) { P.bub = spBubble(); P.bub.scale.set(0.5, 0.5, 1); P.g.add(P.bub); }
  const L = o.look, id = spPick.id; L.rotation.order = id === 'tacle' ? 'YXZ' : 'XYZ'; // penché dans son propre axe
  P.t = (P.t + Math.min(dt || 0, 0.05)) % 1.8; const t = P.t;
  P.g.visible = true; P.g.position.copy(L.position); P.g.rotation.set(0, L.rotation.y, 0); P.g.scale.copy(L.scale);
  if (P.glove) P.glove.visible = false; if (P.peel) P.peel.visible = false; P.bub.visible = false;
  if (id === 'poing' && P.glove && t < 0.6) { P.glove.visible = true; P.glove.position.set(0.75, 0.75, Math.min(1, t / 0.1) * 0.45); }
  else if (id === 'banane' && P.peel) {
    const as = SPM.peau_banane.userData.aspect || 1; P.peel.visible = true;
    if (t < 0.45) { P.peel.scale.setScalar(0.3 / as); P.peel.position.set(0.5, 0.55 + t, 0.1); P.peel.rotation.set(0, 0, t * 6); }
    else if (t < 0.9) { const u = (t - 0.45) / 0.45; P.peel.scale.setScalar((0.3 + 0.45 * u) / as); P.peel.position.set(0.5 * (1 - u), 1 * (1 - u) + Math.sin(u * Math.PI) * 0.9, -0.85 * u); P.peel.rotation.set(0, u * 6, 0); }
    else { P.peel.scale.setScalar(0.75 / as); P.peel.position.set(0, 0.02, -0.85); P.peel.rotation.set(0, 0, 0); }
  } else if (id === 'tacle') {
    P.bub.visible = true; P.bub.position.set(0, 1.35 + Math.sin(time * 9) * 0.05, -0.35);
    if (t < 0.9) { const u = Math.sin(Math.min(1, t / 0.9) * Math.PI); L.rotation.x = -0.75; L.position.addScaledVector(new T.Vector3(Math.sin(L.rotation.y), 0, Math.cos(L.rotation.y)), u * 0.5 * L.scale.x); P.g.position.copy(L.position); }
  }
}
// Casier : aperçu de la traînée choisie, qui sort derrière le skin (même si elle est verrouillée)
const showTr = []; let showTrT = 0;
function showTrailUpdate(dt) {
  dt = Math.min(dt || 0, 0.05);
  const o = UI.cur === 'chars' && tab === 'trails' && trPick && trPick.id !== 'none' ? showLooks.find(q => q.k === 0) : null;
  showTrT -= dt;
  if (o && showTrT <= 0) {
    showTrT = 0.08;
    const mdl = trailModel(trPick.id);
    if (mdl) {
      let p = showTr.find(q => q.life <= 0 && q.id === trPick.id);
      if (!p && showTr.filter(q => q.id === trPick.id).length < 18) { p = { m: mdl.clone(), id: trPick.id, life: 0, v: new T.Vector3() }; showTr.push(p); showScene.add(p.m); }
      if (p) {
        const L = o.look, s = L.scale.x, yaw = L.rotation.y, bx = -Math.sin(yaw), bz = -Math.cos(yaw);
        p.s = s; p.life = 1.1; p.m.visible = true; p.spin = (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 3);
        p.m.rotation.set((Math.random() - 0.5) * 0.6, Math.random() * 6.3, (Math.random() - 0.5) * 0.6);
        p.m.position.set(L.position.x + (bx * 0.4 + (Math.random() - 0.5) * 0.45) * s, L.position.y + (0.2 + Math.random() * 0.3) * s, L.position.z + (bz * 0.4 + (Math.random() - 0.5) * 0.3) * s);
        p.v.set(bx * 0.9 * s, 0.25 * s, bz * 0.9 * s);
      }
    }
  }
  for (const p of showTr) {
    if (p.life <= 0 || !o || p.id !== trPick.id) { if (p.m.visible) { p.m.visible = false; p.life = 0; } continue; }
    p.life -= dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.y += p.spin * dt;
    p.m.scale.setScalar(Math.max(0.001, (p.id === 'neige' ? 0.42 : 0.32) * p.s * Math.min(1, p.life / 0.6)));
    if (p.life <= 0) p.m.visible = false;
  }
}
function trailUpdate(dt) {
  trailT -= dt;
  if (trailT <= 0 && (state === 'play' || state === 'count' || state === 'end' || state === 'warmup')) {
    trailT = 0.045;
    for (const r of runners) {
      const t = trailOf(r); if (!t || r.out || !r.mesh.visible) continue;
      const lp = r._tp || (r._tp = r.pos.clone()), mv = Math.hypot(r.pos.x - lp.x, r.pos.z - lp.z) + Math.abs(r.pos.y - lp.y); lp.copy(r.pos);
      if (mv < 0.04) continue;
      const mdl = trailModel(t.id); if (!mdl) continue;
      let p = trailPool.find(q => q.life <= 0 && q.id === t.id);
      if (!p) { if (trailPool.filter(q => q.id === t.id).length >= 40) continue; p = { m: mdl.clone(), id: t.id, life: 0 }; trailPool.push(p); }
      if (p.m.parent !== world) world.add(p.m);
      p.life = 0.7; p.m.visible = true; p.spin = (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 3);
      p.m.rotation.set((Math.random() - 0.5) * 0.6, Math.random() * 6.3, (Math.random() - 0.5) * 0.6);
      // part des pieds et traîne au sol, derrière le perso
      const vl = Math.hypot(r.vel.x, r.vel.z) || 1; p.m.position.set(r.pos.x - r.vel.x / vl * 0.45 + (Math.random() - 0.5) * 0.5, r.pos.y + 0.25 + Math.random() * 0.2, r.pos.z - r.vel.z / vl * 0.45 + (Math.random() - 0.5) * 0.5);
    }
  }
  for (const p of trailPool) { if (p.life <= 0) continue; p.life -= dt; p.m.scale.setScalar(Math.max(0.001, (p.id === 'neige' ? 0.65 : 0.5) * Math.min(1, p.life / 0.5))); p.m.rotation.y += p.spin * dt; p.m.position.y += dt * 0.25; if (p.life <= 0) p.m.visible = false; }
}
function burst(x, y, z, n) {
  const cols = [0xffd23f, 0xff4fa6, 0x5fd6ff, 0x7bff8a, 0xb06cff, 0xffffff];
  for (let i = 0; i < n; i++) {
    let p = parts.find(q => q.life <= 0);
    if (!p) { if (parts.length > 220) break; const m = new T.Mesh(new T.PlaneGeometry(0.22, 0.14), new T.MeshBasicMaterial({ color: cols[parts.length % cols.length], side: T.DoubleSide })); world.add(m); p = { m, v: new T.Vector3(), life: 0 }; parts.push(p); }
    if (p.m.parent !== world) world.add(p.m);
    p.m.visible = true; p.m.position.set(x, y, z); p.life = 2.2 + Math.random();
    p.v.set((Math.random() - 0.5) * 7, 9 + Math.random() * 7, (Math.random() - 0.5) * 7); p.rs = (Math.random() - 0.5) * 12;
  }
}
let playAcc = 0;
function livingUpdate(dt) {
  emoUpdate(dt); trailUpdate(dt); peelUpdate(dt);
  if (state === 'play') { playAcc += dt; if (playAcc >= 10) { addPlay(Math.round(playAcc)); playAcc = 0; } }
  for (const f of floaters) { if (!f.o.parent) continue; f.o.position.y = f.by + Math.sin(time * f.sp + f.ph) * f.amp; if (f.sway) f.o.rotation.z = Math.sin(time * f.sp * 0.8 + f.ph) * f.sway; if (f.spin) f.o.rotation.y += f.spin * dt; }
  for (const c of crowd) { if (!c.o.parent) continue; c.o.position.y = Math.abs(Math.sin(time * 5.5 + c.ph)) * 0.45; animLook(c.o, time * 11 + c.ph, 1.0); }
  for (const p of parts) { if (p.life <= 0) continue; p.life -= dt; p.v.y -= 14 * dt; p.v.multiplyScalar(1 - 0.9 * dt); p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += p.rs * dt; p.m.rotation.y += p.rs * 0.7 * dt; if (p.life <= 0) p.m.visible = false; }
  // un joueur passe l'arrivée -> les canons tirent
  if (field && (state === 'play' || state === 'end' || state === 'result')) {
    const d = field.reduce((a, r) => a + (r.done ? 1 : 0), 0);
    if (d > doneSeen) { doneSeen = d; for (const c of cannons) { const v = new T.Vector3(); c.getWorldPosition(v); burst(v.x, v.y + 2.2, v.z, 26); } }
  }
}
function finishDeco(w, fz, y, half) {
  const L = garden(w, -(half + 6), fz - 2, 8, 12, y - 1.6), Rg = garden(w, half + 6, fz - 2, 8, 12, y - 1.6);
  fans(L, [[1.2, -4, Math.PI / 2], [2.6, -1.5, Math.PI / 2], [1.2, 1, Math.PI / 2], [2.6, 3.5, Math.PI / 2]], w);
  fans(Rg, [[-1.2, -4, -Math.PI / 2], [-2.6, -1.5, -Math.PI / 2], [-1.2, 1, -Math.PI / 2], [-2.6, 3.5, -Math.PI / 2]], w);
  cannon(L, 1.5, 5.2, -Math.PI / 2 + 0.3); cannon(Rg, -1.5, 5.2, Math.PI / 2 - 0.3);
  onGarden(L, 'arbre', -2.2, -3, 5.5, 0.4); onGarden(Rg, 'palmier', 2.2, -3, 5.8, -0.4);
  balloons(w, -(half + 2.3), y, fz - 1, 1.1); balloons(w, half + 2.3, y, fz - 1, 1.1);
}
function startDeco(w, az, half) { balloons(w, -(half + 2.4), 0, az, 1.1); balloons(w, half + 2.4, 0, az, 1.1); }
// jardins décorés le long du parcours
function sideGardens(w, list, half) {
  const items = (UNIV[UKEY] || UNIV.def).items, hOf = n => n === 'cadeau' ? 1.8 : n === 'champignon' ? 3.4 : n === 'cupcake' ? 2.4 : n === 'tour' ? 6.2 : n === 'sucette' ? 6.5 : 5.6;
  const R = rng(half * 13 + list.length);
  list.forEach(([side, z], i) => {
    const g = garden(w, side * (half + 6.5), z, 8, 9, -2.4 - R() * 1.2);
    const a = items[i % items.length], b = items[(i + 3) % items.length];
    onGarden(g, a, side * -0.8, -1.6, hOf(a), R() * 6);
    onGarden(g, b, side * 1.6, 2.0, hOf(b) * 0.9, R() * 6);
    if (i % 2) onGarden(g, 'cadeau', side * -2.2, 2.6, 1.5, R() * 6);
  });
}
function endDeco(w) { // décor de fin propre à chaque map
  const mk = BKEY, E = MAPS[mk].ext; if (!E) return finishDeco(w, finishZ, 0, 6);
  const S = E.S, fz = finishZ;
  if (mk === 'toboggan') {
    const L = garden(w, -13, fz - 2, 9, 12, -3.6), R = garden(w, 13, fz + 2, 9, 12, -3.6);
    onGarden(L, 'palmier', -1.5, -3, 6.5, 0.3); onGarden(L, 'palmier', 2, 3, 5.5, 1.2); onGarden(L, 'ballonplage', 1.5, -1, 1.6, 0);
    onGarden(R, 'palmier', 1.5, -2, 6.2, -0.4); onGarden(R, 'ballonplage', -1.5, 2, 1.6, 1); onGarden(R, 'cadeau', 1.8, 3.5, 1.4, 0.5);
    hotAir(w, 24, 16, S + 40, 7); prop('dirigeable', -30, 20, S + 70, 7, -0.6, w);
  } else if (mk === 'marteaux') {
    propIslands(S + 10, S + 115, 51, w);
    [[-1, S + 20, 18], [1, S + 48, 22], [-1, S + 80, 20], [1, S + 104, 24], [-1, S + 112, 16]].forEach(([sd, z, h]) => prop('tour', sd * (24 + h * 0.4), -12, z, h, sd * 0.4, w));
    const L = garden(w, -13, fz + 4, 8, 10, 2.4), R = garden(w, 13, fz + 4, 8, 10, 2.4);
    onGarden(L, 'tonneau', 0, -2, 1.6, 0); onGarden(L, 'tonneau', 1.5, 0, 1.6, 1); onGarden(L, 'canon', -1, 2.5, 2.4, Math.PI / 2);
    onGarden(R, 'tonneau', 0, -2, 1.6, 2); onGarden(R, 'canon', 1, 2.5, 2.4, -Math.PI / 2); onGarden(R, 'arbre', -1.5, 0, 5, 0.3);
  } else if (mk === 'bonbon') {
    propIslands(S + 10, S + 115, 61, w);
    [[-1, S + 6], [1, S + 24], [-1, S + 52], [1, S + 64]].forEach(([s, z], i) => { const g = garden(w, s * 12, z, 7, 7, -2.6); onGarden(g, i % 2 ? 'cupcake' : 'ourson', 0, 0, i % 2 ? 2.6 : 3.2, s * 0.5); onGarden(g, 'sucette', s * -1.8, 2.2, 6 + i % 2, i); });
    const L = garden(w, -12.5, fz, 8, 10, -1.6), R = garden(w, 12.5, fz, 8, 10, -1.6);
    onGarden(L, 'sucette', 0, -2, 8, 0.3); onGarden(L, 'donut', 1.5, 2, 2.2, 0); onGarden(L, 'cupcake', -2, 2.5, 2.2, 0);
    onGarden(R, 'sucette', 0, -2, 8, -0.3); onGarden(R, 'ourson', -1.5, 2, 3, -0.5); onGarden(R, 'cadeau', 2, 2.5, 1.5, 0);
    hotAir(w, -25, 17, S + 50, 7);
  } else if (mk === 'nuit') {
    [[-1, S + 15, 10], [1, S + 45, 12], [-1, S + 75, 9], [1, S + 105, 11]].forEach(([sd, z, h], i) => prop('champignon', sd * (22 + i * 2), -12, z, h, i, w));
    prop('planete', 26, 22, S + 90, 12, 0.4, w); prop('planete', -34, 30, S + 40, 9, 1.3, w);
    const L = garden(w, -13, fz, 8, 10, 1.4), R = garden(w, 13, fz, 8, 10, 1.4);
    onGarden(L, 'champignon', 0, -1, 5, 0.3); onGarden(R, 'champignon', 0, 1, 4.5, 1.6); onGarden(L, 'cadeau', 2, 3, 1.4, 0); onGarden(R, 'cadeau', -2, -3, 1.4, 1);
  }
}
// Temple de la Jungle : pont d'arrivée (x -6..6, z 172..190, dessus à 5). Le GLB n'y met que des dalles lisses de même teinte :
// on pose par-dessus de vraies dalles de pierre texturées, un damier d'arrivée, des rebords dorés et des braseros. Rien n'est solide en plus : la collision reste celle de plat() (même emprise, même hauteur).
function templeDeck(w) {
  const X0 = -6, X1 = 6, Z0 = 172, Z1 = 190, Y = 5, W = X1 - X0, D = Z1 - Z0;
  const g = new T.Group(); w.add(g);
  const tex = (cv) => { const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4); return t; };
  let slabTex = null, checkTex = null;
  try {
    const cv = document.createElement('canvas'), CW = 8, CH = 12, P = 64; cv.width = CW * P; cv.height = CH * P; const x = cv.getContext('2d'), R = rng(172);
    x.fillStyle = '#4c5a3c'; x.fillRect(0, 0, cv.width, cv.height); // joints verdâtres
    const pal = ['#cdc59c', '#c1bc92', '#d6cea8', '#b7b88f', '#c9c6a2'], path = ['#e9d68c', '#e1cd80', '#efdd9a'];
    for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
      const mid = i === 3 || i === 4, c = (mid ? path : pal)[(R() * (mid ? 3 : 5)) | 0], px = i * P, py = j * P;
      x.fillStyle = c; x.beginPath(); x.roundRect ? x.roundRect(px + 3, py + 3, P - 6, P - 6, 9) : x.rect(px + 3, py + 3, P - 6, P - 6); x.fill();
      x.fillStyle = 'rgba(255,255,240,.28)'; x.fillRect(px + 9, py + 6, P - 18, 4); // reflet du bord haut
      x.fillStyle = 'rgba(70,80,50,.14)'; x.fillRect(px + 6, py + P - 10, P - 12, 5); // ombre du bord bas
      x.fillStyle = 'rgba(90,100,60,.16)'; for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(px + 8 + R() * (P - 16), py + 10 + R() * (P - 20), 2 + R() * 5, 0, 6.3); x.fill(); }
      if (!mid && R() < 0.38) { x.fillStyle = 'rgba(96,150,60,.5)'; x.beginPath(); x.arc(px + (R() < 0.5 ? 6 : P - 6), py + (R() < 0.5 ? 6 : P - 6), 9 + R() * 6, 0, 6.3); x.fill(); } // mousse dans un coin
      if (mid) { x.fillStyle = '#d99a14'; x.beginPath(); x.moveTo(px + P / 2, py + 17); x.lineTo(px + P / 2 + 13, py + P / 2); x.lineTo(px + P / 2, py + P - 17); x.lineTo(px + P / 2 - 13, py + P / 2); x.closePath(); x.fill(); x.fillStyle = '#ffd23f'; x.beginPath(); x.moveTo(px + P / 2, py + 23); x.lineTo(px + P / 2 + 8, py + P / 2); x.lineTo(px + P / 2, py + P - 23); x.lineTo(px + P / 2 - 8, py + P / 2); x.closePath(); x.fill(); } // losange d'or sur le chemin
      if (R() < 0.12) { x.strokeStyle = 'rgba(60,70,40,.5)'; x.lineWidth = 1.5; x.beginPath(); let qx = px + 10 + R() * 40, qy = py + 8; x.moveTo(qx, qy); for (let k = 0; k < 3; k++) { qx += (R() - 0.5) * 18; qy += 14; x.lineTo(qx, qy); } x.stroke(); }
    }
    slabTex = tex(cv);
    const c2 = document.createElement('canvas'); c2.width = 12 * 32; c2.height = 2 * 32; const y = c2.getContext('2d');
    for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) { y.fillStyle = (i + j) % 2 ? '#1b1b2f' : '#ffffff'; y.fillRect(i * 32, j * 32, 32, 32); }
    checkTex = tex(c2);
  } catch (e) { slabTex = checkTex = null; }
  const mkMat = (map, col) => { const m = new T.MeshPhongMaterial({ color: map ? 0xffffff : new T.Color(col).convertSRGBToLinear(), map, shininess: 10, specular: 0x111111 }); m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const deck = new T.Mesh(new T.PlaneGeometry(W, D), mkMat(slabTex, 0xc9c29a)); deck.rotation.x = -Math.PI / 2; deck.position.set(0, Y + 0.02, (Z0 + Z1) / 2); g.add(deck);
  const chk = new T.Mesh(new T.PlaneGeometry(12, 2), mkMat(checkTex, 0xffffff)); chk.rotation.x = -Math.PI / 2; chk.position.set(0, Y + 0.025, 183); chk.material.polygonOffsetFactor = -3; chk.material.polygonOffsetUnits = -3; g.add(chk); // ligne d'arrivée (finishZ = 182)
  // rebords : muret de pierre bas, liseré d'or, bornes d'angle avec braseros
  const stone = PM(0xb8b48a, 20), gold = PM(0xffc21a, 90), dark = PM(0x6b6a50, 20);
  const bar = (cx, cz, sx, sz) => { const b = new T.Mesh(new T.BoxGeometry(sx, 0.4, sz), stone); b.position.set(cx, Y + 0.2, cz); g.add(b); const t = new T.Mesh(new T.BoxGeometry(sx * (sx > sz ? 1 : 0.4), 0.08, sz * (sz > sx ? 1 : 0.4)), gold); t.position.set(cx, Y + 0.43, cz); g.add(t); };
  bar(X0 + 0.25, (Z0 + Z1) / 2, 0.5, D); bar(X1 - 0.25, (Z0 + Z1) / 2, 0.5, D);
  bar(-4.3, Z1 - 0.25, 3.4, 0.5); bar(4.3, Z1 - 0.25, 3.4, 0.5);
  [[-7, 181.5], [7, 181.5]].forEach(([px, pz]) => { const b = new T.Mesh(new T.BoxGeometry(2, 1.25, 2), stone); b.position.set(px, 4.375, pz + 1); g.add(b); const t = new T.Mesh(new T.BoxGeometry(2.1, 0.08, 2.1), gold); t.position.set(px, 4.99, pz + 1); g.add(t); }); // plinthes sous les piliers de l'arche (ils flottaient au-dessus du palier à 3.8)
  const flameM = GM(0xff8a1a, 0.9), flameM2 = GM(0xffd23f, 0.95);
  [[X0 + 0.25, Z0 + 0.4], [X1 - 0.25, Z0 + 0.4], [X0 + 0.25, Z1 - 0.4], [X1 - 0.25, Z1 - 0.4]].forEach(([px, pz]) => {
    const post = new T.Mesh(new T.CylinderGeometry(0.42, 0.5, 1.5, 10), stone); post.position.set(px, Y + 0.75, pz); g.add(post);
    const ring = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.12, 10), gold); ring.position.set(px, Y + 1.0, pz); g.add(ring);
    const bowl = new T.Mesh(new T.CylinderGeometry(0.62, 0.38, 0.38, 10), dark); bowl.position.set(px, Y + 1.69, pz); g.add(bowl);
    const f1 = new T.Mesh(new T.ConeGeometry(0.4, 1.05, 8), flameM); f1.position.set(px, Y + 2.4, pz); g.add(f1);
    const f2 = new T.Mesh(new T.ConeGeometry(0.22, 0.7, 8), flameM2); f2.position.set(px, Y + 2.28, pz); g.add(f2);
  });
}
const MAP_PROPS = {
  jungle(w) { templeDeck(w); },
  volcan(w) {
    // Les îles de basalte, volcans, palmiers, cristaux et coulées de lave sont dans maps/volcan.glb.
    startDeco(w, 11, 6); finishDeco(w, 312, 3, 6);
    hotAir(w, 26, 18, 70, 7); prop('dirigeable', -28, 20, 150, 7, -0.6, w);
  },
  tourni() { }, glou() { }, ronf(w) { balloons(w, -9.6, -0.3, 11, 1.1); balloons(w, 9.6, -0.3, 11, 1.1); }, grib(w) { balloons(w, -10.4, -0.3, 9, 1.1); balloons(w, 10.4, -0.3, 9, 1.1); }, flip() { },
  foraine(w) { // stands, îles, grande roue et manège sont dans maps/foraine*.glb
    hotAir(w, 34, 22, 60, 7); hotAir(w, -34, 26, 200, 8); prop('dirigeable', -30, 24, 130, 7, -0.6, w);
  },
  atelier(w) {
    // Le village de jouets, les sapins, cadeaux, grues et l'usine finale sont dans maps/atelier.glb.
    startDeco(w, 11, 6); finishDeco(w, 270, 3.2, 7);
    prop('dirigeable', -28, 18, 90, 7, -0.6, w); hotAir(w, 27, 16, 60, 7); hotAir(w, -26, 20, 170, 8);
  },
  nuit(w) {
    // Champignons lumineux, lanternes, cristaux, îles et porte de lune sont dans maps/nuit.glb.
    startDeco(w, 11, 6); endDeco(w);
  },
  toboggan(w) {
    // Les îles, cascades, mousses et fanions d'origine viennent du GLB : ne pas les doubler.
    prop('dirigeable', -30, 18, 70, 7, -0.6, w);
    startDeco(w, 11, 6); endDeco(w);
    rainbow(w, 24, 2, 62, 11);
    hotAir(w, -26, 14, 40, 7); hotAir(w, 28, 18, 110, 8); hotAir(w, -24, 20, 160, 7);
  },
  marteaux(w) {
    // Les îles, cascades, tours, bannières, marteaux géants et murailles sont modélisés dans le GLB.
    prop('dirigeable', -28, 18, 60, 7, -0.6, w);
    startDeco(w, 11, 6); endDeco(w);
    hotAir(w, 26, 16, 50, 7); hotAir(w, -27, 19, 115, 8); hotAir(w, 30, 21, 210, 7);
  },
  bonbon(w) {
    propIslands(-10, 165, 31, w); prop('dirigeable', -26, 18, 40, 7, -0.6, w);
    startDeco(w, 11, 6); endDeco(w);
    [[-7.6, 56.5, -0.5], [7.6, 58.5, 0.5]].forEach(([x, z, r]) => prop('ourson', x, 0, z, 3.2, r, w));
    prop('donut', 11, 0.4, 92, 8.4, -0.35, w);
    [[-1, 4], [1, 30], [-1, 46], [1, 76], [-1, 108], [1, 126]].forEach(([s, z], i) => { const g = garden(w, s * 12, z, 7, 7, -2.6); onGarden(g, 'sucette', 0, 0, 6.5 + (i % 3), s * 0.5); onGarden(g, 'cupcake', s * -1.8, 2.2, 2.2, i); });
    [[1, 20], [-1, 85], [1, 140]].forEach(([s, z]) => { const g = garden(w, s * 12.5, z, 7, 7, -2.8); onGarden(g, 'arbre', 0, 0, 5.5, z); onGarden(g, 'cadeau', s * -1.8, 2, 1.6, z); });
    hotAir(w, 27, 15, 60, 7); hotAir(w, -28, 19, 120, 8);
  },
  arcenciel(w) {
    // Le parcours, les îles, cascades, arches et jardins sont modélisés dans le GLB.
    hotAir(w, -25, 16, 48, 7); hotAir(w, 27, 19, 122, 8); prop('dirigeable', -30, 22, 164, 7, -0.6, w);
  },
  hexa(w) {
    [[-70, 18, 90, 34, 0.12], [80, -4, -40, 22, -0.1], [-55, 30, -70, 12, 0.3], [60, 26, 70, 9, 0.2]].forEach(([x, y, z, h, sp], i) => prop('planete', x, y, z, h, 2.6 + i, w).then(m => {
      if (!m) return; floaters.push({ o: m, by: y, amp: 0.6, sp: 0.2, ph: i, spin: sp });
      if (i % 2 === 0) { const ring = new T.Mesh(new T.TorusGeometry(0.62, 0.05, 8, 48), new T.MeshLambertMaterial({ color: new T.Color(0xb36bff).convertSRGBToLinear(), emissive: 0x3a1060 })); ring.position.y = 0.5; ring.rotation.x = Math.PI / 2 - 0.35; m.add(ring); }
    }));
    for (let k = 0; k < 4; k++) {
      const a = k / 4 * 6.28 + 0.785 * 0 + 0.4, x = Math.cos(a) * 21, z = 10 + Math.sin(a) * 21, face = Math.atan2(-Math.cos(a), -Math.sin(a));
      const g = garden(w, x, z, 7, 7, -1.2);
      const ca = Math.cos(face), sa = Math.sin(face);
      fans(g, [[-1.5 * ca, 1.5 * sa, face], [1.5 * ca, -1.5 * sa, face]], w);
      onGarden(g, 'champignon', -2 * Math.sin(a), 0, 3.4, k);
      if (k % 2 === 0) cannon(g, 2 * Math.cos(a), 2 * Math.sin(a), face);
    }
  },
  couronne(w) {
    propIslands(-10, 175, 41, w); prop('dirigeable', 22, 20, 70, 7, 2.4, w);
    startDeco(w, 7, 6);
    const L = garden(w, -12, 154, 8, 12, 6.2), Rg = garden(w, 12, 154, 8, 12, 6.2);
    fans(L, [[1.5, -3, Math.PI / 2], [2.4, 0, Math.PI / 2], [1.5, 3, Math.PI / 2]], w);
    fans(Rg, [[-1.5, -3, -Math.PI / 2], [-2.4, 0, -Math.PI / 2], [-1.5, 3, -Math.PI / 2]], w);
    cannon(L, 1.5, 5, -Math.PI / 2 + 0.3); cannon(Rg, -1.5, 5, Math.PI / 2 - 0.3);
    onGarden(L, 'arbre', -2.4, -3, 5.5, 0); onGarden(Rg, 'palmier', 2.4, -3, 5.8, 0);
    sideGardens(w, [[-1, 20], [1, 44], [-1, 62], [1, 76]], 6);
    hotAir(w, -26, 18, 45, 8); hotAir(w, 28, 22, 100, 7);
  }
};
/* décor propre à chaque univers (immédiat, sans chargement) */
let seaMat = null;
const UDECO = {
  toboggan(w) { // mer turquoise sous la piste
    if (!seaMat) seaMat = new T.MeshPhongMaterial({ color: new T.Color(0x14c4d4).convertSRGBToLinear(), emissive: new T.Color(0x0a5a7a).convertSRGBToLinear(), shininess: 120, specular: 0xffffff });
    const sea = new T.Mesh(new T.PlaneGeometry(900, 900), seaMat); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -15, 90); w.add(sea);
    const foam = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    const R = rng(3);
    for (let i = 0; i < 40; i++) { const r = new T.Mesh(new T.RingGeometry(1.6, 2.1, 24), foam); r.rotation.x = -Math.PI / 2; const s = 2 + R() * 5; r.scale.setScalar(s); r.position.set((R() < 0.5 ? -1 : 1) * (16 + R() * 70), -14.95, -30 + R() * 260); w.add(r); }
  },
  arcenciel(w) { // mer turquoise lumineuse et nuages sous les îles, sans surface jouable cachée
    const cloudSea = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshPhongMaterial({ color: new T.Color(0x08c9ef).convertSRGBToLinear(), emissive: new T.Color(0x087aa8).convertSRGBToLinear(), shininess: 105, specular: 0xbfffff }));
    cloudSea.rotation.x = -Math.PI / 2; cloudSea.position.set(0, -16, 100); w.add(cloudSea);
    const R = rng(83), mat = new T.MeshBasicMaterial({ color: 0xc8ffff, transparent: true, opacity: 0.5, depthWrite: false });
    for (let i = 0; i < 34; i++) {
      const puff = new T.Mesh(new T.CircleGeometry(2 + R() * 3.5, 24), mat); puff.rotation.x = -Math.PI / 2;
      puff.scale.x = 1.5 + R(); puff.position.set((R() < 0.5 ? -1 : 1) * (10 + R() * 70), -15.94, -25 + R() * 260); w.add(puff);
    }
  },
  marteaux(w) { // mer de nuages bleue et rosée, fidèle à l'image de fond
    const cloudSea = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshPhongMaterial({ color: new T.Color(0x20cfff).convertSRGBToLinear(), emissive: new T.Color(0x087fc0).convertSRGBToLinear(), shininess: 115, specular: 0xffffff }));
    cloudSea.rotation.x = -Math.PI / 2; cloudSea.position.set(0, -16, 120); w.add(cloudSea);
    const R = rng(137), mist = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.48, depthWrite: false });
    for (let i = 0; i < 38; i++) {
      const puff = new T.Mesh(new T.CircleGeometry(2 + R() * 4.2, 24), mist); puff.rotation.x = -Math.PI / 2;
      puff.scale.x = 1.5 + R() * 1.2; puff.position.set((R() < 0.5 ? -1 : 1) * (9 + R() * 68), -15.92, -25 + R() * 300); w.add(puff);
    }
  },
  hexa(w) { // espace : étoiles, planètes, astéroïdes
    const n = 700, pos = new Float32Array(n * 3), R = rng(9);
    for (let i = 0; i < n; i++) { const a = R() * 6.283, b = Math.acos(R() * 1.6 - 0.6), r = 240; pos[i * 3] = Math.sin(b) * Math.cos(a) * r; pos[i * 3 + 1] = Math.cos(b) * r; pos[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r + 10; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
    w.add(new T.Points(g, new T.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: true, fog: false })));
    for (let i = 0; i < 12; i++) { const m = meteorMesh(); m.remove(m.children[0]); const a = i / 12 * 6.28 + R() * 0.3, d = 30 + R() * 25; m.position.set(Math.cos(a) * d, -6 + R() * 18, 10 + Math.sin(a) * d); m.scale.setScalar(1.5 + R() * 3); m.rotation.set(R() * 6, R() * 6, 0); w.add(m); floaters.push({ o: m, by: m.position.y, amp: 0.8, sp: 0.3 + R() * 0.3, ph: R() * 6, spin: (R() - 0.5) * 0.6 }); }
  },
  nuit(w) { // grande lune, étoiles, lac sombre, lucioles
    const n = 600, pos = new Float32Array(n * 3), R = rng(21);
    for (let i = 0; i < n; i++) { const a = R() * 6.283, b = Math.acos(R() * 0.95), r = 250; pos[i * 3] = Math.sin(b) * Math.cos(a) * r; pos[i * 3 + 1] = Math.cos(b) * r; pos[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r + 80; }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(pos, 3)); w.add(new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 1.5, fog: false })));
    const moon = new T.Mesh(new T.SphereGeometry(16, 32, 20), new T.MeshBasicMaterial({ color: 0xfff6d8, fog: false })); moon.position.set(-70, 75, 230); w.add(moon);
    [26, 38].forEach((r, i) => { const h = new T.Mesh(new T.SphereGeometry(r, 24, 16), new T.MeshBasicMaterial({ color: 0xbfd0ff, transparent: true, opacity: i ? 0.07 : 0.14, fog: false, depthWrite: false })); h.position.copy(moon.position); w.add(h); });
    const lake = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshPhongMaterial({ color: new T.Color(0x0d1440).convertSRGBToLinear(), emissive: new T.Color(0x0a1030).convertSRGBToLinear(), shininess: 140, specular: 0x8fa8ff })); lake.rotation.x = -Math.PI / 2; lake.position.set(0, -16, 90); w.add(lake);
    const fn = 160, fp = new Float32Array(fn * 3);
    for (let i = 0; i < fn; i++) { fp[i * 3] = (R() < 0.5 ? -1 : 1) * (5 + R() * 22); fp[i * 3 + 1] = -3 + R() * 9; fp[i * 3 + 2] = -10 + R() * 180; }
    const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(fp, 3));
    const ff = new T.Points(fg, new T.PointsMaterial({ color: 0xd8ff6a, size: 0.35, transparent: true, opacity: 0.9, depthWrite: false })); w.add(ff);
    floaters.push({ o: ff, by: 0, amp: 0.6, sp: 0.7, ph: 0, sway: 0.01 });
  },
  atelier(w) { // neige au sol, flocons qui tombent doucement
    const snow = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshLambertMaterial({ color: new T.Color(0x7fb2e0).convertSRGBToLinear() })); snow.rotation.x = -Math.PI / 2; snow.position.set(0, -16, 110); w.add(snow);
    const n = 500, pos = new Float32Array(n * 3), R = rng(17);
    for (let i = 0; i < n; i++) { pos[i * 3] = (R() - 0.5) * 70; pos[i * 3 + 1] = -4 + R() * 26; pos[i * 3 + 2] = -20 + R() * 310; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
    const fl = new T.Points(g, new T.PointsMaterial({ color: 0xffffff, size: 0.28, transparent: true, opacity: 0.9, depthWrite: false })); w.add(fl);
    floaters.push({ o: fl, by: 0, amp: 1.2, sp: 0.35, ph: 0, sway: 0.01 });
  },
  volcan(w) { // mer de lave, grands volcans fumants au loin
    const lava = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshBasicMaterial({ color: 0xff5a14 })); lava.rotation.x = -Math.PI / 2; lava.position.set(0, -3, 110); w.add(lava);
    const R = rng(29), crust = PM(0x3a2228, 20);
    for (let i = 0; i < 40; i++) { const c = new T.Mesh(new T.CylinderGeometry(2 + R() * 4, 3 + R() * 5, 0.6, 7), crust); c.position.set((R() < 0.5 ? -1 : 1) * (9 + R() * 50), -2.8, -20 + R() * 260); w.add(c); }
    [[-60, 140, 45], [70, 80, 38], [-45, 10, 30], [55, 230, 50]].forEach(([x, z, h]) => { const v = new T.Mesh(new T.ConeGeometry(h * 0.9, h, 10), PM(0x4a2a34, 20)); v.position.set(x, h / 2 - 3, z); w.add(v); const t = new T.Mesh(new T.CylinderGeometry(h * 0.16, h * 0.2, 1, 10), GM(0xff7a1a, 1)); t.position.set(x, h - 3.4, z); w.add(t);
      for (let k = 0; k < 3; k++) { const sm = new T.Mesh(new T.SphereGeometry(h * 0.18 + k * 2, 10, 8), new T.MeshLambertMaterial({ color: 0x8a7a80, transparent: true, opacity: 0.45 })); sm.position.set(x + k * 2, h + 1 + k * 5, z); w.add(sm); floaters.push({ o: sm, by: sm.position.y, amp: 1.2, sp: 0.3, ph: k + x }); } });
  },
  couronne(w) { // pièces d'or géantes qui tournent dans le ciel
    const R = rng(4);
    for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1; prop('piece', side * (18 + R() * 16), 4 + R() * 18, -5 + i * 12, 4 + R() * 4, 0, w).then(m => { if (m) floaters.push({ o: m, by: m.position.y, amp: 0.8, sp: 0.6, ph: i, spin: 0.9 + R() }); }); }
  }
};
/* ---- sols par univers : vraie matière (bois, pierre, chocolat, marbre) au lieu des tapis rayés ---- */
const FLOOR_MARK = /^(ENV_\w+?_(s|st|lane)\d+|ENV_\w*ch\d*_|ENV_start_(ck)?\d|ENV_\w+_h\d+_|ENV_disc\d+_(ray|star|top)|ENV_disctop|ENV_star\d|ENV_hxt|ENV_towertop|ENV_circ|DEC_chev|ENV_bridge_s)/;
const FLOOR_KEEP = /(bear|cane|jelly|wave|falls|hoop|tray|tunnel|pad|fin_ck|rim|pil|ring|pban|px)/;
const floorTex = {};
function floorMat(kind) {
  if (floorTex[kind]) return floorTex[kind];
  let map = null;
  try {
    const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext && cv.getContext('2d');
    if (x && x.fillRect) {
      const R = rng(kind.length * 31 + 7), sh = (c, k) => { const v = parseInt(c.slice(1), 16), f = q => Math.max(0, Math.min(255, Math.round(q * k))); return 'rgb(' + f(v >> 16) + ',' + f((v >> 8) & 255) + ',' + f(v & 255) + ')'; };
      if (kind === 'bois') { // ponton : planches dans le sens de la course, joints sombres, clous
        const cols = ['#f2c27e', '#e8b36c', '#f6cf92', '#e0a862'];
        for (let i = 0; i < 4; i++) {
          const x0 = i * 128; x.fillStyle = cols[i]; x.fillRect(x0, 0, 128, N);
          for (let k = 0; k < 14; k++) { x.strokeStyle = sh(cols[i], 0.86 + R() * 0.08); x.lineWidth = 2 + R() * 3; x.beginPath(); const yy = R() * N; x.moveTo(x0 + 6, yy); x.bezierCurveTo(x0 + 40, yy + 10 * (R() - 0.5) + 30, x0 + 80, yy - 30, x0 + 122, yy + (R() - 0.5) * 20); x.stroke(); }
          const cut = (R() * N) | 0; x.fillStyle = '#8a5a2a'; x.fillRect(x0, cut, 128, 5);
          x.fillStyle = '#6a4220'; [cut - 14, cut + 18].forEach(yy => { x.beginPath(); x.arc(x0 + 22, (yy + N) % N, 4, 0, 6.3); x.arc(x0 + 106, (yy + N) % N, 4, 0, 6.3); x.fill(); });
          x.fillStyle = '#7a4c22'; x.fillRect(x0, 0, 6, N); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(x0 + 6, 0, 4, N);
        }
      } else if (kind === 'pierre') { // dalles de château, joints foncés
        x.fillStyle = '#5a4a62'; x.fillRect(0, 0, N, N);
        const pal = ['#d9c7a8', '#c9b48f', '#e3d3b6', '#b9b3c4', '#cfc0a2'];
        for (let row = 0; row < 4; row++) { let cx = row % 2 ? -64 : 0; while (cx < N) { const w = 96 + ((R() * 3) | 0) * 32, c = pal[(R() * pal.length) | 0]; x.fillStyle = c; x.beginPath(); x.roundRect ? x.roundRect(cx + 5, row * 128 + 5, w - 10, 118, 14) : x.rect(cx + 5, row * 128 + 5, w - 10, 118); x.fill(); x.fillStyle = 'rgba(255,255,255,.22)'; x.fillRect(cx + 12, row * 128 + 10, w - 24, 6); x.fillStyle = 'rgba(60,40,60,.12)'; for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(cx + 10 + R() * (w - 20), row * 128 + 14 + R() * 100, 3 + R() * 8, 0, 6.3); x.fill(); } cx += w; } }
      } else if (kind === 'chocolat') { // vraie tablette : rainures profondes, brillance, ganache et éclats
        x.fillStyle = '#2a0d04'; x.fillRect(0, 0, N, N);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
          const px = i * 128, py = j * 128, rr = 18;
          const g = x.createLinearGradient(px, py, px + 112, py + 112); g.addColorStop(0, '#a85628'); g.addColorStop(0.45, '#7a3a18'); g.addColorStop(1, '#4a200c');
          x.fillStyle = g; x.beginPath(); x.roundRect ? x.roundRect(px + 10, py + 10, 108, 108, rr) : x.rect(px + 10, py + 10, 108, 108); x.fill();
          x.fillStyle = 'rgba(255,210,160,.34)'; x.beginPath(); x.roundRect ? x.roundRect(px + 22, py + 18, 84, 18, 9) : x.rect(px + 22, py + 18, 84, 18); x.fill();
          x.fillStyle = 'rgba(40,12,4,.45)'; x.fillRect(px + 8, py + 104, 112, 10); x.fillRect(px + 104, py + 8, 10, 112);
          x.strokeStyle = 'rgba(255,190,120,.35)'; x.lineWidth = 3; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(px + 24, py + 52 + k * 18); x.bezierCurveTo(px + 48, py + 42 + k * 18, px + 72, py + 66 + k * 18, px + 102, py + 50 + k * 18); x.stroke(); }
          x.fillStyle = '#2a0d04'; for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(px + 18 + ((k * 37) % 92), py + 24 + ((k * 53) % 84), 2.5 + (k % 2), 0, 6.3); x.fill(); }
          x.fillStyle = '#ffd6a0'; for (let k = 0; k < 3; k++) { x.fillRect(px + 30 + ((k * 41) % 70), py + 34 + ((k * 29) % 70), 8, 3); }
        }
      } else if (kind === 'nuit') { // dalles bleu nuit, joints de mousse lumineuse
        x.fillStyle = '#1f6f96'; x.fillRect(0, 0, N, N);
        const pal = ['#33377a', '#2c3070', '#3a3f88', '#2a2c66'];
        for (let row = 0; row < 4; row++) { let cx = row % 2 ? -64 : 0; while (cx < N) { const w = 128, c = pal[(R() * pal.length) | 0]; x.fillStyle = c; x.fillRect(cx + 4, row * 128 + 4, w - 8, 120); x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(cx + 10, row * 128 + 10, w - 20, 6); x.fillStyle = 'rgba(140,255,200,.18)'; for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(cx + 10 + R() * (w - 20), row * 128 + 14 + R() * 100, 2 + R() * 5, 0, 6.3); x.fill(); } cx += w; } }
      } else { // marbre blanc et or
        x.fillStyle = '#fff6e6'; x.fillRect(0, 0, N, N);
        for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#fff1d6' : '#fffaf0'; x.fillRect(i * 256, j * 256, 256, 256); }
        x.strokeStyle = 'rgba(170,150,190,.35)'; for (let k = 0; k < 16; k++) { x.lineWidth = 1 + R() * 2; x.beginPath(); let px = R() * N, py = R() * N; x.moveTo(px, py); for (let q = 0; q < 5; q++) { px += (R() - 0.5) * 90; py += (R() - 0.5) * 90; x.lineTo(px, py); } x.stroke(); }
        x.fillStyle = '#e8a910'; x.fillRect(0, 0, N, 10); x.fillRect(0, 251, N, 10); x.fillRect(0, 0, 10, N); x.fillRect(251, 0, 10, N);
        x.fillStyle = '#ffd23f'; x.fillRect(0, 2, N, 4); x.fillRect(0, 253, N, 4); x.fillRect(2, 0, 4, N); x.fillRect(253, 0, 4, N);
        x.fillStyle = '#ffc21a'; [[128, 128], [384, 384], [128, 384], [384, 128]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b - 26); x.lineTo(a + 26, b); x.lineTo(a, b + 26); x.lineTo(a - 26, b); x.closePath(); x.fill(); });
      }
      map = new T.CanvasTexture(cv); map.encoding = T.sRGBEncoding; map.wrapS = map.wrapT = T.RepeatWrapping; map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4);
    }
  } catch (e) { map = null; }
  const base = { bois: 0xf0c080, pierre: 0xd0c0a0, chocolat: 0x7a3a18, marbre: 0xfff4e0, nuit: 0x33377a }[kind];
  floorTex[kind] = new T.MeshPhongMaterial({ color: map ? 0xffffff : new T.Color(base).convertSRGBToLinear(), map, emissive: kind === 'nuit' ? 0x23233a : 0x000000, emissiveMap: kind === 'nuit' ? map : null, shininess: kind === 'marbre' ? 90 : kind === 'chocolat' ? 60 : 12, specular: kind === 'marbre' || kind === 'chocolat' ? 0x555555 : 0x111111 });
  return floorTex[kind];
}
// matières proches des plateformes encore procédurales : neige et basalte, avec relief posé par-dessus
const surfMat = {};
function noiseTex(kind) {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), R = rng(kind.length * 77 + 5);
  if (kind === 'snow') {
    const g = x.createLinearGradient(0, 0, N, N); g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#eef8ff'); g.addColorStop(1, '#cfe8ff'); x.fillStyle = g; x.fillRect(0, 0, N, N);
    x.fillStyle = 'rgba(160,210,255,.22)'; for (let i = 0; i < 26; i++) { x.beginPath(); x.arc(R() * N, R() * N, 8 + R() * 26, 0, 6.3); x.fill(); }
    x.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 120; i++) { x.fillRect(R() * N, R() * N, 1 + R() * 2, 1 + R() * 2); }
  } else if (kind === 'ice') {
    const g = x.createLinearGradient(0, 0, N, N); g.addColorStop(0, '#eaffff'); g.addColorStop(0.35, '#9fe8ff'); g.addColorStop(0.72, '#4fb7ff'); g.addColorStop(1, '#1c78c8'); x.fillStyle = g; x.fillRect(0, 0, N, N);
    x.strokeStyle = 'rgba(255,255,255,.92)'; x.lineWidth = 2; for (let i = 0; i < 26; i++) { x.beginPath(); let px = R() * N, py = R() * N; x.moveTo(px, py); for (let k = 0; k < 3; k++) { px += (R() - 0.5) * 74; py += (R() - 0.5) * 74; x.lineTo(px, py); } x.stroke(); }
    x.strokeStyle = 'rgba(20,110,190,.45)'; x.lineWidth = 3; for (let i = 0; i < 18; i++) { x.beginPath(); let px = R() * N, py = R() * N; x.moveTo(px, py); x.lineTo(px + (R() - 0.5) * 120, py + (R() - 0.5) * 120); x.stroke(); }
    x.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < 90; i++) { x.fillRect(R() * N, R() * N, 1 + R() * 2, 1 + R() * 2); }
    x.fillStyle = 'rgba(12,80,150,.20)'; for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(R() * N, R() * N, 12 + R() * 30, 0, 6.3); x.fill(); }
  } else {
    x.fillStyle = '#24161d'; x.fillRect(0, 0, N, N);
    for (let i = 0; i < 90; i++) { x.fillStyle = ['#3a2a34', '#4a3440', '#2d2028', '#5a4058'][(R() * 4) | 0]; x.beginPath(); const px = R() * N, py = R() * N, r = 4 + R() * 14; x.moveTo(px, py); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; x.lineTo(px + Math.cos(a) * r * (0.7 + R() * 0.5), py + Math.sin(a) * r * (0.7 + R() * 0.5)); } x.closePath(); x.fill(); }
    x.strokeStyle = 'rgba(255,106,26,.85)'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { x.beginPath(); let px = R() * N, py = R() * N; x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (R() - 0.5) * 56; py += (R() - 0.5) * 56; x.lineTo(px, py); } x.stroke(); }
    x.strokeStyle = 'rgba(255,210,63,.55)'; x.lineWidth = 1; for (let i = 0; i < 10; i++) { x.beginPath(); let px = R() * N, py = R() * N; x.moveTo(px, py); x.lineTo(px + (R() - 0.5) * 70, py + (R() - 0.5) * 70); x.stroke(); }
  }
  const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
function snowMat() { return surfMat.snow || (surfMat.snow = new T.MeshPhongMaterial({ color: 0xdff2ff, map: noiseTex('snow'), shininess: 24, specular: 0x6aa8ff })); }
function iceMat() { return surfMat.ice || (surfMat.ice = new T.MeshPhongMaterial({ color: 0xdff8ff, map: noiseTex('ice'), emissive: 0x1a5f8a, emissiveIntensity: 0.28, shininess: 170, specular: 0xffffff, transparent: true, opacity: 0.82 })); }
function basaltMat() { return surfMat.basalt || (surfMat.basalt = new T.MeshPhongMaterial({ color: 0xffffff, map: noiseTex('basalt'), emissive: 0x3a0d06, emissiveIntensity: 0.55, shininess: 12, specular: 0x552222, flatShading: true })); }
// coordonnées de texture d'après la position (projection selon la face) : 1 motif = 6 m
function worldUV(geo, sz) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v; if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i); } else if (ax >= az) { u = p.getZ(i); v = p.getY(i); } else { u = p.getX(i); v = p.getY(i); }
    uv[i * 2] = u / sz; uv[i * 2 + 1] = v / sz;
  }
  geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
}
/* ---- carte du sol réellement visible (mesurée case par case) : plus de sol invisible ---- */
const maskCache = {};
const plKey = p => [p.x0, p.x1, p.z0, p.z1, p.top].map(v => Math.round(v * 100) / 100).join(',');
function applyMask(key) {
  const set = d => { if (!d) return; for (const p of plats) { const m = d[plKey(p)]; if (m && !p.mov && !p.hex) { const b = new Uint8Array(m.nx * m.nz); for (let k = 0; k < b.length; k++) b[k] = m.b.charCodeAt(k) === 49 ? 1 : 0; p.mask = { nx: m.nx, nz: m.nz, b }; } } };
  if (maskCache[key] !== undefined) { set(maskCache[key]); return; }
  fetch('maps/' + key + '.mask.json').then(r => r.ok ? r.json() : null).catch(() => null).then(d => { maskCache[key] = d; if (MAPS[key] === MAP) set(d); });
}
function maskGen() {
  const rc = new T.Raycaster(), objs = [], out = {};
  world.traverse(o => { if (o.isMesh && o.visible) { let p = o, isR = false; while (p) { if (runners.some(r => r.mesh === p)) { isR = true; break; } p = p.parent; } if (!isR) objs.push(o); } });
  for (const p of plats) {
    if (p.mov || p.hex || p.kind === 'pad') continue;
    const nx = Math.max(1, Math.round((p.x1 - p.x0) / 0.5)), nz = Math.max(1, Math.round((p.z1 - p.z0) / 0.5)), raw = new Uint8Array(nx * nz);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = p.x0 + (i + 0.5) * 0.5, z = p.z0 + (j + 0.5) * 0.5;
      rc.set(new T.Vector3(x, p.top + 2.5, z), new T.Vector3(0, -1, 0)); rc.far = 3.4;
      raw[j * nx + i] = rc.intersectObjects(objs, false).some(h => Math.abs(h.point.y - p.top) < 0.7) ? 1 : 0;
    }
    // on bouche les petites rainures (entre deux planches) sans élargir les bords
    const b = raw.slice(), at = (i, j) => i >= 0 && j >= 0 && i < nx && j < nz && raw[j * nx + i];
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (!raw[j * nx + i] && ((at(i - 1, j) && at(i + 1, j)) || (at(i, j - 1) && at(i, j + 1)))) b[j * nx + i] = 1;
    let s = ''; for (let k = 0; k < b.length; k++) s += b[k] ? '1' : '0';
    if (s.indexOf('0') >= 0) out[plKey(p)] = { nx, nz, b: s };
  }
  return out;
}
const mapGlb = {};
const waterFlow = { value: 0 };
function flowingWaterMat(m, foam, kingdom) {
  const wc = m.color ? warmColor(m.color.clone().convertLinearToSRGB()).convertSRGBToLinear() : new T.Color(foam ? 0xe8ffff : 0x35cfff);
  const mat = new T.MeshPhongMaterial({ color: wc, emissive: m.emissive ? m.emissive.clone() : 0x062b40, side: m.side, shininess: foam ? 80 : 125, specular: foam ? 0xbbffff : 0xffffff });
  mat.onBeforeCompile = sh => {
    sh.uniforms.uFlow = waterFlow;
    sh.vertexShader = 'uniform float uFlow;\nvarying vec3 vFlowWorld;\n' + sh.vertexShader;
    sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vFlowWorld = (modelMatrix * vec4(position, 1.0)).xyz;
      ${foam ? 'transformed.y += sin(uFlow * 4.0 + position.x * 2.2 + position.z * 2.0) * 0.055;' : 'transformed.z += sin(uFlow * 6.0 + position.y * 3.2 + position.x * 2.1) * 0.035;'}
    `);
    sh.fragmentShader = 'uniform float uFlow;\nvarying vec3 vFlowWorld;\n' + sh.fragmentShader;
    sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      ${foam ? `
        float foamPulse = 0.82 + 0.18 * sin(uFlow * 5.0 + vFlowWorld.x * 2.4 + vFlowWorld.z * 2.1);
        diffuseColor.rgb *= foamPulse;
      ` : `
        ${kingdom ? `
          float bend = sin(vFlowWorld.y * 0.75 + uFlow * 3.2) * 0.55;
          float broad = 0.5 + 0.5 * sin(vFlowWorld.x * 8.2 + vFlowWorld.z * 5.1 + bend);
          float fine = 0.5 + 0.5 * sin(vFlowWorld.x * 18.0 + vFlowWorld.z * 12.0 - bend * 1.4);
          float rush = 0.72 + 0.28 * sin(vFlowWorld.y * 5.5 + uFlow * 13.0 + broad * 2.0);
          float streak = (smoothstep(0.58, 0.96, broad) * 0.38 + smoothstep(0.82, 1.0, fine) * 0.2) * rush;
        ` : `
          float flowPhase = vFlowWorld.y * 4.4 + uFlow * 10.0;
          float bend = sin(vFlowWorld.x * 3.1 + vFlowWorld.z * 2.6) * 1.1;
          float broad = 0.5 + 0.5 * sin(flowPhase + bend);
          float fine = 0.5 + 0.5 * sin(flowPhase * 2.35 + vFlowWorld.x * 7.0 + bend);
          float streak = smoothstep(0.48, 0.96, broad) * 0.58 + smoothstep(0.78, 1.0, fine) * 0.3;
        `}
        vec3 flowBase = diffuseColor.rgb;
        vec3 flowLight = mix(flowBase, vec3(0.94, 1.0, 1.0), 0.68);
        diffuseColor.rgb = mix(flowBase * vec3(0.78, 0.92, 1.04), flowLight, streak);
      `}
    `);
  };
  mat.customProgramCacheKey = () => foam ? 'zaki-foam-flow-1' : (kingdom ? 'zaki-kingdom-water-flow-1' : 'zaki-water-flow-1');
  return mat;
}
function loadMapGlb(url, hide, floor) {
  if (mapGlb[url]) return mapGlb[url];
  const originalIslands = /(?:^|\/)toboggan\.glb$/.test(url);
  const animatedWater = originalIslands || /(?:^|\/)(?:arcenciel|marteaux|bonbon|nuit|atelier|volcan|couronne|pirate)\.glb$/.test(url);
  mapGlb[url] = new Promise(res => {
    if (!loader) return res(null);
    loader.load(url, g => {
      try {
        const root = g.scene; root.updateMatrixWorld(true);
        const groups = new Map();
        root.traverse(o => {
          const keepIsland = originalIslands && /^IS[LN]\d+_/.test(o.name);
          if (!o.isMesh || /^OBS_/.test(o.name) || (o.parent && /^OBS_/.test(o.parent.name)) || (PROP_HIDE.test(o.name) && !keepIsland) || (hide && hide.test(o.name))) return;
          if (floor && FLOOR_MARK.test(o.name)) return; // marquages au sol retirés
          if (PANO_URL.test(url) && o.material && /^(water|water_pink|foam)$/.test((Array.isArray(o.material) ? o.material[0] : o.material).name || '')) { // mer sous la map : remplacée par la mer de nuages
            const bb = new T.Box3().setFromObject(o), sz = bb.getSize(new T.Vector3());
            if (Math.max(sz.x, sz.z) > 30 && sz.y < 3) return; // grande nappe d'eau
            if (/foam/.test(o.material.name || '') && sz.y < 1.2 && !/falls/i.test(o.name)) return; // écume au niveau de la mer
          }
          let geo = o.geometry.clone(); geo.applyMatrix4(o.matrixWorld);
          for (const k of Object.keys(geo.attributes)) if (k !== 'position' && k !== 'normal') geo.deleteAttribute(k);
          if (!geo.attributes.normal) geo.computeVertexNormals();
          if (geo.index) geo = geo.toNonIndexed();
          const m = Array.isArray(o.material) ? o.material[0] : o.material;
          const key = floor && /^ENV_/.test(o.name) && !FLOOR_KEEP.test(o.name) ? 'floor' : m.uuid; if (!groups.has(key)) groups.set(key, { m, list: [], floor: key === 'floor' }); groups.get(key).list.push(geo);
        });
        const out = new T.Group();
        groups.forEach(({ m, list, floor: fl }) => {
          if (fl) { const g2 = T.BufferGeometryUtils.mergeBufferGeometries(list, false); worldUV(g2, 6); out.add(new T.Mesh(g2, floorMat(floor))); return; }
          const merged = T.BufferGeometryUtils ? T.BufferGeometryUtils.mergeBufferGeometries(list, false) : null;
          const mName = m.name, waterKind = animatedWater && /^(water|water_pink|foam)$/.test(m.name) ? m.name : '';
          const wc = m.color ? warmColor(m.color.clone().convertLinearToSRGB()).convertSRGBToLinear() : new T.Color(0xffffff);
          const mat = waterKind ? flowingWaterMat(m, waterKind === 'foam', !originalIslands) : new T.MeshPhongMaterial({ color: wc, emissive: m.emissive ? m.emissive.clone() : 0x000000, side: m.side, shininess: 45, specular: 0x332222 });
          mat.name = mName || ''; if (merged) out.add(new T.Mesh(merged, mat)); else list.forEach(gg => out.add(new T.Mesh(gg, mat)));
        });
        res(out);
      } catch (e) { delete mapGlb[url]; res(null); }
    }, undefined, () => { delete mapGlb[url]; res(null); });
  });
  return mapGlb[url];
}
function preloadMapGlb(M) {
  if (!M) return Promise.resolve(null);
  const hasExt = M === MAPS.toboggan || M === MAPS.marteaux || M === MAPS.bonbon;
  if (M.glb) {
    const hide = hasExt ? (M.hide ? new RegExp(M.hide.source + '|^(ARC_finish|ENV_fin_ck)') : /^(ARC_finish|ENV_fin_ck)/) : M.hide;
    return loadMapGlb(M.glb, hide, M.floor);
  }
  if (M.dglb) return loadMapGlb(M.dglb, null, null);
  return Promise.resolve(null);
}
function buildMap(M) {
  const key = Object.keys(MAPS).find(k => MAPS[k] === M); BKEY = key;
  clearWorld(); applyUniverse(key); rollPrep(M.roll); M.ext = null; VIS = !M.glb; M.build(); VIS = true; cps.sort((a, b) => a.z - b.z);
  if (UDECO[key]) { const n0 = world.children.length; UDECO[key](world); if (PANO_ON) seaStrip(world, n0); }
  if (M.glb) applyMask(key);
  if (!M.glb && MAP_PROPS[key]) MAP_PROPS[key](world);
  if (M.dglb) { // décor GLB supplémentaire : enrichit l'univers sans changer les collisions ni masques
    const w = world;
    loadMapGlb(M.dglb, null, null).then(g => { if (world === w && g) w.add(g); });
  }
  if (M.glb) {
    const w = world;
    const fallbackMeshes = [];
    for (const p of plats) {
      if (p.mesh && !p.mesh.visible && !p._hasVis) {
        p.mesh.visible = true;
        fallbackMeshes.push(p.mesh);
      }
    }
    loadMapGlb(M.glb, M.ext ? (M.hide ? new RegExp(M.hide.source + '|^(ARC_finish|ENV_fin_ck)') : /^(ARC_finish|ENV_fin_ck)/) : M.hide, M.floor).then(g => {
      if (world !== w) return;
      if (g) {
        w.add(g);
        for (const m of fallbackMeshes) m.visible = false;
        if (MAP_PROPS[key]) MAP_PROPS[key](w);
      }
    });
  }
}

/* ---------- Joueurs ---------- */
const runners = [];
const shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext && c.getContext('2d'); if (x && x.createRadialGradient) { const gr = x.createRadialGradient(32, 32, 4, 32, 32, 31); gr.addColorStop(0, 'rgba(40,20,80,0.55)'); gr.addColorStop(1, 'rgba(40,20,80,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); } try { return new T.CanvasTexture(c); } catch (e) { return null; } })();
const shadowMat = new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
function mkRunner(ci, bot) {
  const g = new T.Group(), inner = new T.Group(); g.add(inner); scene.add(g);
  const sh = new T.Mesh(new T.PlaneGeometry(1.5, 1.5), shadowMat); sh.rotation.x = -Math.PI / 2; sh.renderOrder = 1; scene.add(sh); g.userData.shadow = sh;
  const fist = new T.Group(); fist.visible = false; g.add(fist); // objet du coup spécial (gant, peau, icône)
  let arrow = null;
  const r = { ci, bot, mesh: g, inner, fist, arrow, look: null, pos: new T.Vector3(), vel: new T.Vector3(), grounded: true, gp: null, stun: 0, dive: 0, inv: 0, punch: 0, pcd: 0, cpi: 0, done: false, out: false, skill: 1, react: 0.6, tx: 0, tt: 0, yaw: 0, ph: Math.random() * 6, goal: null, name: CHARS[ci][0] };
  return r;
}
function attachLook(r) {
  const l = looks[r.ci] || bean(CHARS[r.ci][2]);
  if (!looks[r.ci]) looks[r.ci] = l;
  r.look = l; r.inner.add(l); l.position.set(0, 0, 0); l.rotation.set(0, 0, 0);
}
function platCovers(p, x, z) { // (x, z) est sur le sol de cette plateforme (rond, rectangle, ou plaque découpée)
  if (p.hex) { const dx = x - p.cx, dz = z - p.cz, dd = dx * dx + dz * dz; if (dd > p.rad * p.rad || (p.rin && dd < p.rin * p.rin)) return false; }
  else if (x < p.x0 || x > p.x1 || z < p.z0 || z > p.z1) return false;
  if (p.mask) { const m = p.mask, i = Math.min(m.nx - 1, ((x - p.x0) / 0.5) | 0), j = Math.min(m.nz - 1, ((z - p.z0) / 0.5) | 0); if (!m.b[j * m.nx + i]) return false; } // pas de sol visible ici : on tombe
  return true;
}
function groundAt(x, z, y) {
  let best = null;
  for (const p of plats) {
    if (p.slope) { if (z < p.z0 || z > p.z1) continue; p.top = p.slope(z); } // sol en pente (toboggan) : hauteur à cet endroit
    if (!p.alive || p.top > y + 0.35 || (best && p.top <= best.top)) continue;
    if (platCovers(p, x, z)) best = p;
  }
  return best;
}
// flanc des plateformes : en l'air et sous le bord d'un sol, on ne le traverse pas (on longe le bord en tombant)
function sideBlock(r, x0, y0, z0) {
  let hit = false;
  const lo = Math.min(y0, r.pos.y), hi = Math.max(y0, r.pos.y);
  for (const p of plats) {
    if (!p.alive || p.mov || p.vert || p.slope || p.kind === 'pad' || hi < p.top - (p.deep || 0.95) || lo > p.top - 0.37) continue; // p.deep : bloc plein (on ne passe pas dessous)
    const x1 = r.pos.x, z1 = r.pos.z;
    if (!platCovers(p, x1, z1) || platCovers(p, x0, z0)) continue;
    const ex = platCovers(p, x1, z0), ez = platCovers(p, x0, z1);
    if (ex || !ez) { r.pos.x = x0; r.vel.x = 0; }
    if (ez || !ex) { r.pos.z = z0; r.vel.z = 0; }
    hit = true;
  }
  return hit;
}
function barHit(s, x, z) {
  const dx = Math.cos(s.a), dz = -Math.sin(s.a), pz = z - s.z, px = x - (s.cx || 0);
  let t = px * dx + pz * dz; t = Math.max(-s.L, Math.min(s.L, t));
  return { d: Math.hypot(px - dx * t, pz - dz * t), t, dx, dz };
}
function respawn(r) {
  const c = cps[Math.min(r.cpi, cps.length - 1)] || { z: 0, x0: -2, x1: 2, y: 0 };
  let x = c.xs ? c.xs[(Math.random() * c.xs.length) | 0] : c.x0 + Math.random() * (c.x1 - c.x0), z = c.z + 1.2;
  const solid = (a, b) => { const gr = groundAt(a, b, (c.y || 0) + 2.5); return !!gr && Math.abs(gr.top - (c.y || 0)) < 1.5; };
  if (!solid(x, z)) { // pas de sol sous le point de réapparition (plateforme mobile partie, bord) : on recule jusqu'au sol le plus proche
    const xs = c.xs || [c.x0, (c.x0 + c.x1) / 2, c.x1];
    search: for (const dz of [1.2, 0.2, -0.8, -1.8, -3, -4.5]) for (const xx of [x].concat(xs)) if (solid(xx, c.z + dz)) { x = xx; z = c.z + dz; break search; }
  }
  r.fallT = null; r.pos.set(x, c.y + 2.5, z); r.vel.set(0, 0, 0); r.stun = 0; r.dive = 0; r.slam = false; r.taps = 0; r.inv = 1; r.yaw = 0; r.gp = null;
}
const PUNCH_PRICE = 1000;
// coups spéciaux : un seul équipé à la fois (bouton de course), achetés dans le Casier
const SPECIALS = [
  { id: 'poing', n: 'Coup de poing', e: '🥊', price: 1500, d: 'Envoie valser les joueurs devant toi' },
  { id: 'banane', n: 'Peau de banane', e: '🍌', price: 1500, d: 'Lance une peau : celui qui marche dessus glisse' },
  { id: 'tacle', n: 'Tacle', e: '👟', price: 2000, d: 'Glisse en avant et fait tomber les joueurs' }
];
const SP = id => SPECIALS.find(x => x.id === id) || SPECIALS[0];
let mySpecials = store.get('specials', null);
if (!Array.isArray(mySpecials)) mySpecials = store.get('punch', false) ? ['poing'] : []; // l'ancien coup de poing reste à toi
const SPECIAL_FREE = false; // true = les 3 coups offerts (essai)
if (SPECIAL_FREE) SPECIALS.forEach(x => { if (!mySpecials.includes(x.id)) mySpecials.push(x.id); });
let mySpecial = store.get('special', '') || mySpecials[0] || '';
if (mySpecial && !mySpecials.includes(mySpecial)) mySpecial = mySpecials[0] || ''; // fin de l'essai : on garde un coup acheté
let hasPunch = !!mySpecial && mySpecials.includes(mySpecial);
function setSpecial(id) { mySpecial = id; store.set('special', id); hasPunch = mySpecials.includes(id); }
// objets 3D des coups (props/*.glb), gardés une fois chargés
const SPM = {};
function spPreload() { ['gant', 'peau_banane'].forEach(n => { if (!SPM[n]) loadProp(n).then(p => { if (p) SPM[n] = p; }); }); }
let spBubbleTex = null;
function spBubble() { // icône du tacle au-dessus de la tête
  if (!spBubbleTex) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = '#ffd23f'; x.lineWidth = 9; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.stroke();
    spBubbleTex = new T.CanvasTexture(c);
    const im = new Image(); im.onload = () => { x.drawImage(im, 14, 14, 100, 100); spBubbleTex.needsUpdate = true; }; im.src = 'img/specials/tacle.png';
  }
  const sp = new T.Sprite(new T.SpriteMaterial({ map: spBubbleTex, transparent: true, depthTest: false })); sp.scale.set(0.75, 0.75, 1); sp.renderOrder = 998; return sp;
}
// l'objet du coup apparaît sur le perso pendant le coup
function spShow(r, dt) {
  const f = r.fist, id = r.sp || 'poing', on = r.punch > 0 && !r.out;
  if (f.userData.id !== id) { while (f.children.length) f.remove(f.children[0]); f.userData.id = id; f.userData.ok = false; }
  if (!f.userData.ok) {
    if (id === 'tacle') { f.add(spBubble()); f.userData.ok = true; }
    else { const p = SPM[id === 'banane' ? 'peau_banane' : 'gant']; if (p) { const c = p.clone(); if (id === 'poing') { c.scale.setScalar(0.85); c.rotation.x = Math.PI / 2; } else c.scale.setScalar(0.3 / (p.userData.aspect || 1)); f.add(c); f.userData.ok = true; } }
  }
  f.visible = on;
  if (!on) return;
  if (id === 'poing') { const k = Math.min(1, (0.6 - r.punch) / 0.1); f.position.set(0.75, 0.75, 0.0 + k * 0.45); }
  else if (id === 'banane') { f.position.set(0.5, 0.55 + (0.45 - r.punch), 0.1); f.rotation.z = (0.45 - r.punch) * 6; }
  else f.position.set(0, 2.35 + Math.sin(time * 9) * 0.05, 0);
}
function knock(o, vx, vy, vz, st) {
  if (MAP && MAP.type !== 'survival') vz = -Math.max(4, Math.abs(vz)); // en course : le coup fait perdre du terrain, jamais avancer
  o.vel.set(vx, vy, vz); o.stun = st; o.grounded = false; o.inv = 0.4;
  if (o === me) buzz(60);
  if (o.remote && NET.role === 'host') netSend({ t: 'kb', to: o.peer && o.peer.id, vx: Math.round(vx * 100) / 100, vy, vz: Math.round(vz * 100) / 100 });
}
function tackleHits(r) {
  const fx = Math.sin(r.yaw), fz = Math.cos(r.yaw);
  for (const o of runners) {
    if (o === r || o.out || o.done || o.inv > 0) continue;
    const dx = o.pos.x - r.pos.x, dz = o.pos.z - r.pos.z, d = Math.hypot(dx, dz) || 0.01;
    if (d > 1.25 || Math.abs(o.pos.y - r.pos.y) > 1) continue;
    knock(o, dx / d * 4, 6, dz / d * 6, 1.1);
  }
}
// peaux de banane : lancées derrière soi, elles restent au sol ; celui qui marche dessus glisse
let peels = [], peelId = 0;
function peelAdd(a, b, k) {
  const g = new T.Group(); const p = SPM.peau_banane;
  if (p) { const c = p.clone(); c.scale.setScalar(0.75 / (p.userData.aspect || 1)); g.add(c); }
  else { const m = new T.Mesh(new T.SphereGeometry(0.25, 10, 6), LM(0xffd23a)); m.scale.y = 0.3; g.add(m); }
  g.position.set(a[0], a[1], a[2]); world.add(g);
  peels.push({ k, g, a, b, t: 0, fly: 0.45, age: 0 });
}
function throwPeel(r) {
  const fx = Math.sin(r.yaw), fz = Math.cos(r.yaw), x = r.pos.x - fx * 1.7, z = r.pos.z - fz * 1.7;
  const gp = groundAt(x, z, r.pos.y + 1.5), y = gp ? gp.top : r.pos.y;
  const a = [r.pos.x + Math.cos(r.yaw) * 0.5, r.pos.y + 1, r.pos.z - Math.sin(r.yaw) * 0.5], b = [x, y, z], k = ++peelId;
  peelAdd(a, b, k); peels[peels.length - 1].owner = r;
  if (NET.role === 'host') netSend({ t: 'pl', k, a: a.map(v => Math.round(v * 100) / 100), b: b.map(v => Math.round(v * 100) / 100) });
}
function peelDel(q) { if (q.g.parent) q.g.parent.remove(q.g); peels = peels.filter(x => x !== q); if (q.t >= q.fly) burst(q.b[0], q.b[1] + 0.3, q.b[2], 10); }
function peelUpdate(dt) {
  for (const q of peels.slice()) {
    q.age += dt;
    if (q.t < q.fly) { // vol en arc
      q.t = Math.min(q.fly, q.t + dt); const u = q.t / q.fly;
      q.g.position.set(q.a[0] + (q.b[0] - q.a[0]) * u, q.a[1] + (q.b[1] - q.a[1]) * u + Math.sin(u * Math.PI) * 1.2, q.a[2] + (q.b[2] - q.a[2]) * u);
      q.g.rotation.y += dt * 14; continue;
    }
    q.g.position.set(q.b[0], q.b[1] + 0.02, q.b[2]);
    if (q.age > 8.5) { peelDel(q); continue; }
    if (NET.role === 'guest') continue; // l'hôte décide qui glisse
    for (const o of runners) {
      if (o.out || o.done || o.inv > 0 || (o === q.owner && q.age < 1.2)) continue;
      if (Math.hypot(o.pos.x - q.b[0], o.pos.z - q.b[2]) > 0.6 || Math.abs(o.pos.y - q.b[1]) > 0.8) continue;
      knock(o, 0, 3.5, -4, 1.2); o.spinT = 1;
      if (o === me || q.owner === me) sfx('punch');
      if (NET.role === 'host') netSend({ t: 'plx', k: q.k });
      peelDel(q); break;
    }
  }
}
function doPunch(r) {
  if (!r.canPunch || r.pcd > 0 || r.stun > 0 || r.out) return;
  if (r === me) qAdd('punch');
  const id = r.sp || 'poing', fx = Math.sin(r.yaw), fz = Math.cos(r.yaw);
  r.pcd = 8;
  if (id === 'tacle') { r.punch = 0.6; r.tackleT = 0.6; r.dive = 0.6; r.vel.x = fx * 13; r.vel.z = fz * 13; r.vel.y = Math.max(r.vel.y, 1); return; }
  if (id === 'banane') { r.punch = 0.45; if (NET.role !== 'guest') throwPeel(r); return; }
  r.punch = 0.6;
  for (const o of runners) {
    if (o === r || o.out || o.done) continue;
    const dx = o.pos.x - r.pos.x, dz = o.pos.z - r.pos.z, d = Math.hypot(dx, dz);
    if (d > 1.9 || d < 0.01 || Math.abs(o.pos.y - r.pos.y) > 1.2) continue;
    if ((dx * fx + dz * fz) / d < 0.45) continue;
    knock(o, dx / d * 6, 5, dz / d * 9, 0.75);
  }
}

/* ---------- IA ---------- */
function hexAlive(p) { let n = 0; for (const q of hexes) if (q.alive && q.t < 0 && q.top === p.top && Math.abs(q.cx - p.cx) < 4 && Math.abs(q.cz - p.cz) < 4) n++; return n; }
function botInput(r, dt) {
  const inp = botThink(r, dt);
  if (r.bot && MAP.type === 'survival' && state === 'play') { // en survie, les bots hésitent parfois, comme un vrai joueur
    if (r.hes > 0) { r.hes -= dt; inp.x *= 0.2; inp.z *= 0.2; inp.jump = false; }
    else if (r.grounded && Math.random() < dt * (0.42 - r.react * 0.35)) r.hes = 0.3 + Math.random() * 0.6;
  }
  return inp;
}
function botThink(r, dt) {
  const inp = { x: 0, z: 1, jump: false, dive: false, punch: false };
  if (r.done || r.out) { inp.z = 0; return inp; }
  r.tt -= dt;
  const z = r.pos.z;
  if (MAP.type === 'survival' && MAP.botS) return MAP.botS(r, inp);
  if (MAP.type === 'survival') {
    const layerTop = r.gp ? r.gp.top : r.pos.y;
    const dGoal = r.goal ? Math.hypot(r.goal.cx - r.pos.x, r.goal.cz - z) : 0;
    const onHex = r.gp && r.gp.hex && r.gp.alive, waitHere = r.grounded && onHex && r.gp.t >= 0 && r.gp.t > 0.4 + (1 - r.react) * 0.35;
    if (waitHere) { inp.x = 0; inp.z = 0; r.tt = 1; }
    else if (!r.goal || !r.goal.alive || r.goal.t >= 0 || dGoal < 0.5 || r.tt < 0 || Math.abs(r.goal.top - layerTop) > 0.5) {
      const c = hexes.filter(p => p.alive && p.t < 0 && Math.abs(p.top - layerTop) < 0.5);
      const near = c.filter(p => { const d = Math.hypot(p.cx - r.pos.x, p.cz - z); return d > 1.2 && d < 3.4; });
      near.sort((a, b) => (hexAlive(b) - hexAlive(a))); near.length = Math.min(near.length, 6);
      const pool = near.length ? near : c;
      r.goal = pool.length ? pool[(Math.random() * pool.length) | 0] : null; r.tt = 1.2 + Math.random() * 1.5;
    }
    if (waitHere) {}
    else if (r.goal) {
      const dx = r.goal.cx - r.pos.x, dz = r.goal.cz - z, d = Math.hypot(dx, dz) || 1;
      inp.x = dx / d; inp.z = dz / d;
      if (r.grounded && !groundAt(r.pos.x + inp.x * 1.1, z + inp.z * 1.1, r.pos.y) && groundAt(r.pos.x + inp.x * 3, z + inp.z * 3, r.pos.y) && Math.random() < 0.5 + r.react * 0.5) inp.jump = true;
    } else inp.z = 0;
  } else {
    r.extHold = false; r.holdZ = null;
    let tx = MAP.ext && r.pos.z > MAP.ext.S - 1 ? extBot(r) : MAP.botX ? MAP.botX(r) : wander(r, -4, 4);
    if (MAP.roll && MAP.roll !== 'meteorite' && r.react > 0.45) for (const b of balls) { const bz = b.m.position.z, bx = b.m.position.x; if (bz > z && bz - z < 8 && Math.abs(b.m.position.y - r.pos.y - 1) < 1.5 && Math.abs(bx - tx) < (MAP.tube ? 3.6 : 2.4)) { tx = clamp(bx + (bx > 0 ? -1 : 1) * (MAP.tube ? 4 : 3), -4.6, 4.6); break; } }
    { // sol découpé (plaques arrondies) : le bot reste sur le bois visible
      const gp = groundAt(r.pos.x, z, r.pos.y + 0.5);
      if (gp && gp.mask) { const cx = (gp.x0 + gp.x1) / 2; for (let k = 0; k < 4 && !groundAt(tx, z + 1.6, r.pos.y + 0.5); k++) tx = tx + (cx - tx) * 0.5; }
    }
    r.tx = tx;
    inp.x = clamp((tx - r.pos.x) * 0.7, -1, 1);
    if (r.grounded) {
      const noJ = (MAP.noJump && MAP.noJump(z)) || extNoJump(z);
      if (!noJ && !groundAt(r.pos.x + r.vel.x * 0.2, z + 1.4, r.pos.y) && !groundAt(r.pos.x, z + 0.9, r.pos.y)) inp.jump = true;
      const up = groundAt(r.pos.x, z + 1.3, r.pos.y + 1.6); if (up && up.top > r.pos.y + 0.3) inp.jump = true;
      for (const s of sweepers) if (Math.abs(z - s.z) < 4 && Math.abs(r.pos.y - s.y) < 1 && barHit(s, r.pos.x, z).d < 2.2 && Math.random() < r.react * dt * 10) inp.jump = true;
    }
    if (r.extHold) { inp.z = r.holdZ != null ? clamp((r.holdZ - z) * 0.8, -1, 1) : 0; inp.jump = false; }
    for (const b of blocks) if (b.hammer && b.z - z > 0 && b.z - z < 3.2 && Math.abs(b.x - r.pos.x) < 1.4 && r.react > 0.4) inp.z = 0.08;
  }
  if (r.canPunch && r.pcd <= 0) for (const o of runners) {
    if (o === r || o.out || o.done) continue;
    const dx = o.pos.x - r.pos.x, dz = o.pos.z - z, d = Math.hypot(dx, dz);
    const fwd = (dx * Math.sin(r.yaw) + dz * Math.cos(r.yaw)) / (d || 1), sp = r.sp || 'poing';
    if (Math.abs(o.pos.y - r.pos.y) < 1 && (sp === 'banane' ? d < 3 && fwd < -0.5 : sp === 'tacle' ? d < 2.6 && fwd > 0.6 : d < 1.6 && fwd > 0.5) && Math.random() < r.react * dt * (r.bot && !o.bot ? 0.5 : 1.5)) { inp.punch = true; break; }
  }
  return inp;
}

/* ---------- Physique ---------- */
let outList = [], survivors = [], state = 'lobby', MAP = null, mapKey = '', clock = 0, count = 0, qual = [], endT = 0, roundIdx = 0, tour = false, field = [], target = 8, winner = null, time = 0;
function blockHit(b, r) {
  b.hitT = 0.45;
  if (r === me) { buzz(35); sfx('punch'); }
}
// atterrissage balayé : on suit le trajet parcouru pendant l'image (frame longue, chute rapide, plongeon, tacle) pour ne jamais traverser un sol
function sweepGround(r, x0, y0, z0) {
  if (r.vel.y > 0) return null;
  const x1 = r.pos.x, y1 = r.pos.y, z1 = r.pos.z;
  const n = Math.min(12, Math.max(1, Math.ceil(Math.max(Math.hypot(x1 - x0, z1 - z0) / 0.2, (y0 - y1) / 0.25)))); // un pas normal (60 ou 30 images/s) reste à 1 : même comportement qu'avant
  let py = y0;
  for (let i = 1; i <= n; i++) {
    const f = i / n, y = y0 + (y1 - y0) * f, x = i === n ? x1 : x0 + (x1 - x0) * f, z = i === n ? z1 : z0 + (z1 - z0) * f;
    const g = groundAt(x, z, py); // les sols qui étaient sous les pieds au pas précédent
    if (g && y <= g.top + 0.02) {
      if (i < n && groundAt(x1, z1, g.top) !== g) r.pos.set(x, g.top, z); else r.pos.y = g.top; // si l'arrivée est encore sur ce sol on garde l'avance, sinon on s'arrête au bord
      return g;
    }
    py = y;
  }
  return null;
}
// Barre solide : le perso est repoussé hors de la barre, du côté où il se trouve. Elle ne le traverse plus jamais.
// posOnly : recale seulement la position (après les bousculades entre joueurs), sans nouveau coup.
function barSolid(s, r, posOnly) {
  if (r.out || Math.abs(r.pos.z - s.z) > s.L + 1.2) return;
  const y = r.pos.y - s.y; if (y >= 1.15 || y <= -0.6) return;
  const h = barHit(s, r.pos.x, r.pos.z), min = Math.abs(h.t) >= s.L - 0.05 ? 0.96 : 0.86;
  if (h.d >= min) return;
  const qx = r.pos.x - (s.cx || 0) - h.dx * h.t, qz = r.pos.z - s.z - h.dz * h.t, sg = Math.sign(h.t * s.w) || 1;
  const mx = h.dz * sg, mz = -h.dx * sg, lead = qx * mx + qz * mz >= 0; // lead : la barre avance vers lui
  let nx, nz; if (h.d > 0.05) { nx = qx / h.d; nz = qz / h.d; } else { nx = mx; nz = mz; }
  r.pos.x += nx * (min - h.d); r.pos.z += nz * (min - h.d);
  if (lead) {
    const bv = Math.abs(s.w * h.t), sp = Math.max(10, bv + 3);
    if (!posOnly && r.inv <= 0) { r.vel.set(mx * sp, 5, mz * sp); r.stun = 0.7; r.inv = 0.4; r.grounded = false; hitBuzz(r, [45, 20, 35]); if (r === me) sfx('punch'); }
    else { const v = r.vel.x * mx + r.vel.z * mz; if (v < bv) { r.vel.x += mx * (bv - v); r.vel.z += mz * (bv - v); } }
  } else { const v = r.vel.x * nx + r.vel.z * nz; if (v < 0) { r.vel.x -= nx * v; r.vel.z -= nz * v; } }
}
const onSlide = r => !!(MAP && MAP.slide) && r.pos.z > MAP.slide.z0 + 0.4 && r.pos.z < MAP.slide.z1 && r.pos.y < MAP.slide.y(r.pos.z) + 5 && r.pos.y > MAP.slide.y(r.pos.z) - 1;
function tubeHit(r, b, dt) { // tube couché qui roule : on tape sur toute sa longueur, il est plein, et on glisse vers le bout le plus libre
  const p = b.m.position, [a0, a1] = MAP.tube, px = r.pos.x - p.x, dx = px - clamp(px, a0, a1), dy = r.pos.y + 0.7 - p.y, dz = r.pos.z - p.z, d = Math.hypot(dx, dy, dz);
  if (d >= 1.5 || d < 0.001) return;
  if (dy > 1.05 && r.vel.y <= 0) { r.pos.y = p.y - 0.7 + Math.sqrt(Math.max(0, 2.25 - dx * dx - dz * dz)); r.vel.y = 9; r.grounded = false; return; } // retombé dessus : on rebondit
  if (r.inv <= 0) { const sx = p.x + a1 > 4.6 ? -1 : p.x + a0 < -4.6 ? 1 : px > (a0 + a1) / 2 ? 1 : -1; b.sx = b.sx || new Map(); b.sx.set(r, sx); r.vel.set(sx * 6, 5, -8); r.stun = 0.6; r.inv = 0.6; r.grounded = false; hitBuzz(r, [45, 20, 35]); if (r === me) sfx('punch'); }
  const h = Math.hypot(dx, dz), out = Math.sqrt(Math.max(0, 2.25 - dy * dy)); // jamais à l'intérieur du tube
  if (h > 0.05 && h < out) { r.pos.x += dx / h * (out - h); r.pos.z += dz / h * (out - h); } else if (h <= 0.05) r.pos.z = p.z - out;
  r.pos.x += (b.sx && b.sx.get(r) || 0) * 4 * dt;
}
function deepFix(r) { // bousculé à l'intérieur d'un bloc plein : on ressort par sa face avant
  for (const p of plats) if (p.deep && r.pos.x > p.x0 && r.pos.x < p.x1 && r.pos.z > p.z0 && r.pos.z < p.z1 && r.pos.y < p.top - 0.36 && r.pos.y > p.top - p.deep) { r.pos.z = p.z0 - 0.02; if (r.vel.z > 0) r.vel.z = 0; }
}
function step(r, inp, dt) {
  if (r.out) return;
  if (MAP && MAP.deep) deepFix(r);
  if (inp.punch) doPunch(r);
  if (r.gp && r.gp.mov && r.grounded) r.pos.x += r.gp.vx * dt;
  if (r.gp && r.gp.conv && r.grounded) r.pos.z += r.gp.conv * dt;
  if (r.gp && r.gp.spin && r.grounded) { const a = r.gp.spin * dt, ox = r.pos.x - r.gp.cx, oz = r.pos.z - r.gp.cz; r.pos.x += oz * a; r.pos.z -= ox * a; } // tasse qui tourne : elle emporte le joueur
  const SL = onSlide(r) ? MAP.slide : null; if (SL) inp = { x: inp.x, z: inp.z, jump: inp.jump && !r.bot, dive: false, punch: false, slam: false };
  if (r.fly > 0) { r.fly -= dt; if (r.grounded) r.fly = 0; }
  const sp = (MAP && MAP.type === 'survival' ? 4.3 : 6.4) * r.skill;
  let c = r.stun > 0 ? 0.08 : (r.grounded ? (r.gp && r.gp.ice ? 0.22 : 1) : 0.55); if (r.dive > 0) c = 0.05; // glace : très peu de contrôle, le skin garde son élan et glisse
  const k = Math.min(1, 12 * c * dt);
  if (SL) { // toboggan : on descend sur le ventre, de plus en plus vite ; on se penche à gauche ou à droite
    r.vel.x += (inp.x * 8.5 - r.vel.x) * Math.min(1, 5 * dt); r.vel.z += ((15.5 + inp.z * 1.5) * r.skill - r.vel.z) * Math.min(1, 1.5 * dt);
    if (r.grounded) r.vel.y = -Math.max(0, r.vel.z * SL.grade(r.pos.z)) - 2; // collé à la pente
  } else if (r.fly > 0) r.vel.x += (inp.x * 6 - r.vel.x) * Math.min(1, 3 * dt); // propulsé en bas du toboggan : il garde son élan
  else { r.vel.x += (inp.x * sp - r.vel.x) * k; r.vel.z += (inp.z * sp - r.vel.z) * k; }
  if (inp.jump && (r.grounded || (r.airT || 0) < 0.15) && r.vel.y <= 0.5 && r.stun <= 0) { r.vel.y = 8.6; r.grounded = false; r.airT = 1; r.jumped = true; r.taps = 1; if (r === me) qAdd('jump'); }
  if (inp.dive && r.dive <= 0 && r.stun <= 0) {
    // astuce : plonger en plein saut relance vers le haut et plus loin (permet de passer par-dessus un cube)
    const air = !r.grounded, hv = air ? 12.5 : 11;
    r.vel.x = Math.sin(r.yaw) * hv; r.vel.z = Math.cos(r.yaw) * hv; r.vel.y = air ? Math.max(r.vel.y, 0) + 4.2 : 4.5; r.grounded = false; r.dive = 0.75; if (r === me) qAdd('dive');
  }
  if (inp.slam && !r.grounded && r.stun <= 0) { r.vel.x *= 0.12; r.vel.z *= 0.12; r.vel.y = -26; r.dive = 0.5; r.slam = true; }
  r.vel.y -= 24 * dt;
  const sx = r.pos.x, sy = r.pos.y, sz = r.pos.z;
  r.pos.addScaledVector(r.vel, dt);
  let g = sweepGround(r, sx, sy, sz);
  if (!g && sideBlock(r, sx, sy, sz)) g = sweepGround(r, sx, sy, sz); // repoussé par un flanc : on revérifie l'atterrissage à la nouvelle position
  if (g) {
    r.gp = g;
    if (g.kind === 'pad') { r.vel.y = 16.5; r.grounded = false; g.squash = 1; r.jumped = true; r.taps = 1; r.dive = 0; if (r === me) qAdd('pad'); } // rebond = comme un saut : un appui en l'air lance le plongeon
    else { r.vel.y = 0; r.grounded = true; }
    if (g.hex && !g.disc && g.t < 0) g.t = 2.5;
  } else r.grounded = false;
  r.airT = r.grounded ? 0 : (r.airT || 0) + dt; if (r.grounded) { r.jumped = false; r.taps = 0; if (r.slam) { r.slam = false; r.dive = 0; burst(r.pos.x, r.pos.y + 0.2, r.pos.z, 12); if (r === me) buzz(25); } }
  if (r.gp && r.gp.rail && r.pos.y > r.gp.top - 0.5 && r.pos.z >= r.gp.z0 - 0.5 && r.pos.z <= r.gp.z1 + 0.5) r.pos.x = clamp(r.pos.x, r.gp.x0 + 0.45, r.gp.x1 - 0.45);
  if (r.grounded) for (let i = r.cpi + 1; i < cps.length; i++) if (r.pos.z >= cps[i].z && r.pos.y >= cps[i].y - 0.3) { r.cpi = i; if (r === me) qAdd('cp'); }
  for (const s of sweepers) barSolid(s, r);
  if (r.inv <= 0) {
    for (const s of sweepers) {
      if (Math.abs(r.pos.z - s.z) > s.L + 0.7 || Math.abs(r.pos.y - s.y) > 1.6) continue;
      const scx = s.cx || 0, pd = Math.hypot(r.pos.x - scx, r.pos.z - s.z);
      if (pd < 1 && pd > 0.001 && r.pos.y - s.y < 1.7) { r.pos.x = scx + (r.pos.x - scx) / pd; r.pos.z = s.z + (r.pos.z - s.z) / pd; if (Math.abs(r.pos.x - scx) < 0.95) r.pos.x -= Math.sign(s.w) * 4 * dt; } // poteau : on glisse sur le côté au lieu de rester collé
    }
    if (!MAP.tube) for (const b of balls) {
      const p = b.m.position, dx = r.pos.x - p.x, dy = r.pos.y + 0.7 - p.y, dz = r.pos.z - p.z, d = Math.hypot(dx, dy, dz);
      if (d < 1.5 && d > 0) { r.vel.set(dx / d * 6, 5, -4); r.stun = 0.6; r.inv = 0.6; r.grounded = false; hitBuzz(r, [45, 20, 35]); if (r === me) sfx('punch'); }
    }
  }
  if (MAP.tube) for (const b of balls) tubeHit(r, b, dt);
  for (const b of blocks) {
    const dx = r.pos.x - b.x, dz = r.pos.z - b.z, ry = r.pos.y - b.y, ex = b.hw + 0.45, ez = b.hd + 0.45;
    if (ry < b.h && ry > -0.6 && Math.abs(dx) < ex && Math.abs(dz) < ez) {
      // astuce : on peut atterrir et rester debout sur un cube / un gant
      if (!b.hammer && ry > b.h - 0.45 && r.vel.y <= 0 && Math.abs(dx) < b.hw + 0.2 && Math.abs(dz) < b.hd + 0.2) { r.pos.y = b.y + b.h; r.vel.y = 0; r.grounded = true; r.pos.x += b.vx * dt; continue; }
      if (b.hammer) { if (r.inv <= 0) { const sg = Math.sign(b.vx) || Math.sign(dx) || 1; r.vel.set(sg * 12, 5, -1); r.stun = 0.8; r.inv = 0.5; r.grounded = false; r.pos.x = b.x + sg * ex; hitBuzz(r, [50, 20, 40]); if (r === me) sfx('punch'); } }
      else {
        // guimauve ou gants : de face comme de côté, on est repoussé, on tremble, et l'obstacle se moque
        const side = ex - Math.abs(dx) < ez - Math.abs(dz);
        if (side) { const sg = Math.sign(dx) || 1; r.pos.x = b.x + sg * ex; if (r.inv <= 0) r.vel.set(sg * 10, 4, r.vel.z * 0.3); }
        else { const sg = Math.sign(dz) || 1; r.pos.z = b.z + sg * ez; if (r.inv <= 0) r.vel.set((Math.sign(dx) || 1) * 2.5, 4.5, sg * 9); else r.vel.z = 0; }
        if (r.inv <= 0) { r.stun = 0.55; r.inv = 0.45; r.grounded = false; blockHit(b, r); }
      }
    }
  }
  if (MAP.hit) MAP.hit(r, dt);
  if (MAP.type === 'survival') { if (r.pos.y < (MAP.deathY ? MAP.deathY() : -28)) { r.out = true; outList.push(r); r.mesh.visible = false; refreshHq(); if (r === me) { bannerShow('ÉLIMINÉ', 'tu regardes les autres', 4000); sfx('lose'); camSnap = true; } } }
  else if (r.pos.y < (MAP.slide && r.pos.z > MAP.slide.z0 ? -9 : -9 + (cps[r.cpi] ? cps[r.cpi].y : 0))) { // on suit la chute un moment avant de réapparaître
    r.fallT = (r.fallT == null ? 1.1 : r.fallT) - dt; if (r.fallT <= 0) { r.fallT = null; respawn(r); }
  }
  r.stun -= dt; r.dive -= dt; r.inv -= dt; r.punch -= dt; r.pcd -= dt;
  if (r.tackleT > 0) { r.tackleT -= dt; if (NET.role !== 'guest') tackleHits(r); }
  if (state === 'play' && !r.done) {
    if (MAP.type === 'race' && r.pos.z > finishZ && r.pos.y > (MAP.finY != null && MAP.type0 === 'final' ? MAP.finY : MAP.ext ? MAP.ext.finTop - 1 : -1)) { r.done = true; qual.push(r); refreshHq(); if (FINAL && !winner) { winner = r; crownOnHead(r); toast(r === me ? 'COURONNE !' : r.name + ' a la couronne'); } if (r.bot && Math.random() < 0.45) showEmote(r, ['👋', '👍', '🕺', '😂', '😎', '🏆'][(Math.random() * 6) | 0]); if (r === me) { bannerShow('QUALIFIÉ !', qual.length + (qual.length === 1 ? 'er' : 'e') + ' · tu regardes les autres', 4000); sfx('win'); buzz(60); camSnap = true; } }
    if (MAP.type === 'final' && crown && !winner && Math.hypot(r.pos.x - crown.x, r.pos.y + 0.7 - crown.y, r.pos.z - crown.z) < 1.4) { winner = r; r.done = true; qual = [r]; crownOnHead(r); toast(r === me ? 'COURONNE !' : r.name + ' a la couronne'); }
  }
}

/* ---------- Commandes ---------- */
// joystick dynamique ou fixe (comme Stumble), avec position et taille personnalisables
const joy = { x: 0, y: 0, id: null, cx: 0, cy: 0 }, joyEl = $('joy'), knob = $('knob'), joyZone = $('joyZone');
function joyScale() { return parseFloat(joyEl.style.getPropertyValue('--s')) || 1; }
function joyMove(e) {
  const baseR = joyEl.offsetWidth / 2 || 66, R = baseR * joyScale();
  let x = (e.clientX - joy.cx) / R, y = -(e.clientY - joy.cy) / R;
  const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
  joy.x = x; joy.y = y; knob.style.transform = `translate(${x * baseR * 0.62}px,${-y * baseR * 0.62}px)`;
}
function joyHome() {
  joyEl.classList.remove('act');
  if (typeof applyControlsLayout === 'function') applyControlsLayout();
}
joyZone.addEventListener('pointerdown', e => {
  if (joy.id !== null) return; joy.id = e.pointerId; try { joyZone.setPointerCapture(e.pointerId); } catch (_) { }
  const baseR = joyEl.offsetWidth / 2 || 66, sc = joyScale(), R = baseR * sc;
  const W = window.innerWidth, H = window.innerHeight;
  if (SET.joyMode === 'fixed') {
    const rc = joyEl.getBoundingClientRect();
    joy.cx = rc.width ? (rc.left + rc.width / 2) : (W * 0.13);
    joy.cy = rc.height ? (rc.top + rc.height / 2) : (H * 0.75);
  } else {
    joy.cx = Math.max(R + 6, Math.min(W * 0.48 - R, e.clientX));
    joy.cy = Math.max(R + 70, Math.min(H - R - 6, e.clientY));
    joyEl.style.left = joy.cx + 'px'; joyEl.style.top = joy.cy + 'px'; joyEl.style.bottom = 'auto'; joyEl.style.right = 'auto';
  }
  joyEl.classList.add('act');
  joyMove(e); e.preventDefault();
});
joyZone.addEventListener('pointermove', e => { if (e.pointerId === joy.id) joyMove(e); });
const joyEnd = e => { if (e.pointerId === joy.id) { joy.id = null; joy.x = 0; joy.y = 0; knob.style.transform = ''; joyHome(); } };
joyZone.addEventListener('pointerup', joyEnd); joyZone.addEventListener('pointercancel', joyEnd);
let jumpQ = false, diveQ = false, punchQ = false, slamQ = false;
const bindBtn = (el, f) => { el.addEventListener('pointerdown', e => { e.preventDefault(); f(); el.classList.add('on'); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => el.addEventListener(n, () => el.classList.remove('on'))); };
// Saut : 1 appui = sauter, 2e appui en l'air = plongeon
let lastJumpTap = -9;
bindBtn($('bJump'), () => { const nw = performance.now() / 1000; if (me && !me.grounded && me.jumped && !jumpQ && (me.taps || 1) === 1 && me.dive <= 0) { diveQ = true; me.taps = 2; }
  else if (me && !me.grounded && me.jumped && me.taps === 2 && !diveQ) { slamQ = true; me.taps = 3; } else { jumpQ = true; lastJumpTap = nw; sfx('jump'); } }); bindBtn($('bPunch'), () => { if (me && me.pcd <= 0) { sfx('punch'); buzz(30); } punchQ = true; });
// swipe camera: drag anywhere on the 3D view to turn the camera around your character
let camYaw = 0, camPitch = 0; const camDrag = { id: null, x: 0, y: 0, lastTap: 0 };
{
  const cv = renderer.domElement; cv.style.touchAction = 'none';
  cv.addEventListener('pointerdown', e => {
    if (camDrag.id !== null) return; camDrag.id = e.pointerId; camDrag.x = e.clientX; camDrag.y = e.clientY;
    try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    const t = performance.now(); if (t - camDrag.lastTap < 300) { camYaw = 0; camPitch = 0; } camDrag.lastTap = t;
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerId !== camDrag.id) return;
    const k = 4.2 / Math.max(300, window.innerWidth || 900) * (0.4 + SET.camSens / 100 * 1.2);
    camYaw -= (e.clientX - camDrag.x) * k; camPitch = Math.max(-0.5, Math.min(0.8, camPitch + (e.clientY - camDrag.y) * k * 0.8 * (SET.camInv ? -1 : 1)));
    camDrag.x = e.clientX; camDrag.y = e.clientY;
  });
  const end = e => { if (e.pointerId === camDrag.id) camDrag.id = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
}
const keys = {};
window.addEventListener('keydown', e => { const k = e.key.toLowerCase(); keys[k] = true; if (k === ' ') { jumpQ = true; e.preventDefault(); } if (k === 'shift') diveQ = true; if (k === 'e' || k === 'f') punchQ = true; });
window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
function playerInput() {
  let x = joy.x, y = joy.y;
  if (keys.arrowleft || keys.q || keys.a) x -= 1; if (keys.arrowright || keys.d) x += 1;
  if (keys.arrowup || keys.z || keys.w) y += 1; if (keys.arrowdown || keys.s) y -= 1;
  const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
  const cy = Math.cos(camYaw), sy = Math.sin(camYaw);
  const inp = { x: -x * cy + y * sy, z: x * sy + y * cy, jump: jumpQ, dive: diveQ, punch: punchQ, slam: slamQ }; jumpQ = diveQ = punchQ = slamQ = false; return inp;
}
function playerInputRaw() {
  const i = playerInput();
  if (i.jump) NET.out.j++; if (i.dive) NET.out.d++; if (i.punch) NET.out.p++;
  if (state !== 'play') { i.x = 0; i.z = 0; }
  return i;
}

/* ---------- Écrans ---------- */
const show = (id, on) => { if (UI.PAGES[id]) { if (on) openPage(id); else if (UI.cur === id) UI.open(null); return; } $(id).classList.toggle('hide', !on); };
const toastEl = $('toast'), countEl = $('count'); let toastT = 0;
function toast(s) { if (/💎/.test(s)) { toastEl.textContent = ''; s.split('💎').forEach((t, i) => { if (i) { const im = document.createElement('img'); im.src = 'img/shop/gem.png'; im.alt = ''; im.className = 'tgem'; toastEl.appendChild(im); } toastEl.appendChild(document.createTextNode(t)); }); } else toastEl.textContent = s; toastEl.style.opacity = 1; toastT = /Doublon/.test(s) ? 3.2 : 2; }
let xp = store.get('xp', 0), crowns = store.get('crowns', 0), pname = store.get('name', 'Zak');
const thumb = i => 'thumbs/' + CHARS[i][1] + '.png';
const clsCol = c => ({ 'Commun': ['#b9c2d0', '#8a93a8'], 'Rare': ['#5fb6ff', '#2a6fe0'], 'Épique': ['#c27cff', '#7b3fe4'], 'Légendaire': ['#ffb347', '#ff7a1a'], 'Premium': ['#ffe066', '#e0a800'], 'Noël': ['#ff6b6b', '#c81d25'], 'Inhabituel': ['#7be07f', '#2fae3a'] }[c] || ['#ccc', '#999']);
function refreshLobby() {
  { const qn = questsReady(), pn = passReady(), dn = dailyReady() ? 1 : 0; $('bQuest').dataset.n = qn || ''; $('bGift').dataset.n = dn || ''; $('lbPass').dataset.n = pn || ''; if (typeof wheelBadge === 'function') wheelBadge(); }
  const c = coins.toLocaleString('fr-FR');
  ['coins', 'chCoins', 'mapsCoins', 'shCoins', 'passCoins'].forEach(id => { const e = $(id); if (e) e.textContent = c; }); { const g = $('shGems'); if (g) g.textContent = gems; const lg = $('lbGems'); if (lg) lg.textContent = gems; }
  $('lname').textContent = CHARS[myChar][0];
  $('lcls').textContent = CHARS[myChar][3];
  $('lbName').textContent = pname; $('lbAvatar').src = thumb(myChar);
  $('lbLvl').textContent = TR('lb_lvl', { n: Math.floor(xp / 100) + 1 });
  $('lbXp').querySelector('i').style.width = (xp % 100) + '%'; $('lbXp').querySelector('span').textContent = (xp % 100) + ' / 100 XP';
  $('sh1').textContent = TR('sh_c1_btn');
  const today = new Date().toDateString(); $('sh3').textContent = store.get('gift', '') === today ? TR('q_done') : TR('sh_c3_btn');
}
let lobbyLook = null, podium = null, showLooks = [];
const LOB = { yaw: 0, v: 0, drag: false, t: 0, k: () => 0.0125 * Math.min(1.6, 900 / Math.max(500, window.innerWidth || 900)) }; // rotation du skin de l'accueil : angle ajouté, vitesse (rad/s), doigt posé
const BUILD_VER = '20261129';
const LOBBY_POS = [657, 548, 300];
const PARTY_POS = [[657, 548, 260], [480, 565, 220], [830, 565, 220], [340, 575, 200], [970, 575, 200], [560, 500, 190], [750, 500, 190], [420, 500, 180]];
const FLYERS = [2, 18, 3, 10, 14, 16];
function salonLive() { return (NET.role === 'host' || NET.role === 'guest') && !!NET.code && !NET.inGame; }
function partyMembers() {
  const l = NET.lob && NET.lob.length ? NET.lob : (NET.code ? [[myChar, pname, NET.id, NET.role === 'host']] : []);
  return l.filter(x => CHARS[x[0]]).map((x, i) => ({
    ci: x[0], name: String(x[1] || CHARS[x[0]][0]).slice(0, 18), id: x[2] || '',
    host: i === 0, ready: i === 0 || !!x[3],
    me: x[2] ? x[2] === NET.id : (NET.role === 'host' ? i === 0 : x[0] === myChar)
  }));
}
function setFlyers() {
  showPortal(true);
  const ids = FLYERS.filter(i => CHARS[i]);
  setShow(ids.map((ci, k) => [ci, k]));
}
function renderPartyTags(mems) {
  const box = $('lbPartyTags'); if (!box) return; box.textContent = '';
  const [, W, H] = UI.PAGES.lobby;
  mems.forEach((m, i) => {
    const a = PARTY_POS[i] || PARTY_POS[PARTY_POS.length - 1];
    const t = document.createElement('div');
    t.className = 'ptag' + (m.host ? ' host' : '');
    t.innerHTML = (m.host ? '<i>👑</i>' : '') + '<b>' + (m.me ? 'Toi' : m.name) + '</b>';
    const x = a[0], y = a[1] - a[2] * 1.16;
    Object.assign(t.style, { left: (x / W * 100) + '%', top: (y / H * 100) + '%' });
    box.appendChild(t);
  });
}
function renderSalon() {
  if (!$('saList')) return;
  const mems = partyMembers(), isHost = NET.role === 'host';
  const readyN = mems.filter(m => m.ready).length;
  $('saCode').textContent = NET.code || '----';
  $('saCount').textContent = TR('sa_ready_count', { n: readyN });
  const list = $('saList'); list.textContent = '';
  mems.forEach(m => {
    const row = document.createElement('div'); row.className = 'sarow' + (m.me ? ' me' : '');
    const im = document.createElement('img'); im.src = thumb(m.ci); im.alt = CHARS[m.ci][0];
    const nm = document.createElement('span'); nm.className = 'saname'; nm.textContent = m.name + (m.me ? ' (Toi)' : '');
    row.append(im, nm);
    if (m.host) { const cr = document.createElement('span'); cr.className = 'sacrown'; cr.textContent = '👑'; cr.title = 'Hôte'; row.appendChild(cr); }
    const st = document.createElement('span');
    if (m.ready) { st.className = 'sareadytick'; st.textContent = '✓'; st.title = 'Prêt'; }
    else { st.className = 'sanotready'; st.textContent = 'PAS PRÊT'; }
    row.appendChild(st); list.appendChild(row);
  });
  const canPlay = isHost && NET.peers.length > 0 && NET.peers.every(p => p.ready);
  $('saPlay').classList.toggle('hide', !isHost); $('saPlay').disabled = !canPlay; $('saPlay').textContent = canPlay ? 'JOUER' : 'EN ATTENTE…';
  $('saReady').classList.toggle('hide', isHost); $('saWait').classList.toggle('hide', isHost);
  if (isHost) {
    $('saStatus').textContent = !NET.peers.length ? TR('sa_wait_friends') : canPlay ? TR('sa_all_ready') : TR('sa_wait_ready');
    $('saHint').textContent = !NET.peers.length ? 'Partage le code pour faire venir tes amis.' : canPlay ? 'Lance le tournoi pour tout le salon.' : 'Les invités doivent appuyer sur JE SUIS PRÊT.';
  } else {
    $('saReady').textContent = NET.ready ? 'PRÊT ✓' : 'JE SUIS PRÊT';
    $('saReady').classList.toggle('on', !!NET.ready);
    $('saStatus').textContent = NET.ready ? TR('sa_you_ready') : TR('sa_tap_ready');
    $('saHint').textContent = 'Le départ se fera automatiquement pour tout le monde.';
  }
}
function showParty() {
  const live = salonLive();
  document.body.classList.toggle('insalon', live);
  if (!live) { if (UI.cur === 'salon') openPage('lobby'); return; }
  if (UI.cur !== 'salon') { openPage('salon'); return; }
  renderSalon();
}

// list: [[charIndex ou objet 3D, numéro d'ancre]]
function setShow(list) {
  for (const o of showLooks) if (o.look.parent === showScene) showScene.remove(o.look);
  showLooks = [];
  const page = UI.cur;
  list.forEach(([w, k]) => {
    const add = l => { if (UI.cur !== page) return; const o = { look: l, k, spin: k * 0.7 }; showLooks.push(o); showScene.add(l); l.position.set(0, -50, 0); };
    if (typeof w === 'number') {
      const want = w;
      loadChar(want).then(l => {
        if (page === 'chars' && want !== chPick) return;
        if (page === 'lobby' && !salonLive() && want !== myChar) return;
        if (page === 'lobby' && salonLive() && !partyMembers().some(m => m.ci === want)) return;
        if (page === 'online' && UI.cur !== 'online') return;
        add(l);
      });
    } else if (w) add(w);
  });
}

let portalMesh = null;
function showPortal(on) {
  if (on && !portalMesh) {
    const g = new T.Group();
    const cv = document.createElement('canvas'); cv.width = cv.height = 512;
    const c = cv.getContext('2d');
    const g1 = c.createRadialGradient(256, 256, 10, 256, 256, 256);
    g1.addColorStop(0, '#ffffff'); g1.addColorStop(0.08, '#9cffff'); g1.addColorStop(0.22, '#1ad0ff');
    g1.addColorStop(0.45, '#0a70ff'); g1.addColorStop(0.7, '#0638c8'); g1.addColorStop(0.9, '#021060'); g1.addColorStop(1, '#01061c');
    c.fillStyle = g1; c.beginPath(); c.arc(256, 256, 256, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(200,255,255,.7)'; c.lineWidth = 9; c.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      c.beginPath();
      for (let a = 0; a <= 42; a++) {
        const t = a / 42, ang = t * Math.PI * 4.2 + i * 0.63, r = 20 + t * 230;
        const x = 256 + Math.cos(ang) * r, y = 256 + Math.sin(ang) * r;
        if (a === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    const tex = new T.CanvasTexture(cv); tex.needsUpdate = true;
    const disc = new T.Mesh(new T.CircleGeometry(1.08, 48), new T.MeshBasicMaterial({ map: tex }));
    const ring = new T.Mesh(new T.TorusGeometry(1.16, 0.14, 16, 56), new T.MeshStandardMaterial({ color: 0xffd24a, metalness: 0.75, roughness: 0.2, emissive: 0xcc8800, emissiveIntensity: 0.6 }));
    const ring2 = new T.Mesh(new T.TorusGeometry(1.16, 0.05, 10, 56), new T.MeshBasicMaterial({ color: 0xfff6c0 }));
    disc.position.z = -0.03; ring2.position.z = 0.03;
    g.add(disc, ring, ring2);
    g.userData.spin = disc;
    portalMesh = g; showScene.add(g);
  }
  if (portalMesh) portalMesh.visible = !!on;
}
function placeShow() {
  const W = host.clientWidth || 1, H = host.clientHeight || 1, V = 2 * 10 * Math.tan(15 * Math.PI / 180), k = V / H;
  if (UI.cur === 'online') {
    showPortal(true);
    const [cx, cy, sc] = UI.toScreen('online', 672, 290);
    if (portalMesh) {
      portalMesh.position.set((cx - W / 2) * k, -(cy - H / 2) * k, -3);
      portalMesh.scale.setScalar(250 * sc * k);
      portalMesh.rotation.set(0.18, 0, 0);
      const sp = portalMesh.userData.spin; if (sp) sp.rotation.z = -time * 0.7;
    }
    const FLY_POS = [
      [672, 348, 162],
      [200, 240, 148],
      [415, 250, 118],
      [305, 400, 122],
      [1148, 305, 150],
      [825, 205, 100]
    ];
    for (const o of showLooks) {
      const a = FLY_POS[o.k] || FLY_POS[FLY_POS.length - 1];
      const [sx, sy, sc2] = UI.toScreen('online', a[0], a[1]);
      o.spin += 0.016;
      const bob = Math.sin(time * 2.1 + o.k * 1.3) * 0.1;
      const z = (o.k === 0 ? 4 : (o.k % 2 ? 2 : -1));
      o.look.position.set((sx - W / 2) * k, -(sy - H / 2) * k + bob, z);
      o.look.scale.setScalar(a[2] * sc2 * k / 1.35);
      const yaw = o.k === 0 ? Math.sin(time * 1.4) * 0.35 : (o.k < 4 ? 0.6 : -0.6) + Math.sin(o.spin) * 0.15;
      o.look.rotation.set(0.12, yaw, Math.sin(time * 2 + o.k) * 0.08);
      o.look.visible = true;
      animLook(o.look, time * 8, 0.9);
    }
    return;
  }
  showPortal(false);
  const A = UI.ANCHORS[UI.cur]; if (!A) return;
  const vic = UI.cur === 'victory';
  for (const o of showLooks) {
    const a = A[o.k]; if (!a) continue;
    const [sx, sy, sc] = UI.toScreen(UI.cur, a[0], a[1]);
    o.look.position.set((sx - W / 2) * k, -(sy - H / 2) * k, 0);
    o.look.scale.setScalar(a[2] * sc * k / 1.35);
    const lob = UI.cur === 'lobby' && !vic && o.k === 0;
    if (lob) {
      const now = performance.now(), dtl = Math.min(0.05, Math.max(0, (now - (LOB.t || now)) / 1000)); LOB.t = now;
      if (!LOB.drag) { LOB.yaw += LOB.v * dtl; LOB.v *= Math.exp(-1.7 * dtl); if (Math.abs(LOB.v) < 0.02) LOB.v = 0; o.spin += 0.016; } // lâché : il ralentit doucement puis reprend son tour tranquille
    } else o.spin += 0.016;
    o.look.rotation.set(0, vic ? Math.sin(o.spin * 1.5) * 0.35 : (window.__norot ? 0 : o.spin * 0.8) + (lob ? LOB.yaw : 0), 0);
    // aperçu d'une traînée : le skin court de trois-quarts pour qu'on la voie sortir derrière lui
    const trRun = UI.cur === 'chars' && o.k === 0 && ((tab === 'trails' && trPick && trPick.id !== 'none') || (tab === 'special' && spPick));
    if (trRun) { o.look.rotation.y = tab === 'special' && spPick.id !== 'banane' ? 1.05 : -1.05; /* coup vers l'espace libre à droite */ o.look.position.y += Math.abs(Math.sin(time * 9)) * a[2] * sc * k * 0.035; }
    if (vic) o.look.position.y += Math.abs(Math.sin(time * 5 + o.k)) * a[2] * sc * k * 0.06;
    animLook(o.look, time * (vic || trRun ? 9 : 3), vic ? 0.6 : trRun ? 0.7 : 0.25);
  }
}
let gems = store.get('gems', 0), emotes = store.get('emotes', []);
/* ---------- Engagement : récompense du jour, 3 quêtes du jour, Passe de la semaine (tout se gagne en jouant) ---------- */
const dayKey = (d = new Date()) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
const dayNum = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const weekId = () => Math.floor((dayNum() + 3) / 7); // change chaque lundi
// récompense du jour : série de connexions sur 7 jours, puis on recommence
const DAILY = [['coins', 30], ['coins', 50], ['gems', 5], ['coins', 80], ['gems', 10], ['coins', 120], ['gems', 20]];
let daily = store.get('daily', { last: -1, streak: 0 });
const dailyReady = () => daily.last !== dayNum();
function dailyStreakNext() { return daily.last === dayNum() - 1 ? daily.streak % 7 + 1 : 1; }
function giveReward(kind, v) {
  if (kind === 'coins') { coins += v; store.set('coins', coins); return '+' + v + ' pièces'; }
  if (kind === 'gems') { gems += v; store.set('gems', gems); return '+' + v + ' gemmes'; }
  if (kind === 'emote') { if (!emotes.includes(v)) { emotes.push(v); store.set('emotes', emotes); } return 'Emote ' + ((EMOTES.find(e => e.id === v) || {}).n || v) + ' !'; }
  if (kind === 'trail') { if (!owned.includes('t_' + v)) { owned.push('t_' + v); store.set('owned', owned); } return 'Traînée ' + (TRAILS.find(t => t.id === v) || {}).n + ' !'; }
  if (kind === 'char') {
    // déjà possédé (Passe, cadeau, coffre, etc.) : échangé une seule fois, au moment de la réclamation
    if (hasChar(v)) { gems += 10; store.set('gems', gems); return 'Doublon ! +10 💎'; }
    owned.push('c_' + v); store.set('owned', owned); return 'Skin ' + CHARS[v][0] + ' !';
  }
  return '';
}
const rwIcon = (k, v) => k === 'coins' ? '<img class="rwcur" src="img/shop/coins.png" alt="">' : k === 'gems' ? '<img class="rwcur" src="img/shop/gem.png" alt="">' : k === 'emote' ? ((EMOTES.find(e => e.id === v) || {}).e || '😄') : k === 'trail' ? ((TRAILS.find(t => t.id === v) || {}).e || '✨') : k === 'char' ? '🧸' : '🎁';
const rwText = (k, v) => k === 'coins' || k === 'gems' ? 'x' + v : k === 'char' ? CHARS[v][0].replace('Zaki', '') : k === 'emote' ? ((EMOTES.find(e => e.id === v) || {}).n || v) : k === 'trail' ? ((TRAILS.find(t => t.id === v) || {}).n || v) : '';
function openDaily() {
  panel('Cadeau du jour', b => {
    const ready = dailyReady(), cur = ready ? dailyStreakNext() : daily.streak;
    const row = document.createElement('div'); row.className = 'dgrid';
    DAILY.forEach(([k, v], i) => { const c = document.createElement('div'); c.className = 'dcell' + (i + 1 < cur || (!ready && i + 1 === cur) ? ' got' : i + 1 === cur ? ' now' : ''); c.innerHTML = '<small>Jour ' + (i + 1) + '</small><i>' + rwIcon(k, v) + '</i><b>' + rwText(k, v) + '</b>'; row.appendChild(c); });
    b.appendChild(row);
    prow(b, ready ? 'Série : jour ' + cur + ' sur 7' : 'Reviens demain pour le jour ' + (cur % 7 + 1), ready ? pbtn('Récupérer', '', () => {
      if (!dailyReady()) return;
      const n = dailyStreakNext(), [k, v] = DAILY[n - 1]; daily = { last: dayNum(), streak: n }; store.set('daily', daily);
      toast(giveReward(k, v) + ' !'); sfx('win'); buzz(40); refreshLobby(); openDaily();
    }) : pval('✓ Récupéré'));
  });
}
// quêtes du jour : vivier varié de 22 quêtes réelles, 4 tirées chaque jour sans répétition avec la veille
const Q_COUNT = 4;
const QPOOL = [
  // Groupe A (jours pairs) — 11 quêtes
  { id: 'play3', kind: 'play', cat: 'play', pool: 0, icon: '🏁', label: 'Joue 3 manches', goal: 3, rw: { coins: 25, xp: 25 } },
  { id: 'qual2', kind: 'qual', cat: 'qual', pool: 0, icon: '⭐', label: 'Qualifie-toi 2 fois', goal: 2, rw: { coins: 30, xp: 25 } },
  { id: 'top3', kind: 'top3', cat: 'rank', pool: 0, icon: '🏆', label: 'Termine 2 fois dans le Top 3', goal: 2, rw: { gems: 5, xp: 30 } },
  { id: 'final1', kind: 'final', cat: 'final', pool: 0, icon: '🔥', label: 'Atteins une finale', goal: 1, rw: { coins: 35, xp: 30 } },
  { id: 'jump25', kind: 'jump', cat: 'jump', pool: 0, icon: '🦘', label: 'Saute 25 fois en course', goal: 25, rw: { coins: 20, xp: 20 } },
  { id: 'dive6', kind: 'dive', cat: 'dive', pool: 0, icon: '💨', label: 'Fais 6 plongeons', goal: 6, rw: { coins: 25, xp: 25 } },
  { id: 'punch3', kind: 'punch', cat: 'punch', pool: 0, icon: '🥊', label: 'Utilise 3 coups spéciaux', goal: 3, rw: { coins: 25, xp: 25 } },
  { id: 'pad4', kind: 'pad', cat: 'pad', pool: 0, icon: '🟣', label: 'Rebondis 4 fois sur un trampoline', goal: 4, rw: { coins: 25, xp: 25 } },
  { id: 'map_toboggan', kind: 'map:toboggan', cat: 'map', pool: 0, icon: '🎢', label: 'Joue sur Toboggan Turbo', goal: 1, rw: { coins: 30, xp: 25 } },
  { id: 'map_nuit', kind: 'map:nuit', cat: 'map', pool: 0, icon: '🌙', label: 'Joue sur Nuit Magique', goal: 1, rw: { gems: 5, xp: 25 } },
  { id: 'social', kind: 'social', cat: 'social', pool: 0, icon: '🎙️', label: 'Message en Party ou partie en Groupe', goal: 1, rw: { gems: 5, xp: 25 } },
  // Groupe B (jours impairs) — 11 quêtes strictement disjointes du groupe A
  { id: 'play5', kind: 'play', cat: 'play', pool: 1, icon: '🏁', label: 'Joue 5 manches', goal: 5, rw: { coins: 40, xp: 35 } },
  { id: 'qual4', kind: 'qual', cat: 'qual', pool: 1, icon: '⭐', label: 'Qualifie-toi 4 fois', goal: 4, rw: { gems: 5, xp: 35 } },
  { id: 'streak2', kind: 'streak2', cat: 'streak', pool: 1, icon: '⚡', label: 'Qualifie-toi 2 manches d’affilée', goal: 1, rw: { gems: 6, xp: 35 } },
  { id: 'crown1', kind: 'crown', cat: 'crown', pool: 1, icon: '👑', label: 'Remporte 1 couronne', goal: 1, rw: { gems: 10, xp: 45 } },
  { id: 'jump45', kind: 'jump', cat: 'jump', pool: 1, icon: '🦘', label: 'Saute 45 fois en course', goal: 45, rw: { coins: 35, xp: 30 } },
  { id: 'dive12', kind: 'dive', cat: 'dive', pool: 1, icon: '💨', label: 'Fais 12 plongeons', goal: 12, rw: { gems: 5, xp: 30 } },
  { id: 'emote2', kind: 'emote', cat: 'emote', pool: 1, icon: '😄', label: 'Utilise 2 émotes en partie', goal: 2, rw: { coins: 20, xp: 20 } },
  { id: 'cp8', kind: 'cp', cat: 'cp', pool: 1, icon: '🚩', label: 'Franchis 8 checkpoints', goal: 8, rw: { coins: 30, xp: 25 } },
  { id: 'map_jungle', kind: 'map:jungle', cat: 'map', pool: 1, icon: '🌴', label: 'Joue sur Temple de la Jungle', goal: 1, rw: { coins: 30, xp: 25 } },
  { id: 'map_pirate', kind: 'map:pirate', cat: 'map', pool: 1, icon: '🏴‍☠️', label: "Joue sur L'Île aux Pirates", goal: 1, rw: { coins: 30, xp: 25 } },
  { id: 'map_bonbon', kind: 'map:bonbon', cat: 'map', pool: 1, icon: '🍬', label: 'Joue sur Bonbon Land', goal: 1, rw: { gems: 5, xp: 25 } },
];
const QMAP = Object.fromEntries(QPOOL.map(q => [q.id, q]));
function localDateStr(d = new Date()) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function dateStrToDayNum(s) {
  const [y, m, d] = String(s).split('-').map(Number);
  return Math.floor(Date.UTC(y || 2026, (m || 1) - 1, d || 1) / 86400000);
}
function hashDateStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return (h % 2147483646) + 1;
}
function pickDailyQuests(dateStr) {
  const poolIdx = ((dateStrToDayNum(dateStr) % 2) + 2) % 2;
  const cand = QPOOL.filter(q => q.pool === poolIdx).slice();
  const r = rng(hashDateStr('zaki-daily-' + dateStr));
  for (let i = cand.length - 1; i > 0; i--) {
    const j = (r() * (i + 1)) | 0;
    const tmp = cand[i]; cand[i] = cand[j]; cand[j] = tmp;
  }
  const picked = [], usedCats = new Set();
  const take = fn => {
    for (let i = 0; i < cand.length; i++) {
      const q = cand[i];
      if (picked.includes(q) || usedCats.has(q.cat) || !fn(q)) continue;
      picked.push(q); usedCats.add(q.cat); return true;
    }
    return false;
  };
  // au moins 1 quête à gemmes vertes et 1 quête à pièces chaque jour
  take(q => q.rw.gems > 0);
  take(q => q.rw.coins > 0);
  for (const q of cand) {
    if (picked.length >= Q_COUNT) break;
    if (picked.includes(q) || usedCats.has(q.cat)) continue;
    picked.push(q); usedCats.add(q.cat);
  }
  return picked.map(q => q.id);
}
function formatQuestCountdown(now = new Date()) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  const mins = Math.max(0, Math.floor((next - now) / 60000));
  const h = Math.floor(mins / 60), m = mins % 60;
  return h > 0 ? h + 'h ' + String(m).padStart(2, '0') + 'm' : (m > 0 ? m + ' min' : '< 1 min');
}
let quests = store.get('quests', null);
let pendingCompletedQuests = [];
let qQualStreak = 0;
let qCountdownTimer = null;
function clearQuestTimer() { if (qCountdownTimer) { clearInterval(qCountdownTimer); qCountdownTimer = null; } }
function questsToday() {
  const d = localDateStr();
  const valid = quests && quests.day === d && Array.isArray(quests.ids) && quests.ids.length === Q_COUNT
    && quests.ids.every(id => !!QMAP[id]) && Array.isArray(quests.n) && quests.n.length === Q_COUNT
    && Array.isArray(quests.got) && quests.got.length === Q_COUNT;
  if (!valid) {
    const ids = pickDailyQuests(d);
    quests = { day: d, ids, n: ids.map(() => 0), got: ids.map(() => false) };
    store.set('quests', quests);
    pendingCompletedQuests = [];
  }
  return quests;
}
function qAdd(kind, k) {
  const q = questsToday(); let ch = false, newlyDone = false;
  q.ids.forEach((id, j) => {
    const def = QMAP[id]; if (!def || def.kind !== kind) return;
    if (q.n[j] >= def.goal) return;
    q.n[j] = Math.min(def.goal, q.n[j] + (k || 1)); ch = true;
    if (q.n[j] >= def.goal) {
      newlyDone = true;
      // Jamais de texte pendant une course : on met en attente jusqu'au retour à l'accueil
      if (state !== 'lobby') {
        if (!pendingCompletedQuests.includes(id)) pendingCompletedQuests.push(id);
      }
    }
  });
  if (ch) store.set('quests', quests);
  if (newlyDone && state === 'lobby') refreshLobby();
}
function flushPendingQuests() {
  if (state !== 'lobby' || !pendingCompletedQuests.length) return;
  const cnt = pendingCompletedQuests.length;
  pendingCompletedQuests = [];
  refreshLobby();
  toast(cnt === 1 ? TR('q_toast_one') : TR('q_toast_many', { n: cnt }));
}
const questsReady = () => { const q = questsToday(); return q.ids.filter((id, j) => QMAP[id] && q.n[j] >= QMAP[id].goal && !q.got[j]).length; };
function questRewardHtml(rw) {
  let h = '';
  if (rw.coins) h += '<span class="qrwp"><img class="rwcur" src="img/shop/coins.png" alt="">+' + rw.coins + '</span>';
  if (rw.gems) h += '<span class="qrwp gem"><img class="rwcur" src="img/shop/gem.png" alt="">+' + rw.gems + '</span>';
  if (rw.xp) h += '<span class="qrwp xp">+' + rw.xp + ' XP</span>';
  return h;
}
function openQuests() {
  panel(TR('q_title'), b => {
    const card = document.querySelector('#panel .pcard');
    if (card) card.classList.add('qmodal');
    const q = questsToday();
    const doneCnt = q.ids.filter((id, j) => q.n[j] >= QMAP[id].goal).length;
    const head = document.createElement('div');
    head.className = 'qhead';
    const stat = document.createElement('span');
    stat.className = 'qstat';
    stat.textContent = doneCnt === Q_COUNT ? TR('q_all_done') : TR('q_progress', { done: doneCnt, total: Q_COUNT });
    const cd = document.createElement('span');
    cd.className = 'qcd';
    cd.textContent = TR('q_renew', { t: formatQuestCountdown() });
    head.append(stat, cd);
    b.appendChild(head);
    clearQuestTimer();
    qCountdownTimer = setInterval(() => {
      if ($('panel').classList.contains('hide')) { clearQuestTimer(); return; }
      cd.textContent = TR('q_renew', { t: formatQuestCountdown() });
    }, 30000);

    const list = document.createElement('div');
    list.className = 'qlist';
    q.ids.forEach((id, j) => {
      const def = QMAP[id], cur = Math.min(q.n[j], def.goal), done = cur >= def.goal, claimed = !!q.got[j];
      const row = document.createElement('div');
      row.className = 'qcard' + (claimed ? ' claimed' : done ? ' ready' : '');

      const ico = document.createElement('div');
      ico.className = 'qico';
      ico.textContent = def.icon;

      const info = document.createElement('div');
      info.className = 'qinfo';
      const ttl = document.createElement('div');
      ttl.className = 'qtitle';
      ttl.textContent = TR('q_' + def.id) || def.label;
      const meta = document.createElement('div');
      meta.className = 'qmeta';
      const prog = document.createElement('div');
      prog.className = 'qprog';
      const fill = document.createElement('i');
      fill.className = 'qfill';
      fill.style.width = Math.round((cur / def.goal) * 100) + '%';
      prog.appendChild(fill);
      const num = document.createElement('span');
      num.className = 'qnum';
      num.textContent = cur + ' / ' + def.goal;
      meta.append(prog, num);
      info.append(ttl, meta);

      const rwEl = document.createElement('div');
      rwEl.className = 'qrw';
      rwEl.innerHTML = questRewardHtml(def.rw);

      const act = document.createElement('div');
      act.className = 'qact';
      if (claimed) {
        const s = document.createElement('span');
        s.className = 'qdone';
        s.textContent = TR('q_done');
        act.appendChild(s);
      } else if (done) {
        const btn = pbtn(TR('q_claim').toUpperCase(), 'qclaim', () => {
          if (q.got[j]) return;
          q.got[j] = true; store.set('quests', quests);
          const parts = [];
          if (def.rw.coins) { coins += def.rw.coins; store.set('coins', coins); parts.push('+' + def.rw.coins + ' pièces'); }
          if (def.rw.gems) { gems += def.rw.gems; store.set('gems', gems); parts.push('+' + def.rw.gems + ' 💎'); }
          if (def.rw.xp) { passAdd(def.rw.xp); parts.push('+' + def.rw.xp + ' XP'); }
          toast(parts.join(' · '));
          sfx('win'); buzz(40); refreshLobby(); openQuests();
        });
        act.appendChild(btn);
      } else {
        const s = document.createElement('span');
        s.className = 'qwait';
        s.textContent = cur + '/' + def.goal;
        act.appendChild(s);
      }

      row.append(ico, info, rwEl, act);
      list.appendChild(row);
    });
    b.appendChild(list);
  });
}
// Passe de la semaine : 25 paliers gratuits + 25 Premium (le Premium n'a qu'UN skin par semaine : le grand skin vedette, au palier 25)
const PW_N = 25, PW_STEP = 30; // 25 x 30 = 750 XP : environ 1 tournoi + les quêtes du jour, chaque jour
// Prix du Passe Premium dans la devise du joueur (prices.js).
function premPriceLabel() { try { const t = window.ZakiPrices && window.ZakiPrices.label('pass_premium'); if (t) return t; } catch (e) {} return '…'; }
const PW_FEAT = 17; // DiamantZaki, Mythique
const PW_FREE = [['coins', 40], ['gems', 5], ['emote', 'Rire'], ['coins', 50], ['gems', 8], ['coins', 60], ['emote', 'Lunettes'], ['gems', 10], ['coins', 70],
  ['char', 22], ['coins', 80], ['gems', 12], ['trail', 'etoiles'], ['coins', 90], ['emote', 'Cœur'], ['gems', 15], ['coins', 100], ['coins', 120],
  ['gems', 20], ['char', 3], ['coins', 140], ['gems', 25], ['coins', 160], ['trail', 'neige'], ['gems', 50]]; // gratuit : gemmes, pièces, 3 emotes, 2 traînées, 2 skins Rares (Lutin, Dino)
const PW_PREMR = [['gems', 20], ['trail', 'or'], ['coins', 150], ['emote', 'feu'], ['gems', 25], ['coins', 200], ['emote', 'couronne'], ['gems', 30], ['coins', 200],
  ['coins', 250], ['emote', 'fantome'], ['gems', 40], ['coins', 300], ['emote', 'gg'], ['trail', 'feu'], ['gems', 50], ['coins', 350], ['emote', 'dodo'],
  ['gems', 60], ['coins', 400], ['trail', 'coeurs'], ['gems', 80], ['coins', 500], ['gems', 100], ['char', 17]]; // comme Stumble : gemmes, pièces, emotes, traînées ; un seul skin : DiamantZaki au palier 25
let pw = store.get('pw', null);
function passW() { const wk = weekId(); if (!pw || pw.wk !== wk) { pw = { wk, xp: 0, got: [], gotP: [], prem: false }; store.set('pw', pw); } return pw; }
function passAdd(v) { const p = passW(); const before = Math.floor(p.xp / PW_STEP); p.xp += v; store.set('pw', p); const now = Math.min(PW_N, Math.floor(p.xp / PW_STEP)); if (now > Math.min(PW_N, before)) toast('Palier ' + now + ' du Passe atteint !'); }
const pwLvl = () => Math.min(PW_N, Math.floor(passW().xp / PW_STEP));
const passReady = () => { const p = passW(), l = pwLvl(); let n = 0; for (let i = 0; i < l; i++) { if (!p.got.includes(i)) n++; if (p.prem && !p.gotP.includes(i)) n++; } return n; };
function pwArt(k, v) { return k === 'coins' ? 'img/shop/coins.png' : k === 'gems' ? 'img/shop/gem.png' : k === 'char' ? thumb(v) : k === 'trail' ? 'img/skins/tr_' + v + '.webp' : null; }
function pwCard(i, prem) {
  const p = passW(), l = pwLvl(), [k, v] = (prem ? PW_PREMR : PW_FREE)[i], got = (prem ? p.gotP : p.got).includes(i), open = l > i && (!prem || p.prem);
  const c = document.createElement('button'); c.className = 'pwc2 ' + (prem ? 'prem' : 'free') + (got ? ' got' : open ? ' get' : ' lock') + (!prem && l === i ? ' now' : '') + (prem && i === PW_N - 1 ? ' star' : '');
  const skin = k === 'char', rar = skin ? CHAR_RAR[CHARS[v][3]] : '', dup = skin && !got && hasChar(v);
  const em = dup ? '<em class="rar rdup">Doublon → 10 <img class="tgem" src="img/shop/gem.png" alt=""></em>' : skin ? ('<em class="rar r' + rar + '">' + RAR6[rar][0] + '</em>') : k === 'emote' ? '<em class="rar rL">Emote spéciale</em>' : k === 'trail' ? '<em class="rar rE">Traînée</em>' : '';
  const amt = (k === 'gems' || k === 'coins') ? '<b class="sham">' + rwText(k, v) + '</b>' : ('<b>' + rwText(k, v) + '</b>' + em);
  const art = pwArt(k, v); c.innerHTML = (art ? '<img class="shart' + (skin ? ' skin' : '') + '" alt="" src="' + art + '">' : '<i class="pwemo">' + rwIcon(k, v) + '</i>') + amt + '<u>' + (got ? '✓' : open ? '!' : '🔒') + '</u>';
  c.addEventListener('click', () => {
    if (got) { toast('Déjà récupéré'); return; }
    if (prem && !p.prem) { toast('Débloque le Premium avec le bouton ACTIVER'); sfx('tap'); return; }
    if (l <= i) { toast('Palier ' + (i + 1) + ' : encore ' + ((i + 1) * PW_STEP - p.xp) + ' XP'); sfx('tap'); return; }
    (prem ? p.gotP : p.got).push(i); store.set('pw', p); toast(giveReward(k, v)); sfx('win'); buzz(40); refreshLobby(); renderPass();
  });
  return c;
}
let pwScrollInit = false;
function renderPass() {
  const p = passW(), l = pwLvl();
  const days = 7 - ((dayNum() + 3) % 7) || 7; if ($('passDays')) $('passDays').textContent = TR('pass_days', { d: days });
  if ($('passXp')) $('passXp').textContent = l >= PW_N ? 'Max' : (p.xp % PW_STEP) + ' / ' + PW_STEP;
  if ($('passCoins')) $('passCoins').textContent = coins.toLocaleString('fr-FR');
  if ($('passGems')) $('passGems').textContent = gems;
  const L = $('pwLeft'); if (L) {
    L.textContent = '';
    const featC = CHARS[PW_FEAT], featR = RAR6[CHAR_RAR[featC[3]]][0];
    const feat = document.createElement('div'); feat.className = 'pwfeat';
    feat.innerHTML = '<b>' + featC[0] + '</b><em class="rar r' + CHAR_RAR[featC[3]] + '">' + featR + '</em>';
    const bt = document.createElement('button'); bt.className = 'cheq' + (p.prem ? ' on' : ''); bt.id = 'passPrem'; bt.textContent = p.prem ? 'ACTIF' : ('ACTIVER  ' + premPriceLabel());
    bt.setAttribute('aria-label', p.prem ? 'Passe Premium actif' : 'Activer le Passe Premium, ' + premPriceLabel());
    bt.addEventListener('click', () => { if (p.prem) return; sfx('tap'); Billing.buy('pass_premium'); });
    L.append(feat, bt);
  }
  const el = $('pwWrap'), keepX = el.scrollLeft; el.textContent = '';
  const track = document.createElement('div'); track.className = 'ptrack';
  const prem = document.createElement('div'); prem.className = 'prowline prem';
  const nodes = document.createElement('div'); nodes.className = 'pnodes';
  const free = document.createElement('div'); free.className = 'prowline';
  const labP = document.createElement('div'); labP.className = 'pwlab prem'; labP.textContent = '🔒 PREMIUM'; prem.appendChild(labP);
  const tic = document.createElement('div'); tic.className = 'pticket'; tic.innerHTML = '<img alt="" src="img/shop/passe.png">'; prem.appendChild(tic);
  const labN = document.createElement('div'); labN.className = 'pnode sp'; nodes.appendChild(labN);
  const labF = document.createElement('div'); labF.className = 'pwlab free'; labF.textContent = 'GRATUIT'; free.appendChild(labF);
  const sp = document.createElement('div'); sp.className = 'pnode sp'; nodes.appendChild(sp);
  const sp2 = document.createElement('div'); sp2.className = 'pticket sp'; free.appendChild(sp2);
  for (let i = 0; i < PW_N; i++) {
    prem.appendChild(pwCard(i, true));
    const n = document.createElement('div'); n.className = 'pnode' + (l > i ? ' done' : l === i ? ' now' : '') + (i === PW_N - 1 ? ' star' : ''); n.innerHTML = '<i>' + (i + 1) + '</i>'; nodes.appendChild(n);
    free.appendChild(pwCard(i, false));
  }
  track.append(prem, nodes, free); el.appendChild(track);
  // on revient là où on était ; à l'ouverture, on se place sur le prochain palier à récupérer
  if (pwScrollInit) el.scrollLeft = keepX;
  else { pwScrollInit = true; let t = 0; while (t < PW_N && t < l && p.got.includes(t) && (!p.prem || p.gotP.includes(t))) t++; const cell = free.children[2 + Math.min(t, PW_N - 1)]; el.scrollLeft = cell && t > 2 ? Math.max(0, cell.offsetLeft - el.clientWidth * 0.25) : 0; }
}

function openPage(id) {
  UI.open(id); refreshLobby();
  if (id === 'lobby') {
    if (state === 'lobby') flushPendingQuests();
    if (salonLive()) showParty();
    else { UI.ANCHORS.lobby = [LOBBY_POS]; setShow([[myChar, 0]]); if (dailyReady() && !window.__dailyShown && !NET.inGame && localStorage.getItem('zaki_tour_done_v1')) { window.__dailyShown = true; setTimeout(() => { if (UI.cur === 'lobby' && !salonLive()) openDaily(); }, 700); } }
    if (state === 'lobby' && window.__zakiTour) window.__zakiTour.maybeAutoStart();
  } else if (window.__zakiTour && window.__zakiTour.active) {
    window.__zakiTour.stop(false);
  }
  else if (id === 'online') { if (salonLive()) { openPage('salon'); return; } setFlyers(); netStatus($('onStatus').textContent); const v = $('onVer'); const rm = window.__zakiI18n ? window.__zakiI18n.getRegionMeta() : { badge: '🌍 International' }; if (v) v.innerHTML = '<span>' + TR('gr_version') + ' : ' + BUILD_VER + '</span><b>' + TR('gr_server') + ' : ' + rm.badge + '</b>'; }
  else if (id === 'salon') { if (!salonLive()) { openPage('lobby'); return; } showPortal(false); setShow([]); renderSalon(); }
  else if (id === 'wheel') { showPortal(false); setShow([]); show('whRes', false); renderWheel(); }
  else if (id === 'chars') { chPick = myChar; tab = 'chars'; setTab('chars'); setShow([[chPick, 0]]); }
  else if (id === 'maps') { buildMaps(); setShow([]); }
  else if (id !== 'victory') { showPortal(false); setShow([]); }
  if (id === 'settings') syncSettings();
  if (id === 'ranked') renderRanked();
  if (id === 'profile') { renderProfile(); setShow([[myChar, 0]]); }
  if (id === 'pass') { pwScrollInit = false; renderPass(); setShow([[PW_FEAT, 0]]); }
  if (id === 'shop') shopTab('gems');
  else { const rb = $('shRestore'); if (rb) rb.classList.add('hide'); }
}
function enterLobby() {
  // fin d'une partie rapide (Jouer) : on quitte la partie en ligne, chacun revient à son propre accueil
  if (NET.mmGame && NET.role !== 'solo') { if (NET.role === 'host') netSend({ t: 'home' }); netLeave(); }
  else if (NET.mmGame) NET.mmGame = false;
  if (NET.role === 'host' || NET.role === 'guest') NET.inGame = false;
  if (crown && crown.head && crown.g.parent) crown.g.parent.remove(crown.g);
  if (window.__pendingReload) { location.reload(); return; }
  if (state === 'warmup' || !$('mmBg').classList.contains('hide')) stopWarmup();
  state = 'lobby'; tour = false; stopConfetti(); syncPartyHud(true); setTimeout(lobbyPreloadSkins, 250);
  restoreVictoryLooks();
  for (const r of runners) { if (r.look && r.look.parent) r.look.parent.remove(r.look); scene.remove(r.mesh); if (r.mesh.userData.shadow) scene.remove(r.mesh.userData.shadow); }
  runners.length = 0; me = null;
  clearWorld();
  show('playui', false); show('result', false); show('intro', false); show('loading', false); countEl.textContent = '';
  openPage('lobby');
}
function setLobbyLook() { if (UI.cur === 'lobby') { if (salonLive()) { if (NET.role === 'host') hostLobby(); else showParty(); } else setShow([[myChar, 0]]); } }
let chPick = CHAR0, chFilt = 'all';
/* ---- Emotes et traînées (Casier) ---- */
const EMOTES = [
  { id: 'salut', n: 'Salut', e: '👋' }, { id: 'bravo', n: 'Bravo', e: '👍' }, { id: 'danse', n: 'Danse', e: '🕺' }, { id: 'colere', n: 'Grr', e: '😡' },
  { id: 'Rire', n: 'Rire', e: '😂', pass: 3 }, { id: 'Lunettes', n: 'Stylé', e: '😎', pass: 6 }, { id: 'Cœur', n: 'Cœur', e: '😍', pass: 9 },
  { id: 'couronne', n: 'Roi', e: '👑', price: 300 }, { id: 'feu', n: 'En feu', e: '🔥', price: 300 }, { id: 'fantome', n: 'Bouh', e: '👻', price: 300 },
  { id: 'gg', n: 'GG', e: '🏆', price: 400 }, { id: 'dodo', n: 'Dodo', e: '😴', price: 400 }
];
const TRAILS = [
  { id: 'none', n: 'Aucune', e: '🚫', c: [] },
  { id: 'etoiles', n: 'Étoiles', e: '⭐', c: [0xffd23f, 0xfff2a0, 0xffffff], price: 500 }, { id: 'feu', n: 'Feu', e: '🔥', c: [0xff3b1a, 0xff8a1a, 0xffd23f], price: 500 },
  { id: 'neige', n: 'Neige', e: '❄️', c: [0xffffff, 0xbfe8ff, 0x8fd0ff], price: 500 }, { id: 'coeurs', n: 'Cœurs', e: '💖', c: [0xff4fa6, 0xff8fd0, 0xffffff], price: 500 },
  { id: 'or', n: 'Or royal', e: '✨', c: [0xffd23f, 0xffb300, 0xfff6c0], gems: 30 }
];
let tab = 'chars', emPick = null, trPick = null, spPick = null;
let myEmotes = store.get('emoteEq', ['salut', 'bravo', 'danse', 'colere']), owned = store.get('owned', []), myTrail = store.get('trail', 'none');
if (myTrail === 'arc') { myTrail = 'none'; store.set('trail', myTrail); } // ancienne traînée Arc-en-ciel retirée
// persos à débloquer avec des pièces selon leur rareté (celui déjà équipé reste à toi)
const CHAR_PRICE = { 'Commun': 0, 'Inhabituel': 300, 'Rare': 600, 'Épique': 1000, 'Légendaire': 1600, 'Noël': 600, 'Premium': 2500 };
const MYTH_GEMS = 400; // un Mythique s'achète aussi en gemmes
const STARTERS = ['poire', 'fromage', 'donut', 'pomme', 'poussin']; // skins offerts au départ
const charCost = i => CHAR_PRICE[CHARS[i][3]] || 0;
const hasChar = i => !charCost(i) || owned.includes('c_' + i) || STARTERS.includes(CHARS[i][1]);
if (!hasChar(myChar)) { owned.push('c_' + myChar); store.set('owned', owned); }
const hasEmote = e => !e.pass && !e.price || emotes.includes(e.id) || owned.includes('e_' + e.id);
const hasTrail = t => (!t.price && !t.gems) || owned.includes('t_' + t.id);
function setTab(t) {
  tab = t; sfx('tap'); if (t !== 'chars') { skPick = -1; const sp = $('skPrev'); if (sp) sp.classList.add('hide'); }
  ['tabEmotes', 'tabTrails', 'tabChars', 'tabSpecial'].forEach(id => $(id).classList.toggle('on', (id === 'tabEmotes' && t === 'emotes') || (id === 'tabTrails' && t === 'trails') || (id === 'tabChars' && t === 'chars') || (id === 'tabSpecial' && t === 'special')));
  $('tabChars').innerHTML = '<img alt="" src="' + thumb(myChar) + '">';
  if (t === 'emotes') emPick = emPick || EMOTES[0]; if (t === 'trails') { trPick = trPick || TRAILS.find(x => x.id === myTrail) || TRAILS[0]; TRAILS.forEach(x => { if (TRAIL_GLB[x.id]) trailModel(x.id); }); } if (t === 'special') { spPick = spPick || SP(mySpecial); spPreload(); }
  buildGrid();
}
function itemTile(it, picked, eq, locked, sub) {
  const b = document.createElement('button'); b.className = 'ctile itile' + (picked ? ' pick' : '') + (eq ? ' eq' : '') + (locked ? ' locked' : '');
  const em = document.createElement('i'); em.textContent = it.e; const n = document.createElement('b'); n.textContent = sub || it.n;
  b.append(em, n); b.setAttribute('aria-label', it.n); return b;
}
function lockText(it) { return it.pass ? '🎟️ Passe' : it.gems ? it.gems + ' 💎' : it.price + ' 🪙'; } // texte simple (s'affiche dans des zones de texte)
function chCatsBar() { // boutons de catégorie en haut du Casier : on choisit la rareté sans faire défiler
  const bar = $('chCats'), g = $('charGrid'), on = tab === 'chars';
  bar.classList.toggle('hide', !on);
  g.style.top = (on ? 152 : 96) / 752 * 100 + '%'; g.style.height = (on ? 584 : 640) / 752 * 100 + '%';
  if (!on) return;
  bar.textContent = '';
  const n = {}; CHARS.forEach(c => { const r = CHAR_RAR[c[3]]; n[r] = (n[r] || 0) + 1; });
  [['all', 'Tous']].concat(['M', 'L', 'E', 'R', 'U', 'O'].filter(r => n[r]).map(r => [r, RAR6[r][0]])).forEach(([k, t]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chcat r' + k + (chFilt === k ? ' on' : ''); b.textContent = t;
    b.addEventListener('click', () => { if (chFilt === k) return; chFilt = k; sfx('tap'); buildGrid(); $('charGrid').scrollTop = 0; });
    bar.appendChild(b);
  });
}
function buildGrid() {
  const g = $('charGrid'), keep = g.scrollTop; g.textContent = '';
  chCatsBar();
  if (tab === 'emotes') {
    EMOTES.forEach(e => { const own = hasEmote(e), b = itemTile(e, emPick === e, myEmotes.includes(e.id), !own, own ? e.n : lockText(e)); b.addEventListener('click', () => { emPick = e; sfx('tap'); emotePreview(e.e); buildGrid(); }); g.appendChild(b); });
    $('chName').textContent = emPick.e + ' ' + emPick.n; $('chCls').textContent = hasEmote(emPick) ? (myEmotes.includes(emPick.id) ? 'Équipée' : 'Touche Équiper') : lockText(emPick);
    $('charsOkTxt').textContent = !hasEmote(emPick) && emPick.price ? TR('ch_buy') : myEmotes.includes(emPick.id) ? TR('ch_remove') : TR('ch_equip');
    return;
  }
  if (tab === 'special') {
    SPECIALS.forEach(x => { const own = mySpecials.includes(x.id), b = itemTile(x, spPick === x, mySpecial === x.id && own, !own, own ? x.n : x.price + ' 🪙'); b.classList.add('trimg'); b.querySelector('i').innerHTML = '<img alt="" src="img/specials/' + x.id + '.png">'; b.addEventListener('click', () => { spPick = x; sfx('tap'); buildGrid(); }); g.appendChild(b); });
    const own = mySpecials.includes(spPick.id);
    $('chName').textContent = spPick.e + ' ' + spPick.n; $('chCls').textContent = own ? (mySpecial === spPick.id ? 'Équipé' : spPick.d) : spPick.price + ' pièces · ' + spPick.d;
    $('charsOkTxt').textContent = own ? (mySpecial === spPick.id ? TR('ch_equipped') : TR('ch_equip')) : TR('ch_buy');
    return;
  }
  if (tab === 'trails') {
    TRAILS.forEach(t => { const own = hasTrail(t), b = itemTile(t, trPick === t, myTrail === t.id, !own, own ? t.n : lockText(t)); if (t.id !== 'none') { b.classList.add('trimg'); b.querySelector('i').innerHTML = '<img alt="" src="img/skins/tr_' + t.id + '.webp">'; } b.addEventListener('click', () => { trPick = t; sfx('tap'); buildGrid(); }); g.appendChild(b); });
    $('chName').textContent = trPick.e + ' ' + trPick.n; $('chCls').textContent = hasTrail(trPick) ? (myTrail === trPick.id ? 'Équipée' : 'Touche Équiper') : lockText(trPick);
    $('charsOkTxt').textContent = hasTrail(trPick) ? TR('ch_equip') : TR('ch_buy');
    return;
  }
  $('charsOkTxt').textContent = TR('ch_equip');
  const secs = { M: [], L: [], E: [], R: [], U: [], O: [] }; // classés par rareté, comme dans Stumble
  CHARS.forEach((c, i) => {
    if (chFilt !== 'all' && CHAR_RAR[c[3]] !== chFilt) return;
        const b = document.createElement('button'); b.className = 'ctile sk3d' + (i === chPick ? ' pick' : '') + (i === myChar ? ' eq' : '');
    const im = document.createElement('img'); im.src = thumb(i); im.alt = '';
    const n = document.createElement('b'); n.textContent = c[0];
    b.append(im, n); b.setAttribute('aria-label', c[0]);
    b.classList.add('r' + CHAR_RAR[c[3]]);
    if (!hasChar(i)) { b.classList.add('locked'); const lk = document.createElement('span'); lk.className = 'lk'; lk.innerHTML = '🔒 ' + charCost(i) + ' ' + rwIcon('coins'); b.appendChild(lk); }
    b.addEventListener('click', () => { chPick = i; skPick = -1; buildGrid(); setShow([[i, 0]]); sfx('tap'); });
    secs[CHAR_RAR[c[3]]].push(b);
  });
  SKINS2D.forEach(([n, f, r], k) => {
    if (chFilt !== 'all' && r !== chFilt) return;
    const b = document.createElement('button'); b.className = 'ctile sk2d locked r' + r + (k === skPick ? ' pick' : '');
    const im = document.createElement('img'); im.src = 'img/skins/' + f; im.alt = ''; im.loading = 'lazy';
    const nm = document.createElement('b'); nm.textContent = n;
    const lk = document.createElement('span'); lk.className = 'lk'; lk.textContent = '🔒';
    b.append(im, nm, lk); b.setAttribute('aria-label', n);
    b.addEventListener('click', () => { skPick = k; sfx('tap'); buildGrid(); });
    secs[r].push(b);
  });
  ['M', 'L', 'E', 'R', 'U', 'O'].forEach(r => { const l = secs[r]; if (!l.length) return; const own = l.filter(x => !x.classList.contains('locked')).length; const h = document.createElement('div'); h.className = 'chhead r' + r; h.innerHTML = '<b>' + RAR6[r][0] + '</b><small>' + own + '/' + l.length + '</small>'; g.appendChild(h); l.forEach(x => g.appendChild(x)); });
  g.scrollTop = keep;
  const sp = $('skPrev');
  if (skPick >= 0) {
    const [n, f, r] = SKINS2D[skPick]; sp.innerHTML = '<img alt="" src="img/skins/' + f + '">'; sp.className = 'skprev r' + r; sp.classList.remove('hide');
    $('chName').textContent = n; $('chCls').textContent = RAR6[r][0] + ' · Verrouillé';
    $('charsOkTxt').textContent = TR('ch_locked'); $('charsOk').classList.remove('on'); return;
  }
  sp.classList.add('hide');
  $('chName').textContent = CHARS[chPick][0]; $('chCls').textContent = RAR6[CHAR_RAR[CHARS[chPick][3]]][0];
  const eq = hasChar(chPick) && chPick === myChar;
  $('charsOkTxt').textContent = !hasChar(chPick) ? TR('ch_buy') + ' · ' + charCost(chPick) : eq ? TR('ch_equipped') : TR('ch_equip');
  $('charsOk').classList.toggle('on', eq);
}
const MAP_ORDER = ['toboggan', 'foraine', 'glou', 'ronf', 'tourni', 'grib', 'flip', 'pirate', 'nuit', 'marteaux', 'jungle', 'hexa', 'arcenciel', 'bonbon', 'atelier', 'volcan', 'couronne'];
let mapSel = 0;
const mapAt = i => MAP_ORDER[((i % MAP_ORDER.length) + MAP_ORDER.length) % MAP_ORDER.length]; // index toujours dans la liste, quel que soit le nombre de maps
function buildMaps() {
  for (let k = 0; k < 5; k++) {
    const key = mapAt(mapSel + k - 2), m = MAPS[key], b = $('mslot' + k);
    b.textContent = '';
    const im = document.createElement('img'); im.alt = ''; im.src = m.img || ('img/' + key + '.jpg');
    const n = document.createElement('b'); n.textContent = mapLabel(m);
    const sp = document.createElement('span');
    const e1 = document.createElement('em'); e1.textContent = mapTagLabel(m); e1.style.background = m.col;
    const e2 = document.createElement('em'); e2.textContent = '⏱ ' + Math.round(m.time / 60) + ' min';
    sp.append(e1, e2); b.append(im, n, sp); b.setAttribute('aria-label', mapLabel(m));
  }
}
for (let k = 0; k < 5; k++) $('mslot' + k).addEventListener('click', () => { if (k === 2) { playSel(); return; } mapSel = MAP_ORDER.indexOf(mapAt(mapSel + k - 2)); buildMaps(); sfx('tap'); });
function playSel() { const key = MAP_ORDER[mapSel]; sfx('tap'); if (NET.role === 'guest') { openPage('online'); return; } UI.open(null); startGame(false, key); }
$('mapsPrev').addEventListener('click', () => { mapSel = (mapSel + MAP_ORDER.length - 1) % MAP_ORDER.length; buildMaps(); sfx('tap'); });
$('mapsNext').addEventListener('click', () => { mapSel = (mapSel + 1) % MAP_ORDER.length; buildMaps(); sfx('tap'); });
{ // glisser le doigt sur les cartes pour faire défiler les maps
  const zone = $('mslot0').parentNode; let sx = null, moved = false;
  zone.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
  zone.addEventListener('dragstart', e => e.preventDefault()); // les images ne doivent pas se « déplacer » (sinon le glissement est annulé)
  window.addEventListener('pointermove', e => {
    if (sx == null) return; const step = zone.clientWidth * 0.08, dx = e.clientX - sx;
    if (Math.abs(dx) < step) return;
    mapSel = (mapSel + (dx < 0 ? 1 : MAP_ORDER.length - 1)) % MAP_ORDER.length; buildMaps(); sfx('tap'); sx = e.clientX; moved = true;
  });
  const end = () => { sx = null; }; window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  zone.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
}
$('mapsRandom').addEventListener('click', () => { mapSel = (Math.random() * MAP_ORDER.length) | 0; sfx('tap'); UI.open(null); setShow([]); roulette(MAP_ORDER[mapSel], 0, () => { buildMaps(); playSel(); }, 'MAP AU HASARD'); });
$('mapsPlay').addEventListener('click', playSel);
const go = (id, page) => $(id).addEventListener('click', () => { sfx('tap'); openPage(page); });
{ // glisser sur le skin de l'accueil : il tourne sur lui-même dans le sens du geste, plus vite si le geste est rapide, avec inertie
  const z = $('lbPed'); let id = null, x0 = 0, lx = 0, lt = 0, dragged = false, hist = [];
  z.addEventListener('pointerdown', e => {
    if (id !== null || salonLive()) return; id = e.pointerId; x0 = lx = e.clientX; lt = performance.now(); dragged = false; hist = [[lt, e.clientX]];
    try { z.setPointerCapture(e.pointerId); } catch (_) { }
  });
  z.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    if (!dragged && Math.abs(e.clientX - x0) < 8) return;
    if (!dragged) { dragged = true; LOB.drag = true; LOB.v = 0; }
    const t = performance.now(); LOB.yaw += (e.clientX - lx) * LOB.k(); lx = e.clientX;
    hist.push([t, e.clientX]); while (hist.length > 2 && t - hist[0][0] > 90) hist.shift();
  });
  const end = e => {
    if (e.pointerId !== id) return; id = null;
    if (dragged) {
      const t = performance.now(), a = hist[0], b = hist[hist.length - 1], dt = Math.max(0.016, (b[0] - a[0]) / 1000);
      LOB.v = t - b[0] > 120 ? 0 : Math.max(-26, Math.min(26, (b[1] - a[1]) / dt * LOB.k())); LOB.drag = false;
    }
  };
  z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end);
  z.addEventListener('click', e => { if (dragged) { e.stopImmediatePropagation(); e.preventDefault(); dragged = false; } }, true); // un glissement n'ouvre pas le Casier : seul un tap l'ouvre
}
go('bChars', 'chars'); go('lbPed', 'chars'); go('bMaps', 'maps'); go('lbShop', 'shop'); go('lbPass', 'pass'); go('lbGear', 'settings');
if ($('bOnline')) $('bOnline').addEventListener('click', () => { if (!parent.online) { toast('Jeu en ligne bloqué par le contrôle parental'); sfx('tap'); return; } openPage('online'); });
['charsBack', 'mapsBack', 'shopBack', 'passBack', 'setClose'].forEach(id => go(id, 'lobby'));
$('charsOk').addEventListener('click', () => {
  if (tab === 'chars' && skPick >= 0) { toast('Ce skin est verrouillé'); sfx('tap'); return; }
  if (tab === 'emotes') {
    const e = emPick;
    if (!hasEmote(e)) {
      if (e.pass) { toast('Récompense du Passe de la semaine'); sfx('tap'); return; }
      if (coins < e.price) { toast('Il te manque ' + (e.price - coins) + ' pièces'); sfx('tap'); return; }
      coins -= e.price; store.set('coins', coins); owned.push('e_' + e.id); store.set('owned', owned); toast('Emote ' + e.n + ' achetée !'); sfx('win'); refreshLobby(); buildGrid(); return;
    }
    if (myEmotes.includes(e.id)) { if (myEmotes.length <= 1) { toast('Garde au moins une emote'); return; } myEmotes = myEmotes.filter(x => x !== e.id); toast(e.n + ' retirée'); }
    else { if (myEmotes.length >= 4) myEmotes.shift(); myEmotes.push(e.id); toast(e.n + ' équipée !'); }
    store.set('emoteEq', myEmotes); sfx('win'); buildGrid(); return;
  }
  if (tab === 'special') {
    const x = spPick;
    if (!mySpecials.includes(x.id)) {
      if (coins < x.price) { toast('Il te manque ' + (x.price - coins) + ' pièces'); sfx('tap'); return; }
      coins -= x.price; store.set('coins', coins); mySpecials.push(x.id); store.set('specials', mySpecials); setSpecial(x.id); toast(x.n + ' débloqué et équipé !'); sfx('win'); buzz(60); refreshLobby(); buildGrid(); return;
    }
    setSpecial(x.id); toast(x.n + ' équipé !'); sfx('win'); buildGrid(); return;
  }
  if (tab === 'trails') {
    const t = trPick;
    if (!hasTrail(t)) {
      if (t.gems) { if (gems < t.gems) { toast('Il te manque ' + (t.gems - gems) + ' gemmes'); return; } gems -= t.gems; store.set('gems', gems); }
      else { if (coins < t.price) { toast('Il te manque ' + (t.price - coins) + ' pièces'); sfx('tap'); return; } coins -= t.price; store.set('coins', coins); }
      owned.push('t_' + t.id); store.set('owned', owned); toast('Traînée ' + t.n + ' achetée !'); sfx('win'); refreshLobby(); buildGrid(); return;
    }
    myTrail = t.id; store.set('trail', myTrail); toast(t.n + ' équipée !'); sfx('win'); buildGrid(); return;
  }
  if (!hasChar(chPick)) {
    const cost = charCost(chPick), ci = chPick;
    const unlock = () => { if (hasChar(ci)) { toast('Possédé'); buildGrid(); return; } owned.push('c_' + ci); store.set('owned', owned); toast(CHARS[ci][0] + ' débloqué !'); sfx('win'); refreshLobby(); buildGrid(); };
    const payCoins = () => { if (coins < cost) { toast('Il te manque ' + (cost - coins) + ' pièces'); sfx('tap'); return false; } coins -= cost; store.set('coins', coins); unlock(); return true; };
    if (CHARS[ci][3] === 'Premium') { // Mythique : en pièces ou en gemmes
      sfx('tap');
      panel(CHARS[ci][0], b => {
        prow(b, cost + ' pièces', pbtn('Acheter', '', () => { if (payCoins()) show('panel', false); }));
        prow(b, MYTH_GEMS + ' gemmes', pbtn('Acheter', '', () => { if (gems < MYTH_GEMS) { toast('Il te manque ' + (MYTH_GEMS - gems) + ' gemmes'); sfx('tap'); return; } gems -= MYTH_GEMS; store.set('gems', gems); show('panel', false); unlock(); }));
      });
      return;
    }
    payCoins(); return;
  }
  myChar = chPick; store.set('char', myChar); sfx('win'); toast(CHARS[myChar][0] + ' équipé !'); refreshLobby(); buildGrid();
});
$('tabChars').addEventListener('click', () => setTab('chars'));
$('tabEmotes').addEventListener('click', () => setTab('emotes'));
$('tabTrails').addEventListener('click', () => setTab('trails'));
$('tabSpecial').addEventListener('click', () => setTab('special'));
$('chFilt').addEventListener('click', () => panel('Filtrer', b => { [['all', 'Tous']].concat(Object.keys(RAR6).map(k => [k, RAR6[k][0]])).forEach(([k, n]) => prow(b, n, pbtn(chFilt === k ? '✓' : 'Choisir', '', () => { chFilt = k; show('panel', false); sfx('tap'); buildGrid(); }))); }));
function fillPassInfo() {
  const b = $('pnB'); if (!b) return;
  $('pnT').textContent = TR('tx_passinfo_title');
  b.textContent = '';
  const rows = [
    ['tx_passinfo_earn', TR('tx_passinfo_sources')],
    ['tx_passinfo_tiers', PW_N],
    ['tx_passinfo_tier', (window.__zakiI18n && window.__zakiI18n.getLang() === 'ar' ? '\u2066' + PW_STEP + ' XP' + '\u2069' : PW_STEP + ' XP')],
    ['tx_passinfo_premium', TR('txp_in_app').replace('{1}', () => (window.__zakiI18n && window.__zakiI18n.getLang() === 'ar' ? '\u2066' + premPriceLabel() + '\u2069' : premPriceLabel()))],
    ['tx_passinfo_new', TR('tx_passinfo_monday')]
  ];
  rows.forEach(([k, v]) => prow(b, TR(k), pval(v)));
}
$('passInfo').addEventListener('click', () => panel(TR('tx_passinfo_title'), () => { fillPassInfo(); $('panel').dataset.passInfo = '1'; }));
if (window.__zakiI18n) window.__zakiI18n.onChange(() => {
  const p = $('panel');
  if (p && p.dataset.passInfo === '1' && !p.classList.contains('hide')) fillPassInfo();
});

/* ---------- Roue Zaki : 2 tours gratuits par jour + 3 avec une pub récompensée (cachés tant que la pub n'est pas branchée) ---------- */
const WH_FREE = 2, WH_AD = 3, WH_SEC = 5.2;
// [type, valeur, chance en %] ; case 0 en haut, puis dans le sens des aiguilles
const WHEEL = [['best', 0, 1], ['coins', 20, 28], ['gems', 2, 17], ['coins', 40, 24], ['rare', 0, 2], ['coins', 80, 14], ['gems', 5, 10], ['fun', 0, 4]];
const WH_T = {
  fr: { b: 'Roue', go: 'TOURNER', ad: 'PUB + TOURNER', left: n => n + ' tour' + (n > 1 ? 's' : '') + ' gratuit' + (n > 1 ? 's' : ''), adl: n => n + ' avec une vidéo', no: 'Reviens demain !', odds: 'Lots et chances', win: 'Tu gagnes', ok: 'SUPER !', best: 'Skin Épique ou Légendaire', rare: 'Skin Rare', fun: 'Emote ou traînée', bs: 'SKIN TOP', rs: 'SKIN', fs: 'SURPRISE', c: 'pièces', g: 'gemmes', nt: '2 tours gratuits par jour. On gagne à chaque fois. Skin Épique ou Légendaire : 4 fois sur 5 un Épique. Si tu as déjà tous les skins, tu reçois des gemmes.', adv: 'Regarder une vidéo pour un tour bonus', adbusy: 'Chargement de la vidéo…', addone: '3 tours bonus utilisés aujourd’hui', adnone: 'Pas de vidéo disponible, réessaie plus tard.', adgot: 'Tour bonus débloqué !', adcancel: 'Vidéo non terminée, pas de tour bonus.', bl: n => n + ' tour' + (n > 1 ? 's' : '') + ' bonus' },
  en: { b: 'Wheel', go: 'SPIN', ad: 'AD + SPIN', left: n => n + ' free spin' + (n > 1 ? 's' : ''), adl: n => n + ' with a video', no: 'Come back tomorrow!', odds: 'Prizes and odds', win: 'You win', ok: 'GREAT!', best: 'Epic or Legendary skin', rare: 'Rare skin', fun: 'Emote or trail', bs: 'TOP SKIN', rs: 'SKIN', fs: 'SURPRISE', c: 'coins', g: 'gems', nt: '2 free spins a day. You always win. Epic or Legendary skin: Epic 4 times out of 5. If you already own them all, you get gems instead.', adv: 'Watch a video for a bonus spin', adbusy: 'Loading video…', addone: '3 bonus spins used today', adnone: 'No video available, try again later.', adgot: 'Bonus spin unlocked!', adcancel: 'Video not finished: no bonus spin.', bl: n => n + ' bonus spin' + (n > 1 ? 's' : '') },
  es: { b: 'Ruleta', go: 'GIRAR', ad: 'ANUNCIO + GIRAR', left: n => n + (n > 1 ? ' tiradas gratis' : ' tirada gratis'), adl: n => n + ' con un vídeo', no: '¡Vuelve mañana!', odds: 'Premios y probabilidades', win: 'Has ganado', ok: '¡GENIAL!', best: 'Skin Épica o Legendaria', rare: 'Skin Rara', fun: 'Emote o estela', bs: 'SKIN TOP', rs: 'SKIN', fs: 'SORPRESA', c: 'monedas', g: 'gemas', nt: '2 tiradas gratis al día. Siempre ganas. Skin Épica o Legendaria: Épica 4 de cada 5 veces. Si ya las tienes todas, recibes gemas.', adv: 'Mira un vídeo para un giro extra', adbusy: 'Cargando el vídeo…', addone: '3 giros extra usados hoy', adnone: 'No hay vídeo disponible, inténtalo más tarde.', adgot: '¡Giro extra desbloqueado!', adcancel: 'Vídeo no terminado: sin giro extra.', bl: n => n + (n > 1 ? ' giros extra' : ' giro extra') },
  pt: { b: 'Roleta', go: 'GIRAR', ad: 'ANÚNCIO + GIRAR', left: n => n + (n > 1 ? ' giros grátis' : ' giro grátis'), adl: n => n + ' com um vídeo', no: 'Volta amanhã!', odds: 'Prémios e chances', win: 'Ganhaste', ok: 'BOA!', best: 'Skin Épica ou Lendária', rare: 'Skin Rara', fun: 'Emote ou rasto', bs: 'SKIN TOP', rs: 'SKIN', fs: 'SURPRESA', c: 'moedas', g: 'gemas', nt: '2 giros grátis por dia. Ganhas sempre. Skin Épica ou Lendária: Épica 4 em cada 5 vezes. Se já tens todas, recebes gemas.', adv: 'Vê um vídeo para um giro bónus', adbusy: 'A carregar o vídeo…', addone: '3 giros bónus usados hoje', adnone: 'Sem vídeo disponível, tenta mais tarde.', adgot: 'Giro bónus desbloqueado!', adcancel: 'Vídeo não terminado: sem giro bónus.', bl: n => n + (n > 1 ? ' giros bónus' : ' giro bónus') },
  de: { b: 'Glücksrad', go: 'DREHEN', ad: 'VIDEO + DREHEN', left: n => n + ' gratis', adl: n => n + ' mit Video', no: 'Komm morgen wieder!', odds: 'Preise und Chancen', win: 'Du gewinnst', ok: 'SUPER!', best: 'Epischer oder legendärer Skin', rare: 'Seltener Skin', fun: 'Emote oder Spur', bs: 'TOP-SKIN', rs: 'SKIN', fs: 'ÜBERRASCHUNG', c: 'Münzen', g: 'Edelsteine', nt: '2 Gratis-Drehungen pro Tag. Du gewinnst immer. Epischer oder legendärer Skin: in 4 von 5 Fällen episch. Hast du schon alle, bekommst du Edelsteine.', adv: 'Video ansehen für eine Bonus-Drehung', adbusy: 'Video wird geladen…', addone: '3 Bonus-Drehungen heute genutzt', adnone: 'Kein Video verfügbar, versuch es später.', adgot: 'Bonus-Drehung freigeschaltet!', adcancel: 'Video nicht zu Ende gesehen: keine Bonus-Drehung.', bl: n => n + ' Bonus-Drehung' + (n > 1 ? 'en' : '') },
  ar: { b: 'العجلة', go: 'أدِر', ad: 'إعلان + أدِر', left: n => n + ' مجانًا', adl: n => n + ' مع فيديو', no: 'عد غدًا!', odds: 'الجوائز والفرص', win: 'ربحت', ok: 'رائع!', best: 'سكين ملحمي أو أسطوري', rare: 'سكين نادر', fun: 'إيموت أو أثر', bs: 'سكين مميز', rs: 'سكين', fs: 'مفاجأة', c: 'عملات', g: 'جواهر', nt: 'دورتان مجانيتان كل يوم. تربح دائمًا. سكين ملحمي أو أسطوري: ملحمي 4 مرات من 5. إذا كنت تملكها كلها تحصل على جواهر.', adv: 'شاهد فيديو للحصول على دورة إضافية', adbusy: 'جارٍ تحميل الفيديو…', addone: 'استخدمت الدورات الإضافية الثلاث اليوم', adnone: 'لا يوجد فيديو متاح، حاول لاحقًا.', adgot: 'تم فتح دورة إضافية!', adcancel: 'لم يكتمل الفيديو: لا توجد دورة إضافية.', bl: n => n + ' دورة إضافية' },
  it: { b: 'Ruota', go: 'GIRA', ad: 'VIDEO + GIRA', left: n => n + (n > 1 ? ' giri gratis' : ' giro gratis'), adl: n => n + ' con un video', no: 'Torna domani!', odds: 'Premi e probabilità', win: 'Hai vinto', ok: 'FANTASTICO!', best: 'Skin Epica o Leggendaria', rare: 'Skin Rara', fun: 'Emote o scia', bs: 'SKIN TOP', rs: 'SKIN', fs: 'SORPRESA', c: 'monete', g: 'gemme', nt: '2 giri gratis al giorno. Vinci sempre. Skin Epica o Leggendaria: Epica 4 volte su 5. Se le hai già tutte, ricevi gemme.', adv: 'Guarda un video per un giro bonus', adbusy: 'Caricamento del video…', addone: '3 giri bonus usati oggi', adnone: 'Nessun video disponibile, riprova più tardi.', adgot: 'Giro bonus sbloccato!', adcancel: 'Video non completato: nessun giro bonus.', bl: n => n + (n > 1 ? ' giri bonus' : ' giro bonus') },
  nl: { b: 'Rad', go: 'DRAAIEN', ad: 'VIDEO + DRAAIEN', left: n => n + ' gratis', adl: n => n + ' met een video', no: 'Kom morgen terug!', odds: 'Prijzen en kansen', win: 'Je wint', ok: 'SUPER!', best: 'Epische of legendarische skin', rare: 'Zeldzame skin', fun: 'Emote of spoor', bs: 'TOPSKIN', rs: 'SKIN', fs: 'VERRASSING', c: 'munten', g: 'edelstenen', nt: '2 gratis draaien per dag. Je wint altijd. Epische of legendarische skin: in 4 van de 5 gevallen episch. Heb je ze al allemaal, dan krijg je edelstenen.', adv: 'Bekijk een video voor een bonusdraai', adbusy: 'Video laden…', addone: '3 bonusdraaien vandaag gebruikt', adnone: 'Geen video beschikbaar, probeer later.', adgot: 'Bonusdraai ontgrendeld!', adcancel: 'Video niet afgekeken: geen bonusdraai.', bl: n => n + ' bonusdraai' + (n > 1 ? 'en' : '') }
};
const whL = () => WH_T[window.__zakiI18n && window.__zakiI18n.getLang()] || WH_T.en;
let wheel = store.get('wheel', { d: -1, f: 0, a: 0, b: 0 }), whBusy = false, whAdBusy = false, whAng = 0;
function whDay() { const d = dayNum(); if (d > wheel.d) wheel = { d, f: 0, a: 0, b: 0 }; if (!(wheel.b >= 0)) wheel.b = 0; if (!(wheel.a >= 0)) wheel.a = 0; return wheel; } // reculer la date du téléphone ne redonne pas de tours
const whFree = () => Math.max(0, WH_FREE - whDay().f);
const whAdOn = () => { try { return !!(window.ZakiAds && window.ZakiAds.ready && window.ZakiAds.ready()); } catch (e) { return false; } }; // pont natif AdMob (applis Android / iPhone) ; absent sur le site web
const whAds = () => whAdOn() ? Math.max(0, WH_AD - whDay().a) : 0; // vidéos encore possibles aujourd'hui
const whBonus = () => Math.max(0, whDay().b | 0); // tours bonus gagnés par vidéo et pas encore tournés
const whSkins = rar => CHARS.map((c, i) => i).filter(i => rar.includes(CHARS[i][3]) && !hasChar(i) && i !== PW_FEAT && !PW_FREE.concat(PW_PREMR).some(x => x[0] === 'char' && x[1] === i));
function whPick() { let x = Math.random() * WHEEL.reduce((a, s) => a + s[2], 0); for (let i = 0; i < WHEEL.length; i++) { x -= WHEEL[i][2]; if (x < 0) return i; } return 1; }
function whPrize(i) { // lot réel de la case : jamais un doublon
  const [k, v] = WHEEL[i], one = a => a[(Math.random() * a.length) | 0];
  if (k === 'rare') { const p = whSkins(['Rare']); return p.length ? ['char', one(p)] : ['gems', 25]; }
  if (k === 'best') { const e = whSkins(['Épique']), l = whSkins(['Légendaire']), p = (Math.random() < 0.2 && l.length) || !e.length ? l : e; return p.length ? ['char', one(p)] : ['gems', 60]; }
  if (k === 'fun') { const p = EMOTES.filter(e => e.price && !hasEmote(e)).map(e => ['emote', e.id]).concat(TRAILS.filter(t => t.price && !hasTrail(t)).map(t => ['trail', t.id])); return p.length ? one(p) : ['gems', 10]; }
  return [k, v];
}
const WH_RARE = (CHARS.find(c => c[3] === 'Rare' && c[1] === 'marin') || CHARS.find(c => c[3] === 'Rare'))[1]; // skin montré sur la case Rare
const whImg = k => k === 'coins' ? 'img/shop/coins.png' : k === 'gems' ? 'img/shop/gem.png' : k === 'fun' ? 'img/shop/cadeau.png' : thumb(CHARS.findIndex(c => c[1] === (k === 'best' ? 'reveil' : WH_RARE)));
const whName = (k, v) => { const L = whL(); return k === 'coins' ? v + ' ' + L.c : k === 'gems' ? v + ' ' + L.g : L[k]; };
function wheelBadge() { try { $('bWheel').dataset.n = whFree() + whBonus() || ''; $('bWheelT').textContent = whL().b; } catch (e) { } } // (appelé aussi avant que la roue soit prête)
function renderWheel() {
  const L = whL(), f = whFree(), a = whAds(), D = $('whDisc');
  D.querySelectorAll('.whs').forEach(e => e.remove());
  WHEEL.forEach(([k, v], i) => { const e = document.createElement('div'); e.className = 'whs' + (k === 'rare' || k === 'best' || k === 'fun' ? ' sk' : ''); e.style.transform = 'rotate(' + i * 45 + 'deg)'; e.innerHTML = '<span><img src="' + whImg(k) + '" alt=""><b>' + (k === 'best' ? L.bs : k === 'rare' ? L.rs : k === 'fun' ? '?' : v) + '</b></span>'; D.appendChild(e); });
  $('whCoins').textContent = coins; $('whGems').textContent = gems; $('whOdds').textContent = L.odds; $('whOk').textContent = L.ok;
  const bo = whBonus(), on = whAdOn(), used = Math.min(WH_AD, whDay().a);
  $('whLeft').textContent = f ? L.left(f) : bo ? L.bl(bo) : L.no;
  $('whGo').textContent = L.go; $('whGo').disabled = whBusy || whAdBusy || !(f || bo);
  const B = $('whAd'); B.classList.toggle('hide', !on);
  B.disabled = whBusy || whAdBusy || used >= WH_AD;
  B.classList.toggle('busy', whAdBusy);
  B.innerHTML = '<span class="whad-main"><span class="whad-ico">\u25B6</span><span></span></span><span class="whad-sub"></span>';
  B.querySelector('.whad-main span:last-child').textContent = whAdBusy ? L.adbusy : used >= WH_AD ? L.addone : L.adv;
  B.querySelector('.whad-sub').textContent = '(' + used + '/' + WH_AD + ')';
  const N = $('whBonus'); N.classList.toggle('hide', !(on && bo && f)); N.textContent = '+ ' + L.bl(bo);
}
function whOdds() { const L = whL(); sfx('tap'); panel(L.odds, b => { const t = document.createElement('table'); t.className = 'whodds'; t.innerHTML = WHEEL.slice().sort((x, y) => y[2] - x[2]).map(([k, v, p]) => '<tr><td><img src="' + whImg(k) + '" alt="">' + whName(k, v) + '</td><td>' + p + ' %</td></tr>').join(''); b.appendChild(t); const n = document.createElement('p'); n.textContent = L.nt; b.appendChild(n); }); }
async function whSpin() {
  if (whBusy || whAdBusy) return; const free = whFree() > 0; if (!free && !whBonus()) return;
  whBusy = true; $('whGo').disabled = true; sfx('tap');
  whDay(); if (free) wheel.f++; else wheel.b--; store.set('wheel', wheel);
  const i = whPick(), [k, v] = whPrize(i); giveReward(k, v); // gagné et sauvegardé tout de suite : fermer le jeu ne fait rien perdre
  const D = $('whDisc'), end = Math.ceil(whAng / 360) * 360 + 360 * 6 - i * 45 + (Math.random() - 0.5) * 32, from = whAng, t0 = performance.now(); let n = Math.floor((from + 22.5) / 45);
  const step = () => {
    const x = Math.min(1, (performance.now() - t0) / 1000 / WH_SEC), e = 1 - Math.pow(1 - x, 3.4); whAng = from + (end - from) * e; D.style.transform = 'rotate(' + whAng + 'deg)';
    const m = Math.floor((whAng + 22.5) / 45); if (m !== n) { n = m; sfx('tap'); const P = $('whPtr'); P.classList.remove('tk'); void P.getBoundingClientRect(); P.classList.add('tk'); }
    if (x < 1) requestAnimationFrame(step); else setTimeout(() => whShow(k, v), 450);
  };
  requestAnimationFrame(step);
}
function whShow(k, v) {
  whBusy = false; refreshLobby(); if (UI.cur !== 'wheel') { toast(k === 'char' ? CHARS[v][0] : whL().win + ' ' + whName(k, v)); return; }
  renderWheel(); const L = whL(), big = k === 'char', it = k === 'emote' ? EMOTES.find(e => e.id === v) : k === 'trail' ? TRAILS.find(t => t.id === v) : null;
  $('whRT').textContent = big ? L.win + ' · ' + (window.__zakiTranslate ? window.__zakiTranslate(CHARS[v][3]) : CHARS[v][3]) : L.win; $('whRI').innerHTML = big ? '<img src="' + thumb(v) + '" alt="">' : it ? it.e : '<img src="' + whImg(k) + '" alt="">';
  $('whRN').textContent = big ? CHARS[v][0] : it ? it.n : whName(k, v); show('whRes', true); sfx('win'); buzz(big ? 90 : 40); if (big || it) startConfetti();
}
$('bWheel').addEventListener('click', () => { sfx('tap'); openPage('wheel'); });
$('whBack').addEventListener('click', () => { if (whBusy) return; sfx('tap'); stopConfetti(); show('whRes', false); openPage('lobby'); });
// Tour bonus : une vidéo récompensée = un tour bonus, 3 par jour au maximum (compteur remis à zéro à minuit, heure du téléphone).
function whNonce() { try { const a = new Uint8Array(16); crypto.getRandomValues(a); return Array.from(a, x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return String(Date.now()) + Math.random().toString(16).slice(2); } }
async function whAdSpin() {
  if (whBusy || whAdBusy) return;
  if (!whAdOn()) return;
  if (whAds() <= 0) { renderWheel(); return; }
  whAdBusy = true; renderWheel(); sfx('tap');
  const nonce = whNonce(); let r = null;
  try { r = await window.ZakiAds.show('roue', nonce); } catch (e) { r = null; }
  const ok = r === true || !!(r && r.ok);
  whAdBusy = false;
  if (!ok) { renderWheel(); toast(!r || r.reason === 'unavailable' || r.reason === 'error' || r.reason === 'busy' ? whL().adnone : whL().adcancel); return; }
  // Vérification serveur (SSV AdMob) : si le serveur est branché, le tour n'est accordé qu'après confirmation de Google.
  if (window.ZakiAdsVerify && typeof window.ZakiAdsVerify.confirm === 'function') {
    let vok = false; try { vok = await window.ZakiAdsVerify.confirm(nonce); } catch (e) { }
    if (!vok) { renderWheel(); toast(whL().adnone); return; }
  }
  whDay(); if (wheel.a >= WH_AD) { renderWheel(); return; } // plafond quotidien, même si la pub a été vue
  wheel.a++; wheel.b++; store.set('wheel', wheel);
  renderWheel(); refreshLobby(); toast(whL().adgot); sfx('win'); buzz(40);
}
window.addEventListener('zakiadsstate', () => { try { if (UI.cur === 'wheel') renderWheel(); wheelBadge(); } catch (e) { } });
$('whAd').addEventListener('click', whAdSpin);
$('whGo').addEventListener('click', whSpin); $('whOdds').addEventListener('click', whOdds);
$('whOk').addEventListener('click', () => { sfx('tap'); stopConfetti(); show('whRes', false); renderWheel(); });
$('bQuest').addEventListener('click', openQuests);
$('bGift').addEventListener('click', openDaily);
// aperçu d'emote au-dessus du perso du Casier
function emotePreview(e) { const b = $('emoPrev'); b.textContent = e; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
$('sh1').addEventListener('click', () => { sfx('tap'); openPage('chars'); setTab('special'); });
function shopCoins() { if (gems < 10) { toast('Il te faut 10 gemmes (gagne-les dans le Passe)'); sfx('tap'); return; } gems -= 10; store.set('gems', gems); coins += 200; store.set('coins', coins); refreshLobby(); sfx('win'); buzz(40); toast('+200 pièces !'); }
$('sh0').addEventListener('click', shopCoins); $('sh0b').addEventListener('click', shopCoins);
function openChest() {
  const pool = EMOTES.filter(e => e.price && !hasEmote(e)).map(e => ['e', e]).concat(TRAILS.filter(t => t.price && !hasTrail(t)).map(t => ['t', t]));
  if (!pool.length) { toast('Tu as déjà tout !'); return; }
  if (coins < 800) { toast('Il te manque ' + (800 - coins) + ' pièces'); sfx('tap'); return; }
  coins -= 800; store.set('coins', coins); refreshLobby();
  const [k, it] = pool[(Math.random() * pool.length) | 0]; owned.push(k + '_' + it.id); store.set('owned', owned);
  const bx = $('cbx'); bx.textContent = '🎁'; bx.className = 'cbx'; $('cres').textContent = ''; show('cOk', false); show('chest', true); sfx('tap');
  setTimeout(() => { bx.textContent = it.e; bx.className = 'cbx open'; $('cres').textContent = (k === 'e' ? 'Emote ' : 'Traînée ') + it.n + ' !'; show('cOk', true); sfx('win'); buzz(80); }, 1550);
}
$('sh2').addEventListener('click', openChest); $('sh2b').addEventListener('click', openChest);
$('cOk').addEventListener('click', () => { show('chest', false); sfx('tap'); });
$('lbPlus').addEventListener('click', () => openPage('shop')); $('chPlus').addEventListener('click', () => openPage('shop'));
$('shMPass').addEventListener('click', () => { sfx('tap'); openPage('pass'); }); $('shGoPass').addEventListener('click', () => { sfx('tap'); openPage('pass'); });
function shopTab(t) { ['Offers', 'Gems', 'Gift'].forEach(k => $('shM' + k).classList.toggle('on', k.toLowerCase() === t)); $('shTag').textContent = t === 'gems' ? TR('sh_gems') : t === 'gift' ? TR('sh_free') : TR('sh_offers');
  ['shC0', 'shC1', 'shC2', 'shC4'].forEach(id => $(id).classList.toggle('hide', t !== 'offers')); ['shC3', 'shC5'].forEach(id => $(id).classList.toggle('hide', t !== 'gift' && t !== 'offers'));
  for (let i = 0; i < 6; i++) $('shG' + i).classList.toggle('hide', t !== 'gems');
  if (t === 'gift') { $('shC3').style.left = $('shC0').style.left; $('shC5').style.left = $('shC1').style.left; $('shC3').style.top = $('shC5').style.top = $('shC0').style.top; } else { $('shC3').style.left = $('shC0').style.left; $('shC5').style.left = $('shC2').style.left; $('shC3').style.top = $('shC5').style.top = $('shC4').style.top; }
  ensureRestoreBtn();
}
$('shMOffers').addEventListener('click', () => { sfx('tap'); shopTab('offers'); }); $('shMGems').addEventListener('click', () => { sfx('tap'); shopTab('gems'); }); $('shMGift').addEventListener('click', () => { sfx('tap'); shopTab('gift'); });
function ensureRestoreBtn() {
  if (!iosBillingBridge()) return;
  let b = $('shRestore');
  if (!b) {
    b = document.createElement('button'); b.type = 'button'; b.id = 'shRestore'; b.className = 'shrestore';
    b.addEventListener('click', () => Billing.restore());
    const shop = $('shop'); if (shop) shop.appendChild(b);
  }
  b.textContent = TR('pay_restore');
  b.classList.toggle('hide', !(UI.cur === 'shop'));
}
const GEMPACKS = [
  { sku: 'gems_250', gems: 100 },
  { sku: 'gems_800', gems: 280 },
  { sku: 'gems_1600', gems: 480 },
  { sku: 'gems_3500', gems: 950 },
  { sku: 'gems_7500', gems: 2000 },
  { sku: 'gems_16000', gems: 4200 }
];
function isIosDevice() {
  return /ZakiIOS|iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function iosBillingBridge() {
  if (window.IOSBilling && typeof window.IOSBilling.purchase === 'function') return window.IOSBilling;
  const h = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosBilling;
  if (!h || typeof h.postMessage !== 'function') return null;
  return {
    purchase(sku) { h.postMessage({ action: 'purchase', sku: String(sku) }); },
    restore() { h.postMessage({ action: 'restore' }); },
    confirm(payload) { h.postMessage(Object.assign({ action: 'confirm' }, payload || {})); }
  };
}
const Billing = {
  buy(sku) {
    if (window.AndroidBilling && typeof window.AndroidBilling.purchase === 'function') {
      window.AndroidBilling.purchase(sku);
      return;
    }
    const ios = iosBillingBridge();
    if (ios) { ios.purchase(sku); return; }
    Billing.needApp();
  },
  restore() {
    const ios = iosBillingBridge();
    if (ios && typeof ios.restore === 'function') { sfx('tap'); toast(TR('pay_restore_wait')); ios.restore(); return; }
    toast(TR('pay_restore_na'));
  },
  needApp() {
    const ios = isIosDevice();
    const w = $('paywall'); if (!w) { toast(ios ? TR('pay_title_ios') : TR('pay_title')); return; }
    const h2 = w.querySelector('h2'), p = w.querySelector('p');
    if (h2) h2.textContent = ios ? TR('pay_title_ios') : TR('pay_title');
    if (p) p.textContent = ios ? TR('pay_desc_ios') : TR('pay_desc');
    w.classList.remove('hide');
  },
  close() { const w = $('paywall'); if (w) w.classList.add('hide'); },
  fulfill(sku) {
    if (sku === 'pass_premium') {
      const p = passW(); if (p.prem) return true;
      p.prem = true; store.set('pw', p); toast('Passe Premium débloqué !'); sfx('win'); buzz(60); refreshLobby(); if (UI.cur === 'pass') renderPass(); return true;
    }
    const pack = GEMPACKS.find(x => x.sku === sku);
    if (!pack) return false;
    gems += pack.gems; store.set('gems', gems); refreshLobby(); sfx('win'); buzz(40); toast('+' + pack.gems.toLocaleString('fr-FR') + ' gemmes !');
    return true;
  },
  confirmIos(sku, tid) {
    const ios = iosBillingBridge();
    if (ios && typeof ios.confirm === 'function') ios.confirm({ sku: sku || '', transactionId: tid ? String(tid) : '' });
  }
};
window.onZakiPurchase = res => {
  const sku = typeof res === 'string' ? res : res && res.sku;
  const ok = typeof res === 'string' || !res || res.ok !== false;
  const tid = res && (res.transactionId || res.purchaseToken);
  if (!(ok && sku)) return;
  const seen = store.get('iapSeen', []);
  if (tid && seen.indexOf(String(tid)) >= 0) { Billing.confirmIos(sku, tid); return; }
  if (!Billing.fulfill(sku)) return;
  if (tid) { seen.push(String(tid)); store.set('iapSeen', seen.slice(-80)); }
  Billing.confirmIos(sku, tid);
};
window.onZakiPurchaseError = () => { toast('Achat annulé'); };
// Passerelle pour purchase-verify.js (game.js est dans un bloc, ses fonctions ne sont pas globales).
window.ZakiIapHost = {
  gems() { return gems; },
  addGems(n, quiet) { gems += n; store.set('gems', gems); refreshLobby(); if (!quiet) { sfx('win'); buzz(40); toast('+' + n.toLocaleString('fr-FR') + ' gemmes !'); } },
  unlockPass() { Billing.fulfill('pass_premium'); },
  removeGems(n) { const before = gems; gems = Math.max(0, gems - Math.max(0, n | 0)); store.set('gems', gems); refreshLobby(); return before - gems; },
  revokePass(week) { const p = passW(); if (!p.prem || (week != null && p.wk !== week)) return false; p.prem = false; store.set('pw', p); refreshLobby(); if (UI.cur === 'pass') renderPass(); return true; },
  week() { return weekId(); },
  isPack(sku) { return GEMPACKS.some(x => x.sku === sku); },
  toast(s) { toast(s); }
};
window.onZakiRestoreDone = r => { toast((r && r.count) ? TR('pay_restore_ok') : TR('pay_restore_empty')); };
GEMPACKS.forEach((pack, i) => { const b = $('shGb' + i) || ($('shG' + i) && $('shG' + i).querySelector('button')); if (b) b.addEventListener('click', () => { sfx('tap'); Billing.buy(pack.sku); }); });
if ($('payOk')) $('payOk').addEventListener('click', () => { sfx('tap'); Billing.close(); });
$('shGoQ').addEventListener('click', () => openQuests());
$('sh3').addEventListener('click', () => { const t = new Date().toDateString(); if (store.get('gift', '') === t) { toast('Reviens demain !'); return; } store.set('gift', t); coins += 30; store.set('coins', coins); refreshLobby(); sfx('win'); toast('+30 pièces !'); });
/* ---- fenêtre générique ---- */
function panel(title, build) { if ($('panel')) delete $('panel').dataset.passInfo;  clearQuestTimer(); const card = document.querySelector('#panel .pcard'); if (card) card.classList.remove('qmodal'); $('pnT').textContent = title; const b = $('pnB'); b.textContent = ''; build(b); show('panel', true); sfx('tap'); }
$('pnX').addEventListener('click', () => { clearQuestTimer(); const card = document.querySelector('#panel .pcard'); if (card) card.classList.remove('qmodal'); show('panel', false); sfx('tap'); });
function prow(b, label, right) { const r = document.createElement('div'); r.className = 'prow'; const l = document.createElement('span'); l.textContent = label; r.appendChild(l); if (right) r.appendChild(right); b.appendChild(r); return r; }
function pbtn(txt, cls, fn) { const x = document.createElement('button'); x.className = 'pbtn ' + (cls || ''); x.textContent = txt; x.addEventListener('click', fn); return x; }
function pval(txt) { const s = document.createElement('span'); s.textContent = txt; s.style.color = '#ffd23f'; return s; }
/* ---- contrôle parental : code à 4 chiffres, jeu en ligne, temps de jeu ---- */
let parent = store.get('parent', { pin: null, online: true, limit: 0 });
function playedToday() { const d = store.get('ptime', { day: '', s: 0 }); return d.day === new Date().toDateString() ? d.s : 0; }
function addPlay(sec) { const day = new Date().toDateString(), d = store.get('ptime', { day: '', s: 0 }); store.set('ptime', { day, s: (d.day === day ? d.s : 0) + sec }); }
function timeLeftOk() { if (!parent.limit) return true; if (playedToday() < parent.limit * 60) return true; toast('Temps de jeu du jour terminé'); return false; }
function askPin(cb) {
  panel('Code parent', b => {
    const inp = document.createElement('input'); inp.type = 'password'; inp.inputMode = 'numeric'; inp.maxLength = 4; inp.placeholder = '••••';
    prow(b, parent.pin ? 'Entre le code' : 'Choisis un code', inp);
    prow(b, '', pbtn('Valider', '', () => { const v = inp.value.trim(); if (!/^\d{4}$/.test(v)) { toast('4 chiffres'); return; } if (!parent.pin) { parent.pin = v; store.set('parent', parent); cb(); return; } if (v !== parent.pin) { toast('Code incorrect'); inp.value = ''; return; } cb(); }));
    setTimeout(() => inp.focus(), 50);
  });
}
function parentPanel() {
  panel('Contrôle parental', b => {
    const on = pbtn(parent.online ? 'Autorisé' : 'Bloqué', parent.online ? 'on' : 'off', () => { parent.online = !parent.online; store.set('parent', parent); parentPanel(); });
    prow(b, 'Jeu en ligne', on);
    const seg = document.createElement('div'); seg.className = 'pseg';
    [[0, 'Illimité'], [30, '30 min'], [60, '1 h'], [120, '2 h']].forEach(([m, t]) => seg.appendChild(pbtn(t, parent.limit === m ? 'sel' : '', () => { parent.limit = m; store.set('parent', parent); parentPanel(); })));
    prow(b, 'Temps par jour', seg);
    prow(b, "Joué aujourd'hui", pval(Math.floor(playedToday() / 60) + ' min'));
    prow(b, 'Code parent', pbtn('Changer', '', () => { parent.pin = null; store.set('parent', parent); askPin(parentPanel); }));
  });
}
/* ---- compte ---- */
function accountPanel() {
  panel('Mon compte', b => {
    const inp = document.createElement('input'); inp.value = pname; inp.maxLength = 14;
    inp.addEventListener('change', () => { const n = inp.value.trim().slice(0, 14); if (n) { pname = n; store.set('name', n); refreshLobby(); toast('Pseudo enregistré'); } });
    prow(b, 'Pseudo', inp);
    prow(b, 'Niveau', pval('Niv. ' + (Math.floor(xp / 100) + 1) + ' · ' + xp + ' XP'));
    prow(b, 'Parties jouées', pval(String(store.get('games', 0))));
    prow(b, 'Manches qualifiées', pval(String(store.get('quals', 0))));
    prow(b, 'Couronnes gagnées', pval(String(crowns)));
    prow(b, 'Pièces / gemmes', pval(coins + ' ' + rwIcon('coins') + ' · ' + gems + ' ' + rwIcon('gems')));
    let sure = false;
    prow(b, 'Tout remettre à zéro', pbtn('Effacer', 'off', e => { if (!sure) { sure = true; e.target.textContent = 'Sûr ? Touche encore'; return; } try { Object.keys(localStorage).filter(k => k.indexOf('zaki_') === 0).forEach(k => localStorage.removeItem(k)); } catch (er) { } location.reload(); }));
  });
}
let fsTried = false;
function goFull() {
  if (fsTried) return; fsTried = true;
  try { const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (f && !document.fullscreenElement) { const p = f.call(d); if (p && p.then) p.then(() => { try { screen.orientation.lock('landscape').catch(() => { }); } catch (_) { } }).catch(() => { }); } } catch (_) { }
}
$('bPlay').addEventListener('click', () => { sfx('tap'); if (salonLive() && NET.role === 'guest') { toast('Attends que l\'hôte lance la partie'); return; } if (salonLive() && NET.role === 'host') { if (NET.peers.length) { UI.open(null); startGame(true); } else toast('Attends un ami'); return; } if (NET.mmGame) netLeave(); if (NET.role === 'guest') { openPage('online'); return; } if (NET.role === 'host' && NET.peers.length) { UI.open(null); startGame(true); return; } mmStart(); });

/* ---- classement par saison (une saison = une semaine, du lundi au dimanche) ---- */
const TIERS = [['Bronze', 'bronze', 0], ['Argent', 'argent', 60], ['Or', 'or', 160], ['Platine', 'platine', 320], ['Diamant', 'diamant', 560], ['Champion', 'champion', 900]];
function tierBadgeSvg(idx) {
  const s = [
    '<svg class="rksvg" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 4h24l-4 14H16z" fill="#e04832" stroke="#2c1259" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="30" r="14" fill="#d97a3a" stroke="#2c1259" stroke-width="3"/><circle cx="24" cy="30" r="10" fill="#f3a668"/><path d="M24 22l2.4 5 5.4.7-4 3.8 1 5.3L24 34l-4.8 2.8 1-5.3-4-3.8 5.4-.7z" fill="#fff0d4"/></svg>',
    '<svg class="rksvg" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 4h24l-4 14H16z" fill="#2e7dff" stroke="#2c1259" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="30" r="14" fill="#cfd9ec" stroke="#2c1259" stroke-width="3"/><circle cx="24" cy="30" r="10" fill="#eef4ff"/><path d="M24 22l2.4 5 5.4.7-4 3.8 1 5.3L24 34l-4.8 2.8 1-5.3-4-3.8 5.4-.7z" fill="#89a0c7"/></svg>',
    '<svg class="rksvg" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 4h24l-4 14H16z" fill="#ff3b7f" stroke="#2c1259" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="30" r="14" fill="#ffb81c" stroke="#2c1259" stroke-width="3"/><circle cx="24" cy="30" r="10" fill="#ffe66d"/><path d="M24 21l2.6 5.3 5.8.8-4.2 4 1 5.8L24 34l-5.2 2.9 1-5.8-4.2-4 5.8-.8z" fill="#fff"/></svg>',
    '<svg class="rksvg" viewBox="0 0 48 48" aria-hidden="true"><polygon points="24,3 42,16 36,42 12,42 6,16" fill="#46e0d4" stroke="#1e1354" stroke-width="3" stroke-linejoin="round"/><polygon points="24,8 37,18 32,37 16,37 11,18" fill="#a8fff7"/><polygon points="24,13 31,24 24,35 17,24" fill="#1898c8"/></svg>',
    '<svg class="rksvg" viewBox="0 0 48 48" aria-hidden="true"><polygon points="12,7 36,7 45,19 24,44 3,19" fill="#32d2ff" stroke="#1b1256" stroke-width="3" stroke-linejoin="round"/><polygon points="12,7 36,7 31,19 17,19" fill="#b8f4ff"/><polygon points="17,19 31,19 24,44" fill="#0095ff"/><polygon points="3,19 17,19 24,44" fill="#4ae3ff"/><polygon points="31,19 45,19 24,44" fill="#0066d6"/><path d="M10 11l1.5 3.5L15 16l-3.5 1.5L10 21l-1.5-3.5L5 16l3.5-1.5z" fill="#fff"/></svg>',
    '<svg class="rksvg" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 34L4 14l11 9 9-13 9 13 11-9-2 20z" fill="#ffd23f" stroke="#2c1259" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="34" width="36" height="8" rx="3" fill="#ff9a1c" stroke="#2c1259" stroke-width="3"/><circle cx="24" cy="24" r="3.5" fill="#ff3b7f"/><circle cx="13" cy="27" r="2.6" fill="#2bd4ff"/><circle cx="35" cy="27" r="2.6" fill="#26e383"/></svg>'
  ];
  return s[idx] || s[0];
}
const PF_ICONS = {
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="13" rx="2.5" fill="#fff" stroke="#1b1256" stroke-width="2"/><path d="M6 16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l4.2-1 10.6-10.6-3.2-3.2L5 15.8z" fill="#fff" stroke="#2b1258" stroke-width="1.8" stroke-linejoin="round"/><path d="M14.6 6.2l3.2 3.2" stroke="#2b1258" stroke-width="1.8"/></svg>',
  medal: '<svg class="pfsvg" viewBox="0 0 48 48" aria-hidden="true"><path d="M13 4h22l-4 14H17z" fill="#ff4d79" stroke="#16216b" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="30" r="14" fill="#ffd23f" stroke="#16216b" stroke-width="3"/><circle cx="24" cy="30" r="9.5" fill="#fff2a6"/><path d="M24 22l2.3 4.8 5.2.7-3.8 3.6.9 5.2L24 33.8l-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z" fill="#ff9500"/></svg>',
  crown: '<svg class="pfsvg" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 33L4 13l11 9 9-13 9 13 11-9-2 20z" fill="#ffe04a" stroke="#5e2400" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="33" width="36" height="8" rx="3" fill="#ff9500" stroke="#5e2400" stroke-width="3"/><circle cx="24" cy="23" r="3.4" fill="#ff2e63"/><circle cx="14" cy="26" r="2.5" fill="#2bd4ff"/><circle cx="34" cy="26" r="2.5" fill="#26e383"/></svg>',
  room: '<svg class="pfsvg sm" viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="18" r="7" fill="#7ef2ff" stroke="#141a64" stroke-width="3"/><circle cx="31" cy="20" r="6" fill="#ffd23f" stroke="#141a64" stroke-width="3"/><path d="M6 38c0-6.5 5.5-10 12-10s12 3.5 12 10z" fill="#2bd4ff" stroke="#141a64" stroke-width="3" stroke-linejoin="round"/><path d="M25 38c0-5 4-8 9-8 4.5 0 8 3 8 8z" fill="#ff9f1c" stroke="#141a64" stroke-width="3" stroke-linejoin="round"/></svg>'
};
function seasonId() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function seasonEnd() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 8 - (d.getDay() || 7)); return d; }
function rk() { let r = store.get('rk', { s: '', pts: 0, best: 0 }); const id = seasonId(); if (r.s !== id) { r = { s: id, pts: Math.floor(r.pts / 2), best: Math.max(r.best, r.pts) }; store.set('rk', r); } return r; }
function tierOf(p) { let t = 0; TIERS.forEach((x, i) => { if (p >= x[2]) t = i; }); return t; }
function rankAdd(v) { const r = rk(); r.pts += v; r.best = Math.max(r.best, r.pts); store.set('rk', r); }
function seasonLeft() { const ms = Math.max(0, seasonEnd() - Date.now()), d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4); return d + ' j ' + h + ' h ' + m + ' m'; }
/* ---- profil ---- */
function renderProfile() {
  const C = $('pfCard'); C.textContent = '';
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const head = el('div', 'pfname');
  const inp = document.createElement('input'); inp.id = 'pfName'; inp.value = pname; inp.maxLength = 14; inp.setAttribute('aria-label', 'Pseudo');
  inp.addEventListener('change', () => { const n = inp.value.trim().slice(0, 14); if (n) { pname = n; store.set('name', n); refreshLobby(); toast('Pseudo enregistré'); } else inp.value = pname; });
  const cp = el('button', 'pfcopy', PF_ICONS.copy); cp.type = 'button'; cp.setAttribute('aria-label', 'Copier le pseudo'); cp.addEventListener('click', () => { sfx('tap'); try { navigator.clipboard.writeText(pname); } catch (e) { } toast('Pseudo copié'); });
  const pen = el('button', 'pfcopy pfedit', PF_ICONS.edit); pen.type = 'button'; pen.setAttribute('aria-label', 'Modifier le pseudo'); pen.addEventListener('click', () => { sfx('tap'); inp.focus(); inp.select(); });
  head.append(cp, inp, pen); C.appendChild(head);

  const B = el('div', 'pfbody'); C.appendChild(B);
  const lvl = Math.floor(xp / 100) + 1, curXp = xp % 100;
  const lv = el('div', 'pflv');
  lv.append(
    el('div', 'pfhex', '<small>NIV.</small><b>' + lvl + '</b>'),
    el('div', 'pfxp', '<i style="width:' + curXp + '%"></i><span>' + curXp + ' / 100 XP</span>')
  );
  B.appendChild(lv);

  const grid = el('div', 'pfgrid');
  const tQual = el('div', 'pftile t-blue', PF_ICONS.medal + '<div class="pft-txt"><b id="pfQ">' + store.get('quals', 0) + '</b><small>Manches qualifiées</small></div>');
  const tCrown = el('div', 'pftile t-gold', PF_ICONS.crown + '<div class="pft-txt"><b id="pfC">' + crowns + '</b><small>Couronnes</small></div>');

  const r = rk(), t = tierOf(r.pts), bt = tierOf(r.best), nx = TIERS[t + 1];
  const tRank = el('button', 'pftile t-vio', tierBadgeSvg(t) + '<div class="pft-txt"><em class="pft-k">Rang actuel</em><b id="pfRank">' + TIERS[t][0] + '</b><small>' + r.pts + ' pts' + (nx ? ' · ' + (nx[2] - r.pts) + ' → ' + nx[0] : ' · Max') + '</small></div>');
  tRank.type = 'button'; tRank.id = 'pfSeason';
  tRank.addEventListener('click', () => { sfx('tap'); openPage('ranked'); });

  const tBest = el('button', 'pftile t-teal', tierBadgeSvg(bt) + '<div class="pft-txt"><em class="pft-k">Meilleur rang</em><b>' + TIERS[bt][0] + '</b><small>' + r.best + ' pts · ' + seasonLeft() + '</small></div>');
  tBest.type = 'button';
  tBest.addEventListener('click', () => { sfx('tap'); openPage('ranked'); });

  grid.append(tQual, tCrown, tRank, tBest);
  B.appendChild(grid);

  const acts = el('div', 'pfacts');
  const cl = el('button', 'pfclub pfroom'); cl.type = 'button'; cl.id = 'pfClub';
  const pCode = (window.__zakiParty && window.__zakiParty.state && window.__zakiParty.state.code) || '';
  const inRoom = NET.role !== 'solo' && NET.code;
  cl.innerHTML = PF_ICONS.room + '<span class="pfact-txt"><small>' + TR('pf_party') + '</small><b>' + (pCode ? 'Party ' + pCode : (inRoom ? 'Salon ' + NET.code : TR('pf_no_party'))) + '</b></span><i class="pfchev">›</i>';
  cl.addEventListener('click', () => { sfx('tap'); if (inRoom) openPage('salon'); else if (window.__zakiParty && window.__zakiParty.open) { openPage('lobby'); window.__zakiParty.open(); } });
  acts.appendChild(cl);

  if (cloudOn()) {
    const ac = el('button', 'pfclub pfsave' + (CLOUD.user ? ' linked' : '')); ac.type = 'button'; ac.id = 'pfCloud';
    const glogo = '<svg class="pfg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';
    ac.innerHTML = glogo + '<span class="pfact-txt"><small>Sauvegarde du compte</small><b class="pfgl">' + (CLOUD.user ? '<em class="pfok">✓</em> Relié à ' + CLOUD.prov : 'Relier un compte') + '</b></span><i class="pfchev">›</i>';
    ac.addEventListener('click', () => { sfx('tap'); CLOUD.user ? cloudPanel() : loginWindow(false); });
    acts.appendChild(ac);
  }
  B.appendChild(acts);

  const sl = $('pfSlots'); sl.textContent = '';
  for (let k = 0; k < 4; k++) { const e = EMOTES.find(x => x.id === myEmotes[k]); sl.appendChild(el('b', '', e ? e.e : '')); }
}

function renderRanked() {
  const W = $('rkWrap'); W.textContent = ''; const r = rk(), t = tierOf(r.pts), nx = TIERS[t + 1];
  const me = document.createElement('div'); me.className = 'rkme t-' + TIERS[t][1]; me.id = 'rkMe';
  const pct = nx ? Math.max(4, Math.min(100, Math.round((r.pts - TIERS[t][2]) / (nx[2] - TIERS[t][2]) * 100))) : 100;
  me.innerHTML = '<div class="rkk">' + TR('rk_season') + '</div><div class="rkemb"><i class="rkaura"></i><i class="rkico">' + tierBadgeSvg(t) + '</i></div><b class="rkname">' + TIERS[t][0] + '</b>' +
    '<div class="rkpts" id="rkPts"><b>' + r.pts + '</b> pts</div>' +
    '<div class="rkbar"><i style="width:' + pct + '%"></i><span>' + (nx ? TR('rk_left', { n: nx[2] - r.pts, t: nx[0] }) : TR('rk_max')) + '</span></div>' +
    '<div class="rkinfo"><span>' + TR('rk_gain') + '</span><span>' + TR('rk_end', { d: seasonLeft() }) + '</span></div>';
  const Lr = document.createElement('div'); Lr.className = 'rkl';
  TIERS.slice().reverse().forEach(x => { const i = TIERS.indexOf(x), d = document.createElement('div'); d.className = 'rkt t-' + x[1] + (i === t ? ' on' : '') + (i < t ? ' done' : '');
    d.innerHTML = '<i class="rkico">' + tierBadgeSvg(i) + '</i><span class="rktn">' + x[0] + '</span>' + (i === t ? '<em class="rkyou">' + TR('rk_you') + ' · ' + r.pts + ' pts</em>' : '') + '<em class="rkth">' + TR('rk_from', { n: x[2] }) + '</em>'; Lr.appendChild(d); });
  W.append(me, Lr);
}
let rkFrom = 'profile';
$('rkBack').addEventListener('click', () => { sfx('tap'); openPage(rkFrom); rkFrom = 'profile'; });
$('bRanked').addEventListener('click', () => { sfx('tap'); rkFrom = 'lobby'; openPage('ranked'); });
$('lbGemPlus').addEventListener('click', () => { sfx('tap'); openPage('shop'); });
$('pfBack').addEventListener('click', () => { sfx('tap'); openPage('lobby'); });
$('lbProfile').addEventListener('click', () => { sfx('tap'); openPage('profile'); });
$('pfSlots').addEventListener('click', () => { sfx('tap'); openPage('chars'); });
/* ---- réglages ---- */
function saveSet() { try { localStorage.setItem('zaki_set', JSON.stringify(SET)); } catch (e) { } cloudDirty(); }
const DEFSET = { mus: 60, sfx: 70, vib: true, gfx: 2, btn: 50, fps: 60, showFps: false, bopa: 100, camSens: 50, camInv: false, camDist: 50, joyMode: 'dynamic' };
let setTabK = 'general';
const SETTABS = [['general', '⚙️', 'set_tab_general'], ['audio', '🔊', 'set_tab_audio'], ['gfx', '🖼️', 'set_tab_gfx'], ['ui', '🧩', 'set_tab_ui'], ['ctl', '🎮', 'set_tab_ctl'], ['cam', '🎥', 'set_tab_cam']];
function applyFps() { let e = document.getElementById('fpsC'); if (SET.showFps && !e) { e = document.createElement('div'); e.id = 'fpsC'; e.textContent = '-- FPS'; document.body.appendChild(e); } if (e) e.style.display = SET.showFps ? 'block' : 'none'; }
function syncSettings() { renderSettings(); }
function renderSettings() {
  const W = $('setWrap'); W.textContent = '';
  const tabs = document.createElement('div'); tabs.className = 'stabs';
  SETTABS.forEach(([k, ic, tk]) => { const b = document.createElement('button'); b.className = 'stab' + (k === setTabK ? ' on' : ''); b.id = 'stab_' + k; b.innerHTML = '<i>' + ic + '</i>' + TR(tk); b.addEventListener('click', () => { setTabK = k; sfx('tap'); renderSettings(); }); tabs.appendChild(b); });
  const P = document.createElement('div'); P.className = 'spanel'; P.id = 'setPanel';
  const h = document.createElement('h3'); h.textContent = TR(SETTABS.find(x => x[0] === setTabK)[2]); P.appendChild(h);
  const row = (label, sub, ctl) => { const r = document.createElement('div'); r.className = 'srow'; const l = document.createElement('span'); l.innerHTML = label + (sub ? '<small>' + sub + '</small>' : ''); r.appendChild(l); if (ctl) r.appendChild(ctl); P.appendChild(r); return r; };
  const stackRow = (label, sub, pillsEl) => { const r = document.createElement('div'); r.className = 'srow srow-stack'; const top = document.createElement('div'); top.className = 'srow-top'; const l = document.createElement('span'); l.innerHTML = label + (sub ? '<small>' + sub + '</small>' : ''); top.appendChild(l); r.append(top, pillsEl); P.appendChild(r); return r; };
  const slider = (k, onc, fmt) => { const w = document.createElement('span'); w.style.cssText = 'display:flex;align-items:center;gap:1.6cqh'; const s = document.createElement('input'); s.type = 'range'; s.min = 0; s.max = 100; s.className = 'slider'; s.id = 'set_' + k; s.value = SET[k]; s.style.setProperty('--v', SET[k] + '%'); const v = document.createElement('span'); v.className = 'val'; v.textContent = (fmt ? fmt(SET[k]) : SET[k] + '%'); s.addEventListener('input', () => { SET[k] = +s.value; s.style.setProperty('--v', SET[k] + '%'); v.textContent = fmt ? fmt(SET[k]) : SET[k] + '%'; saveSet(); if (onc) onc(); }); w.append(s, v); return w; };
  const toggle = (k, onc) => { const b = document.createElement('button'); b.className = 'sbtn ' + (SET[k] ? 'on' : 'off'); b.id = 'set_' + k; b.textContent = SET[k] ? TR('on') : TR('off'); b.addEventListener('click', () => { SET[k] = !SET[k]; saveSet(); if (onc) onc(); sfx('tap'); renderSettings(); }); return b; };
  const seg = (k, opts, onc) => { const d = document.createElement('div'); d.className = 'sseg'; opts.forEach(([v, t]) => { const b = document.createElement('button'); b.className = 'sbtn' + (SET[k] === v ? ' sel' : ''); b.id = 'set_' + k + '_' + v; b.textContent = t; b.addEventListener('click', () => { SET[k] = v; saveSet(); if (onc) onc(); sfx('tap'); renderSettings(); }); d.appendChild(b); }); return d; };
  const btn = (t, fn, id) => { const b = document.createElement('button'); b.className = 'sbtn'; b.textContent = t; if (id) b.id = id; b.addEventListener('click', fn); return b; };
  const t = setTabK;
  if (t === 'general') {
    const I18N = window.__zakiI18n;
    if (I18N) {
      const regPills = document.createElement('div'); regPills.className = 'spills'; regPills.id = 'setRegionPills';
      const curReg = I18N.getRegion();
      I18N.REGIONS.forEach(reg => {
        const b = document.createElement('button'); b.type = 'button';
        b.className = 'spill' + (reg.code === curReg ? ' sel' : '');
        b.id = 'setRegion_' + reg.code;
        b.textContent = reg.flag + ' ' + TR('region_' + reg.code);
        b.addEventListener('click', () => { sfx('tap'); I18N.setRegion(reg.code); });
        regPills.appendChild(b);
      });
      stackRow(TR('set_server'), TR('set_server_sub'), regPills);

      const langPills = document.createElement('div'); langPills.className = 'spills'; langPills.id = 'setLangPills';
      const curLang = I18N.getLang();
      I18N.LANGS.forEach(lg => {
        const b = document.createElement('button'); b.type = 'button';
        b.className = 'spill' + (lg.code === curLang ? ' sel' : '');
        b.id = 'setLang_' + lg.code;
        b.textContent = lg.flag + ' ' + lg.short;
        b.title = lg.name;
        b.addEventListener('click', () => { sfx('tap'); I18N.setLang(lg.code); });
        langPills.appendChild(b);
      });
      stackRow(TR('set_lang'), TR('set_lang_sub'), langPills);
    }
    row(TR('set_pseudo'), TR('set_pseudo_sub'), pval(pname)).lastChild.style.color = '#6a2fd6';
    row(TR('set_vib'), TR('set_vib_sub'), toggle('vib', () => buzz(40)));
    row(TR('set_account'), TR('set_account_sub'), btn(TR('open_btn'), accountPanel, 'setAccount'));
    row(TR('set_cloud'), CLOUD.user ? TR('set_cloud_linked', { prov: CLOUD.prov }) : (window.ZAKI_FIREBASE && window.ZAKI_FIREBASE.facebook ? TR('set_cloud_sub_gf') : TR('set_cloud_sub_g')), btn(CLOUD.user ? TR('set_connected') : TR('set_connect'), () => CLOUD.user ? cloudPanel() : loginWindow(false), 'setCloud'));
    if (CLOUD.user) row(TR('del_row'), TR('del_row_sub'), btn(TR('del_btn'), deleteAccountPanel, 'setDelete'));
    if (iosBillingBridge()) row(TR('set_restore'), TR('set_restore_sub'), btn(TR('pay_restore'), () => Billing.restore(), 'setRestore'));
    row(TR('set_parent'), TR('set_parent_sub'), btn(TR('open_btn'), () => askPin(parentPanel), 'setParent'));
    row(TR('set_tour'), TR('set_tour_sub'), btn(TR('set_tour_btn'), () => { sfx('tap'); window.__dailyShown = true; openPage('lobby'); setTimeout(() => { if (window.__zakiTour) window.__zakiTour.start(true); }, 220); }, 'setReplayTour'));
    row(TR('set_reset'), TR('set_reset_sub'), btn(TR('set_reset_btn'), () => { Object.assign(SET, DEFSET); resetControlsLayout(true); saveSet(); music.volume = SET.mus / 100 * 0.7; window.dispatchEvent(new CustomEvent('zaki:musicchange', { detail: { muted: SET.mus <= 0, mus: SET.mus } })); applyBtn(); applyGfx(); resize(); applyFps(); toast(TR('set_reset_toast')); renderSettings(); }, 'setReset'));
  } else if (t === 'audio') {
    row(TR('set_music'), null, slider('mus', () => { music.volume = SET.mus / 100 * 0.7; if (SET.mus > 0) { try { localStorage.setItem('zaki_lastMus', String(SET.mus)); } catch (e) { } if (music.paused) music.play().catch(() => { }); } else { music.pause(); } window.dispatchEvent(new CustomEvent('zaki:musicchange', { detail: { muted: SET.mus <= 0, mus: SET.mus } })); }));
    row(TR('set_sfx'), null, slider('sfx', () => sfx('tap')));
  } else if (t === 'gfx') {
    row(TR('set_gfx'), TR('set_gfx_sub'), seg('gfx', [[0, TR('set_gfx_low')], [1, TR('set_gfx_med')], [2, TR('set_gfx_high')]], () => { applyGfx(); resize(); }));
    row(TR('set_fps'), TR('set_fps_sub'), seg('fps', [[30, '30'], [60, '60']]));
    row(TR('set_showfps'), TR('set_showfps_sub'), toggle('showFps', applyFps));
  } else if (t === 'ui') {
    row(TR('set_btnsize'), null, slider('btn', applyBtn));
    row(TR('set_btnopa'), TR('set_btnopa_sub'), slider('bopa', applyBtn, v => (30 + Math.round(v * 0.7)) + '%'));
    const pv = document.createElement('div'); pv.className = 'sprev'; pv.id = 'setPrev';
    [['⬆', '#ffc21a', 15], ['👊', '#ff8a2a', 10], ['😀', '#8a5cff', 8]].forEach(([e, c, sz]) => { const b = document.createElement('b'); b.textContent = e; b.style.cssText = 'background:' + c + ';width:' + (sz * (0.75 + SET.btn / 100 * 0.6)) + 'cqh;height:' + (sz * (0.75 + SET.btn / 100 * 0.6)) + 'cqh;opacity:' + (0.3 + SET.bopa / 100 * 0.7); pv.appendChild(b); });
    P.appendChild(pv);
  } else if (t === 'ctl') {
    const editBtn = document.createElement('button');
    editBtn.type = 'button'; editBtn.className = 'sbtn-edit'; editBtn.id = 'setEditControls'; editBtn.textContent = TR('set_edit');
    editBtn.addEventListener('click', () => { sfx('tap'); openControlsEditor(); });
    row(TR('set_ctllayout'), TR('set_ctllayout_sub'), editBtn);
    const jPick = document.createElement('div'); jPick.className = 'sjoy-seg'; jPick.id = 'setJoySeg';
    [['dynamic', TR('set_joy_dyn')], ['fixed', TR('set_joy_fix')]].forEach(([v, t]) => { const o = document.createElement('button'); o.type = 'button'; o.className = 'sjoy-opt' + ((SET.joyMode === 'fixed' ? 'fixed' : 'dynamic') === v ? ' on' : ''); o.id = 'setJoy_' + v; o.textContent = t; o.addEventListener('click', () => { if (SET.joyMode === v) return; SET.joyMode = v; CTL.joyMode = v; saveSet(); saveControls(); sfx('tap'); renderSettings(); }); jPick.appendChild(o); });
    row(TR('set_joy'), TR('set_joy_sub'), jPick);
    row(TR('set_ctlvib'), TR('set_ctlvib_sub'), toggle('vib', () => buzz(40)));
    row(TR('set_ctlsize'), TR('set_ctlsize_sub'), slider('btn', applyBtn));
  } else if (t === 'cam') {
    row(TR('set_camsens'), TR('set_camsens_sub'), slider('camSens'));
    row(TR('set_camdist'), TR('set_camdist_sub'), slider('camDist', null, v => (v < 34 ? TR('set_cam_near') : v > 66 ? TR('set_cam_far') : TR('set_cam_norm'))));
    row(TR('set_caminv'), null, toggle('camInv'));
    row(TR('set_recenter'), TR('set_recenter_sub'), btn(TR('set_recenter'), () => { camYaw = 0; camPitch = 0; toast(TR('set_recenter_toast')); }, 'setRecenter'));
  }
  W.append(tabs, P);
}
/* ---- Commandes tactiles personnalisables (style Stumble) ---- */
const CTL_KEY = 'zaki_controls_v1';
const CTL_META = {
  joy:   { el: 'joy',      label: 'Joystick',     w: 132, h: 132, leftOnly: true },
  jump:  { el: 'bJump',    label: 'Saut',         w: 104, h: 104, leftOnly: false },
  punch: { el: 'bPunch',   label: 'Coup spécial', w: 66,  h: 66,  leftOnly: false },
  emo:   { el: 'bEmo',     label: 'Émotes',       w: 50,  h: 50,  leftOnly: false },
  party: { el: 'partyHud', label: 'Party',        w: 196, h: 38,  leftOnly: false }
};
const CTL_PRESETS = {
  default: {
    name: 'PAR DÉFAUT',
    items: {
      joy:   { x: 0.135, y: 0.74, s: 1.0 },
      jump:  { x: 0.905, y: 0.77, s: 1.0 },
      punch: { x: 0.775, y: 0.75, s: 1.0 },
      emo:   { x: 0.93,  y: 0.42, s: 1.0 },
      party: { x: 0.595, y: 0.935, s: 0.84 }
    }
  },
  compact: {
    name: 'COMPACT',
    items: {
      joy:   { x: 0.115, y: 0.80, s: 0.92 },
      jump:  { x: 0.915, y: 0.81, s: 1.08 },
      punch: { x: 0.805, y: 0.83, s: 0.94 },
      emo:   { x: 0.86,  y: 0.58, s: 0.92 },
      party: { x: 0.595, y: 0.94, s: 0.82 }
    }
  }
};
function cloneItems(src) {
  const out = {};
  for (const k of Object.keys(CTL_META)) {
    const d = CTL_PRESETS.default.items[k], v = (src && src[k]) || d;
    out[k] = {
      x: Math.max(0.05, Math.min(0.95, Number.isFinite(+v.x) ? +v.x : d.x)),
      y: Math.max(0.14, Math.min(0.93, Number.isFinite(+v.y) ? +v.y : d.y)),
      s: Math.max(0.70, Math.min(1.45, Number.isFinite(+v.s) ? +v.s : d.s))
    };
  }
  return out;
}
function loadControls() {
  try {
    const raw = JSON.parse(localStorage.getItem(CTL_KEY) || 'null');
    if (raw && raw.items) {
      const fixOldParty = it => { if (it && it.party && it.party.y <= 0.52 && it.party.x >= 0.62 && it.party.x <= 0.82) it.party = { x: 0.595, y: 0.935, s: 0.84 }; };
      fixOldParty(raw.items); fixOldParty(raw.customItems);
      if (raw.joyMode === 'fixed' || raw.joyMode === 'dynamic') SET.joyMode = raw.joyMode;
      return {
        profile: (raw.profile === 'compact' || raw.profile === 'custom') ? raw.profile : 'default',
        joyMode: SET.joyMode === 'fixed' ? 'fixed' : 'dynamic',
        items: cloneItems(raw.items),
        customItems: raw.customItems ? cloneItems(raw.customItems) : (raw.profile === 'custom' ? cloneItems(raw.items) : null)
      };
    }
  } catch (_) {}
  return { profile: 'default', joyMode: SET.joyMode === 'fixed' ? 'fixed' : 'dynamic', items: cloneItems(CTL_PRESETS.default.items), customItems: null };
}
const CTL = loadControls();
function saveControls() {
  CTL.joyMode = SET.joyMode === 'fixed' ? 'fixed' : 'dynamic';
  try { localStorage.setItem(CTL_KEY, JSON.stringify(CTL)); } catch (_) {}
}
function clampItemPos(k, xPx, yPx, scale, W, H, minTopPx) {
  const m = CTL_META[k], hw = (m.w * scale) / 2 + 6, hh = (m.h * scale) / 2 + 6;
  const minX = hw, maxX = m.leftOnly ? Math.max(hw, W * 0.50 - hw) : Math.max(hw, W - hw);
  const minY = Math.max(minTopPx + hh, hh), maxY = Math.max(minY, H - hh);
  return {
    x: Math.max(minX, Math.min(maxX, xPx)) / W,
    y: Math.max(minY, Math.min(maxY, yPx)) / H
  };
}
function applyPartyHudLayout(inRace) {
  const hud = $('partyHud');
  if (!hud) return;
  if (!inRace) {
    hud.classList.remove('custom-pos');
    hud.style.left = ''; hud.style.top = ''; hud.style.right = ''; hud.style.bottom = '';
    hud.style.removeProperty('--s');
    return;
  }
  const hq = $('hq'), ht = $('ht');
  if (state !== 'warmup' && hq && ht && hq.offsetParent && ht.offsetParent) {
    // Course : pilule Party en haut, juste à côté de « Qualifiés », dans l'espace libre avant le chrono
    const q = hq.getBoundingClientRect(), t = ht.getBoundingClientRect();
    const gap = t.left - q.right, nat = hud.offsetWidth || 166;
    const sc = Math.max(0.55, Math.min(0.84, (gap - 20) / nat));
    hud.classList.add('custom-pos');
    hud.style.left = Math.round(q.right + 10 + nat * sc / 2) + 'px';
    hud.style.top = Math.round(q.top + q.height / 2) + 'px';
    hud.style.right = 'auto'; hud.style.bottom = 'auto';
    hud.style.setProperty('--s', sc.toFixed(3));
    return;
  }
  const W = window.innerWidth || 915, H = window.innerHeight || 412;
  const gScale = 0.75 + SET.btn / 100 * 0.5;
  const it = CTL.items.party || CTL_PRESETS.default.items.party;
  const sc = Math.max(0.65, Math.min(1.6, it.s * gScale));
  const clamped = clampItemPos('party', it.x * W, it.y * H, sc, W, H, 48);
  hud.classList.add('custom-pos');
  hud.style.left = Math.round(clamped.x * W) + 'px';
  hud.style.top = Math.round(clamped.y * H) + 'px';
  hud.style.right = 'auto'; hud.style.bottom = 'auto';
  hud.style.setProperty('--s', sc.toFixed(3));
}
function applyControlsLayout() {
  const W = window.innerWidth || 915, H = window.innerHeight || 412;
  const gScale = 0.75 + SET.btn / 100 * 0.5;
  const o = 0.3 + SET.bopa / 100 * 0.7;
  for (const k of ['joy', 'jump', 'punch', 'emo']) {
    const m = CTL_META[k], el = $(m.el);
    if (!el) continue;
    const it = CTL.items[k] || CTL_PRESETS.default.items[k];
    const sc = Math.max(0.65, Math.min(1.65, it.s * gScale));
    const clamped = clampItemPos(k, it.x * W, it.y * H, sc, W, H, 52);
    el.classList.add('custom-pos');
    el.style.zoom = '';
    el.style.left = Math.round(clamped.x * W) + 'px';
    el.style.top = Math.round(clamped.y * H) + 'px';
    el.style.right = 'auto'; el.style.bottom = 'auto';
    el.style.setProperty('--s', sc.toFixed(3));
    if (k !== 'joy') el.style.opacity = o;
  }
  const hud = $('partyHud');
  if (hud) { const ir = state !== 'lobby'; hud.classList.toggle('inrace', ir); applyPartyHudLayout(ir); }
}
function applyBtn() { applyControlsLayout(); }
var _phState = '';
function syncPartyHud(force) {
  const hud = $('partyHud');
  if (!hud || hud.classList.contains('hide')) { _phState = ''; return; }
  const k = state + '|' + !!($('hq') && $('hq').offsetParent);
  if (!force && k === _phState) return;
  _phState = k;
  const ir = state !== 'lobby';
  hud.classList.toggle('inrace', ir);
  applyPartyHudLayout(ir);
}
function resetControlsLayout(silent) {
  CTL.profile = 'default';
  CTL.items = cloneItems(CTL_PRESETS.default.items);
  CTL.customItems = null;
  saveControls();
  applyControlsLayout();
  if (ceState.open) renderControlsEditor();
  if (!silent) toast('Commandes réinitialisées');
}
const ceState = { open: false, sel: 'joy' };
function ceProfilesList() { return CTL.customItems ? ['default', 'compact', 'custom'] : ['default', 'compact']; }
function cePresetTitle(p) { return p === 'compact' ? 'COMPACT' : p === 'custom' ? 'PERSONNALISÉ' : 'PAR DÉFAUT'; }
function ceSyncTabs() { ['default', 'compact', 'custom'].forEach(p => { const t = $('ceTab_' + p); if (!t) return; t.classList.toggle('on', CTL.profile === p); t.classList.toggle('hide', p === 'custom' && !CTL.customItems && CTL.profile !== 'custom'); }); }
function ceSelect(k) {
  ceState.sel = k;
  const items = $('ceItems');
  if (items) items.querySelectorAll('.ce-item').forEach(el => el.classList.toggle('sel', el.dataset.k === k));
  const srow = $('ceSliderRow');
  if (!srow) return;
  if (!k || !CTL.items[k]) { srow.classList.add('off'); return; }
  srow.classList.remove('off');
  const nm = $('ceSelName'); if (nm) nm.textContent = CTL_META[k].label;
  ceSyncSlider(CTL.items[k].s);
}
function ceSyncSlider(val) {
  const pct = Math.max(0, Math.min(1, (val - 0.70) / (1.45 - 0.70)));
  const fill = $('ceSizeFill'), thumb = $('ceSizeThumb'), tr = $('ceSizeTrack');
  if (fill) fill.style.width = (pct * 100) + '%';
  if (thumb) thumb.style.left = (pct * 100) + '%';
  if (tr) tr.setAttribute('aria-valuenow', String(Math.round(val * 100)));
  const sv = $('ceSizeVal'); if (sv) sv.textContent = '×' + (+val).toFixed(2);
}
function renderControlsEditor() {
  const wrap = $('ceItems'); if (!wrap) return;
  const W = window.innerWidth || 915, H = window.innerHeight || 412;
  const zt = $('ceLeftZoneTitle');
  if (zt) zt.textContent = SET.joyMode === 'fixed' ? 'Déplacement (Fixe)' : 'Déplacement (Dynamique)';
  ceSyncTabs();
  wrap.textContent = '';
  const spIcon = (typeof SP === 'function' && typeof mySpecial !== 'undefined') ? SP(mySpecial).e : '🥊';
  const defs = [
    ['joy', 'ce-joy-item', '<div class="ce-joy"><i class="u"></i><i class="d"></i><i class="l"></i><i class="r"></i><div class="ce-joy-knob"></div></div>'],
    ['jump', '', '<div class="ce-circle ce-jump"><svg viewBox="0 0 24 24"><path d="M12 3l8 9h-5v9H9v-9H4z"/></svg><span>Saut</span></div>'],
    ['punch', '', '<div class="ce-circle ce-punch">' + spIcon + '</div>'],
    ['emo', '', '<div class="ce-circle ce-emo">😀</div>'],
    ['party', '', '<div class="ce-party"><span class="dot"></span><span class="lbl">PARTY · 1</span><span class="ic g">🎙️</span><span class="ic">💬</span></div>']
  ];
  defs.forEach(([k, extraCls, inner]) => {
    const it = CTL.items[k];
    const el = document.createElement('div');
    el.className = 'ce-item' + (extraCls ? ' ' + extraCls : '') + (ceState.sel === k ? ' sel' : '');
    el.id = 'ceItem_' + k;
    el.dataset.k = k;
    el.innerHTML = inner + '<b class="h tl"></b><b class="h tr"></b><b class="h bl"></b><b class="h br"></b>';
    const clamped = clampItemPos(k, it.x * W, it.y * H, it.s, W, H, 110);
    el.style.left = Math.round(clamped.x * W) + 'px';
    el.style.top = Math.round(clamped.y * H) + 'px';
    el.style.setProperty('--s', it.s.toFixed(3));
    let pid = null, ox = 0, oy = 0, moved = false;
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      ceSelect(k);
      pid = e.pointerId; moved = false;
      try { el.setPointerCapture(pid); } catch (_) {}
      const cx = parseFloat(el.style.left) || (it.x * W);
      const cy = parseFloat(el.style.top) || (it.y * H);
      ox = cx - e.clientX; oy = cy - e.clientY;
    });
    el.addEventListener('pointermove', e => {
      if (e.pointerId !== pid) return;
      const cw = window.innerWidth || W, ch = window.innerHeight || H;
      const nx = e.clientX + ox, ny = e.clientY + oy;
      const c = clampItemPos(k, nx, ny, CTL.items[k].s, cw, ch, 110);
      CTL.items[k].x = c.x; CTL.items[k].y = c.y;
      el.style.left = Math.round(c.x * cw) + 'px';
      el.style.top = Math.round(c.y * ch) + 'px';
      if (!moved) {
        moved = true;
        CTL.profile = 'custom';
        ceSyncTabs();
      }
    });
    const endDrag = e => {
      if (e.pointerId !== pid) return;
      pid = null;
      if (moved) {
        CTL.customItems = cloneItems(CTL.items);
        saveControls();
        applyControlsLayout();
      }
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    wrap.appendChild(el);
  });
  ceSelect(ceState.sel);
}
function openControlsEditor() {
  ceState.open = true;
  ceState.sel = 'joy';
  const ed = $('ctlEditor');
  if (ed) ed.classList.remove('hide');
  renderControlsEditor();
}
function closeControlsEditor() {
  ceState.open = false;
  const ed = $('ctlEditor');
  if (ed) ed.classList.add('hide');
  saveControls();
  applyControlsLayout();
  toast('Commandes enregistrées');
}
(function bindControlsEditor() {
  const ed = $('ctlEditor'); if (!ed) return;
  ed.addEventListener('pointerdown', e => {
    if (e.target === ed || e.target.classList.contains('ce-zones') || e.target.classList.contains('ce-zone')) ceSelect(null);
  });
  $('ceBack').addEventListener('click', () => { sfx('tap'); closeControlsEditor(); });
  $('ceReset').addEventListener('click', () => { sfx('tap'); resetControlsLayout(false); });
  const setPreset = next => {
    if (next === 'custom' && !CTL.customItems) return;
    CTL.profile = next;
    CTL.items = next === 'custom' ? cloneItems(CTL.customItems) : cloneItems(CTL_PRESETS[next].items);
    saveControls(); applyControlsLayout(); sfx('tap'); renderControlsEditor();
  };
  ['default', 'compact', 'custom'].forEach(p => $('ceTab_' + p).addEventListener('click', () => setPreset(p)));
  const nudge = d => { const k = ceState.sel; if (!k || !CTL.items[k]) return; const sc = Math.max(0.70, Math.min(1.45, +(CTL.items[k].s + d).toFixed(2))); CTL.items[k].s = sc; CTL.profile = 'custom'; CTL.customItems = cloneItems(CTL.items); const it = $('ceItem_' + k); if (it) it.style.setProperty('--s', sc.toFixed(3)); ceSyncSlider(sc); ceSyncTabs(); saveControls(); applyControlsLayout(); };
  $('ceMinus').addEventListener('click', () => nudge(-0.05)); $('cePlus').addEventListener('click', () => nudge(0.05));
  const tr = $('ceSizeTrack');
  let spid = null;
  const updateFromClientX = cx => {
    if (!ceState.sel || !CTL.items[ceState.sel]) return;
    const rc = tr.getBoundingClientRect();
    if (!rc.width) return;
    const pct = Math.max(0, Math.min(1, (cx - rc.left) / rc.width));
    const sc = +(0.70 + pct * (1.45 - 0.70)).toFixed(3);
    CTL.items[ceState.sel].s = sc;
    CTL.profile = 'custom';
    CTL.customItems = cloneItems(CTL.items);
    ceSyncTabs();
    const itemEl = $('ceItem_' + ceState.sel);
    if (itemEl) itemEl.style.setProperty('--s', sc.toFixed(3));
    ceSyncSlider(sc);
    saveControls();
    applyControlsLayout();
  };
  tr.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    spid = e.pointerId; try { tr.setPointerCapture(spid); } catch (_) {}
    updateFromClientX(e.clientX);
  });
  tr.addEventListener('pointermove', e => { if (e.pointerId === spid) updateFromClientX(e.clientX); });
  const endSlider = e => { if (e.pointerId === spid) spid = null; };
  tr.addEventListener('pointerup', endSlider); tr.addEventListener('pointercancel', endSlider);
  window.addEventListener('resize', () => { applyControlsLayout(); if (ceState.open) renderControlsEditor(); });
})();
applyBtn(); applyFps();
/* ---- musique + effets ---- */
const music = new Audio('audio/zaki.mp3'); music.loop = true; music.preload = 'auto'; music.volume = SET.mus / 100 * 0.7;
window.__zakiMusic = {
  isMuted: () => SET.mus <= 0,
  toggle() {
    if (SET.mus > 0) {
      try { localStorage.setItem('zaki_lastMus', String(SET.mus)); } catch (e) { }
      SET.mus = 0; music.volume = 0; music.pause();
    } else {
      const prev = Math.max(10, Math.min(100, Number(localStorage.getItem('zaki_lastMus')) || DEFSET.mus));
      SET.mus = prev; music.volume = SET.mus / 100 * 0.7; music.play().catch(() => { });
    }
    saveSet();
    if (UI.cur === 'settings') renderSettings();
    window.dispatchEvent(new CustomEvent('zaki:musicchange', { detail: { muted: SET.mus <= 0, mus: SET.mus } }));
    return SET.mus <= 0;
  }
};
let actx = null;
window.addEventListener('pointerdown', () => {
  if (music.paused && SET.mus > 0) music.play().catch(() => { });
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } }
  if (state === 'lobby') goFull();
}, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) music.pause(); else if (SET.mus > 0 && actx) music.play().catch(() => { }); });
let _lastHitBuzz = 0;
function buzz(ms) { if (SET.vib && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') try { navigator.vibrate(ms); } catch (e) { } }
function hitBuzz(r, pat) { if (r !== me) return; const now = performance.now(); if (now - _lastHitBuzz < 140) return; _lastHitBuzz = now; buzz(pat || [45, 20, 35]); }
function sfx(kind) {
  if (!actx || SET.sfx <= 0) return;
  const v = SET.sfx / 100 * 0.22, t0 = actx.currentTime;
  const tone = (f1, f2, d, type, at) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f1, t0 + at); o.frequency.exponentialRampToValueAtTime(f2, t0 + at + d); g.gain.setValueAtTime(v, t0 + at); g.gain.exponentialRampToValueAtTime(0.001, t0 + at + d); o.connect(g); g.connect(actx.destination); o.start(t0 + at); o.stop(t0 + at + d + 0.02); };
  if (kind === 'tap') tone(660, 990, 0.07, 'triangle', 0);
  else if (kind === 'jump') tone(320, 720, 0.16, 'square', 0);
  else if (kind === 'punch') tone(180, 60, 0.18, 'sawtooth', 0);
  else if (kind === 'win') [523, 659, 784, 1046].forEach((f, i) => tone(f, f * 1.01, 0.16, 'triangle', i * 0.09));
  else if (kind === 'lose') [392, 330, 262].forEach((f, i) => tone(f, f * 0.97, 0.2, 'triangle', i * 0.14));
}
function quitGame() {
  clearTimeout(autoT); nextPassed = null; show('pmenu', false); show('roul', false);
  if (NET.role === 'host') netSend({ t: 'home' });
  // invité d'un salon d'amis : il reste dans le salon (l'hôte reprend son perso en bot) ; partie rapide : il s'en va
  if (NET.role === 'guest') { if (NET.mmGame || !NET.code) netLeave(); else { netSend({ t: 'quit', id: NET.id }); NET.inGame = false; } }
  enterLobby();
}
$('resHome').addEventListener('click', quitGame);
// menu pendant la partie (comme Stumble) : continuer ou quitter
$('bMenu').addEventListener('click', () => { sfx('tap'); show('pmenu', true); });
bindBtn($('bEmo'), () => {
  const w = $('emoWheel'), open = w.classList.contains('hide');
  if (open) {
    w.querySelectorAll('button').forEach((b, k) => { const e = EMOTES.find(x => x.id === myEmotes[k]); b.textContent = e ? e.e : ''; b.style.visibility = e ? 'visible' : 'hidden'; });
    const rc = $('bEmo').getBoundingClientRect(), W = window.innerWidth || 915, H = window.innerHeight || 412;
    const wx = rc.left > W / 2 ? Math.max(8, rc.left - 156) : Math.min(W - 158, rc.right + 8);
    const wy = Math.max(54, Math.min(H - 158, rc.top + rc.height / 2 - 75));
    w.style.left = Math.round(wx) + 'px'; w.style.top = Math.round(wy) + 'px'; w.style.right = 'auto'; w.style.bottom = 'auto';
  }
  show('emoWheel', open); sfx('tap');
});
$('emoWheel').querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); myEmote(+b.dataset.k); }));
$('pmGo').addEventListener('click', () => { sfx('tap'); show('pmenu', false); });
$('pmQuit').addEventListener('click', () => { sfx('tap'); quitGame(); });
/* ---- enchaînement automatique des manches : roue des maps au hasard ---- */
let autoT = null, played = [];
let FORCEK = null;
function nextKey() {
  if (FORCEK) return FORCEK;
  const pool = MAP_ORDER.filter(k => !played.includes(k));
  return pool[(Math.random() * pool.length) | 0];
}
function roulette(key, ri, cb, title) { // globe 3D des maps : il tourne, ralentit, s'arrête, la map choisie sort et grandit
  show('panel', false);
  const S = $('roulS'), W = $('roul'); S.textContent = ''; S.className = 'rglobe'; S.style.transition = 'none'; S.style.transform = 'rotateX(-8deg) rotateY(0deg)';
  const old = W.querySelector('.rbig'); if (old) old.remove();
  $('roulT').textContent = title || (ri >= 2 ? 'FINALE !' : 'MANCHE ' + (ri + 1));
  $('roulN').textContent = ''; $('roulN').style.visibility = 'hidden';
  const keys = MAP_ORDER.slice(); if (!keys.includes(key)) keys.push(key);
  const n = keys.length, step = 360 / n, ti = keys.indexOf(key);
  const wn = S.parentNode, ob = wn.querySelector('.rball'); if (ob) ob.remove();
  const ball = document.createElement('div'); ball.className = 'rball'; wn.insertBefore(ball, S);
  const cards = keys.map((k, i) => { const c = document.createElement('div'); c.className = 'rc'; c.style.transform = 'rotateY(' + (i * step) + 'deg) translateZ(var(--gr))'; const im = document.createElement('img'); im.alt = ''; im.src = MAPS[k].img; const b = document.createElement('b'); b.textContent = mapLabel(MAPS[k]); c.append(im, b); S.appendChild(c); return c; });
  show('roul', true);
  setTimeout(() => {
    void S.offsetWidth;
    S.style.transition = 'transform 3.2s cubic-bezier(.12,.75,.18,1)'; S.style.transform = 'rotateX(-8deg) rotateY(' + (-(ti * step) - 1080) + 'deg)';
    let tk = 0; const tick = setInterval(() => { if (++tk > 20) clearInterval(tick); else sfx('tap'); }, 150);
    autoT = setTimeout(() => {
      const c = cards[ti]; c.classList.add('win'); sfx('win'); buzz(40);
      const big = document.createElement('div'); big.className = 'rbig'; const im = document.createElement('img'); im.alt = ''; im.src = MAPS[key].img; const nb = document.createElement('b'); nb.textContent = mapLabel(MAPS[key]); big.append(im, nb); W.appendChild(big);
      requestAnimationFrame(() => big.classList.add('on')); setTimeout(() => big.classList.add('on'), 30);
      // le nom est déjà écrit sur la carte qui sort du globe : on ne le répète pas dessous
      autoT = setTimeout(() => fadeTo(() => { show('roul', false); big.remove(); cb(); }), 1500);
    }, 3300);
  }, 40);
}
let nextPassed = null, dbgPassed = [];
// la suite part dès que la scène des éliminés est finie (et jamais avant)
function autoNext(passed) { nextPassed = passed; }
function goNext(passed) {
  clearTimeout(autoT);
  autoT = setTimeout(() => {
    if (state !== 'result') return;
    roundIdx++; field = passed.slice(); const k = nextKey(); played.push(k);
    if (NET.role === 'host') netSend({ t: 'roul', key: k, ri: roundIdx });
    fadeTo(() => { show('result', false); roulette(k, roundIdx, () => setupRound(k)); });
  }, 900);
}
$('introGo').addEventListener('click', () => beginCount());
$('resNext').addEventListener('click', () => { if (nextAction) nextAction(); });

/* ---------- Partie ---------- */
const RACE_PLAYERS = 24;
let me = null, nextAction = null;
async function startGame(isTour, key, fromMM) {
  if (NET.mm) mmStop();
  show('panel', false);
  if (!timeLeftOk()) { if (fromMM) { stopWarmup(); show('mm', false); show('mmCancel', true); } openPage('lobby'); return; }
  store.set('games', store.get('games', 0) + 1);
  tour = isTour; roundIdx = 0; runXp = []; xpAtStart = xp;
  const two = NET.role === 'host' && NET.peers.length > 0;
  const base = two ? [myChar].concat(NET.peers.map(p => p.ci)) : [myChar];
  mmPreloadStop();
  const loadedReal = CHARS.map((_, i) => i).filter(i => !base.includes(i) && isRealLook(looks[i])).sort(() => Math.random() - 0.5);
  const cached = mmPreloadPool.filter(i => !base.includes(i) && !loadedReal.includes(i));
  const rest = CHARS.map((_, i) => i).filter(i => !base.includes(i) && !loadedReal.includes(i) && !cached.includes(i)).sort(() => Math.random() - 0.5);
  const others = loadedReal.concat(cached, rest).slice(0, RACE_PLAYERS - base.length);
  const ids = base.concat(others);
  const bn = BOT_NAMES.slice().sort(() => Math.random() - 0.5);
  const nms = ids.map((_, i) => i === 0 ? pname : two && i <= NET.peers.length ? NET.peers[i - 1].name : bn[i % bn.length]);
  const k0 = isTour ? MAP_ORDER[(Math.random() * MAP_ORDER.length) | 0] : key;
  played = [k0];
  if (two) { NET.inGame = true; NET.gid = Math.random().toString(36).slice(2, 10); NET.rk = 0; NET.lastRound = null; NET.lastRes = null; NET.peers.forEach(p => { p.inG = true; p.ag = p.ar = p.ars = null; p.heard = Date.now(); }); netSend(NET.lastStart = { t: 'start', g: NET.gid, ids, nms, tour: isTour, k0: fromMM && isTour ? k0 : undefined, sl: NET.peers.map(p => p.id), trs: [myTrail].concat(NET.peers.map(p => p.tr)), sps: [mySpecial || 'poing'].concat(NET.peers.map(p => p.sp || 'poing')) }); } else if (NET.role === 'host') { NET.gid = ''; NET.lastStart = NET.lastRound = NET.lastRes = null; }
  if (fromMM && isTour) {
    const mapPrep = preloadMapGlb(MAPS[k0]);
    const needBase = base.filter(i => !isRealLook(looks[i]));
    const extraNeed = loadedReal.length < 6 ? others.filter(i => !isRealLook(looks[i])).slice(0, 6 - loadedReal.length) : [];
    const skinPrep = Promise.all(needBase.concat(extraNeed).map(i => loadChar(i).catch(() => {})));
    await Promise.all([mmLockMap(k0), skinPrep]);
    void mapPrep;
    stopWarmup();
    show('mm', false); show('mmCancel', true);
    await prepRunners(ids, 0, true);
    if (two) NET.peers.forEach((p, k) => { const r = runners[k + 1]; if (!r) return; r.canPunch = !!p.pu; r.sp = p.sp || 'poing'; r.bot = false; r.remote = true; r.peer = p; p.rst = null; p.seen = { p: 0 }; r.name = 'Joueur ' + (k + 2) + ' (' + CHARS[ids[k + 1]][0] + ')'; });
    runners.forEach((r, i) => { r.name = nms[i]; }); nameTags();
    show('loading', false);
    setupRound(k0);
    return;
  }
  if (fromMM) stopWarmup();
  await prepRunners(ids, 0, !!fromMM);
  if (two) NET.peers.forEach((p, k) => { const r = runners[k + 1]; if (!r) return; r.canPunch = !!p.pu; r.sp = p.sp || 'poing'; r.bot = false; r.remote = true; r.peer = p; p.rst = null; p.seen = { p: 0 }; r.name = 'Joueur ' + (k + 2) + ' (' + CHARS[ids[k + 1]][0] + ')'; });
  runners.forEach((r, i) => { r.name = nms[i]; }); nameTags();
  if (fromMM) { show('mm', false); show('mmCancel', true); }
  if (isTour) {
    if (two) netSend({ t: 'roul', key: k0, ri: 0 });
    show('loading', false); roulette(k0, 0, () => setupRound(k0));
  } else setupRound(k0);
}
// noms des bots (style pseudo de joueur robot)
const BOT_NAMES = ['BotTurbo', 'RoboZap', 'Bot_Flash', 'BipBoop', 'BotNinja', 'Robo3000', 'BotPixel', 'ZapBot', 'Botinou', 'MegaBot', 'BotRapido', 'RoboKid', 'BotSprint', 'TurboBip', 'BotChamp', 'RoboLuna', 'BotFusée', 'NanoBot', 'BotÉclair', 'RoboMax', 'BotZigzag', 'BipBip', 'BotBoum', 'RoboStar', 'BotX', 'Robotix', 'BotNova', 'Bzzt42'];
// étiquette du pseudo au-dessus de chaque joueur pendant la course et l'échauffement
function disposeNameTag(r) {
  if (!r || !r.tag) return;
  if (r.mesh) r.mesh.remove(r.tag);
  if (r.tag.material) {
    if (r.tag.material.map) r.tag.material.map.dispose();
    r.tag.material.dispose();
  }
  r.tag = null;
}
function makeNameTag(r, isMe) {
  disposeNameTag(r);
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d');
  const rawName = String(r.name || ''); const txt = (window.__zakiTranslate && /^(Joueur( \d+( \(.+\))?)?|Hôte \(.+\))$/.test(rawName) ? window.__zakiTranslate(rawName) : rawName).slice(0, 16); x.font = 'bold 34px Nunito, system-ui, sans-serif';
  const w = Math.min(248, x.measureText(txt).width + 28);
  x.fillStyle = isMe ? 'rgba(106,47,214,.85)' : 'rgba(20,10,40,.65)';
  const x0 = (256 - w) / 2, rr = 18; x.beginPath(); x.moveTo(x0 + rr, 8); x.arcTo(x0 + w, 8, x0 + w, 56, rr); x.arcTo(x0 + w, 56, x0, 56, rr); x.arcTo(x0, 56, x0, 8, rr); x.arcTo(x0, 8, x0 + w, 8, rr); x.fill();
  x.fillStyle = isMe ? '#ffd23f' : '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 128, 33);
  const tex = new T.CanvasTexture(c); tex.minFilter = T.LinearFilter;
  const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false }));
  sp.scale.set(1.6, 0.4, 1); sp.position.set(0, 2.05, 0); sp.renderOrder = 999; r.tag = sp; r.mesh.add(sp);
}
function nameTags() {
  runners.forEach(r => makeNameTag(r, r === me));
}
async function prepRunners(ids, meIdx, silent) {
  UI.open(null); setShow([]);
  mmPreloadStop();
  if (!silent) {
    show('loading', true);
    let done = 0; $('loadBar').style.width = '0%'; $('loadTxt').textContent = 'Chargement des persos… 0/' + ids.length;
    await Promise.all(ids.map(i => loadChar(i).then(() => { done++; $('loadBar').style.width = (done / ids.length * 100) + '%'; $('loadTxt').textContent = 'Chargement des persos… ' + done + '/' + ids.length; })));
  } else {
    const meCi = ids[meIdx];
    if (meCi != null && !isRealLook(looks[meCi])) await loadChar(meCi).catch(() => {});
  }
  for (const r of runners) { disposeNameTag(r); if (r.look && r.look.parent) r.look.parent.remove(r.look); scene.remove(r.mesh); if (r.mesh.userData.shadow) scene.remove(r.mesh.userData.shadow); }
  runners.length = 0;
  const readyReal = Object.keys(looks).map(Number).filter(ci => isRealLook(looks[ci]));
  const readyAlt = readyReal.filter(ci => ci !== ids[meIdx]);
  const altPool = readyAlt.length ? readyAlt : readyReal;
  const usedPrimary = new Set();
  let altCursor = 0;
  ids.forEach((ci, i) => {
    const r = mkRunner(ci, i !== meIdx);
    if (isRealLook(looks[ci]) && !usedPrimary.has(ci) && !looks[ci].parent) {
      usedPrimary.add(ci);
      attachLook(r);
    } else if (isRealLook(looks[ci])) {
      const cl = cloneSkin(looks[ci]);
      r.look = cl || bean(CHARS[ci][2]);
      r.inner.add(r.look); r.look.position.set(0, 0, 0); r.look.rotation.set(0, 0, 0);
    } else if (altPool.length) {
      const altCi = altPool[altCursor++ % altPool.length];
      if (!usedPrimary.has(altCi) && !looks[altCi].parent) {
        usedPrimary.add(altCi);
        r.ci = altCi;
        attachLook(r);
      } else {
        const cl = cloneSkin(looks[altCi]);
        r.ci = altCi;
        r.look = cl || bean(CHARS[altCi][2]);
        r.inner.add(r.look); r.look.position.set(0, 0, 0); r.look.rotation.set(0, 0, 0);
      }
    } else {
      r.look = bean(CHARS[ci][2]); r.inner.add(r.look);
    }
    r.look.scale.setScalar(1);
    runners.push(r);
  });
  // équité : les bots n'ont un coup spécial que si le(s) joueur(s) l'ont aussi
  const botPunch = hasPunch && (NET.role !== 'host' || NET.peers.every(p => p.pu));
  runners.forEach((r, i) => { r.canPunch = false; r.sp = SPECIALS[(Math.random() * SPECIALS.length) | 0].id; if (NET.role === 'guest' && NET.sps && NET.sps[i]) r.sp = NET.sps[i]; });
  me = runners[meIdx]; me.name = pname; me.canPunch = hasPunch; me.sp = mySpecial || 'poing'; spPreload();
  field = runners.slice();
  show('loading', false);
}
// niveau des bots : toujours un peu moins forts qu'un vrai joueur (vitesse 1), à peine meilleurs à chaque manche
function botLevel(r) { const m = Math.min(2, tour ? roundIdx : 0) * 0.02; r.skill = 0.74 + m + Math.random() * 0.13; r.react = 0.26 + m + Math.random() * 0.48; }
function botPush() { // course : quand plus aucun vrai joueur ne court (ou que la manche s'éternise), les bots accélèrent pour ne pas faire attendre
  if (MAP.type !== 'race') return;
  const real = field.some(r => (r === me || r.remote) && !r.done && !r.out), long = MAP.time - clock > 75; if (real && !long) return;
  const s = real ? 0.87 : 0.97, a = real ? 0.6 : 0.9; for (const r of field) if (r.bot && r !== me && !r.done) { if (r.skill < s) r.skill += 0.002; if (r.react < a) r.react += 0.004; if (!real) r.miss = r.miss2 = false; }
}
function setupRound(key) {
  mapKey = key; MAP = MAPS[key];
  applyMode(key, tour ? roundIdx === 2 : (MAP.type0 || MAP.type) === 'final');
  buildMap(MAP);
  if (FINAL && MAP.type !== 'final') { const fz = MAP.type === 'survival' ? 10 : (finishZ || 0) + 1, gp = groundAt(0, fz, 300); crownAt(0, (gp ? gp.top : 0) + (MAP.type === 'survival' ? 6 : 6.5), fz); }
  const n = field.length;
  // tournoi : 24 -> 12 qualifiés -> 6 en finale -> 1 gagnant ; partie rapide : la moitié
  target = FINAL ? 1 : tour ? (roundIdx === 0 ? Math.min(12, n - 1) : Math.min(6, n - 1)) : Math.max(1, Math.ceil(n / 2));
  qual = []; winner = null; clock = MAP.time; outList = []; NET.peers.forEach(p => { p.rst = null; });
  for (const r of runners) r.buf = null;
  for (const r of runners) { r.mesh.visible = field.includes(r); r.out = !field.includes(r); }
  camYaw = 0; camPitch = 0;
  const slots = field.map((_, i) => i).sort(() => Math.random() - 0.5);
  field.forEach((r, i) => {
    const s = slots[i];
    if (MAP.spawn) { const p = MAP.spawn(s, n); r.pos.set(p[0], p[1], p[2]); }
    else { const row = Math.floor(s / 6), col = s % 6; r.pos.set(-5 + col * 2, 0, -1.5 - row * 2); }
    r.vel.set(0, 0, 0);
    Object.assign(r, { done: false, out: false, cpi: 0, stun: 0, dive: 0, inv: 0, punch: 0, pcd: 2, yaw: 0, grounded: true, gp: null, tx: r.pos.x, tt: 0, goal: null });
    if (r.bot) { botLevel(r); r.miss = Math.random() < (1 - r.react) * 0.5; r.miss2 = Math.random() < (1 - r.react) * 0.6; }
    r.mesh.visible = true;
  });
  if (NET.role === 'host') { NET.rk++; NET.lastRes = null; netSend(NET.lastRound = { t: 'round', g: NET.gid, rk: NET.rk, key, f: field.map(r => runners.indexOf(r)), ri: roundIdx, tg: target, tour, fin: FINAL ? 1 : 0 }); }
  introUI(n);
}
function introUI(n) {
  show('bPunch', hasPunch); $('bPunch').textContent = SP(mySpecial).e; $('bPunch').setAttribute('aria-label', SP(mySpecial).n);
  if (UI.cur) { stopConfetti(); setShow([]); restoreVictoryLooks(); UI.open(null); }
  $('hmap').textContent = mapLabel(MAP);
  const total = tour ? 3 : 1;
  $('introRound').textContent = tour ? (FINAL ? TR('round_final') : TR('round_n', { a: roundIdx + 1, b: total })) : TR('round_quick');
  const ii = $('introImg'); if (MAP.img) { ii.src = MAP.img; ii.style.display = ''; } else ii.style.display = 'none';
  $('introName').textContent = mapLabel(MAP); $('introTag').textContent = mapTagLabel(MAP); $('introTag').style.background = MAP.col;
  $('introGoal').textContent = mapGoalText(n);
  // comme Stumble : survol de la caméra de l'arrivée jusqu'au départ, puis 3, 2, 1, Go
  state = 'intro'; show('result', false); show('intro', false); show('playui', false);
  show('roul', false); show('pmenu', false); clearTimeout(autoT);
  $('flyR').textContent = $('introRound').textContent; $('flyN').textContent = mapLabel(MAP); $('flyG').textContent = $('introGoal').textContent;
  show('flyS', NET.role !== 'guest'); show('fly', true);
  FLY = { t: 0, d: MAP.type === 'survival' ? 4.0 : 4.6 };
  syncPartyHud(true);
}
let FLY = null, specR = null, specOn = false, camSnap = false, FINAL = false;
// la finale peut tomber sur n'importe quelle map : le gagnant prend la couronne
function applyMode(key, isFinal) {
  const M = MAPS[key]; if (!M.type0) M.type0 = M.type;
  FINAL = isFinal;
  M.type = M.type0 === 'final' ? (isFinal ? 'final' : 'race') : M.type0;
}
function onTrack(r) {
  if (!r || r.out) return false;
  const g = groundAt(r.pos.x, r.pos.z, r.pos.y + 8);
  if (g) return r.pos.y >= g.top - 5;
  if (MAP && MAP.type === 'survival') return r.pos.y > (MAP.deathY ? MAP.deathY() : -24);
  return r.pos.y > -3;
}
function pickSpec() {
  const all = field.filter(r => r !== me && !r.out && !r.done);
  const pref = all.filter(onTrack);
  const pool = pref.length ? pref : all;
  if (MAP && MAP.type === 'race') pool.sort((a, b) => b.pos.z - a.pos.z);
  else pool.sort((a, b) => b.pos.y - a.pos.y);
  if (specR && pool.includes(specR)) return specR;
  return pool.find(isFriend) || pool[0] || null; // d'abord l'ami avec qui on joue
}
function refreshHq() {
  if (!MAP) return;
  const el = $('hq'); if (!el) return;
  const hqT = MAP.type === 'race' ? TR('hud_qual', { a: Math.min(qual.length, target), b: target }) : MAP.type === 'survival' ? TR('hud_alive', { a: field.filter(r => !r.out).length, b: target }) : TR('hud_crown');
  if (el.textContent !== hqT) { el.textContent = hqT; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}
function placeFollowCam(cs, dt, snap) {
  const surv = MAP.type === 'survival';
  if (!cs) {
    if (surv) { camT.set(0, 16, 22); if (snap) cam.position.copy(camT); else cam.position.lerp(camT, 1 - Math.exp(-8 * dt)); cam.lookAt(0, 0, 10); }
    return;
  }
  const g = groundAt(cs.pos.x, cs.pos.z, cs.pos.y + (surv ? 0.6 : 10));
  const lastTop = g ? g.top : ((cs.gp && cs.gp.top) || 0);
  const falling = cs === me && !cs.done && !cs.out && cs.pos.y < lastTop - 1.2; // chute : la caméra accompagne le perso
  const py = falling ? Math.max(cs.pos.y, lastTop - 16) : onTrack(cs) ? Math.max(cs.pos.y, lastTop) : lastTop;
  const D = (surv ? 6.2 : 8) * (0.8 + SET.camDist / 100 * 0.4);
  const H = (surv ? 6.6 : 5.4) + camPitch * 6; // caméra libre comme avant : on peut la monter ET la baisser
  const yaw = (specOn && camDrag.id == null) ? 0 : camYaw;
  const fx = Math.sin(yaw), fz = Math.cos(yaw), free = Math.abs(yaw) > 0.05;
  const bx = free ? cs.pos.x : cs.pos.x * (surv ? 0.9 : 0.6);
  const lx = free ? cs.pos.x : cs.pos.x * (surv ? 0.95 : 0.8);
  const camX = bx - fx * D, camZ = cs.pos.z - fz * D;
  let cy = py + H;
  if (surv) { const ceil = groundAt(cs.pos.x, cs.pos.z, py + 7); if (ceil && ceil.top > py + 1.5) cy = Math.min(cy, ceil.top - 1.1); } // sous un palier : la caméra reste sous le plafond
  const gCam = groundAt(camX, camZ, surv ? py + 2 : cy + 24); // en Hexa : on ignore les paliers au-dessus du joueur
  const minY = falling ? py + 2.4 : (gCam ? gCam.top : lastTop) + (surv ? 2.2 : 1.1);
  if (cy < minY) cy = minY;
  camT.set(camX, cy, camZ);
  if (snap) cam.position.copy(camT);
  else cam.position.lerp(camT, 1 - Math.exp(-(camDrag.id !== null ? 14 : 8) * dt));
  if (cam.position.y < minY) cam.position.y = minY;
  look.set(lx + fx * (falling ? 2 : 6), falling ? cs.pos.y + 0.5 : Math.max(py + 1.15, lastTop + 1.15), cs.pos.z + fz * (falling ? 2 : 6));
  cam.lookAt(look);
}
function specCycle(d) { const pool = field.filter(r => !r.out && !r.done && onTrack(r)); if (!pool.length) return; let i = pool.indexOf(specR); i = (i + d + pool.length) % pool.length; specR = pool[i]; camSnap = true; sfx('tap'); }
bindBtn($('spPrev'), () => specCycle(-1)); bindBtn($('spNext'), () => specCycle(1));
function flyCam(dt) {
  const f = FLY; f.t = Math.min(f.d, f.t + dt);
  const u = f.t / f.d, e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  if (MAP.type === 'survival') {
    const a = Math.PI * 0.9 * (1 - e) - 0.15, R = 26 - 12 * e;
    cam.position.set(Math.sin(a) * R * 0.9, 14 - 6 * e, 10 - Math.cos(a) * R);
    cam.lookAt(0, -4 + 3 * e, 10);
  } else {
    const pts = cps.map(c => [c.z, c.y || 0]).sort((a, b) => a[0] - b[0]);
    const zs = pts.length ? pts[0][0] : -6, ze = MAP.type === 'final' && crown ? crown.z : (finishZ != null ? finishZ : zs + 60);
    if (MAP.type === 'final' && crown) pts.push([crown.z, crown.y - 1.5]); else if (pts.length) pts.push([ze, pts[pts.length - 1][1]]);
    const yAt = z => { if (!pts.length) return 0; if (z <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (z <= pts[i][0]) { const a = pts[i - 1], b = pts[i], k = (z - a[0]) / Math.max(0.01, b[0] - a[0]); return a[1] + (b[1] - a[1]) * k; } return pts[pts.length - 1][1]; };
    const tower = MAP.type0 === 'final', z = ze + 4 - (ze + 4 - (zs - 8)) * e, h = (tower ? 13 : 10) - (tower ? 7.8 : 4.8) * e;
    cam.position.set(Math.sin(u * Math.PI) * (tower ? 16 : 4.5), yAt(z) + h, z);
    cam.lookAt(0, yAt(z + 12) + 1, z + 12);
  }
  if (f.t >= f.d && NET.role !== 'guest' && state === 'intro') beginCount();
}
function flySkip() { if (state === 'intro' && FLY && NET.role !== 'guest') FLY.t = FLY.d; }
$('fly').addEventListener('pointerdown', flySkip);
renderer.domElement.addEventListener('pointerdown', flySkip);
function beginCount() { specR = null; specOn = false; camSnap = true; camYaw = 0; camPitch = 0; show('spec', false); show('joy', true); show('bJump', true); applyControlsLayout(); clearTimeout(autoT); show('intro', false); show('fly', false); FLY = null; show('playui', true); state = 'count'; count = 3.2; syncPartyHud(true); if (NET.role === 'host') netSend({ t: 'count' }); }
function finishRound() {
  state = 'result';
  const alive = field.filter(r => !r.out);
  let passed;
  if (MAP.type === 'race') passed = qual.slice(0, target);
  else if (MAP.type === 'survival') passed = FINAL ? (winner ? [winner] : survivors.slice(0, 1)) : survivors.slice();
  else passed = winner ? [winner] : field.filter(r => !r.out).sort((a, b) => (b.pos.y + b.pos.z * 0.1) - (a.pos.y + a.pos.z * 0.1)).slice(0, 1);
  const last = !tour || roundIdx === 2 || FINAL;
  // l'hôte décide : seuls les qualifiés (bots et vrais joueurs) continuent ; un éliminé ne revient jamais dans une manche suivante
  dbgPassed = passed.map(r => r.name);
  if (passed.includes(me)) store.set('quals', store.get('quals', 0) + 1);
  if (NET.role === 'host') netSend(NET.lastRes = { t: 'res', g: NET.gid, rk: NET.rk, p: passed.map(r => runners.indexOf(r)), last });
  showResult(passed, last);
  if (!last && (passed.includes(me) || (NET.role === 'host' && passed.some(r => r.remote)))) {
    // comme Stumble : ça enchaîne tout seul sur la manche suivante (map tirée au hasard)
    show('resNext', false); nextAction = null;
    $('resSub').textContent += passed.includes(me) ? '' : ' Tu regardes la suite.';
    autoNext(passed);
  } else {
    $('resNext').textContent = 'Rejouer'; show('resNext', true);
    // partie rapide : rejouer = nouvelle recherche (on ne garde pas les inconnus ensemble)
    nextAction = NET.mmGame ? () => { quitGame(); mmStart(); } : () => startGame(tour, mapKey);
  }
}
let vicLooks = [];
function restoreVictoryLooks() {
  for (const v of vicLooks) { const l = v.r.look; if (!l) continue; if (l.parent) l.parent.remove(l); v.r.inner.add(l); l.position.set(0, 0, 0); l.rotation.set(0, 0, 0); l.scale.setScalar(1); }
  vicLooks = [];
}
function celebrate(passed, won, gain, xpGain) {
  if (crown && crown.fly) { crown.fly.t = 1; crownFly(0); }
  const rest = field.filter(r => !passed.includes(r)).sort((a, b) => (b.pos.z + b.pos.y * 3) - (a.pos.z + a.pos.y * 3));
  const top = passed.concat(rest).slice(0, 3);
  restoreVictoryLooks();
  UI.open('victory'); setShow([]);
  top.forEach((r, i) => {
    if (!r.look) return; vicLooks.push({ r });
    if (r.look.parent) r.look.parent.remove(r.look);
    showLooks.push({ look: r.look, k: i, spin: i }); showScene.add(r.look);
  });
  const nm = r => r ? (r === me ? 'Toi' : r.name) : '';
  $('vName1').textContent = nm(top[0]); $('vName2').textContent = nm(top[1]); $('vName3').textContent = nm(top[2]);
  const st = $('vStatus');
  if (FINAL) { st.textContent = won ? 'CHAMPION !' : (top[0] ? nm(top[0]) + ' gagne !' : 'Fin !'); st.style.background = won ? 'linear-gradient(#ffe36a,#ffb300)' : '#e24b4a'; }
  else { st.textContent = won ? 'QUALIFIÉ !' : 'ÉLIMINÉ'; st.style.background = won ? 'linear-gradient(#5fe07a,#22b04a)' : '#e24b4a'; }
  $('vR0').textContent = '+' + gain + ' pièces'; $('vR1').textContent = '+' + xpGain + ' XP'; $('vR2').textContent = 'Couronnes : ' + crowns;
  const inTour = tour && !FINAL;
  show('vReplayTxt', inTour || NET.role === 'guest');
  show('playui', false); show('result', false); countEl.textContent = '';
  startConfetti(); sfx(won ? 'win' : 'lose'); buzz(won ? 80 : 30);
}
$('vNext').addEventListener('click', () => { sfx('tap'); stopConfetti(); setShow([]); restoreVictoryLooks(); UI.open(null); if (runXp && runXp.length) showXpScreen(); else show('result', true); });
$('vReplay').addEventListener('click', () => {
  sfx('tap'); stopConfetti();
  const inTour = tour && !FINAL;
  setShow([]); restoreVictoryLooks(); UI.open(null);
  if (inTour || NET.role === 'guest') { $('resHome').click(); return; }
  if (nextAction) nextAction();
});
/* confettis */
const cfx = $('confetti'), cctx = cfx.getContext('2d'); let conf = [], confOn = false;
function startConfetti() {
  cfx.classList.remove('hide'); confOn = true; conf = [];
  const W = cfx.width = innerWidth, H = cfx.height = innerHeight, cols = ['#ffd23f', '#ff4fa6', '#5fd6ff', '#7bff8a', '#b06cff', '#ffffff'];
  for (let i = 0; i < 150; i++) conf.push({ x: Math.random() * W, y: -Math.random() * H, vx: (Math.random() - .5) * 60, vy: 80 + Math.random() * 140, r: Math.random() * 6, vr: (Math.random() - .5) * 8, w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, c: cols[(Math.random() * cols.length) | 0] });
}
function stopConfetti() { confOn = false; cfx.classList.add('hide'); }
function drawConfetti(dt) {
  if (!confOn) return; const W = cfx.width, H = cfx.height; cctx.clearRect(0, 0, W, H);
  for (const p of conf) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; } cctx.save(); cctx.translate(p.x, p.y); cctx.rotate(p.r); cctx.fillStyle = p.c; cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r))); cctx.restore(); }
}

let runXp = [], xpAtStart = 0;
function xpLines(passed, won) {
  const lines = [];
  if (FINAL) {
    lines.push(['Finale atteinte', 8]);
    if (won) lines.push(['Couronne remportée', 25]);
    else lines.push(['Place en finale', 4]);
  } else if (won) {
    const place = passed.indexOf(me) + 1;
    const v = place === 1 ? 12 : place <= 3 ? 10 : 8;
    lines.push(['Manche ' + (roundIdx + 1) + ' · Qualifié' + (place ? ' · ' + place + (place === 1 ? 'er' : 'e') : ''), v]);
  } else {
    lines.push(['Manche ' + (roundIdx + 1) + ' · Participation', 3]);
  }
  return lines;
}
function showXpScreen() {
  const w = $('xpScreen'); if (!w) { show('result', true); return; }
  const tot = runXp.reduce((s, x) => s + x[1], 0);
  $('xpTitle').textContent = TR('xp_title');
  $('xpLvl').textContent = 'Niv. ' + (Math.floor(xpAtStart / 100) + 1);
  const barI = $('xpBarI'), barT = $('xpBarT'), ul = $('xpLines');
  ul.textContent = '';
  barI.style.width = (xpAtStart % 100) + '%';
  barT.textContent = (xpAtStart % 100) + ' / 100 XP';
  $('xpTotal').textContent = '+' + tot + ' XP';
  show('result', false); show('victory', false); w.classList.remove('hide');
  let acc = xpAtStart, delay = 200;
  runXp.forEach((row, i) => {
    setTimeout(() => {
      const li = document.createElement('li'); li.innerHTML = '<span>' + row[0] + '</span><b>+' + row[1] + ' XP</b>'; ul.appendChild(li);
      acc += row[1];
      const lvl = Math.floor(acc / 100) + 1;
      $('xpLvl').textContent = 'Niv. ' + lvl;
      barI.style.width = (acc % 100) + '%';
      barT.textContent = (acc % 100) + ' / 100 XP';
    }, delay + i * 280);
  });
}
if ($('xpOk')) $('xpOk').addEventListener('click', () => { sfx('tap'); $('xpScreen').classList.add('hide'); if (NET.role === 'host' || NET.role === 'guest') { quitGame(); if (salonLive()) showParty(); } else enterLobby(); });

function watchResult(passed, last) {
  show('playui', false); show('bPunch', false); show('spec', false); specOn = false;
  const list = $('resList'); list.textContent = ''; passed.slice(0, 8).forEach(r => { const li = document.createElement('li'); li.textContent = r.name; list.appendChild(li); });
  const cont = !last && watchOn(passed), w = passed[0];
  $('resTitle').textContent = FINAL ? (w ? w.name + ' gagne !' : 'Fin !') : 'FIN DE LA MANCHE'; $('resTitle').className = 'qstamp'; $('resTitle').style.color = '';
  $('resSub').textContent = cont ? 'Tu regardes la suite.' : 'En attente de l\'hôte…'; show('resNext', false);
  const seq = ++resSeq, ok = () => seq === resSeq && state === 'result';
  bannerShow(FINAL ? 'FIN DE LA FINALE !' : 'FIN DE LA MANCHE !', FINAL && w ? w.name + ' gagne !' : '', 2200);
  setTimeout(() => { if (ok()) fadeTo(() => {
    if (last) { celebrate(passed, false, 0, 0); return; }
    elimScene(passed, () => { if (ok() && !cont) fadeTo(() => { if (runXp && runXp.length) showXpScreen(); else show('result', true); }); });
  }); }, 2300);
}
function showResult(passed, last) {
  if (crown && crown.fly) { crown.fly.t = 1; crownFly(0); }
  state = 'result';
  const won = passed.includes(me);
  const watcher = NET.role === 'guest' && !field.includes(me); // déjà éliminé avant : il regardait
  if (watcher) { watchResult(passed, last); return; }
  let gain = 0;
  if (won) gain = FINAL ? 15 : 3; // gains réduits : on doit jouer plus pour s'offrir un skin
  coins += gain; store.set('coins', coins);
  const lines = xpLines(passed, won);
  const xpGain = lines.reduce((s, x) => s + x[1], 0);
  if (!runXp) runXp = [];
  runXp.push.apply(runXp, lines);
  xp += xpGain; store.set('xp', xp); passAdd(xpGain);
  qAdd('play');
  if (won) {
    qAdd('qual');
    qQualStreak++;
    if (qQualStreak >= 2) qAdd('streak2');
    const rk = passed.indexOf(me);
    if (rk >= 0 && rk < 3) qAdd('top3');
  } else {
    qQualStreak = 0;
  }
  if (FINAL) qAdd('final');
  if (won && FINAL) { crowns++; store.set('crowns', crowns); qAdd('crown'); }
  if (mapKey) qAdd('map:' + mapKey);
  if (NET.role === 'host' || NET.role === 'guest') qAdd('social');
  rankAdd((won ? 8 : 1) + (won && FINAL ? 40 : 0));

  const list = $('resList'); list.textContent = '';
  passed.slice(0, 8).forEach(r => { const li = document.createElement('li'); li.textContent = r.name; if (r === me) li.className = 'me'; list.appendChild(li); });
  if (FINAL) {
    $('resTitle').textContent = won ? TR('res_win') : TR('res_lose');
    $('resTitle').className = 'qstamp';
    $('resSub').textContent = won ? 'Tu as attrapé la couronne. +' + gain + ' pièces.' : (passed[0] ? passed[0].name + ' a attrapé la couronne.' : 'Personne n\'a attrapé la couronne.');
  } else {
    $('resTitle').textContent = won ? TR('res_qual') : TR('res_elim');
    $('resTitle').className = 'qstamp' + (won ? '' : ' ko');
    $('resSub').textContent = won ? (last ? 'Bravo ! +' + gain + ' pièces.' : '+' + gain + ' pièces. Prochaine manche dans un instant…') : (MAP.type === 'race' ? 'Les places sont prises. Retente ta chance !' : 'Tu es tombé tout en bas. Retente ta chance !');
  }
  $('resTitle').style.color = '';
  if (NET.role === 'guest') { show('resNext', false); if (won || last) $('resSub').textContent += ' En attente de l\'hôte…'; else if (NET.watch) $('resSub').textContent = 'Tu regardes la suite.'; }
  show('playui', false); show('bPunch', false);
  // comme Stumble Guys : bannière de fin sur le jeu, fondu, puis classement ; podium seulement à la toute fin
  const seq = ++resSeq;
  bannerShow(FINAL ? (won ? 'COURONNE !' : 'FIN DE LA FINALE !') : 'FIN DE LA MANCHE !', won ? (FINAL ? '' : 'Qualifié ✔') : 'Éliminé', 2200);
  setTimeout(() => {
    if (seq !== resSeq || state !== 'result') return;
    fadeTo(() => {
      if (last) { celebrate(passed, won, gain, xpGain); return; }
      // comme Stumble : tout le monde sur la plateforme, le sol s'ouvre sous les éliminés
      elimScene(passed, () => { if (seq !== resSeq || state !== 'result') return; const np = nextPassed; nextPassed = null; if (np) { goNext(np); } else if (!won && !NET.watch) fadeTo(() => { sfx('lose'); if (runXp && runXp.length) showXpScreen(); else show('result', true); }); });
    });
  }, 2300);
}
/* ---- scène des éliminés entre les manches ---- */
let EL = null;
const ELIM_D = 6.4;
function elimScene(passed, done) {
  const g = new T.Group(), base = new T.Vector3(0, 85, -90); g.position.copy(base); world.add(g);
  const list = field.slice().sort(() => Math.random() - 0.5);
  const n = list.length, cols = Math.min(8, n), rows = Math.ceil(n / cols), sp = 1.7;
  const W = cols * sp + 2, Dp = rows * sp + 2;
  // plateforme faite case par case : sous chaque éliminé, un vrai trou ouvert sur le vide
  const fm = MAP.floor ? floorMat(MAP.floor) : PM(0x7f4dff), holes = new Set();
  list.forEach((r, i) => { if (!passed.includes(r)) holes.add(i); });
  const cellAt = (row, col) => { const inRow = Math.min(cols, n - row * cols); const c = col - Math.floor((cols - inRow) / 2); return c >= 0 && c < inRow ? row * cols + c : -1; };
  for (let row = -1; row <= rows; row++) for (let col = -1; col <= cols; col++) {
    const idx = row >= 0 && row < rows && col >= 0 && col < cols ? cellAt(row, col) : -1;
    if (idx >= 0 && idx < n && holes.has(idx)) {
      const pit = new T.Mesh(new T.BoxGeometry(sp - 0.05, 1.2, sp - 0.05), new T.MeshBasicMaterial({ color: 0x120826, side: T.BackSide }));
      pit.position.set((col - (cols - 1) / 2) * sp, -0.62, (row - (rows - 1) / 2) * sp); pit.scale.set(1, 1, 1); g.add(pit);
      continue;
    }
    const b = new T.Mesh(new T.BoxGeometry(sp, 1.2, sp), fm); b.position.set((col - (cols - 1) / 2) * sp, -0.6, (row - (rows - 1) / 2) * sp); g.add(b);
  }
  const rimM = PM(0xffd23f), RW = (cols + 2) * sp, RD = (rows + 2) * sp;
  [[0, -RD / 2, RW, 0.3], [0, RD / 2, RW, 0.3], [-RW / 2, 0, 0.3, RD], [RW / 2, 0, 0.3, RD]].forEach(([x, z, w, d]) => { const m = new T.Mesh(new T.BoxGeometry(w + 0.3, 0.5, d + 0.3), rimM); m.position.set(x, 0.05, z); g.add(m); });
  const items = list.map((r, i) => {
    const row = Math.floor(i / cols), col0 = i % cols, inRow = Math.min(cols, n - row * cols), col = col0 + Math.floor((cols - inRow) / 2);
    const x = (col - (cols - 1) / 2) * sp, z = (row - (rows - 1) / 2) * sp;
    const ok = passed.includes(r);
    const door = new T.Group(); door.position.set(x - (sp - 0.04) / 2, 0.02, z); g.add(door);
    const tile = new T.Mesh(new T.BoxGeometry(sp - 0.04, 0.08, sp - 0.04), PM(ok ? 0x5be36a : 0xff4f6a)); tile.position.x = (sp - 0.04) / 2; door.add(tile);
    tile.material = PM(0xb48aff);
    r.mesh.visible = true; r.out = false; r.pos.set(base.x + x, base.y, base.z + z); r.yaw = 0; r.inner.rotation.set(0, 0, 0); r.inner.position.y = 0;
    return { r, ok, door, tile, x, z, vy: 0, fall: false, y: 0, at: 1.3 + Math.random() * 0.3 };
  });
  // les trappes s'ouvrent une par une
  const outs = items.filter(o => !o.ok); outs.forEach((o, k) => { o.at = 1.4 + k * Math.min(0.28, 2.4 / Math.max(1, outs.length)); });
  if (me && field.includes(me)) { const ring = new T.Mesh(new T.TorusGeometry(0.62, 0.08, 8, 32), new T.MeshBasicMaterial({ color: 0xffd23f })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.08; const it = items.find(o => o.r === me); it.door.add(ring); ring.position.x = (sp - 0.04) / 2; }
  EL = { g, base, items, t: 0, done, cheered: false };
  show('playui', false); show('elimTag', false);
}
function elimUpdate(dt) {
  const E = EL; E.t += dt;
  for (const o of E.items) {
    const r = o.r;
    if (!o.ok && E.t >= o.at) {
      if (!o.fall) { o.fall = true; o.tile.material = PM(0xff4f6a); if (r === me || Math.random() < 0.4) sfx('punch'); }
      o.door.rotation.z = Math.max(-1.9, o.door.rotation.z - dt * 9);
      o.vy -= 22 * dt; o.y += o.vy * dt; r.inner.rotation.z += dt * 6; r.inner.rotation.x += dt * 3;
    }
    if (o.ok && E.t > 3.6) { o.y = Math.abs(Math.sin((E.t - 3.6) * 7 + o.x)) * 0.7; if (!o.cheer) { o.cheer = true; o.tile.material = PM(0x5be36a); if (Math.random() < 0.6 || r === me) showEmote(r, ['👋', '👍', '🕺', '😂', '😎', '🏆'][(Math.random() * 6) | 0]); } }
    r.pos.set(E.base.x + o.x, E.base.y + o.y, E.base.z + o.z);
    r.mesh.position.copy(r.pos); r.mesh.rotation.y = 0;
    if (r.look) animLook(r.look, time * 10 + r.ph, o.fall ? 0.6 : 0);
    if (o.y < -40) r.mesh.visible = false;
  }
  if (!E.cheered && E.t > 3.6) { E.cheered = true; burst(E.base.x, E.base.y + 2, E.base.z, 40); const won = E.items.some(o => o.ok && o.r === me); if (me && field.includes(me)) { const t = $('elimTag'); t.className = 'qban' + (won ? '' : ' ko'); t.style.background = 'transparent'; t.textContent = won ? 'QUALIFIÉ !' : 'ÉLIMINÉ'; show('elimTag', true); sfx(won ? 'win' : 'lose'); } }
  cam.position.set(E.base.x + Math.sin(E.t * 0.25) * 1.5, E.base.y + 4.2, E.base.z + 10.5 - E.t * 0.25);
  cam.lookAt(E.base.x, E.base.y + 0.6, E.base.z);
  if (E.t >= ELIM_D) elimEnd();
}
function elimEnd() {
  const E = EL; if (!E) return; EL = null; show('elimTag', false);
  if (E.g.parent) E.g.parent.remove(E.g);
  for (const o of E.items) { o.r.inner.rotation.set(0, 0, 0); if (!o.ok) { o.r.mesh.visible = false; o.r.out = true; } }
  E.done();
}
let resSeq = 0, bannerT = null;
function bannerShow(big, small, ms) {
  const b = $('banner');
  const kind = /QUALIFI/.test(big) ? 'ok' : /ÉLIMIN/.test(big) ? 'ko' : 'info';
  b.className = 'qban ' + kind;
  b.innerHTML = '<b>' + big + '</b>' + (small ? '<small>' + small + '</small>' : '') + '<i></i><i></i><i></i><i></i>';
  void b.offsetWidth; b.classList.add('bpop');
  clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.add('hide'), ms || 1800);
}
function fadeTo(cb) {
  const f = $('fade'); f.style.opacity = 1;
  setTimeout(() => { $('banner').classList.add('hide'); try { cb(); } finally { setTimeout(() => { f.style.opacity = 0; }, 60); } }, 340);
}

/* ---------- En ligne (2 joueurs, relais public) ---------- */
const NET = { id: Math.random().toString(36).slice(2, 10), peers: [], inGame: false, mmGame: false, trs: null, lob: null, role: 'solo', code: '', client: null, base: '', peerCi: null, rin: { x: 0, z: 0, j: 0, d: 0, p: 0 }, seen: { j: 0, d: 0, p: 0 }, out: { j: 0, d: 0, p: 0 }, sendT: 0, snap: null, hostCi: null, joined: false, ready: false, pendingRound: null, busy: false, gid: '', elim: false, rk: -1, resRk: -1, lastStart: null, lastRound: null, lastRes: null, hostHeard: 0, tickAt: 0, mmIds: null, bi: 0 };
const BROKERS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
window.ZAKI_BROKERS = BROKERS;
function netStatus(t) { $('onStatus').textContent = t || 'Crée un salon ou tape le code de ton ami'; const c = $('onCode'); if (!NET.code) c.textContent = ''; c.classList.toggle('empty', !NET.code); c.dataset.hint = 'Appuie sur CRÉER'; }
const NET_FAST = { s: 1, me: 1, ack: 1, hb: 1 };
function netSend(o) { if (!NET.client || !NET.client.connected) return; try { NET.client.publish(NET.base + (NET.role === 'host' ? 'h' : 'g'), JSON.stringify(o), { qos: NET_FAST[o.t] ? 0 : 1 }); } catch (e) { } }
function netConnect(onReady, opt) {
  opt = opt || {};
  if (typeof mqtt === 'undefined') { netStatus('Le module en ligne ne s\'est pas chargé. Recharge la page.'); return; }
  const order = BROKERS.map((_, k) => (k + (opt.bi | 0)) % BROKERS.length);
  let i = 0, ready = false;
  const fail = () => { i++; if (i < BROKERS.length) tryOne(); else if (opt.fail) opt.fail(); else netStatus('Connexion impossible. Vérifie Internet et réessaie.'); };
  const tryOne = () => {
    let c = null;
    try { c = mqtt.connect(BROKERS[order[i]], { clientId: 'zaki_' + Math.random().toString(36).slice(2, 10), connectTimeout: 7000, reconnectPeriod: 2000, clean: true, keepalive: 30 }); } catch (e) { c = null; }
    if (!c) { fail(); return; }
    const timer = setTimeout(() => { if (!ready) { try { c.end(true); } catch (e) { } fail(); } }, 8000);
    c.on('connect', () => {
      clearTimeout(timer);
      c.subscribe(opt.sub || NET.base + (NET.role === 'host' ? 'g' : 'h'));
      if (!ready) { ready = true; if (!opt.sub) { NET.client = c; NET.bi = order[i]; NET.hostHeard = Date.now(); } onReady(c, order[i]); }
    });
    c.on('message', (t, m) => { let o; try { o = JSON.parse(m.toString()); } catch (e) { return; } (opt.msg || onNet)(o); });
    c.on('offline', () => { if (ready) toast('Connexion perdue…'); });
    c.on('error', () => { });
  };
  tryOne();
}
function netLeave() { if (NET.role === 'guest') netSend({ t: 'bye', id: NET.id }); if (NET.role === 'host') netSend({ t: 'close' }); try { if (NET.client) NET.client.end(); } catch (e) { } Object.assign(NET, { client: null, role: 'solo', watch: false, peers: [], inGame: false, mmGame: false, trs: null, lob: null, code: '', joined: false, ready: false, snap: null, pendingRound: null, busy: false, gid: '', elim: false, rk: -1, resRk: -1, lastStart: null, lastRound: null, lastRes: null, mmIds: null, onPeer: null }); netList(null); $('onCode').textContent = ''; show('onStart', false); show('onQuick', false); netStatus(''); document.body.classList.remove('insalon'); if ($('lbParty')) $('lbParty').classList.add('hide'); if ($('lbPartyBack')) $('lbPartyBack').classList.add('hide'); if ($('lbPartyTags')) $('lbPartyTags').textContent = ''; UI.ANCHORS.lobby = [LOBBY_POS]; if (UI.cur === 'salon') openPage('lobby'); }
function newCode() { const L = 'ABCDEFGHJKMNPRSTUVWXYZ'; let c = ''; for (let i = 0; i < 4; i++) c += L[(Math.random() * L.length) | 0]; return c; }
$('onClose').addEventListener('click', () => { sfx('tap'); if (NET.role !== 'solo') netLeave(); openPage('lobby'); });
$('onCreate').addEventListener('click', () => {
  netLeave(); NET.role = 'host'; NET.code = newCode(); NET.base = 'zakigame7/' + NET.code + '/';
  $('onCode').textContent = NET.code; netStatus('Connexion…');
  netConnect(() => { hostLobby(); showParty(); netStatus('Donne ce code à tes amis ✔'); });
});
$('onJoin').addEventListener('click', () => {
  const code = ($('onInput').value || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  if (code.length !== 4) { toast('Code de 4 lettres'); netStatus('Code de 4 lettres'); return; }
  netLeave(); NET.role = 'guest'; NET.code = code; NET.base = 'zakigame7/' + code + '/';
  $('onCode').textContent = code; netStatus('Connexion…');
  netConnect(() => {
    netStatus('Recherche du salon…');
    const knock = () => { if (NET.role !== 'guest' || NET.joined) return; netSend({ t: 'join', id: NET.id, ci: myChar, nm: pname, pu: hasPunch ? 1 : 0, sp: mySpecial, tr: myTrail }); setTimeout(knock, 2000); };
    knock();
  });
});
$('onStart').addEventListener('click', () => { UI.open(null); startGame(true); });
if ($('lbPartyPlay')) $('lbPartyPlay').addEventListener('click', () => { sfx('tap'); if (NET.role === 'host' && NET.peers.length) { UI.open(null); startGame(true); } else toast('Attends un ami'); });
if ($('lbPartyBack')) $('lbPartyBack').addEventListener('click', () => { sfx('tap'); netLeave(); openPage('lobby'); });
if ($('saBack')) $('saBack').addEventListener('click', () => { sfx('tap'); netLeave(); openPage('lobby'); });
if ($('saCopy')) $('saCopy').addEventListener('click', () => {
  sfx('tap'); const code = NET.code; if (!code) return;
  const fallback = () => { const ta = document.createElement('textarea'); ta.value = code; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Code ' + code + ' copié !'); } catch (e) { toast('Code : ' + code); } ta.remove(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(() => toast('Code ' + code + ' copié !')).catch(fallback); else fallback();
});
if ($('saReady')) $('saReady').addEventListener('click', () => {
  if (NET.role !== 'guest' || NET.inGame) return; sfx('tap'); NET.ready = !NET.ready;
  netSend({ t: 'ready', id: NET.id, ready: NET.ready });
  const meRow = (NET.lob || []).find(x => x[2] === NET.id); if (meRow) meRow[3] = NET.ready;
  renderSalon();
});
if ($('saPlay')) $('saPlay').addEventListener('click', () => {
  sfx('tap');
  if (NET.role === 'host' && NET.peers.length && NET.peers.every(p => p.ready)) { UI.open(null); startGame(true); }
  else toast(NET.peers.length ? 'Tous les invités doivent être prêts' : 'Attends un ami');
});
if ($('onPaste')) $('onPaste').addEventListener('click', () => {
  sfx('tap');
  const go = s => { const c = (s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); if (c) $('onInput').value = c; };
  if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(go).catch(() => toast('Colle le code avec le clavier'));
  else toast('Colle le code avec le clavier');
});
if ($('onInfo')) $('onInfo').addEventListener('click', () => {
  sfx('tap');
  panel('Créer un groupe', b => {
    prow(b, 'NORMAL', pval('Crée un salon. Tes amis le rejoignent avec le code et arrivent dans la liste des joueurs. Quand tout le monde est prêt, l’hôte lance le tournoi.'));
  });
});
// salon : jusqu'à 24 joueurs (l'hôte + 23 amis), chacun avec un perso différent
function hostJoin(o, P) {
  const id = o.id || 'old';
  if (!P) {
    if (NET.inGame || NET.peers.length >= 23 || (NET.mmIds && !NET.mmIds.includes(id))) { netSend({ t: 'full', to: id }); return; }
    const used = [myChar].concat(NET.peers.map(p => p.ci));
    let ci = o.ci | 0; if (!CHARS[ci] || used.includes(ci)) ci = CHARS.findIndex((_, i) => !used.includes(i));
    P = { id, ci, name: String(o.nm || 'Joueur ' + (NET.peers.length + 2)).slice(0, 18), ready: false, pu: !!o.pu, sp: SPECIALS.some(x => x.id === o.sp) ? o.sp : 'poing', tr: o.tr || 'none', rst: null, seen: { p: 0 }, heard: Date.now() }; NET.peers.push(P);
    if (state === 'warmup') warmupSyncPeer(P.id, { ci: P.ci, name: P.name });
    toast(P.name + ' est là !'); sfx('tap');
  }
  netSend({ t: 'welcome', to: id, ci: myChar, tr: myTrail });
  hostLobby();
  if (NET.onPeer) NET.onPeer();
}
function hostLobby() {
  const l = [[myChar, pname || 'Hôte', NET.id, true]].concat(NET.peers.map((p, k) => [p.ci, p.name || 'Joueur ' + (k + 2), p.id, !!p.ready]));
  NET.lob = l;
  netSend({ t: 'lob', l }); netList(l);
  const n = NET.peers.length; netStatus(n ? n + 1 + ' joueurs dans le salon ✔' : 'Donne ce code à tes amis ✔'); show('onStart', n > 0); show('onQuick', n > 0);
}
function netList(l) {
  if (l) NET.lob = l;
  const el = $('onList'); if (el) { el.textContent = '';
    (l || NET.lob || []).forEach(([ci, nm]) => { const c = CHARS[ci]; if (!c) return; const s = document.createElement('span'); const im = document.createElement('img'); im.src = thumb(ci); im.alt = ''; s.append(im, document.createTextNode(nm === 'Hôte' ? '👑 ' + c[0] : c[0])); el.appendChild(s); });
  }
  if (salonLive()) showParty();
}
/* ---- Jouer : recherche de vrais joueurs en ligne (file publique jusqu'à 16), complétée par des bots ---- */
const MM_WAIT = 5000, MM_MAX = 16;
var mmPreloadPool = [], mmPreloadGen = 0, lobbyPreloadStarted = false;
function mmPreloadStop() { mmPreloadGen++; }
function lobbyPreloadSkins() {
  if (lobbyPreloadStarted || state !== 'lobby') return;
  lobbyPreloadStarted = true;
  const pool = CHARS.map((_, i) => i).filter(i => i !== myChar && !isRealLook(looks[i])).sort(() => Math.random() - 0.5).slice(0, 8);
  let idx = 0;
  const step = () => {
    if (state !== 'lobby' || idx >= pool.length) return;
    const ci = pool[idx++];
    loadChar(ci).catch(() => {}).then(() => { if (state === 'lobby') setTimeout(step, 160); });
  };
  setTimeout(step, 300);
}
function mmPreloadChars() {
  const gen = ++mmPreloadGen;
  const pool = [myChar].concat(CHARS.map((_, i) => i).filter(i => i !== myChar).sort(() => Math.random() - 0.5).slice(0, RACE_PLAYERS - 1));
  mmPreloadPool = pool;
  let idx = 0;
  const stepLoad = () => {
    if (gen !== mmPreloadGen || !NET.mm || state !== 'warmup' || idx >= pool.length) return;
    const batch = [];
    while (idx < pool.length && batch.length < 2) {
      const ci = pool[idx++];
      if (!isRealLook(looks[ci])) batch.push(ci);
    }
    if (!batch.length) return;
    Promise.all(batch.map(i => loadChar(i).catch(() => {}))).then(() => {
      if (gen === mmPreloadGen && NET.mm && state === 'warmup') setTimeout(stepLoad, 90);
    });
  };
  stepLoad();
}
function mmRenderCount(n) {
  const clamped = Math.min(MM_MAX, Math.max(1, n | 0));
  $('mmN').textContent = clamped + ' / ' + MM_MAX;
  const d = $('mmDots'); d.textContent = '';
  for (let i = 0; i < MM_MAX; i++) { const s = document.createElement('i'); if (i < clamped) s.className = 'on'; d.appendChild(s); }
}
const mmTopic = () => (window.__zakiI18n ? window.__zakiI18n.getMmTopic() : 'zakigame7/mm/q');
function mmUI(txt) {
  const M = NET.mm; if (!M) return;
  const n = 1 + Object.keys(M.peers).length, left = Math.max(0, Math.ceil((M.t0 + MM_WAIT - Date.now()) / 1000));
  const rm = window.__zakiI18n ? window.__zakiI18n.getRegionMeta() : { badge: '🌍 International' };
  if ($('mmReg')) $('mmReg').textContent = rm.badge;
  mmRenderCount(n);
  $('mmT').textContent = txt || (left > 0 ? TR('mm_start_in', { s: left }) : TR('mm_launching'));
}
function mmStop() { const M = NET.mm; if (!M) return; NET.mm = null; clearInterval(M.iv); const topic = M.topic || mmTopic(); try { if (M.c) { M.c.publish(topic, JSON.stringify({ t: 'bye', id: NET.id })); M.c.end(); } } catch (e) { } }
function mmSolo() { mmStop(); mmUI0(TR('mm_launching')); show('mmCancel', false); UI.open(null); startGame(true, undefined, true); }
/* ---------- Échauffement 3D jouable + Carrousel 3D des maps Zaki pendant le matchmaking ---------- */
const WARMUP_MAP = { name: 'Échauffement', type: 'race', time: 999 };
// Objectif de manche traduit ; n = nombre de joueurs au départ de la manche
let goalN = 0;
function mapGoalText(n) {
  if (n != null) goalN = n;
  if (!MAP) return '';
  if (FINAL && MAP.type === 'race') return TR('goal_final_race');
  if (FINAL && MAP.type === 'survival') return TR('goal_final_surv');
  if (MAP.type0 === 'final' && MAP.type === 'race') return TR('goal_tower_race', { a: target, b: goalN });
  if (MAP.type === 'race') return TR('goal_race', { a: target, b: goalN });
  if (MAP.type === 'survival') return TR('goal_surv', { a: target, b: goalN });
  return TR('goal_crown');
}
// Noms des maps et type de manche traduits (i18n) ; le nom français de MAPS reste la référence interne
const mapKeyOf = m => Object.keys(MAPS).find(k => MAPS[k] === m);
function mapLabel(m) {
  if (!m) return '';
  if (m === WARMUP_MAP) return TR('map_warmup');
  const k = mapKeyOf(m); if (!k) return m.name;
  const v = TR('map_' + k); return v === 'map_' + k ? m.name : v;
}
function mapTagLabel(m) {
  if (!m) return '';
  const k = m.tag === 'Survie' ? 'map_tag_survival' : m.tag === 'Finale' ? 'map_tag_final' : m.tag === 'Course' ? 'map_tag_race' : null;
  if (!k) return m.tag;
  const v = TR(k); return v === k ? m.tag : v;
}
let warmupRings = [];
const warmupPeers = new Map();
let warmupSendT = 0, warmupLastSig = '';
const WARMUP_SLOTS = [
  [-2.7, 2.5], [2.7, 2.5], [-3.9, 0.3], [3.9, 0.3], [0, 4.3],
  [-2.4, 4.6], [2.4, 4.6], [-4.5, -1.7], [4.5, -1.7], [-5.4, 2.2],
  [5.4, 2.2], [-1.8, -2.5], [1.8, -2.5], [-5.6, -0.4], [5.6, -0.4]
];
const MM_CAR = { active: false, locked: false, lockedKey: null, lockedAt: 0, angle: 0, anim: null, keys: [], cards: [], ring: null };

function mmCarouselStart() {
  const ring = $('mmMapRing'), mmEl = $('mm'), lockCard = $('mmLockCard');
  if (!ring || !mmEl) return;
  mmEl.classList.remove('locked');
  if (lockCard) lockCard.classList.remove('on');
  const lbl = $('mmMapLbl');
  if (lbl) lbl.textContent = TR('mm_next_map');
  const wtag = $('mmWarmupTag');
  if (wtag) wtag.textContent = '🎮 ' + TR('mm_warmup');
  ring.textContent = '';
  const keys = MAP_ORDER.slice();
  const step = 360 / keys.length;
  const radius = 272;
  const cards = keys.map((k, i) => {
    const c = document.createElement('div');
    c.className = 'mmc';
    c.dataset.map = k;
    c.style.borderColor = MAPS[k].col || '#fff';
    c.style.transform = 'rotateY(' + (i * step) + 'deg) translateZ(' + radius + 'px)';
    const im = document.createElement('img');
    im.alt = '';
    im.src = MAPS[k].img;
    const b = document.createElement('b');
    b.textContent = mapLabel(MAPS[k]);
    c.append(im, b);
    ring.appendChild(c);
    return c;
  });
  MM_CAR.active = true;
  MM_CAR.locked = false;
  MM_CAR.lockedKey = null;
  MM_CAR.lockedAt = 0;
  MM_CAR.angle = 0;
  MM_CAR.anim = null;
  MM_CAR.keys = keys;
  MM_CAR.cards = cards;
  MM_CAR.ring = ring;
  ring.style.transform = 'translateZ(-' + radius + 'px) rotateY(0deg)';
}
function mmCarouselStop() {
  MM_CAR.active = false;
  MM_CAR.anim = null;
  const mmEl = $('mm'), lockCard = $('mmLockCard');
  if (mmEl) mmEl.classList.remove('locked');
  if (lockCard) lockCard.classList.remove('on');
}
function mmCarouselTick(dt) {
  if (!MM_CAR.active || !MM_CAR.ring) return;
  const radius = 272;
  if (MM_CAR.anim) {
    const A = MM_CAR.anim;
    A.t = Math.min(A.dur, A.t + dt);
    const u = A.t / A.dur;
    const ease = 1 - Math.pow(1 - u, 3);
    MM_CAR.angle = A.from + (A.to - A.from) * ease;
    const stepDeg = 360 / Math.max(1, MM_CAR.keys.length);
    const idxNow = Math.floor(Math.abs(MM_CAR.angle) / stepDeg);
    if (idxNow !== A.lastTick && u < 0.94) { A.lastTick = idxNow; sfx('tap'); }
    if (u >= 1 && !A.done) {
      A.done = true;
      MM_CAR.locked = true;
      MM_CAR.lockedAt = performance.now();
      const card = MM_CAR.cards[A.ti];
      if (card) card.classList.add('win');
      const mmEl = $('mm'); if (mmEl) mmEl.classList.add('locked');
      const lc = $('mmLockCard'), li = $('mmLockImg'), ln = $('mmLockName'), lt = $('mmLockTag');
      if (lc && li && ln && MAPS[A.key]) {
        li.src = MAPS[A.key].img;
        ln.textContent = mapLabel(MAPS[A.key]);
        if (lt) lt.textContent = TR('mm_map_locked');
        lc.classList.add('on');
      }
      sfx('win'); buzz(35);
      setTimeout(() => { if (A.resolve) A.resolve(); }, 330);
    }
  } else if (!MM_CAR.locked) {
    MM_CAR.angle -= dt * 42;
  }
  MM_CAR.ring.style.transform = 'translateZ(-' + radius + 'px) rotateY(' + MM_CAR.angle.toFixed(2) + 'deg)';
}
function mmLockMap(key) {
  if (!MM_CAR.active) mmCarouselStart();
  const keys = MM_CAR.keys;
  const ti = Math.max(0, keys.indexOf(key));
  const step = 360 / Math.max(1, keys.length);
  MM_CAR.lockedKey = key;
  MM_CAR.locked = false;
  const targetMod = -(ti * step);
  const cur = MM_CAR.angle;
  let delta = ((targetMod - cur) % 360 + 360) % 360 - 360;
  const to = cur + delta - 360; // ~1 à 2 tours complets puis arrêt pile sur la map choisie
  return new Promise(resolve => {
    MM_CAR.anim = { key, ti, from: cur, to, t: 0, dur: 0.95, lastTick: -1, done: false, resolve };
  });
}

function resolveWarmupChar(raw, seedStr) {
  if (typeof raw === 'number' && Number.isInteger(raw) && raw >= 0 && raw < CHARS.length) return raw;
  if (typeof raw === 'string' && raw.trim()) {
    const s = raw.trim();
    if (/^\d+$/.test(s)) {
      const n = parseInt(s, 10);
      if (n >= 0 && n < CHARS.length) return n;
    }
    const low = s.toLowerCase();
    const byKey = CHARS.findIndex(c => String(c[1] || '').toLowerCase() === low || String(c[0] || '').toLowerCase() === low);
    if (byKey >= 0) return byKey;
  }
  let h = 0;
  const str = String(seedStr || 'zaki');
  for (let i = 0; i < str.length; i++) h = ((h * 31) + str.charCodeAt(i)) | 0;
  const idx = Math.abs(h) % Math.max(1, CHARS.length);
  return idx === myChar && CHARS.length > 1 ? (idx + 1) % CHARS.length : idx;
}
function loadCharClone(ci) {
  return new Promise(res => {
    const fb = () => res(bean(CHARS[ci][2]));
    if (!loader || !CHARS[ci]) return fb();
    const timer = setTimeout(fb, 12000);
    try {
      loader.load('models/' + CHARS[ci][1] + '.glb', g => {
        clearTimeout(timer);
        try { res(prepModel(g.scene, CHARS[ci][1])); } catch (e) { fb(); }
      }, undefined, () => { clearTimeout(timer); fb(); });
    } catch (e) { clearTimeout(timer); fb(); }
  });
}
function attachWarmupLook(wp) {
  const r = wp.r, ci = wp.ci;
  const swapLook = (node, owned) => {
    if (state !== 'warmup' || warmupPeers.get(wp.id) !== wp) return;
    if (r.look && r.look.parent) r.look.parent.remove(r.look);
    r.look = node;
    wp.ownedLook = !!owned;
    r.inner.add(node);
    node.position.set(0, 0, 0);
    node.rotation.set(0, 0, 0);
    node.scale.setScalar(1);
  };
  if (looks[ci] && !looks[ci].parent) {
    swapLook(looks[ci], false);
    return;
  }
  // Placeholder immédiat pendant le chargement / clonage du modèle 3D
  swapLook(bean(CHARS[ci][2]), true);
  if (looks[ci] && looks[ci].parent) {
    loadCharClone(ci).then(clone => swapLook(clone, true)).catch(() => {});
  } else {
    loadChar(ci).then(() => {
      if (state !== 'warmup' || warmupPeers.get(wp.id) !== wp) return;
      if (looks[ci] && !looks[ci].parent) swapLook(looks[ci], false);
      else loadCharClone(ci).then(clone => swapLook(clone, true)).catch(() => {});
    }).catch(() => {});
  }
}
function warmupSyncPeer(id, info) {
  if (state !== 'warmup' || !id || id === NET.id) return;
  const o = info || {};
  const cleanName = String(o.name || o.nm || 'Joueur').trim().slice(0, 16) || 'Joueur';
  const hasExplicitCi = o.ci != null && o.ci !== '';
  let wp = warmupPeers.get(id);
  if (wp) {
    if (cleanName && cleanName !== 'Joueur' && wp.name !== cleanName) {
      wp.name = cleanName;
      wp.r.name = cleanName;
      makeNameTag(wp.r, false);
    }
    if (hasExplicitCi) {
      const nextCi = resolveWarmupChar(o.ci, id);
      if (nextCi !== wp.ci) {
        wp.ci = nextCi;
        wp.r.ci = nextCi;
        attachWarmupLook(wp);
      }
    }
    if (o.moved && typeof o.x === 'number' && typeof o.y === 'number' && typeof o.z === 'number') {
      wp.tx = Math.max(-9.5, Math.min(9.5, o.x));
      wp.ty = Math.max(-4, Math.min(18, o.y));
      wp.tz = Math.max(-9.5, Math.min(9.5, o.z));
      if (typeof o.yaw === 'number') wp.tyaw = o.yaw;
      if (o.g != null) wp.tground = !!o.g;
      wp.hasMoved = true;
    }
    return wp;
  }
  const usedSlots = new Set();
  warmupPeers.forEach(p => usedSlots.add(p.slotIdx));
  let slotIdx = 0;
  while (usedSlots.has(slotIdx) && slotIdx < WARMUP_SLOTS.length) slotIdx++;
  const slot = WARMUP_SLOTS[slotIdx % WARMUP_SLOTS.length];
  const sx = slot[0] + (slotIdx >= WARMUP_SLOTS.length ? ((slotIdx % 3) - 1) * 0.7 : 0);
  const sz = slot[1] + (slotIdx >= WARMUP_SLOTS.length ? 0.7 : 0);
  const ci = resolveWarmupChar(hasExplicitCi ? o.ci : null, id);
  const r = mkRunner(ci, true);
  r.name = cleanName;
  r.pos.set(sx, 0.2, sz);
  r.vel.set(0, 0, 0);
  r.yaw = Math.atan2(-sx, 1.2 - sz);
  r.grounded = true;
  makeNameTag(r, false);
  wp = { id, ci, name: cleanName, r, slotIdx, spawnT: 0, tx: sx, ty: 0.2, tz: sz, tyaw: r.yaw, tground: true, hasMoved: false, ownedLook: false };
  if (o.moved && typeof o.x === 'number' && typeof o.y === 'number' && typeof o.z === 'number') {
    wp.tx = Math.max(-9.5, Math.min(9.5, o.x));
    wp.ty = Math.max(-4, Math.min(18, o.y));
    wp.tz = Math.max(-9.5, Math.min(9.5, o.z));
    if (typeof o.yaw === 'number') wp.tyaw = o.yaw;
    if (o.g != null) wp.tground = !!o.g;
    wp.hasMoved = true;
    r.pos.set(wp.tx, wp.ty, wp.tz);
    r.yaw = wp.tyaw;
  }
  r.mesh.position.copy(r.pos);
  r.mesh.rotation.y = r.yaw;
  r.mesh.scale.setScalar(0.01);
  warmupPeers.set(id, wp);
  attachWarmupLook(wp);
  burst(r.pos.x, r.pos.y + 0.65, r.pos.z, 10);
  return wp;
}
function warmupRemovePeer(id) {
  const wp = warmupPeers.get(id);
  if (!wp) return;
  disposeNameTag(wp.r);
  if (wp.r.look && wp.r.look.parent) wp.r.look.parent.remove(wp.r.look);
  scene.remove(wp.r.mesh);
  if (wp.r.mesh.userData.shadow) scene.remove(wp.r.mesh.userData.shadow);
  warmupPeers.delete(id);
}
function warmupClearPeers() {
  for (const id of Array.from(warmupPeers.keys())) warmupRemovePeer(id);
}
function warmupSyncPartyMembers() {
  if (state !== 'warmup') return;
  const zp = window.__zakiParty && window.__zakiParty.state;
  if (!zp || !zp.members || typeof zp.members.forEach !== 'function') return;
  zp.members.forEach(m => {
    if (!m || !m.id || m.id === zp.id) return;
    const pid = 'party_' + m.id;
    if (!warmupPeers.has(pid)) warmupSyncPeer(pid, { name: m.name, ci: m.avatar });
  });
}
function startWarmup() {
  UI.open(null); setShow([]); show('bg', false);
  show('mmBg', true);
  const vid = $('mmSkyVid');
  if (vid) { vid.style.display = ''; try { vid.currentTime = 0; const p = vid.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  scene.background = null;
  if (scene.fog) { scene.fog.near = 9999; scene.fog.far = 10000; }
  if (window.__sky) window.__sky.visible = false;
  if (typeof skyPano !== 'undefined' && skyPano) skyPano.visible = false;
  if (typeof clouds !== 'undefined' && clouds) clouds.visible = false;
  renderer.setClearColor(0x000000, 0);
  clearWorld();
  warmupRings = [];
  VIS = true;
  // Île flottante Zaki colorée (plateforme principale + anneau doré + 4 trampolines + plots parkour)
  discPlat(0, 0, 9.2, 0, 0x8a5cff);
  const topDisc = new T.Mesh(new T.CylinderGeometry(8.1, 8.1, 0.08, 40), PM(0xff7ac8, 70));
  topDisc.position.set(0, 0.01, 0); world.add(topDisc);
  const centerDisc = new T.Mesh(new T.CylinderGeometry(3.4, 3.4, 0.1, 32), PM(0xffd23f, 90));
  centerDisc.position.set(0, 0.02, 0); world.add(centerDisc);
  const rim = new T.Mesh(new T.TorusGeometry(9.2, 0.36, 12, 48), PM(0xffd23f, 100));
  rim.rotation.x = Math.PI / 2; rim.position.set(0, 0.06, 0); world.add(rim);
  const rock = new T.Mesh(new T.ConeGeometry(8.9, 5.2, 16), LM(0x522a99));
  rock.rotation.x = Math.PI; rock.position.set(0, -3.5, 0); world.add(rock);
  // 4 trampolines cardinaux pour rebondir haut pendant l'attente
  plat(-1.5, 1.5, -7.8, -5.2, 0.25, 0xff6fbf, { kind: 'pad' });
  plat(-1.5, 1.5, 5.2, 7.8, 0.25, 0x2ec4b6, { kind: 'pad' });
  plat(-7.8, -5.2, -1.5, 1.5, 0.25, 0xffd23f, { kind: 'pad' });
  plat(5.2, 7.8, -1.5, 1.5, 0.25, 0x3fb4ff, { kind: 'pad' });
  // 4 marches parkour colorées en diagonale
  [[4.5, 4.5, 0.9, 0xff9a2e], [-4.5, 4.5, 1.3, 0x6ce5ff], [-4.5, -4.5, 0.9, 0xff6fbf], [4.5, -4.5, 1.3, 0x7ef29d]].forEach(([x, z, h, c]) => {
    discPlat(x, z, 1.5, h, c);
  });
  // 2 anneaux lumineux flottants autour de l'île
  [0xffd23f, 0x6ce5ff].forEach((c, idx) => {
    const rg = new T.Mesh(new T.TorusGeometry(11.4 + idx * 1.1, 0.14, 10, 48), PM(c, 100));
    rg.rotation.x = Math.PI / 2 + (idx ? 0.18 : -0.15);
    rg.position.set(0, -0.6 + idx * 1.2, 0);
    world.add(rg);
    warmupRings.push(rg);
  });
  cp(0);
  // Joueur 3D avec son skin équipé
  warmupClearPeers();
  warmupSendT = 0; warmupLastSig = '';
  for (const r of runners) { disposeNameTag(r); if (r.look && r.look.parent) r.look.parent.remove(r.look); scene.remove(r.mesh); if (r.mesh.userData.shadow) scene.remove(r.mesh.userData.shadow); }
  runners.length = 0;
  me = mkRunner(myChar, false);
  me.name = pname; me.canPunch = hasPunch; me.sp = mySpecial || 'poing';
  me.pos.set(0, 0.2, 1.2); me.vel.set(0, 0, 0); me.yaw = 0; me.grounded = true;
  if (looks[myChar]) { attachLook(me); me.look.scale.setScalar(1); }
  else loadChar(myChar).then(() => { if (state === 'warmup' && me) { attachLook(me); me.look.scale.setScalar(1); } }).catch(() => {});
  runners.push(me); field = [me];
  MAP = WARMUP_MAP;
  state = 'warmup';
  camYaw = 0; camPitch = 0; camSnap = true;
  joy.x = 0; joy.y = 0; jumpQ = diveQ = slamQ = punchQ = false;
  document.body.classList.add('mm-warmup');
  show('bPunch', hasPunch); $('bPunch').textContent = SP(mySpecial).e; $('bPunch').setAttribute('aria-label', SP(mySpecial).n);
  show('playui', true); show('joy', true); show('bJump', true); show('bEmo', true); show('spec', false);
  applyControlsLayout();
  warmupSyncPartyMembers();
}
function stopWarmup() {
  mmPreloadStop();
  document.body.classList.remove('mm-warmup');
  show('mmBg', false);
  const vid = $('mmSkyVid');
  if (vid) { try { vid.pause(); } catch (e) {} vid.style.display = 'none'; }
  mmCarouselStop();
  joy.x = 0; joy.y = 0; jumpQ = diveQ = slamQ = punchQ = false;
  warmupClearPeers();
  warmupRings = [];
  if (window.__sky) window.__sky.visible = true;
  if (typeof clouds !== 'undefined' && clouds) clouds.visible = true;
  if (state === 'warmup') {
    show('playui', false);
    for (const r of runners) { disposeNameTag(r); if (r.look && r.look.parent) r.look.parent.remove(r.look); scene.remove(r.mesh); if (r.mesh.userData.shadow) scene.remove(r.mesh.userData.shadow); }
    runners.length = 0; field = []; me = null; MAP = null;
    clearWorld();
    state = 'lobby';
  }
}
function updateWarmup(dt) {
  updateWorld(dt);
  warmupRings.forEach((rg, i) => { rg.rotation.z += dt * (i ? -0.35 : 0.45); rg.position.y = (-0.5 + i * 1.1) + Math.sin(time * 1.8 + i * 2) * 0.25; });
  step(me, playerInput(), dt);
  if (me.pos.y < -5.5) { me.pos.set(0, 2.4, 0); me.vel.set(0, 0, 0); me.fallT = null; me.grounded = false; }
  const hs = Math.hypot(me.vel.x, me.vel.z);
  if (hs > 0.6 && me.stun <= 0 && me.dive <= 0) me.yaw = lerpAngle(me.yaw, Math.atan2(me.vel.x, me.vel.z), 1 - Math.exp(-12 * dt));
  me.mesh.position.copy(me.pos); me.mesh.rotation.y = me.yaw;
  const sh = me.mesh.userData.shadow;
  if (sh) {
    const gp = groundAt(me.pos.x, me.pos.z, me.pos.y + 0.05);
    sh.visible = !!gp && me.pos.y - gp.top < 8;
    if (gp) { sh.position.set(me.pos.x, gp.top + 0.03, me.pos.z); sh.scale.setScalar(Math.max(0.35, 1 - (me.pos.y - gp.top) * 0.12)); }
  }
  me.inner.rotation.x = (me.tackleT > 0 || (me.punch > 0 && me.sp === 'tacle')) ? -0.75 : me.dive > 0 ? 1.25 : 0;
  me.inner.rotation.z = me.stun > 0 ? Math.sin(time * 30) * 0.35 : 0;
  if (me.spinT > 0) { me.spinT -= dt; me.inner.rotation.y = (1 - Math.max(0, me.spinT)) * Math.PI * 4; } else me.inner.rotation.y = 0;
  me.inner.position.y = me.grounded && hs > 1 ? Math.abs(Math.sin(time * 14 + me.ph)) * 0.08 : 0;
  if (me.look) animLook(me.look, time * 13 + me.ph, me.grounded ? Math.min(1, hs / 5) * 0.9 : 0.35);
  spShow(me, dt);
  // Diffusion de la position locale sur la plate-forme d'échauffement aux autres joueurs
  const M = NET.mm;
  if (M && M.c) {
    warmupSendT -= dt;
    const moved = (Math.hypot(me.pos.x, me.pos.z - 1.2) > 0.25 || me.pos.y > 0.45) ? 1 : 0;
    const sig = me.pos.x.toFixed(1) + ',' + me.pos.y.toFixed(1) + ',' + me.pos.z.toFixed(1) + ',' + me.yaw.toFixed(1) + ',' + (me.grounded ? 1 : 0);
    if (warmupSendT <= 0 && (sig !== warmupLastSig || warmupSendT <= -0.35)) {
      warmupSendT = 0.1; warmupLastSig = sig;
      try {
        M.c.publish(M.topic || mmTopic(), JSON.stringify({
          t: 'wp', id: NET.id, ci: myChar, nm: pname,
          x: +me.pos.x.toFixed(2), y: +me.pos.y.toFixed(2), z: +me.pos.z.toFixed(2),
          yaw: +me.yaw.toFixed(2), g: me.grounded ? 1 : 0, mv: moved
        }));
      } catch (e) { }
    }
  }
  // Animation + interpolation des joueurs distants présents sur la plate-forme
  const kLerp = 1 - Math.exp(-12 * dt);
  warmupPeers.forEach(wp => {
    const r = wp.r;
    if (wp.spawnT < 1) {
      wp.spawnT = Math.min(1, wp.spawnT + dt / 0.42);
      const u = wp.spawnT;
      const s = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);
      r.mesh.scale.setScalar(Math.max(0.01, s));
    } else if (r.mesh.scale.x !== 1) {
      r.mesh.scale.setScalar(1);
    }
    const px = r.pos.x, pz = r.pos.z;
    r.pos.x += (wp.tx - r.pos.x) * kLerp;
    r.pos.y += (wp.ty - r.pos.y) * kLerp;
    r.pos.z += (wp.tz - r.pos.z) * kLerp;
    r.yaw = lerpAngle(r.yaw, wp.tyaw, kLerp);
    const whs = dt > 0.001 ? Math.hypot(r.pos.x - px, r.pos.z - pz) / dt : 0;
    const popHop = wp.spawnT < 1 ? Math.sin(wp.spawnT * Math.PI) * 0.42 : 0;
    r.mesh.position.set(r.pos.x, r.pos.y + popHop, r.pos.z);
    r.mesh.rotation.y = r.yaw;
    r.inner.position.y = wp.tground && whs > 0.8 ? Math.abs(Math.sin(time * 14 + r.ph)) * 0.08 : 0;
    if (r.look) animLook(r.look, time * 13 + r.ph, wp.tground ? (whs > 0.5 ? Math.min(1, whs / 5) * 0.9 : 0.06) : 0.35);
    const wsh = r.mesh.userData.shadow;
    if (wsh) {
      const wgp = groundAt(r.pos.x, r.pos.z, r.pos.y + 0.05);
      wsh.visible = !!wgp && r.pos.y - wgp.top < 8;
      if (wgp) {
        wsh.position.set(r.pos.x, wgp.top + 0.03, r.pos.z);
        wsh.scale.setScalar(Math.max(0.35, 1 - (r.pos.y - wgp.top) * 0.12) * Math.min(1, r.mesh.scale.x));
      }
    }
  });
  // Caméra 3e personne dégagée : perso au centre-bas, ciel Higgsfield + carrousel maps bien visibles en haut
  const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
  camT.set(me.pos.x * 0.65 - fx * 9.5, Math.max(4.8, me.pos.y + 4.8), me.pos.z - fz * 9.5);
  if (camSnap) { cam.position.copy(camT); camSnap = false; } else cam.position.lerp(camT, 1 - Math.exp(-8 * dt));
  look.set(me.pos.x * 0.75, Math.max(1.8, me.pos.y + 2.1), me.pos.z + 1.5);
  cam.lookAt(look);
  const pb = $('bPunch'), cd = Math.max(0, me.pcd);
  if (pb) { pb.dataset.cd = cd > 0 ? Math.ceil(cd) : ''; pb.style.setProperty('--p', (cd / 8 * 100) + '%'); }
}

function mmStart() {
  if (NET.mm) return;
  netLeave();
  const topic = mmTopic();
  const M = NET.mm = { peers: {}, t0: Date.now(), c: null, iv: 0, topic };
  startWarmup();
  mmCarouselStart();
  show('mmCancel', true);
  show('mm', true); mmUI(TR('mm_searching_long'));
  mmPreloadChars();
  if (typeof mqtt === 'undefined' || navigator.onLine === false) { setTimeout(() => { if (NET.mm === M) mmSolo(); }, 1200); return; }
  const handleMsg = o => {
    if (NET.mm !== M || !o || o.id === NET.id) return;
    if (o.t === 'hey' && typeof o.ts === 'number') {
      M.peers[o.id] = { ts: o.ts, seen: Date.now(), ci: o.ci, nm: o.nm };
      warmupSyncPeer(o.id, { ci: o.ci, name: o.nm, x: o.x, y: o.y, z: o.z, yaw: o.yaw, g: o.g, moved: !!o.mv });
      mmUI();
    } else if (o.t === 'wp' && o.id) {
      if (!M.peers[o.id]) M.peers[o.id] = { ts: Date.now(), seen: Date.now(), ci: o.ci, nm: o.nm };
      else { M.peers[o.id].seen = Date.now(); if (o.ci != null) M.peers[o.id].ci = o.ci; if (o.nm) M.peers[o.id].nm = o.nm; }
      warmupSyncPeer(o.id, { ci: o.ci, name: o.nm, x: o.x, y: o.y, z: o.z, yaw: o.yaw, g: o.g, moved: !!o.mv });
      mmUI();
    } else if (o.t === 'bye') {
      delete M.peers[o.id];
      warmupRemovePeer(o.id);
      mmUI();
    } else if (o.t === 'go' && Array.isArray(o.ids) && o.ids.includes(NET.id) && /^[A-Z]{4}$/.test(o.code)) {
      mmJoin(o.code, M.bi);
    } else if (o.t === 'go' && Array.isArray(o.ids)) {
      delete M.peers[o.id]; warmupRemovePeer(o.id);
      o.ids.forEach(id => { delete M.peers[id]; warmupRemovePeer(id); });
      mmUI();
    }
  };
  M.onMsg = handleMsg;
  const tick = () => {
    if (NET.mm !== M) return; const now = Date.now();
    for (const id in M.peers) if (now - M.peers[id].seen > 5000) { delete M.peers[id]; warmupRemovePeer(id); }
    const mv = me && (Math.hypot(me.pos.x, me.pos.z - 1.2) > 0.25 || me.pos.y > 0.45) ? 1 : 0;
    if (M.c) try {
      M.c.publish(topic, JSON.stringify({
        t: 'hey', id: NET.id, ts: M.t0, ci: myChar, nm: pname,
        x: me ? +me.pos.x.toFixed(2) : 0, y: me ? +me.pos.y.toFixed(2) : 0.2, z: me ? +me.pos.z.toFixed(2) : 1.2,
        yaw: me ? +me.yaw.toFixed(2) : 0, g: me && me.grounded ? 1 : 0, mv
      }));
    } catch (e) { }
    const g = [{ id: NET.id, ts: M.t0 }].concat(Object.keys(M.peers).map(id => ({ id, ts: M.peers[id].ts }))).sort((a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1));
    mmUI();
    // l'hôte = le joueur qui attend depuis le plus longtemps (même choix sur tous les téléphones)
    if (g[0].id === NET.id && (now - M.t0 >= MM_WAIT || g.length >= MM_MAX)) {
      if (g.length < 2) { mmSolo(); return; } // seul après 5 s : on lance tout de suite avec des bots
      const code = newCode(), ids = g.slice(1, MM_MAX).map(x => x.id);
      // le message « go » est renvoyé plusieurs fois : sur un relais public, un message unique peut se perdre
      const c = M.c, go = JSON.stringify({ t: 'go', id: NET.id, code, ids }); M.c = null;
      [0, 500, 1100, 1800, 2600].forEach(d => setTimeout(() => { try { c.publish(topic, go, { qos: 1 }); } catch (e) { } }, d));
      setTimeout(() => { try { c.end(); } catch (e) { } }, 3200);
      mmHost(code, ids, M.bi); return;
    }
    if (now - M.t0 > MM_WAIT + 6000) mmSolo(); // personne n'a lancé : on joue avec des bots
  };
  netConnect((c, bi) => { if (NET.mm !== M) { try { c.end(); } catch (e) { } return; } M.c = c; M.bi = bi | 0; tick(); }, {
    sub: topic, fail: () => { if (NET.mm === M) mmSolo(); },
    msg: handleMsg
  });
  M.iv = setInterval(tick, 1000);
}
function mmHost(code, ids, bi) {
  const expect = ids.length;
  mmStop(); mmUI0(TR('mm_found_host'));
  NET.role = 'host'; NET.code = code; NET.base = 'zakigame7/' + code + '/'; NET.mmGame = true; NET.mmIds = ids.slice();
  let go = false; const launch = () => { if (go || NET.role !== 'host') return; go = true; NET.onPeer = null; mmUI0(TR('mm_launching')); show('mmCancel', false); UI.open(null); startGame(true, undefined, true); };
  NET.onPeer = () => { mmRenderCount(1 + NET.peers.length); if (NET.peers.length >= expect) setTimeout(launch, 400); };
  netConnect(() => setTimeout(launch, 3000), { bi, fail: () => { NET.role = 'solo'; launch(); } });
}
function mmJoin(code, bi) {
  mmStop(); mmUI0(TR('mm_found_join'));
  NET.role = 'guest'; NET.code = code; NET.base = 'zakigame7/' + code + '/'; NET.mmGame = true;
  const knock = () => { if (NET.role !== 'guest' || NET.joined) return; netSend({ t: 'join', id: NET.id, ci: myChar, nm: pname, pu: hasPunch ? 1 : 0, sp: mySpecial, tr: myTrail }); setTimeout(knock, 1500); };
  netConnect(knock, { bi, fail: () => { netLeave(); mmSolo(); } });
  setTimeout(() => { if (NET.role === 'guest' && NET.code === code && !NET.busy && !runners.length) { netLeave(); mmSolo(); } }, 14000);
}
function mmUI0(t) { $('mmT').textContent = t; }
$('mmCancel').addEventListener('click', () => { sfx('tap'); mmStop(); netLeave(); stopWarmup(); show('mm', false); enterLobby(); });
$('onQuick').addEventListener('click', () => openPage('maps'));
function onNet(o) {
  if (NET.role === 'host') {
    const P = NET.peers.find(p => p.id === (o.id || 'old'));
    if (o.t === 'emo') { const r = P && runners.find(x => x.peer === P); if (r) { showEmote(r, o.e); netSend({ t: 'emo', i: runners.indexOf(r), e: o.e }); } }
    if (P) P.heard = Date.now();
    if (o.t === 'join') hostJoin(o, P);
    else if (o.t === 'bye' && P) dropPeer(P, true);
    else if (o.t === 'quit' && P) dropPeer(P, false);
    else if (o.t === 'ready' && P && !NET.inGame) { P.ready = !!o.ready; hostLobby(); }
    else if ((o.t === 'me' || o.t === 'ack') && P) {
      // on ignore ce qui vient d'une autre partie ou d'une manche déjà finie (sinon le perso se téléporte ou reste figé)
      if (o.g && o.g === NET.gid) { P.ag = o.g; if (o.rk != null) P.ar = o.rk; if (o.rs != null) P.ars = o.rs; }
      if (o.t === 'me' && P.inG && o.g === NET.gid && o.rk === NET.rk) { P.rst = o; if (o.tt) { const r = runners.find(x => x.peer === P); if (r) { clkAdd(P.clk || (P.clk = newClk()), o.tt); bufAdd(r, o.tt, o.x, o.y, o.z, o.yw); } } }
      if (o.t === 'ack' && !NET.inGame && o.rd != null && !!o.rd !== !!P.ready) { P.ready = !!o.rd; hostLobby(); } // « prêt » perdu en route : rattrapé
    }
    return;
  }
  if (NET.role !== 'guest') return;
  NET.hostHeard = Date.now();
  if (o.to && o.to !== NET.id) return; // message pour un autre joueur du salon
  if (o.t === 'hb' && NET.inGame && NET.gid && o.g !== NET.gid) { guestHome(); return; } // « retour » perdu : l'hôte n'est plus dans cette partie
  if (o.t === 'hb') { if (Array.isArray(o.l) && JSON.stringify(o.l) !== JSON.stringify(NET.lob)) netList(o.l); return; }
  if (o.t === 'kick' || o.t === 'close') { const ing = NET.inGame || state !== 'lobby'; toast(o.t === 'kick' ? 'Connexion perdue avec la partie' : 'L\'hôte a quitté'); netLeave(); if (ing) enterLobby(); return; }
  // messages d'une partie précédente (ou d'une partie où l'on n'est plus) : ignorés
  if ((o.t === 'round' || o.t === 's' || o.t === 'res' || o.t === 'roul' || o.t === 'count' || o.t === 'pl' || o.t === 'plx' || o.t === 'kb') && (!NET.inGame || (o.g && o.g !== NET.gid))) return;
  // partie rapide : l'invité éliminé reste à l'écran de fin, les manches suivantes sont acquittées mais ignorées. Salon d'amis : il regarde la suite (voir watchOn)
  if (NET.role === 'guest' && NET.elim) {
    if (o.t === 'round') { if (o.rk != null) NET.rk = o.rk; netAck(); return; }
    if (o.t === 'res') { if (o.rk != null) NET.resRk = o.rk; netAck(); return; }
    if (o.t === 'roul' || o.t === 'count' || o.t === 's' || o.t === 'pl' || o.t === 'plx' || o.t === 'kb') return;
  }
  if (o.t === 'emo' && runners[o.i] && runners[o.i] !== me) showEmote(runners[o.i], o.e);
  if (o.t === 'lob') { NET.lob = o.l; netList(o.l); }
  if (o.t === 'full') { if (NET.mmGame && !NET.inGame) { netLeave(); mmSolo(); return; } netStatus('Salon plein (24 joueurs max)'); return; }
  if (o.t === 'welcome') { NET.hostCi = o.ci; NET.hostTrail = o.tr || 'none'; if (!NET.joined) { NET.joined = true; NET.ready = false; netStatus('Connecté ! Attends le lancement…'); showParty(); } }
  else if (o.t === 'start') guestStart(o);
  else if (o.t === 'roul') { roundIdx = o.ri; stopWarmup(); show('mm', false); show('mmCancel', true); fadeTo(() => { show('result', false); roulette(o.key, o.ri, () => {}); }); }
  else if (o.t === 'round') guestRound(o);
  else if (o.t === 'count') { if (MAP && state === 'intro') { show('intro', false); show('fly', false); FLY = null; show('playui', true); state = 'count'; count = 3.2; } }
  else if (o.t === 's') { if (state !== 'result' && (o.rk == null || o.rk === NET.rk)) { NET.snap = o; NET.snapNew = true; clkAdd(NET.clk || (NET.clk = newClk()), o.tm); if (Array.isArray(o.r)) for (const a of o.r) if (runners[a[0]]) bufAdd(runners[a[0]], o.tm, a[1], a[2], a[3], a[4]); } }
  else if (o.t === 'pl' && world && Array.isArray(o.a) && Array.isArray(o.b)) peelAdd(o.a, o.b, o.k);
  else if (o.t === 'plx') { const q = peels.find(x => x.k === o.k); if (q) peelDel(q); }
  else if (o.t === 'kb') { if (me && !me.out) { me.vel.set(o.vx, o.vy, o.vz); me.stun = 0.75; me.grounded = false; me.inv = 0.3; } }
  else if (o.t === 'res') { if (MAP && runners.length && (o.rk == null || (o.rk === NET.rk && o.rk !== NET.resRk))) { NET.resRk = o.rk; const passed = o.p.map(i => runners[i]).filter(Boolean); if (!o.last && !passed.includes(me)) { NET.elim = !!NET.mmGame; NET.watch = watchOn(passed); } NET.snap = null; NET.snapNew = false; runners.forEach(r => { r.tgt = null; }); showResult(passed, o.last); netAck(); } }
  else if (o.t === 'home') guestHome();
}
// salon d'amis : l'invité éliminé regarde la suite tant qu'un ami est encore en course
function isFriend(r) { return !NET.mmGame && r !== me && (NET.role === 'host' ? !!r.remote : NET.role === 'guest' && runners.indexOf(r) >= 0 && runners.indexOf(r) < (NET.nh || 1)); }
function watchOn(passed) { return NET.role === 'guest' && passed.some(isFriend); }
function guestHome() {
  // partie rapide : chacun rentre chez soi, sans salon commun ; salon d'amis : on revient ensemble dans le salon
  if (NET.mmGame) { netLeave(); enterLobby(); return; }
  enterLobby(); if (!salonLive()) show('online', true); netStatus('L\'hôte prépare la suite…');
}
async function guestStart(o) {
  const idx = o.sl ? o.sl.indexOf(NET.id) + 1 : 1; if (idx < 1) return; // pas dans cette partie
  if (o.g && o.g === NET.gid) { netAck(); return; } // même partie renvoyée par l'hôte : déjà prise en compte
  NET.gid = o.g || ''; NET.elim = false; NET.watch = false; NET.nh = 1 + (o.sl ? o.sl.length : 1); NET.rk = -1; NET.resRk = -1; NET.pendingRound = null; NET.snap = null; netAck();
  const fromMM = !!NET.mmGame && !$('mm').classList.contains('hide');
  NET.joined = true; NET.inGame = true; NET.busy = true; tour = o.tour; NET.trs = o.trs || null; NET.sps = o.sps || null;
  if (fromMM) { mmUI0(TR('mm_launching')); show('mmCancel', false); } else { stopWarmup(); show('mm', false); }
  show('online', false); show('lobby', false); show('result', false); show('intro', false);
  if (fromMM && o.k0 && MAPS[o.k0]) {
    mmPreloadStop();
    const mapPrep = preloadMapGlb(MAPS[o.k0]);
    const meCi = o.ids[idx];
    const skinPrep = meCi != null && !isRealLook(looks[meCi]) ? loadChar(meCi).catch(() => {}) : Promise.resolve();
    await Promise.all([mmLockMap(o.k0), skinPrep]);
    void mapPrep;
    stopWarmup();
    show('mm', false); show('mmCancel', true);
    await prepRunners(o.ids, idx, true);
  } else {
    if (fromMM) stopWarmup();
    await prepRunners(o.ids, idx, fromMM);
    if (fromMM) { show('mm', false); show('mmCancel', true); }
  }
  runners[0].name = 'Hôte (' + CHARS[o.ids[0]][0] + ')';
  if (o.sl) o.sl.forEach((id, k) => { if (k + 1 !== idx) runners[k + 1].name = 'Joueur ' + (k + 2) + ' (' + CHARS[o.ids[k + 1]][0] + ')'; });
  if (o.nms) runners.forEach((r, i) => { if (o.nms[i]) r.name = String(o.nms[i]).slice(0, 18); });
  nameTags();
  NET.busy = false;
  if (NET.pendingRound) { const r = NET.pendingRound; NET.pendingRound = null; if (!r.g || r.g === NET.gid) guestRound(r); }
}
function guestRound(o) {
  if (o.rk != null && o.rk === NET.rk) { netAck(); return; } // manche déjà construite (renvoi de l'hôte)
  if (NET.busy || !runners.length) { NET.pendingRound = o; return; }
  if (o.rk != null) NET.rk = o.rk;
  mapKey = o.key; MAP = MAPS[o.key]; roundIdx = o.ri; target = o.tg; tour = o.tour;
  applyMode(o.key, !!o.fin);
  buildMap(MAP);
  if (FINAL && MAP.type !== 'final') { const fz = MAP.type === 'survival' ? 10 : (finishZ || 0) + 1, gp = groundAt(0, fz, 300); crownAt(0, (gp ? gp.top : 0) + (MAP.type === 'survival' ? 6 : 6.5), fz); }
  field = o.f.map(i => runners[i]).filter(Boolean); specR = null; specOn = false; show('spec', false); show('joy', true); show('bJump', true);
  qual = []; winner = null; clock = MAP.time; NET.snap = null;
  for (const r of runners) { const inF = field.includes(r); r.mesh.visible = inF; r.out = !inF; r.done = false; r.pos.set(0, -50, 0); r.tgt = null; r.buf = null; r.nx = null; r.ox = r.oz = 0; r.vel.set(0, 0, 0); r.cpi = 0; r.stun = 0; r.dive = 0; }
  NET.snapNew = false; NET.sendT = 0;
  introUI(field.length); netAck();
}
// un joueur quitte la partie : son perso continue en bot ; s'il quitte aussi le salon, on le retire
function dropPeer(P, gone) {
  const r = runners.find(x => x.peer === P);
  if (r && NET.inGame) { r.remote = false; r.peer = null; r.bot = true; r.skill = 0.82; r.react = 0.55; r.miss = false; r.miss2 = false; }
  P.inG = false; P.rst = null;
  if (gone) { if (state === 'warmup') warmupRemovePeer(P.id); NET.peers = NET.peers.filter(p => p !== P); if (!NET.inGame) hostLobby(); else if (NET.lob) NET.lob = NET.lob.filter(x => x[2] !== P.id); }
}
function netAck() { if (NET.role === 'guest') netSend({ t: 'ack', id: NET.id, g: NET.gid, rk: NET.rk, rs: NET.resRk, rd: NET.ready ? 1 : 0 }); }
// toutes les secondes : l'hôte renvoie ce qui n'a pas été reçu (relais publics = messages perdus), chacun vérifie que les autres sont toujours là
function netTick() {
  const now = Date.now(), susp = NET.tickAt && now - NET.tickAt > 4000; NET.tickAt = now;
  if (susp) { NET.hostHeard = now; NET.peers.forEach(p => { p.heard = now; }); } // le téléphone était en veille : on ne juge personne
  if (!NET.client || !NET.client.connected) return;
  if (NET.role === 'host') {
    netSend(NET.inGame || !NET.lob ? { t: 'hb', g: NET.inGame ? NET.gid : '' } : { t: 'hb', g: '', l: NET.lob }); // hors partie : la liste du salon est renvoyée en continu
    if (NET.inGame && NET.gid) {
      const ing = NET.peers.filter(p => p.inG);
      if (NET.lastStart && ing.some(p => p.ag !== NET.gid)) netSend(NET.lastStart);
      if (NET.lastRound && ing.some(p => p.ar !== NET.rk)) netSend(NET.lastRound);
      if (NET.lastRes && state === 'result' && ing.some(p => p.ars !== NET.lastRes.rk)) netSend(NET.lastRes);
    }
    for (const P of NET.peers.slice()) if (now - (P.heard || now) > (P.inG ? 15000 : 25000)) { netSend({ t: 'kick', to: P.id }); toast(P.name + ' a quitté'); dropPeer(P, true); }
  } else if (NET.role === 'guest') {
    if (NET.joined) netAck();
    if (NET.joined && now - NET.hostHeard > 20000) { const ing = NET.inGame || state !== 'lobby'; toast('L\'hôte ne répond plus'); netLeave(); if (ing) enterLobby(); }
  }
}
setInterval(netTick, 1000);
function remoteInput() {
  const o = NET.rin, s = NET.seen;
  const inp = { x: +o.x || 0, z: +o.z || 0, jump: o.j !== s.j, dive: o.d !== s.d, punch: o.p !== s.p };
  s.j = o.j; s.d = o.d; s.p = o.p;
  if (state !== 'play') { inp.x = 0; inp.z = 0; }
  return inp;
}
function hostSend(dt) {
  if (!NET.client || !runners.length || state === 'result') return;
  NET.sendT -= dt; if (NET.sendT > 0) return; NET.sendT = 1 / 20;
  const R = v => Math.round(v * 100) / 100;
  const o = { t: 's', g: NET.gid, rk: NET.rk, tm: Math.round(time * 1000) / 1000, st: state, ck: R(clock), q: qual.map(r => runners.indexOf(r)) };
  o.r = field.map(r => [runners.indexOf(r), R(r.pos.x), R(r.pos.y), R(r.pos.z), R(r.yaw), (r.stun > 0 ? 1 : 0) | (r.dive > 0 ? 2 : 0) | (r.punch > 0 ? 4 : 0) | (r.out ? 8 : 0) | (r.done ? 16 : 0) | (r.grounded ? 32 : 0), R(Math.hypot(r.vel.x, r.vel.z)), R(Math.max(0, r.pcd))]);
  o.b = balls.map(b => [R(b.m.position.x), R(b.m.position.y), R(b.m.position.z)]);
  if (hexes.length) o.hx = hexes.map(p => p.alive ? (p.t >= 0 ? 1 : 0) : 2).join('');
  netSend(o);
}
/* ---- en ligne : chaque téléphone calcule son propre perso (zéro latence), l'hôte gère le reste ---- */
function remoteApply(r, dt) {
  const P = r.peer, s = P && P.rst; if (!s || r.out) return;
  if (s.p !== P.seen.p) { P.seen.p = s.p; doPunch(r); }
  const bp = s.tt && P.clk ? bufAt(r, clkAt(P.clk, dt)) : null;
  if (bp) { r.pos.set(bp[0], bp[1], bp[2]); r.yaw = bp[3]; }
  else { const far = Math.hypot(s.x - r.pos.x, s.y - r.pos.y, s.z - r.pos.z) > 4, k = far ? 1 : 1 - Math.exp(-18 * dt); r.pos.x += (s.x - r.pos.x) * k; r.pos.y += (s.y - r.pos.y) * k; r.pos.z += (s.z - r.pos.z) * k; r.yaw = lerpAngle(r.yaw, s.yw, k); } // ancienne version du jeu en face
  r.vel.set(s.vx, s.vy, s.vz);
  r.grounded = !!(s.f & 1); r.dive = s.f & 2 ? 0.1 : 0; r.stun = s.f & 4 ? 0.1 : 0; r.cpi = Math.max(r.cpi, s.c | 0);
  r.pcd -= dt; r.punch -= dt; r.inv -= dt;
  if (r.tackleT > 0) { r.tackleT -= dt; tackleHits(r); }
  if (r.grounded) { const gp = groundAt(r.pos.x, r.pos.z, r.pos.y + 0.05); if (gp && gp.hex && !gp.disc && gp.t < 0) gp.t = 2.5; }
  if (MAP.type === 'survival' && r.pos.y < (MAP.deathY ? MAP.deathY() : -28)) { r.out = true; outList.push(r); r.mesh.visible = false; return; }
  if (state === 'play' && !r.done) {
    if (MAP.type === 'race' && r.pos.z > finishZ && r.pos.y > (MAP.finY != null && MAP.type0 === 'final' ? MAP.finY : MAP.ext ? MAP.ext.finTop - 1 : -1)) { r.done = true; qual.push(r); if (FINAL && !winner) { winner = r; crownOnHead(r); } }
    if (MAP.type === 'final' && crown && !winner && Math.hypot(r.pos.x - crown.x, r.pos.y + 0.7 - crown.y, r.pos.z - crown.z) < 1.4) { winner = r; r.done = true; qual = [r]; crownOnHead(r); toast(r.name + ' a la couronne'); }
  }
}
function guestLocal(dt) {
  if (!me || !field.includes(me) || me.out) return;
  if (state === 'play' || state === 'end') {
    let inp = state === 'play' ? playerInput() : { x: 0, z: 0 };
    if (me.done) inp = { x: 0, z: 0 };
    if (inp.punch) { NET.out.p++; inp.punch = false; if (me.canPunch && me.pcd <= 0 && me.stun <= 0) doPunch(me); }
    if (me.done && state === 'end') { inp.x = 0; inp.z = 0; }
    step(me, inp, dt);
    for (const o of field) { if (o === me || o.out) continue; const dx = me.pos.x - o.pos.x, dz = me.pos.z - o.pos.z, d = Math.hypot(dx, dz); if (d < 0.9 && d > 0.001 && Math.abs(me.pos.y - o.pos.y) < 1) { me.pos.x += dx / d * (0.9 - d); me.pos.z += dz / d * (0.9 - d); } }
    for (const s of sweepers) barSolid(s, me, true);
    const hs = Math.hypot(me.vel.x, me.vel.z); if (hs > 0.6 && me.stun <= 0 && me.dive <= 0) me.yaw = lerpAngle(me.yaw, Math.atan2(me.vel.x, me.vel.z), 1 - Math.exp(-12 * dt));
  } else { jumpQ = diveQ = punchQ = slamQ = false; }
  if (NET.client && state !== 'result') {
    NET.sendT -= dt;
    if (NET.sendT <= 0) {
      NET.sendT = 1 / 20; const R = v => Math.round(v * 100) / 100;
      netSend({ t: 'me', x: R(me.pos.x), y: R(me.pos.y), z: R(me.pos.z), vx: R(me.vel.x), vy: R(me.vel.y), vz: R(me.vel.z), yw: R(me.yaw), f: (me.grounded ? 1 : 0) | (me.dive > 0 ? 2 : 0) | (me.stun > 0 ? 4 : 0), c: me.cpi, p: NET.out.p, id: NET.id, g: NET.gid, rk: NET.rk, tt: Math.round(netNow() * 1000) / 1000 });
    }
  }
}
/* lecture fluide des positions reçues : on mesure l'irrégularité du réseau, puis on affiche les autres avec un petit retard constant, entre deux positions connues */
const netNow = () => performance.now() / 1000;
const newClk = () => ({ w: [], b: null, d: 0.1, last: 0 });
function clkAdd(c, tm) { // tm : heure de l'émetteur
  const e = netNow() - tm; if (c.b != null && Math.abs(e - c.b) > 1) { c.w.length = 0; c.b = null; }
  c.w.push(e); if (c.w.length > 50) c.w.shift();
  const q = c.w.slice().sort((x, y) => x - y), lo = q[Math.floor(q.length * 0.05)], hi = q[Math.floor(q.length * 0.94)];
  c.tb = lo; c.td = clamp(hi - lo + 0.065, 0.075, 0.26); if (c.b == null) { c.b = lo; c.d = c.td; }
}
function clkAt(c, dt) { // heure de l'émetteur à afficher maintenant (glisse doucement, jamais d'à-coup)
  const k = 1 - Math.exp(-1.6 * dt); c.b += (c.tb - c.b) * k; c.d += (c.td - c.d) * k; return netNow() - c.b - c.d;
}
function bufAdd(r, tm, x, y, z, yw) { const B = r.buf || (r.buf = []), l = B[B.length - 1]; if (l && (tm < l[0] - 1 || tm > l[0] + 2)) B.length = 0; else if (l && tm <= l[0]) return; B.push([tm, x, y, z, yw]); if (B.length > 24) B.shift(); }
const BP = [0, 0, 0, 0];
function bufAt(r, t) {
  const B = r.buf; if (!B || !B.length) return null;
  let i = B.length - 1; while (i > 0 && B[i][0] > t) i--;
  const a = B[i], b = B[i + 1];
  if (!b) { // rien de plus récent : on prolonge un court instant la même direction
    const p = B[i - 1], e = clamp(t - a[0], 0, 0.14), h = p ? a[0] - p[0] : 0, m = p && h > 0.01 && h < 0.4 && Math.hypot(a[1] - p[1], a[2] - p[2], a[3] - p[3]) < 3 ? e / h : 0;
    BP[0] = a[1] + (p ? (a[1] - p[1]) * m : 0); BP[1] = a[2]; BP[2] = a[3] + (p ? (a[3] - p[3]) * m : 0); BP[3] = a[4]; return BP;
  }
  const f = Math.hypot(b[1] - a[1], b[2] - a[2], b[3] - a[3]) > 4 ? 1 : clamp((t - a[0]) / Math.max(0.001, b[0] - a[0]), 0, 1); // téléportation : pas de glissade
  BP[0] = a[1] + (b[1] - a[1]) * f; BP[1] = a[2] + (b[2] - a[2]) * f; BP[2] = a[3] + (b[3] - a[3]) * f; BP[3] = lerpAngle(a[4], b[4], f); return BP;
}
function guestFrame(dt) {
  const o = NET.snap; if (!o) return;
  if (NET.snapNew) {
    NET.snapNew = false;
    // horloge douce : les obstacles avancent tout seuls, on se recale petit à petit sur l'hôte
    { const er = o.tm + 0.06 - time; if (Math.abs(er) > 1) { time = o.tm; NET.er = 0; } else if (state !== 'play') { time += er * 0.25; NET.er = 0; } else NET.er = (NET.er || 0) + (er - (NET.er || 0)) * 0.08; }
    clock = o.ck;
    if (o.st === 'play' && state === 'count' && count < 0.6) { state = 'play'; setTimeout(() => { if (state !== 'count') countEl.textContent = ''; }, 700); }
    if ((o.st === 'play' || o.st === 'count') && state === 'intro') { show('intro', false); show('fly', false); FLY = null; show('playui', true); state = o.st === 'play' ? 'play' : 'count'; count = o.st === 'play' ? 0 : 3.2; if (state === 'play') countEl.textContent = ''; }
    if (o.st === 'end' && (state === 'play' || state === 'count')) { state = 'end'; countEl.textContent = ''; }
    qual = o.q.map(i => runners[i]).filter(Boolean);
    if (MAP && FINAL && qual[0] && crown && !crown.head) crownOnHead(qual[0]);
    while (balls.length < o.b.length) balls.push(rollMesh());
    while (balls.length > o.b.length) { const b = balls.pop(); world.remove(b.m); }
    o.b.forEach((p, i) => { const q = balls[i].m.position, far = Math.hypot(p[0] - q.x, p[1] - q.y, p[2] - q.z) > 2.5, k = far ? 1 : 0.18; q.x += (p[0] - q.x) * k; q.y += (p[1] - q.y) * k; q.z += (p[2] - q.z) * k; });
    if (o.hx && o.hx.length === hexes.length) for (let i = 0; i < hexes.length; i++) {
      const p = hexes[i], c = o.hx[i];
      if (c === '1' && p.alive && p.t < 0) p.t = 1.5;
      if (c === '2' && p.alive) { p.alive = false; p.vy = 0; }
    }
    for (const a of o.r) {
      const r = runners[a[0]]; if (!r) continue;
      if (r === me) { if (r.pos.y < -40 || state === 'count' || state === 'intro') { r.pos.set(a[1], a[2], a[3]); r.yaw = a[4]; } if (a[5] & 16) r.done = true; if (a[5] & 8 && !r.out) { r.out = true; r.mesh.visible = false; } r.pcd = a[7]; if (a[5] & 4) r.punch = 0.1; continue; }
      r.tgt = a;
    }
  }
  if (state === 'play' && NET.er) { const m = 0.07 * dt, d = clamp(NET.er * 1.5 * dt, -m, m); time += d; NET.er -= d; } // les obstacles se recalent sans à-coup
  const rt = NET.clk ? clkAt(NET.clk, dt) : 0;
  for (const r of runners) {
    const a = r.tgt; if (!a || r === me) continue;
    const p = bufAt(r, rt); if (p) { // ox/oz : décalage laissé par une barre qui l'a poussé, résorbé en douceur
      if (r.nx != null && Math.hypot(p[0] - r.nx, p[2] - r.nz) > 3) r.ox = r.oz = 0; const f = Math.exp(-5 * dt); r.ox = (r.ox || 0) * f; r.oz = (r.oz || 0) * f; r.nx = p[0]; r.nz = p[2];
      r.pos.set(p[0] + r.ox, p[1], p[2] + r.oz); r.yaw = p[3]; }
    r.stun = a[5] & 1 ? 0.1 : 0; r.dive = a[5] & 2 ? 0.1 : 0; r.punch = a[5] & 4 ? 0.1 : 0; r.out = !!(a[5] & 8); r.done = !!(a[5] & 16); r.grounded = !!(a[5] & 32);
    r.vel.set(0, 0, a[6]); r.pcd = a[7]; r.mesh.visible = !r.out;
  }
  // objets qui roulent : ils continuent d'avancer entre deux nouvelles de l'hôte
  for (const b of balls) { if (MAP.roll === 'meteorite') { b.m.position.y -= 26 * dt; b.spin.rotation.y += 2 * dt; } else { b.m.position.z -= 7 * dt; b.spin.rotation.x -= 3.2 * dt; } }
}

/* ---------- Boucle ---------- */
const lerpAngle = (a, b, k) => { const d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * k; };
const camT = new T.Vector3(), look = new T.Vector3();
let last = performance.now();
function updateWorld(dt) {
  if (MAP && MAP.tick) MAP.tick(dt);
  for (const s of sweepers) { s.a = s.fn ? s.fn() : s.a0 + s.w * time; s.piv.rotation.y = s.a; }
  for (const b of blocks) {
    if (b.hitT > 0) { b.hitT -= dt; const k = Math.sin((0.45 - b.hitT) / 0.45 * Math.PI * 3) * Math.max(0, b.hitT) * 0.5; b.m.scale.set(1 + k, 1 - k, 1 + k); b.m.position.y = b.y * k; } else if (b.m.scale.y !== 1) { b.m.scale.set(1, 1, 1); b.m.position.y = 0; }
    if (b.laugh) { b.laughT -= dt; const t = 1.3 - b.laughT, k = t < 0.2 ? t / 0.2 * 1.2 : b.laughT < 0.25 ? Math.max(0, b.laughT / 0.25) : 1.1; b.laugh.scale.setScalar(1.2 * k); b.laugh.position.set(b.x, b.y + 3.1 + Math.sin(t * 8) * 0.08, b.z); if (b.laughT <= 0) { world.remove(b.laugh); b.laugh = null; } }
  }
  for (const b of blocks) { const nx = b.bx + b.amp * Math.sin(time * b.spd + b.ph); b.vx = (nx - b.x) / Math.max(dt, 1e-4); b.x = nx; if (b.hammer) { b.m.position.x = nx; b.m.rotation.z = -Math.cos(time * b.spd + b.ph) * 0.12; } else b.m.position.x = nx; }
  for (const p of movers) { const nx = p.bx + p.amp * Math.sin(time * p.spd + p.ph); p.vx = (nx - p.cx) / Math.max(dt, 1e-4); p.cx = nx; p.x0 = nx - p.hw; p.x1 = nx + p.hw; p.mesh.position.x = nx; }
  for (const b of blinks) { const on = starOn(b.gr), left = starLeft(b.gr); b.p.alive = on; b.mat.opacity = on ? 1 : 0.12; const fl = on && left < 0.7 && Math.floor(time * 14) % 2; b.m.scale.setScalar(on ? (fl ? 0.92 : 1) : 0.85); b.mat.emissiveIntensity = on ? (fl ? 0.3 : 1) : 0.2; }
  for (const p of plats) if (p.tramp) { p.squash = Math.max(0, (p.squash || 0) - dt * 4); const k = p.squash; p.tramp.scale.set(1 + k * 0.12, 1 - k * 0.45, 1 + k * 0.12); }
  for (const p of hexes) {
    if (p.alive && p.t >= 0) { if (NET.role !== 'guest') p.t -= dt; else p.t = Math.max(0.05, p.t - dt); p.mesh.material = PM(Math.floor(p.t * 20) % 2 ? 0xffffff : p.c, 50); p.mesh.position.x = p.cx + (Math.random() - 0.5) * 0.12; p.mesh.position.z = p.cz + (Math.random() - 0.5) * 0.12; if (p.t <= 0 && NET.role !== 'guest') { p.alive = false; p.vy = 0; } }
    else if (!p.alive && p.mesh.visible) { p.vy -= 20 * dt; p.mesh.position.y += p.vy * dt; if (p.mesh.position.y < -40) p.mesh.visible = false; }
  }
  if (crown && crown.fly) crownFly(dt);
  else if (crown && !crown.head) { crown.g.rotation.y += dt * 1.5; crown.g.position.y = crown.y + Math.sin(time * 2) * 0.15; }
  if (state === 'play' && NET.role !== 'guest') for (const s of spawners) { s.t -= dt; if (s.t <= 0) { s.t = s.every; const b = rollMesh(); b.m.position.set(s.x0 + Math.random() * (s.x1 - s.x0), s.top + 1, s.zs); b.ze = s.ze; balls.push(b); } }
  if (MAP && MAP.ballY) for (const b of balls) b.m.position.y = MAP.ballY(b.m.position.z) + 1; // boules qui suivent la pente
  if (state === 'play' && NET.role !== 'guest' && MAP.meteors) meteorTick(dt);
  if (NET.role !== 'guest') for (let i = balls.length - 1; i >= 0; i--) {
    const b = balls[i], m = b.m;
    if (b.hex) { // météorite qui tombe sur une case
      m.position.y -= 26 * dt; b.spin.rotation.y += 2 * dt; b.spin.rotation.x += 1.3 * dt;
      if (m.position.y <= b.hex.top + 1.1) { const p = b.hex; if (p.alive && p.t < 0) p.t = 0.45; burst(m.position.x, m.position.y, m.position.z, 14); if (me && m.position.distanceTo(me.pos) < 14) sfx('punch'); world.remove(m); balls.splice(i, 1); }
      continue;
    }
    m.position.z -= 7 * dt; b.spin.rotation.x -= 3.2 * dt; if (m.position.z < b.ze) { world.remove(m); balls.splice(i, 1); }
  }
}
let shN = 0, shT = 0;
function loop(now) {
  if (SET.fps === 30 && now - last < 30) { requestAnimationFrame(loop); return; }
  if (SET.showFps) { shN++; if (now - shT > 500) { const e = document.getElementById('fpsC'); if (e) e.textContent = Math.round(shN * 1000 / (now - shT)) + ' FPS'; shN = 0; shT = now; } }
  checkSize(); // l'iPhone change la taille de l'écran après coup (barre Safari, rotation) : on recale à chaque image
  const dtR = (now - last) / 1000; if (dtR > 0 && dtR < 0.5) autoRes(dtR);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt; waterFlow.value = time;
  mmCarouselTick(dt);
  if (EL && !UI.cur) { elimUpdate(dt); }
  else if (state === 'warmup' && me) { updateWarmup(dt); }
  else if (state === 'lobby') {
  } else if (MAP && me && UI.cur !== 'victory') {
    updateWorld(dt);
    if (state === 'count') {
      count -= dt; { const cv = count > 0.2 ? String(Math.ceil(count - 0.2)) : 'GO !'; if (countEl.textContent !== cv) { countEl.textContent = cv; countEl.classList.remove('pop'); void countEl.offsetWidth; countEl.classList.add('pop'); if (cv === 'GO !') sfx('win'); else sfx('tap'); } }
      if (count <= 0 && NET.role !== 'guest') { state = 'play'; setTimeout(() => { if (state !== 'count') countEl.textContent = ''; }, 700); }
    }
    if (NET.role === 'guest') { guestLocal(dt); guestFrame(dt); if (state === 'play' || state === 'end') for (const r of field) { for (const s of sweepers) barSolid(s, r, true); if (r !== me && r.nx != null) { r.ox = clamp(r.pos.x - r.nx, -3, 3); r.oz = clamp(r.pos.z - r.nz, -3, 3); } } } // l'affichage des autres (en léger retard réseau) ne passe pas non plus dans les barres
    else if (state === 'play' || state === 'end') {
      for (const r of field) { if (r.remote) remoteApply(r, dt); else step(r, r.bot ? botInput(r, dt) : (state === 'play' && !r.done ? playerInput() : (r === me && playerInput(), { x: 0, z: 0 })), dt); }
      for (let i = 0; i < field.length; i++) for (let j = i + 1; j < field.length; j++) {
        const a = field[i], b = field[j]; if (a.out || b.out) continue;
        const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz);
        if (d < 0.9 && d > 0.001 && Math.abs(a.pos.y - b.pos.y) < 1) { const o = (0.9 - d) / 2, nx = dx / d, nz = dz / d; a.pos.x -= nx * o; a.pos.z -= nz * o; b.pos.x += nx * o; b.pos.z += nz * o; }
      }
      for (const r of field) if (!r.remote) for (const s of sweepers) barSolid(s, r, true); // personne ne reste poussé dans une barre
    }
    if (state === 'play' && NET.role !== 'guest') {
      clock -= dt; botPush();
      const alive = field.filter(r => !r.out).length;
      const over = clock <= 0 || (FINAL && winner) || (MAP.type === 'race' && qual.length >= target) || (MAP.type === 'survival' && alive <= target) || (MAP.type === 'final' && winner);
      if (over) { clock = Math.max(0, clock); state = 'end'; endT = FINAL && winner ? 3.2 : 1.4; if (FINAL && !winner && MAP.type === 'survival') { const last1 = field.filter(r => !r.out)[0] || outList[outList.length - 1]; if (last1) { winner = last1; crownOnHead(last1); } } survivors = field.filter(r => !r.out); if (MAP.type === 'survival') for (let i = outList.length - 1; i >= 0 && survivors.length < target; i--) survivors.push(outList[i]); }
    }
    if (state === 'end' && NET.role !== 'guest') { endT -= dt; if (endT <= 0) finishRound(); }
    if (NET.role === 'host') hostSend(dt);
    for (const r of field) {
      const hs = Math.hypot(r.vel.x, r.vel.z);
      if (NET.role !== 'guest' && hs > 0.6 && r.stun <= 0 && r.dive <= 0) r.yaw = lerpAngle(r.yaw, Math.atan2(r.vel.x, r.vel.z), 1 - Math.exp(-12 * dt));
      r.mesh.position.copy(r.pos); r.mesh.rotation.y = r.yaw;
      { const sh = r.mesh.userData.shadow; if (sh) { const gp = r.mesh.visible && !r.out ? groundAt(r.pos.x, r.pos.z, r.pos.y + 0.05) : null; sh.visible = !!gp && r.pos.y - gp.top < 6; if (gp) { sh.position.set(r.pos.x, gp.top + 0.03, r.pos.z); const k = Math.max(0.35, 1 - (r.pos.y - gp.top) * 0.15); sh.scale.setScalar(k); } } }
      r.inner.rotation.x = (r.tackleT > 0 || (r.punch > 0 && r.sp === 'tacle')) ? -0.75 : r.dive > 0 ? 1.25 : 0;
      r.inner.rotation.z = r.stun > 0 ? Math.sin(time * 30) * 0.35 : 0;
      if (r.spinT > 0) { r.spinT -= dt; r.inner.rotation.y = (1 - Math.max(0, r.spinT)) * Math.PI * 4; } else r.inner.rotation.y = 0;
      r.inner.position.y = r.grounded && hs > 1 ? Math.abs(Math.sin(time * 14 + r.ph)) * 0.08 : 0;
      if (r.look) animLook(r.look, time * 13 + r.ph, r.grounded ? Math.min(1, hs / 5) * 0.9 : 0.35);
      if (MAP.slide) slidePose(r, dt);
      spShow(r, dt);
      if (r.arrow) r.arrow.position.y = 2.2 + Math.sin(time * 4) * 0.12;
    }
    const still = field.filter(r => r !== me && !r.out && !r.done);
    const spectating = !(field.includes(me) && !me.out && !(me.done && state === 'play'));
    let cs = me;
    if (spectating) {
      const nxt = pickSpec();
      if (nxt !== specR) { specR = nxt; camSnap = true; }
      cs = specR || me;
    }
    const showSpec = spectating && (state === 'play' || state === 'end' || (state === 'count' && !field.includes(me))) && still.length > 0;
    if (showSpec !== specOn) {
      specOn = showSpec; camSnap = true;
      if (showSpec) { camYaw = 0; camPitch = 0; }
      show('spec', showSpec); show('joy', !showSpec); show('bJump', !showSpec); show('bPunch', !showSpec && hasPunch); show('bEmo', !showSpec || true);
    }
    if (showSpec && cs) { const nm = 'Tu regardes : ' + cs.name; if ($('spName').textContent !== nm) $('spName').textContent = nm; }
    if (!(state === 'intro' && FLY)) {
      const snap = camSnap; camSnap = false;
      placeFollowCam(cs, dt, snap);
    }
    if (state === 'intro' && FLY) flyCam(dt);
    if (window.__freeCam) { const c = window.__freeCam; cam.position.set(c[0], c[1], c[2]); cam.lookAt(c[3], c[4], c[5]); if (c[6]) { cam.fov = c[6]; cam.updateProjectionMatrix(); } }
    refreshHq();
    const c = Math.ceil(Math.max(0, clock)); $('ht').textContent = `${Math.floor(c / 60)}:${String(c % 60).padStart(2, '0')}`;
    const pb = $('bPunch'), cd = Math.max(0, me.pcd);
    pb.dataset.cd = cd > 0 ? Math.ceil(cd) : ''; pb.style.setProperty('--p', (cd / 8 * 100) + '%');
  }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) toastEl.style.opacity = 0; }
  drawConfetti(dt);
  if (!UI.cur && world) livingUpdate(dt);
  if (UI.cur) { placeShow(); showTrailUpdate(dt); showSpecialUpdate(dt); renderer.render(showScene, showCam); } else renderer.render(scene, cam);
  requestAnimationFrame(loop);
}
enterLobby();
requestAnimationFrame(loop);

/* ---------- Compte : connexion Google / Facebook et sauvegarde en ligne (Firebase) ----------
   La configuration publique du projet Firebase est dans firebase-config.js (window.ZAKI_FIREBASE).
   Aucun mot de passe ni secret ici. Dans l'APK, un pont natif optionnel window.AndroidAuth est utilisé (voir AUTH.md). */
var CLOUD = { user: null, prov: '', ready: null, db: null, timer: 0, busy: false, manualAuth: false }; // var : utilisé par store.set dès le démarrage
var CLOUD_SKIP = /^zaki_(cloudT|cloudUid|authAsked|oauthState|pendingDelete|iapSeen|iapPending)$/;
function cloudOn() { return !!(window.ZAKI_FIREBASE && window.ZAKI_FIREBASE.apiKey); }
// ancienne appli Android sans pont natif : Google y refuse la connexion web, on ne la propose pas
function oldApk() { return /ZakiApp/.test(navigator.userAgent) && !(window.AndroidAuth && typeof window.AndroidAuth.signIn === 'function'); }
function loadJs(src) { return new Promise((ok, ko) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = () => ko(new Error(src)); document.head.appendChild(e); }); }
function cloudInit() {
  if (!cloudOn()) return Promise.reject(new Error('off'));
  if (CLOUD.ready) return CLOUD.ready;
  CLOUD.ready = loadJs('lib/firebase/firebase-app-compat.js').then(() => loadJs('lib/firebase/firebase-auth-compat.js')).then(() => loadJs('lib/firebase/firebase-firestore-compat.js')).then(() => {
    const fb = window.firebase; if (!fb.apps.length) fb.initializeApp(window.ZAKI_FIREBASE);
    CLOUD.db = fb.firestore();
    return new Promise(ok => { let first = true; fb.auth().onAuthStateChanged(u => { CLOUD.user = u; CLOUD.prov = u ? provName(u) : ''; if (first) { first = false; ok(fb); } else if (u) cloudSyncIn(!CLOUD.manualAuth); refreshCloudRow(); }); });
  });
  CLOUD.ready.catch(() => { CLOUD.ready = null; });
  return CLOUD.ready;
}
function provName(u) { const p = (u.providerData[0] || {}).providerId || ''; return p.includes('facebook') ? 'Facebook' : p.includes('google') ? 'Google' : p.includes('apple') ? 'Apple' : p === 'password' ? 'Compte Zaki (' + zakiIdLabel(u) + ')' : 'ton compte'; }
function nativeAuthBridge() {
  if (window.IOSAuth && typeof window.IOSAuth.signIn === 'function') return window.IOSAuth;
  const h = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosAuth;
  if (h && typeof h.postMessage === 'function') return { signIn(kind) { h.postMessage({ provider: String(kind || '') }); } };
  if (window.AndroidAuth && typeof window.AndroidAuth.signIn === 'function') return window.AndroidAuth;
  return null;
}
function showAppleLogin() { return !oldApk(); }
// Compte Zaki : un identifiant (ex. Ori30) devient <ori30>@id.zaki.jeu pour Firebase, un e-mail reste tel quel
const ZID_DOM = '@id.zaki.jeu';
function zakiIdLabel(u) { const e = (u && u.email) || ''; return e.endsWith(ZID_DOM) ? ((u.displayName) || e.slice(0, -ZID_DOM.length)) : e; }
function zakiIdNorm(raw) {
  const v = String(raw || '').trim();
  if (v.includes('@')) { if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return { err: 'Adresse e-mail invalide' }; return { email: v.toLowerCase(), isMail: true }; }
  if (v.length < 3) return { err: 'Identifiant trop court (3 caractères min.)' };
  if (v.length > 20) return { err: 'Identifiant trop long (20 caractères max.)' };
  if (!/^[A-Za-z0-9._-]+$/.test(v)) return { err: 'Identifiant : lettres, chiffres, point, tiret ou _ uniquement (sans espace)' };
  return { email: v.toLowerCase() + ZID_DOM, isMail: false, name: v };
}
function zakiAuthMsg(c) {
  const m = { 'auth/email-already-in-use': 'lg_err_inuse', 'auth/wrong-password': 'lg_err_wrong', 'auth/invalid-credential': 'lg_err_wrong', 'auth/invalid-login-credentials': 'lg_err_wrong', 'auth/user-not-found': 'lg_err_notfound', 'auth/weak-password': 'lg_err_weak', 'auth/invalid-email': 'lg_err_invalid', 'auth/too-many-requests': 'lg_err_many', 'auth/network-request-failed': 'lg_err_net', 'auth/operation-not-allowed': 'lg_err_disabled' };
  return TR(m[c] || 'lg_err_generic');
}
function zakiAccount(mode, raw, pass, setErr) {
  const n = zakiIdNorm(raw); if (n.err) return setErr(n.err), Promise.resolve(false);
  if (String(pass || '').length < 6) return setErr('Mot de passe trop court (6 caractères min.)'), Promise.resolve(false);
  if (!cloudOn()) return setErr('Connexion pas encore activée sur ce jeu'), Promise.resolve(false);
  setErr('');
  return cloudInit().then(fb => {
    const A = fb.auth();
    const go = mode === 'create' ? A.createUserWithEmailAndPassword(n.email, pass) : A.signInWithEmailAndPassword(n.email, pass);
    return go.then(cr => {
      const u = cr.user, nm = n.name || (u.displayName || '');
      const upd = (mode === 'create' && n.name) ? u.updateProfile({ displayName: n.name }).catch(() => { }) : Promise.resolve();
      return upd.then(() => {
        if (nm && (pname === 'Zak' || !store.get('name', '')) ) { pname = nm.slice(0, 14); store.set('name', pname); refreshLobby(); }
        CLOUD.manualAuth = true; CLOUD.user = u; CLOUD.prov = provName(u); closeLogin(); bonusOnce(); refreshCloudRow();
        if (store.get('pendingDelete', false)) { store.set('pendingDelete', false); deleteAccountNow(); return true; }
        return cloudSyncIn(false).then(() => true);
      });
    });
  }).catch(e => { setErr(zakiAuthMsg(e && e.code)); return false; });
}
function zakiForgot(raw, setErr, setOk) {
  const n = zakiIdNorm(raw);
  if (!String(raw || '').includes('@')) { setErr('Avec un identifiant sans e-mail, la réinitialisation n\'est pas possible : tape ton adresse e-mail'); return; }
  if (n.err) { setErr(n.err); return; }
  cloudInit().then(fb => fb.auth().sendPasswordResetEmail(n.email)).then(() => { setErr(''); setOk('E-mail de réinitialisation envoyé ✓'); }).catch(e => setErr(zakiAuthMsg(e && e.code)));
}
function refreshCloudRow() { if ($('setCloud')) renderSettings(); if ($('pfCloud')) renderProfile(); }
function localSnap() { const d = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('zaki_') && !CLOUD_SKIP.test(k)) d[k] = localStorage.getItem(k); } } catch (e) { } return d; }
function cloudDirty() {
  try { localStorage.setItem('zaki_cloudT', String(Date.now())); } catch (e) { }
  if (!CLOUD || !CLOUD.user || !CLOUD.db) return;
  clearTimeout(CLOUD.timer); CLOUD.timer = setTimeout(cloudSave, 4000);
}
function cloudSave() {
  if (!CLOUD.user || !CLOUD.db || CLOUD.busy || localStorage.getItem('zaki_cloudUid') !== CLOUD.user.uid) return Promise.resolve();
  const t = Number(localStorage.getItem('zaki_cloudT')) || Date.now();
  return CLOUD.db.collection('joueurs').doc(CLOUD.user.uid).set({ data: localSnap(), t, maj: new Date().toISOString() }, { merge: true }).catch(() => { });
}
function cloudLoad(cloud) {
  Object.keys(localSnap()).forEach(k => localStorage.removeItem(k));
  Object.entries(cloud.data).forEach(([k, v]) => { if (k.startsWith('zaki_') && !CLOUD_SKIP.test(k)) localStorage.setItem(k, v); });
  localStorage.setItem('zaki_cloudT', String(cloud.t)); localStorage.setItem('zaki_cloudUid', CLOUD.user.uid);
  toast('Progression retrouvée !'); setTimeout(() => location.reload(), 900);
}
const snapInfo = d => { const g = k => { try { return JSON.parse(d['zaki_' + k]); } catch (e) { return 0; } }; return 'Niv. ' + (Math.floor((g('xp') || 0) / 100) + 1) + ' · ' + (g('coins') || 0) + ' pièces · ' + (g('gems') || 0) + ' gemmes'; };
// à la connexion : sur un téléphone déjà relié, la sauvegarde la plus récente gagne ;
// sur un nouveau téléphone qui a déjà une partie en cours, le joueur choisit laquelle garder
function cloudSyncIn(silent = true) {
  if (!CLOUD.user || !CLOUD.db || CLOUD.busy) return Promise.resolve();
  const isSilent = silent !== false && !CLOUD.manualAuth;
  CLOUD.manualAuth = false;
  CLOUD.busy = true;
  const uid = CLOUD.user.uid;
  return CLOUD.db.collection('joueurs').doc(uid).get().then(doc => {
    const cloud = doc.exists ? doc.data() : null, linked = localStorage.getItem('zaki_cloudUid') === uid;
    const local = Number(localStorage.getItem('zaki_cloudT')) || 0;
    const done = (quiet) => { CLOUD.busy = false; localStorage.setItem('zaki_cloudUid', uid); return cloudSave().then(() => { if (!quiet) toast('Compte relié ✓'); }); };
    if (!cloud || !cloud.data) return done(isSilent);
    if (linked) { if (Number(cloud.t) > local) return cloudLoad(cloud); return done(isSilent); }
    const fresh = !store.get('games', 0) && !store.get('xp', 0);
    if (fresh) return cloudLoad(cloud);
    CLOUD.busy = false;
    panel('Quelle partie garder ?', b => {
      prow(b, 'En ligne : ' + snapInfo(cloud.data), pbtn('Garder', '', () => { show('panel', false); cloudLoad(cloud); }));
      prow(b, 'Ce téléphone : ' + snapInfo(localSnap()), pbtn('Garder', '', () => { show('panel', false); done(false); }));
    });
  }).catch(() => { CLOUD.busy = false; if (!isSilent) toast('Sauvegarde impossible pour le moment'); });
}
function cloudLogin(kind) {
  if (!cloudOn()) { toast('Connexion pas encore activée sur ce jeu'); return; }
  if (oldApk()) { toast('Mets à jour l\'appli Zaki pour te connecter'); return; }
  sfx('tap');
  CLOUD.manualAuth = true;
  cloudInit().then(fb => {
    const A = fb.auth();
    const native = nativeAuthBridge();
    if (native) { native.signIn(kind); return; } // appli Android / iOS : connexion native (pas de popup bloquée)
    if (kind === 'google' && useGoogleRedirect()) { googleRedirect(); return; } // appli web (écran d'accueil) : pas de fenêtre, on passe par une redirection
    let pr;
    if (kind === 'facebook') pr = new fb.auth.FacebookAuthProvider();
    else if (kind === 'apple') { pr = new fb.auth.OAuthProvider('apple.com'); pr.addScope('email'); pr.addScope('name'); }
    else pr = new fb.auth.GoogleAuthProvider();
    return A.signInWithPopup(pr).catch(e => { if (e && /popup/.test(e.code || '')) return A.signInWithRedirect(pr); throw e; })
      .then(() => { closeLogin(); bonusOnce(); });
  }).catch(e => { if (e && e.code === 'auth/popup-closed-by-user') return; toast('Connexion impossible, réessaie'); });
}
// réponse du pont natif Android / iOS : { provider: 'google'|'facebook'|'apple', idToken?, accessToken?, nonce? }
window.onZakiAuth = r => {
  CLOUD.manualAuth = true;
  cloudInit().then(fb => {
    let c;
    if (r.provider === 'facebook') c = fb.auth.FacebookAuthProvider.credential(r.accessToken);
    else if (r.provider === 'apple') {
      if (window.ZakiAppleRevoke) window.ZakiAppleRevoke.markSignInCode(r.authorizationCode || '');
      else if (r.authorizationCode) window.__zakiAppleCode = r.authorizationCode;
      const ap = new fb.auth.OAuthProvider('apple.com');
      c = ap.credential({ idToken: r.idToken, rawNonce: r.nonce || r.rawNonce });
    } else c = fb.auth.GoogleAuthProvider.credential(r.idToken || null, r.accessToken || null);
    return fb.auth().signInWithCredential(c).then(cred => {
      closeLogin(); bonusOnce();
      const pendingDel = store.get('pendingDelete', false);
      if (r.provider === 'apple' && window.ZakiAppleRevoke) {
        if (pendingDel && !r.authorizationCode) window.ZakiAppleRevoke.markReauthWithoutCode();
        else if (!pendingDel && r.authorizationCode) window.ZakiAppleRevoke.onSignIn((cred && cred.user) || fb.auth().currentUser, r.authorizationCode);
      }
      if (pendingDel) { store.set('pendingDelete', false); deleteAccountNow(); }
    });
  }).catch(() => toast('Connexion impossible, réessaie'));
};
window.onZakiAuthError = r => {
  const m = r && r.message;
  if (m === 'google-ios-client-manquant') { toast('Connexion Google iPhone pas encore configurée'); return; }
  if (!m || m === 'annulé' || m === 'cancelled' || m === 'canceled') { toast('Connexion annulée'); return; }
  toast(typeof TR === 'function' ? TR('lg_err_generic') : 'Connexion impossible, réessaie');
};
// appli web installée (écran d'accueil) ou appli intégrée : la fenêtre Google ne revient pas au jeu
function useGoogleRedirect() {
  const C = window.ZAKI_FIREBASE || {};
  if (!C.googleClientId || !C.googleRedirect) return false;
  return !!(navigator.standalone || (window.matchMedia && (matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches)));
}
function rnd() { const a = new Uint8Array(16); crypto.getRandomValues(a); return Array.from(a, x => x.toString(16).padStart(2, '0')).join(''); }
function googleRedirect() {
  const C = window.ZAKI_FIREBASE, st = rnd();
  try { localStorage.setItem('zaki_oauthState', st); } catch (e) { }
  const q = new URLSearchParams({ client_id: C.googleClientId, redirect_uri: C.googleRedirect, response_type: 'id_token', scope: 'openid email profile', nonce: rnd(), state: st, prompt: 'select_account' });
  location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + q.toString();
}
// retour de Google : #id_token=…&state=…
(function googleReturn() {
  if (!/[#&]id_token=/.test(location.hash) && !/[#&]error=/.test(location.hash)) return;
  window.__zakiOauthBack = true;
  const h = new URLSearchParams(location.hash.slice(1)), tok = h.get('id_token'), st = h.get('state');
  let ok = false; try { ok = !!st && st === localStorage.getItem('zaki_oauthState'); localStorage.removeItem('zaki_oauthState'); } catch (e) { }
  history.replaceState(null, '', location.pathname + location.search);
  if (!tok || !ok) { if (h.get('error')) setTimeout(() => toast('Connexion annulée'), 1500); return; }
  CLOUD.manualAuth = true;
  cloudInit().then(fb => fb.auth().signInWithCredential(fb.auth.GoogleAuthProvider.credential(tok)))
    .then(() => { closeLogin(); bonusOnce(); if (store.get('pendingDelete', false)) { store.set('pendingDelete', false); deleteAccountNow(); } })
    .catch(() => setTimeout(() => toast('Connexion impossible, réessaie'), 1500));
})();
function bonusOnce() { if (store.get('authBonus', false)) return; store.set('authBonus', true); gems += 50; store.set('gems', gems); refreshLobby(); toast('+50 gemmes offertes !'); }
function cloudPanel() {
  panel('Sauvegarde', b => {
    prow(b, 'Compte relié', pval(CLOUD.prov));
    prow(b, 'Sauvegarder maintenant', pbtn('Sauvegarder', '', () => cloudSave().then(() => toast('Sauvegardé ✓'))));
    prow(b, 'Se déconnecter', pbtn('Déconnexion', 'off', () => { cloudSave().then(() => window.firebase.auth().signOut()).then(() => { show('panel', false); toast('Déconnecté'); renderSettings(); }); }));
    prow(b, TR('del_row'), pbtn(TR('del_btn'), 'off', deleteAccountPanel));
  });
}
function wipeLocalAccount() {
  try { Object.keys(localStorage).filter(k => k.indexOf('zaki_') === 0).forEach(k => localStorage.removeItem(k)); } catch (e) { }
}
function deleteAccountPanel() {
  sfx('tap');
  if (!CLOUD.user) { toast(TR('del_need_login')); loginWindow(false); return; }
  panel(TR('del_title'), b => {
    const p = document.createElement('p'); p.textContent = TR('del_warn');
    p.style.cssText = 'margin:8px 0 12px;font:700 15px Nunito,sans-serif;color:#ffe9a8;text-align:left';
    b.appendChild(p);
    prow(b, TR('del_confirm_lbl'), pbtn(TR('del_btn'), 'off', () => deleteAccountNow()));
  });
}
// Révocation du jeton « Sign in with Apple » (demandée par Apple lors de la suppression du compte).
// Nécessite un petit serveur qui détient la clé Sign in with Apple (voir prep/apple-revoke/README.md).
// Tant que window.ZAKI_APPLE_REVOKE_URL n'est pas défini, rien n'est envoyé et la suppression continue comme avant.
function revokeAppleIfNeeded(u) {
  if (window.ZakiAppleRevoke && typeof window.ZakiAppleRevoke.revokeBeforeDelete === 'function') {
    return window.ZakiAppleRevoke.revokeBeforeDelete(u);
  }
  return Promise.resolve();
}
function deleteAccountNow() {
  if (!CLOUD.user || CLOUD.busy) return;
  CLOUD.busy = true;
  const uid = CLOUD.user.uid;
  cloudInit().then(fb => {
    const u = fb.auth().currentUser;
    if (!u) throw new Error('nouser');
    // 1. Révocation Sign in with Apple AVANT d'effacer la sauvegarde : en cas d'échec ou de reconnexion requise,
    // le joueur ne perd pas sa progression et peut réessayer.
    // 2. La sauvegarde en ligne est effacée AVANT le compte Firebase : sinon elle resterait en base sans propriétaire.
    const ref = CLOUD.db.collection('joueurs').doc(uid);
    const delSave = () => ref.delete().then(() => ref.get()).then(d => { if (d.exists) throw new Error('save-still-there'); });
    // 1b. Achats vérifiés par le serveur : effacés/anonymisés avant la sauvegarde (seulement si la vérification serveur est activée).
    const forgetPurchases = () => (window.ZakiPurchases && typeof window.ZakiPurchases.forgetBeforeDelete === 'function')
      ? window.ZakiPurchases.forgetBeforeDelete(u).catch(err => { const e = new Error('purchases-delete-failed'); e.code = 'zaki/purchases-delete-failed'; e.cause = err; throw e; })
      : Promise.resolve();
    return revokeAppleIfNeeded(u).then(forgetPurchases).then(() => delSave().catch(() => new Promise(ok => setTimeout(ok, 1200)).then(delSave)).catch(err => {
      const e = new Error('save-delete-failed'); e.code = 'zaki/save-delete-failed'; e.cause = err; throw e;
    })).then(() => u.delete());
  }).then(() => {
    CLOUD.busy = false; CLOUD.user = null; CLOUD.prov = '';
    wipeLocalAccount();
    show('panel', false);
    toast(TR('del_done'));
    setTimeout(() => location.reload(), 900);
  }).catch(e => {
    CLOUD.busy = false;
    if (e && (e.code === 'auth/requires-recent-login' || e.code === 'zaki/apple-reauth-required')) {
      store.set('pendingDelete', true);
      toast(TR('del_reauth'));
      loginWindow(false);
      return;
    }
    toast(TR('del_fail'));
  });
}
function closeLogin() { const w = $('loginWin'); if (w) w.remove(); }
function loginWindow(first) {
  if (window.__zakiTour && window.__zakiTour.active) window.__zakiTour.stop(false);
  closeLogin();
  const w = document.createElement('div'); w.id = 'loginWin'; w.className = 'loginwin';
  w.innerHTML = '<div class="lgbox lg2"><div class="lgcol lgleft"><div class="lggift">' + TR('lg_gift') + '</div><h2>' + TR('lg_title') + '</h2><p>' + TR('lg_desc') + '</p>'
    + (showAppleLogin() ? '<button type="button" class="lgb lga" id="lgApple"><span><i class="lgic lgaic"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M16.7 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.2-2.6-.1 0-2.4-.9-2.4-3.9zM14.6 6.3c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.4z"/></svg></i>' + TR('lg_apple') + '</span></button>' : '')
    + '<button type="button" class="lgb lgg" id="lgGoogle"><span><i class="lgic"><svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg></i>' + TR('lg_google') + '</span></button>'
    + '<button type="button" class="lgb lgf" id="lgFacebook"><span><i class="lgic lgfi">f</i>' + TR('lg_fb') + '</span></button>'
    + '<button type="button" class="lgb lgl" id="lgLater"><span>' + TR('lg_later') + '</span></button></div>'
    + '<div class="lgcol lgacc"><div class="lgacct">' + TR('lg_acc_title') + '</div><div class="lgseg"><button type="button" class="on" id="lgModeC">' + TR('lg_mode_create') + '</button><button type="button" id="lgModeS">' + TR('lg_mode_signin') + '</button></div>'
    + '<input id="lgId" type="text" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="' + TR('lg_id_ph') + '" aria-label="' + TR('lg_id_ph') + '">'
    + '<div class="lgpw"><input id="lgPw" type="password" autocomplete="new-password" maxlength="64" placeholder="' + TR('lg_pw_ph') + '" aria-label="' + TR('lg_pw_ph') + '"><button type="button" id="lgEye" aria-label="Toggle">👁</button></div>'
    + '<div class="lgerr" id="lgErr" role="alert"></div><button type="button" class="lgsub" id="lgSubmit"><span>' + TR('lg_mode_create') + '</span></button><button type="button" class="lgforgot hide" id="lgForgot">' + TR('lg_forgot') + '</button></div></div>';
  document.body.appendChild(w);
  if ($('lgApple')) $('lgApple').addEventListener('click', () => cloudLogin('apple'));
  $('lgGoogle').addEventListener('click', () => cloudLogin('google'));
  if (!(window.ZAKI_FIREBASE && window.ZAKI_FIREBASE.facebook)) $('lgFacebook').remove(); else
  $('lgFacebook').addEventListener('click', () => cloudLogin('facebook'));
  $('lgLater').addEventListener('click', () => { sfx('tap'); closeLogin(); });
  let mode = 'create';
  const err = $('lgErr'), setErr = t => { err.classList.remove('ok'); err.textContent = t || ''; }, setOk = t => { err.classList.add('ok'); err.textContent = t; };
  const setMode = m => { mode = m; $('lgModeC').classList.toggle('on', m === 'create'); $('lgModeS').classList.toggle('on', m !== 'create'); $('lgSubmit').firstChild.textContent = m === 'create' ? TR('lg_mode_create') : TR('lg_mode_signin'); $('lgForgot').classList.toggle('hide', m === 'create'); $('lgPw').setAttribute('autocomplete', m === 'create' ? 'new-password' : 'current-password'); setErr(''); };
  $('lgModeC').addEventListener('click', () => { sfx('tap'); setMode('create'); });
  $('lgModeS').addEventListener('click', () => { sfx('tap'); setMode('signin'); });
  $('lgEye').addEventListener('click', () => { const p = $('lgPw'), sh = p.type === 'password'; p.type = sh ? 'text' : 'password'; $('lgEye').classList.toggle('on', sh); $('lgEye').setAttribute('aria-label', sh ? 'Masquer le mot de passe' : 'Afficher le mot de passe'); });
  let busy = false;
  const submit = () => { if (busy) return; sfx('tap'); busy = true; $('lgSubmit').classList.add('busy'); zakiAccount(mode, $('lgId').value, $('lgPw').value, setErr).finally(() => { busy = false; const b = $('lgSubmit'); if (b) b.classList.remove('busy'); }); };
  $('lgSubmit').addEventListener('click', submit);
  $('lgPw').addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  $('lgForgot').addEventListener('click', () => { sfx('tap'); zakiForgot($('lgId').value, setErr, setOk); });
  if (first) store.set('authAsked', true);
}
document.addEventListener('visibilitychange', () => { if (document.hidden && CLOUD.user) { clearTimeout(CLOUD.timer); cloudSave(); } });
if (cloudOn()) {
  cloudInit().then(() => { if (CLOUD.user) cloudSyncIn(true); else if (!store.get('authAsked', false) && !oldApk() && !window.__zakiOauthBack) setTimeout(() => { if (!document.querySelector('.page:not(.hide)#lobby') || !localStorage.getItem('zaki_tour_done_v1') || (window.__zakiTour && window.__zakiTour.active)) return; loginWindow(true); }, 2500); }).catch(() => { });
}
if (window.__zakiI18n) {
  window.__zakiI18n.applyDom();
  window.__zakiI18n.onChange(() => {
    refreshLobby();
    if (UI.cur === 'settings') renderSettings();
    if (UI.cur === 'profile') renderProfile();
    if (UI.cur === 'online') {
      const v = $('onVer'), rm = window.__zakiI18n.getRegionMeta();
      if (v) v.innerHTML = '<span>' + TR('gr_version') + ' : ' + BUILD_VER + '</span><b>' + TR('gr_server') + ' : ' + rm.badge + '</b>';
    }
    if (UI.cur === 'chars') buildGrid();
    if (!$('panel').classList.contains('hide') && document.querySelector('#panel .pcard.qmodal')) openQuests();
    if ($('loginWin')) loginWindow(false);
    if (NET.mm) mmUI();
    if (typeof UI !== 'undefined' && UI.cur === 'maps') buildMaps();
    if (MAP) {
      if ($('hmap')) $('hmap').textContent = mapLabel(MAP);
      if ($('introName')) $('introName').textContent = mapLabel(MAP);
      if ($('introTag')) $('introTag').textContent = mapTagLabel(MAP);
      if ($('flyN')) $('flyN').textContent = mapLabel(MAP);
      if ($('introGoal')) $('introGoal').textContent = mapGoalText();
      if ($('flyG')) $('flyG').textContent = mapGoalText();
    }
  });
}
function playTogetherHost(rawCode) {
  if (!parent.online) { toast(TR('p_parent_blocked')); sfx('tap'); return false; }
  const code = String(rawCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || newCode();
  if (NET.role === 'host' && NET.code === code && salonLive()) { openPage('salon'); return true; }
  mmStop(); netLeave();
  NET.role = 'host'; NET.code = code; NET.base = 'zakigame7/' + code + '/';
  if ($('onCode')) $('onCode').textContent = code;
  netStatus('Connexion…');
  netConnect(() => { hostLobby(); showParty(); });
  openPage('salon');
  return true;
}
function playTogetherJoin(rawCode) {
  if (!parent.online) { toast(TR('p_parent_blocked')); sfx('tap'); return false; }
  const code = String(rawCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  if (!code) return false;
  if (NET.role === 'guest' && NET.code === code && salonLive()) { openPage('salon'); return true; }
  mmStop(); netLeave();
  NET.role = 'guest'; NET.code = code; NET.base = 'zakigame7/' + code + '/';
  if ($('onCode')) $('onCode').textContent = code;
  netStatus('Connexion…');
  netConnect(() => {
    const knock = () => {
      if (NET.role !== 'guest' || NET.code !== code || NET.joined) return;
      netSend({ t: 'join', id: NET.id, ci: myChar, nm: pname, pu: hasPunch ? 1 : 0, sp: mySpecial, tr: myTrail });
      setTimeout(knock, 1500);
    };
    knock();
  });
  openPage('salon');
  return true;
}
window.__zaki = { openLogin: () => loginWindow(false), openPage, renderProfile, playTogetherHost, playTogetherJoin, canPlayOnline: () => !!parent.online, get NET() { return NET; }, cloud: CLOUD, cloudSyncIn, setRegion: c => window.__zakiI18n && window.__zakiI18n.setRegion(c), getRegion: () => window.__zakiI18n ? window.__zakiI18n.getRegion() : 'intl', setLang: c => window.__zakiI18n && window.__zakiI18n.setLang(c), getLang: () => window.__zakiI18n ? window.__zakiI18n.getLang() : 'fr', getMmTopic: () => mmTopic(), toast, step, hitBuzz, buzz, get me() { return me; }, get sweepers() { return sweepers; }, get balls() { return balls; }, get blocks() { return blocks; }, groundAt, respawn, openControlsEditor, applyControlsLayout, applyPartyHudLayout, get controls() { return CTL; }, get set() { return SET; }, get world() { return world; }, get plats() { return plats; }, get runners() { return runners; }, stats() { return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }; }, nShow() { return showLooks.map(o => [o.k, o.look.position.x, o.look.position.y, o.look.scale.x, o.look.visible]); }, maskGen, voidScan(z0, z1) {
    const rc = new T.Raycaster(), objs = [], out = [];
    world.traverse(o => { if (o.isMesh && o.visible) { let p = o, isR = false; while (p) { if (runners.some(r => r.mesh === p)) { isR = true; break; } p = p.parent; } if (!isR) objs.push(o); } });
    for (let z = z0; z <= z1; z += 0.5) for (let x = -7; x <= 7; x += 0.5) {
      const gp = groundAt(x, z, 40); if (!gp || gp.mov) continue;
      rc.set(new T.Vector3(x, gp.top + 2.5, z), new T.Vector3(0, -1, 0)); rc.far = 3.4;
      if (!rc.intersectObjects(objs, false).some(h => Math.abs(h.point.y - gp.top) < 0.7)) out.push([x, z, Math.round(gp.top * 10) / 10, gp.hex ? 'disc' : gp.kind || 'plat', Math.round(gp.x0 * 10) / 10, Math.round(gp.x1 * 10) / 10, Math.round(gp.z0 * 10) / 10, Math.round(gp.z1 * 10) / 10]);
    }
    return out;
  }, walk(n) { for (let i = 0; i < n; i++) { time += 1 / 30; updateWorld(1 / 30); step(me, { x: 0, z: 1 }, 1 / 30); if (me.stun > 0.3) return i; } return -1; }, force(k) { FORCEK = k; }, probe(x, z) { const rc = new T.Raycaster(new T.Vector3(x, 30, z), new T.Vector3(0, -1, 0)); const objs = []; world.traverse(o => { if (o.isMesh && o.visible) objs.push(o); }); return rc.intersectObjects(objs, false).slice(0, 4).map(h => [Math.round(h.point.y * 100) / 100, h.object.name || h.object.material.type]); }, audit() {
    const rc = new T.Raycaster(), out = [], objs = [];
    world.traverse(o => { if (o.isMesh && o.visible) { let p = o, isR = false; while (p) { if (runners.some(r => r.mesh === p)) { isR = true; break; } p = p.parent; } if (!isR) objs.push(o); } });
    for (const p of plats) {
      if (p.mov || p.kind === 'pad' || (p.hex && !p.disc)) continue;
      if (p.hex) { p.x0 = p.cx - p.rad; p.x1 = p.cx + p.rad; p.z0 = p.cz - p.rad; p.z1 = p.cz + p.rad; }
      let miss = 0, tot = 0, mx0 = 1e9, mx1 = -1e9, mz0 = 1e9, mz1 = -1e9;
      for (let x = p.x0 + 0.25; x < p.x1; x += 0.5) for (let z = p.z0 + 0.25; z < p.z1; z += 0.5) {
        if (p.hex && (x - p.cx) ** 2 + (z - p.cz) ** 2 > p.rad * p.rad) continue;
        tot++; rc.set(new T.Vector3(x, p.top + 2.5, z), new T.Vector3(0, -1, 0)); rc.far = 3.3;
        const hs = rc.intersectObjects(objs, false);
        if (!hs.some(h => Math.abs(h.point.y - p.top) < 0.6)) { const kx = Math.round(x * 2) / 2; (p._mx = p._mx || {})[kx] = ((p._mx || {})[kx] || 0) + 1; miss++; mx0 = Math.min(mx0, x); mx1 = Math.max(mx1, x); mz0 = Math.min(mz0, z); mz1 = Math.max(mz1, z); }
      }
      if (miss / tot > 0.01) out.push({ x0: p.x0, x1: p.x1, z0: p.z0, z1: p.z1, top: p.top, pct: Math.round(miss / tot * 100), byX: p._mx, miss: [mx0, mx1, mz0, mz1].map(v => Math.round(v * 10) / 10) });
    }
    return out;
  }, endTest() { qual = field.filter((r, i) => i % 2 === 0 || r === me).slice(0, target); qual.forEach(r => { r.done = true; }); clock = 0.01; survivors = field.filter(r => !r.out); state = 'end'; endT = 0.05; }, flyT: () => FLY && FLY.t, pads: () => plats.filter(p => p.kind === 'pad').map(p => [p.x0, p.x1, p.z0, p.z1, p.top]), elT: () => EL && EL.t, trailN: () => [trailPool.length, trailPool.filter(p => p.life > 0).length, !!trailOf(me), state, trailT.toFixed(3)].join(','), ff(sec) { count = 0.01; state = 'play'; countEl.textContent = ''; for (let i = 0; i < sec * 30; i++) { time += 1 / 30; updateWorld(1 / 30); } }, openPage, celebrate: (...a) => celebrate(...a), get state() { return state; }, get NET() { return NET; }, get LOB() { return LOB; }, get pwN() { return PW_N; }, get field() { return field; }, get runners() { return runners; }, get lastPassed() { return dbgPassed; }, get qual() { return qual; }, get me() { return me; }, get clock() { return clock; }, get MAP() { return MAP; }, startGame, finishRound, beginCount, get winner() { return winner; }, get nextAction() { return nextAction; }, botInput, set meBot(v) { if (me) me.bot = v; }, setJoy(x, y) { joy.x = x; joy.y = y; }, jump() { jumpQ = true; }, finalRound(k) { tour = true; roundIdx = 2; setupRound(k); }, cpAudit() { const bad = []; cps.forEach((c, i) => { const xs = c.xs || [c.x0, (c.x0 + c.x1) / 2, c.x1]; xs.forEach(x => { const gr = groundAt(x, c.z + 1.2, (c.y || 0) + 2.5); if (!gr || Math.abs(gr.top - (c.y || 0)) > 1.5) bad.push([i, +x.toFixed(1), c.z, c.y || 0, gr ? +gr.top.toFixed(1) : null]); }); }); return { n: cps.length, bad }; }, get crown() { return crown; }, get hexes() { return hexes; }, get cam() { return cam; }, get finishZ() { return finishZ; }, bannerShow, showXpScreen, qAdd, questsToday, pickDailyQuests, questsReady, openQuests, QPOOL, get pendingQuests() { return pendingCompletedQuests.slice(); }, get coins() { return coins; }, get gems() { return gems; }, get passXp() { return passW().xp; }, mmCar: () => ({ active: MM_CAR.active, locked: MM_CAR.locked, lockedKey: MM_CAR.lockedKey, lockedAt: MM_CAR.lockedAt }), mmLockMap, mmInject: o => { if (NET.mm && NET.mm.onMsg) NET.mm.onMsg(o); }, warmupPeers: () => Array.from(warmupPeers.values()).map(wp => ({ id: wp.id, name: wp.name, ci: wp.ci, hasMesh: !!wp.r.mesh.parent, hasLook: !!wp.r.look, hasTag: !!wp.r.tag, x: +wp.r.pos.x.toFixed(2), y: +wp.r.pos.y.toFixed(2), z: +wp.r.pos.z.toFixed(2), scale: +wp.r.mesh.scale.x.toFixed(2) })), get mapKey() { return mapKey; } };
}
