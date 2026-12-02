import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'basket'
OR = 0xff7a2a
b, s = zaki([OR, OR, SKIN], cuts=(0.34, 0.62))
cute(s, z=0.8)
belt('bandeau', s, 0.98, 0.07, 0.022, M(OR))
# maillot sans manches : col en V, bordures blanches, short
decal('col', s, 0, 0.6, R_poly([(-0.1, 0.03), (0.1, 0.03), (0.0, -0.1)]), M(SKIN), h=lambda r: 0.002, off=0.004, seg=40)
curve_on(s, [(-0.1, 0.63), (0.0, 0.5), (0.1, 0.63)], 0.01, 0xfafafa, off=0.008)
belt('taille', s, 0.36, 0.03, 0.02, M(0xfafafa))
arms(SKIN)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    tube('emmanchure', [(sgn * 0.33, 0, 0.6), (sgn * 0.35, 0, 0.53)], 0.07, M(OR), bone=bone)
legs(SKIN, OR)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    tube('chaussette', [(sgn * 0.15, 0, 0.1), (sgn * 0.15, 0, 0.06)], 0.092, M(0xfafafa), bone=bone)
# ballon de basket (main gauche, à droite de l'image)
hr = hand_pt(1)
c = hr + Vector((0.08, -0.06, -0.05))
ball = ell('ballon', tuple(c), (0.11,) * 3, M(0xe8742a, 0.6), bone='LeftArm')
for rot in ((0, 0), (90, 0)):
    pts = [c + Matrix.Rotation(math.radians(rot[0]), 3, 'Z') @ Vector((0.112 * math.cos(a), 0, 0.112 * math.sin(a))) for a in [2 * math.pi * i / 24 for i in range(24)]]
    tube('couture', pts, 0.005, M(0x2a1a10), cyclic=True, bone='LeftArm')
pts = [c + Vector((0.112 * math.cos(a), 0.112 * math.sin(a), 0)) for a in [2 * math.pi * i / 24 for i in range(24)]]
tube('couture', pts, 0.005, M(0x2a1a10), cyclic=True, bone='LeftArm')
finish(KEY, arm, body, OUT)
