import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import *
KEY = 'ange'; OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else None
WH = 0xf8f0e8
arm, body = load_base(keep_arms=False, keep_legs=False)
MW = mat('ange', WH, 0.5); MT = mat('toge', 0xcfe9fb, 0.55); MS = mat('echarpe', 0x8cc8f5, 0.5); MH = mat('aureole', 0xf6c63c, 0.3)
b = sq('corps', (0, 0, 0.63), (0.36, 0.32, 0.52), p=2.5, material=MW, n=48)
s = Surf(b)
face(s, 0, 0.84, 0.25, 0.045, style='black', brows=False, mouth='smile', mouth_dz=0.09, mouth_w=0.055, cheek_col=0xffa0b0, eye_h=0.054)
# toge bleu clair drapée sur le bas, écharpe en travers
def toga(q, P):
    k = 1.07 + 0.05 * max(0.0, -q.z)
    return Vector((P.x * k, P.y * k, P.z))
tg = sq('toge', (0, 0, 0.63), (0.36, 0.32, 0.52), p=2.5, material=MT, deform=toga, n=48, bone=None)
me = tg.data; bm = bmesh.new(); bm.from_mesh(me)
for z in (0.5, 0.13):
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
bmesh.ops.delete(bm, geom=[f for f in bm.faces if not (0.13 < f.calc_center_median().z < 0.5)], context='FACES')
bm.to_mesh(me); bm.free()
sol = tg.modifiers.new('e', 'SOLIDIFY'); sol.thickness = 0.015
add(to_mesh(tg))
st = Surf(bpy.data.objects[-1]) if False else None
# plis de la toge
for k in range(5):
    x = -0.2 + k * 0.1
    pts = [s.hit(x + 0.03 * t, 0.46 - 0.08 * t)[0] + s.hit(x + 0.03 * t, 0.46 - 0.08 * t)[1] * 0.045 for t in range(4)]
    tube('pli', pts, 0.01, MT)
# écharpe en diagonale (épaule droite -> hanche gauche)
pts = []
for t in range(9):
    x = -0.3 + t * 0.075; z = 0.56 - t * 0.035
    hl, hn = s.hit(x, z)[:2]; pts.append(hl + hn * 0.055)
tube('echarpe', pts, 0.035, MS)
belt('ceinture', s, 0.5, 0.05, 0.05, MS)
# auréole dorée
ha = lathe('aureole', [(0.17, -0.014), (0.21, -0.014), (0.225, 0.0), (0.21, 0.014), (0.17, 0.014), (0.155, 0.0)], MH, c=(0, 0, 0), closed=True)
ha.location = (0, 0.03, 1.26); ha.rotation_euler = (math.radians(-28), 0, 0)
stub_arms(WH, sh=(0.32, 0.56), hand=(0.46, 0.34), r=0.08, r2=0.075, material=MW)
stub_legs(WH, x=0.14, top=0.28, r=0.08, foot=(0.085, 0.11, 0.05), material=MW)
finish(KEY, arm, body, OUT)
