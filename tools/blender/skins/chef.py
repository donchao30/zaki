import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'chef'
OR = 0xff9a2a; WH = 0xfbfbfb
b, s = zaki([0x5a3a22, OR, SKIN], cuts=(0.24, 0.62))
cute(s, z=0.84, mouth=None, eye_h=0.064)
# moustache brune en guidon
for sgn in (-1, 1):
    curve_on(s, [(0.0, 0.742), (sgn * 0.05, 0.75), (sgn * 0.095, 0.735), (sgn * 0.115, 0.752)], 0.02, 0x4a2410)
# tablier blanc avec bavette et liens
decal('tablier', s, 0, 0.4, R_poly([(-0.17, 0.24), (0.17, 0.24), (0.19, 0.05), (0.27, 0.0), (0.26, -0.24), (-0.26, -0.24), (-0.27, 0.0), (-0.19, 0.05)]), M(WH, 0.6), h=dome(0.012), off=0.004, rings=12, seg=80)
decal('poche', s, 0, 0.3, R_poly([(-0.08, 0.04), (0.08, 0.04), (0.08, -0.04), (-0.08, -0.04)]), M(0xeeeeee, 0.6), h=dome(0.01), off=0.017, seg=40)
belt('lien', s, 0.45, 0.025, 0.012, M(WH, 0.6))
for sgn in (-1, 1): curve_on(s, [(sgn * 0.17, 0.64), (sgn * 0.12, 0.7), (sgn * 0.05, 0.74)], 0.012, WH) if False else None
# toque de chef : bandeau + gros nuage
lathe('toque_b', [(0.3, 0.0), (0.31, 0.02), (0.31, 0.16), (0.3, 0.18)], M(WH, 0.6), c=(0, 0, 1.0))
for (x, y, z, r) in ((0, 0, 1.3, 0.2), (-0.17, 0, 1.24, 0.16), (0.17, 0, 1.24, 0.16), (0, -0.15, 1.24, 0.15), (0, 0.15, 1.24, 0.15), (-0.11, -0.1, 1.33, 0.13), (0.11, -0.1, 1.33, 0.13)):
    ell('nuage', (x, y, z), (r, r, r * 0.9), M(WH, 0.6))
# bras (manches orange), spatule à droite de l'image, fouet à gauche
arms(OR, cuff=WH)
hl = hand_pt(-1)
tube('manche_sp', [hl + Vector((0, 0, -0.06)), hl + Vector((-0.05, -0.02, 0.26))], 0.022, M(0x8a5a2e), bone='RightArm')
slab('spatule', [(-0.07, 0), (0.07, 0), (0.075, 0.18), (-0.075, 0.18)], 0.016, M(0x8a9a5a, 0.35), origin=tuple(hl + Vector((-0.05, -0.02, 0.26))), u=(1, 0, 0), v=(-0.2, 0, 1), bone='RightArm', smooth_pts=False)
hr = hand_pt(1)
tube('manche_f', [hr + Vector((0, 0, -0.06)), hr + Vector((0.04, -0.02, 0.2))], 0.022, M(0x8a5a2e), bone='LeftArm')
tip = hr + Vector((0.08, -0.02, 0.46))
for k in range(4):
    a = math.pi * k / 4
    off = Vector((math.cos(a), math.sin(a), 0)) * 0.075
    tube('fouet', [hr + Vector((0.04, -0.02, 0.2)), (hr + Vector((0.04, -0.02, 0.2)) + tip) / 2 + off, tip], 0.008, M(0x8fd85a, 0.35), bone='LeftArm')
legs(0x5a3a22, 0x151515)
finish(KEY, arm, body, OUT)
