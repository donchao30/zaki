import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'grenouille'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
GR = 0x4cbb2f
arm, body = load_base(keep_arms=False, keep_legs=False)
MG = mat('grenouille', GR, 0.45); MN = mat('kimono', 0x1c1c22, 0.6); MR = mat('ceinture', 0xd8232a, 0.5)
ML = mat('col', 0x3a3a44, 0.55); MW = mat('blancoeil', 0xffffff, 0.25); PU = mat('pupille', 0x080404, 0.15)
HL = mat('reflet', 0xffffff, 0.1, emit=0.6); MS = mat('shuriken', 0x9aa3ad, 0.35)
def frog(q, P):  # tête large en haut
    k = 1 + 0.12 * max(0.0, q.z)
    return Vector((P.x * k, P.y, P.z))
b = sq('corps', (0, 0, 0.62), (0.40, 0.34, 0.52), p=2.3, material=MG, deform=frog, n=48)
stripes(b, (0, 0, 1), [0.86], [MN, MG])     # bas noir (masque + kimono), haut vert
s = Surf(b)
# torse vert visible dans l'ouverture en V du kimono
decal('torse', s, 0, 0.62, R_poly([(-0.2, 0.11), (0.2, 0.11), (0, -0.2)]), MG, h=lambda r: 0.002, off=0.0015, rings=10, seg=60)
# gros yeux sur le dessus
for sgn in (-1, 1):
    c = Vector((sgn * 0.18, -0.06, 1.08))
    ell('paupiere', tuple(c + Vector((0, 0.03, -0.01))), (0.115, 0.1, 0.105), MG)
    e = ell('oeil', tuple(c + Vector((0, -0.015, 0.0))), (0.095, 0.085, 0.095), MW)
    es = Surf(e)
    p = decal('pup', es, sgn * 0.18 - sgn * 0.005, 1.075, R_ell(0.045, 0.05), PU, h=dome(0.01), off=0.001)
    decal('reflet', Surf(p), sgn * 0.18 + 0.015, 1.095, R_ell(0.014, 0.014), HL, h=dome(0.004), off=0.002)
belt('masque', s, 0.815, 0.125, 0.012, MN)
# bandeau : noeud + pans sur le côté droit (vu de face)
ell('noeud', (0.38, 0.06, 0.84), (0.045, 0.05, 0.05), MN)
slab('pan', [(0, 0.02), (0.20, 0.10), (0.22, 0.04), (0.0, -0.02)], 0.025, MN, origin=(0.39, 0.06, 0.84), u=(1, 0.3, 0), v=(0, 0, 1), smooth_pts=False)
slab('pan2', [(0, 0.02), (0.17, -0.06), (0.15, -0.12), (0.0, -0.03)], 0.025, MN, origin=(0.39, 0.07, 0.83), u=(1, 0.4, 0), v=(0, 0, 1), smooth_pts=False)
# col croisé du kimono
for sgn in (-1, 1):
    pts = []
    for t in range(6):
        x = sgn * (0.215 - 0.043 * t); z = 0.735 - 0.062 * t
        hl, hn = s.hit(x, z)[:2]; pts.append(hl + hn * 0.008)
    tube('col', pts, 0.022, ML)
belt('ceinture', s, 0.38, 0.075, 0.018, MR)
hl, hn = s.hit(0, 0.38)[:2]
ell('noeudc', tuple(hl + Vector((0, -0.03, 0))), (0.05, 0.035, 0.04), MR)
for sgn in (-1, 1):
    slab('panc', [(-0.025, 0), (0.025, 0), (0.035 + 0.02 * sgn, -0.14), (-0.015 + 0.02 * sgn, -0.14)], 0.02, MR, origin=tuple(hl + Vector((sgn * 0.02, -0.035, -0.01))), u=(1, 0, 0), v=(sgn * 0.25, -0.15, 1), smooth_pts=False)
# bras : manche noire + main verte ; shuriken dans la main gauche (à droite de l'image)
stub_arms(0, sh=(0.34, 0.56), hand=(0.47, 0.34), r=0.085, r2=0.08, material=MN)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('main', (sgn * 0.49, 0, 0.29), (0.07, 0.065, 0.065), MG, bone=bone)
slab('shuriken', star_pts(0.11, 0.035, 4, math.pi / 4), 0.018, MS, origin=(0.53, -0.07, 0.25), u=(1, 0, 0), v=(0, 0, 1), bone='LeftArm', smooth_pts=False)
ell('trou', (0.53, -0.082, 0.25), (0.018, 0.006, 0.018), MN, bone='LeftArm')
stub_legs(GR, x=0.15, top=0.3, r=0.085, foot=(0.1, 0.13, 0.05), material=MG)
finish(KEY, arm, body, OUT)
