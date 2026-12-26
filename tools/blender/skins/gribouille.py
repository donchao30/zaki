import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'gribouille'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
W = 0xfffaf0; COL = [0x2a5ae0, 0xe8332a, 0xffc61a, 0x2aa84a]
random.seed(11)
b, s = zaki([W], cuts=(), p=2.5)
def jag(q): pass
for k in range(14):  # bas de feuille déchiré
    a = 2 * math.pi * k / 14; d = Vector((math.cos(a) * 0.36, math.sin(a) * 0.32, 0)); u = Vector((-math.sin(a), math.cos(a), 0)); slab('dent', [(-0.1, 0.12), (0.1, 0.12), (0.085, 0), (0.0, -0.075 - 0.03 * (k % 2)), (-0.085, 0)], 0.02, M(W), origin=tuple(d + Vector((0, 0, 0.3))), u=tuple(u), v=(0, 0, 1), smooth_pts=False)
def zig(cx, cz, w, h, n, c, r=0.0085, d=(0, 1, 0)):
    P = []
    for i in range(n + 1): t = i / n; P.append((cx - w / 2 + w * t + random.uniform(-.01, .01), cz + (h / 2 if i % 2 else -h / 2) * random.uniform(.7, 1.1)))
    curve_on(s, P, r, c, off=0.005, d=d)
zig(-0.15, 0.47, 0.26, 0.2, 8, COL[0], .011); zig(0.14, 0.52, 0.24, 0.2, 7, COL[2], .011); zig(0.13, 0.32, 0.24, 0.13, 7, COL[1], .011); zig(-0.13, 0.3, 0.24, 0.1, 7, COL[2], .011); zig(-0.25, 0.63, 0.12, 0.1, 5, COL[3], .011); zig(0.26, 0.66, 0.1, 0.1, 5, COL[0], .011); zig(0.0, 0.4, 0.16, 0.2, 6, COL[3], .011)
for x, z, c in ((-0.15, 0.7, 0), (0.12, 0.6, 1), (0.05, 0.4, 2), (-0.1, 0.42, 3)): zig(x, z, 0.24, 0.22, 11, COL[c], d=(0, -1, 0))
P_ = mat('pup', 0x0c0608, 0.15); WH = mat('blanc', 0xffffff, 0.25); RF = mat('rf', 0xffffff, 0.1, emit=.6)
for x, r in ((-0.125, 0.082), (0.125, 0.056)): e = decal('oeil', s, x, 0.83, R_ell(r, r), WH, h=dome(r * .45), off=0.003); q = Surf(e); decal('pup', q, x + 0.008, 0.825, R_ell(r * .6, r * .62), P_, h=dome(0.006), off=0.002); decal('rf', q, x + r * .28, 0.825 + r * .28, R_ell(r * .17, r * .17), RF, h=dome(0.003), off=0.009)
curve_on(s, [(-0.125 + 0.105 * math.cos(a) + random.uniform(-.006, .006), 0.83 + 0.105 * math.sin(a)) for a in [i * 0.42 for i in range(32)]], 0.007, COL[0], off=0.008)
tube('sourire', [on(s, x, z, 0.008)[0] for x, z in ((-0.11, 0.7), (-0.075, 0.66), (-0.04, 0.705), (0.0, 0.655), (0.04, 0.705), (0.075, 0.66), (0.115, 0.71))], 0.0105, M(0x1a0c10), vec=True)
zig(-0.27, 0.745, 0.07, 0.05, 6, 0xff7a8a, 0.006); zig(0.26, 0.745, 0.07, 0.05, 6, 0xff7a8a, 0.006)
for k in range(30):  # tignasse en gribouillis : grandes boucles de crayon autour du crâne
    P = []; a = random.uniform(0, 6.28); e = random.uniform(.1, 1.2)
    for i in range(9):
        a += random.uniform(.3, 1.0) * (1 if k % 2 else -1); e = min(1.5, max(-.12, e + random.uniform(-.5, .5))); R = random.uniform(1.0, 1.28)
        x, y, z = 0.37 * R * math.cos(e) * math.cos(a), 0.05 + 0.33 * R * math.cos(e) * math.sin(a), 0.99 + 0.2 * R * math.sin(e)
        if y < -0.1: z = max(z, 1.0 + 0.05 * abs(x))
        P.append((x, y, z))
    tube('cheveu', P, 0.0115, M(COL[k % 4], 0.6), res=3)
Y = 0xffce2a; n = 10; pts = []
for i in range(n + 1): pts += [(-0.17 + 0.34 * i / n, 0.16 if i % 2 else 0.07)]
slab('couronne', [(-0.17, 0), (0.17, 0)][::-1] and [(-0.17, -0.01)] + [(-0.17, 0.15), (-0.085, 0.07), (0.0, 0.18), (0.085, 0.07), (0.17, 0.15)] + [(0.17, -0.01)], 0.03, M(Y), origin=(0.1, -0.12, 1.21), u=(1, 0, -0.28), v=(0.28, 0, 1), smooth_pts=False)
slab('couronne', [(-0.17, -0.01), (-0.17, 0.15), (-0.085, 0.07), (0.0, 0.18), (0.085, 0.07), (0.17, 0.15), (0.17, -0.01)], 0.03, M(0xe8a818), origin=(0.1, 0.06, 1.21), u=(1, 0, -0.28), v=(0.28, 0, 1), smooth_pts=False)
arms(W, hand=W); p = hand_pt(-1); D = Vector((-0.45, -0.25, -0.75)).normalized()  # main crayon
tube('crayon', [p - D * 0.05, p + D * 0.07], 0.058, M(COL[1]), bone='RightArm'); cone('mine', tuple(p + D * 0.12), 0.056, 0.012, 0.1, M(0xc01a18), axis=tuple(D), bone='RightArm')
tube('bande', [p - D * 0.03, p - D * 0.02], 0.062, M(0x2a1010), bone='RightArm')
stub_legs(0, x=0.15, top=0.32, r=0.085, foot=(0.1, 0.13, 0.055), material=M(W), foot_mat=M(COL[0], 0.4))
for sx in (1,): sq('chaussure', (0.15, -0.027, 0.056), (0.104, 0.134, 0.058), p=2.6, material=M(COL[3], 0.4), bone='LeftUpLeg')
finish(KEY, arm, body, OUT)
