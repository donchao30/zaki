import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'licorne'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
G = gmat('sweat', 0.6)
b = sq('corps', (0, 0, 0.64), (0.40, 0.35, 0.52), p=2.3, material=G, n=44)
gradient(b, lambda P: multi([(0.0, 0x7fd6cf), (0.3, 0x9cc4ef), (0.6, 0xb9a6ec), (1.0, 0xc4a4ea)], (P.z - 0.12) / 1.0))
s = Surf(b)
PE = mat('peau', 0xffb48e, 0.55); LV = mat('capuche', 0xc1a6ec, 0.6); PK = mat('rose', 0xf49ac8, 0.6); WH = mat('cordon', 0xfbf6ff, 0.5)
f = decal('visage', s, 0, 0.74, R_ell(0.24, 0.22), PE, h=dome(0.012), off=0.004, rings=14, seg=56)
ring_on('bord', s, 0, 0.74, 0.255, 0.235, 0.035, LV, n=32, off=0.01)
fs = Surf(f)
face(fs, 0, 0.77, 0.21, 0.05, style='black', brows=False, mouth='smile', mouth_dz=0.09, mouth_w=0.045, eye_h=0.055)
# poche kangourou et bas du sweat
decal('poche', s, 0, 0.36, R_poly([(-0.17, 0.08), (0.17, 0.08), (0.21, -0.09), (-0.21, -0.09)]), mat('poche', 0xf6e6f6, 0.6), h=dome(0.006), off=0.002, rings=10, seg=64)
belt('bas', s, 0.2, 0.06, 0.012, PK)
# cordons
for sgn in (-1, 1):
    pts = []
    for t in range(4):
        hl, hn = s.hit(sgn * (0.06 + 0.005 * t), 0.52 - t * 0.05)[:2]; pts.append(hl + hn * 0.012)
    tube('cordon', pts, 0.011, WH); ell('bout', tuple(pts[-1] + Vector((0, 0, -0.012))), (0.016, 0.016, 0.022), WH)
# corne dorée torsadée
OR = mat('corne', 0xf3c34a, 0.4)
base = Vector((0, -0.06, 1.13)); ax = Vector((0, -0.18, 1)).normalized()
cone('corne', tuple(base + ax * 0.11), 0.055, 0.008, 0.22, OR, axis=tuple(ax))
pts = [base + ax * (0.02 + 0.19 * t / 20) + (Matrix.Rotation(t * 1.1, 3, ax) @ Vector((1, 0, 0))) * (0.052 * (1 - t / 21)) for t in range(21)]
tube('spirale', pts, 0.007, mat('spirale', 0xffe39a, 0.4))
# oreilles
for sgn in (-1, 1):
    o = Vector((sgn * 0.22, 0.02, 1.02))
    slab('oreille', [(-0.07, 0), (0.07, 0), (0.0, 0.17)], 0.05, LV, origin=o, u=(1, 0, 0), v=(sgn * 0.35, 0, 1), smooth_pts=False)
    slab('oreille_in', [(-0.04, 0.02), (0.04, 0.02), (0.0, 0.12)], 0.02, PK, origin=o + Vector((0, -0.034, 0.012)), u=(1, 0, 0), v=(sgn * 0.35, 0, 1), smooth_pts=False)
# crinière arc-en-ciel (mèches enroulées sur le devant du bonnet)
cols = [0xff6fa8, 0xffb347, 0xffe45c, 0x6fe0b0, 0x62b6ff, 0xb07cff]
for i, c in enumerate(cols):
    M = mat('meche%d' % i, c, 0.45)
    x0 = -0.21 + i * 0.07
    pts = []
    for t in range(6):
        x = x0 + t * 0.035; z = 1.0 - 0.025 * t + 0.07 * math.sin(t / 5 * math.pi) - 0.02 * abs(i - 2.5)
        hl, hn = s.hit(x, z)[:2]
        pts.append(hl + hn * 0.03)
    tube('meche', pts, 0.045, M, taper=[0.8, 1, 1, 1, 0.9, 0.6])
# bras (sweat) et jambes (pantalon rose)
stub_arms(0, sh=(0.34, 0.56), hand=(0.47, 0.32), r=0.085, r2=0.08, material=LV)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('main', (sgn * 0.48, -0.0, 0.27), (0.065, 0.06, 0.06), PE, bone=bone)
    tube('poignet', [(sgn * 0.465, 0, 0.32), (sgn * 0.475, 0, 0.30)], 0.07, PK, bone=bone)
stub_legs(0, x=0.15, top=0.3, r=0.09, foot=(0.09, 0.12, 0.05), material=PK, foot_mat=mat('chausson', 0xc9b2ef, 0.6))
finish(KEY, arm, body, OUT)
