import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'pompom'
RD = 0xe0302a; WH = 0xfafafa
b, s = zaki([RD, RD, SKIN], cuts=(0.3, 0.62))
cute(s, z=0.8)
hair_cap(s, 0x8a4a26, z=0.93, w=0.37, h=0.26, fringe=[(-0.37, -0.08), (-0.2, -0.02), (0.0, 0.03), (0.2, -0.02), (0.37, -0.08)])
tube('queue', [(0, 0.2, 1.16), (0, 0.32, 1.2), (0, 0.4, 1.05), (0, 0.38, 0.9)], 1.0, M(0x8a4a26, 0.5), taper=[0.07, 0.07, 0.05, 0.02])
ell('chouchou', (0, 0.22, 1.17), (0.05, 0.04, 0.05), M(RD))
# chevron blanc et jupette plissée
curve_on(s, [(-0.24, 0.6), (0.0, 0.47), (0.24, 0.6)], 0.02, WH, off=0.01)
for k in range(16):
    a = 2 * math.pi * k / 16
    d = Vector((math.cos(a), math.sin(a), 0))
    hl, hn = s.bvh.ray_cast(Vector((0, 0, 0.26)) + d * 3, -d)[:2]
    slab('pli', [(-0.06, 0.06), (0.06, 0.06), (0.07, -0.06), (-0.07, -0.06)], 0.02, M(RD if k % 2 else 0xc82420), origin=tuple(hl + d * 0.02), u=(-d.y, d.x, 0), v=(d.x * 0.2, d.y * 0.2, 1))
    if False: slab('liseré', [(-0.02, 0.06), (0.02, 0.06), (0.02, -0.06), (-0.02, -0.06)], 0.022, M(WH), origin=tuple(hl + d * 0.022), u=(-d.y, d.x, 0), v=(d.x * 0.2, d.y * 0.2, 1))
# bras levés avec pompons rouges et blancs
stub_arms(0, sh=(0.34, 0.58), hand=(0.5, 0.8), r=0.08, r2=0.075, material=M(SKIN))
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    c = Vector((sgn * 0.54, -0.04, 0.88))
    for k in range(44):
        u = Vector((math.sin(k * 2.4) * math.cos(k * 1.1), math.sin(k * 2.4) * math.sin(k * 1.1), math.cos(k * 2.4))).normalized()
        cone('brin', tuple(c + u * 0.08), 0.03, 0.006, 0.13, M(RD if k % 3 else WH), axis=tuple(u), seg=6, bone=bone)
    ell('coeur', tuple(c), (0.09,) * 3, M(RD), bone=bone)
belt('ourlet', s, 0.17, 0.025, 0.04, M(WH))
legs(SKIN, WH)
finish(KEY, arm, body, OUT)
