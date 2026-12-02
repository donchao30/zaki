import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fruit import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
fruit('orange', 0xff8a1a, 0xd86a10, r=(0.43, 0.4, 0.5), top=1.08,
      dots=(0xf07a10, [(x, z) for x in (-0.28, -0.14, 0.0, 0.14, 0.28) for z in (0.3, 0.9) if abs(x) > 0.05 or z < 0.5]), out=OUT)
