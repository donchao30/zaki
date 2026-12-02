import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'rockeur'
PK = 0xf07ab8; BK = 0x1e1c24
b, s = zaki([0x4a2a6a, 0xe8e8ee, PK], cuts=(0.28, 0.63), skin=PK)
cute(s, z=0.82, mouth='open', mouth_dz=0.1, mouth_w=0.05, cheek_col=0xff5a96)
# veste de cuir noire ouverte, clous
for sgn in (-1, 1):
    pts = [(0.03, 0.2), (0.14, 0.22), (0.24, 0.0), (0.26, -0.32), (0.06, -0.32), (0.05, 0.04)]
    decal('veste', s, sgn * 0.2, 0.47, R_poly([(sgn * (x - 0.14), y) for x, y in pts]), M(BK, 0.35), h=dome(0.014), off=0.004, rings=12, seg=70)
gb = sq('veste_dos', (0, 0, 0.62), (0.38, 0.34, 0.52), p=2.3, material=M(BK, 0.35), n=40, bone=None)
me = gb.data; bm = bmesh.new(); bm.from_mesh(me)
for z in (0.15, 0.66): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -0.15, 0), plane_no=(0, 1, 0))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (0.15 < f.calc_center_median().z < 0.66) or f.calc_center_median().y < -0.15], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.012
bm.to_mesh(me); bm.free(); add(to_mesh(gb))
# crête violette (nageoire dentelée d'avant en arrière)
cr = [(-0.25, 0.0), (0.25, 0.0), (0.24, 0.1), (0.17, 0.08), (0.12, 0.2), (0.05, 0.13), (0.0, 0.26), (-0.06, 0.15), (-0.12, 0.24), (-0.17, 0.12), (-0.24, 0.12)]
slab('crete', cr, 0.07, M(0x8a3ad8), origin=(0, 0.02, 1.02), u=(0, -1, 0), v=(0, 0, 1), smooth_pts=False, bevel=0.025)
arms(BK)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    tube('bracelet', [(sgn * 0.47, 0, 0.32), (sgn * 0.48, 0, 0.3)], 0.07, M(BK), bone=bone)
    for k in range(5):
        a = math.pi * 2 * k / 5
        ell('clou', (sgn * 0.475 + 0.07 * math.cos(a) * 0.3, 0.07 * math.sin(a), 0.31), (0.012,) * 3, M(0xd0d4dc, 0.25), bone=bone)
# guitare électrique rose tenue en travers
G = M(0xd83aa8, 0.35)
hr = hand_pt(1); hl = hand_pt(-1)
cen = Vector((0.2, -0.42, 0.3))
gu = [(0.18 * math.cos(a) * (1 + 0.18 * math.cos(2 * a)) + 0.04 * math.sin(3 * a), 0.14 * math.sin(a)) for a in [2 * math.pi * i / 24 for i in range(24)]]
slab('caisse', gu, 0.06, G, origin=tuple(cen), u=(1, 0, -0.6), v=(0.6, 0, 1), bone='Spine01')
slab('plaque', [(-0.02, -0.07), (0.08, -0.06), (0.06, 0.05), (0.0, 0.03)], 0.008, M(0xfafafa, 0.4), origin=tuple(cen + Vector((0, -0.034, 0))), u=(1, 0, -0.6), v=(0.6, 0, 1))
neck_end = cen + Vector((0.5, 0, 0.75)).normalized() * 0.62
tube('manche', [cen + Vector((0.05, -0.01, 0.06)), neck_end], 0.026, M(0x8a5226))
sq('tete', tuple(neck_end + Vector((0.03, 0, 0.05))), (0.04, 0.02, 0.07), p=3, material=G)
legs(0x4a2a6a, BK)
finish(KEY, arm, body, OUT)
