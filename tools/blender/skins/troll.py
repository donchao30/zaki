import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'troll'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
GR = 0x78a83a
arm, body = load_base(keep_arms=False, keep_legs=False)
MG = mat('troll', GR, 0.6); MD = mat('sourcil', 0x3f6a1c, 0.6); MW = mat('defense', 0xfff8e8, 0.35); ML = mat('pagne', 0x8a5a2e, 0.65)
MB = mat('ceinture', 0x5e3a1a, 0.6); MC = mat('massue', 0x7a4a22, 0.6); MS = mat('clou', 0xc9a27a, 0.5); MM = mat('bouche', 0x2e1a10, 0.5)
b = sq('corps', (0, 0, 0.62), (0.41, 0.36, 0.52), p=2.4, material=MG, n=48)
s = Surf(b)
face(s, 0, 0.86, 0.26, 0.048, style='brown', brows=False, mouth=None, cheek_col=0xe88a7a, eye_h=0.054)
for sgn in (-1, 1):
    p1 = s.hit(sgn * 0.05, 0.92); p2 = s.hit(sgn * 0.13, 0.945); p3 = s.hit(sgn * 0.22, 0.95)
    tube('sourcil', [p1[0] + p1[1] * 0.015, p2[0] + p2[1] * 0.02, p3[0] + p3[1] * 0.015], 1.0, MD, taper=[0.025, 0.035, 0.025])
hl, hn = s.hit(0, 0.79)[:2]
nz = ell('nez', tuple(hl + hn * 0.01), (0.06, 0.04, 0.045), MG)
# bouche droite et défenses vers le haut
pts = [s.hit(x, 0.7 - 0.6 * x * x)[0] + s.hit(x, 0.7 - 0.6 * x * x)[1] * 0.006 for x in (-0.1, -0.05, 0, 0.05, 0.1)]
tube('bouche', pts, 0.009, MM)
for sgn in (-1, 1):
    hl, hn = s.hit(sgn * 0.085, 0.69)[:2]
    cone('defense', tuple(hl + hn * 0.012 + Vector((0, 0, 0.03))), 0.024, 0.004, 0.075, MW, axis=(sgn * 0.15, -0.3, 1), seg=14)
# oreilles pointues sur les côtés
for sgn in (-1, 1):
    slab('oreille', [(0, -0.05), (0, 0.05), (0.14, 0.09)], 0.045, MG, origin=(sgn * 0.38, 0.02, 0.88), u=(sgn, 0, 0.5), v=(0, 0, 1), smooth_pts=False)
# pagne : ceinture + pans dentelés
belt('ceinture', s, 0.38, 0.06, 0.025, MB)
for k in range(12):
    a = 2 * math.pi * k / 12
    d = Vector((math.cos(a), math.sin(a), 0))
    hl, hn = s.bvh.ray_cast(Vector((0, 0, 0.29)) + d * 3, -d)[:2]
    slab('pagne', [(-0.075, 0.06), (0.075, 0.06), (0.06, -0.06), (0.0, -0.09), (-0.06, -0.06)], 0.02, ML, origin=tuple(hl + d * 0.02), u=(-d.y, d.x, 0), v=(d.x * 0.25, d.y * 0.25, 1), smooth_pts=False)
# bras, jambes ; massue dans la main gauche (à droite de l'image)
stub_arms(GR, sh=(0.35, 0.56), hand=(0.5, 0.34), r=0.095, r2=0.09, material=MG)
tube('massue', [(0.53, -0.04, 0.26), (0.58, -0.06, 0.45), (0.64, -0.08, 0.66)], 1.0, MC, bone='LeftArm', taper=[0.03, 0.05, 0.075])
ell('massue_b', (0.645, -0.08, 0.68), (0.075, 0.075, 0.08), MC, bone='LeftArm')
for p in ((0.6, -0.14, 0.62), (0.69, -0.12, 0.7), (0.62, -0.1, 0.74), (0.7, -0.07, 0.58), (0.57, -0.05, 0.52)):
    ell('clou', p, (0.018,) * 3, MS, bone='LeftArm')
stub_legs(GR, x=0.16, top=0.3, r=0.1, foot=(0.1, 0.13, 0.055), material=MG)
finish(KEY, arm, body, OUT)
