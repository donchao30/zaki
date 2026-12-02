import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'braise'
RD = 0xd8302a; OR = 0xff8a2a; YL = 0xffc23a
b, s = zaki([RD], cuts=())
# plastron de plumes orange festonné
pts = []
for k in range(55):
    x = -0.24 + k * 0.009
    pts.append((x, 0.08 + 0.03 * abs(math.sin(math.pi * (x + 0.24) / 0.08))))
pts += [(0.24, -0.1), (0.12, -0.2), (-0.12, -0.2), (-0.24, -0.1)]
decal('plastron', s, 0, 0.5, R_poly(pts), M(OR), h=dome(0.012), off=0.003, rings=12, seg=90)
# masque rouge foncé autour des yeux
decal('masque', s, 0, 0.85, R_poly([(-0.3, 0.1), (-0.12, 0.08), (0, 0.04), (0.12, 0.08), (0.3, 0.1), (0.28, -0.04), (0.12, -0.08), (0, -0.04), (-0.12, -0.08), (-0.28, -0.04)]), M(0xa81e1a), h=dome(0.012), off=0.004, rings=10, seg=80)
face(s, 0, 0.85, 0.24, 0.05, style='brown', brows=False, mouth=None, cheeks=False, eye_h=0.055)
for sgn in (-1, 1):
    p1 = s.hit(sgn * 0.05, 0.92); p2 = s.hit(sgn * 0.2, 0.95)
    tube('sourcil', [p1[0] + p1[1] * 0.02, p2[0] + p2[1] * 0.02], 1.0, M(0x7a1410), taper=[0.022, 0.014])
hl, hn = s.hit(0, 0.77)[:2]
cone('bec', tuple(hl + hn * 0.03), 0.04, 0.004, 0.08, M(YL, 0.35), axis=(0, -1, -0.6), seg=16)
# crête de flammes
for k, (x, h) in enumerate(((-0.12, 0.14), (-0.05, 0.2), (0.03, 0.24), (0.1, 0.17), (0.16, 0.12))):
    cone('flamme', (x, 0.0, 1.12 + h / 2 - 0.03), 0.06, 0.006, h, M(OR if k % 2 else YL, 0.4), axis=(x * 1.5, 0, 1), seg=16)
# ailes
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    fe = [(0, 0.06), (0.1, 0.08), (0.22, 0.02), (0.2, -0.06), (0.25, -0.12), (0.15, -0.12), (0.18, -0.2), (0.07, -0.14), (0, -0.06)]
    slab('aile', fe, 0.04, M(RD), origin=(sgn * 0.33, 0.04, 0.58), u=(sgn * 0.7, 0.2, -0.5), v=(sgn * 0.3, 0, 1), bone=bone)
    slab('aile_b', [(x * 0.75 + 0.03, y * 0.75 - 0.02) for x, y in fe], 0.045, M(OR), origin=(sgn * 0.33, 0.035, 0.58), u=(sgn * 0.7, 0.2, -0.5), v=(sgn * 0.3, 0, 1), bone=bone)
stub_legs(0, x=0.14, top=0.26, r=0.05, foot=(0.07, 0.08, 0.03), material=M(0xa81e1a), foot_mat=M(YL), toes=3)
finish(KEY, arm, body, OUT)
