# Ciel « Fête Foraine » : nuit étoilée, lune, mer et fêtes au loin.   python3 foraine_ciel.py dst.jpg
import numpy as np, cv2, sys, math
W, H = 4096, 2048; hz = 1024; R = np.random.default_rng(5)
y = np.arange(H, dtype=np.float32)
def grad(st): return np.stack([np.interp(y, [s[0] for s in st], [s[1][c] for s in st]) for c in range(3)], 1)
g = grad([(0, (18, 12, 58)), (450, (38, 26, 110)), (760, (84, 46, 168)), (940, (150, 78, 206)), (1020, (232, 130, 214)), (1026, (92, 60, 176)), (1120, (46, 48, 150)), (1400, (26, 38, 124)), (2047, (14, 22, 84))])
im = np.repeat(g[:, None, :], W, 1).astype(np.uint8)[:, :, ::-1].copy(); glow = np.zeros_like(im)
def star(x, yy, r, c=(255, 255, 255)):
    p = np.array([(x + (r if i % 2 == 0 else r * .2) * math.cos(i * math.pi / 4 * 1), yy + (r if i % 2 == 0 else r * .2) * math.sin(i * math.pi / 4)) for i in range(8)]); cv2.fillPoly(im, [np.int32(p * 8)], c, cv2.LINE_AA, 3); cv2.circle(glow, (int(x), int(yy)), int(r), (200, 160, 120), -1)
for _ in range(900): x, yy = R.integers(0, W), int(900 * R.random() ** .8); v = int(R.integers(130, 255)); cv2.circle(im, (int(x), yy), int(R.integers(1, 4)), (v, v, v), -1, cv2.LINE_AA)
for _ in range(46): star(int(R.integers(30, W - 30)), int(R.integers(80, 760)), int(R.integers(12, 30)), (190, 240, 255))
mx, my = 2850, 520; cv2.circle(glow, (mx, my), 215, (70, 90, 110), -1); cv2.circle(im, (mx, my), 170, (190, 240, 255), -1, cv2.LINE_AA)
for a, b, r in ((-60, -40, 34), (50, 30, 44), (-20, 80, 26), (70, -70, 22), (-90, 50, 18)): cv2.circle(im, (mx + a, my + b), r, (160, 214, 240), -1, cv2.LINE_AA)
def nuage(x, yy, s):
    for dx, dy, r in ((-150, 0, 60), (-70, -45, 85), (30, -60, 100), (120, -20, 75), (190, 5, 50)):
        cv2.circle(im, (int(x + dx * s), int(yy + dy * s)), int(r * s), (196, 92, 104), -1, cv2.LINE_AA)
    cv2.rectangle(im, (int(x - 205 * s), int(yy)), (int(x + 235 * s), int(yy + 60 * s)), (196, 92, 104), -1)
    for dx, dy, r in ((-75, -60, 60), (25, -78, 70), (115, -35, 48)): cv2.circle(im, (int(x + dx * s), int(yy + dy * s)), int(r * s), (222, 124, 138), -1, cv2.LINE_AA)
for x, yy, s in ((420, 820, 1), (1300, 880, .7), (2120, 800, 1.1), (3300, 860, .9), (3800, 780, .7)): 
    b = im.copy(); nuage(x, yy, s); m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, (int(x), int(yy - 20)), (int(270 * s), int(150 * s)), 0, 0, 360, 255, -1); m = np.where(np.arange(H)[:, None] > yy + 18 * s, 0, m).astype(np.uint8); im = np.where(m[..., None] > 0, im, b)
L = [(120, 214, 255), (190, 90, 255), (255, 220, 90), (110, 255, 160), (90, 120, 255)]
def fete(cx, s):
    base = hz + 4; cv2.ellipse(im, (cx, base), (int(330 * s), int(26 * s)), 0, 0, 360, (92, 30, 58), -1, cv2.LINE_AA); P = []
    rx, ry, r = cx - int(120 * s), base - int(175 * s), int(135 * s); cv2.circle(im, (rx, ry), r, (170, 60, 190), max(2, int(8 * s)), cv2.LINE_AA)
    for i in range(12): a = i * math.pi / 6; q = (int(rx + r * math.cos(a)), int(ry + r * math.sin(a))); cv2.line(im, (rx, ry), q, (150, 60, 130), max(1, int(4 * s)), cv2.LINE_AA); P.append((*q, L[i % 5]))
    cv2.line(im, (rx, ry), (rx - int(70 * s), base), (120, 40, 90), max(2, int(8 * s)), cv2.LINE_AA); cv2.line(im, (rx, ry), (rx + int(70 * s), base), (120, 40, 90), max(2, int(8 * s)), cv2.LINE_AA)
    for dx, h, c in ((60, 100, (80, 60, 210)), (150, 74, (180, 90, 60)), (225, 90, (170, 60, 190))):
        X = cx + int(dx * s); w = int(44 * s); hh = int(h * s); cv2.rectangle(im, (X - w, base - hh // 2), (X + w, base), tuple(int(v * .75) for v in c), -1); cv2.fillPoly(im, [np.int32([(X - int(w * 1.25), base - hh // 2), (X, base - int(hh * 1.35)), (X + int(w * 1.25), base - hh // 2)])], c, cv2.LINE_AA)
        P += [(X + int(k * w * .6), base - hh // 2, L[(k + 2) % 5]) for k in (-2, -1, 0, 1, 2)]
    for x, yy, c in P:
        cv2.circle(glow, (x, yy), max(3, int(11 * s)), c, -1); cv2.circle(im, (x, yy), max(2, int(5 * s)), (225, 250, 255), -1, cv2.LINE_AA)
        for k in range(4): d = 2 * base - yy + int(R.integers(-6, 6)) + k * int(26 * s); cv2.ellipse(glow, (x + int(R.integers(-5, 6)), d), (max(4, int(16 * s)), max(1, int(3 * s))), 0, 0, 360, tuple(int(v * .6) for v in c), -1)
for cx, s in ((300, .42), (760, .55), (1330, .38), (1800, .5), (2330, .45), (3260, .4), (3640, .58)): fete(cx, s)
for _ in range(700): yy = int(hz + 12 + 900 * R.random() ** 1.6); k = (yy - hz) / 900; w = int(20 + 170 * k); x = int(R.integers(0, W)); cv2.ellipse(im, (x, yy), (w, max(1, int(1 + 5 * k))), 0, 0, 360, tuple(int(v) for v in np.clip(im[yy, x].astype(int) + (34, 16, 14), 0, 255)), -1, cv2.LINE_AA)
for k in range(26): yy = hz + 14 + k * 15; w = int(30 + 90 * R.random() + k * 2); cv2.ellipse(im, (mx + int(R.integers(-30, 30)), yy), (w, 4 + k // 6), 0, 0, 360, tuple(int(v) for v in (im[yy, mx] * .45 + np.array((190, 240, 255)) * .55)), -1, cv2.LINE_AA)
gl = cv2.GaussianBlur(cv2.resize(glow, (W // 4, H // 4), interpolation=cv2.INTER_AREA), (0, 0), 9); im = cv2.add(im, cv2.convertScaleAbs(cv2.resize(gl, (W, H)), alpha=1.0))
o = cv2.resize(im, (2048, 1024), interpolation=cv2.INTER_AREA); cv2.imwrite(sys.argv[1], o, [cv2.IMWRITE_JPEG_QUALITY, 86]); b, gg, r = o[514].mean(0); print('brume #%02x%02x%02x' % (int(r), int(gg), int(b)))
