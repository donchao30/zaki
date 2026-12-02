import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'tennis'
WH = 0xf8f8f8
b, s = zaki([WH, WH, SKIN], cuts=(0.3, 0.62))
cute(s, z=0.8)
for sgn in (-1, 1):
    decal('col', s, sgn * 0.08, 0.6, R_poly([(-0.08 * sgn, 0.035), (0.08 * sgn, 0.035), (0.0, -0.06)]), M(0xececec), h=dome(0.008), off=0.004, seg=40)
for z in (0.56, 0.51): button(s, 0, z, 0xdadada, 0.012)
# jupette plissée
for k in range(16):
    a = 2 * math.pi * k / 16
    d = Vector((math.cos(a), math.sin(a), 0))
    hl, hn = s.bvh.ray_cast(Vector((0, 0, 0.26)) + d * 3, -d)[:2]
    slab('pli', [(-0.055, 0.05), (0.055, 0.05), (0.065, -0.05), (-0.065, -0.05)], 0.012, smooth_pts=False, bone='Spine01', material=M(WH)) if False else slab('pli', [(-0.055, 0.05), (0.055, 0.05), (0.065, -0.05), (-0.065, -0.05)], 0.012, M(WH), origin=tuple(hl + d * 0.012), u=(-d.y, d.x, 0), v=(d.x * 0.2, d.y * 0.2, 1), smooth_pts=False)
# visière jaune
cap(0xffd84a, z=0.98, rad=0.37, h=0.03, visor=0xffd84a, visor_len=0.14) if False else None
lathe('bandeau', [(0.37, 0.0), (0.385, 0.01), (0.385, 0.07), (0.37, 0.08)], M(0xf8f8f8), c=(0, 0.02, 0.96))
pts = [(0.37 * math.cos(a), -0.35 * math.sin(a)) for a in [math.pi * i / 16 for i in range(17)]] + [(0.37 * 1.06 * math.cos(a), -(0.35 + 0.14) * math.sin(a)) for a in [math.pi * (15 - i) / 16 for i in range(15)]]
slab('visiere', pts, 0.02, M(0xf8f8f8), origin=(0, 0.02, 0.97), u=(1, 0, 0), v=(0, 1, 0.12))
hair_cap(s, 0xf2d46a, z=1.02, w=0.3, h=0.12, fringe=[(-0.3, 0.0), (0.3, 0.0)], back=False, thick=0.03) if False else ell('cheveux', (0, 0.04, 1.06), (0.33, 0.3, 0.12), M(0xf2d46a, 0.5))
arms(WH)
legs(SKIN, WH)
# raquette (main droite, à gauche de l'image)
hl = hand_pt(-1)
tube('manche', [hl + Vector((0, 0, 0.0)), hl + Vector((0, -0.02, -0.16))], 0.02, M(0x2a3a6a), bone='RightArm')
c = hl + Vector((0, -0.04, -0.32))
ro = lathe('cadre', [(0.11 + 0.012 * math.cos(t), 0.012 * math.sin(t)) for t in [2 * math.pi * i / 8 for i in range(8)]], M(0x3a6ad8, 0.35), c=(0, 0, 0), closed=True, seg=32, bone='RightArm')
ro.rotation_euler = (math.radians(90), 0, 0); ro.scale = (0.8, 1, 1); ro.location = c
for k in range(-3, 4):
    tube('cordage', [c + Vector((k * 0.025, 0, -0.1)), c + Vector((k * 0.025, 0, 0.1))], 0.003, M(0xe8e070), bone='RightArm')
    tube('cordage', [c + Vector((-0.08, 0, k * 0.028)), c + Vector((0.08, 0, k * 0.028))], 0.003, M(0xe8e070), bone='RightArm')
finish(KEY, arm, body, OUT)
