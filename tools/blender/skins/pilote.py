import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'pilote'
NV = 0x1f2f6a; GO = 0xf2c040
b, s = zaki([NV, NV, SKIN], cuts=(0.3, 0.63))
cute(s, z=0.81)
decal('chemise', s, 0, 0.57, R_poly([(-0.1, 0.06), (0.1, 0.06), (0.0, -0.13)]), M(0xfafafa, 0.5), h=dome(0.004), off=0.002, seg=40)
decal('cravate', s, 0, 0.53, R_poly([(-0.018, 0.08), (0.018, 0.08), (0.028, -0.04), (0.0, -0.07), (-0.028, -0.04)]), M(0x1a2a6a), h=dome(0.006), off=0.006, seg=40)
for sgn in (-1, 1):
    curve_on(s, [(sgn * 0.1, 0.63), (sgn * 0.08, 0.55), (sgn * 0.02, 0.45)], 0.016, 0x2a3a7a, off=0.01)
    for z in (0.42, 0.34): button(s, sgn * 0.07, z, GO, 0.016)
p, n = on(s, 0.17, 0.52, 0.008)
slab('ailes', [(-0.07, 0.0), (-0.02, 0.012), (0, 0.02), (0.02, 0.012), (0.07, 0.0), (0.02, -0.01), (0, -0.015), (-0.02, -0.01)], 0.008, M(GO, 0.3), origin=tuple(p), u=(1, 0, 0), v=(0, -0.3, 1), smooth_pts=False)
cap(NV, z=1.0, rad=0.37, h=0.17, visor=0x101018, band=0x101018)
tube('galon', [Vector((-0.1, -0.33, 1.005)), Vector((0, -0.355, 1.0)), Vector((0.1, -0.33, 1.005))], 0.008, M(GO, 0.3))
slab('ailes_c', [(-0.08, 0.0), (-0.02, 0.014), (0, 0.025), (0.02, 0.014), (0.08, 0.0), (0.02, -0.012), (0, -0.02), (-0.02, -0.012)], 0.01, M(GO, 0.3), origin=(0, -0.365, 1.1), u=(1, 0, 0), v=(0, -0.15, 1), smooth_pts=False)
arms(NV)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    for k, z in enumerate((0.37, 0.34)):
        tube('galon_b', [(sgn * 0.465, 0, z + 0.01), (sgn * 0.47, 0, z)], 0.083, M(GO, 0.3), bone=bone)
legs(NV, 0x101010)
finish(KEY, arm, body, OUT)
