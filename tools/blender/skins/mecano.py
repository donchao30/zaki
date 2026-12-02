import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'mecano'
GY = 0x8a8f98; GD = 0x6e737c
b, s = zaki([GY, GY, SKIN], cuts=(0.3, 0.63))
cute(s, z=0.8)
for sgn in (-1, 1):
    decal('col', s, sgn * 0.08, 0.61, R_poly([(-0.08 * sgn, 0.035), (0.08 * sgn, 0.035), (0.0, -0.06)]), M(GD), h=dome(0.008), off=0.004, seg=40)
    decal('poche', s, sgn * 0.16, 0.5, R_poly([(-0.06, 0.045), (0.06, 0.045), (0.06, -0.045), (-0.06, -0.045)]), M(GD), h=dome(0.004), off=0.002, seg=40)
    decal('poche_b', s, sgn * 0.2, 0.28, R_poly([(-0.07, 0.05), (0.07, 0.05), (0.07, -0.05), (-0.07, -0.05)]), M(GD), h=dome(0.004), off=0.002, seg=40)
curve_on(s, [(0, 0.6), (0, 0.2)], 0.01, GD)
p, n = on(s, 0.17, 0.53, 0.012)
tube('cle_poche', [p, p + Vector((0.0, -0.005, 0.05))], 0.008, M(0xb8bec6, 0.3))
cap(GY, z=0.99, rad=0.36, h=0.18, visor=GD, visor_len=0.14)
arms(GY, hand=0x2a2a2e)
# clé à molette dans la main gauche (à droite de l'image)
hr = hand_pt(1)
tube('cle', [hr + Vector((0, 0, 0.06)), hr + Vector((0.05, -0.01, -0.22))], 0.024, M(0xb8bec6, 0.3), bone='LeftArm')
slab('machoire', [(-0.06, 0), (0.06, 0), (0.065, 0.07), (0.02, 0.085), (0.016, 0.035), (-0.016, 0.035), (-0.02, 0.085), (-0.065, 0.07)], 0.026, M(0xb8bec6, 0.3), origin=tuple(hr + Vector((0.055, -0.01, -0.25))), u=(1, 0, 0), v=(0, 0, -1), bone='LeftArm', smooth_pts=False)
legs(GY, 0x2a2a2e)
finish(KEY, arm, body, OUT)
