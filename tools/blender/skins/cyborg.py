import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'cyborg'
SV = 0xa8b0bc; SD = 0x7a828e
b, s = zaki([SV], cuts=(), p=2.6)
# grand oeil jaune lumineux (à droite de l'image) dans une orbite, petit capteur à gauche
o = decal('orbite', s, 0.1, 0.85, R_ell(0.1, 0.1), M(0x3a3e46, 0.3), h=dome(0.02), off=0.006, seg=48)
e = decal('oeil', Surf(o), 0.1, 0.85, R_ell(0.07, 0.07), M(0xffe050, 0.2, emit=2.0), h=dome(0.02), off=0.004, seg=48)
decal('pupille', Surf(e), 0.1, 0.85, R_ell(0.025, 0.025), M(0xfff6c0, 0.2, emit=3.0), h=dome(0.006), off=0.003)
ring_on('bague', s, 0.1, 0.85, 0.11, 0.11, 0.015, M(SD, 0.3), n=24, off=0.02)
e2 = decal('capteur', s, -0.12, 0.86, R_ell(0.04, 0.04), M(0x2a2e36, 0.2), h=dome(0.012), off=0.004)
decal('lueur', Surf(e2), -0.12, 0.86, R_ell(0.018, 0.018), M(0x4ae0ff, 0.2, emit=1.5), h=dome(0.004), off=0.003)
# grille de bouche
for k in range(5): curve_on(s, [(-0.08 + k * 0.04, 0.73), (-0.08 + k * 0.04, 0.69)], 0.008, 0x3a3e46, off=0.006)
# plaques, rivets, ventre à câbles lumineux
for z in (0.62, 0.36): belt('joint', s, z, 0.025, 0.015, M(SD, 0.3))
for x, z in ((-0.25, 0.95), (0.27, 0.72), (-0.2, 0.55), (0.22, 0.5)): button(s, x, z, 0x6a727e, 0.016)
for k, c in enumerate((0x46e04a, 0xff4a4a, 0x4ae0ff)):
    curve_on(s, [(-0.2, 0.46 - k * 0.04), (0.0, 0.42 - k * 0.04), (0.2, 0.46 - k * 0.04)], 0.012, M(c, 0.3, emit=1.0), off=0.008)
for sgn, c in ((-1, 0x46e04a), (1, 0xff4a4a)):
    tube('cable', [Vector((sgn * 0.25, 0.2, 1.0)), Vector((sgn * 0.5, 0.15, 0.85)), Vector((sgn * 0.42, 0.1, 0.6))], 0.016, M(c, 0.4))
tube('tuyau', [Vector((0.1, 0.05, 1.12)), Vector((0.05, 0.2, 1.22)), Vector((-0.1, 0.3, 1.1))], 0.018, M(0xc87a3a, 0.4))
arms(SV, hand=SD)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')): ell('epaule', (sgn * 0.37, 0, 0.56), (0.1, 0.1, 0.1), M(SD, 0.3), bone=bone)
legs(SD, 0x5a626e)
finish(KEY, arm, body, OUT)
