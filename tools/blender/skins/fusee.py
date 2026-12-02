import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'fusee'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
RB = [0xe8322c, 0xff8a1e, 0xffd426, 0x46c04a, 0x2e8ef0, 0x8a4ee0]
MR = [mat('bande%d' % i, c, 0.45) for i, c in enumerate(RB)]
b = sq('corps', (0, 0, 0.6), (0.33, 0.31, 0.46), p=4.5, material=MR[0], n=56)
N = Vector((-0.55, 0, 1)).normalized()
cuts = [N.dot(Vector((0, 0, z))) for z in (0.3, 0.44, 0.58, 0.72, 0.86)]
stripes(b, N, cuts, [MR[5], MR[4], MR[3], MR[2], MR[1], MR[0]])
s = Surf(b)
# cône rouge au sommet
cone('cone', (0, 0, 1.24), 0.36, 0.015, 0.42, mat('cone', 0xe8302a, 0.45), seg=48)
lathe('bord', [(0.33, -0.02), (0.375, -0.01), (0.375, 0.01), (0.33, 0.02)], mat('cone', 0xe8302a, 0.45), c=(0, 0, 1.03))
ell('pointe', (0, 0, 1.45), (0.02,) * 3, mat('cone', 0xe8302a, 0.45))
# étoiles blanches et jaunes
for (x, z, r, c) in ((-0.22, 0.42, 0.035, 0xffffff), (0.24, 0.34, 0.03, 0xffe060), (0.2, 0.62, 0.028, 0xffffff), (-0.25, 0.75, 0.03, 0xffe060), (0.05, 0.3, 0.025, 0xffffff), (0.26, 0.92, 0.025, 0xffffff)):
    decal('etoile', s, x, z, R_poly(star_pts(r, r * 0.45)), mat('et%06x' % c, c, 0.3), h=lambda q: 0.003, off=0.002, seg=60)
for (x, z) in ((0.15, 0.5), (-0.1, 0.4), (0.2, 0.8)):
    decal('etoile', s, 0, 0, R_poly(star_pts(0.03, 0.013)), mat('etffffff', 0xffffff, 0.3), h=lambda q: 0.003, off=0.002, seg=60, d=(0, -1, 0), origin=(x, 3, z))
face(s, 0, 0.8, 0.27, 0.075, style='brown', iris_col=0x2a6ad8, brows=True, brow_col=0x3a2a20, mouth='open', mouth_dz=0.15, mouth_w=0.075, cheek_col=0xff8a8a)
# baguette en bois tenue dans la main gauche (à droite de l'image) et mèche en bas
tube('baton', [(0.5, -0.06, 0.02), (0.52, -0.06, 0.6), (0.56, -0.06, 1.2)], 0.014, mat('baton', 0x8a5a2e, 0.55), bone='LeftArm')
tube('meche', [(-0.12, 0.0, 0.16), (-0.2, -0.05, 0.08), (-0.26, -0.08, 0.05)], 0.008, mat('meche', 0x5a3a1a, 0.6))
ell('etincelle', (-0.27, -0.085, 0.05), (0.025,) * 3, mat('etincelle', 0xffe070, 0.2, emit=1.5))
# bras arc-en-ciel, jambes rouge-orange
stub_arms(0, sh=(0.3, 0.56), hand=(0.47, 0.38), r=0.075, r2=0.072, material=MR[1])
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('main', (sgn * 0.48, -0.02, 0.34), (0.06,) * 3, mat('main', 0x2e8ef0, 0.45), bone=bone)
stub_legs(0, x=0.14, top=0.28, r=0.08, foot=(0.09, 0.12, 0.05), material=MR[0], foot_mat=MR[1])
finish(KEY, arm, body, OUT)
