import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'savon'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
PK = 0xffb0c4; TQ = 0x2ab8b0; W = 0xffffff
b, s = zaki([PK], c=(0, 0, 0.6), r=(0.39, 0.27, 0.47), p=5.0)
decal('creux', s, 0, 0.42, R_ell(0.2, 0.09), M(0xff9ab4), h=dome(0.012), off=0.003, rings=10, seg=48)
decal('lustre', s, -0.27, 0.93, R_ell(0.05, 0.028), M(0xffe8f0, 0.2), h=dome(0.006), off=0.003, rot=0.6)
decal('lustre', s, -0.32, 0.82, R_ell(0.016, 0.035), M(0xffe8f0, 0.2), h=dome(0.006), off=0.003)
P = mat('pupille2', 0x0a0406, 0.15); e = decal('oeil', s, -0.13, 0.77, R_ell(0.05, 0.062), P, h=dome(0.02), off=0.002); decal('reflet', Surf(e), -0.115, 0.795, R_ell(0.017, 0.017), mat('rf', W, 0.1, emit=.6), h=dome(0.004), off=0.003)
curve_on(s, [(0.075, 0.77), (0.13, 0.8), (0.19, 0.765)], 0.013, P); curve_on(s, [(0.08, 0.745), (0.13, 0.765)], 0.008, P)  # clin d'oeil
curve_on(s, [(-0.055, 0.7), (0, 0.675), (0.055, 0.7)], 0.009, 0x5a1020)
for sg in (-1, 1): decal('joue', s, sg * 0.22, 0.69, R_ell(0.045, 0.028), M(0xff7a9a), h=dome(0.004), off=0.002)
random.seed(4)  # crête punk en mousse
for i in range(17):
    t = i / 16; y = 0.2 - 0.42 * t; ell('mousse', (random.uniform(-0.04, 0.04), y, 1.1 + 0.05 * math.sin(t * 3.1)), (0.13, 0.11, 0.12), M(W, 0.7))
for (x, y, z, r) in ((0, 0.05, 1.24, 0.12), (0.01, -0.06, 1.28, 0.12), (0, -0.14, 1.22, 0.1), (0.02, -0.02, 1.38, 0.09), (0.05, -0.03, 1.46, 0.06), (0.09, -0.02, 1.5, 0.035), (-0.02, 0.14, 1.2, 0.1)): ell('mousse', (x, y, z), (r, r, r), M(W, 0.7))
for (x, y, z, r) in ((-0.22, -0.08, 1.1, 0.07), (0.23, -0.06, 1.11, 0.08), (0.3, 0.04, 1.08, 0.05), (-0.3, 0.03, 1.07, 0.045), (0.17, -0.12, 1.2, 0.045), (-0.16, -0.1, 1.22, 0.04), (0.24, -0.02, 1.28, 0.03)):
    c = random.choice((0xbfeeff, 0xe0d0ff, 0xc8fff0)); q = ell('bulle', (x, y, z), (r, r, r), M(c, 0.1)); decal('br', Surf(q), x - r * 0.35, z + r * 0.4, R_ell(r * 0.2, r * 0.14), M(W, 0.1, emit=0.5), h=dome(0.003), off=0.002)
# serviette en cape
for k, (z, h_) in enumerate(((0.535, 0.2), (0.45, 0.18))): belt('serviette', s, z, h_, 0.055 - k * 0.014, M(TQ, 0.8), tilt=0.1 * (1 - 2 * k))
slab('cape', [(-0.36, 0), (0.36, 0), (0.42, -0.25), (0.44, -0.46), (0.15, -0.5), (-0.15, -0.46), (-0.44, -0.5), (-0.4, -0.25)], 0.05, M(TQ, 0.8), origin=(0, 0.33, 0.56), u=(1, 0, 0), v=(0, -0.25, 1))
arms(PK, hand=PK); legs(PK, W, foot=(0.11, 0.14, 0.065))
finish(KEY, arm, body, OUT)
