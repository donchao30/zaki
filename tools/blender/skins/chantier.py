import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'chantier'
LB = 0x7cb6ea; OR = 0xff8a1a; WH = 0xf4f4f4
b, s = zaki([0x2f5fb0, LB, SKIN], cuts=(0.28, 0.63))
cute(s, z=0.8)
# gilet orange (deux pans) à bandes réfléchissantes
for sgn in (-1, 1):
    pts = [(0.03, 0.18), (0.14, 0.2), (0.22, 0.0), (0.24, -0.25), (0.03, -0.25)]
    v = decal('gilet', s, sgn * 0.17, 0.48, R_poly([(sgn * (x - 0.13), y) for x, y in pts]), M(OR), h=dome(0.012), off=0.004, rings=12, seg=70)
    vs = Surf(v)
    for z in (0.42, 0.33):
        curve_on(s, [(sgn * 0.09, z), (sgn * 0.17, z), (sgn * 0.25, z)], 0.016, WH, off=0.022)
    curve_on(s, [(sgn * 0.17, 0.62), (sgn * 0.17, 0.5)], 0.016, WH, off=0.022)
gb = sq('gilet_dos', (0, 0, 0.62), (0.38, 0.34, 0.52), p=2.3, material=M(OR), n=40, bone=None)
me = gb.data; bm = bmesh.new(); bm.from_mesh(me)
for z in (0.23, 0.66): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -0.15, 0), plane_no=(0, 1, 0))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (0.23 < f.calc_center_median().z < 0.66) or f.calc_center_median().y < -0.15], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.012
bm.to_mesh(me); bm.free(); add(to_mesh(gb))
for z in (0.42, 0.33): belt('bande_dos', s, z, 0.032, 0.02, M(WH), a0=math.radians(20), a1=math.radians(160), closed=False)
# casque de chantier orange
cap(OR, z=0.97, rad=0.37, h=0.28, rond=True)
lathe('bord', [(0.0, -0.008), (0.385, -0.006), (0.4, 0.004), (0.385, 0.016), (0.0, 0.012)], M(OR), c=(0, -0.03, 0.975), sy=1.06)
tube('nervure', [(0, -0.3, 1.16), (0, -0.1, 1.245), (0, 0.1, 1.245), (0, 0.3, 1.16)], 0.018, M(0xf07a10))
arms(LB, hand=0x5a5f6a)
# marteau dans la main droite (à gauche de l'image)
hl = hand_pt(-1)
tube('manche', [hl + Vector((0, 0, -0.12)), hl + Vector((0.0, 0, 0.28))], 0.024, M(0x9a6a36), bone='RightArm')
sq('tete', tuple(hl + Vector((-0.03, 0, 0.3))), (0.1, 0.04, 0.04), p=4, material=M(0x9aa3ad, 0.3), bone='RightArm')
legs(0x2f5fb0, 0x8a5226)
finish(KEY, arm, body, OUT)
