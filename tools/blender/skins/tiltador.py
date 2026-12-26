import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'tiltador'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
MG = 0xe8249a; GO = 0xf4b428; CY = 0x3ae0ff; BL = 0x2a78ff
g = gmat('chrome', 0.25)
b, s = zaki([g], c=(0, 0, 0.6), r=(0.46, 0.43, 0.46), p=2.0, n=60)
def chrome(P):  # faux reflets de métal poli
    z = (P.z - 0.14) / 0.92; w = 0.035 * math.sin(P.x * 9 + 1) + 0.02 * math.sin(P.y * 11); t = z + w
    c = multi([(0, 0x3a2a6a), (0.14, 0x7a4ab0), (0.26, 0x5a6a9a), (0.36, 0x4a5270), (0.43, 0x59627e), (0.55, 0xf4f8ff), (0.64, 0xc4cee0), (0.76, 0xeef2fa), (0.88, 0xa8b4cc), (1, 0x8a96b4)], t)
    k = max(0.0, 1 - abs(P.x + 0.26 - 0.1 * z) / 0.06) * (0.5 < z < 0.86); c = mix(c, 0xffffff, k)
    m = max(0.0, 1 - abs(P.x - 0.33) / 0.09) * (0.1 < z < 0.8); return mix(c, 0xd060ff, m * 0.55)
gradient(b, chrome)
f = decal('visiere', s, 0, 0.8, R_poly([(-0.21, 0.07), (-0.1, 0.095), (0.1, 0.095), (0.21, 0.07), (0.215, -0.04), (0.12, -0.095), (-0.12, -0.095), (-0.215, -0.04)]), M(0x1c1838, 0.2), h=dome(0.02), off=0.006, rings=10, seg=70); sf = Surf(f)
ring_on('cadre', s, 0, 0.8, 0.222, 0.103, 0.016, M(GO, 0.3), n=40, off=0.016)
for sg in (-1, 1): decal('oeil', sf, sg * 0.095, 0.805, R_poly([(-0.05, 0.02 + sg * 0.018), (0.05, 0.02 - sg * 0.018), (0.045, -0.032), (-0.045, -0.032)]), M(CY, 0.2, emit=1.6), h=dome(0.01), off=0.004, rings=6, seg=48)
curve_on(sf, [(-0.03, 0.735), (0.02, 0.732), (0.065, 0.75)], 0.008, M(CY, 0.2, emit=1.4))
# casque champignon de flipper
lathe('anneau', [(0.3, 0), (0.37, 0.0), (0.4, 0.03), (0.37, 0.06), (0.3, 0.07)], M(GO, 0.28), c=(0, 0, 0.99)); lathe('neon', [(0.31, 0), (0.335, 0.015), (0.31, 0.035)], M(0xff7ad8, 0.3, emit=1.3), c=(0, 0, 1.055))
o = lathe('chapeau', [(0.31, 0), (0.315, 0.05), (0.27, 0.11), (0.15, 0.145), (0.0, 0.15)], M(MG, 0.3), c=(0, 0, 1.08))
slab('etoile', star_pts(0.15, 0.07), 0.05, M(GO, 0.3), origin=(0, -0.2, 1.235), u=(1, 0, 0), v=(0, 0.75, 0.65), smooth_pts=False)
belt('ceinture', s, 0.4, 0.05, 0.018, M(BL, 0.3, emit=0.9)); decal('boucle', s, 0, 0.4, R_poly([(-0.06, 0.045), (0.06, 0.045), (0.06, -0.045), (-0.06, -0.045)]), M(GO, 0.3), h=dome(0.012), off=0.022)
arms(0x9aa6be, hand=0xb8c4da, sh=(0.42, 0.56), hd=(0.55, 0.34))
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):  # petits flippers en épaulettes
    pts = [(-0.1, 0.055), (0.0, 0.065), (0.12, 0.03), (0.135, 0.0), (0.12, -0.03), (0.0, -0.065), (-0.1, -0.055), (-0.13, 0.0)]
    slab('flip', [(x * 1.12, y * 1.25) for x, y in pts], 0.07, M(0xffffff), origin=(sgn * 0.45, 0, 0.645), u=(sgn * 0.8, 0, -0.6), v=(0, 1, 0), bone=bone); slab('flip2', pts, 0.1, M(0xe8242e, 0.35), origin=(sgn * 0.452, 0, 0.65), u=(sgn * 0.8, 0, -0.6), v=(0, 1, 0), bone=bone)
    tube('bracelet', [(sgn * 0.525, 0, 0.4), (sgn * 0.537, 0, 0.375)], 0.092, M(BL, 0.3, emit=0.9), bone=bone)
legs(0x8a96b4, MG, foot=(0.11, 0.14, 0.06))
for sg, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')): tube('neon_b', [(sg * 0.15, 0, 0.14), (sg * 0.15, 0, 0.16)], 0.1, M(BL, 0.3, emit=0.9), bone=bone); tube('semelle', [(sg * 0.15 + 0.105 * math.cos(a), -0.025 + 0.135 * math.sin(a), 0.03) for a in [2 * math.pi * i / 20 for i in range(20)]], 0.012, M(CY, 0.3, emit=0.9), bone=bone, cyclic=True, res=2)
finish(KEY, arm, body, OUT)
