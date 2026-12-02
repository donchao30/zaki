import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'marin'
NV = 0x1e3070; WH = 0xf8f8f8; BL = 0x2a50b0
b, s = zaki([NV, WH, SKIN], cuts=(0.3, 0.64))
cute(s, z=0.81)
for z in (0.36, 0.42, 0.48, 0.54, 0.6): belt('rayure', s, z, 0.03, 0.004, M(BL))
# bonnet de marin : calot blanc, bord bleu, rubans
lathe('bonnet', [(0.3, 0.0), (0.33, 0.05), (0.33, 0.1), (0.26, 0.15), (0.0, 0.16)], M(WH, 0.5), c=(0, 0.02, 1.02))
lathe('bord', [(0.36, -0.01), (0.38, 0.0), (0.38, 0.06), (0.36, 0.07)], M(BL), c=(0, 0.02, 0.98))
for sgn in (-1, 1): slab('ruban', [(0, 0.02), (0.03, 0.02), (0.05, -0.14), (0.0, -0.12)], 0.012, M(BL), origin=(0.33, 0.12 + sgn * 0.02, 1.02), u=(0, 1, 0), v=(0.2, 0, 1), smooth_pts=False)
arms(WH)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    for z in (0.5, 0.42): tube('rayure_b', [(sgn * (0.38 + (0.5 - z) * 0.8), 0, z + 0.01), (sgn * (0.385 + (0.5 - z) * 0.8), 0, z - 0.01)], 0.088, M(BL), bone=bone)
legs(NV, NV)
finish(KEY, arm, body, OUT)
