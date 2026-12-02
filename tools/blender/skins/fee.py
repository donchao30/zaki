import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'fee'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
G = gmat('peau', 0.55)
col = lambda P: multi([(0.0, 0xff7aa8), (0.45, 0xff8c86), (1.0, 0xffa070)], 1 - (P.z - 0.1) / 0.95)
b = sq('corps', (0, 0, 0.62), (0.38, 0.33, 0.53), p=2.4, material=G, n=48)
gradient(b, lambda P: multi([(0.0, 0xff6f9e), (0.5, 0xff8a84), (1.0, 0xffa46e)], (P.z - 0.1) / 1.0))
s = Surf(b)
MH = mat('cheveux', 0xff6a48, 0.45); MS = mat('etoile', 0x7d9aa8, 0.4); MW = mat('baguette', 0x4a5560, 0.4); MA = mat('aile', 0xbfe6ff, 0.3)
face(s, 0, 0.82, 0.25, 0.048, style='black', brows=True, brow_col=0x6a2a18, mouth='smile', mouth_dz=0.085, mouth_w=0.05, cheek_col=0xff6f8f, eye_h=0.058)
# cheveux : calotte orange avec raie et longues mèches sur les côtés
cap = []
for k in range(41):
    a = math.pi * k / 40
    cap.append((0.36 * math.cos(a), 0.26 * math.sin(a)))
cap += [(-0.36, -0.08), (-0.3, -0.06), (-0.16, 0.06), (0.0, 0.03), (0.16, 0.06), (0.3, -0.06), (0.36, -0.08)]
decal('cheveux', s, 0, 0.93, R_poly(cap), MH, h=dome(0.04), off=0.004, rings=14, seg=96)
ell('calotte', (0, 0.03, 0.99), (0.37, 0.33, 0.17), MH)
decal('cheveux_dos', s, 0, 0, R_ell(0.36, 0.3), MH, h=dome(0.04), off=0.004, rings=12, seg=72, d=(0, -1, 0), origin=(0, 3, 0.92))
for sgn in (-1, 1):
    pts = [Vector((sgn * 0.33, -0.08, 0.98)), Vector((sgn * 0.4, -0.04, 0.84)), Vector((sgn * 0.41, 0.0, 0.68)), Vector((sgn * 0.37, 0.02, 0.56))]
    tube('meche', pts, 1.0, MH, taper=[0.07, 0.08, 0.065, 0.035])
    # oreilles pointues d'elfe
    slab('oreille', [(0, -0.04), (0, 0.04), (0.15, 0.07)], 0.035, G, origin=(sgn * 0.37, 0.05, 0.8), u=(sgn, 0.1, 0.35), v=(0, 0, 1), smooth_pts=False)
# petites ailes de fée bleu pâle dans le dos
for sgn in (-1, 1):
    slab('aile', [(0, 0), (0.12, 0.2), (0.26, 0.22), (0.22, 0.05), (0.12, -0.02), (0.2, -0.12), (0.08, -0.14)], 0.02, MA, origin=(sgn * 0.12, 0.3, 0.68), u=(sgn, 0.45, 0), v=(0, 0, 1))
# bras et jambes ; baguette étoilée dans la main gauche (à droite de l'image)
stub_arms(0, sh=(0.33, 0.56), hand=(0.47, 0.33), r=0.08, r2=0.075, material=G)
tube('baguette', [(0.5, -0.05, 0.27), (0.57, -0.07, 0.45), (0.63, -0.09, 0.62)], 0.012, MW, bone='LeftArm')
slab('etoile', star_pts(0.08, 0.035), 0.03, MS, origin=(0.64, -0.1, 0.66), u=(1, 0, 0), v=(0, 0, 1), bone='LeftArm', smooth_pts=False)
stub_legs(0, x=0.14, top=0.3, r=0.08, foot=(0.085, 0.11, 0.05), material=G)
for o, bo in list(__import__('kit').PARTS):
    if o.type == 'MESH' and o.data.materials and o.data.materials[0].name == 'peau' and not o.data.color_attributes.get('Col'):
        gradient(o, lambda P: multi([(0.0, 0xff6f9e), (0.5, 0xff8a84), (1.0, 0xffa46e)], (P.z - 0.1) / 1.0))
finish(KEY, arm, body, OUT)
