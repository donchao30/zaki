import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'grimpeur'
OR = 0xff8a2a; GY = 0x6a6e78
b, s = zaki([OR, OR, SKIN], cuts=(0.3, 0.64))
cute(s, z=0.81)
cap(OR, z=0.97, rad=0.38, h=0.27, rond=True)
lathe('bord_c', [(0.38, -0.01), (0.395, 0.0), (0.395, 0.03), (0.38, 0.04)], M(0xe0701a), c=(0, 0, 0.97))
# baudrier : bretelles, ceinture, mousqueton
for sgn in (-1, 1):
    curve_on(s, [(sgn * 0.17, 0.64), (sgn * 0.12, 0.5), (sgn * 0.05, 0.37)], 0.018, GY, off=0.015)
tube('bretelle_dos', [Vector((-0.2, 0.25, 0.64)), Vector((0, 0.36, 0.5)), Vector((0.2, 0.25, 0.64))], 0.018, M(GY))
belt('baudrier', s, 0.35, 0.05, 0.02, M(GY))
for sgn in (-1, 1): belt('cuisse', s, 0.27 + 0.0 * sgn, 0.025, 0.02, M(GY)) if sgn > 0 else None
p, n = on(s, 0, 0.33, 0.04)
lathe('mousqueton', [(0.035 + 0.008 * math.cos(t), 0.008 * math.sin(t)) for t in [2 * math.pi * i / 8 for i in range(8)]], M(0xc0c6ce, 0.25), c=(0, 0, 0), closed=True, seg=20).location = p
arms(OR, hand=0x6a5a4a)
# corde enroulée (main gauche, à droite de l'image)
hr = hand_pt(1)
for k in range(3):
    lo = lathe('corde', [(0.08 + 0.01 * math.cos(t) + k * 0.014, 0.01 * math.sin(t)) for t in [2 * math.pi * i / 8 for i in range(8)]], M(0xff8a2a, 0.6), c=(0, 0, 0), closed=True, seg=24, bone='LeftArm')
    lo.rotation_euler = (math.radians(80), 0, math.radians(15)); lo.location = hr + Vector((0.08, -0.02, -0.1 - k * 0.012))
legs(OR, 0x6a4a32)
finish(KEY, arm, body, OUT)
