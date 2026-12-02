import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'capitaine'
BL = 0x5a8ad8; NV = 0x2a3f8a; GO = 0xf2c040
b, s = zaki([NV, BL, SKIN], cuts=(0.3, 0.63))
cute(s, z=0.86, mouth=None)
brow_lines(s, 0.93, 0.25, ang=0.0, col=0x5a3218, w=0.09, r=0.015)
bd = [(-0.26, 0.12), (-0.1, 0.1), (0.0, 0.08), (0.1, 0.1), (0.26, 0.12), (0.26, -0.06), (0.18, -0.2), (0.06, -0.26), (0.0, -0.27), (-0.06, -0.26), (-0.18, -0.2), (-0.26, -0.06)]
decal('barbe', s, 0, 0.68, R_poly(bd), M(0x7a4a26, 0.7), h=dome(0.05), off=0.004, rings=14, seg=80)
for sgn in (-1, 1): curve_on(s, [(0.0, 0.78), (sgn * 0.07, 0.785), (sgn * 0.14, 0.765)], 0.028, 0x6a3e1e, off=0.05)
p, n = on(s, 0, 0.82, 0.035); ell('nez', tuple(p), (0.045, 0.035, 0.035), M(0xf09a78))
belt('ceinture', s, 0.33, 0.06, 0.025, M(0x5a3218))
p, n = on(s, 0, 0.33, 0.035); sq('boucle', tuple(p), (0.045, 0.014, 0.035), p=6, material=M(GO, 0.3))
cap(NV, z=1.02, rad=0.36, h=0.17, visor=0x15151a, band=0x15151a)
tube('galon', [Vector((-0.1, -0.31, 1.03)), Vector((0, -0.335, 1.03)), Vector((0.1, -0.31, 1.03))], 0.012, M(GO, 0.3))
sq('insigne', (0, -0.345, 1.11), (0.04, 0.012, 0.04), p=2.0, material=M(GO, 0.3))
arms(BL)
legs(NV, 0x5a3218)
finish(KEY, arm, body, OUT)
