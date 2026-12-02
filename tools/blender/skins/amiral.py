import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'amiral'
NV = 0x24409a; GO = 0xf2c040; WH = 0xf8f8f8; FC = 0xf6f2f0
b, s = zaki([NV, NV, FC], cuts=(0.3, 0.63), skin=FC)
cute(s, z=0.81)
decal('chemise', s, 0, 0.58, R_poly([(-0.09, 0.05), (0.09, 0.05), (0.0, -0.1)]), M(WH, 0.5), h=dome(0.004), off=0.002, seg=40)
decal('cravate', s, 0, 0.56, R_poly([(-0.016, 0.06), (0.016, 0.06), (0.024, -0.03), (0.0, -0.05), (-0.024, -0.03)]), M(0x1a2a6a), h=dome(0.006), off=0.006, seg=40)
for sgn in (-1, 1):
    curve_on(s, [(sgn * 0.1, 0.63), (sgn * 0.07, 0.55), (sgn * 0.02, 0.47)], 0.016, 0x2e4cb0, off=0.01)
    for z in (0.44, 0.37): button(s, sgn * 0.07, z, GO, 0.016)
cap(WH, z=1.0, rad=0.37, h=0.17, visor=0x15151a, band=0x15151a)
tube('galon', [Vector((-0.1, -0.33, 1.005)), Vector((0, -0.355, 1.0)), Vector((0.1, -0.33, 1.005))], 0.008, M(GO, 0.3))
p0 = Vector((0, -0.36, 1.07))
tube('ancre', [p0 + Vector((0, 0, 0.04)), p0 + Vector((0, 0, -0.04))], 0.008, M(0x1a2a6a))
tube('ancre_b', [p0 + Vector((-0.035, 0, -0.01)), p0 + Vector((-0.02, 0, -0.04)), p0 + Vector((0, 0, -0.045)), p0 + Vector((0.02, 0, -0.04)), p0 + Vector((0.035, 0, -0.01))], 0.007, M(0x1a2a6a))
tube('ancre_t', [p0 + Vector((-0.02, 0, 0.025)), p0 + Vector((0.02, 0, 0.025))], 0.007, M(0x1a2a6a))
arms(NV, hand=WH)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    for z in (0.39, 0.36): tube('galon_b', [(sgn * 0.465, 0, z + 0.01), (sgn * 0.47, 0, z)], 0.083, M(GO, 0.3), bone=bone)
legs(NV, 0x15151a)
finish(KEY, arm, body, OUT)
