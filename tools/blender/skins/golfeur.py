import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'golfeur'
PK = 0xf08ac0
b, s = zaki([PK, PK, SKIN], cuts=(0.3, 0.62))
cute(s, z=0.8)
for sgn in (-1, 1):
    decal('col', s, sgn * 0.08, 0.6, R_poly([(-0.08 * sgn, 0.035), (0.08 * sgn, 0.035), (0.0, -0.06)]), M(0xf6a0d0), h=dome(0.008), off=0.004, seg=40)
for z in (0.56, 0.51): button(s, 0, z, 0xfafafa, 0.012)
belt('ceinture', s, 0.33, 0.045, 0.02, M(0x8a5226))
p, n = on(s, 0, 0.33, 0.03); sq('boucle', tuple(p), (0.035, 0.012, 0.025), p=6, material=M(0xc0c6ce, 0.3))
# visière rose (sans calotte)
lathe('bandeau', [(0.37, 0.0), (0.385, 0.01), (0.385, 0.07), (0.37, 0.08)], M(PK), c=(0, 0.02, 0.96))
pts = [(0.37 * math.cos(a), -0.35 * math.sin(a)) for a in [math.pi * i / 16 for i in range(17)]] + [(0.37 * 1.06 * math.cos(a), -(0.35 + 0.14) * math.sin(a)) for a in [math.pi * (15 - i) / 16 for i in range(15)]]
slab('visiere', pts, 0.02, M(0xe070a8), origin=(0, 0.02, 0.97), u=(1, 0, 0), v=(0, 1, 0.12))
arms(PK)
hr = hand_pt(1)
ell('gant', tuple(hr), (0.07, 0.065, 0.068), M(0xfafafa), bone='LeftArm')
tube('club', [hr + Vector((0, -0.02, 0.02)), hr + Vector((0.02, -0.04, -0.36))], 0.012, M(0xb0b6be, 0.25), bone='LeftArm')
sq('tete_club', tuple(hr + Vector((0.05, -0.05, -0.38))), (0.05, 0.025, 0.022), p=3, material=M(0xb0b6be, 0.25), bone='LeftArm')
legs(PK, 0xfafafa)
finish(KEY, arm, body, OUT)
