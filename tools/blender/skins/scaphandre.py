import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'scaphandre'
BZ = 0xd8963a; BE = 0xc8a878; BR = 0x6a4a32
b, s = zaki([BE, BE, BZ], cuts=(0.3, 0.64))
# casque de scaphandrier : hublot avant, hublots latéraux, collerette
hc = lathe('casque', [(0.0, -0.02), (0.36, 0.0), (0.4, 0.15), (0.38, 0.32), (0.28, 0.46), (0.12, 0.52), (0.0, 0.53)], M(BZ, 0.3), c=(0, 0, 0.64))
lathe('collerette', [(0.39, -0.03), (0.42, 0.0), (0.42, 0.05), (0.39, 0.07)], M(0xb87a2a, 0.3), c=(0, 0, 0.62))
hs = Surf(hc)
g = decal('hublot', hs, 0, 0.85, R_ell(0.15, 0.15), M(0x5a8ab8, 0.1), h=dome(0.01), off=0.004, seg=48)
gs = Surf(g)
face(gs, 0, 0.86, 0.13, 0.03, style='black', brows=False, mouth='smile', mouth_dz=0.06, mouth_w=0.03, eye_h=0.038)
ring_on('cadre', hs, 0, 0.85, 0.165, 0.165, 0.03, M(0xb87a2a, 0.3), n=32, off=0.02)
for a in (45, 135): 
    ca = math.radians(a)
    curve_on(hs, [(0.15 * math.cos(ca), 0.85 + 0.15 * math.sin(ca)), (-0.15 * math.cos(ca), 0.85 - 0.15 * math.sin(ca))], 0.008, 0xb87a2a, off=0.025)
for sgn in (-1, 1):
    hl, hn = hs.hit(0, 0.86, d=(-sgn, 0, 0))[:2]
    ell('hublot_l', tuple(hl + hn * 0.02), (0.02, 0.09, 0.09), M(0xb87a2a, 0.3)); ell('vitre_l', tuple(hl + hn * 0.035), (0.01, 0.06, 0.06), M(0x5a8ab8, 0.1))
lathe('dessus', [(0.0, 0.0), (0.06, 0.0), (0.06, 0.05), (0.0, 0.05)], M(0xb87a2a, 0.3), c=(0, 0, 1.16))
belt('ceinture', s, 0.34, 0.05, 0.02, M(BR))
p, n = on(s, 0, 0.34, 0.03); sq('boucle', tuple(p), (0.04, 0.012, 0.03), p=6, material=M(0xa8aeb8, 0.3))
arms(BE, hand=BR, hand_r=0.075)
legs(BE, BR)
finish(KEY, arm, body, OUT)
