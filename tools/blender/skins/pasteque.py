import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'pasteque'
GR = 0x3aa83a; GD = 0x1e6e26
b, s = zaki([GR], cuts=(), r=(0.4, 0.36, 0.5))
# rayures vert foncé ondulées
for k in range(10):
    a = 2 * math.pi * k / 10
    pts = []
    for t in range(9):
        z = 0.16 + t * 0.12
        aa = a + 0.08 * math.sin(t * 1.3)
        d = Vector((math.cos(aa), math.sin(aa), 0))
        hl, hn = s.bvh.ray_cast(Vector((0, 0, z)) + d * 3, -d)[:2]
        if hl is not None: pts.append(hl + hn * 0.006)
    if abs(math.cos(a) * 0.4) < 0.3 and math.sin(a) < -0.5: continue
    tube('rayure', pts, 0.03, M(GD))
# chair rouge sur le dessus (tranche), bord blanc, pépins
lathe('ecorce_b', [(0.0, 0.0), (0.3, 0.0), (0.31, 0.015), (0.0, 0.02)], M(0xeaf6d8, 0.5), c=(0, 0, 1.06))
lathe('chair', [(0.0, 0.0), (0.28, 0.0), (0.28, 0.02), (0.2, 0.06), (0.0, 0.075)], M(0xf0384a, 0.5), c=(0, 0, 1.075))
for k in range(8):
    a = 2 * math.pi * k / 8
    ell('pepin', (0.15 * math.cos(a), 0.15 * math.sin(a), 1.14), (0.018, 0.012, 0.01), M(0x1a1010, 0.3))
# visage sur un ovale vert clair
fz = decal('visage', s, 0, 0.78, R_ell(0.24, 0.2), M(0x6acd4a), h=dome(0.008), off=0.004, rings=12, seg=60)
face(Surf(fz), 0, 0.8, 0.22, 0.055, style='brown', brows=False, mouth='open', mouth_dz=0.1, mouth_w=0.05, cheek_col=0xff8a96)
arms(GR)
legs(GR, GD)
finish(KEY, arm, body, OUT)
