import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fruit import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
def heart(q, P):
    z = P.z - 0.05 * max(0.0, q.z) ** 6 * (1 - min(1.0, (q.x * q.x + q.y * q.y) * 3))
    return Vector((P.x, P.y, z))
def tiges(s):
    tube('tige', [(0.0, 0.0, 1.03), (0.05, 0.0, 1.2), (0.16, 0.0, 1.33)], 0.018, M(0x4a8a2a))
    ell('mini', (0.25, 0.0, 1.27), (0.08, 0.08, 0.08), M(0xc8102a, 0.25))
    tube('tige2', [(0.25, 0.0, 1.33), (0.2, 0.0, 1.36), (0.16, 0.0, 1.33)], 0.012, M(0x4a8a2a))
    decal('reflet_c', s, -0.22, 0.88, R_ell(0.06, 0.03), M(0xff7a8a, 0.2), h=dome(0.003), off=0.002, rot=0.6)
fruit('cerise', 0xd8142a, 0xa80e20, r=(0.42, 0.39, 0.5), deform=heart, top=1.04, stem=False, leaf=False, extra=tiges, out=OUT)
