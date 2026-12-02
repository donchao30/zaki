import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'chevalier'
SV = 0xb9c0cb; SD = 0x8a929e
b, s = zaki([SV], cuts=())
f = decal('visage', s, 0, 0.78, R_ell(0.2, 0.16), M(SKIN), h=dome(0.012), off=0.006, rings=12, seg=60)
fs = Surf(f)
face(fs, 0, 0.775, 0.19, 0.042, style='black', brows=False, mouth='smile', mouth_dz=0.075, mouth_w=0.035, eye_h=0.046)
brow_lines(fs, 0.835, 0.19, ang=0.3, col=0x3a2010, w=0.06, r=0.01)
ring_on('bord', s, 0, 0.78, 0.22, 0.18, 0.022, M(SD, 0.3), n=32, off=0.01)
# visière à fentes au-dessus du visage
v = decal('visiere', s, 0, 0.98, R_poly([(-0.25, 0.08), (0.25, 0.08), (0.27, -0.05), (-0.27, -0.05)]), M(SD, 0.3), h=dome(0.02), off=0.01, seg=60)
for x in (-0.15, -0.075, 0.0, 0.075, 0.15):
    decal('fente', Surf(v), x, 0.98, R_poly([(-0.015, 0.045), (0.015, 0.045), (0.015, -0.03), (-0.015, -0.03)]), M(0x2a2e36), h=lambda r: 0.001, off=0.002, seg=24)
tube('crete', [(0, -0.3, 1.0), (0, -0.15, 1.12), (0, 0.1, 1.13), (0, 0.3, 1.0)], 0.02, M(SD, 0.3))
# plaques d'armure, ceinture brune et boucle
for z in (0.55, 0.47): belt('plaque', s, z, 0.012, 0.012, M(SD, 0.3))
belt('gorgerin', s, 0.64, 0.05, 0.02, M(SD, 0.3))
belt('ceinture', s, 0.36, 0.06, 0.02, M(0x7a4a22))
p, n = on(s, 0, 0.36, 0.03); sq('boucle', tuple(p), (0.045, 0.012, 0.035), p=6, material=M(0xf2c040, 0.3))
arms(SV, hand=SD)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('epauliere', (sgn * 0.37, 0.0, 0.57), (0.12, 0.12, 0.09), M(SV, 0.3), bone=bone)
# bouclier (à droite de l'image) et épée (à gauche)
hr = hand_pt(1)
sh = [(-0.13, 0.13), (0.13, 0.13), (0.12, -0.03), (0.0, -0.17), (-0.12, -0.03)]
slab('bouclier', sh, 0.035, M(SV, 0.3), origin=tuple(hr + Vector((0.07, -0.06, 0.02))), u=(1, 0, 0.0), v=(0, -0.15, 1), bone='LeftArm', smooth_pts=False)
slab('bouclier_b', [(x * 0.82, y * 0.82) for x, y in sh], 0.04, M(SD, 0.3), origin=tuple(hr + Vector((0.07, -0.065, 0.02))), u=(1, 0, 0.0), v=(0, -0.15, 1), bone='LeftArm', smooth_pts=False)
hl = hand_pt(-1)
tube('lame', [hl + Vector((0, 0, 0.02)), hl + Vector((-0.08, -0.05, 0.32))], 0.016, M(0xd8dde4, 0.2), bone='RightArm')
tube('garde', [hl + Vector((-0.06, -0.01, 0.02)), hl + Vector((0.06, 0.01, 0.0))], 0.016, M(0x7a4a22), bone='RightArm')
ell('pommeau', tuple(hl + Vector((0.01, 0, -0.07))), (0.02,) * 3, M(0xf2c040, 0.3), bone='RightArm')
legs(SV, SD)
finish(KEY, arm, body, OUT)
