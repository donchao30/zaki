import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'boxeur'
RD = 0xe0302a
b, s = zaki([RD, SKIN], cuts=(0.36,))
cute(s, z=0.82, mouth='smile')
brow_lines(s, 0.89, 0.25, ang=0.35, col=0x3a2010, w=0.09, r=0.013)
belt('ceinture', s, 0.38, 0.05, 0.022, M(0xfafafa))
# bras levés, gants rouges
stub_arms(0, sh=(0.34, 0.58), hand=(0.5, 0.82), r=0.08, r2=0.075, material=M(SKIN))
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('gant', (sgn * 0.52, -0.02, 0.88), (0.11, 0.1, 0.11), M(RD, 0.35), bone=bone)
    ell('pouce', (sgn * 0.45, -0.07, 0.86), (0.04, 0.04, 0.05), M(RD, 0.35), bone=bone)
    tube('poignet', [(sgn * 0.51, -0.02, 0.79), (sgn * 0.51, -0.02, 0.76)], 0.08, M(0xfafafa), bone=bone)
legs(SKIN, RD)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    tube('chaussette', [(sgn * 0.15, 0, 0.1), (sgn * 0.15, 0, 0.06)], 0.093, M(0xfafafa), bone=bone)
finish(KEY, arm, body, OUT)
