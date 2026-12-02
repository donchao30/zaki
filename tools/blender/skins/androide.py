import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'androide'
SV = 0xb4bcc8; SD = 0x7a828e; CY = 0x3ee0ff
b, s = zaki([SV], cuts=(), p=2.6)
v = decal('visiere', s, 0, 0.85, R_poly([(-0.28, 0.07), (0.28, 0.07), (0.3, -0.06), (-0.3, -0.06)]), M(0x1a1e2a, 0.15), h=dome(0.016), off=0.006, rings=12, seg=70)
decal('lueur', Surf(v), 0, 0.85, R_poly([(-0.22, 0.025), (0.22, 0.025), (0.22, -0.025), (-0.22, -0.025)]), M(CY, 0.2, emit=2.0), h=dome(0.005), off=0.003, seg=40)
curve_on(s, [(-0.05, 0.74), (0.05, 0.74)], 0.01, 0x3a3e46, off=0.006)
for sgn in (-1, 1):
    ell('oreille', (sgn * 0.38, 0, 0.86), (0.05, 0.08, 0.08), M(SD, 0.3)); ell('voyant', (sgn * 0.42, 0, 0.86), (0.015, 0.04, 0.04), M(CY, 0.2, emit=1.5))
c = decal('coeur', s, 0, 0.55, R_ell(0.05, 0.05), M(CY, 0.2, emit=2.0), h=dome(0.02), off=0.006)
ring_on('bague', s, 0, 0.55, 0.06, 0.06, 0.014, M(SD, 0.3), n=24, off=0.02)
for k in range(3): curve_on(s, [(-0.13, 0.44 - k * 0.04), (0.0, 0.41 - k * 0.04), (0.13, 0.44 - k * 0.04)], 0.01, M(CY, 0.2, emit=1.2), off=0.006)
for sgn in (-1, 1):
    curve_on(s, [(sgn * 0.12, 0.62), (sgn * 0.22, 0.56), (sgn * 0.25, 0.42)], 0.01, SD, off=0.004)
belt('ceinture', s, 0.33, 0.04, 0.015, M(SD, 0.3))
arms(SV, hand=SD)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('epaule', (sgn * 0.37, 0, 0.56), (0.1, 0.1, 0.1), M(SD, 0.3), bone=bone)
    tube('bande', [(sgn * 0.43, 0, 0.45), (sgn * 0.445, 0, 0.43)], 0.088, M(CY, 0.2, emit=1.0), bone=bone)
legs(SV, SD)
finish(KEY, arm, body, OUT)
