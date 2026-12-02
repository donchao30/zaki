import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fruit import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
def tranche(s):
    t = decal('chair', s, 0, 0.98, R_ell(0.2, 0.12), M(0x8ad83a), h=dome(0.01), off=0.004, d=(0, 0, -1), origin=(0, 0, 3)) if False else None
    lathe('chair', [(0.0, 0.0), (0.3, 0.0), (0.31, 0.012), (0.0, 0.018)], M(0x8ad83a, 0.4), c=(0, 0, 1.05))
    lathe('coeur', [(0.0, 0.0), (0.09, 0.0), (0.09, 0.022), (0.0, 0.026)], M(0xf6f2c8, 0.4), c=(0, 0, 1.05))
    for k in range(12):
        a = 2 * math.pi * k / 12
        ell('pepin', (0.15 * math.cos(a), 0.15 * math.sin(a), 1.072), (0.016, 0.01, 0.008), M(0x1a1010, 0.3))
fruit('kiwi', 0x8a6a3a, 0x5a4220, r=(0.4, 0.36, 0.48), top=1.05, stem=False, leaf=False, extra=tranche,
      dots=(0x6a4e28, [(x, z) for x in (-0.3, -0.2, -0.1, 0.1, 0.2, 0.3) for z in (0.25, 0.35, 0.9)]), out=OUT)
