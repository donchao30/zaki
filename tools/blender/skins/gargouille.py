import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'gargouille'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
GY = 0x80848e
arm, body = load_base(keep_arms=False, keep_legs=False)
MG = mat('pierre', GY, 0.75); MD = mat('tache', 0x62666f, 0.8); MWg = mat('aile', 0x6a6478, 0.65)
MB = mat('bouche', 0x2a1c1c, 0.5); MW = mat('dent', 0xfffaf0, 0.3); PU = mat('pupille', 0x0a0808, 0.15); HL = mat('reflet', 0xffffff, 0.1, emit=0.6)
def head(q, P):
    k = 1 + 0.08 * max(0.0, q.z)
    return Vector((P.x * k, P.y, P.z))
b = sq('corps', (0, 0, 0.62), (0.42, 0.36, 0.52), p=2.4, material=MG, deform=head, n=48)
s = Surf(b)
# arcade sourcilière lourde et froncée
for sgn in (-1, 1):
    pts = [s.hit(sgn * x, z)[0] + s.hit(sgn * x, z)[1] * 0.012 for x, z in ((0.04, 0.9), (0.13, 0.93), (0.24, 0.96))]
    tube('arcade', pts, 1.0, MG, taper=[0.025, 0.035, 0.028])
    e = decal('oeil', s, sgn * 0.14, 0.86, R_ell(0.045, 0.05), PU, h=dome(0.022), off=0.002)
    decal('reflet', Surf(e), sgn * 0.14 + 0.014, 0.88, R_ell(0.014, 0.014), HL, h=dome(0.004), off=0.003)
# nez épaté
hl, hn = s.hit(0, 0.79)[:2]
nz = ell('nez', tuple(hl + hn * 0.01), (0.07, 0.04, 0.045), MG)
for sgn in (-1, 1): decal('narine', Surf(nz), sgn * 0.025, 0.775, R_ell(0.012, 0.01), MB, h=lambda r: 0.001, off=0.003)
# grand sourire avec crocs
m = decal('bouche', s, 0, 0.69, R_mouth(0.15, 0.08), MB, h=lambda r: 0.002, off=0.002, seg=64)
ms = Surf(m)
decal('dents', ms, 0, 0.705, R_poly([(-0.11, 0.012), (0.11, 0.012), (0.1, -0.012), (-0.1, -0.012)]), MW, h=dome(0.004), off=0.002, seg=48)
for sgn in (-1, 1):
    hl, hn = ms.hit(sgn * 0.08, 0.69)[:2]
    cone('croc', tuple(hl + hn * 0.006 + Vector((0, 0, 0.0))), 0.016, 0.002, 0.04, MW, axis=(0, -0.15, -1), seg=12)
# cornes et oreilles pointues
for sgn in (-1, 1):
    cone('corne', (sgn * 0.17, 0.0, 1.13), 0.055, 0.01, 0.13, MG, axis=(sgn * 0.3, 0.1, 1))
    slab('oreille', [(0, -0.06), (0, 0.06), (0.17, 0.12)], 0.05, MG, origin=(sgn * 0.38, 0.02, 0.94), u=(sgn, 0, 0.45), v=(0, 0, 1), smooth_pts=False)
# taches de pierre
for x, z, r in ((-0.22, 0.42, 0.05), (0.24, 0.5, 0.035), (0.1, 0.3, 0.03), (-0.3, 1.0, 0.03), (0.28, 0.98, 0.04), (-0.08, 0.5, 0.025)):
    decal('tache', s, x, z, R_ell(r, r * 0.85), MD, h=lambda r_: 0.002, off=0.001)
for x, z, r in ((0.15, 0.6, 0.06), (-0.2, 0.8, 0.05), (-0.1, 0.35, 0.04)):
    decal('tache', s, 0, 0, R_ell(r, r * 0.85), MD, h=lambda r_: 0.002, off=0.001, d=(0, -1, 0), origin=(x, 3, z))
# ailes de chauve-souris dans le dos
for sgn in (-1, 1):
    wing = [(0, 0.12), (0.18, 0.2), (0.42, 0.26), (0.36, 0.08), (0.30, 0.12), (0.24, -0.04), (0.16, 0.0), (0.06, -0.12), (0, -0.06)]
    slab('aile', wing, 0.035, MWg, origin=(sgn * 0.22, 0.27, 0.78), u=(sgn, 0.35, 0), v=(0, 0, 1), smooth_pts=False)
    tube('nervure', [(sgn * 0.22, 0.27, 0.9), (sgn * 0.42, 0.34, 0.98), (sgn * 0.62, 0.42, 1.04)], 0.018, MWg)
stub_arms(GY, sh=(0.36, 0.56), hand=(0.5, 0.34), r=0.095, r2=0.09, material=MG)
stub_legs(GY, x=0.16, top=0.3, r=0.1, foot=(0.1, 0.13, 0.055), material=MG)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    for k in range(3): ell('griffe', (sgn * 0.16 + (k - 1) * 0.045, -0.13, 0.03), (0.02, 0.02, 0.018), MD, bone=bone)
finish(KEY, arm, body, OUT)
