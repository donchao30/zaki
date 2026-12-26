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
# --- Tournicotron : mer de nuages dorés
R = np.random.default_rng(2); im = grad([(0, (74, 88, 168)), (420, (190, 120, 170)), (760, (255, 168, 120)), (1000, (255, 214, 140)), (1080, (255, 196, 130)), (1500, (240, 138, 110)), (2047, (170, 84, 110))])
g = np.zeros_like(im); cv2.circle(g, (1000, 800), 330, (110, 170, 210), -1); im = lueur(im, g, 60); cv2.circle(im, (1000, 800), 165, bgr('fff2c0'), -1, cv2.LINE_AA)
for i in range(34): y = 640 + 60 * (i % 7); nuage(im, int(R.integers(0, W)), y, .5 + .5 * R.random(), bgr('fff0d0'), bgr('f6a890'))
for k in range(5):
    for i in range(16): nuage(im, int(i * 256 + R.integers(-90, 90) + k * 100), 1090 + k * 170, 1.0 + k * .45, (bgr('ffe6c0'), bgr('ffd8b4'), bgr('ffc8a8'), bgr('f8b0a0'), bgr('e89a9a'))[k], (bgr('f0a080'), bgr('e89080'), bgr('d87c80'), bgr('c06a80'), bgr('a85a78'))[k])
fini('tourni', im)
# --- Glouglouville : grande salle de bain carrelée
im = np.zeros((H, W, 3), np.uint8); T = 128
for j in range(H // T + 1):
    for i in range(W // T): 
        c = bgr('ffc4d4') if j * T < 740 else bgr('9fe6dc') if j * T < 1300 else bgr('58c8dc'); v = R.uniform(.965, 1.02); c = tuple(int(min(255, k * v)) for k in c); cv2.rectangle(im, (i * T, j * T), (i * T + T, j * T + T), c, -1); cv2.rectangle(im, (i * T + 12, j * T + 12), (i * T + T - 26, j * T + 22), tuple(int(min(255, k * 1.12 + 8)) for k in c), -1, cv2.LINE_AA); cv2.rectangle(im, (i * T, j * T), (i * T + T, j * T + T), (255, 250, 250), 7, cv2.LINE_AA)
cv2.rectangle(im, (0, 742), (W, 792), bgr('ffffff'), -1); [cv2.circle(im, (x, 767), 15, bgr('ff8ab4') if (x // 64) % 2 else bgr('ffd24a'), -1, cv2.LINE_AA) for x in range(32, W, 64)]
for cx in (560, 2600):  # fenêtre ronde et miroir
    cv2.circle(im, (cx, 440), 236, bgr('ffffff'), -1, cv2.LINE_AA); cv2.circle(im, (cx, 440), 204, bgr('aee4ff'), -1, cv2.LINE_AA); nuage(im, cx - 20, 490, .5, (255, 255, 255), bgr('d8f0ff')); cv2.line(im, (cx, 240), (cx, 640), (255, 255, 255), 20); cv2.line(im, (cx - 200, 440), (cx + 200, 440), (255, 255, 255), 20)
for cx in (1580, 3560):  # étagère, serviette, flacons
    cv2.rectangle(im, (cx - 330, 600), (cx + 330, 632), bgr('ffffff'), -1)
    for i, c in enumerate(('ff8ab4', '46c8c0', 'ffd24a', 'b08aff', '6ab8ff')): x = cx - 260 + i * 130; h = 110 + 60 * (i % 3); cv2.rectangle(im, (x - 40, 600 - h), (x + 40, 598), bgr(c), -1, cv2.LINE_AA); cv2.rectangle(im, (x - 18, 600 - h - 38), (x + 18, 600 - h), (255, 255, 255), -1)
for k in range(4):
    for i in range(26): wrap(im, lambda im, x, k=k, i=i: cv2.circle(im, (x, 1330 + k * 170 + int(30 * math.sin(i * 2.1))), 150 + k * 20, (bgr('ffffff'), bgr('eefcff'), bgr('d8f6fc'), bgr('bceef8'))[k], -1, cv2.LINE_AA), int(i * 158 + k * 70) % W, 250)
fini('glou', im)
# --- Ronflopolis : ciel lavande et mer de nuages menthe
R = np.random.default_rng(6); im = grad([(0, (44, 30, 104)), (500, (86, 62, 168)), (860, (160, 128, 220)), (1010, (236, 190, 236)), (1100, (226, 200, 244)), (1500, (170, 150, 226)), (2047, (110, 96, 186))]); g = np.zeros_like(im)
for _ in range(700): x, y = int(R.integers(0, W)), int(820 * R.random() ** .9); v = int(R.integers(150, 255)); cv2.circle(im, (x, y), int(R.integers(1, 4)), (v, v, v), -1, cv2.LINE_AA)
for _ in range(60): x, y, r = int(R.integers(40, W - 40)), int(R.integers(60, 780)), int(R.integers(14, 34)); star(im, x, y, r, bgr('ffeaa0'), 5, .45); cv2.circle(g, (x, y), r, (70, 120, 130), -1)
im = lueur(im, g, 9)
for i in range(26): nuage(im, int(R.integers(0, W)), 700 + 45 * (i % 7), .45 + .5 * R.random(), bgr('d8c8ff'), bgr('a890e0'))
for k in range(5):
    for i in range(16): nuage(im, int(i * 256 + R.integers(-90, 90) + k * 100), 1090 + k * 170, 1.0 + k * .45, (bgr('fff0fa'), bgr('f6dcf6'), bgr('e0ccf8'), bgr('c8b8f4'), bgr('b0a4ea'))[k], (bgr('e0a8dc'), bgr('c89ae0'), bgr('a888dc'), bgr('9078d0'), bgr('7c6cc4'))[k])
fini('ronf', im)
# --- Gribouillistan : dessin d'enfant sur papier à carreaux
R = np.random.default_rng(9); im = grad([(0, (158, 212, 246)), (900, (214, 238, 250)), (1030, (255, 248, 228)), (1400, (252, 240, 214)), (2047, (244, 226, 190))])
for x in range(0, W, 64): cv2.line(im, (x, 0), (x, H), tuple(int(v) for v in (240, 214, 190)), 3, cv2.LINE_AA)
for y in range(0, H, 64): cv2.line(im, (0, y), (W, y), tuple(int(v) for v in (240, 214, 190)), 3, cv2.LINE_AA)
def crai(P, c, w=9): 
    P = np.array(P, np.float32); P = P + R.normal(0, 2.2, P.shape); cv2.polylines(im, [np.int32(P * 8)], False, c, w, cv2.LINE_AA, 3)
def gri(x, y, w, h, c, n=26, t=13): crai([(x - w / 2 + w * i / n + (14 if i % 2 else -14), y + (h / 2 if i % 2 else -h / 2) * math.sqrt(max(.05, 1 - (2 * i / n - 1) ** 2))) for i in range(n + 1)], c, t)
for i, (x, y, s) in enumerate(((300, 420, 1.2), (1050, 640, .9), (1750, 360, 1.3), (2450, 620, 1), (3300, 400, 1.2), (3850, 680, .8))):
    gri(x, y, 420 * s, 170 * s, (255, 255, 255), 34, 18); P = []
    for k in range(7): a0 = math.pi + math.pi * k / 7; P += [(x + 215 * s * math.cos(a0 + .22 * 0) + 0, y)] if 0 else [(x - 210 * s + 60 * s * k + 34 * s * math.cos(a), y - 60 * s * math.sin(math.pi * (k + .5) / 7) - 42 * s * math.sin(a)) for a in np.linspace(math.pi, 0, 8)]
    crai(P + [(x + 215 * s, y + 70 * s), (x - 215 * s, y + 70 * s), P[0]], bgr('6aa8e8'), 10)
sx, sy = 2050, 330; gri(sx, sy, 230, 230, bgr('ffd23a'), 30, 20); crai([(sx + 125 * math.cos(a), sy + 125 * math.sin(a)) for a in np.linspace(0, 13, 60)], bgr('ff9a1a'), 12)
for a in np.linspace(0, 2 * math.pi, 15)[:-1]: crai([(sx + 160 * math.cos(a), sy + 160 * math.sin(a)), (sx + 235 * math.cos(a), sy + 235 * math.sin(a))], bgr('ff9a1a'), 13)
for d in (-42, 42): cv2.circle(im, (sx + d, sy - 20), 12, bgr('5a3010'), -1, cv2.LINE_AA)
crai([(sx - 50, sy + 30), (sx - 20, sy + 58), (sx + 20, sy + 58), (sx + 50, sy + 30)], bgr('5a3010'), 9)
for i, x in enumerate(range(120, W, 330)):  # collines, maisons, arbres, fleurs
    c = (bgr('5ac85a'), bgr('48b878'), bgr('8ad04a'))[i % 3]; gri(x, 1040, 380, 150, c, 40, 14); crai([(x - 200 + 400 * t, 1040 - 120 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 16)], bgr('2a8a3a'), 10)
    if i % 3 == 0: y = 935; gri(x, y, 120, 100, bgr('ff8a7a'), 14, 11); crai([(x - 65, y + 55), (x - 65, y - 50), (x + 65, y - 50), (x + 65, y + 55)], bgr('c83a2a'), 8); crai([(x - 85, y - 50), (x, y - 130), (x + 85, y - 50), (x - 85, y - 50)], bgr('2a5ae0'), 10)
    elif i % 3 == 1: crai([(x, 960), (x, 860)], bgr('8a5a2a'), 20); gri(x, 810, 130, 130, bgr('3ab04a'), 18, 14)
    else:
        for d in (-90, 0, 90): crai([(x + d, 960), (x + d, 890)], bgr('2a8a3a'), 8); gri(x + d, 872, 50, 46, (bgr('ff5a9a'), bgr('ffb01a'), bgr('8a5aff'))[(d + 90) // 90], 9, 10)
crai([(2900 + 14 * i, 300 - 90 * math.sin(math.pi * i / 40)) for i in range(41)], bgr('e8332a'), 16); crai([(2920 + 13 * i, 320 - 84 * math.sin(math.pi * i / 40)) for i in range(41)], bgr('ffc61a'), 16); crai([(2940 + 12 * i, 340 - 78 * math.sin(math.pi * i / 40)) for i in range(41)], bgr('2a8ae0'), 16)
for i in range(60): x, y = int(R.integers(0, W)), int(R.integers(1180, 1980)); k = i % 4; c = (bgr('ff8a7a'), bgr('6aa8e8'), bgr('ffc84a'), bgr('8ad07a'))[k]; crai([(x + 34 * t * math.cos(t * 5), y + 34 * t * math.sin(t * 5)) for t in np.linspace(0, 1.6, 22)], c, 8) if k % 2 else star(im, x, y, 34, c, 5, .45)
fini('grib', im)
# --- Flipperator : grille néon dans l'espace
R = np.random.default_rng(12); im = grad([(0, (12, 8, 44)), (600, (28, 14, 88)), (960, (70, 24, 140)), (1024, (150, 40, 190)), (1030, (26, 14, 80)), (2047, (8, 6, 36))]); g = np.zeros_like(im)
for _ in range(900): x, y = int(R.integers(0, W)), int(R.integers(0, 1000)); v = int(R.integers(110, 255)); cv2.circle(im, (x, y), int(R.integers(1, 4)), (v, v, v), -1, cv2.LINE_AA)
for k in range(1, 26): y = int(hz + 1024 * (k / 26) ** 2.1); cv2.line(im, (0, y), (W, y), bgr('2a74c0'), 3, cv2.LINE_AA); cv2.line(g, (0, y), (W, y), (110, 50, 16), 9)
for i in range(64): x = i * 64; cv2.line(im, (x, hz), (x, H), bgr('2a74c0'), 3, cv2.LINE_AA); cv2.line(g, (x, hz), (x, H), (90, 40, 14), 7)
cv2.line(im, (0, hz), (W, hz), bgr('ff7ae0'), 10); cv2.line(g, (0, hz), (W, hz), (220, 60, 240), 34)
N = [bgr('ff4fc8'), bgr('4fe0ff'), bgr('ffd84a'), bgr('8aff5a')]
for i in range(20):
    x, y, r = int(i * W / 20 + R.integers(-60, 60)) % W, int(R.integers(160, 860)), int(R.integers(40, 100)); c = N[i % 4]
    for t, q, w in ((im, c, 9), (g, tuple(int(v * .8) for v in c), 26)):
        if i % 3: p = np.array([(x + (r if j % 2 == 0 else r * .46) * math.sin(j * math.pi / 5 + i), y - (r if j % 2 == 0 else r * .46) * math.cos(j * math.pi / 5 + i)) for j in range(10)]); cv2.polylines(t, [np.int32(p * 8)], True, q, w, cv2.LINE_AA, 3)
        else: cv2.circle(t, (x, y), r, tuple(int(v * .5) for v in c) if t is im else q, -1 if t is im else w, cv2.LINE_AA); cv2.ellipse(t, (x, y), (int(r * 1.7), int(r * .4)), -18, 0, 360, q, w, cv2.LINE_AA)
im = lueur(im, g, 8, .9); fini('flip', im)
