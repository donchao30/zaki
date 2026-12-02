import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'savant'
WH = 0xf8f8f8
b, s = zaki([0x4a2a8a, 0x8adcea, SKIN], cuts=(0.24, 0.6))
cute(s, z=0.8, eye_h=0.06)
# lunettes de protection bleues sur les yeux
for sgn in (-1, 1):
    ring_on('lunette', s, sgn * 0.125, 0.8, 0.085, 0.075, 0.018, M(0x4aa8e8, 0.3), n=24, off=0.025)
belt('elastique', s, 0.8, 0.035, 0.02, M(0x4aa8e8, 0.3), a0=math.radians(10), a1=math.radians(170), closed=False)
curve_on(s, [(-0.04, 0.82), (0, 0.835), (0.04, 0.82)], 0.014, 0x4aa8e8, off=0.025)
# blouse blanche ouverte
for sgn in (-1, 1):
    pts = [(0.0, 0.2), (0.17, 0.2), (0.2, -0.0), (0.22, -0.3), (0.05, -0.3), (0.05, 0.06)]
    decal('blouse', s, sgn * 0.21, 0.42, R_poly([(sgn * (x - 0.14), y) for x, y in pts]), M(WH, 0.6), h=dome(0.014), off=0.004, rings=12, seg=70)
cl = sq('blouse_dos', (0, 0, 0.62), (0.38, 0.34, 0.52), p=2.3, material=M(WH, 0.6), n=40, bone=None)
me = cl.data; bm = bmesh.new(); bm.from_mesh(me)
for z in (0.13, 0.62): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -0.2, 0), plane_no=(0, 1, 0))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (0.13 < f.calc_center_median().z < 0.62) or f.calc_center_median().y < -0.2], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.012
bm.to_mesh(me); bm.free(); add(to_mesh(cl))
for (x, c) in ((0.2, 0xe8433a), (0.23, 0x46b84a)):
    p, n = on(s, x, 0.5, 0.02); tube('stylo', [p, p + Vector((0, 0, 0.06))], 0.008, M(c, 0.4))
arms(WH, hand=0x8a5ae0)
# fiole verte dans la main gauche (à droite de l'image)
hr = hand_pt(1)
lathe('fiole', [(0.0, 0.0), (0.09, 0.008), (0.098, 0.045), (0.03, 0.15), (0.027, 0.21), (0.033, 0.218)], M(0xcff0e8, 0.15), c=tuple(hr + Vector((0.07, -0.03, -0.12))), bone='LeftArm')
lathe('liquide', [(0.0, 0.004), (0.087, 0.012), (0.094, 0.045), (0.06, 0.09), (0.0, 0.093)], M(0x3ad85a, 0.25), c=tuple(hr + Vector((0.07, -0.045, -0.12))), bone='LeftArm')
for o in (-2, -1): pass
legs(0x4a2a8a, 0x2a2a30)
finish(KEY, arm, body, OUT)
