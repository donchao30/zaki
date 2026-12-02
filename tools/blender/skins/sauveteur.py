import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'sauveteur'
RD = 0xe8302a
b, s = zaki([RD, SKIN], cuts=(0.36,))
cute(s, z=0.82)
# short rouge avec cordon blanc
for sgn in (-1, 1):
    curve_on(s, [(sgn * 0.01, 0.34), (sgn * 0.03, 0.3), (sgn * 0.05, 0.26)], 0.008, 0xfafafa, off=0.008)
ring_on('noeud', s, 0, 0.34, 0.02, 0.012, 0.006, M(0xfafafa), n=12, off=0.01) if False else ell('noeud', tuple(on(s, 0, 0.345, 0.01)[0]), (0.018, 0.01, 0.012), M(0xfafafa))
# cordon rouge + sifflet
pts = [on(s, x, 0.52 + 0.55 * abs(x), 0.01)[0] for x in (-0.24, -0.16, -0.08, 0.0, 0.08, 0.16, 0.24)]
tube('cordon', pts, 0.008, M(RD))
p, n = on(s, 0, 0.5, 0.02); sq('sifflet', tuple(p), (0.03, 0.02, 0.02), p=2.6, material=M(RD, 0.35))
arms(SKIN)
# bouée orange dans la main gauche (à droite de l'image)
hr = hand_pt(1)
bo = lathe('bouee', [(0.07 + 0.045 * math.cos(t), 0.045 * math.sin(t)) for t in [2 * math.pi * i / 16 for i in range(16)]], M(0xff7a1a, 0.4), c=(0, 0, 0), closed=True, bone='LeftArm')
bo.rotation_euler = (math.radians(80), 0, math.radians(20)); bo.location = hr + Vector((0.08, -0.08, -0.04))
legs(SKIN, SKIN)
finish(KEY, arm, body, OUT)
