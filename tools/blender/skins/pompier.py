import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'pompier'
RD = 0xd92b26; YL = 0xffd23a
b, s = zaki([RD, RD, RD, RD, RD, RD, SKIN], cuts=(0.25, 0.29, 0.38, 0.42, 0.5, 0.63))
for o, c in ((b, None),): pass
stripes(b, (0, 0, 1), [0.25, 0.28, 0.42, 0.45, 0.63], [M(RD), M(YL), M(RD), M(YL), M(RD), M(SKIN)])
cute(s, z=0.81)
belt('ceinture', s, 0.34, 0.05, 0.02, M(0x151515))
p, n = on(s, 0, 0.34, 0.03); sq('boucle', tuple(p), (0.04, 0.012, 0.028), p=6, material=M(YL, 0.3))
# col et fermeture
for sgn in (-1, 1):
    decal('col', s, sgn * 0.08, 0.61, R_poly([(-0.08 * sgn, 0.035), (0.08 * sgn, 0.035), (0.0, -0.06)]), M(0xb81e1a), h=dome(0.008), off=0.004, seg=40)
curve_on(s, [(0, 0.6), (0, 0.47)], 0.01, 0xa81a16)
for z in (0.56, 0.5): button(s, 0.03, z, 0x222222, 0.012)
# casque de pompier : calotte, crête, bord arrière, écusson flamme
cap(RD, z=0.97, rad=0.37, h=0.27, rond=True)
lathe('bord', [(0.0, -0.01), (0.39, -0.006), (0.415, 0.0), (0.4, 0.02), (0.0, 0.015)], M(RD), c=(0, 0.06, 0.975), sy=1.1)
tube('crete', [(0, -0.3, 1.13), (0, -0.15, 1.24), (0, 0.1, 1.24), (0, 0.3, 1.13)], 0.024, M(0xb81e1a))
sq('ecusson', (0, -0.36, 1.1), (0.075, 0.02, 0.07), p=2.4, material=M(0x151515))
slab('flamme', [(0, -0.045), (0.035, -0.02), (0.025, 0.02), (0.008, 0.05), (0.0, 0.025), (-0.015, 0.045), (-0.035, 0.0), (-0.03, -0.03)], 0.012, M(YL, 0.35), origin=(0, -0.383, 1.1), u=(1, 0, 0), v=(0, -0.1, 1))
arms(RD, hand=0x151515)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    tube('bande_bras', [(sgn * 0.43, 0, 0.45), (sgn * 0.445, 0, 0.43)], 0.088, M(YL), bone=bone)
# hache dans la main droite (à gauche de l'image)
hl = hand_pt(-1)
tube('manche', [hl + Vector((0, 0, -0.16)), hl + Vector((0, 0, 0.32))], 0.024, M(0x8a5a2e), bone='RightArm')
slab('fer', [(0, -0.07), (0.0, 0.07), (-0.15, 0.1), (-0.17, -0.1)], 0.025, M(0x9aa3ad, 0.35), origin=tuple(hl + Vector((-0.01, 0, 0.27))), u=(1, 0, 0), v=(0, 0, 1), bone='RightArm', smooth_pts=False)
legs(RD, 0x151515)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    tube('bande_j', [(sgn * 0.15, 0, 0.12), (sgn * 0.15, 0, 0.1)], 0.093, M(YL), bone=bone)
finish(KEY, arm, body, OUT)
