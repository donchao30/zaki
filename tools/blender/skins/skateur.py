import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'skateur'
YL = 0xffd23a
b, s = zaki([0xf2a62a, YL, SKIN], cuts=(0.34, 0.62))
cute(s, z=0.8)
hair_cap(s, 0x3a2414, z=0.93, w=0.37, h=0.2, back=False, thick=0.02)
# casque noir
cap(0x2a2a30, z=0.98, rad=0.38, h=0.28, rond=True)
for k in (-1, 0, 1): tube('fente', [(k * 0.1, -0.2, 1.21), (k * 0.11, 0.0, 1.27), (k * 0.1, 0.2, 1.2)], 0.012, M(0x1a1a1e))
arms(YL)
legs(0xf2a62a, 0x2a2a30)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    tube('semelle', [(sgn * 0.15, -0.04, 0.008), (sgn * 0.15, -0.04, 0.012)], 0.1, M(0xfafafa), bone=bone)
# skateboard vertical à gauche de l'image
hl = hand_pt(-1)
deck = [(-0.07, -0.3), (0.07, -0.3), (0.075, 0.3), (-0.075, 0.3)]
slab('planche', [(0.075 * math.cos(a) * (1 if abs(math.sin(a)) < 0.9 else 1), 0.3 * math.sin(a)) for a in [2 * math.pi * i / 24 for i in range(24)]], 0.02, M(0xe8c23a), origin=tuple(hl + Vector((-0.05, -0.09, -0.06))), u=(1, 0, 0), v=(0, 0, 1), bone='RightArm')
for dz in (-0.2, 0.2):
    for dy in (-0.05, 0.05):
        ell('roue', tuple(hl + Vector((-0.05 + dy, -0.125, -0.06 + dz))), (0.022, 0.022, 0.022), M(0xfafafa), bone='RightArm')
finish(KEY, arm, body, OUT)
