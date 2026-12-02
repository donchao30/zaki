import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'samourai'
RD = 0xd8262e; RDd = 0xa81a20; GO = 0xf2c040; PU = 0x6a3fb0
b, s = zaki([RD], cuts=())
# visage dans l'ouverture du casque
f = decal('visage', s, 0, 0.79, R_ell(0.22, 0.17), M(SKIN), h=dome(0.014), off=0.006, rings=12, seg=60)
fs = Surf(f)
face(fs, 0, 0.8, 0.2, 0.045, style='black', brows=False, cheeks=True, mouth=None, eye_h=0.05, cheek_col=0xff8a96)
brow_lines(fs, 0.865, 0.2, ang=0.35, col=0x2a1208, w=0.07, r=0.011)
curve_on(fs, [(-0.025, 0.715), (0.0, 0.72), (0.025, 0.715)], 0.008, 0x5c1010, off=0.006)
# casque (kabuto) : dôme rouge, rebord, protège-nuque en lamelles, cornes dorées
lathe('kabuto', [(0.0, 0.2), (0.2, 0.18), (0.32, 0.12), (0.39, 0.03), (0.41, -0.02), (0.44, -0.04), (0.45, -0.02), (0.4, 0.04)], M(RD, 0.4), c=(0, 0.02, 0.98))
for k in range(3):
    belt('lamelle', s, 0.92 - k * 0.07, 0.06, 0.03 + k * 0.022, M(RDd if k % 2 else RD, 0.4), a0=math.radians(-25), a1=math.radians(205), closed=False)
ell('mon', (0, -0.37, 1.02), (0.04, 0.02, 0.04), M(GO, 0.3))
for sgn in (-1, 1):
    tube('corne', [(sgn * 0.03, -0.36, 1.05), (sgn * 0.14, -0.33, 1.12), (sgn * 0.22, -0.3, 1.26), (sgn * 0.2, -0.28, 1.36)], 1.0, M(GO, 0.3), taper=[0.025, 0.03, 0.025, 0.012])
# armure : plaques horizontales, ceinture violette
for z in (0.58, 0.48):
    belt('plaque', s, z, 0.014, 0.014, M(RDd, 0.4))
belt('obi', s, 0.38, 0.07, 0.02, M(PU))
p, n = on(s, 0, 0.38, 0.03); ell('noeud', tuple(p), (0.04, 0.02, 0.035), M(PU))
belt('jupe', s, 0.27, 0.014, 0.014, M(RDd, 0.4))
# sabres croisés dans le dos
for sgn in (-1, 1):
    a = Vector((sgn * 0.3, 0.3, 0.9)); c = Vector((-sgn * 0.22, 0.3, 0.2))
    tube('fourreau', [a, c], 0.025, M(0x1a1a1e, 0.4))
    tube('poignee', [a, a + (a - c).normalized() * 0.14], 0.022, M(0x2a2a30))
    ell('tsuba', tuple(a), (0.04, 0.04, 0.012), M(GO, 0.3))
arms(RD, hand=0x2a2a30)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    sq('epauliere', (sgn * 0.38, 0.0, 0.56), (0.11, 0.12, 0.08), p=3, material=M(RD, 0.4), bone=bone, rot=Matrix.Rotation(sgn * math.radians(-30), 3, 'Y'))
legs(RDd, 0x1a1a1e)
finish(KEY, arm, body, OUT)
