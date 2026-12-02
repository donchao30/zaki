import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'paladin'
SV = 0xc4cad4; SD = 0x9aa2ae; GO = 0xf2c040
b, s = zaki([SV], cuts=())
f = decal('visage', s, 0, 0.78, R_ell(0.21, 0.17), M(SKIN), h=dome(0.012), off=0.006, rings=12, seg=60)
fs = Surf(f)
face(fs, 0, 0.775, 0.2, 0.044, style='black', brows=False, mouth='smile', mouth_dz=0.075, mouth_w=0.04, eye_h=0.05)
ring_on('bord', s, 0, 0.78, 0.23, 0.19, 0.022, M(GO, 0.3), n=32, off=0.01)
tube('nasal', [(0, -0.34, 1.1), (0, -0.37, 0.97)], 0.02, M(GO, 0.3))
for z in (0.55, 0.47): belt('plaque', s, z, 0.012, 0.012, M(SD, 0.3))
belt('gorgerin', s, 0.64, 0.05, 0.02, M(SD, 0.3))
belt('ceinture', s, 0.36, 0.06, 0.02, M(0x7a4a22))
p, n = on(s, 0, 0.36, 0.03); sq('boucle', tuple(p), (0.045, 0.012, 0.035), p=6, material=M(GO, 0.3))
arms(SV, hand=SD)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('epauliere', (sgn * 0.37, 0.0, 0.57), (0.12, 0.12, 0.09), M(SV, 0.3), bone=bone)
# grand bouclier blanc-argent à croix dorée (main droite, à gauche de l'image), épée à droite
hl = hand_pt(-1)
sh = [(-0.17, 0.17), (0.17, 0.17), (0.16, -0.04), (0.0, -0.22), (-0.16, -0.04)]
slab('bouclier', sh, 0.04, M(GO, 0.3), origin=tuple(hl + Vector((-0.06, -0.07, 0.04))), u=(1, 0, 0), v=(0, -0.15, 1), bone='RightArm', smooth_pts=False)
slab('bouclier_b', [(x * 0.85, y * 0.85) for x, y in sh], 0.045, M(SV, 0.3), origin=tuple(hl + Vector((-0.06, -0.075, 0.045))), u=(1, 0, 0), v=(0, -0.15, 1), bone='RightArm', smooth_pts=False)
cx = [(-0.025, 0.12), (0.025, 0.12), (0.025, 0.04), (0.09, 0.04), (0.09, -0.01), (0.025, -0.01), (0.025, -0.14), (-0.025, -0.14), (-0.025, -0.01), (-0.09, -0.01), (-0.09, 0.04), (-0.025, 0.04)]
slab('croix', cx, 0.05, M(GO, 0.3), origin=tuple(hl + Vector((-0.06, -0.08, 0.05))), u=(1, 0, 0), v=(0, -0.15, 1), bone='RightArm', smooth_pts=False)
hr = hand_pt(1)
tube('lame', [hr + Vector((0, 0, 0.02)), hr + Vector((0.06, -0.04, 0.34))], 0.016, M(0xd8dde4, 0.2), bone='LeftArm')
tube('garde', [hr + Vector((-0.06, -0.01, 0.02)), hr + Vector((0.06, 0.01, 0.03))], 0.016, M(GO, 0.3), bone='LeftArm')
legs(SV, SD)
finish(KEY, arm, body, OUT)
