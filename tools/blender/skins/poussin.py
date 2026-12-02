import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = sys.argv[sys.argv.index('--key') + 1] if '--key' in sys.argv else 'poussin'
OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
Y = 0xffcd1e; O = 0xff8a1e
arm, body = load_base(keep_arms=False, keep_legs=False)
JA = mat('plume', Y, 0.5); OR = mat('bec', O, 0.45)
def egg(q, P):  # oeuf : plus large en bas
    k = 1.0 + 0.10 * (-q.z)
    return Vector((P.x * k, P.y * k, P.z))
b = sq('corps', (0, 0, 0.62), (0.40, 0.36, 0.50), p=2.0, material=JA, deform=egg, n=40)
s = Surf(b)
# pattes fines orange, 3 doigts
stub_legs(O, x=0.13, top=0.22, r=0.03, foot=(0.07, 0.08, 0.03), material=OR, toes=3)
# ailes : gouttes aplaties le long des flancs, pointe vers le bas
for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
    def wing(q, P, sgn=sgn):
        t = (1 - q.z) / 2            # 0 en haut, 1 en bas
        w = 1 - 0.65 * t * t
        return Vector((P.x * w, P.y * w, P.z))
    rot = Matrix.Rotation(sgn * math.radians(-18), 3, 'Y')
    sq('aile', (sgn * 0.41, 0.02, 0.56), (0.07, 0.15, 0.19), p=2.0, material=JA, deform=wing, rot=rot, bone=bone)
# yeux noirs brillants, pas de sourcils ni de bouche (bec)
face(s, 0, 0.78, 0.30, 0.05, style='black', brows=False, cheeks=False, mouth=None, eye_h=0.065)
# bec : deux pointes (haut + bas)
loc, nor = s.hit(0, 0.68)
def beak(q, P):
    t = max(0.0, -q.y)
    return Vector((P.x * (1 - 0.75 * t), P.y, P.z * (1 - 0.75 * t)))
sq('bec_h', (0, loc.y - 0.005, 0.685), (0.07, 0.06, 0.028), p=2.0, material=OR, deform=beak)
sq('bec_b', (0, loc.y + 0.005, 0.655), (0.05, 0.04, 0.02), p=2.0, material=OR, deform=beak)
# huppe : 3 plumes orange
for ang, h, r in ((-25, 0.10, 0.035), (0, 0.13, 0.04), (25, 0.10, 0.035)):
    a = math.radians(ang)
    base = Vector((0, 0.02, 1.08))
    tip = base + Vector((math.sin(a) * h, 0.0, math.cos(a) * h))
    tube('huppe', [base, (base + tip) / 2, tip], 1.0, OR, taper=[r * 0.7, r, r * 0.7])
    ell('huppe_b', tuple(tip), (r * 0.7,) * 3, OR)
finish(KEY, arm, body, OUT)
