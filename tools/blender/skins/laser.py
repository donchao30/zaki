import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'laser'
SV = 0xb4bcc8; SD = 0x8a929e
b, s = zaki([SV], cuts=())
v = decal('visiere', s, 0, 0.82, R_poly([(-0.25, 0.08), (0.25, 0.08), (0.2, -0.1), (0.0, -0.16), (-0.2, -0.1)]), M(0x1a1e2a, 0.15), h=dome(0.016), off=0.006, rings=12, seg=70)
vs = Surf(v)
for sgn in (-1, 1): decal('oeil', vs, sgn * 0.1, 0.84, R_ell(0.04, 0.05), M(0x4ae8ff, 0.2, emit=2.5), h=dome(0.008), off=0.003)
tube('crete', [(0, -0.3, 1.0), (0, -0.2, 1.08)], 0.02, M(SD, 0.3)) if False else None
curve_on(s, [(0, 1.08), (0, 0.97)], 0.014, SD, off=0.01)
for z in (0.55, 0.47): belt('plaque', s, z, 0.012, 0.012, M(SD, 0.3))
belt('gorgerin', s, 0.64, 0.05, 0.02, M(SD, 0.3))
belt('ceinture', s, 0.36, 0.06, 0.02, M(0x6a5a4a))
p, n = on(s, 0, 0.36, 0.03); sq('boucle', tuple(p), (0.045, 0.012, 0.035), p=6, material=M(0xc0c6ce, 0.3))
arms(SV, hand=SD)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('epauliere', (sgn * 0.37, 0.0, 0.57), (0.12, 0.12, 0.09), M(0x6a9ab0 if sgn < 0 else SV, 0.3), bone=bone)
# pistolet laser (main droite, à gauche de l'image)
hl = hand_pt(-1)
sq('pistolet', tuple(hl + Vector((0, -0.06, 0.06))), (0.03, 0.08, 0.035), p=3, material=M(0x6a727e, 0.3), bone='RightArm')
cn = lathe('canon', [(0.0, 0.0), (0.02, 0.0), (0.02, 0.06), (0.012, 0.07), (0.0, 0.07)], M(0x4ae8ff, 0.2, emit=1.5), c=(0, 0, 0), bone='RightArm')
cn.location = hl + Vector((0, -0.12, 0.06)); cn.rotation_euler = (math.radians(90), 0, 0)
legs(SV, SD)
finish(KEY, arm, body, OUT)
