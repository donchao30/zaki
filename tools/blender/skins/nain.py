import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'nain'
BR = 0x8a4a22; GO = 0xd8a030; GY = 0x9aa0aa
b, s = zaki([0x5a5f6a, 0xb06a3a, SKIN], cuts=(0.26, 0.62), r=(0.4, 0.34, 0.5))
cute(s, z=0.82, mouth=None, cheeks=True)
brow_lines(s, 0.885, 0.25, ang=0.3, col=0x6a3214, w=0.1, r=0.018)
# grande barbe brune + moustache
bd = [(-0.24, 0.1), (-0.1, 0.12), (0.0, 0.1), (0.1, 0.12), (0.24, 0.1), (0.25, -0.08), (0.17, -0.24), (0.06, -0.32), (0.0, -0.34), (-0.06, -0.32), (-0.17, -0.24), (-0.25, -0.08)]
decal('barbe', s, 0, 0.62, R_poly(bd), M(0x9a5426, 0.7), h=dome(0.06), off=0.004, rings=14, seg=80)
for sgn in (-1, 1):
    curve_on(s, [(0.0, 0.73), (sgn * 0.07, 0.735), (sgn * 0.14, 0.71), (sgn * 0.17, 0.68)], 0.03, 0x9a5426, off=0.05)
p, n = on(s, 0, 0.77, 0.035); ell('nez', tuple(p), (0.045, 0.035, 0.035), M(0xf0a07c))
# casque viking : dôme acier, bandeau doré, cornes
lathe('casque', [(0.37, 0.0), (0.37, 0.08), (0.3, 0.2), (0.16, 0.27), (0.0, 0.29)], M(GY, 0.35), c=(0, 0.02, 0.97))
lathe('bandeau', [(0.38, -0.01), (0.39, 0.0), (0.39, 0.06), (0.38, 0.07)], M(GO, 0.35), c=(0, 0.02, 0.97))
tube('nasal', [(0, -0.33, 1.2), (0, -0.37, 1.05), (0, -0.37, 0.95)], 0.02, M(GO, 0.35))
tube('arete', [(0, -0.3, 1.18), (0, -0.1, 1.26), (0, 0.15, 1.24)], 0.02, M(GO, 0.35))
for sgn in (-1, 1):
    tube('corne', [(sgn * 0.33, 0.02, 1.08), (sgn * 0.46, 0.02, 1.15), (sgn * 0.5, 0.02, 1.27), (sgn * 0.47, 0.02, 1.34)], 1.0, M(0xf2ead8, 0.4), taper=[0.05, 0.04, 0.025, 0.008])
# ceinture et bracelets dorés
belt('ceinture', s, 0.32, 0.06, 0.03, M(0x5a3218))
p, n = on(s, 0, 0.32, 0.035); sq('boucle', tuple(p), (0.05, 0.014, 0.04), p=6, material=M(GO, 0.35))
arms(0xb06a3a, hand=0x8a4a22, cuff=GO)
# bâton (main gauche, à droite de l'image)
hr = hand_pt(1)
tube('baton', [hr + Vector((0, 0, -0.3)), hr + Vector((0.01, 0, 0.42))], 0.02, M(0x7a4a22), bone='LeftArm')
legs(0x5a5f6a, 0x5a3218)
finish(KEY, arm, body, OUT)
