import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'elfe'
GR = 0x4ab83a; BR = 0x8a5226
b, s = zaki([0x8a5a30, GR, SKIN], cuts=(0.24, 0.62))
cute(s, z=0.8)
hair_cap(s, 0xf2c83a, z=0.93, w=0.37, h=0.26, fringe=[(-0.37, -0.06), (-0.25, -0.04), (-0.15, -0.09), (-0.05, -0.03), (0.05, -0.08), (0.15, -0.03), (0.25, -0.08), (0.37, -0.05)])
# bonnet vert pointu tombant
pts = [Vector((0, 0.02, 1.02)), Vector((0, 0.05, 1.16)), Vector((0.06, 0.16, 1.22)), Vector((0.12, 0.3, 1.16))]
tube('bonnet', pts, 1.0, M(GR), taper=[0.3, 0.2, 0.1, 0.02])
lathe('bord', [(0.36, -0.02), (0.385, 0.0), (0.385, 0.04), (0.36, 0.06)], M(0x3a9a2e), c=(0, 0.02, 1.0))
# oreilles pointues
for sgn in (-1, 1):
    slab('oreille', [(0, -0.05), (0, 0.05), (0.17, 0.08)], 0.04, M(SKIN), origin=(sgn * 0.37, 0.03, 0.82), u=(sgn, 0.1, 0.35), v=(0, 0, 1), smooth_pts=False)
# baudrier, ceinture, carquois
pts = [on(s, x, z, 0.02)[0] for x, z in ((-0.26, 0.62), (-0.1, 0.5), (0.1, 0.38), (0.26, 0.28))]
tube('baudrier', pts, 0.022, M(BR))
belt('ceinture', s, 0.3, 0.05, 0.02, M(BR))
p, n = on(s, 0, 0.3, 0.03); sq('boucle', tuple(p), (0.04, 0.012, 0.03), p=6, material=M(0xf2c040, 0.3))
cone('carquois', (-0.25, 0.3, 0.72), 0.06, 0.07, 0.36, M(BR), axis=(0.4, 0.1, 1))
for k in range(3):
    tube('fleche', [Vector((-0.32 + k * 0.03, 0.31, 0.88)), Vector((-0.36 + k * 0.035, 0.32, 1.0))], 0.008, M(0xe0b070))
    cone('plume', (-0.365 + k * 0.035, 0.32, 1.02), 0.02, 0.004, 0.05, M(0xf2c83a), axis=(-0.3, 0, 1), seg=8)
arms(GR, hand=BR)
# arc (main gauche, à droite de l'image)
hr = hand_pt(1)
pts = [hr + Vector((0.02, -0.03, 0.26)), hr + Vector((0.1, -0.03, 0.12)), hr + Vector((0.11, -0.03, 0.0)), hr + Vector((0.1, -0.03, -0.12)), hr + Vector((0.02, -0.03, -0.26))]
tube('arc', pts, 0.016, M(0xc99a3a, 0.4), bone='LeftArm')
tube('corde', [pts[0], pts[-1]], 0.004, M(0xf0f0f0), bone='LeftArm')
legs(0x8a5a30, BR)
finish(KEY, arm, body, OUT)
