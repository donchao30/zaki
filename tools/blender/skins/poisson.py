import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'poisson'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
OR = 0xff7a14
arm, body = load_base(keep_arms=False, keep_legs=False)
MO = mat('orange', OR, 0.45); MW = mat('blanc', 0xfdfdfd, 0.4); MK = mat('noir', 0x141414, 0.4); MF = mat('visage', 0xff9838, 0.45)
b = sq('corps', (0, 0, 0.64), (0.39, 0.34, 0.52), p=2.3, material=MO, n=56)
stripes(b, (0, 0, 1), [0.36, 0.375, 0.465, 0.48], [MO, MK, MW, MK, MO])
s = Surf(b)
f = decal('visage', s, 0, 0.8, R_ell(0.22, 0.2), MF, h=dome(0.012), off=0.004, rings=14, seg=60)
ring_on('bord_n1', s, 0, 0.8, 0.228, 0.208, 0.016, MK, n=36, off=0.012)
ring_on('bord_b', s, 0, 0.8, 0.27, 0.25, 0.034, MW, n=36, off=0.014)
ring_on('bord_n2', s, 0, 0.8, 0.31, 0.29, 0.014, MK, n=36, off=0.008)
face(Surf(f), 0, 0.83, 0.2, 0.042, style='black', brows=False, mouth='smile', mouth_dz=0.08, mouth_w=0.045, cheek_col=0xff6a5a, eye_h=0.05)
# nageoire dorsale (orange, liseré noir) et queue
slab('dorsale', [(-0.1, 0), (0.12, 0), (0.06, 0.09), (-0.04, 0.15)], 0.04, MO, origin=(0, -0.02, 1.12), u=(0, 1, 0), v=(0, 0, 1))
tube('dorsale_b', [(0, -0.07, 1.27), (0, 0.0, 1.22), (0, 0.06, 1.2)], 0.012, MK)
slab('queue', [(0, 0.05), (0.14, 0.13), (0.11, 0.0), (0.14, -0.13), (0, -0.05)], 0.04, MO, origin=(0, 0.3, 0.42), u=(0, 1, 0), v=(0, 0, 1))
# petite nageoire tenue devant la poitrine
hl, hn = s.hit(0.02, 0.58)[:2]
slab('nageoire', [(0, 0.03), (0.1, 0.07), (0.12, 0.0), (0.1, -0.07), (0, -0.03)], 0.03, MO, origin=tuple(hl + hn * 0.04), u=(1, 0, 0), v=(0, 0, 1))
for k in range(3):
    tube('raie', [hl + hn * 0.06 + Vector((0.03 + 0.025 * k, 0, 0.03 - 0.03 * k)), hl + hn * 0.06 + Vector((0.09 + 0.008 * k, 0, 0.045 - 0.045 * k))], 0.005, MK)
# bras-nageoires, jambes
stub_arms(OR, sh=(0.34, 0.56), hand=(0.48, 0.36), r=0.085, r2=0.08, material=MO)
stub_legs(OR, x=0.15, top=0.3, r=0.09, foot=(0.095, 0.12, 0.05), material=MO)
finish(KEY, arm, body, OUT)
