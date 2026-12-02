import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'sumo'
b, s = zaki([0xe8d0a8, SKIN], cuts=(0.32,), r=(0.42, 0.37, 0.5))
cute(s, z=0.8)
brow_lines(s, 0.875, 0.25, ang=0.3, col=0x2a1208, w=0.09, r=0.013)
hair_cap(s, 0x1a1a22, z=0.95, w=0.36, h=0.15, fringe=[(-0.36, 0.0), (0.0, 0.03), (0.36, 0.0)], thick=0.02)
ell('chignon', (0, 0.05, 1.14), (0.06, 0.08, 0.05), M(0x1a1a22, 0.5))
ell('chignon2', (0, 0.0, 1.18), (0.05, 0.05, 0.04), M(0x1a1a22, 0.5))
# mawashi : ceinture épaisse beige
belt('mawashi', s, 0.3, 0.09, 0.03, M(0xd8c098))
decal('pan', s, 0, 0.2, R_poly([(-0.05, 0.05), (0.05, 0.05), (0.04, -0.08), (-0.04, -0.08)]), M(0xd8c098), h=dome(0.01), off=0.004, seg=40)
for sgn in (-1, 1): decal('nombril', s, 0, 0.47, R_ell(0.012, 0.012), M(0xd89a78), h=lambda r: 0.0005, off=0.001) if sgn > 0 else None
arms(SKIN, r=0.095)
legs(SKIN, SKIN, r=0.1)
finish(KEY, arm, body, OUT)
