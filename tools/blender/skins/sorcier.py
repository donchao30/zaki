import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'sorcier'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
CL = 0x3e2a5c
arm, body = load_base(keep_arms=False, keep_legs=False)
MC = mat('cape', CL, 0.6); MT = mat('liseré', 0x9a55e0, 0.45); MF = mat('peau', 0xb07ae0, 0.5); MO = mat('ombre', 0x1e1430, 0.7)
MG = mat('broche', 0xd9b0ff, 0.35); MJ = mat('joyau', 0x7a2fd0, 0.3); MW = mat('baton', 0x8a5a32, 0.55)
def robe(q, P):
    if q.z < 0: k = 1 + 0.14 * (-q.z) ** 1.5; return Vector((P.x * k, P.y * k, P.z))
    return P
b = sq('corps', (0, 0, 0.62), (0.4, 0.36, 0.52), p=2.3, material=MC, deform=robe, n=48)
s = Surf(b)
# capuche : ouverture sombre, visage violet clair, liseré violet
op = decal('ouverture', s, 0, 0.82, R_ell(0.25, 0.23), MO, h=dome(0.006), off=0.004, rings=12, seg=60)
f = decal('visage', Surf(op), 0, 0.815, R_ell(0.228, 0.208), MF, h=dome(0.014), off=0.002, rings=12, seg=60)
ring_on('liseré', s, 0, 0.82, 0.27, 0.25, 0.03, MT, n=36, off=0.012)
tube('pointe', [(0, 0.1, 1.1), (0.0, 0.25, 1.06), (0.0, 0.36, 0.96)], 1.0, MC, taper=[0.16, 0.09, 0.03])
fs = Surf(f)
face(fs, 0, 0.83, 0.2, 0.042, style='black', brows=False, mouth='smile', mouth_dz=0.075, mouth_w=0.045, cheek_col=0xff8fc8, eye_h=0.048)
for sgn in (-1, 1):  # sourcils malicieux (penchés vers le centre)
    p1 = fs.hit(sgn * 0.05, 0.875); p2 = fs.hit(sgn * 0.15, 0.9)
    tube('sourcil', [p1[0] + p1[1] * 0.008, p2[0] + p2[1] * 0.008], 0.011, mat('sourcil', 0x2a1440, 0.5))
# col / épaulettes et broche
belt('col', s, 0.56, 0.08, 0.03, MC)
belt('col_lis', s, 0.52, 0.025, 0.035, MT)
hl, hn = s.hit(0, 0.54)[:2]
ell('broche', tuple(hl + hn * 0.03), (0.055, 0.02, 0.055), MG)
ell('joyau', tuple(hl + hn * 0.045), (0.035, 0.015, 0.035), MJ)
# bas de la robe : liseré
belt('ourlet', s, 0.17, 0.03, 0.025, MT)
# bras (manches de cape) ; bâton recourbé dans la main gauche (à droite de l'image)
stub_arms(CL, sh=(0.35, 0.52), hand=(0.5, 0.32), r=0.09, r2=0.095, material=MC)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    ell('main', (sgn * 0.51, -0.02, 0.26), (0.06, 0.055, 0.055), MF, bone=bone)
pts = [(0.55, -0.05, 0.0), (0.55, -0.05, 0.4), (0.56, -0.05, 0.8), (0.6, -0.05, 0.92), (0.66, -0.05, 0.88), (0.64, -0.05, 0.8)]
tube('baton', pts, 1.0, MW, taper=[0.02, 0.022, 0.022, 0.02, 0.017, 0.014], bone='LeftArm')
stub_legs(0, x=0.14, top=0.28, r=0.07, foot=(0.09, 0.12, 0.05), material=MO)
finish(KEY, arm, body, OUT)
