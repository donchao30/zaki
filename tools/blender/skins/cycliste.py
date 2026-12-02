import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'cycliste'
PU = 0x8a4ae0
b, s = zaki([0x6a2ab8, PU, SKIN], cuts=(0.34, 0.62))
cute(s, z=0.8)
hair_cap(s, 0x2a1a10, z=0.93, w=0.37, h=0.2, back=False, thick=0.02)
belt('col', s, 0.62, 0.04, 0.02, M(0x6a2ab8))
# casque de vélo violet aéré
cap(PU, z=0.97, rad=0.39, h=0.28, rond=True)
for k in (-1, 1): belt('fente', Surf(bpy.data.objects[-1]), 1.0, 0.0, 0.0, M(0x5a2a9a)) if False else None
pts = [(0.3 * math.cos(a), -0.3 * math.sin(a)) for a in [math.pi * i / 16 for i in range(17)]] + [(0.3 * 1.06 * math.cos(a), -(0.3 + 0.08) * math.sin(a)) for a in [math.pi * (15 - i) / 16 for i in range(15)]]
slab('visiere', pts, 0.015, M(0x5a2a9a), origin=(0, 0.0, 1.0), u=(1, 0, 0), v=(0, 1, 0.2))
arms(PU)
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    tube('mitaine', [(sgn * 0.47, 0, 0.33), (sgn * 0.48, 0, 0.3)], 0.07, M(0x5a2a9a), bone=bone)
legs(0x6a2ab8, PU)
finish(KEY, arm, body, OUT)
