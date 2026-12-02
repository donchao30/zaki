import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'squelette'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
PK = 0xe9a08e; OS_ = 0xf7e4bb
arm, body = load_base(keep_arms=False, keep_legs=False)
MP = mat('peau', PK, 0.55); MO = mat('os', OS_, 0.45); MR = mat('coeur', 0xe8273a, 0.35); MD = mat('creux', 0x7a3b2e, 0.6)
MB = mat('bandana', 0xec4a5e, 0.5)
b = sq('corps', (0, 0, 0.64), (0.41, 0.35, 0.53), p=2.4, material=MP, n=48)
s = Surf(b)
# crâne
sk = decal('crane', s, 0, 0.84, R_poly([(a * 1.2, b * 1.15) for a, b in [(-0.24, 0.05), (-0.22, 0.14), (-0.12, 0.2), (0.12, 0.2), (0.22, 0.14), (0.24, 0.05), (0.2, -0.06), (0.13, -0.1), (0.12, -0.17), (-0.12, -0.17), (-0.13, -0.1), (-0.2, -0.06)]]), MO, h=dome(0.016), off=0.004, rings=14, seg=72)
ss = Surf(sk)
for sgn in (-1, 1):
    decal('coeur', ss, sgn * 0.125, 0.87, R_poly(heart_pts(0.09, 0.085)), MR, h=dome(0.01), off=0.002, rings=8, seg=48)
    decal('reflet', Surf(bpy.data.objects[-1]) if False else ss, sgn * 0.125 + 0.035, 0.905, R_ell(0.012, 0.012), mat('reflet', 0xffffff, 0.1, emit=0.6), h=dome(0.012), off=0.003)
decal('nez', ss, 0, 0.775, R_poly([(-0.035, 0.02), (0.035, 0.02), (0, -0.035)]), MD, h=lambda r: 0.001, off=0.002, seg=36)
decal('dents', ss, 0, 0.705, R_poly([(-0.12, 0.035), (0.12, 0.035), (0.12, -0.035), (-0.12, -0.035)]), MO, h=dome(0.006), off=0.003, seg=48)
for k in range(-2, 3):
    pts = [ss.hit(k * 0.048, z)[0] + ss.hit(k * 0.048, z)[1] * 0.009 for z in (0.735, 0.705, 0.675)]
    tube('fente', pts, 0.004, MD)
pts = [ss.hit(x, 0.705)[0] + ss.hit(x, 0.705)[1] * 0.009 for x in (-0.12, 0, 0.12)]
tube('fente', pts, 0.004, MD)
# bandana rouge + noeud à droite
belt('bandana', s, 1.04, 0.12, 0.02, MB, tilt=-0.04)
ell('noeud', (0.33, 0.08, 1.0), (0.045, 0.05, 0.05), MB)
slab('pan', [(0, 0.02), (0.16, 0.08), (0.17, 0.0), (0.0, -0.02)], 0.025, MB, origin=(0.34, 0.08, 1.0), u=(1, 0.3, 0), v=(0, 0, 1), smooth_pts=False)
slab('pan2', [(0, 0.01), (0.15, -0.07), (0.13, -0.12), (0.0, -0.03)], 0.025, MB, origin=(0.34, 0.09, 0.99), u=(1, 0.4, 0), v=(0, 0, 1), smooth_pts=False)
# côtes, sternum, colonne, bassin
def ontube(name, xz, r, d=(0, 1, 0)):
    pts = []
    for x, z in xz:
        hl, hn = s.hit(x, z, d)[:2]; pts.append(hl + hn * (r * 0.6))
    return tube(name, pts, r, MO)
ontube('sternum', [(0, 0.62), (0, 0.55), (0, 0.48)], 0.03)
for k, z in enumerate((0.6, 0.53, 0.46)):
    for sgn in (-1, 1):
        w = 0.26 - k * 0.02
        ontube('cote', [(sgn * 0.03, z), (sgn * w * 0.5, z + 0.025), (sgn * w, z - 0.01), (sgn * (w + 0.03), z - 0.06)], 0.026)
ontube('colonne', [(0, 0.42), (0, 0.36), (0, 0.3)], 0.022)
for z in (0.41, 0.36, 0.31):
    hl, hn = s.hit(0, z)[:2]; ell('vertebre', tuple(hl + hn * 0.02), (0.035, 0.02, 0.018), MO)
for sgn in (-1, 1):
    ontube('bassin', [(sgn * 0.03, 0.27), (sgn * 0.14, 0.3), (sgn * 0.2, 0.24), (sgn * 0.12, 0.19)], 0.028)
# bras et jambes roses avec os crème
stub_arms(PK, sh=(0.34, 0.56), hand=(0.48, 0.34), r=0.085, r2=0.08, material=MP)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    tube('os_bras', [(sgn * 0.39, -0.07, 0.49), (sgn * 0.43, -0.075, 0.41), (sgn * 0.47, -0.07, 0.34)], 0.02, MO, bone=bone)
    for x, z in ((0.39, 0.49), (0.47, 0.34)): ell('noeud_os', (sgn * x, -0.07, z), (0.03, 0.025, 0.03), MO, bone=bone)
    for k in range(3):
        a = math.radians(-60 + 60 * k)
        ell('doigt', (sgn * (0.48 + 0.04 * math.sin(a)), -0.055, 0.285 - 0.03 * math.cos(a)), (0.02, 0.02, 0.024), MO, bone=bone)
stub_legs(PK, x=0.15, top=0.3, r=0.09, foot=(0.095, 0.12, 0.05), material=MP)
for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
    tube('os_jambe', [(sgn * 0.15, -0.085, 0.17), (sgn * 0.15, -0.088, 0.11)], 0.022, MO, bone=bone)
    for z in (0.17, 0.1): ell('noeud_os', (sgn * 0.15, -0.088, z), (0.032, 0.022, 0.025), MO, bone=bone)
    ell('orteils', (sgn * 0.15, -0.115, 0.04), (0.06, 0.03, 0.022), MO, bone=bone)
finish(KEY, arm, body, OUT)
