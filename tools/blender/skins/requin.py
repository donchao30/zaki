import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'requin'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
B = 0x4c9be6; BL = 0xdcebf7; J = 0xffc21a
arm, body = load_base(keep_arms=False, keep_legs=False)
MB = mat('requin', B, 0.45); MV = mat('ventre', BL, 0.5); MJ = mat('visage', J, 0.45); MW = mat('dent', 0xffffff, 0.3)
def shark(q, P):
    if q.z > 0: P.y -= 0.06 * q.z * q.z      # museau qui avance un peu en haut
    k = 1 + 0.06 * (-q.z)
    return Vector((P.x * k, P.y, P.z))
b = sq('corps', (0, 0, 0.66), (0.37, 0.35, 0.54), p=2.2, material=MB, deform=shark, n=44)
s = Surf(b)
# ventre clair sur l'avant (du visage aux pieds)
v = decal('ventre', s, 0, 0.42, R_ell(0.30, 0.36), MV, h=dome(0.004), off=0.001, rings=14, seg=56)
# ouverture du visage : jaune, entourée de dents
f = decal('visage', s, 0, 0.73, R_ell(0.215, 0.20), MJ, h=dome(0.012), off=0.004, rings=14, seg=56)
ring_on('levre', s, 0, 0.73, 0.235, 0.22, 0.018, MB, n=32, off=0.006)
for a in [math.radians(x) for x in (35, 58, 79, 101, 122, 145, 215, 240, 270, 300, 325)]:
    x, z = 0.205 * math.cos(a), 0.19 * math.sin(a)
    hl, hn = s.hit(x, 0.73 + z)[:2]
    tip = hl + hn * 0.01 + (Vector((0, 0, 0.73)) - Vector((hl.x, 0, hl.z))).normalized() * 0.045
    tip.y = hl.y - 0.03
    cone('dent', tuple((hl + tip) / 2), 0.022, 0.002, 0.06, MW, axis=tuple(tip - hl), seg=12)
fs = Surf(f)
face(fs, 0, 0.775, 0.17, 0.05, style='brown', brows=False, mouth='open', mouth_dz=0.08, mouth_w=0.06, cheek_col=0xff9a7a)
# yeux du requin (noirs, sur le haut de la tête)
PU = mat('pupille', 0x080404, 0.15); HL = mat('reflet', 0xffffff, 0.1, emit=0.6)
for sgn in (-1, 1):
    e = decal('oeilr', s, sgn * 0.27, 0.98, R_ell(0.035, 0.045), PU, h=dome(0.02), off=0.002)
    decal('refletr', Surf(e), sgn * 0.27 + 0.008, 0.995, R_ell(0.012, 0.012), HL, h=dome(0.004), off=0.003)
    # ouïes
    for k in range(3):
        pts = []
        for t in range(5):
            zz = 0.70 + (t - 2) * 0.035
            hl, hn = s.hit(0.05 - 0.04 * k - 0.012 * (t - 2) ** 2, zz, d=(-sgn, 0, 0))[:2]
            pts.append(hl + hn * 0.003)
        tube('ouie', pts, 0.008, mat('ouie', 0x2f6fb5, 0.5))
# nageoires-bras
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    slab('nageoire', [(0, 0.06), (0.05, 0.02), (0.18, -0.24), (0.13, -0.26), (0.0, -0.10)], 0.05, MB, smooth_pts=False,
         origin=(sgn * 0.37, 0.0, 0.58), u=(sgn, 0, 0), v=(0, 0, 1), bone=bone)
# aileron dorsal et queue
slab('aileron', [(-0.12, -0.04), (0.08, -0.04), (0.14, 0.15), (0.04, 0.07)], 0.045, MB, origin=(0, 0.30, 0.86), u=(0, 1, 0), v=(0, 0.45, 1), smooth_pts=False)
slab('queue', [(0, 0.03), (0.16, 0.14), (0.12, 0.0), (0.16, -0.12), (0, -0.03)], 0.05, MB, smooth_pts=False, origin=(0, 0.30, 0.25), u=(0, 1, 0), v=(0, 0, 1))
stub_legs(B, x=0.15, top=0.3, r=0.085, foot=(0.09, 0.12, 0.05), material=MB, foot_mat=MV)
finish(KEY, arm, body, OUT)
