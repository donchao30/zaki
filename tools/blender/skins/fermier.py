import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'fermier'
RD = 0xe0453a; BL = 0x3e78d0
b, s = zaki([BL, RD, SKIN], cuts=(0.4, 0.64))
cute(s, z=0.81)
# carreaux de la chemise
for x in (-0.3, -0.2, 0.2, 0.3):
    curve_on(s, [(x, 0.41), (x, 0.52), (x, 0.63)], 0.009, 0xb02a22, off=0.004)
for z in (0.47, 0.56):
    belt('carreau', s, z, 0.016, 0.006, M(0xb02a22))
for sgn in (-1, 1):
    decal('col', s, sgn * 0.08, 0.61, R_poly([(-0.08 * sgn, 0.035), (0.08 * sgn, 0.035), (0.0, -0.06)]), M(RD), h=dome(0.008), off=0.006, seg=40)
# salopette : bavette, bretelles, boutons, poche
decal('bavette', s, 0, 0.5, R_poly([(-0.16, 0.12), (0.16, 0.12), (0.2, -0.11), (-0.2, -0.11)]), M(BL), h=dome(0.012), off=0.003, seg=60)
for sgn in (-1, 1):
    curve_on(s, [(sgn * 0.14, 0.6), (sgn * 0.17, 0.64), (sgn * 0.2, 0.67)], 0.024, BL, off=0.008)
    curve_on(s, [(0, 1.0)], 0.022, BL) if False else None
    button(s, sgn * 0.13, 0.59, 0xf2c040, 0.02)
tube('bretelle_dos', [on(s, 0.2, 0.67, 0.008)[0], Vector((0.17, 0.3, 0.66)), Vector((0, 0.355, 0.44))], 0.022, M(BL))
tube('bretelle_dos2', [on(s, -0.2, 0.67, 0.008)[0], Vector((-0.17, 0.3, 0.66)), Vector((0, 0.355, 0.44))], 0.022, M(BL))
decal('poche', s, 0, 0.36, R_poly([(-0.08, 0.05), (0.08, 0.05), (0.07, -0.05), (0.0, -0.07), (-0.07, -0.05)]), M(0x3368bb), h=dome(0.008), off=0.004, seg=48)
# chapeau de paille à ruban brun
brim_hat(0xf0c050, z=0.98, crown_r=0.28, crown_h=0.18, brim_r=0.52, band=0x8a4a22, dent=False)
arms(RD)
# fourche dans la main droite (à gauche de l'image)
hl = hand_pt(-1)
tube('manche', [hl + Vector((0, 0, -0.3)), hl + Vector((0, 0, 0.42))], 0.016, M(0x9a6a36), bone='RightArm')
top = hl + Vector((0, 0, 0.42))
tube('traverse', [top + Vector((-0.07, 0, 0.02)), top + Vector((0, 0, 0)), top + Vector((0.07, 0, 0.02))], 0.012, M(0x8a929c, 0.3), bone='RightArm')
for dx in (-0.07, 0.0, 0.07):
    tube('dent', [top + Vector((dx, 0, 0.01 + abs(dx) * 0.3)), top + Vector((dx, 0, 0.18))], 0.01, M(0x8a929c, 0.3), bone='RightArm')
legs(BL, 0x6a3a1a)
finish(KEY, arm, body, OUT)
