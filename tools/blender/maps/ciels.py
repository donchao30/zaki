# Ciels des 5 nouvelles maps (image 2:1 tout autour du joueur).   python3 ciels.py dossier
import numpy as np, cv2, sys, math
W, H, hz = 4096, 2048, 1024; Y = np.arange(H, dtype=np.float32); OUT = sys.argv[1]
def grad(st):
    g = np.stack([np.interp(Y, [s[0] for s in st], [s[1][c] for s in st]) for c in (2, 1, 0)], 1); return np.repeat(g[:, None, :], W, 1).astype(np.uint8).copy()
def bgr(h): return (int(h[4:6], 16), int(h[2:4], 16), int(h[:2], 16))
def wrap(im, f, x, r):  # dessine aussi de l'autre côté du raccord
    f(im, x)
    if x < r: f(im, x + W)
    if x > W - r: f(im, x - W)
def nuage(im, x, y, s, c1, c2, plat=True):
    def d(im, x):
        m = np.zeros(im.shape[:2], np.uint8); B = [(-190, 0, 80), (-90, -60, 115), (40, -85, 135), (160, -35, 105), (250, 5, 70)]
        for dx, dy, r in B: cv2.circle(m, (int(x + dx * s), int(y + dy * s)), int(r * s), 255, -1, cv2.LINE_AA)
        if plat: m[min(H, int(y + 45 * s)):] = 0
        n = np.zeros_like(m)
        for dx, dy, r in B: cv2.circle(n, (int(x + (dx - 8) * s), int(y + (dy - 22) * s)), int(r * s * .86), 255, -1, cv2.LINE_AA)
        n = cv2.min(cv2.GaussianBlur(n, (0, 0), 7 * s + 1), m)
        x0, x1, y0, y1 = max(0, int(x - 300 * s)), min(W, int(x + 340 * s)), max(0, int(y - 240 * s)), min(H, int(y + 90 * s))
        if x1 <= x0 or y1 <= y0: return
        R = im[y0:y1, x0:x1].astype(np.float32); a = m[y0:y1, x0:x1, None] / 255.; b = n[y0:y1, x0:x1, None] / 255.; R = R * (1 - a) + np.array(c2) * a; R = R * (1 - b) + np.array(c1) * b; im[y0:y1, x0:x1] = R.astype(np.uint8)
    wrap(im, d, x, 340 * s)
def star(im, x, y, r, c, n=4, k=.22): p = np.array([(x + (r if i % 2 == 0 else r * k) * math.sin(i * math.pi / n), y - (r if i % 2 == 0 else r * k) * math.cos(i * math.pi / n)) for i in range(2 * n)]); cv2.fillPoly(im, [np.int32(p * 8)], c, cv2.LINE_AA, 3)
def lueur(im, g, s=10, k=1.): b = cv2.GaussianBlur(cv2.resize(g, (W // 4, H // 4), interpolation=cv2.INTER_AREA), (0, 0), s); return cv2.add(im, cv2.convertScaleAbs(cv2.resize(b, (W, H)), alpha=k))
def fini(n, im): o = cv2.resize(im, (2048, 1024), interpolation=cv2.INTER_AREA); cv2.imwrite(f'{OUT}/{n}.jpg', o, [cv2.IMWRITE_JPEG_QUALITY, 85]); b, g, r = o[514].mean(0); print(n, "0x%02x%02x%02x" % (int(r), int(g), int(b)))
Z = sys.argv[2] if len(sys.argv) > 2 else 'tgrdf'
def mer(im, R, A, B):  # mer de nuages
    for k in range(5):
        for i in range(16): nuage(im, int(i * 256 + R.integers(-90, 90) + k * 100), 1090 + k * 170, 1.0 + k * .45, bgr(A[k]), bgr(B[k]))
if 't' in Z:  # Tournicotron : coucher de soleil violet et doré
    R = np.random.default_rng(2); im = grad([(0, (92, 70, 214)), (420, (166, 110, 232)), (760, (255, 164, 206)), (1000, (255, 226, 168)), (1080, (255, 214, 190)), (1500, (214, 170, 240)), (2047, (140, 110, 220))])
    g = np.zeros_like(im); cv2.circle(g, (1000, 800), 330, (120, 180, 210), -1); im = lueur(im, g, 60); cv2.circle(im, (1000, 800), 165, bgr('fff2c0'), -1, cv2.LINE_AA)
    for i in range(26): nuage(im, int(R.integers(0, W)), 620 + 60 * (i % 7), .45 + .5 * R.random(), bgr('fff4ea'), bgr('f0b4dc'))
    mer(im, R, ('fff4d8', 'ffe9c8', 'ffdcc0', 'ffcabc', 'f6b4c4'), ('ffcf9a', 'ffbc98', 'f8a6a4', 'e890b4', 'cc7cc4')); fini('tourni', im)
if 'g' in Z:  # Glouglouville : salle de bain toute bleue
    R = np.random.default_rng(5); im = np.zeros((H, W, 3), np.uint8); T = 256
    for j in range(H // T + 1):
        for i in range(W // T): c = bgr('bfe2ff') if j * T < 740 else bgr('9ad4fb') if j * T < 1300 else bgr('62bdf2'); v = R.uniform(.98, 1.015); c = tuple(int(min(255, k * v)) for k in c); cv2.rectangle(im, (i * T, j * T), (i * T + T, j * T + T), c, -1); cv2.rectangle(im, (i * T, j * T), (i * T + T, j * T + T), tuple(int(min(255, k * 1.09 + 6)) for k in c), 6, cv2.LINE_AA)
    cv2.rectangle(im, (0, 742), (W, 796), bgr('7440e6'), -1); cv2.rectangle(im, (0, 742), (W, 750), bgr('ffc02a'), -1); cv2.rectangle(im, (0, 788), (W, 796), bgr('ffc02a'), -1)
    for cx in (560, 1920, 3280): cv2.circle(im, (cx, 420), 236, bgr('ffc02a'), -1, cv2.LINE_AA); cv2.circle(im, (cx, 420), 204, bgr('dff2ff'), -1, cv2.LINE_AA); nuage(im, cx - 20, 470, .5, (255, 255, 255), bgr('c4e2ff')); cv2.line(im, (cx, 220), (cx, 620), bgr('ffc02a'), 18); cv2.line(im, (cx - 200, 420), (cx + 200, 420), bgr('ffc02a'), 18)
    for k in range(4):
        for i in range(26): wrap(im, lambda im, x, k=k, i=i: cv2.circle(im, (x, 1330 + k * 170 + int(30 * math.sin(i * 2.1))), 150 + k * 20, (bgr('ffffff'), bgr('f2f9ff'), bgr('dff0ff'), bgr('c6e4fd'))[k], -1, cv2.LINE_AA), int(i * 158 + k * 70) % W, 250)
    fini('glou', im)
if 'r' in Z:  # Ronflopolis : nuit lavande
    R = np.random.default_rng(6); im = grad([(0, (44, 26, 120)), (500, (84, 56, 186)), (860, (146, 112, 236)), (1010, (206, 182, 255)), (1100, (206, 190, 255)), (1500, (160, 138, 236)), (2047, (104, 84, 198))]); g = np.zeros_like(im)
    for _ in range(700): x, y = int(R.integers(0, W)), int(820 * R.random() ** .9); v = int(R.integers(150, 255)); cv2.circle(im, (x, y), int(R.integers(1, 4)), (v, v, v), -1, cv2.LINE_AA)
    for _ in range(40): x, y, r = int(R.integers(40, W - 40)), int(R.integers(60, 760)), int(R.integers(14, 34)); star(im, x, y, r, bgr('ffdc78'), 5, .45); cv2.circle(g, (x, y), r, (50, 110, 130), -1)
    im = lueur(im, g, 9)
    for i in range(20): nuage(im, int(R.integers(0, W)), 700 + 45 * (i % 7), .45 + .5 * R.random(), bgr('d8caff'), bgr('a48cec'))
    mer(im, R, ('fbf8ff', 'eee6ff', 'dccfff', 'c6b4fc', 'ae9af2'), ('ccb8fa', 'b6a0f6', 'a08af0', '8c74e2', '7a62d2')); fini('ronf', im)
if 'd' in Z:  # Gribouillistan : ciel bleu dessiné au crayon, nuages de papier
    R = np.random.default_rng(9); im = grad([(0, (78, 164, 255)), (600, (134, 200, 255)), (1000, (206, 234, 255)), (1100, (214, 236, 255)), (1500, (150, 206, 255)), (2047, (84, 160, 246))])
    def crai(P, c, w=9): P = np.array(P, np.float32); P = P + R.normal(0, 2.2, P.shape); cv2.polylines(im, [np.int32(P * 8)], False, c, w, cv2.LINE_AA, 3)
    v = im.copy()
    for x in range(0, W, 128): cv2.line(v, (x, 0), (x, H), (255, 255, 255), 4, cv2.LINE_AA)
    for y in range(0, H, 128): cv2.line(v, (0, y), (W, y), (255, 255, 255), 4, cv2.LINE_AA)
    im = cv2.addWeighted(im, .72, v, .28, 0)
    sx, sy = 2050, 330; cv2.circle(im, (sx, sy), 125, bgr('ffd24a'), -1, cv2.LINE_AA); crai([(sx + 128 * math.cos(a), sy + 128 * math.sin(a)) for a in np.linspace(0, 13, 60)], bgr('ffb01a'), 11)
    for a in np.linspace(0, 2 * math.pi, 15)[:-1]: crai([(sx + 165 * math.cos(a), sy + 165 * math.sin(a)), (sx + 230 * math.cos(a), sy + 230 * math.sin(a))], bgr('ffb01a'), 14)
    for i, (x, y, s) in enumerate(((300, 470, 1.1), (1050, 680, .8), (1500, 380, .9), (2650, 640, 1), (3300, 420, 1.1), (3850, 720, .8))): nuage(im, x, y, s, (255, 255, 255), bgr('dcecff'))
    mer(im, R, ('ffffff', 'eef7ff', 'd8edff', 'bfe0ff', 'a2d0ff'), ('b8dcff', 'a2d0ff', '86c0fc', '68acf6', '4c98f0')); fini('grib', im)
if 'f' in Z:  # Flipperator : nuit violette, étoiles dorées
    R = np.random.default_rng(12); im = grad([(0, (26, 14, 84)), (600, (54, 28, 150)), (960, (108, 62, 220)), (1024, (176, 120, 255)), (1030, (52, 28, 140)), (2047, (22, 12, 72))]); g = np.zeros_like(im)
    for _ in range(700): x, y = int(R.integers(0, W)), int(R.integers(0, 1000)); v = int(R.integers(110, 255)); cv2.circle(im, (x, y), int(R.integers(1, 4)), (v, v, v), -1, cv2.LINE_AA)
    for k in range(1, 18): y = int(hz + 1024 * (k / 18) ** 2.1); cv2.line(im, (0, y), (W, y), bgr('6a48d8'), 3, cv2.LINE_AA)
    for i in range(40): x = int(i * W / 40); cv2.line(im, (x, hz), (x, H), bgr('6a48d8'), 3, cv2.LINE_AA)
    cv2.line(im, (0, hz), (W, hz), bgr('ffc8f0'), 8); cv2.line(g, (0, hz), (W, hz), (200, 90, 170), 30)
    for i in range(13):
        x, y, r = int(i * W / 13 + R.integers(-60, 60)) % W, int(R.integers(160, 820)), int(R.integers(34, 78)); star(im, x, y, r, bgr('ffcf4a'), 5, .46); star(g, x, y, r, (30, 110, 140), 5, .46)
    im = lueur(im, g, 8, .9); fini('flip', im)
