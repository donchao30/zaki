import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'bouee'
TQ = 0x3ab0c8
b, s = zaki([TQ, SKIN], cuts=(0.3,))
m = decal('masque', s, 0, 0.84, R_poly([(-0.25, 0.08), (0.25, 0.08), (0.26, -0.06), (0.05, -0.08), (0.0, -0.05), (-0.05, -0.08), (-0.26, -0.06)]), M(0xa8e8f4, 0.05), h=dome(0.02), off=0.03, rings=12, seg=70)
ms = Surf(m)
face(ms, 0, 0.84, 0.25, 0.05, style='black', brows=False, cheeks=False, mouth=None, eye_h=0.058)
for sgn in (-1, 1): decal('joue', s, sgn * 0.17, 0.74, R_ell(0.045, 0.026), M(0xff8a96, 0.7), h=dome(0.002), off=0.002)
curve_on(s, [(-0.04, 0.72), (-0.02, 0.708), (0.0, 0.705), (0.02, 0.708), (0.04, 0.72)], 0.009, 0x5c1010, off=0.006)
ring_on('cadre', s, 0, 0.84, 0.27, 0.1, 0.022, M(0xffd23a, 0.3), n=36, off=0.03)
belt('sangle', s, 0.86, 0.035, 0.02, M(0xffd23a), a0=math.radians(15), a1=math.radians(165), closed=False)
tube('tuba', [Vector((0.38, -0.05, 0.84)), Vector((0.4, -0.06, 1.0)), Vector((0.4, -0.06, 1.18))], 0.03, M(0x3a8ae0, 0.4))
tube('embout', [Vector((0.38, -0.05, 0.84)), Vector((0.3, -0.18, 0.76)), Vector((0.12, -0.3, 0.72))], 0.025, M(0xffd23a, 0.4))
# bouée rayée autour de la taille
NS = 8
for k in range(NS):
    a0, a1 = 2 * math.pi * k / NS, 2 * math.pi * (k + 1) / NS
    pts = [Vector((0.47 * math.cos(a), 0.43 * math.sin(a), 0.42)) for a in [a0 + (a1 - a0) * t / 6 for t in range(7)]]
    tube('bouee', pts, 0.085, M(0xf8f8f8 if k % 2 else 0xf04a2a, 0.4), caps=True)
arms(SKIN)
legs(SKIN, SKIN)
finish(KEY, arm, body, OUT)
