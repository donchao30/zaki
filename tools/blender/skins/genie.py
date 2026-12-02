import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'genie'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
BL = 0x4f9ef0
arm, body = load_base(keep_arms=False, keep_legs=False)
MB = mat('genie', BL, 0.45); MT = mat('turban', 0xf5f1ea, 0.6); MP = mat('violet', 0x8d3fd0, 0.45); MG = mat('or', 0xf2c040, 0.35)
MK = mat('barbiche', 0x1a1220, 0.5); MF = mat('plume', 0xb24fe0, 0.5)
b = sq('corps', (0, 0, 0.7), (0.36, 0.33, 0.42), p=2.3, material=MB, n=48)
# queue de fumée qui s'enroule (pas de jambes)
tq = tube('queue', [(0, 0.0, 0.46), (0.0, 0.0, 0.3), (0.06, 0.0, 0.14), (0.2, 0.0, 0.06), (0.32, 0.0, 0.1), (0.36, 0.0, 0.2)], 1.0, MB,
     taper=[0.33, 0.27, 0.17, 0.1, 0.06, 0.02])
ell('bout', (0.36, 0.0, 0.2), (0.022,) * 3, MB)
s = Surf(b)
face(s, 0, 0.84, 0.25, 0.05, style='black', brows=True, brow_col=0x1e3a7a, mouth='smile', mouth_dz=0.1, mouth_w=0.05, cheek_col=0xff8fb0, eye_h=0.06)
# barbiche
hl, hn = s.hit(0, 0.68)[:2]
slab('barbiche', [(-0.03, 0.015), (0.03, 0.015), (0.015, -0.02), (0.0, -0.06), (-0.015, -0.02)], 0.02, MK, origin=tuple(hl + hn * 0.008), u=(1, 0, 0), v=(0, -0.25, 1))
# turban : boudins enroulés + joyau violet + plume
lathe('turban', [(0.0, 0.0), (0.37, 0.0), (0.4, 0.06), (0.39, 0.14), (0.34, 0.22), (0.22, 0.29), (0.0, 0.31)], MT, c=(0, 0.0, 0.96))
for k in range(4):
    z = 1.0 + k * 0.055
    r = 0.39 - k * 0.025
    pts = [Vector((r * math.cos(a), r * math.sin(a), z + 0.04 * math.sin(a + k))) for a in [2 * math.pi * i / 24 for i in range(24)]]
    tube('pli', pts, 0.022, MT, cyclic=True)
gy = -0.37
sq('monture', (0, gy - 0.02, 1.08), (0.065, 0.02, 0.08), p=2.2, material=MG)
ell('joyau', (0, gy - 0.04, 1.08), (0.045, 0.025, 0.058), MP)
ell('reflet', (0.015, gy - 0.062, 1.1), (0.012, 0.006, 0.012), mat('reflet', 0xffffff, 0.1, emit=0.6))
tube('plume', [(0, gy + 0.0, 1.14), (0.0, gy + 0.03, 1.28), (0.06, gy + 0.08, 1.36), (0.11, gy + 0.12, 1.32)], 1.0, MF, taper=[0.02, 0.045, 0.035, 0.01])
# ceinture violette
belt('ceinture', Surf(b, tq), 0.43, 0.1, 0.022, MP)
stub_arms(BL, sh=(0.32, 0.6), hand=(0.46, 0.4), r=0.075, r2=0.07, material=MB)
finish(KEY, arm, body, OUT)
