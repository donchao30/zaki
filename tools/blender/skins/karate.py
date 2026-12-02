import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'karate'
WH = 0xf8f8f6
b, s = zaki([WH, WH, SKIN], cuts=(0.2, 0.62))
cute(s, z=0.8)
brow_lines(s, 0.875, 0.25, ang=0.35, col=0x2a1208, w=0.09, r=0.013)
decal('torse', s, 0, 0.56, R_poly([(-0.14, 0.07), (0.14, 0.07), (0.0, -0.16)]), M(SKIN), h=lambda r: 0.002, off=0.002, seg=40)
for sgn in (-1, 1): curve_on(s, [(sgn * 0.14, 0.63), (sgn * 0.07, 0.52), (0.0, 0.42)], 0.016, 0xe6e6e2, off=0.01)
belt('ceinture', s, 0.36, 0.06, 0.022, M(0x1a1a1e))
p, n = on(s, 0, 0.36, 0.03); ell('noeud', tuple(p), (0.045, 0.02, 0.035), M(0x1a1a1e))
for sgn in (-1, 1):
    slab('pan', [(-0.02, 0), (0.02, 0), (0.03 + 0.02 * sgn, -0.15), (-0.01 + 0.02 * sgn, -0.15)], 0.02, M(0x1a1a1e), origin=tuple(p + Vector((sgn * 0.02, -0.01, -0.01))), u=(1, 0, 0), v=(sgn * 0.2, -0.1, 1), smooth_pts=False)
# poings fermés en garde
stub_arms(0, sh=(0.34, 0.56), hand=(0.42, 0.46), r=0.085, r2=0.08, material=M(WH))
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('poing', (sgn * 0.4, -0.12, 0.45), (0.07, 0.07, 0.065), M(SKIN), bone=bone)
legs(WH, SKIN)
finish(KEY, arm, body, OUT)
