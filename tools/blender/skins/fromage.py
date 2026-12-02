import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = sys.argv[sys.argv.index('--key') + 1] if '--key' in sys.argv else 'fromage'
OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
Y = 0xffbe14
arm, body = load_base(keep_arms=False, keep_legs=False, leg_col=Y)
FR = mat('fromage', Y, 0.45); TR = mat('trou', 0xe39200, 0.6)
def wedge(q, P):
    if P.z > 0: P.z *= 1 - 0.6 * (q.y + 1) / 2   # dessus en pente vers l'arrière (part de fromage)
    return P
b = sq('corps', (0, 0.03, 0.68), (0.43, 0.33, 0.50), p=7, material=FR, deform=wedge, n=40)
stub_legs(Y, x=0.16, top=0.32, r=0.09, foot=(0.095, 0.12, 0.055), material=FR)
stub_arms(Y, sh=(0.36, 0.52), hand=(0.52, 0.34), r=0.08, r2=0.085, material=FR)
s = Surf(b)
face(s, 0, 0.70, 0.36, 0.095, style='brown', mouth='open', mouth_dz=0.15, mouth_w=0.085)
hole = lambda r: 0.005 * r * r
for (x, z, rr) in [(-0.24, 0.33, 0.085), (0.28, 0.44, 0.055), (0.12, 0.27, 0.04), (-0.3, 0.92, 0.035), (0.3, 0.95, 0.04), (0.02, 1.0, 0.03)]:
    decal('trou', s, x, z, R_ell(rr, rr), TR, h=hole, off=0.001)
for (y, z, rr) in [(-0.05, 0.75, 0.08), (0.17, 0.42, 0.06), (-0.18, 0.33, 0.045), (0.12, 0.85, 0.04)]:
    decal('trou', s, y, z, R_ell(rr, rr), TR, h=hole, off=0.001, d=(-1, 0, 0))
    decal('trou', s, y + 0.06, z - 0.06, R_ell(rr * 0.9, rr * 0.9), TR, h=hole, off=0.001, d=(1, 0, 0))
for (x, y, rr) in [(-0.2, -0.12, 0.06), (0.15, 0.05, 0.07), (0.3, -0.18, 0.035), (-0.1, 0.2, 0.04)]:
    decal('trou', s, 0, 0, R_ell(rr, rr), TR, h=hole, off=0.001, d=(0, 0, -1), origin=(x, y, 3))
for (x, z, rr) in [(0.2, 0.6, 0.08), (-0.22, 0.42, 0.06), (-0.05, 0.82, 0.045)]:
    decal('trou', s, 0, 0, R_ell(rr, rr), TR, h=hole, off=0.001, d=(0, -1, 0), origin=(x, 3, z))
finish(KEY, arm, body, OUT)
