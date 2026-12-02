import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'mecha'
WH = 0xeceef2; GY = 0x9aa0aa
b, s = zaki([WH], cuts=())
f = decal('visage', s, 0, 0.82, R_ell(0.23, 0.2), M(0xf4efe8, 0.5), h=dome(0.012), off=0.006, rings=12, seg=60)
fs = Surf(f)
face(fs, 0, 0.83, 0.2, 0.045, style='black', brows=False, cheeks=False, mouth=None, eye_h=0.058)
curve_on(fs, [(-0.02, 0.75), (0.02, 0.75)], 0.008, 0x2a2a2a, off=0.006)
ring_on('bord', s, 0, 0.82, 0.26, 0.23, 0.035, M(GY, 0.35), n=36, off=0.015)
for sgn in (-1, 1): ell('oreillette', (sgn * 0.38, 0.0, 0.85), (0.04, 0.08, 0.08), M(GY, 0.35))
pn = decal('panneau', s, 0, 0.5, R_poly([(-0.13, 0.08), (0.13, 0.08), (0.13, -0.08), (-0.13, -0.08)]), M(0xd8dce4, 0.4), h=dome(0.012), off=0.006, seg=48)
ps = Surf(pn)
decal('ecran', ps, -0.03, 0.52, R_poly([(-0.06, 0.03), (0.06, 0.03), (0.06, -0.03), (-0.06, -0.03)]), M(0x2a8a4a, 0.2, emit=0.6), h=lambda r: 0.002, off=0.003, seg=24)
for x, z, c in ((0.08, 0.53, 0xe04a4a), (0.08, 0.47, 0x46b84a), (-0.06, 0.46, 0xffc23a), (-0.01, 0.46, 0x2e6ff0)): decal('bouton', ps, x, z, R_ell(0.017, 0.017), M(c, 0.3), h=dome(0.007), off=0.003)
decal('drapeau', s, -0.25, 0.55, R_poly([(-0.035, 0.025), (0.035, 0.025), (0.035, -0.025), (-0.035, -0.025)]), M(0xe04a4a), h=lambda r: 0.002, off=0.003, seg=24)
belt('ceinture', s, 0.33, 0.05, 0.02, M(GY, 0.4))
sq('sac', (0, 0.36, 0.6), (0.27, 0.1, 0.25), p=4, material=M(0xdcdfe6))
arms(WH, hand=0xdcdfe6, hand_r=0.075)
legs(0xd8c8e8, GY)
finish(KEY, arm, body, OUT)
