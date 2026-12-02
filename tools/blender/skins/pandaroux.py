import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'pandaroux'
RO = 0xd8642a; BR = 0x4a2418; WH = 0xfaf4ec
b, s = zaki([RO], cuts=())
mk = decal('masque', s, 0, 0.8, R_poly([(-0.3, 0.12), (-0.14, 0.16), (0, 0.13), (0.14, 0.16), (0.3, 0.12), (0.3, -0.05), (0.15, -0.14), (0, -0.16), (-0.15, -0.14), (-0.3, -0.05)]), M(WH, 0.55), h=dome(0.012), off=0.004, rings=12, seg=80)
for sgn in (-1, 1): decal('larme', s, sgn * 0.17, 0.75, R_ell(0.05, 0.09), M(0xb84e1e), h=dome(0.004), off=0.018, rot=sgn * 0.3)
face(Surf(mk), 0, 0.83, 0.24, 0.048, style='black', brows=False, mouth='smile', mouth_dz=0.09, mouth_w=0.04, cheek_col=0xff8a96, eye_h=0.056)
p, n = on(Surf(mk), 0, 0.78, 0.012); ell('nez', tuple(p), (0.03, 0.02, 0.02), M(0x1a1010, 0.3))
decal('ventre', s, 0, 0.42, R_ell(0.2, 0.18), M(0x9a3e1a), h=dome(0.006), off=0.003)
for sgn in (-1, 1):
    ell('oreille', (sgn * 0.27, 0.02, 1.05), (0.09, 0.05, 0.09), M(RO)); ell('oreille_in', (sgn * 0.27, -0.025, 1.05), (0.06, 0.02, 0.06), M(WH))
pts = [Vector((0, 0.3, 0.3)), Vector((0.12, 0.44, 0.26)), Vector((0.26, 0.48, 0.34)), Vector((0.32, 0.44, 0.5))]
tube('queue', pts, 1.0, M(RO), taper=[0.08, 0.1, 0.1, 0.08])
ell('bout_q', tuple(pts[-1]), (0.075,) * 3, M(0x5a2a18))
for t in (1, 2): ell('anneau', tuple(pts[t]), (0.104, 0.104, 0.05), M(0x8a3a18), rot=Matrix.Rotation(math.radians(50), 3, 'Y'))
for t, c in ((0.25, 0x8a3a18), (0.55, 0x8a3a18)):
    pass
arms(BR, hand=BR)
legs(BR, BR)
finish(KEY, arm, body, OUT)
