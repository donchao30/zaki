import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'galaxie'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
random.seed(7)
arm, body = load_base(keep_arms=False, keep_legs=False)
G = gmat('galaxie', 0.5)
def gal(P):  # nébuleuse : violet profond, bleu, touches roses et turquoise
    t = 0.5 + 0.5 * math.sin(P.x * 9 + P.z * 5) * math.cos(P.y * 7 - P.z * 4)
    u = 0.5 + 0.5 * math.sin(P.x * 4 - P.z * 11 + 1.3)
    c = multi([(0.0, 0x2a1670), (0.5, 0x5a32c8), (1.0, 0x2f6ff0)], t)
    if u > 0.82: c = mix(c, 0xe05ad8, (u - 0.82) * 4)
    if t > 0.9: c = mix(c, 0x40d8f0, (t - 0.9) * 6)
    return c
b = sq('corps', (0, 0, 0.62), (0.4, 0.35, 0.52), p=2.3, material=G, n=56)
gradient(b, gal)
s = Surf(b)
MW = mat('visage', 0xf6f4fa, 0.45); MS = mat('etoile', 0xffffff, 0.2, emit=1.0); MP = mat('etoile_r', 0xffb8f0, 0.2, emit=0.8)
f = decal('visage', s, 0, 0.8, R_ell(0.23, 0.22), MW, h=dome(0.02), off=0.006, rings=14, seg=60)
rim = ring_on('bord', s, 0, 0.8, 0.255, 0.245, 0.04, G, n=36, off=0.01); gradient(rim, gal)
face(Surf(f), 0, 0.83, 0.21, 0.052, style='black', brows=False, mouth='smile', mouth_dz=0.09, mouth_w=0.045, cheek=False if False else True, eye_h=0.064) if False else face(Surf(f), 0, 0.83, 0.21, 0.052, style='black', brows=False, cheeks=False, mouth='smile', mouth_dz=0.09, mouth_w=0.045, eye_h=0.064)
# cordons blancs et poche kangourou
for sgn in (-1, 1):
    pts = [s.hit(sgn * 0.07, z)[0] + s.hit(sgn * 0.07, z)[1] * 0.012 for z in (0.56, 0.5, 0.44, 0.39)]
    tube('cordon', pts, 0.011, MW); ell('bout', tuple(pts[-1] + Vector((0, 0, -0.015))), (0.016, 0.016, 0.022), MW)
pk = decal('poche', s, 0, 0.33, R_poly([(-0.17, 0.08), (0.17, 0.08), (0.21, -0.08), (-0.21, -0.08)]), G, h=dome(0.012), off=0.002, rings=10, seg=64); gradient(pk, gal)
pts = [s.hit(x, 0.41)[0] + s.hit(x, 0.41)[1] * 0.016 for x in (-0.17, 0, 0.17)]
tube('poche_b', pts, 0.008, mat('couture', 0x6a48e0, 0.5))
# étoiles
for k in range(60):
    a = random.uniform(0, 2 * math.pi); z = random.uniform(0.18, 1.08)
    d = Vector((math.cos(a), math.sin(a), 0))
    hl, hn = s.bvh.ray_cast(Vector((0, 0, z)) + d * 3, -d)[:2]
    if hl is None: continue
    if abs(hl.x) < 0.27 and hl.y < 0 and 0.55 < z < 1.05: continue
    r = random.choice((0.006, 0.008, 0.012))
    ell('etoile', tuple(hl + hn * 0.003), (r, r, r), MS if random.random() < 0.8 else MP)
# bras (manches) mains blanches, jambes galaxie
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    a = tube('manche', [(sgn * 0.34, 0, 0.56), (sgn * 0.42, 0, 0.45), (sgn * 0.47, 0, 0.34)], 1.0, G, bone=bone, taper=[0.09, 0.09, 0.085]); gradient(a, gal)
    ell('main', (sgn * 0.49, -0.01, 0.28), (0.07, 0.065, 0.065), MW, bone=bone)
stub_legs(0, x=0.15, top=0.3, r=0.09, foot=(0.09, 0.12, 0.05), material=G)
for o, bo in list(__import__('kit').PARTS):
    if o.type == 'MESH' and o.data.materials and o.data.materials[0].name == 'galaxie' and not o.data.color_attributes.get('Col'): gradient(o, gal)
finish(KEY, arm, body, OUT)
