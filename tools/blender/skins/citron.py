import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fruit import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
def lemon(q, P):
    t = max(0.0, abs(q.z) - 0.75) / 0.25
    return Vector((P.x * (1 - 0.35 * t), P.y * (1 - 0.35 * t), P.z + 0.05 * t * (1 if q.z > 0 else -1)))
def bout(s):
    ell('bout', (0, 0, 1.17), (0.05, 0.05, 0.05), M(0xf2d81a))
    slab('feuille', [(0, 0), (0.06, 0.04), (0.14, 0.04), (0.2, 0.0), (0.14, -0.035), (0.06, -0.035)], 0.018, M(0x46a832), origin=(0.02, 0.0, 1.18), u=(1, 0.2, 0.35), v=(0, 0, 1))
fruit('citron', 0xffe02a, 0xd8b810, r=(0.4, 0.37, 0.52), deform=lemon, top=1.18, stem=False, leaf=False, extra=bout,
      dots=(0xf2cc10, [(-0.25, 0.35), (0.27, 0.4), (-0.18, 0.9), (0.2, 0.88)]), out=OUT)
