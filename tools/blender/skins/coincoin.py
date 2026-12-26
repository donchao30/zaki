import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'coincoin'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
Y = 0xffd21e; OR = 0xff8a1a; RD = 0xe8332a; PK = 0xff9ac4
def egg(q, P):
    k = 1.0 + 0.1 * max(0.0, -q.z) - 0.1 * max(0.0, q.z); return Vector((P.x * k, P.y * k, P.z))
b, s = zaki([Y], deform=egg)
cute(s, z=0.79, sep=0.28, mouth=None)
sq('bec', (0, -0.37, 0.705), (0.105, 0.12, 0.035), p=2.2, material=M(OR, 0.4), deform=lambda q, P: Vector((P.x * (1 - 0.25 * max(0, -q.y)), P.y, P.z + 0.03 * max(0, -q.y) ** 2)))
sq('bec2', (0, -0.35, 0.665), (0.075, 0.09, 0.025), p=2.2, material=M(0xe86a10, 0.4))
# bonnet de bain à pois
o = lathe('bonnet', [(0.36 * math.cos(t), 0.21 * math.sin(t)) for t in [math.pi / 2 * i / 12 for i in range(13)]], M(PK), c=(0, 0.01, 0.98), sy=0.95); so = Surf(o)
tube('volant', [(0.375 * math.cos(a) + 0.012 * math.cos(9 * a), 0.01 + 0.357 * math.sin(a), 0.975 + 0.012 * math.sin(18 * a)) for a in [2 * math.pi * i / 60 for i in range(60)]], 0.03, M(0xffc0dc), cyclic=True, res=3)
for x, z in ((-0.2, 1.08), (-0.06, 1.13), (0.1, 1.12), (0.22, 1.05), (0.02, 1.05), (-0.3, 1.02)): decal('pois', so, x, z, R_ell(0.028, 0.022), M(0xffffff), h=dome(0.003), off=0.002)
# masque relevé sur le front
g = sq('masque', (0, -0.33, 0.965), (0.2, 0.06, 0.085), p=3.2, material=M(OR, 0.4)); sg_ = Surf(g)
v = decal('verre', sg_, 0, 0.965, R_poly([(-0.16, 0.055), (0.16, 0.055), (0.165, 0.0), (0.12, -0.055), (0.03, -0.045), (0.0, -0.02), (-0.03, -0.045), (-0.12, -0.055), (-0.165, 0.0)]), M(0x9fe4f4, 0.1), h=dome(0.012), off=0.004, rings=8, seg=64)
decal('eclat', Surf(v), -0.09, 0.98, R_ell(0.035, 0.012), M(0xffffff, 0.1, emit=.5), h=dome(0.002), off=0.002, rot=0.5)
belt('sangle', s, 0.95, 0.05, 0.014, M(0xe06a10))
tube('tuba', [(0.17, -0.37, 0.7), (0.3, -0.33, 0.68), (0.4, -0.2, 0.76), (0.42, -0.12, 0.95), (0.42, -0.1, 1.3)], 0.03, M(RD, 0.4)); lathe('tuba_b', [(0.034, 0), (0.042, 0.01), (0.042, 0.09), (0.034, 0.1)], M(0xffffff), c=(0.42, -0.1, 1.22))
belt('ceinture', s, 0.4, 0.055, 0.016, M(OR)); decal('boucle', s, 0, 0.4, R_ell(0.045, 0.04), M(0xffe890, 0.3), h=dome(0.01), off=0.02)
tube('brosse', [(0.3, -0.27, 0.3), (0.27, -0.3, 0.62)], 0.02, M(0x3aa0f0, 0.4)); sq('tete_b', (0.267, -0.31, 0.65), (0.028, 0.02, 0.055), p=3, material=M(0xffffff)); sq('poils', (0.264, -0.345, 0.655), (0.022, 0.025, 0.042), p=3, material=M(0xbff0ff))
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    sq('aile', (sgn * 0.44, 0, 0.45), (0.075, 0.12, 0.17), p=2.2, material=M(Y), rot=Matrix.Rotation(-sgn * 0.5, 3, 'Y'), bone=bone); ell('bout_aile', (sgn * 0.52, 0, 0.32), (0.05, 0.085, 0.06), M(0xf4b80a), bone=bone)
stub_legs(0, x=0.15, top=0.3, r=0.055, foot=(0.12, 0.15, 0.04), material=M(OR), foot_mat=M(OR), toes=3)
finish(KEY, arm, body, OUT)
