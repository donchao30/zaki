import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'reveil'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
RD = 0xe0201e; GO = 0xf4b428; CR = 0xfff4d8; DK = 0xa81216
def disc(q, P): return Vector((P.x, P.y * (0.72 + 0.28 * min(1, 1.6 * (1 - q.x * q.x - q.z * q.z) ** 0.5 if q.x * q.x + q.z * q.z < 1 else 0)), P.z))
b, s = zaki([RD], c=(0, 0, 0.64), r=(0.47, 0.27, 0.47), p=2.0, deform=disc)
ring_on('jante', s, 0, 0.64, 0.415, 0.415, 0.03, M(DK, 0.35), n=48, off=0.004)
def circ(a0, a1, r, n=20): return [(r * math.cos(a0 + (a1 - a0) * i / n), r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]
f = decal('cadran', s, 0, 0.53, R_poly([(x, z + 0.11) for x, z in circ(math.radians(168), math.radians(372), 0.385, 36)] + [(0.2, 0.15), (0.0, 0.1), (-0.2, 0.15)]), M(CR), h=lambda r: 0.004, off=0.004, rings=14, seg=90); sf = Surf(f)
for k in range(12):
    a = math.pi / 2 - k * math.pi / 6; x, z = 0.33 * math.cos(a), 0.64 + 0.33 * math.sin(a)
    if z < 0.66: button(sf, x, z, GO, 0.019)
c0 = on(sf, 0, 0.5, 0.012)[0]
for x, z, w in ((-0.15, 0.575, 0.022), (0.13, 0.6, 0.018)): tube('aiguille', [c0, on(sf, x, z, 0.014)[0]], 1.0, M(0xc0181c), taper=[w, w * 0.6])
ell('axe', tuple(c0), (0.035, 0.02, 0.035), M(0xc0181c, 0.4))
W = mat('blanc', 0xffffff, 0.25)
for sg in (-1, 1):  # regard furieux
    e = decal('oeil', s, sg * 0.15, 0.82, R_ell(0.082, 0.075), W, h=dome(0.03), off=0.002); se = Surf(e); decal('pup', se, sg * 0.125, 0.81, R_ell(0.036, 0.042), M(0x100406, 0.12), h=dome(0.006), off=0.002); decal('rf', se, sg * 0.125 + 0.012, 0.828, R_ell(0.012, 0.012), mat('rf', 0xffffff, 0.1, emit=.6), h=dome(0.003), off=0.009)
    tube('sourcil', [on(s, sg * x, z, 0.045)[0] for x, z in ((0.05, 0.845), (0.14, 0.9), (0.25, 0.935))], 1.0, M(0x3a0c0c), taper=[0.036, 0.034, 0.022])
d = decal('dents', s, 0, 0.7, R_poly([(-0.145, 0.04), (0, 0.055), (0.145, 0.04), (0.15, -0.035), (0, -0.05), (-0.15, -0.035)]), W, h=dome(0.012), off=0.012, rings=8, seg=60); sd = Surf(d)
ring_on('bouche', s, 0, 0.7, 0.155, 0.055, 0.013, M(0x5a0c10), n=30, off=0.016)
for x in (-0.1, -0.05, 0.0, 0.05, 0.1): curve_on(sd, [(x, 0.742), (x, 0.658)], 0.0035, 0x6a5a5a, off=0.002)
curve_on(sd, [(-0.14, 0.7), (0, 0.703), (0.14, 0.7)], 0.0035, 0x6a5a5a, off=0.002)
for sg in (-1, 1):  # cloches
    o = lathe('cloche', [(0.0, -0.01), (0.17, -0.01), (0.185, 0.0), (0.18, 0.025), (0.165, 0.08), (0.12, 0.135), (0.05, 0.16), (0.0, 0.163)], M(GO, 0.25)); move(o, Matrix.Translation((sg * 0.27, 0, 1.1)) @ Matrix.Rotation(sg * 0.5, 4, 'Y'))
    tube('tige', [(sg * 0.24, 0, 1.0), (sg * 0.28, 0, 1.12)], 0.025, M(DK)); ell('bille', (sg * 0.355, 0, 1.255), (0.028,) * 3, M(GO, 0.25))
tube('marteau', [(0, 0, 1.08), (0, 0, 1.24)], 0.018, M(DK)); sq('tete', (0, 0, 1.26), (0.075, 0.04, 0.035), p=3, material=M(GO, 0.3))
for sg in (-1, 1):
    for a in (0.0, 0.35, 0.7): u = Vector((sg * math.cos(a), 0, math.sin(a))); tube('dring', [Vector((sg * 0.42, 0, 0.98)) + u * 0.14, Vector((sg * 0.42, 0, 0.98)) + u * 0.22], 1.0, M(0xff5a3a), taper=[0.012, 0.016])
arms(RD, hand=RD, sh=(0.42, 0.54), hd=(0.55, 0.34)); legs(RD, GO, foot=(0.11, 0.14, 0.06))
finish(KEY, arm, body, OUT)
