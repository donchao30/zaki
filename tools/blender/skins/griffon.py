import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'griffon'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
OR = 0xd8702a
arm, body = load_base(keep_arms=False, keep_legs=False)
MO = mat('plumes', OR, 0.55); MC = mat('poitrail', 0xf3aa6a, 0.55); MB = mat('bec', 0xf6b82c, 0.35); MD = mat('plumes_f', 0xb4561c, 0.55)
MBr = mat('sourcil', 0x7a3410, 0.5); MT = mat('serre', 0x8c8c96, 0.5)
b = sq('corps', (0, 0, 0.62), (0.41, 0.35, 0.52), p=2.3, material=MO, n=48)
s = Surf(b)
# poitrail clair à bord festonné
pts = []
for k in range(55):
    x = -0.27 + k * 0.01
    pts.append((x, 0.09 + 0.035 * abs(math.sin(math.pi * (x + 0.27) / 0.09))))
pts += [ (0.24, -0.12), (0.12, -0.22), (-0.12, -0.22), (-0.24, -0.12)]
decal('poitrail', s, 0, 0.5, R_poly(pts), MC, h=dome(0.012), off=0.003, rings=12, seg=90)
face(s, 0, 0.84, 0.27, 0.06, style='brown', brows=False, mouth=None, cheek_col=0xff9a7a)
for sgn in (-1, 1):  # sourcils froncés
    p1 = s.hit(sgn * 0.05, 0.92); p2 = s.hit(sgn * 0.21, 0.95)
    tube('sourcil', [p1[0] + p1[1] * 0.012, p2[0] + p2[1] * 0.012], 1.0, MBr, taper=[0.022, 0.014])
# bec crochu
hl, hn = s.hit(0, 0.76)[:2]
def hook(q, P):
    t = max(0.0, -q.y)
    P = Vector((P.x * (1 - 0.6 * t), P.y, P.z - 0.04 * t * t))
    return P
sq('bec', tuple(hl + Vector((0, -0.03, 0.0))), (0.085, 0.08, 0.06), p=2.0, material=MB, deform=hook)
sq('bec_b', tuple(hl + Vector((0, -0.02, -0.04))), (0.05, 0.05, 0.03), p=2.0, material=MB, deform=hook)
# aigrettes
for sgn in (-1, 1):
    slab('aigrette', [(-0.07, 0), (0.07, 0), (0.06, 0.12), (0.01, 0.18)], 0.06, MO, origin=(sgn * 0.26, 0.0, 1.03), u=(1, 0, 0), v=(sgn * 0.45, 0, 1), smooth_pts=False)
# ailes plumées (celle de gauche levée)
def wing(sgn, raised):
    fe = [(0, 0.08), (0.12, 0.14), (0.3, 0.12), (0.34, 0.06), (0.28, 0.04), (0.33, -0.02), (0.25, -0.03), (0.28, -0.1), (0.18, -0.08), (0.18, -0.15), (0.06, -0.08), (0, -0.05)]
    v = (sgn * 0.3, 0, 1) if not raised else (sgn * 0.55, 0.15, 1)
    u = (sgn * 0.85, 0.35, -0.5) if not raised else (sgn * 0.75, 0.45, 0.45)
    slab('aile', fe, 0.045, MO, origin=(sgn * 0.33, 0.12, 0.62), u=u, v=v, bone='LeftArm' if sgn > 0 else 'RightArm')
wing(1, True); wing(-1, False)
stub_arms(OR, sh=(0.34, 0.56), hand=(0.47, 0.34), r=0.08, r2=0.075, material=MO)
stub_legs(0, x=0.15, top=0.28, r=0.06, foot=(0.07, 0.08, 0.03), material=MD, foot_mat=MT, toes=3)
finish(KEY, arm, body, OUT)
