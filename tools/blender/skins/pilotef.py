import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'pilotef'
YL = 0xffd21e; BK = 0x18181c
b, s = zaki([YL], cuts=())
# visière noire avec yeux visibles
v = decal('visiere', s, 0, 0.83, R_poly([(-0.3, 0.1), (0.3, 0.1), (0.32, -0.06), (0.2, -0.12), (-0.2, -0.12), (-0.32, -0.06)]), M(BK, 0.15), h=dome(0.02), off=0.006, rings=12, seg=70)
vs = Surf(v)
for sgn in (-1, 1):
    e = decal('oeil', vs, sgn * 0.1, 0.83, R_ell(0.04, 0.048), M(0xffffff, 0.2, emit=0.4), h=dome(0.008), off=0.003)
    decal('pup', Surf(e), sgn * 0.1, 0.825, R_ell(0.022, 0.028), M(0x101010, 0.15), h=dome(0.004), off=0.002)
decal('reflet_v', vs, -0.18, 0.88, R_ell(0.05, 0.015), M(0x6a6a7a, 0.1), h=dome(0.003), off=0.004, rot=0.3)
# bandes noires : verticale devant, ceinture
curve_on(s, [(0, 0.66), (0, 0.5), (0, 0.34)], 0.022, BK, off=0.004)
belt('ceinture', s, 0.36, 0.035, 0.015, M(BK))
belt('col', s, 0.66, 0.035, 0.015, M(BK))
arms(YL, hand=BK)
legs(YL, BK)
finish(KEY, arm, body, OUT)
