import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'corail'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
G = gmat('corail', 0.5)
col = lambda P: multi([(0.0, 0xff7a8a), (0.35, 0xb070e8), (0.6, 0x3cc8d8), (0.85, 0x52d2c8), (1.0, 0xff7aa0)], (P.z - 0.1) / 1.05)
b = sq('corps', (0, 0, 0.62), (0.39, 0.34, 0.52), p=2.3, material=G, n=56)
gradient(b, col)
s = Surf(b)
MF = mat('visage', 0xffb489, 0.5)
f = decal('visage', s, 0, 0.82, R_ell(0.2, 0.18), MF, h=dome(0.012), off=0.004, rings=14, seg=60)
face(Surf(f), 0, 0.845, 0.2, 0.045, style='black', brows=False, mouth='smile', mouth_dz=0.08, mouth_w=0.045, cheek_col=0xff7a8a, eye_h=0.052)
def coral(base, dirs, c, r=0.03, ln=0.12):
    M = mat('c%06x' % c, c, 0.5)
    base = Vector(base)
    for d in dirs:
        d = Vector(d).normalized(); t1 = base + d * ln
        tube('branche', [base, (base + t1) / 2, t1], 1.0, M, taper=[r, r * 0.9, r * 0.8]); ell('bout', tuple(t1), (r * 0.8,) * 3, M)
        for sgn in (-1, 1):
            e = Vector((d.x + sgn * 0.6, d.y, d.z + 0.4)).normalized(); t2 = base + d * ln * 0.55 + e * ln * 0.55
            tube('branche', [base + d * ln * 0.5, t2], 1.0, M, taper=[r * 0.7, r * 0.6]); ell('bout', tuple(t2), (r * 0.6,) * 3, M)
# coraux sur la tête (jaune, rose, orange, turquoise)
coral((-0.26, 0.0, 0.98), [(-0.6, 0, 1), (-1, 0, 0.4)], 0xffd040, r=0.045, ln=0.22)
coral((-0.08, 0.0, 1.1), [(-0.2, 0, 1), (-0.5, -0.2, 0.8)], 0xff6aa0, r=0.045, ln=0.22)
coral((0.12, 0.0, 1.1), [(0.25, 0, 1), (0.6, 0.1, 0.8)], 0xff8a4a, r=0.045, ln=0.22)
coral((0.3, 0.02, 0.96), [(0.8, 0, 1), (1, 0, 0.3)], 0x40c8c8, r=0.042, ln=0.2)
# coraux et algues sur le ventre
for (x, z, c, dx) in ((-0.17, 0.4, 0x3cc8b0, -0.4), (0.0, 0.38, 0xa86ae8, 0.0), (0.15, 0.42, 0x9a5ae0, 0.4)):
    hl, hn = s.hit(x, z)[:2]
    coral(tuple(hl + hn * 0.01), [(dx, -0.35, 1), (dx - 0.5, -0.3, 0.7), (dx + 0.5, -0.3, 0.7)], c, r=0.03, ln=0.15)
hl, hn = s.hit(0.17, 0.27)[:2]
slab('coquille', [(0.1 * math.cos(a), 0.075 * math.sin(a)) for a in [math.pi * i / 8 for i in range(9)]] + [(0, -0.03)], 0.03, mat('cfd040', 0xffd040, 0.5), origin=tuple(hl + hn * 0.02), u=(1, 0, 0), v=(0, -0.2, 1))
stub_arms(0, sh=(0.34, 0.56), hand=(0.48, 0.36), r=0.085, r2=0.08, material=G)
stub_legs(0, x=0.15, top=0.3, r=0.09, foot=(0.095, 0.12, 0.05), material=G)
for o, bo in list(__import__('kit').PARTS):
    if o.type == 'MESH' and o.data.materials and o.data.materials[0].name == 'corail' and not o.data.color_attributes.get('Col'): gradient(o, col)
finish(KEY, arm, body, OUT)
