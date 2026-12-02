import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'spationaute'
WH = 0xf2f2f6; GY = 0xb0b4c0; RD = 0xe8402a
b, s = zaki([WH], cuts=())
v = decal('visiere', s, 0, 0.84, R_ell(0.27, 0.22), M(0x1a1e3a, 0.08), h=dome(0.03), off=0.006, rings=12, seg=70)
vs = Surf(v)
for sgn in (-1, 1):
    e = decal('oeil', vs, sgn * 0.09, 0.83, R_ell(0.035, 0.045), M(0xffffff, 0.2, emit=0.5), h=dome(0.006), off=0.003)
decal('reflet', vs, 0.13, 0.94, R_ell(0.04, 0.025), M(0xffffff, 0.1, emit=0.6), h=dome(0.004), off=0.004, rot=-0.5)
ring_on('bord', s, 0, 0.84, 0.29, 0.24, 0.03, M(GY, 0.35), n=36, off=0.015)
for sgn in (-1, 1): ell('oreillette', (sgn * 0.38, 0.0, 0.86), (0.045, 0.09, 0.09), M(GY, 0.35))
pn = decal('panneau', s, 0, 0.47, R_poly([(-0.12, 0.06), (0.12, 0.06), (0.12, -0.06), (-0.12, -0.06)]), M(0xe4e6ec, 0.4), h=dome(0.012), off=0.006, seg=48)
ps = Surf(pn)
for x, c in ((-0.05, RD), (0.05, 0x2e8ef0)): decal('bouton', ps, x, 0.46, R_ell(0.026, 0.026), M(c, 0.3), h=dome(0.008), off=0.003)
decal('ecusson', s, 0.25, 0.56, R_ell(0.045, 0.045), M(0x2a4ab0, 0.4), h=dome(0.004), off=0.004)
decal('badge', s, -0.24, 0.57, R_poly([(-0.04, 0.02), (0.04, 0.02), (0.04, -0.02), (-0.04, -0.02)]), M(0x8a90a0, 0.4), h=dome(0.004), off=0.004, seg=24)
belt('ceinture', s, 0.33, 0.04, 0.02, M(GY, 0.4))
sq('sac', (0, 0.36, 0.6), (0.27, 0.1, 0.25), p=4, material=M(0xe4e6ec))
arms(WH, hand=0xe4e6ec, hand_r=0.075)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')): tube('poignet', [(sgn * 0.465, 0, 0.33), (sgn * 0.475, 0, 0.31)], 0.08, M(RD, 0.4), bone=bone)
legs(WH, GY)
finish(KEY, arm, body, OUT)
