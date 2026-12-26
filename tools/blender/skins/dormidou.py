import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'dormidou'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
LV = 0xb498e8; LD = 0x9a7cd8; MT = 0x86e0c8; CR = 0xffeaa0
def pil(q, P):
    c = abs(q.x) ** 3 * abs(q.z) ** 3; k = 1 - 0.10 * (1 - q.z ** 2) * abs(q.x) ** 6; j = 1 - 0.08 * (1 - q.x ** 2) * abs(q.z) ** 6
    return Vector((P.x * (k + 0.16 * c), P.y * (1 - 0.55 * c), P.z * (j + 0.16 * c)))
b, s = zaki([LV], c=(0, 0, 0.62), r=(0.43, 0.25, 0.44), p=4.2, deform=pil)
for sx in (-1, 1):
    for sz in (-1, 1):  # pompons aux coins
        c = Vector((sx * 0.385, 0, 0.62 + sz * 0.395)); d = Vector((sx * 0.75, 0, sz * 0.66)); ell('noeud', tuple(c), (0.035,) * 3, M(LD))
        for k in (-1, 0, 1): tube('frange', [c, c + d * 0.07 + Vector((0, k * 0.02, 0)), c + d * 0.14 + Vector((-k * 0.03 * sz, k * 0.03, k * 0.03 * sx))], 1.0, M(LD), taper=[0.032, 0.03, 0.016])
for sg in (-1, 1):  # coutures et boutons
    curve_on(s, [(sg * 0.31, z) for z in (0.3, 0.45, 0.62, 0.8, 0.94)], 0.006, LD)
    for z, c in ((0.36, 0xffd66a), (0.5, 0xffa0c0)): button(s, sg * 0.31, z, c, 0.032)
W = mat('blanc', 0xffffff, 0.25)
for sg in (-1, 1):  # yeux à moitié fermés
    e = decal('oeil', s, sg * 0.145, 0.8, R_ell(0.07, 0.062), W, h=dome(0.03), off=0.002); decal('iris', Surf(e), sg * 0.135, 0.782, R_ell(0.032, 0.036), M(0x140a18, 0.15), h=dome(0.006), off=0.002)
    decal('paupiere', Surf(e), sg * 0.145, 0.828, R_poly([(-0.076, 0.0), (-0.055, 0.035), (0, 0.048), (0.055, 0.035), (0.076, 0.0), (0.05, -0.02), (0, -0.026), (-0.05, -0.02)]), M(LD), h=dome(0.014), off=0.006, rings=6, seg=40)
    decal('joue', s, sg * 0.245, 0.7, R_ell(0.042, 0.03), M(0xff9ac0), h=dome(0.004), off=0.002)
m = decal('baille', s, 0, 0.6, R_ell(0.085, 0.1), M(0x5c1838), h=dome(0.0), off=0.003, rings=8, seg=44); ring_on('levre', s, 0, 0.6, 0.087, 0.102, 0.011, M(LD), n=30, off=0.004); decal('langue', Surf(m), 0, 0.55, R_ell(0.055, 0.04), M(0xf4708a), h=dome(0.01), off=0.003)
# bonnet de nuit avec étoile
lathe('bord', [(0.27, 0), (0.3, 0.02), (0.3, 0.06), (0.27, 0.08)], M(0xc8f8ea), c=(0.08, 0, 1.02), sy=0.8)
tube('bonnet', [(0.08, 0, 1.06), (0.1, 0, 1.2), (0.2, 0, 1.31), (0.35, -0.01, 1.3), (0.46, -0.02, 1.17), (0.5, -0.03, 1.02)], 1.0, M(MT), taper=[0.265, 0.225, 0.165, 0.11, 0.065, 0.03])
slab('etoile', star_pts(0.095, 0.05), 0.05, M(CR, 0.4), origin=(0.505, -0.04, 0.93), u=(1, 0, 0), v=(0, 0, 1), smooth_pts=False)
arms(LV, hand=LV, sh=(0.38, 0.52), hd=(0.52, 0.34)); p = hand_pt(-1, (0.52, 0.34)); BR = 0xb87a4a  # nounours
for (dx, dy, dz, r) in ((0, 0, 0, 0.085), (0, -0.01, 0.12, 0.075), (-0.055, 0, 0.18, 0.03), (0.055, 0, 0.18, 0.03), (-0.08, -0.02, 0.02, 0.035), (0.08, -0.02, 0.02, 0.035), (-0.045, -0.03, -0.09, 0.04), (0.045, -0.03, -0.09, 0.04)): ell('ours', tuple(p + Vector((0.0 + dx, -0.075 + dy, 0.02 + dz))), (r, r * 0.9, r), M(BR, 0.8), bone='RightArm')
ell('museau', tuple(p + Vector((0.0, -0.15, 0.125))), (0.034, 0.025, 0.027), M(0xf0d0a0), bone='RightArm')
for dx in (-0.028, 0, 0.028): ell('oe', tuple(p + Vector((0.0 + dx, -0.155 - 0.018 * (dx == 0), 0.16 - 0.022 * (dx == 0)))), (0.0095,) * 3, M(0x1a0c08, 0.2), bone='RightArm')
legs(LD, MT, foot=(0.115, 0.15, 0.065))
for sg, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')): slab('lune', [(0.0, 0.035), (0.03, 0.02), (0.038, -0.01), (0.015, -0.035), (0.018, -0.005)], 0.02, M(CR), origin=(sg * 0.15, -0.17, 0.09), u=(1, 0, 0), v=(0, 0.5, 1), bone=bone)
finish(KEY, arm, body, OUT)
