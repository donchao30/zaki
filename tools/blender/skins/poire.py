import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'poire'
PR = 0xb8d83a
def pear(q, P):
    t = (q.z + 1) / 2                       # 0 en bas, 1 en haut
    k = 1.08 - 0.5 * max(0.0, t - 0.45) ** 1.3 * 1.6
    return Vector((P.x * k, P.y * k, P.z))
b, s = zaki([PR], cuts=(), c=(0, 0, 0.6), r=(0.4, 0.36, 0.56), p=2.0, deform=pear)
gradient(b, lambda P: multi([(0.0, 0x9ccc32), (0.6, 0xc4dc42), (1.0, 0xd8e05a)], (P.z - 0.05) / 1.1)) if False else None
cute(s, z=0.58, mouth='open', mouth_dz=0.1, mouth_w=0.05, cheek_col=0xff9a7a)
# petits points de la peau
for (x, z) in ((-0.25, 0.35), (0.27, 0.42), (-0.15, 0.85), (0.18, 0.9), (0.05, 0.3), (-0.3, 0.6), (0.3, 0.68)):
    decal('point', s, x, z, R_ell(0.012, 0.012), M(0x8aa82a), h=lambda r: 0.001, off=0.002)
# tige brune légèrement courbée + feuille verte
tube('tige', [(0.0, 0.0, 1.12), (0.02, 0.0, 1.2), (0.06, 0.0, 1.26)], 1.0, M(0x6a4a22), taper=[0.03, 0.026, 0.02])
slab('feuille', [(0, 0), (0.06, 0.04), (0.14, 0.04), (0.2, 0.0), (0.14, -0.035), (0.06, -0.035)], 0.018, M(0x46a832), origin=(0.03, 0.0, 1.19), u=(1, 0.2, 0.35), v=(0, 0, 1))
tube('nervure', [(0.04, -0.012, 1.2), (0.2, 0.02, 1.26)], 0.004, M(0x2e7a22)) if False else None
stub_arms(0, sh=(0.36, 0.5), hand=(0.5, 0.3), r=0.075, r2=0.07, material=M(PR))
stub_legs(0, x=0.15, top=0.24, r=0.08, foot=(0.09, 0.12, 0.05), material=M(PR), foot_mat=M(0x8aa82a))
finish(KEY, arm, body, OUT)
