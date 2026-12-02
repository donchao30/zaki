import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'loupgarou'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
BR = 0x763a1a
arm, body = load_base(keep_arms=False, keep_legs=False)
MB = mat('fourrure', BR, 0.6); ML = mat('museau', 0xb87346, 0.55); MK = mat('oreille_in', 0xe89a8a, 0.55)
MN = mat('truffe', 0x2a1510, 0.3); MW = mat('croc', 0xfffaf0, 0.3); MF = mat('touffe', 0x6a3216, 0.6)
b = sq('corps', (0, 0, 0.63), (0.42, 0.36, 0.53), p=2.3, material=MB, n=48)
s = Surf(b)
# zone claire du visage
fz = decal('visage', s, 0, 0.82, R_ell(0.25, 0.2), ML, h=dome(0.01), off=0.003, rings=12, seg=56)
fs = Surf(fz)
face(fs, 0, 0.87, 0.24, 0.05, style='brown', brows=False, mouth=None, cheek_col=0xe88878)
for sgn in (-1, 1):
    p1 = s.hit(sgn * 0.06, 0.94); p2 = s.hit(sgn * 0.18, 0.97)
    tube('sourcil', [p1[0] + p1[1] * 0.01, p2[0] + p2[1] * 0.01], 0.014, mat('sourcil', 0x3a1a0c, 0.5))
# museau : truffe + bouche souriante + crocs
mz = ell('museau', (0, fs.hit(0, 0.79)[0].y + 0.035, 0.785), (0.12, 0.09, 0.075), ML)
ms = Surf(mz)
decal('truffe', ms, 0, 0.82, R_ell(0.055, 0.034), MN, h=dome(0.018), off=0.002)
pts = [ms.hit(x, 0.762 + 2.2 * x * x)[0] + ms.hit(x, 0.762 + 2.2 * x * x)[1] * 0.004 for x in (-0.075, -0.04, 0, 0.04, 0.075)]
tube('bouche', pts, 0.008, mat('bouche', 0x3a1208, 0.5))
for sgn in (-1, 1):
    hl, hn = ms.hit(sgn * 0.045, 0.757)[:2]
    cone('croc', tuple(hl + Vector((0, -0.004, -0.018))), 0.014, 0.002, 0.04, MW, axis=(0, -0.2, -1), seg=12)
# oreilles pointues
for sgn in (-1, 1):
    o = Vector((sgn * 0.25, 0.02, 1.05))
    slab('oreille', [(-0.09, 0), (0.08, 0), (0.02, 0.15)], 0.06, MB, origin=o, u=(1, 0, 0), v=(sgn * 0.45, 0, 1), smooth_pts=False)
    slab('oreille_in', [(-0.05, 0.02), (0.045, 0.02), (0.012, 0.1)], 0.02, MK, origin=o + Vector((0, -0.04, 0.01)), u=(1, 0, 0), v=(sgn * 0.45, 0, 1), smooth_pts=False)
# touffes de poils sur les joues et collier de poils
for sgn in (-1, 1):
    for k, z in enumerate((0.95, 0.86, 0.77)):
        hl, hn = s.hit(0.02, z, d=(-sgn, 0, 0))[:2]
        cone('touffe', tuple(hl + Vector((sgn * 0.03, 0, -0.01))), 0.05, 0.004, 0.1, MB, axis=(sgn, 0, -0.5), seg=16)
for k in range(9):
    x = -0.30 + k * 0.075
    hl, hn = s.hit(x, 0.6 - 0.25 * x * x)[:2]
    cone('collier', tuple(hl - hn * 0.01 + Vector((0, 0, -0.025))), 0.065, 0.006, 0.1, MB, axis=(hn.x * 0.6, hn.y * 0.6, -1), seg=16)
for sgn in (-1, 1):
    hl, hn = s.hit(sgn * 0.12, 0.3)[:2]
    cone('touffe_v', tuple(hl + hn * 0.005), 0.04, 0.003, 0.08, MF, axis=(sgn * 0.3, -0.6, -1), seg=16)
# bras et jambes poilus
stub_arms(BR, sh=(0.35, 0.56), hand=(0.49, 0.34), r=0.09, r2=0.085, material=MB)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    for k in range(3):
        ell('griffe', (sgn * (0.48 + 0.035 * (k - 1)), -0.05, 0.27), (0.016, 0.016, 0.02), MW, bone=bone)
stub_legs(BR, x=0.15, top=0.3, r=0.095, foot=(0.1, 0.13, 0.055), material=MB)
finish(KEY, arm, body, OUT)
