import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'cosmo'
WH = 0xeef0f4; GY = 0xa8aeb8
b, s = zaki([WH], cuts=())
# visage blanc dans le casque, bord gris épais
f = decal('visage', s, 0, 0.82, R_ell(0.23, 0.2), M(0xf6f2ee, 0.5), h=dome(0.012), off=0.006, rings=12, seg=60)
face(Surf(f), 0, 0.83, 0.2, 0.045, style='black', brows=False, cheeks=False, mouth=None, eye_h=0.058)
ring_on('bord', s, 0, 0.82, 0.26, 0.23, 0.035, M(GY, 0.35), n=36, off=0.015)
decal('vitre', s, -0.1, 0.92, R_ell(0.05, 0.03), M(0xffffff, 0.1, emit=0.3), h=dome(0.002), off=0.03, rot=0.4)
for sgn in (-1, 1): ell('oreillette', (sgn * 0.38, 0.0, 0.85), (0.04, 0.08, 0.08), M(GY, 0.35))
# panneau de poitrine, drapeau, ceinture
pn = decal('panneau', s, 0, 0.5, R_poly([(-0.12, 0.07), (0.12, 0.07), (0.12, -0.07), (-0.12, -0.07)]), M(0xd8dce4, 0.4), h=dome(0.012), off=0.006, seg=48)
ps = Surf(pn)
for x, c in ((-0.06, 0xe04a4a), (0.0, 0x46b84a), (0.06, 0x2e6ff0)): decal('bouton', ps, x, 0.48, R_ell(0.02, 0.02), M(c, 0.3), h=dome(0.008), off=0.003)
decal('ecran', ps, 0, 0.53, R_poly([(-0.06, 0.015), (0.06, 0.015), (0.06, -0.015), (-0.06, -0.015)]), M(0x2a3a4a, 0.2), h=lambda r: 0.002, off=0.003, seg=24)
decal('drapeau', s, -0.25, 0.55, R_poly([(-0.035, 0.025), (0.035, 0.025), (0.035, -0.025), (-0.035, -0.025)]), M(0xe04a4a), h=lambda r: 0.002, off=0.003, seg=24)
belt('ceinture', s, 0.34, 0.05, 0.02, M(GY, 0.4))
sq('sac', (0, 0.36, 0.6), (0.27, 0.1, 0.25), p=4, material=M(0xdcdfe6))
arms(WH, hand=0xdcdfe6, hand_r=0.075)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')): tube('poignet', [(sgn * 0.465, 0, 0.33), (sgn * 0.475, 0, 0.31)], 0.08, M(GY, 0.4), bone=bone)
legs(WH, GY)
finish(KEY, arm, body, OUT)
