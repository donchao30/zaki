import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'mage'
PU = 0x7a3fc8; GO = 0xf2c040; WH = 0xf6f6f6
def robe(q, P):
    if q.z < 0: k = 1 + 0.12 * (-q.z) ** 1.5; return Vector((P.x * k, P.y * k, P.z))
    return P
b, s = zaki([PU, SKIN], cuts=(0.66,), deform=robe)
cute(s, z=0.86, mouth=None, cheeks=True, eye_h=0.058)
# grande barbe blanche et moustache
bd = [(-0.2, 0.1), (-0.08, 0.12), (0.0, 0.1), (0.08, 0.12), (0.2, 0.1), (0.2, -0.05), (0.12, -0.2), (0.04, -0.33), (0.0, -0.36), (-0.04, -0.33), (-0.12, -0.2), (-0.2, -0.05)]
decal('barbe', s, 0, 0.62, R_poly(bd), M(WH, 0.7), h=dome(0.05), off=0.004, rings=14, seg=80)
for sgn in (-1, 1):
    curve_on(s, [(0.0, 0.745), (sgn * 0.06, 0.745), (sgn * 0.12, 0.72), (sgn * 0.15, 0.69)], 0.026, WH, off=0.03)
p, n = on(s, 0, 0.77, 0.03); ell('nez', tuple(p), (0.035, 0.03, 0.03), M(0xf0a07c))
# ceinture et bordure dorée
belt('ceinture', s, 0.38, 0.05, 0.02, M(0x8a5226))
belt('ourlet', s, 0.15, 0.03, 0.02, M(GO, 0.35))
# chapeau pointu violet étoilé
lathe('bord', [(0.0, -0.015), (0.42, -0.01), (0.48, 0.0), (0.44, 0.02), (0.0, 0.025)], M(PU), c=(0, 0.02, 1.0))
pts = []; prof = []
for k in range(13):
    t = k / 12
    pts.append(Vector((-0.06 * t ** 2.5, 0.02 + 0.08 * t ** 2, 1.02 + 0.52 * t))); prof.append(0.28 * (1 - t) + 0.015)
tube('cone', pts, 1.0, M(PU), taper=prof); ell('pointe', tuple(pts[-1]), (0.02,) * 3, M(PU))
lathe('ruban', [(0.27, 0.0), (0.275, 0.025), (0.275, 0.05), (0.27, 0.07)], M(GO, 0.35), c=(0, 0.02, 1.02))
co = Surf(bpy.data.objects[[o.name for o in bpy.data.objects].index(pts and 'cone_m')] if False else None) if False else None
for (x, z, r) in ((0.0, 1.22, 0.05), (-0.12, 1.12, 0.035), (0.1, 1.33, 0.03)):
    slab('etoile', star_pts(r, r * 0.45), 0.012, M(GO, 0.3), origin=(x, -0.29 + (z - 1.02) * 0.5, z), u=(1, 0, 0), v=(0, -0.5, 1), smooth_pts=False)
arms(PU, cuff=GO)
# bâton à étoile dorée (main droite, à gauche de l'image)
hl = hand_pt(-1)
tube('baton', [hl + Vector((0, 0, -0.3)), hl + Vector((-0.01, 0, 0.45))], 0.02, M(0x8a5226), bone='RightArm')
slab('etoile_b', star_pts(0.09, 0.04), 0.03, M(GO, 0.3), origin=tuple(hl + Vector((-0.01, -0.01, 0.52))), u=(1, 0, 0), v=(0, 0, 1), bone='RightArm', smooth_pts=False)
legs(PU, 0x5a2e9a)
finish(KEY, arm, body, OUT)
