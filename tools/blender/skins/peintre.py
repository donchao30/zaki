import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'peintre'
WH = 0xf7f4ee
b, s = zaki([0x2e8a4a, WH, SKIN], cuts=(0.24, 0.63))
cute(s, z=0.82)
# taches de peinture sur la blouse
for (x, z, r, c) in ((-0.22, 0.48, 0.035, 0x46b84a), (0.2, 0.52, 0.03, 0xffc93a), (-0.1, 0.34, 0.03, 0xe8433a), (0.15, 0.32, 0.035, 0x8a4ee0), (0.27, 0.4, 0.025, 0x2e8ef0), (-0.27, 0.36, 0.025, 0xff8a1e), (0.05, 0.42, 0.02, 0x46b84a)):
    decal('tache', s, x, z, R_poly([(r * (1 + 0.35 * math.sin(3 * a)) * math.cos(a), r * (1 + 0.35 * math.sin(3 * a)) * math.sin(a)) for a in [2 * math.pi * i / 18 for i in range(18)]]), M(c), h=dome(0.004), off=0.002, seg=48)
# foulard bleu noué
belt('foulard', s, 0.63, 0.06, 0.03, M(0x3a8ee8))
p, n = on(s, 0, 0.6, 0.035)
slab('pointe', [(-0.1, 0.02), (0.1, 0.02), (0.0, -0.12)], 0.025, M(0x3a8ee8), origin=tuple(p), u=(1, 0, 0), v=(0, -0.2, 1))
for sgn in (-1, 1): slab('pan', [(0, 0.0), (0.07, -0.04), (0.06, -0.09), (0.0, -0.03)], 0.02, M(0x3a8ee8), origin=tuple(p + Vector((sgn * 0.03, -0.01, 0.0))), u=(sgn, 0, 0), v=(0, -0.2, 1))
# béret rouge
lathe('beret', [(0.3, 0.0), (0.4, 0.04), (0.39, 0.09), (0.28, 0.13), (0.0, 0.14)], M(0xe0302a), c=(0.04, 0.0, 1.0))
tube('queue', [(0.04, 0, 1.13), (0.05, 0, 1.17)], 0.012, M(0xe0302a))
arms(WH)
# pinceau (gauche de l'image) et palette (droite)
hl = hand_pt(-1)
tube('pinceau', [hl + Vector((0, 0, -0.14)), hl + Vector((-0.02, -0.01, 0.2))], 0.016, M(0x9a6a36), bone='RightArm')
cone('poils', tuple(hl + Vector((-0.022, -0.01, 0.25))), 0.022, 0.006, 0.08, M(0x2e8ef0), axis=(-0.05, 0, 1), bone='RightArm')
hr = hand_pt(1)
pal = [(0.13 * math.cos(a) * (1 + 0.15 * math.cos(2 * a)), 0.1 * math.sin(a)) for a in [2 * math.pi * i / 20 for i in range(20)]]
slab('palette', pal, 0.022, M(0xc98a4a, 0.5), origin=tuple(hr + Vector((0.06, -0.06, 0.02))), u=(1, 0, 0), v=(0, -0.2, 1), bone='LeftArm')
for (dx, dz, c) in ((-0.05, 0.05, 0xe8433a), (0.0, 0.065, 0xffc93a), (0.05, 0.05, 0x46b84a), (0.08, 0.0, 0x2e8ef0), (0.05, -0.05, 0x8a4ee0)):
    ell('godet', tuple(hr + Vector((0.06 + dx, -0.075, 0.02 + dz))), (0.02, 0.01, 0.02), M(c, 0.3), bone='LeftArm')
legs(0x2e8a4a, 0x5a3a22)
finish(KEY, arm, body, OUT)
