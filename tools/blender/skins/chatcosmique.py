import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'chatcosmique'
WH = 0xeef0f4; GY = 0xa8aeb8; OR = 0xf29a46
b, s = zaki([WH], cuts=(), c=(0, 0, 0.42), r=(0.36, 0.32, 0.34))
# tête de chat orange dans une bulle
hd = ell('tete', (0, -0.02, 0.9), (0.26, 0.23, 0.21), M(OR, 0.55))
hs = Surf(hd)
decal('museau', hs, 0, 0.84, R_ell(0.12, 0.08), M(0xfaf2ea, 0.55), h=dome(0.01), off=0.003)
face(hs, 0, 0.91, 0.2, 0.05, style='brown', brows=False, mouth=None, cheek_col=0xff8a96, eye_h=0.055)
decal('nez', hs, 0, 0.855, R_poly([(-0.02, 0.012), (0.02, 0.012), (0, -0.014)]), M(0xff7a96, 0.4), h=dome(0.006), off=0.006, seg=24)
curve_on(hs, [(-0.035, 0.83), (-0.017, 0.82), (0.0, 0.83), (0.017, 0.82), (0.035, 0.83)], 0.006, 0x5c2a1a, off=0.006)
for sgn in (-1, 1):
    for k in range(2): curve_on(hs, [(sgn * 0.09, 0.85 - k * 0.025), (sgn * 0.2, 0.86 - k * 0.04)], 0.004, 0x5c2a1a, off=0.006)
    slab('oreille', [(-0.07, 0), (0.07, 0), (0.0, 0.12)], 0.04, M(OR), origin=(sgn * 0.14, -0.02, 1.05), u=(1, 0, 0), v=(sgn * 0.3, 0, 1), smooth_pts=False)
    slab('oreille_in', [(-0.04, 0.01), (0.04, 0.01), (0.0, 0.08)], 0.015, M(0xffb0a0), origin=(sgn * 0.14, -0.045, 1.055), u=(1, 0, 0), v=(sgn * 0.3, 0, 1), smooth_pts=False)
for x in (-0.07, 0.0, 0.07): curve_on(hs, [(x, 1.08), (x, 1.03)], 0.012, 0xd8782a, off=0.004)
# bulle transparente
bu = ell('bulle', (0, -0.02, 0.9), (0.34, 0.31, 0.3), M(0xd8c8ff, 0.05))
bm_ = bu.data.materials[0]; bu.data.materials[0].blend_method = 'BLEND' if hasattr(bu.data.materials[0], 'blend_method') else None; bsdf = bm_.node_tree.nodes['Principled BSDF']; bsdf.inputs['Alpha'].default_value = 0.22
try: bm_.surface_render_method = 'BLENDED'
except Exception: pass
lathe('col', [(0.33, -0.03), (0.36, 0.0), (0.36, 0.05), (0.33, 0.07)], M(GY, 0.35), c=(0, 0, 0.68))
pn = decal('panneau', s, 0, 0.47, R_poly([(-0.12, 0.07), (0.12, 0.07), (0.12, -0.07), (-0.12, -0.07)]), M(0xd8dce4, 0.4), h=dome(0.012), off=0.006, seg=48)
ps = Surf(pn)
for x, c in ((-0.06, 0xe04a4a), (0.0, 0x46b84a), (0.06, 0x2e6ff0)): decal('bouton', ps, x, 0.45, R_ell(0.02, 0.02), M(c, 0.3), h=dome(0.008), off=0.003)
decal('drapeau', s, -0.24, 0.52, R_poly([(-0.035, 0.025), (0.035, 0.025), (0.035, -0.025), (-0.035, -0.025)]), M(0xe04a4a), h=lambda r: 0.002, off=0.003, seg=24)
belt('ceinture', s, 0.28, 0.05, 0.02, M(GY, 0.4))
tube('queue', [Vector((0.0, 0.34, 0.25)), Vector((0.2, 0.42, 0.18)), Vector((0.36, 0.4, 0.28)), Vector((0.42, 0.34, 0.42))], 1.0, M(OR), taper=[0.05, 0.05, 0.045, 0.035])
arms(WH, hand=0xdcdfe6, hand_r=0.07, sh=(0.3, 0.52), hd=(0.44, 0.32))
legs(WH, GY, top=0.22)
finish(KEY, arm, body, OUT)
