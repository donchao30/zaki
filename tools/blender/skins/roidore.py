import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'roidore'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
GO = 0xf5b51e
arm, body = load_base(keep_arms=False, keep_legs=False)
MG = mat('or', GO, 0.35); MD = mat('or_fonce', 0xd99212, 0.4); MR = mat('cape', 0xd8262e, 0.55); MW = mat('hermine', 0xfaf6ee, 0.7)
MJ = mat('rubis', 0xe0204a, 0.25); MK = mat('pointe', 0x1a1a1a, 0.5)
b = sq('corps', (0, 0, 0.62), (0.37, 0.33, 0.5), p=2.3, material=MG, n=48)
s = Surf(b)
face(s, 0, 0.84, 0.24, 0.042, style='black', brows=False, mouth='smile', mouth_dz=0.085, mouth_w=0.05, cheek_col=0xff8a8a, eye_h=0.05)
# armure : arcs horizontaux sur le ventre
for z in (0.52, 0.44, 0.36, 0.28):
    pts = []
    for k in range(9):
        x = -0.24 + k * 0.06
        hl, hn = s.hit(x, z - 1.2 * x * x * 0.3)[:2]; pts.append(hl + hn * 0.004)
    tube('plaque', pts, 0.009, MD)
# couronne
lathe('couronne', [(0.25, 0.0), (0.27, 0.0), (0.27, 0.1), (0.25, 0.1)], MG, c=(0, 0.0, 1.06))
for k in range(5):
    a = -math.pi / 2 + (k - 2) * 0.62
    x, y = 0.26 * math.cos(a), 0.26 * math.sin(a)
    cone('fleuron', (x, y, 1.22), 0.075, 0.012, 0.15, MG, axis=(x * 0.4, y * 0.4, 1))
    ell('perle', (x * 1.06, y * 1.06, 1.31), (0.025,) * 3, MG)
for k in range(3):
    a = math.pi / 2 + (k - 1) * 0.75
    x, y = 0.26 * math.cos(a), 0.26 * math.sin(a)
    cone('fleuron_d', (x, y, 1.2), 0.055, 0.01, 0.13, MG, axis=(x * 0.4, y * 0.4, 1))
ell('rubis', (0, -0.275, 1.11), (0.035, 0.015, 0.035), MJ)
ell('reflet', (0.01, -0.29, 1.12), (0.01, 0.005, 0.01), mat('reflet', 0xffffff, 0.1, emit=0.6))
# cape rouge : coque qui épouse le dos et les côtés, ouverte devant, bordée d'hermine
YC = -0.13
cp = sq('cape', (0, 0, 0.62), (0.37, 0.33, 0.5), p=2.3, material=MR, n=48, bone=None)
me = cp.data; bm = bmesh.new(); bm.from_mesh(me)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, YC, 0), plane_no=(0, 1, 0))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0.6), plane_no=(0, 0, 1))
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0.16), plane_no=(0, 0, 1))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_center_median().y < YC or not (0.16 < f.calc_center_median().z < 0.6)], context='FACES')
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.03
bm.to_mesh(me); bm.free()
sol = cp.modifiers.new('e', 'SOLIDIFY'); sol.thickness = 0.02; sol.offset = 1.0
add(to_mesh(cp))
for sgn in (-1, 1):
    pts = []
    for k in range(9):
        z = 0.6 - k * 0.055
        hl, hn = s.bvh.ray_cast(Vector((sgn * 3, YC, z)), Vector((-sgn, 0, 0)))[:2]
        pts.append(hl + hn * 0.045 + Vector((0, -0.005, 0)))
    tube('hermine_b', pts, 0.045, MW)
    for z in (0.45, 0.3): 
        hl, hn = s.bvh.ray_cast(Vector((sgn * 3, YC, z)), Vector((-sgn, 0, 0)))[:2]
        ell('pointe', tuple(hl + hn * 0.05 + Vector((0, -0.045, 0))), (0.012, 0.008, 0.02), MK)
pts = []
for k in range(25):
    a = math.radians(-90 + 360 * k / 24)
    d = Vector((math.cos(a), math.sin(a), 0))
    if d.y * 0.33 < YC - 0.02 and abs(d.x) < 0.9: continue
    hl, hn = s.bvh.ray_cast(Vector((0, 0, 0.16)) + d * 3, -d)[:2]
    if hl is not None: pts.append(hl + d * 0.05)
belt('hermine', Surf(b), 0.6, 0.1, 0.06, MW)
for x in (-0.18, 0.18):
    hl, hn = s.hit(x, 0.6)[:2]; ell('pointe', tuple(hl + hn * 0.068), (0.012, 0.008, 0.02), MK)
# sceptre dans la main droite (à gauche de l'image)
stub_arms(GO, sh=(0.34, 0.54), hand=(0.48, 0.33), r=0.08, r2=0.075, material=MG)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    tube('manche', [(sgn * 0.37, 0, 0.52), (sgn * 0.43, 0, 0.44)], 0.095, MR, bone=bone)
    tube('poignet', [(sgn * 0.45, 0, 0.41), (sgn * 0.46, 0, 0.39)], 0.09, MW, bone=bone)
tube('sceptre', [(-0.53, -0.06, 0.05), (-0.53, -0.06, 0.35), (-0.53, -0.06, 0.66)], 0.02, MG, bone='RightArm')
ell('sceptre_b', (-0.53, -0.06, 0.7), (0.05,) * 3, MG, bone='RightArm')
ell('sceptre_r', (-0.53, -0.09, 0.7), (0.03, 0.02, 0.03), MJ, bone='RightArm')
stub_legs(GO, x=0.15, top=0.3, r=0.085, foot=(0.09, 0.12, 0.05), material=MG)
finish(KEY, arm, body, OUT)
