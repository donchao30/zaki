import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fruit import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
def apple(q, P):
    k = 1.0 + 0.06 * max(0.0, q.z)   # épaules un peu larges
    z = P.z - 0.06 * max(0.0, q.z) ** 6 * (1 - min(1.0, (q.x * q.x + q.y * q.y) * 3))  # creux du haut
    return Vector((P.x * k, P.y * k, z))
fruit('pomme', 0xe8302a, 0xa81e1a, r=(0.42, 0.39, 0.5), deform=apple, top=1.04,
      dots=(0xff7a6a, [(-0.26, 0.35), (0.28, 0.42), (-0.2, 0.9), (0.2, 0.92), (0.06, 0.3)]), out=OUT)
