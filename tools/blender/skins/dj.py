import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from perso import *
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
arm, body = load_base(keep_arms=False, keep_legs=False)
KEY = 'dj'
PU = 0x9a6ae0
b, s = zaki([0x3aa8c8, PU], cuts=(0.3,), skin=PU)
gradient(b, lambda P: PU if P.z > 0.62 else multi([(0.0, 0x3ac8e0), (0.25, 0x46d070), (0.5, 0xffd23a), (0.75, 0xff8a2a), (1.0, 0xe84aa0)], (P.x + 0.4) / 0.8)) if False else None
# t-shirt arc-en-ciel (bandes verticales)
stripes(b, (1, 0, 0), [-0.24, -0.12, 0.0, 0.12, 0.24], [M(0x3ab8e8), M(0x46d070), M(0xffd23a), M(0xff8a2a), M(0xe84aa0), M(0x9a5ae0)])
o2 = b.data; bm = bmesh.new(); bm.from_mesh(o2)
pi = [m.name for m in o2.materials]
if 'c9a6ae0' not in pi: o2.materials.append(M(PU)); pi.append('c9a6ae0')
for f in bm.faces:
    if f.calc_center_median().z > 0.62: f.material_index = pi.index('c9a6ae0')
bm.to_mesh(o2); bm.free()
cute(s, z=0.84, cheek_col=0xff7ab0)
# casque audio multicolore
pts = [Vector((0.4 * math.cos(a), 0.0, 0.86 + 0.34 * math.sin(a))) for a in [math.pi * i / 12 for i in range(13)]]
tube('arceau', pts, 0.028, M(0x2a2a30))
for sgn, c in ((-1, 0xff6a3a), (1, 0x3ab8e8)):
    e = lathe('ecouteur', [(0.0, 0.0), (0.11, 0.0), (0.12, 0.05), (0.1, 0.08), (0.0, 0.08)], M(c, 0.35), c=(0, 0, 0))
    e.rotation_euler = (0, sgn * math.radians(90), 0); e.location = (sgn * 0.35, 0.0, 0.86)
arms(0xffc23a, hand=PU)
legs(0x2a8ac8, 0xff8a2a)
finish(KEY, arm, body, OUT)
