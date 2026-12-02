import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'princesse'
LB = 0xa6bfe8; PK = 0xf0a0c8
b, s = zaki([0xd8a0d0, LB], cuts=(0.2,), skin=LB)
cute(s, z=0.78, cheek_col=0xff8ab0, eye_h=0.055)
for sgn in (-1, 1):
    for k in range(2):
        a = math.radians(40 + k * 35)
        p, n = on(s, sgn * (0.125 + 0.045 * math.cos(a)), 0.78 + 0.055 * math.sin(a) + 0.01, 0.006)
        tube('cil', [p, p + Vector((sgn * 0.02 * math.cos(a), -0.005, 0.02))], 0.005, M(0x080404, 0.2))
# coiffure : casque-cheveux bleu glacier avec frange en vague
hair_cap(s, 0xe6eefc, z=0.92, w=0.37, h=0.26, back=False, fringe=[(-0.39, -0.12), (-0.3, -0.06), (-0.15, -0.03), (0.0, 0.0), (0.15, -0.03), (0.3, -0.06), (0.39, -0.12)], thick=0.03)
for sgn in (-1, 1):
    tube('meche', [Vector((sgn * 0.38, -0.05, 0.9)), Vector((sgn * 0.42, -0.02, 0.72)), Vector((sgn * 0.4, 0.0, 0.58))], 1.0, M(0xe6eefc, 0.5), taper=[0.07, 0.07, 0.04])
# diadème
lathe('diademe', [(0.2, 0.0), (0.21, 0.0), (0.21, 0.04), (0.2, 0.04)], M(0xe6ecf6, 0.25), c=(0, 0.02, 1.11))
for k in range(5):
    a = -math.pi / 2 + (k - 2) * 0.45; x, y = 0.205 * math.cos(a), 0.02 + 0.205 * math.sin(a)
    cone('pic', (x, y, 1.19), 0.03, 0.004, 0.09 if k != 2 else 0.13, M(0xe6ecf6, 0.25), axis=(0, 0, 1), seg=12)
ell('joyau', (0, -0.2, 1.16), (0.025, 0.012, 0.03), M(0xff5aa0, 0.2))
# armure : plastron, ceinture et pan rose
belt('ceinture', s, 0.36, 0.05, 0.02, M(PK))
p, n = on(s, 0, 0.36, 0.03); ell('broche', tuple(p), (0.04, 0.014, 0.03), M(0xff5aa0, 0.3))
decal('pan', s, 0, 0.25, R_poly([(-0.09, 0.08), (0.09, 0.08), (0.0, -0.12)]), M(PK), h=dome(0.01), off=0.004, seg=48)
arms(0xd8a0d0)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('epauliere', (sgn * 0.36, 0.0, 0.56), (0.11, 0.11, 0.08), M(LB, 0.3), bone=bone)
legs(0xd8a0d0, 0x9aaac8)
finish(KEY, arm, body, OUT)
