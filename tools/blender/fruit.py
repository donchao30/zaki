# Fruits simples : corps-fruit, visage, tige/feuille, petits bras et jambes de la même couleur.
import math
from perso import *

def fruit(key, col, foot, r=(0.4, 0.37, 0.5), c=(0, 0, 0.6), p=2.0, deform=None, dots=None, face_z=0.62, leaf=True, stem=True,
          leaf_col=0x46a832, stem_col=0x6a4a22, top=None, extra=None, out=None, arm_col=None):
    arm, body = load_base(keep_arms=False, keep_legs=False)
    b, s = zaki([col], cuts=(), c=c, r=r, p=p, deform=deform)
    cute(s, z=face_z, mouth='open', mouth_dz=0.1, mouth_w=0.05, cheek_col=0xff8a8a)
    zt = top if top is not None else c[2] + r[2] - 0.02
    if dots:
        dc, pts = dots
        for (x, z) in pts: decal('point', s, x, z, R_ell(0.012, 0.012), M(dc), h=lambda q: 0.001, off=0.002)
    if stem: tube('tige', [(0.0, 0.0, zt - 0.02), (0.02, 0.0, zt + 0.07), (0.05, 0.0, zt + 0.13)], 1.0, M(stem_col), taper=[0.03, 0.026, 0.02])
    if leaf: slab('feuille', [(0, 0), (0.06, 0.04), (0.14, 0.04), (0.2, 0.0), (0.14, -0.035), (0.06, -0.035)], 0.018, M(leaf_col), origin=(0.03, 0.0, zt + 0.06), u=(1, 0.2, 0.35), v=(0, 0, 1))
    if extra: extra(s)
    ac = arm_col if arm_col is not None else col
    stub_arms(0, sh=(0.36, 0.52), hand=(0.5, 0.32), r=0.075, r2=0.07, material=M(ac))
    stub_legs(0, x=0.15, top=0.24, r=0.08, foot=(0.09, 0.12, 0.05), material=M(ac), foot_mat=M(foot))
    finish(key, arm, body, out)
