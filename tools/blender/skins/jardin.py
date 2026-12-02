import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'jardin'
GS = 0x9ad84a; GR = 0x3a9a3a; YL = 0xf2e05a
b, s = zaki([GR, GR, GS], cuts=(0.3, 0.64), skin=GS)
cute(s, z=0.81, cheek_col=0xff8a96)
# salopette verte : bavette, bretelles, boutons, poche ; manches jaunes
decal('bavette', s, 0, 0.55, R_poly([(-0.15, 0.1), (0.15, 0.1), (0.18, -0.1), (-0.18, -0.1)]), M(GR), h=dome(0.012), off=0.003, seg=60)
for sgn in (-1, 1):
    curve_on(s, [(sgn * 0.13, 0.64), (sgn * 0.17, 0.68), (sgn * 0.2, 0.72)], 0.024, GR, off=0.008)
    button(s, sgn * 0.12, 0.62, 0xf2c040, 0.018)
decal('poche', s, 0, 0.4, R_poly([(-0.1, 0.06), (0.1, 0.06), (0.09, -0.06), (-0.09, -0.06)]), M(0x2e8a2e), h=dome(0.008), off=0.004, seg=48)
brim_hat(YL, z=0.99, crown_r=0.28, crown_h=0.17, brim_r=0.52, band=0xd8783a, dent=False)
arms(YL, hand=0xd88a7a)
# arrosoir (main gauche, à droite de l'image)
hr = hand_pt(1)
c0 = hr + Vector((0.08, -0.02, -0.1))
lathe('arrosoir', [(0.0, -0.08), (0.07, -0.08), (0.075, 0.0), (0.07, 0.06), (0.0, 0.065)], M(0x6ac8a0, 0.35), c=tuple(c0), bone='LeftArm')
tube('bec', [c0 + Vector((0.06, 0, -0.04)), c0 + Vector((0.16, 0, 0.04))], 0.014, M(0x6ac8a0, 0.35), bone='LeftArm')
tube('anse', [c0 + Vector((-0.06, 0, 0.05)), c0 + Vector((0, 0, 0.12)), c0 + Vector((0.06, 0, 0.05))], 0.012, M(0x6ac8a0, 0.35), bone='LeftArm')
legs(GR, 0x7a4a22)
finish(KEY, arm, body, OUT)
