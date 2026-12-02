import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'druide'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
G = gmat('mousse', 0.55)
MW = mat('bois', 0x7c4a22, 0.6); ML = mat('feuille', 0x4f9e2c, 0.5); MLt = mat('feuille_c', 0x7cc63a, 0.5); MA = mat('bras', 0x9ab6de, 0.5)
b = sq('corps', (0, 0, 0.42), (0.36, 0.33, 0.4), p=4.0, material=G, n=48)
gradient(b, lambda P: multi([(0.0, 0x5aa832), (0.5, 0x86c83c), (1.0, 0xa6d84a)], (P.z - 0.12) / 0.8))
s = Surf(b)
face(s, 0, 0.56, 0.24, 0.045, style='black', brows=False, mouth='smile', mouth_dz=0.085, mouth_w=0.05, cheek_col=0xff9a9a, eye_h=0.052)
# rebord de bois en haut (souche) + petite feuille
belt('rebord', s, 0.74, 0.07, 0.035, MW)
lathe('dessus', [(0.0, 0.0), (0.29, 0.0), (0.29, 0.01), (0.0, 0.012)], mat('cerne', 0xb98a52, 0.6), c=(0, 0.0, 0.76))
slab('feuille', [(0, 0), (0.06, 0.05), (0.07, 0.11), (0.0, 0.16), (-0.05, 0.1), (-0.04, 0.04)], 0.02, MLt, origin=(0, -0.02, 0.77), u=(1, 0, 0), v=(0, -0.3, 1))
tube('tige', [(0, 0, 0.76), (0, -0.01, 0.8)], 0.008, ML)
# bois de cerf
for sgn in (-1, 1):
    base = Vector((sgn * 0.22, 0.02, 0.76)); t1 = base + Vector((sgn * 0.08, 0, 0.18)); t2 = t1 + Vector((sgn * 0.08, 0, 0.1))
    tube('bois_cerf', [base, (base + t1) / 2 + Vector((sgn * 0.02, 0, 0)), t1, t2], 1.0, MW, taper=[0.035, 0.03, 0.026, 0.018])
    m = base + Vector((sgn * 0.04, 0, 0.1)); t3 = m + Vector((-sgn * 0.05, 0, 0.1))
    tube('bois_cerf', [m, t3], 1.0, MW, taper=[0.022, 0.015])
    m2 = t1 + Vector((-sgn * 0.0, 0, 0.0)); t4 = m2 + Vector((sgn * 0.12, 0, 0.0))
    tube('bois_cerf', [m2, t4], 1.0, MW, taper=[0.02, 0.013])
    for p in (t2, t3, t4): ell('bout', tuple(p), (0.015,) * 3, MW)
# jupe de feuilles autour du bas, rebord de bois en bas
for row, z in enumerate((0.2, 0.12)):
    for k in range(14):
        a = 2 * math.pi * (k + 0.5 * row) / 14
        d = Vector((math.cos(a), math.sin(a), 0))
        hl, hn = s.bvh.ray_cast(Vector((0, 0, z)) + d * 3, -d)[:2]
        slab('feuille', [(0, -0.06), (0.055, -0.01), (0.04, 0.06), (0.0, 0.13), (-0.04, 0.06), (-0.055, -0.01)], 0.02, ML if row == 0 else MLt, origin=tuple(hl + d * (0.015 + 0.01 * row)), u=(-d.y, d.x, 0), v=(d.x * 0.3, d.y * 0.3, 1), smooth_pts=False)
belt('rebord_bas', s, 0.05, 0.06, 0.03, MW)
# bras bleutés (esprit de la forêt), pas de jambes
stub_arms(0, sh=(0.32, 0.45), hand=(0.46, 0.28), r=0.07, r2=0.065, material=MA)
finish(KEY, arm, body, OUT)
