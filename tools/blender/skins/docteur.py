import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'docteur'
SC = 0x7cc8ec; WH = 0xfafafa
b, s = zaki([0x3a7ad8, SC, SKIN], cuts=(0.26, 0.63))
cute(s, z=0.82)
# blouse blanche ouverte (deux pans) sur la tenue bleue
for sgn in (-1, 1):
    pts = [(0.0, 0.2), (0.17, 0.2), (0.2, -0.0), (0.22, -0.24), (0.06, -0.24), (0.06, 0.06)]
    decal('blouse', s, sgn * 0.21, 0.44, R_poly([(sgn * (x - 0.14), y) for x, y in pts]), M(WH, 0.6), h=dome(0.014), off=0.004, rings=12, seg=70)
cl = sq('blouse_dos', (0, 0, 0.62), (0.38, 0.34, 0.52), p=2.3, material=M(WH, 0.6), n=40, bone=None)
me = cl.data; bm = bmesh.new(); bm.from_mesh(me)
for z in (0.2, 0.64): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -0.2, 0), plane_no=(0, 1, 0))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (0.2 < f.calc_center_median().z < 0.64) or f.calc_center_median().y < -0.2], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.012
bm.to_mesh(me); bm.free(); add(to_mesh(cl))
# stéthoscope autour du cou
curve_on(s, [(-0.2, 0.62), (-0.18, 0.5), (-0.1, 0.42), (-0.06, 0.38)], 0.012, 0x5a5f6a, off=0.03)
curve_on(s, [(0.2, 0.62), (0.18, 0.52), (0.14, 0.46)], 0.012, 0x5a5f6a, off=0.03)
p, n = on(s, -0.06, 0.37, 0.04); ell('pavillon', tuple(p), (0.035, 0.015, 0.035), M(0xc0c6ce, 0.25))
belt('col_steth', s, 0.63, 0.02, 0.02, M(0x5a5f6a))
# miroir frontal sur bandeau
belt('bandeau', s, 1.0, 0.04, 0.012, M(0x3a3f4a), tilt=0.0)
p, n = on(s, 0, 1.03, 0.04); ell('miroir', tuple(p), (0.075, 0.025, 0.075), M(0xd6dbe2, 0.15)); ell('trou', tuple(p + Vector((0, -0.022, 0))), (0.015, 0.006, 0.015), M(0x2a2a2a))
arms(WH, cuff=None)
legs(0x3a7ad8, 0xfafafa)
finish(KEY, arm, body, OUT)
