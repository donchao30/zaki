import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'sirene'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
TE = 0x2dbd9e
arm, body = load_base(keep_arms=False, keep_legs=False)
MT = mat('sirene', TE, 0.45); MQ = mat('queue', 0x1f9c86, 0.45); MS = mat('ecaille', 0x178070, 0.5)
MC = mat('corail', 0xff7f6a, 0.5); MP = mat('coquillage', 0xb57de0, 0.45); MPl = mat('strie', 0x9058c0, 0.5)
b = sq('corps', (0, 0, 0.66), (0.37, 0.33, 0.48), p=2.3, material=MT, n=48)
stripes(b, (0, 0, 1), [0.42], [MQ, MT])
tq = tube('queue', [(0, 0.0, 0.42), (0.0, 0.0, 0.28), (0.06, 0.02, 0.14), (0.18, 0.04, 0.07), (0.3, 0.06, 0.08)], 1.0, MQ, taper=[0.32, 0.27, 0.17, 0.1, 0.06])
s = Surf(b); sa = Surf(b, tq)
# nageoire de la queue
slab('nageoire', [(0, 0.0), (0.12, 0.14), (0.2, 0.1), (0.1, 0.0), (0.2, -0.08), (0.12, -0.12)], 0.035, MQ, origin=(0.3, 0.06, 0.09), u=(1, 0, 0.3), v=(0, 0, 1))
# écailles : petits arcs en rangées
for row, z in enumerate((0.38, 0.31, 0.24, 0.17)):
    for k in range(-3, 4):
        x = k * 0.075 + (0.0375 if row % 2 else 0)
        pts = []
        for t in range(5):
            a = math.pi * (1 + t / 4)
            hl, hn = sa.hit(x + 0.035 * math.cos(a), z + 0.03 * math.sin(a))[:2]
            if hl is None: break
            pts.append(hl + hn * 0.004)
        if len(pts) == 5 and abs(x) < 0.3 - row * 0.04: tube('ecaille', pts, 0.006, MS)
face(s, 0, 0.82, 0.25, 0.05, style='black', brows=False, mouth='smile', mouth_dz=0.09, mouth_w=0.05, cheek_col=0xff8fa8, eye_h=0.058)
for sgn in (-1, 1):  # cils
    for k in range(3):
        a = math.radians(30 + k * 25)
        hl, hn = s.hit(sgn * (0.125 + 0.045 * math.cos(a)), 0.82 + 0.06 * math.sin(a) + 0.01)[:2]
        tube('cil', [hl + hn * 0.006, hl + hn * 0.006 + Vector((sgn * 0.02 * math.cos(a), -0.005, 0.02))], 0.005, mat('pupille', 0x080404, 0.15))
# coquillages sur la poitrine
for sgn in (-1, 1):
    c = decal('coquillage', s, sgn * 0.11, 0.55, R_poly([(0, -0.06)] + [(0.08 * math.cos(a), -0.01 + 0.07 * math.sin(a)) for a in [math.pi * i / 10 for i in range(11)]]), MP, h=dome(0.025), off=0.003, seg=60)
    cs = Surf(c)
    for k in range(5):
        a = math.pi * (0.15 + 0.7 * k / 4)
        p0 = cs.hit(sgn * 0.11, 0.5); p1 = cs.hit(sgn * 0.11 + 0.065 * math.cos(a), 0.54 + 0.06 * math.sin(a))
        tube('strie', [p0[0] + p0[1] * 0.004, p1[0] + p1[1] * 0.004], 0.006, MPl)
# coraux sur la tête (bois ramifiés)
for sgn in (-1, 1):
    base = Vector((sgn * 0.33, 0.04, 0.9))
    t1 = base + Vector((sgn * 0.13, 0, 0.1)); t2 = t1 + Vector((sgn * 0.03, 0, 0.11)); t3 = t1 + Vector((sgn * 0.1, 0, -0.02))
    tube('corail', [base, (base + t1) / 2, t1, t2], 1.0, MC, taper=[0.04, 0.035, 0.03, 0.02])
    tube('corail', [t1, t3], 1.0, MC, taper=[0.025, 0.018])
    m = base + Vector((sgn * 0.06, 0, 0.04)); t4 = m + Vector((-sgn * 0.02, 0, 0.12))
    t5 = base + Vector((sgn * 0.12, 0, -0.07)); tube('corail', [base + Vector((sgn * 0.05, 0, 0.0)), t5], 1.0, MC, taper=[0.025, 0.018]); ell('bout', tuple(t5), (0.02,) * 3, MC)
    tube('corail', [m, t4], 1.0, MC, taper=[0.025, 0.018])
    for p in (t2, t3, t4): ell('bout', tuple(p), (0.02,) * 3, MC)
# bras-nageoires
stub_arms(TE, sh=(0.32, 0.58), hand=(0.46, 0.38), r=0.075, r2=0.07, material=MT)
finish(KEY, arm, body, OUT)
