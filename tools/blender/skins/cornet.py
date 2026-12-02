import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'cornet'
WF = 0xe0a050
def cone_d(q, P):
    k = 0.55 + 0.45 * (q.z + 1) / 2
    return Vector((P.x * k, P.y * k, P.z))
b, s = zaki([WF], cuts=(), c=(0, 0, 0.4), r=(0.36, 0.32, 0.32), p=2.6, deform=cone_d)
# cornet gaufré : quadrillage
for k in range(-3, 4):
    for sg in (-1, 1):
        pts = [((k * 0.085 - sg * 0.13) * (1 - t) + (k * 0.06 + sg * 0.08) * t, 0.66 - 0.46 * t) for t in [i / 8 for i in range(9)]]
        curve_on(s, pts, 0.01, 0xb06a28, off=0.004)
lathe('bord', [(0.33, -0.03), (0.38, 0.0), (0.38, 0.06), (0.33, 0.08)], M(0xd89040), c=(0, 0, 0.66))
# trois boules : vanille (gauche), fraise (droite), chocolat (haut)
V = ell('vanille', (-0.17, -0.02, 0.82), (0.24, 0.24, 0.2), M(0xf6e6b8, 0.5))
F = ell('fraise', (0.17, -0.02, 0.82), (0.24, 0.24, 0.2), M(0xff9ac0, 0.5))
C = ell('chocolat', (0, 0.0, 1.0), (0.19, 0.19, 0.16), M(0x8a4e2a, 0.5))
ell('nappage', (0, -0.02, 1.08), (0.17, 0.17, 0.09), M(0xfaf2e0, 0.4))
ell('cerise', (0, -0.02, 1.18), (0.05,) * 3, M(0xe0202a, 0.25)); tube('queue', [(0, -0.02, 1.22), (0.02, 0.0, 1.29), (0.05, 0.02, 1.32)], 0.007, M(0x4a2a12))
for sgn, o_ in ((-1, V), (1, F)):
    ell('coulure', (sgn * 0.3, -0.12, 0.66), (0.04, 0.04, 0.07), o_.data.materials[0])
sv = Surf(V, F)
face(sv, 0, 0.83, 0.2, 0.05, style='brown', brows=False, mouth='smile', mouth_dz=0.07, mouth_w=0.035, cheek_col=0xff8aa0)
import random; random.seed(3)
for k in range(28):
    x = random.uniform(-0.32, 0.32); z = random.uniform(0.72, 1.12)
    if abs(x) < 0.2 and 0.72 < z < 0.92: continue
    hl, hn = Surf(V, F, C).hit(x, z)[:2]
    if hl is None: continue
    a = random.uniform(0, math.pi)
    tube('vermicelle', [hl + hn * 0.006 + Vector((0.015 * math.cos(a), 0, 0.015 * math.sin(a))), hl + hn * 0.006 - Vector((0.015 * math.cos(a), 0, 0.015 * math.sin(a)))], 0.006, M(random.choice([0xff4a8a, 0x3ac8ff, 0x46d04a, 0xffd23a, 0x9a5ae0]), 0.4))
stub_arms(0, sh=(0.3, 0.5), hand=(0.44, 0.32), r=0.07, r2=0.065, material=M(WF))
stub_legs(0, x=0.14, top=0.2, r=0.075, foot=(0.085, 0.11, 0.045), material=M(WF), foot_mat=M(0xc07a30))
finish(KEY, arm, body, OUT)
