import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
KEY = 'agent'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
NV = 0x24408c; NVd = 0x1a2f6a
arm, body = load_base(keep_arms=False, keep_legs=False)
b, s = zaki([NVd, NV, SKIN], cuts=(0.3, 0.64))
cute(s, z=0.81)
# col de chemise, cravate, insigne, poches
for sgn in (-1, 1):
    decal('col', s, sgn * 0.075, 0.615, R_poly([(-0.07 * sgn, 0.03), (0.08 * sgn, 0.03), (0.0, -0.06)]), M(0x2e4fa6), h=dome(0.008), off=0.004, seg=40)
    decal('poche', s, sgn * 0.17, 0.5, R_poly([(-0.06, 0.04), (0.06, 0.04), (0.06, -0.04), (-0.06, -0.04)]), M(0x2e4fa6), h=dome(0.004), off=0.002, seg=40)
decal('cravate', s, 0, 0.5, R_poly([(-0.022, 0.12), (0.022, 0.12), (0.035, -0.08), (0.0, -0.12), (-0.035, -0.08)]), M(0x101c40), h=dome(0.006), off=0.003, seg=48)
decal('insigne', s, 0.17, 0.555, R_poly(star_pts(0.03, 0.018, 6)), M(0xf2c040, 0.3), h=dome(0.006), off=0.006, seg=48)
belt('ceinture', s, 0.33, 0.05, 0.02, M(0x15151a))
p, n = on(s, 0, 0.33, 0.03); sq('boucle', tuple(p), (0.035, 0.012, 0.025), p=6, material=M(0xc9ccd4, 0.3))
p, n = on(s, 0.3, 0.33, 0.04); sq('etui', tuple(p + Vector((0.02, 0, -0.03))), (0.035, 0.04, 0.06), p=4, material=M(0x15151a))
# radio sur l'épaule
p, n = on(s, 0.26, 0.6, 0.03); sq('radio', tuple(p), (0.035, 0.025, 0.055), p=5, material=M(0x1a1a1a)); tube('antenne', [p + Vector((0.01, 0, 0.05)), p + Vector((0.01, 0, 0.12))], 0.006, M(0x1a1a1a))
cap(NV, z=1.0, rad=0.36, h=0.17, visor=0x101018, band=0x15151a)
p = Vector((0, -0.36 * 0.95 - 0.005, 1.09)); decal('badge', Surf(bpy.data.objects[-1]) if False else s, 0, 0, R_ell(0.01, 0.01), M(NV), off=0) if False else None
sq('badge', (0, -0.365, 1.1), (0.04, 0.012, 0.045), p=2.5, material=M(0xf2c040, 0.3))
arms(NV, cuff=None)
legs(NVd, 0x101010)
finish(KEY, arm, body, OUT)
