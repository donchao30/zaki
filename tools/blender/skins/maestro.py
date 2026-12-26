import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'maestro'
def move(o, m):  # déplace / tourne une pièce déjà posée
    for v in o.data.vertices: v.co = m @ v.co
    return o
RB = 0x9c2048; CO = 0xc8743a; GO = 0xf0b83a; OR = 0xf08a28
b, s = zaki([0x7a1838, RB, 0xf8c8a0], cuts=(0.22, 0.6))
belt('collier', s, 0.6, 0.03, 0.014, M(CO, 0.3))
decal('plastron', s, 0, 0.5, R_poly([(-0.09, 0.09), (0.09, 0.09), (0.0, -0.2)]), M(0xffffff), h=dome(0.01), off=0.003, rings=8, seg=48)
for sg in (-1, 1):
    decal('revers', s, sg * 0.12, 0.5, R_poly([(-sg * 0.02, 0.1), (sg * 0.07, 0.09), (sg * 0.06, -0.02), (-sg * 0.1, -0.2)]), M(0xb83058), h=dome(0.016), off=0.006, rings=8, seg=48)
    slab('queue', [(-0.09, 0), (0.09, 0), (0.06, -0.2), (0.0, -0.3), (-0.06, -0.2)], 0.03, M(RB), origin=(sg * 0.13, 0.31, 0.38), u=(1, 0, 0), v=(0, -0.35, 1))
for z in (0.33, 0.25): button(s, 0.0, z, GO, 0.026)
decal('noeud', s, 0, 0.575, R_ell(0.03, 0.03), M(0x2a1a3a), h=dome(0.03), off=0.01)
for sg in (-1, 1): decal('noeud', s, sg * 0.06, 0.575, R_poly([(-sg * 0.05, 0), (sg * 0.05, 0.045), (sg * 0.05, -0.045)]), M(0x2a1a3a), h=dome(0.02), off=0.01)
cute(s, z=0.86, mouth=None, sep=0.24)
brow_lines(s, 0.965, 0.25, ang=0.25, col=0xc06018, w=0.09, r=0.015)
ring_on('monocle', s, 0.12, 0.86, 0.075, 0.08, 0.012, M(GO, 0.25), n=28, off=0.022)
tube('chaine', [on(s, 0.19, 0.83, 0.03)[0], on(s, 0.29, 0.72, 0.03)[0], on(s, 0.27, 0.56, 0.02)[0]], 0.006, M(GO, 0.3))
for sg in (-1, 1):  # grande moustache enroulée
    P = [(0.0, 0.752), (0.08, 0.755), (0.17, 0.72), (0.27, 0.715), (0.34, 0.765), (0.33, 0.835), (0.275, 0.84), (0.27, 0.79)]
    tube('moustache', [on(s, sg * min(x, 0.33), z, 0.035 + 0.05 * (x > 0.2))[0] + Vector((sg * max(0, x - 0.33), 0, 0)) for x, z in P], 1.0, M(OR, 0.5), taper=[0.035, 0.058, 0.06, 0.045, 0.034, 0.028, 0.022, 0.014])
# pavillon de gramophone sur la tête
lathe('socle', [(0.24, 0), (0.25, 0.03), (0.1, 0.06), (0.05, 0.08)], M(CO, 0.3), c=(0, 0, 1.08))
tube('tuyau', [(0, 0, 1.12), (-0.03, 0.02, 1.22), (0.02, 0.0, 1.3), (0.08, -0.04, 1.33)], 0.035, M(CO, 0.3))
h = lathe('pavillon', [(0.03, 0), (0.045, 0.08), (0.08, 0.17), (0.15, 0.25), (0.25, 0.3), (0.26, 0.295), (0.15, 0.23), (0.07, 0.14), (0.0, 0.1)], M(CO, 0.28))
move(h, Matrix.Translation((0.06, -0.03, 1.31)) @ Vector((0, 0, 1)).rotation_difference(Vector((0.55, -0.62, 0.55))).to_matrix().to_4x4())
arms(RB, hand=0xffffff, cuff=0xffffff)
p = hand_pt(-1); tube('baguette', [p + Vector((0.02, 0, -0.04)), p + Vector((-0.1, -0.12, 0.3))], 0.014, M(0x2a1a20), bone='RightArm'); ell('bout', tuple(p + Vector((0.02, 0, -0.04))), (0.03,) * 3, M(0xffffff), bone='RightArm')
legs(0x7a1838, 0x201820)
finish(KEY, arm, body, OUT)
