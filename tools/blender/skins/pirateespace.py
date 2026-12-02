import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'pirateespace'
BR = 0x2e3f7a; GO = 0xe8b030; BK = 0x1e1c22
b, s = zaki([0x5a3a22, 0xf4f0ea, SKIN], cuts=(0.3, 0.64))
face(s, 0, 0.82, 0.25, 0.058, style='brown', brows=False, mouth='open', mouth_dz=0.1, mouth_w=0.05, cheek_col=0xff8a96)
# cache-oeil noir sur l'oeil gauche (à droite de l'image) + lanière
decal('cache', s, 0.125, 0.82, R_ell(0.075, 0.07), M(BK, 0.4), h=dome(0.03), off=0.02, seg=40)
belt('laniere', s, 0.84, 0.02, 0.012, M(BK), tilt=0.25)
# langue tirée
p, n = on(s, 0.01, 0.7, 0.012); ell('langue', tuple(p + Vector((0, -0.01, -0.012))), (0.03, 0.02, 0.03), M(0xf06478))
# bandana rouge + tricorne noir à bord doré, tête de mort
belt('bandana', s, 0.98, 0.07, 0.02, M(0xd8262e))
# tricorne : bord relevé en entonnoir à 3 cornes
bm = bmesh.new(); rows = []
NA, NT = 72, 6
for t_ in range(NT + 1):
    t = t_ / NT; row = []
    for i in range(NA):
        a = 2 * math.pi * i / NA + math.radians(90)
        f = 1 + 0.2 * math.cos(3 * (a - math.radians(270)))
        r = (0.28 + 0.12 * t) * (1 + (f - 1) * t * 0.6)
        z = 0.02 + 0.22 * t ** 1.2 * (0.7 + 0.3 * f)
        row.append(bm.verts.new((r * math.cos(a), 0.02 + r * math.sin(a), 1.0 + z)))
    rows.append(row)
for k in range(NT):
    for i in range(NA):
        j = (i + 1) % NA
        bm.faces.new((rows[k][i], rows[k][j], rows[k + 1][j], rows[k + 1][i]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
tr = bpy.data.meshes.new('tricorne'); bm.to_mesh(tr); bm.free()
to = bpy.data.objects.new('tricorne', tr); bpy.context.scene.collection.objects.link(to); tr.materials.append(M(BK, 0.5))
for p_ in tr.polygons: p_.use_smooth = True
sol = to.modifiers.new('e', 'SOLIDIFY'); sol.thickness = 0.02; add(to_mesh(to))
lathe('calotte', [(0.29, 0.0), (0.29, 0.1), (0.23, 0.18), (0.0, 0.2)], M(BK, 0.5), c=(0, 0.02, 1.0))
pts = []
for i in range(NA):
    a = 2 * math.pi * i / NA + math.radians(90)
    f = 1 + 0.2 * math.cos(3 * (a - math.radians(270)))
    r = 0.4 * (1 + (f - 1) * 0.6); z = 0.02 + 0.22 * (0.7 + 0.3 * f)
    pts.append(Vector((r * math.cos(a), 0.02 + r * math.sin(a), 1.0 + z + 0.005)))
tube('liseré', pts[::2], 0.014, M(GO, 0.3), cyclic=True)
tete = Vector((0, -0.385, 1.15))
ell('crane', tuple(tete), (0.045, 0.018, 0.04), M(0xfafafa, 0.4))
for sgn in (-1, 1): tube('os', [tete + Vector((-0.06 * sgn, -0.005, -0.04)), tete + Vector((0.06 * sgn, -0.005, 0.0))], 0.009, M(0xfafafa, 0.4))
# manteau brun ouvert à revers dorés, ceinture
for sgn in (-1, 1):
    pts = [(0.04, 0.22), (0.14, 0.22), (0.24, 0.0), (0.26, -0.32), (0.06, -0.32), (0.06, 0.04)]
    decal('manteau', s, sgn * 0.2, 0.47, R_poly([(sgn * (x - 0.14), y) for x, y in pts]), M(BR), h=dome(0.014), off=0.004, rings=12, seg=70)
    curve_on(s, [(sgn * 0.09, 0.65), (sgn * 0.08, 0.5), (sgn * 0.07, 0.17)], 0.012, GO, off=0.022)
    for z in (0.55, 0.47): button(s, sgn * 0.13, z, GO, 0.016)
gb = sq('manteau_dos', (0, 0, 0.62), (0.38, 0.34, 0.52), p=2.3, material=M(BR), n=40, bone=None)
me = gb.data; bm = bmesh.new(); bm.from_mesh(me)
for z in (0.14, 0.67): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -0.15, 0), plane_no=(0, 1, 0))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (0.14 < f.calc_center_median().z < 0.67) or f.calc_center_median().y < -0.15], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.014
bm.to_mesh(me); bm.free(); add(to_mesh(gb))
belt('ceinture', s, 0.34, 0.05, 0.025, M(0x3a2010))
p, n = on(s, 0, 0.34, 0.035); sq('boucle', tuple(p), (0.04, 0.012, 0.03), p=6, material=M(GO, 0.3))
arms(BR, cuff=0x8a5226)
# crochet à la main droite (à gauche de l'image)
hl = hand_pt(-1)
pts = [hl + Vector((0, 0, -0.04)), hl + Vector((0, 0, -0.1)), hl + Vector((-0.05, -0.01, -0.16)), hl + Vector((-0.08, -0.01, -0.1))]
tube('crochet', pts, 0.012, M(0xc0c6ce, 0.25), bone='RightArm')
legs(0x5a3a22, BK)
finish(KEY, arm, body, OUT)
