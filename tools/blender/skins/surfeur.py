import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'surfeur'
BL = 0x2f6fd8
b, s = zaki([BL, SKIN], cuts=(0.36,))
cute(s, z=0.82)
for sgn in (-1, 1): curve_on(s, [(sgn * 0.01, 0.35), (sgn * 0.03, 0.3), (sgn * 0.04, 0.26)], 0.008, 0xfafafa, off=0.008)
arms(SKIN)
legs(SKIN, SKIN)
# planche de surf bleu clair dressée à droite de l'image
hr = hand_pt(1)
sb = [(0.11 * math.cos(a) * (1 - 0.15 * math.sin(a)), 0.55 * math.sin(a)) for a in [2 * math.pi * i / 30 for i in range(30)]]
slab('surf', sb, 0.04, M(0x8ac8f0, 0.3), origin=tuple(hr + Vector((0.06, 0.04, 0.18))), u=(0, -1, 0), v=(0.1, 0, 1), bone='LeftArm')
pass  # tube('liseré', [hr + Vector((0.082, 0.04, -0.3)), hr + Vector((0.09, 0.04, 0.7))], 0.006, M(0x3a8ad8), bone='LeftArm')
finish(KEY, arm, body, OUT)
