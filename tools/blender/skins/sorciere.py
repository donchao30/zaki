import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'sorciere'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
SK = 0xb56fd6
arm, body = load_base(keep_arms=False, keep_legs=False)
MS = mat('peau', SK, 0.55); MD = mat('robe', 0x4e2a80, 0.6); MC = mat('col', 0x7c48bf, 0.55); MH = mat('cheveux', 0x4a2580, 0.5)
MT = mat('chapeau', 0x5a2d90, 0.55); MBd = mat('ruban', 0x9b5ce0, 0.45); MG = mat('boucle', 0xf2c040, 0.35); MK = mat('chaussure', 0x22182e, 0.5)
def skirt(q, P):
    if q.z < 0: k = 1 + 0.12 * (-q.z) ** 1.5; return Vector((P.x * k, P.y * k, P.z))
    return P
b = sq('corps', (0, 0, 0.6), (0.4, 0.35, 0.5), p=2.3, material=MS, deform=skirt, n=48)
stripes(b, (0, 0, 1), [0.58], [MD, MS])
s = Surf(b)
belt('col', s, 0.575, 0.07, 0.03, MC)
for sgn in (-1, 1):  # rabats du col arrondis
    decal('rabat', s, sgn * 0.1, 0.52, R_ell(0.11, 0.06), MC, h=dome(0.01), off=0.02)
face(s, 0, 0.8, 0.27, 0.07, style='brown', brows=True, brow_col=0x3a1650, mouth='smile', mouth_dz=0.1, mouth_w=0.045, cheek_col=0xff8fb5)
# cheveux : frange ondulée sur le front, mèches sur les côtés, chevelure derrière
fr = [(-0.33, 0.1), (0.33, 0.1), (0.36, 0.0)]
for k in range(9):
    x = 0.36 - k * 0.09
    fr.append((x - 0.045, -0.07 + 0.03 * (k % 2) - (0.05 if k < 3 else 0)))
fr.append((-0.36, -0.04))
decal('frange', s, 0, 0.98, R_poly(fr), MH, h=dome(0.02), off=0.004, rings=12, seg=90)
for sgn in (-1, 1):
    pts = [Vector((sgn * 0.37, -0.02, 1.0)), Vector((sgn * 0.43, 0.0, 0.85)), Vector((sgn * 0.43, 0.02, 0.72)), Vector((sgn * 0.39, 0.04, 0.63))]
    tube('meche', pts, 1.0, MH, taper=[0.08, 0.08, 0.065, 0.035])
bk = [(-0.36, 0.12), (0.36, 0.12), (0.42, -0.2)]
for k in range(8):
    x = 0.42 - k * 0.105
    bk.append((x - 0.05, -0.33 + 0.05 * (k % 2)))
bk.append((-0.42, -0.2))
decal('cheveux_dos', s, 0, 0, R_poly(bk), MH, h=dome(0.025), off=0.004, rings=12, seg=90, d=(0, -1, 0), origin=(0, 3, 0.95))
# chapeau : large bord + cône recourbé, ruban et boucle dorée
lathe('bord', [(0.0, -0.02), (0.44, -0.012), (0.5, 0.0), (0.46, 0.022), (0.0, 0.03)], MT, c=(0, 0.02, 1.04), sy=0.92)
pts = []; prof = []
for k in range(13):
    t = k / 12
    pts.append(Vector((0.18 * t ** 2.5, 0.02 + 0.05 * t, 1.06 + 0.5 * t - 0.12 * t ** 3)))
    prof.append(0.27 * (1 - t) + 0.015)
tube('cone', pts, 1.0, MT, taper=prof)
ell('pointe', tuple(pts[-1]), (0.02,) * 3, MT)
lathe('ruban', [(0.255, 0.0), (0.262, 0.03), (0.262, 0.075), (0.255, 0.1)], MBd, c=(0, 0.02, 1.06), sy=1.0)
hl = Vector((0, 0.02 - 0.265, 1.11))
sq('boucle', tuple(hl), (0.07, 0.015, 0.045), p=6, material=MG)
sq('boucle_in', tuple(hl + Vector((0, -0.012, 0))), (0.042, 0.008, 0.024), p=6, material=MBd)
# bras (manches violettes, mains lilas) ; baguette dans la main gauche (à droite de l'image)
stub_arms(0, sh=(0.34, 0.5), hand=(0.47, 0.3), r=0.085, r2=0.085, material=MD)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('main', (sgn * 0.49, -0.01, 0.25), (0.065, 0.06, 0.06), MS, bone=bone)
tube('baguette', [(0.5, -0.05, 0.18), (0.55, -0.07, 0.38), (0.6, -0.09, 0.56)], 1.0, mat('baguette', 0xc98a2a, 0.4), bone='LeftArm', taper=[0.018, 0.014, 0.008])
ell('etincelle', (0.605, -0.09, 0.575), (0.022,) * 3, mat('etincelle', 0xffd86b, 0.2, emit=1.5), bone='LeftArm')
stub_legs(0, x=0.14, top=0.28, r=0.07, foot=(0.09, 0.12, 0.05), material=mat('collant', 0x3a2458, 0.6), foot_mat=MK)
finish(KEY, arm, body, OUT)
