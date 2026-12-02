import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'robodj'
BL = 0x8ab0dc; BD = 0x5a82b8
arm, body = arm, body
b, s = zaki([BL], cuts=(), r=(0.38, 0.33, 0.52), p=2.8)
# écran sombre du visage, yeux et sourire cyan lumineux
sc = decal('ecran', s, 0, 0.83, R_poly([(-0.26, 0.15), (0.26, 0.15), (0.28, -0.12), (-0.28, -0.12)]), M(0x1a2236, 0.2), h=dome(0.016), off=0.006, rings=12, seg=70)
ss = Surf(sc)
C = M(0x4ef0ff, 0.2, emit=1.5)
for sgn in (-1, 1): decal('oeil', ss, sgn * 0.1, 0.86, R_ell(0.045, 0.04), C, h=dome(0.006), off=0.004)
curve_on(ss, [(-0.07, 0.775), (-0.035, 0.755), (0.0, 0.75), (0.035, 0.755), (0.07, 0.775)], 0.012, C, off=0.008)
# casque audio rose
pts = [Vector((0.39 * math.cos(a), 0.02, 0.86 + 0.33 * math.sin(a))) for a in [math.pi * i / 12 for i in range(13)]]
tube('arceau', pts, 0.03, M(0xff7ab8, 0.4))
for sgn in (-1, 1):
    e = lathe('ecouteur', [(0.0, 0.0), (0.1, 0.0), (0.11, 0.04), (0.1, 0.07), (0.0, 0.07)], M(0x2a3346, 0.35), c=(0, 0, 0))
    e.rotation_euler = (0, sgn * math.radians(90), 0); e.location = (sgn * 0.34, 0.02, 0.86)
    c_ = lathe('coussin', [(0.0, 0.0), (0.09, 0.0), (0.095, 0.02), (0.0, 0.02)], M(0xff7ab8, 0.4), c=(0, 0, 0))
    c_.rotation_euler = (0, sgn * math.radians(90), 0); c_.location = (sgn * 0.41, 0.02, 0.86)
# panneau du torse : égaliseur coloré
pn = decal('panneau', s, 0, 0.47, R_poly([(-0.15, 0.1), (0.15, 0.1), (0.15, -0.1), (-0.15, -0.1)]), M(0x1a2236, 0.2), h=dome(0.01), off=0.004, seg=60)
ps = Surf(pn)
for k, (h, c) in enumerate(((0.05, 0x46e04a), (0.09, 0xffd23a), (0.13, 0xff8a1e), (0.07, 0x4ef0ff), (0.11, 0xff4a8a), (0.06, 0xb07cff))):
    x = -0.11 + k * 0.044
    decal('barre', ps, x, 0.39 + h / 2, R_poly([(-0.014, h / 2), (0.014, h / 2), (0.014, -h / 2), (-0.014, -h / 2)]), M(c, 0.3, emit=0.8), h=lambda r: 0.002, off=0.002, seg=24)
for z in (0.64, 0.3): belt('joint', s, z, 0.03, 0.015, M(BD, 0.35))
arms(BL, hand=0xdfe6ef)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('epaule', (sgn * 0.36, 0, 0.56), (0.09, 0.09, 0.09), M(BD, 0.35), bone=bone)
legs(BD, 0x3a4a6a)
finish(KEY, arm, body, OUT)
