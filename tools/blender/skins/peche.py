import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fruit import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
def sillon(s):
    curve_on(s, [(0.12, 1.0), (0.2, 0.85), (0.24, 0.65)], 0.014, 0xe8704a, off=-0.002)
G = 0xffa070
fruit('peche', G, 0xe86a4a, r=(0.42, 0.39, 0.5), top=1.08, extra=sillon, out=OUT)
