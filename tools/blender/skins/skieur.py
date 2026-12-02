import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'skieur'
GR = 0x46c83a
b, s = zaki([GR, GR, SKIN], cuts=(0.3, 0.64))
cute(s, z=0.8)
hair_cap(s, 0x7a4a26, z=0.93, w=0.38, h=0.28, fringe=[(-0.38, -0.06), (-0.2, -0.02), (-0.1, -0.08), (0.0, -0.03), (0.12, -0.08), (0.25, -0.03), (0.38, -0.06)])
# doudoune : boudins horizontaux, col montant, fermeture
for z in (0.4, 0.5): belt('boudin', s, z, 0.02, 0.012, M(0x3aa830))
belt('col', s, 0.63, 0.08, 0.035, M(GR))
curve_on(s, [(0, 0.6), (0, 0.3)], 0.009, 0x2a8a26)
belt('taille', s, 0.3, 0.035, 0.02, M(0x2a8a26))
arms(GR, hand=0x2a3a8a)
legs(0x2a8a26, 0x8a929c)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    slab('ski', [(-0.04, -0.2), (0.04, -0.2), (0.045, 0.16), (0.0, 0.24), (-0.045, 0.16)], 0.016, M(0x46c83a, 0.4), origin=(sgn * 0.15, -0.04, 0.008), u=(1, 0, 0), v=(0, -1, 0), bone=bone, smooth_pts=False)
# skis portés (main droite, à gauche de l'image) et bâtons (main gauche)
hl = hand_pt(-1)
for dx in (-0.03, 0.03):
    slab('ski_m', [(-0.035, -0.4), (0.035, -0.4), (0.035, 0.32), (0.0, 0.42), (-0.035, 0.32)], 0.016, M(0xa0e040, 0.4), origin=tuple(hl + Vector((-0.05 + dx, -0.06, 0.1))), u=(1, 0, 0), v=(0, 0, 1), bone='RightArm', smooth_pts=False)
hr = hand_pt(1)
for dx in (-0.025, 0.025):
    tube('baton', [hr + Vector((dx, -0.04, 0.12)), hr + Vector((dx + 0.03, -0.04, -0.3))], 0.008, M(0x3a6ad8, 0.3), bone='LeftArm')
finish(KEY, arm, body, OUT)
