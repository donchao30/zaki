import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'super'
BL = 0x2f6fd8; RD = 0xe0302a; YL = 0xffd23a
b, s = zaki([BL, YL, BL], cuts=(0.34, 0.39))
# bas du visage peau, masque bleu foncé sur les yeux
f = decal('visage', s, 0, 0.73, R_ell(0.22, 0.12), M(SKIN), h=dome(0.01), off=0.004, rings=12, seg=60)
mk = decal('masque', s, 0, 0.84, R_poly([(-0.27, 0.05), (-0.1, 0.06), (0.0, 0.04), (0.1, 0.06), (0.27, 0.05), (0.27, -0.05), (0.0, -0.06), (-0.27, -0.05)]), M(0x1e3f9a), h=dome(0.012), off=0.006, seg=70)
ms = Surf(mk)
for sgn in (-1, 1):
    e = decal('oeil', ms, sgn * 0.12, 0.84, R_ell(0.055, 0.05), M(0xffffff, 0.25), h=dome(0.012), off=0.002)
    p_ = decal('pup', Surf(e), sgn * 0.12, 0.835, R_ell(0.03, 0.035), M(0x101010, 0.15), h=dome(0.008), off=0.002)
    decal('reflet', Surf(p_), sgn * 0.12 + 0.01, 0.848, R_ell(0.01, 0.01), M(0xffffff, 0.1, emit=0.6), h=dome(0.003), off=0.002)
curve_on(Surf(f), [(-0.05, 0.715), (-0.025, 0.7), (0.0, 0.697), (0.025, 0.7), (0.05, 0.715)], 0.009, 0x5c1010, off=0.006)
for sgn in (-1, 1): decal('joue', Surf(f), sgn * 0.14, 0.73, R_ell(0.04, 0.025), M(0xff8a96, 0.7), h=dome(0.002), off=0.002)
# blason : losange jaune bord rouge, lettre M rouge
em = [(0.0, 0.1), (0.13, 0.05), (0.0, -0.11), (-0.13, 0.05)]
e1 = decal('blason_r', s, 0, 0.55, R_poly(em), M(RD), h=dome(0.008), off=0.004, seg=60)
e2 = decal('blason', Surf(e1), 0, 0.553, R_poly([(x * 0.8, y * 0.8) for x, y in em]), M(YL), h=dome(0.004), off=0.002, seg=60)
mpts = [(-0.05, -0.035), (-0.05, 0.035), (-0.03, 0.035), (0.0, 0.0), (0.03, 0.035), (0.05, 0.035), (0.05, -0.035), (0.032, -0.035), (0.032, 0.005), (0.0, -0.025), (-0.032, 0.005), (-0.032, -0.035)]
slab('lettre', mpts, 0.012, M(RD), origin=tuple(on(Surf(e2), 0, 0.565, 0.004)[0]), u=(1, 0, 0), v=(0, -0.3, 1), smooth_pts=False)
p, n = on(s, 0, 0.365, 0.02); sq('boucle', tuple(p), (0.04, 0.012, 0.03), p=6, material=M(RD))
# cape rouge dans le dos
cp = sq('cape', (0, 0.0, 0.55), (0.4, 0.36, 0.45), p=2.3, material=M(RD), n=40, bone=None)
me = cp.data; bm = bmesh.new(); bm.from_mesh(me)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0.05, 0), plane_no=(0, 1, 0))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0.66), plane_no=(0, 0, 1))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_center_median().y < 0.05 or f.calc_center_median().z > 0.66 or f.calc_center_median().z < 0.18], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.02 + Vector((0, 0.06 * max(0, 0.6 - v.co.z), 0))
bm.to_mesh(me); bm.free()
sol = cp.modifiers.new('e', 'SOLIDIFY'); sol.thickness = 0.015; add(to_mesh(cp))
belt('col_cape', s, 0.66, 0.035, 0.03, M(RD))
arms(BL, hand=RD, hand_r=0.075)
legs(BL, RD)
finish(KEY, arm, body, OUT)
