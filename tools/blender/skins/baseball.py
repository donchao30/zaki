import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'baseball'
GY = 0xc0c4cc
b, s = zaki([GY, GY, SKIN], cuts=(0.3, 0.62))
cute(s, z=0.8)
curve_on(s, [(0, 0.61), (0, 0.3)], 0.007, 0x8a8e96)
for z in (0.55, 0.47, 0.39): button(s, 0.03, z, 0xeeeeee, 0.012)
curve_on(s, [(-0.1, 0.62), (0, 0.55), (0.1, 0.62)], 0.012, 0x5a5e66)
belt('ceinture', s, 0.33, 0.045, 0.02, M(0x2a2a30))
p, n = on(s, 0, 0.33, 0.03); sq('boucle', tuple(p), (0.035, 0.012, 0.025), p=6, material=M(0xc0c6ce, 0.3))
cap(0x6a6e76, z=0.98, rad=0.37, h=0.2, visor=0x6a6e76, visor_len=0.14)
arms(GY, cuff=0x4a4e56)
# gant de baseball (main gauche, à droite de l'image)
hr = hand_pt(1)
sq('gant', tuple(hr + Vector((0.02, -0.02, -0.02))), (0.1, 0.06, 0.11), p=2.5, material=M(0xb0723a, 0.6), bone='LeftArm')
legs(GY, 0x2a2a30)
finish(KEY, arm, body, OUT)
