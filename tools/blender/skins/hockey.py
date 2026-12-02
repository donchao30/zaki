import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'hockey'
BL = 0x2f6fd8; BD = 0x1e4aa8; WH = 0xfafafa
b, s = zaki([BL, BL, BL], cuts=(0.3, 0.62))
# casque bleu avec grille blanche devant le visage
f = decal('visage', s, 0, 0.8, R_ell(0.21, 0.18), M(SKIN), h=dome(0.012), off=0.006, rings=12, seg=60)
fs = Surf(f)
face(fs, 0, 0.81, 0.2, 0.044, style='black', brows=False, mouth='smile', mouth_dz=0.075, mouth_w=0.04, eye_h=0.05)
ring_on('bord', s, 0, 0.8, 0.23, 0.2, 0.025, M(BD), n=32, off=0.012)
for x in (-0.12, -0.06, 0.0, 0.06, 0.12): curve_on(s, [(x * 1.4, 0.98), (x * 1.5, 0.8), (x * 1.3, 0.63)], 0.009, WH, off=0.09)
for z in (0.92, 0.84, 0.76, 0.68): curve_on(s, [(-0.2, z), (0.0, z), (0.2, z)], 0.009, WH, off=0.09)
# bandes blanches du maillot, grosses épaulières, jambières
belt('bande', s, 0.42, 0.04, 0.02, M(WH))
belt('bande2', s, 0.35, 0.025, 0.02, M(BD))
arms(BL, hand=BD, hand_r=0.08)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('epauliere', (sgn * 0.37, 0.0, 0.57), (0.13, 0.13, 0.1), M(BL), bone=bone)
    tube('bande_b', [(sgn * 0.43, 0, 0.45), (sgn * 0.445, 0, 0.43)], 0.088, M(WH), bone=bone)
legs(BL, 0x2a2a30, r=0.1)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    sq('jambiere', (sgn * 0.15, -0.04, 0.16), (0.09, 0.06, 0.12), p=3, material=M(BD), bone=bone)
# crosse (main droite, à gauche de l'image)
hl = hand_pt(-1)
tube('crosse', [hl + Vector((0, 0, 0.05)), hl + Vector((-0.05, -0.02, -0.25)), hl + Vector((-0.08, -0.02, -0.36))], 0.018, M(0x3a3a40), bone='RightArm')
slab('palette', [(0, -0.025), (0.0, 0.025), (-0.14, 0.03), (-0.15, -0.02)], 0.02, M(0x3a3a40), origin=tuple(hl + Vector((-0.08, -0.02, -0.38))), u=(1, 0, 0), v=(0, 0, 1), bone='RightArm', smooth_pts=False)
finish(KEY, arm, body, OUT)
