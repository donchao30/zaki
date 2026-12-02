import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'facteur'
LB = 0x8ab8ea; BL = 0x2f5fb0
b, s = zaki([BL, LB, SKIN], cuts=(0.3, 0.63))
cute(s, z=0.81)
for sgn in (-1, 1):
    decal('col', s, sgn * 0.08, 0.61, R_poly([(-0.08 * sgn, 0.035), (0.08 * sgn, 0.035), (0.0, -0.06)]), M(0x9cc6f0), h=dome(0.008), off=0.004, seg=40)
p, n = on(s, 0.17, 0.5, 0.005); sq('lettre', tuple(p), (0.05, 0.008, 0.035), p=6, material=M(0xfafafa, 0.5))
belt('ceinture', s, 0.33, 0.05, 0.02, M(0x2a2a2a))
p, n = on(s, 0, 0.33, 0.03); sq('boucle', tuple(p), (0.035, 0.012, 0.025), p=6, material=M(0xf2c040, 0.3))
# bandoulière + sacoche
pts = [on(s, x, z, 0.02)[0] for x, z in ((-0.24, 0.62), (-0.1, 0.5), (0.08, 0.38), (0.26, 0.26))]
tube('bandouliere', pts, 0.02, M(0x8a5226))
tube('bandouliere_d', [Vector((-0.24, 0.15, 0.68)), Vector((0.1, 0.33, 0.5)), Vector((0.36, 0.1, 0.3))], 0.02, M(0x8a5226))
sq('sacoche', (0.38, -0.08, 0.22), (0.05, 0.12, 0.1), p=3.5, material=M(0x9a5c2a), rot=Matrix.Rotation(math.radians(-25), 3, 'Z'))
sq('rabat', (0.395, -0.1, 0.27), (0.052, 0.122, 0.05), p=3.5, material=M(0x7a4620), rot=Matrix.Rotation(math.radians(-25), 3, 'Z'))
cap(LB, z=1.0, rad=0.36, h=0.17, visor=0x1a2a5a, band=BL)
sq('enveloppe', (0, -0.355, 1.1), (0.06, 0.01, 0.04), p=6, material=M(0xfafafa, 0.5))
p0 = Vector((0, -0.367, 1.1)); tube('pli', [p0 + Vector((-0.055, 0, 0.035)), p0 + Vector((0, 0, 0.0)), p0 + Vector((0.055, 0, 0.035))], 0.005, M(0x9aa0aa), vec=True)
arms(LB)
legs(BL, 0x2a2a2a)
finish(KEY, arm, body, OUT)
