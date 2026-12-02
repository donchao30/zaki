# Objets 3D des coups spéciaux (sans squelette) : peau de banane, chaussure de foot.  python3 props_specials.py
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector, Matrix
import kit
from kit import mat, sq, tube, slab, ell, lathe, cone

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); kit.PARTS = []; kit.MATS = {}

def export(name):
    objs = [o for o, b in kit.PARTS]
    for o in objs:
        if o.type != 'MESH': continue
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT, 'props', name + '.glb'), export_format='GLB', use_selection=True, export_texcoords=False)
    print('OK', name)

def M(c, r=0.5): return mat('c%06x' % c, c, r)

# ---------- peau de banane : 4 pelures étalées au sol + bout brun ----------
reset()
Y = M(0xffd23a, 0.45); Yd = M(0xf0b82a, 0.5); BR = M(0x6a4422, 0.55); CR = M(0xfaf0c0, 0.5)
ell('centre', (0, 0, 0.05), (0.09, 0.09, 0.06), Y, bone='x')
for k in range(4):
    a = math.radians(45 + 90 * k)
    d = Vector((math.cos(a), math.sin(a), 0))
    pts = [Vector((0, 0, 0.06)) + d * 0.04, d * 0.16 + Vector((0, 0, 0.06)), d * 0.3 + Vector((0, 0, 0.03)), d * 0.42 + Vector((0, 0, 0.06))]
    tube('pelure', pts, 1.0, Y, bone='x', taper=[0.07, 0.075, 0.06, 0.03])
    tube('interieur', [p + Vector((0, 0, 0.018)) for p in pts[1:]], 1.0, CR, bone='x', taper=[0.045, 0.035, 0.015])
tube('tige', [(0, 0, 0.09), (0.02, 0, 0.16), (0.05, 0, 0.2)], 1.0, BR, bone='x', taper=[0.035, 0.03, 0.025])
ell('bout', (0.055, 0, 0.205), (0.03, 0.03, 0.02), BR, bone='x')
export('peau_banane')

# ---------- chaussure de foot : tige noire, bande fluo, crampons blancs ----------
reset()
BK = M(0x1c1c24, 0.4); NE = M(0x3aff6a, 0.35); WH = M(0xf6f6f6, 0.4); OR = M(0xff7a1a, 0.4)
def shoe(q, P):
    t = (q.y + 1) / 2                     # 0 talon -> 1 pointe
    h = 1 - 0.55 * t ** 1.5               # plus basse vers la pointe
    P = Vector((P.x * (1 - 0.15 * t), P.y, P.z * (h if P.z > 0 else 1)))
    return P
sq('chaussure', (0, 0, 0.11), (0.11, 0.26, 0.12), p=2.6, material=BK, deform=shoe, bone='x')
sq('col', (0, -0.16, 0.22), (0.1, 0.095, 0.05), p=2.4, material=BK, bone='x')
ell('cheville', (0, -0.15, 0.27), (0.075, 0.07, 0.02), M(0x3a3a46, 0.5), bone='x')
sq('semelle', (0, 0, 0.012), (0.115, 0.27, 0.018), p=3.5, material=WH, bone='x')
for sgn in (-1, 1):  # bande fluo sur les côtés
    tube('bande', [(sgn * 0.112, -0.2, 0.09), (sgn * 0.11, -0.02, 0.13), (sgn * 0.09, 0.16, 0.08)], 0.018, NE, bone='x')
for k in range(5):   # lacets en croix sur le dessus
    y = -0.08 + k * 0.045; t = (y / 0.26 + 1) / 2; z = 0.11 + 0.12 * (1 - 0.55 * t ** 1.5) + 0.006
    tube('lacet', [(-0.055, y - 0.012, z - 0.012), (0.0, y, z + 0.004), (0.055, y + 0.012, z - 0.012)], 0.011, WH, bone='x')
for (x, y) in ((-0.06, 0.16), (0.06, 0.16), (-0.065, 0.04), (0.065, 0.04), (-0.05, -0.17), (0.05, -0.17)):
    cone('crampon', (x, y, -0.012), 0.02, 0.012, 0.03, OR, bone='x', seg=10)
export('chaussure_foot')
