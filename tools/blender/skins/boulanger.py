import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'boulanger'
CR = 0xf6ead8
b, s = zaki([0x7a4a22, 0xf2c890, SKIN], cuts=(0.24, 0.62))
cute(s, z=0.8)
decal('tablier', s, 0, 0.4, R_poly([(-0.2, 0.22), (0.2, 0.22), (0.24, 0.0), (0.27, -0.2), (-0.27, -0.2), (-0.24, 0.0)]), M(CR, 0.6), h=dome(0.012), off=0.004, rings=12, seg=80)
belt('lien', s, 0.42, 0.025, 0.012, M(CR, 0.6))
# toque de boulanger
lathe('toque_b', [(0.3, 0.0), (0.31, 0.02), (0.31, 0.2), (0.3, 0.22)], M(CR, 0.6), c=(0, 0, 1.0))
for (x, y, z, r) in ((0, 0, 1.34, 0.2), (-0.16, 0, 1.28, 0.16), (0.16, 0, 1.28, 0.16), (0, -0.14, 1.28, 0.15), (0, 0.14, 1.28, 0.15), (-0.1, -0.1, 1.36, 0.13), (0.1, -0.1, 1.36, 0.13)):
    ell('nuage', (x, y, z), (r, r, r * 0.9), M(CR, 0.6))
arms(0xf2c890)
# rouleau à pâtisserie tenu à deux mains devant le ventre
stub_arms(0, sh=(0.34, 0.56), hand=(0.36, 0.34), r=0.085, r2=0.08, material=M(0xf2c890)) if False else None
a = Vector((-0.3, -0.36, 0.33)); c = Vector((0.3, -0.36, 0.33))
tube('rouleau', [a, c], 0.06, M(0xe0b070, 0.5))
tube('poignee_a', [a, a + Vector((-0.12, 0.04, 0))], 0.025, M(0xc89450, 0.5)); tube('poignee_b', [c, c + Vector((0.12, 0.04, 0))], 0.025, M(0xc89450, 0.5))
legs(0x7a4a22, 0x5a3218)
finish(KEY, arm, body, OUT)
