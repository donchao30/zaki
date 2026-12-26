import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'toupie'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
RB = 0xc22a5e; TL = 0x1f9c94; CR = 0xfbe6bc; GO = 0xe8b030
def pear(q, P):
    k = 1.08 - 0.16 * max(0.0, q.z) ** 2 if q.z > 0 else 1.08 - 0.42 * (-q.z) ** 2.4
    return Vector((P.x * k, P.y * k, P.z))
b, s = zaki([RB, CR, RB, TL], cuts=(0.36, 0.5, 0.96), r=(0.42, 0.38, 0.52), deform=pear)
for z in (0.36, 0.5, 0.96): belt('rainure', s, z, 0.012, 0.004, M(0x8a1c44, 0.5))
f = decal('visage', s, 0, 0.77, R_ell(0.25, 0.185), M(SKIN), h=dome(0.012), off=0.004, rings=12, seg=60); sf = Surf(f)
ring_on('contour', s, 0, 0.77, 0.252, 0.187, 0.014, M(0xa8234f), n=36, off=0.008)
for sg in (-1, 1):  # yeux en spirale
    e = decal('oeil', sf, sg * 0.115, 0.79, R_ell(0.062, 0.062), M(0x140c10, 0.2), h=dome(0.014), off=0.002, seg=40); se = Surf(e)
    curve_on(se, [(sg * 0.115 + sg * 0.05 * t * math.cos(t * 13), 0.79 + 0.05 * t * math.sin(t * 13)) for t in [i / 22 for i in range(23)]], 0.0055, M(0xffffff, 0.3), off=0.003)
    decal('joue', sf, sg * 0.185, 0.705, R_ell(0.035, 0.022), M(0xff8a96), h=dome(0.003), off=0.002)
curve_on(sf, [(-0.05, 0.69), (-0.025, 0.675), (0, 0.672), (0.03, 0.678), (0.06, 0.7)], 0.0075, 0x3a1010)
decal('langue', sf, 0.03, 0.655, R_ell(0.022, 0.03), M(0xf4607a), h=dome(0.012), off=0.004)
lathe('bouton_or', [(0.13, 0), (0.135, 0.03), (0.06, 0.05), (0.045, 0.09), (0.07, 0.13), (0.075, 0.17), (0.05, 0.2), (0.0, 0.205)], M(GO, 0.3), c=(0, 0, 1.1))
tube('cle_tige', [(0.36, 0.05, 0.86), (0.52, 0.05, 0.88)], 0.022, M(GO, 0.3))
for dz in (-0.055, 0.055): tube('cle', [(0.57 + 0.05 * math.cos(a), 0.05, 0.88 + dz + 0.05 * math.sin(a)) for a in [i * math.pi / 5 for i in range(10)]], 0.018, M(GO, 0.3), cyclic=True)
arms(SKIN); legs(SKIN, 0xe8a078)
cone('pointe', (0, 0, 0.09), 0.02, 0.09, 0.1, M(0xb87838))
finish(KEY, arm, body, OUT)
