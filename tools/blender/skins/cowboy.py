import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'cowboy'
CR = 0xf2e6d2; BR = 0x8a5226; JE = 0x3e70c0
b, s = zaki([JE, CR, SKIN], cuts=(0.3, 0.63))
cute(s, z=0.82, mouth=None)
curve_on(s, [(-0.05, 0.73), (0.0, 0.715), (0.05, 0.72), (0.07, 0.735)], 0.012, 0x3a1a0c)
# gilet brun ouvert
for sgn in (-1, 1):
    pts = [(0.04, 0.2), (0.14, 0.22), (0.24, 0.0), (0.26, -0.3), (0.06, -0.3), (0.05, 0.04)]
    decal('gilet', s, sgn * 0.2, 0.47, R_poly([(sgn * (x - 0.14), y) for x, y in pts]), M(BR), h=dome(0.012), off=0.004, rings=12, seg=70)
gb = sq('gilet_dos', (0, 0, 0.62), (0.38, 0.34, 0.52), p=2.3, material=M(BR), n=40, bone=None)
me = gb.data; bm = bmesh.new(); bm.from_mesh(me)
for z in (0.17, 0.66): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -0.15, 0), plane_no=(0, 1, 0))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (0.17 < f.calc_center_median().z < 0.66) or f.calc_center_median().y < -0.15], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.012
bm.to_mesh(me); bm.free(); add(to_mesh(gb))
# foulard rouge
belt('foulard', s, 0.64, 0.06, 0.03, M(0xe0302a))
p, n = on(s, 0.04, 0.6, 0.035)
slab('foulard_p', [(-0.2, 0.03), (0.2, 0.03), (0.03, -0.17)], 0.025, M(0xe0302a), origin=tuple(p), u=(1, 0, 0), v=(0, -0.25, 1), smooth_pts=False)
slab('foulard_n', [(0, 0.0), (0.12, 0.05), (0.14, 0.0), (0.0, -0.03)], 0.02, M(0xe0302a), origin=tuple(on(s, 0.3, 0.64, 0.03)[0]), u=(1, 0, -0.3), v=(0, 0, 1), smooth_pts=False)
belt('ceinture', s, 0.32, 0.05, 0.02, M(0x6a3a1a))
p, n = on(s, 0, 0.32, 0.03); ell('boucle', tuple(p), (0.05, 0.014, 0.035), M(GO := 0xe0b040, 0.3))
p, n = on(s, -0.3, 0.3, 0.05); sq('etui', tuple(p + Vector((0, 0, -0.04))), (0.035, 0.05, 0.08), p=3, material=M(0x6a3a1a))
brim_hat(BR, z=0.98, crown_r=0.27, crown_h=0.22, brim_r=0.5, band=0x5a3216, dent=True, curl=0.08)
arms(CR, hand=0x8a5226)
# lasso dans la main gauche (à droite de l'image)
hr = hand_pt(1)
for k in range(3):
    lo = lathe('lasso', [(0.07 + 0.008 * math.cos(t) + k * 0.012, 0.008 * math.sin(t)) for t in [2 * math.pi * i / 8 for i in range(8)]], M(0xc99a5a, 0.6), c=(0, 0, 0), closed=True, seg=24, bone='LeftArm')
    lo.rotation_euler = (math.radians(85), 0, math.radians(15)); lo.location = hr + Vector((0.07, 0.0, -0.09 - k * 0.01))
legs(JE, 0x7a4620)
finish(KEY, arm, body, OUT)
