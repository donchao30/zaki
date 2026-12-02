import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'nageur'
TQ = 0x3ad0c8
b, s = zaki([TQ, SKIN], cuts=(0.36,))
cute(s, z=0.8)
# lunettes de natation turquoise
for sgn in (-1, 1):
    ring_on('lunette', s, sgn * 0.125, 0.81, 0.08, 0.065, 0.018, M(TQ, 0.25), n=24, off=0.025)
    decal('verre', s, sgn * 0.125, 0.81, R_ell(0.07, 0.056), M(0xb0f0ec, 0.1), h=dome(0.015), off=0.03)
belt('elastique', s, 0.82, 0.03, 0.02, M(TQ), a0=math.radians(10), a1=math.radians(170), closed=False)
curve_on(s, [(-0.045, 0.82), (0, 0.83), (0.045, 0.82)], 0.012, TQ, off=0.025)
arms(SKIN)
legs(SKIN, SKIN)
finish(KEY, arm, body, OUT)
