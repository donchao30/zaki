# Map « Fête Foraine » : fabrique les décors 3D dans Blender.   python3 foraine.py [dossier_maps]
# Repère du jeu : x = droite, y = haut, z = vers l'arrivée.
import bpy, bmesh, math, sys, os, random
from mathutils import Matrix, Vector
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../maps')
random.seed(7)
C = dict(creme='fff0d2', rouge='e8303f', rose='ff4fa6', bleu='2a8fe0', turq='25c9c0', jaune='ffc62e', violet='7a3fd0', nuit='3a2470', bois='c07a3e', boisf='8a5228', blanc='ffffff', noir='26223a', orange='ff8a2a', vert='4fd05a', verre='9fe4ff', prune='6a2a86', gris='8a8fb0', corps='ff00ff')
E_ = dict(lampe=('ffd98a', 1.0), nrose=('ff4fc0', .85), ncyan=('4fe8ff', .85), njaune=('ffd23f', .8), nvert=('7dff6a', .8))
def lin(h): return [((int(h[i:i+2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i+2], 16) > 10 else int(h[i:i+2], 16) / 255 / 12.92 for i in (0, 2, 4)]
MATS = {}
def mat(n):
    if n in MATS: return MATS[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF')
    if n in E_: c = lin(E_[n][0]); b.inputs['Emission Color'].default_value = (*[v * E_[n][1] for v in c], 1); b.inputs['Emission Strength'].default_value = 1
    else: c = lin(C[n])
    b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = .45; MATS[n] = m; return m
class Kit:
    def __init__(s): s.bm = {}; s.st = [Matrix()]
    def push(s, x=0, y=0, z=0, ry=0, k=1, rx=0, rz=0): s.st.append(s.st[-1] @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(k, 4)); return s
    def pop(s): s.st.pop()
    def add(s, n, src, m):
        dst = s.bm.setdefault(n, bmesh.new()); src.transform(s.st[-1] @ m); me = bpy.data.meshes.new('t'); src.to_mesh(me); src.free(); dst.from_mesh(me); bpy.data.meshes.remove(me)
    def box(s, n, x, y, z, w, h, d, b=.06, ry=0, rx=0, rz=0):
        q = bmesh.new(); bmesh.ops.create_cube(q, size=1); bmesh.ops.scale(q, vec=(w, h, d), verts=q.verts)
        if b: bmesh.ops.bevel(q, geom=q.edges[:], offset=min(b, w / 2.2, h / 2.2, d / 2.2), segments=1, affect='EDGES')
        s.add(n, q, Matrix.Translation((x, y, z)) @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Z'))
    def cyl(s, n, x, y, z, r1, r2, h, seg=16, ax='y', b=0, caps=True):  # r1 en bas, r2 en haut ; (x,y,z) = centre
        q = bmesh.new(); bmesh.ops.create_cone(q, cap_ends=caps, segments=seg, radius1=r1, radius2=r2, depth=h)
        if b: bmesh.ops.bevel(q, geom=[e for e in q.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-5], offset=b, segments=2, affect='EDGES')
        R = {'y': Matrix.Rotation(-math.pi / 2, 4, 'X'), 'z': Matrix(), 'x': Matrix.Rotation(math.pi / 2, 4, 'Y')}[ax]; s.add(n, q, Matrix.Translation((x, y, z)) @ R)
    def rod(s, n, a, b, r, seg=6):
        a, b = Vector(a), Vector(b); d = b - a; q = bmesh.new(); bmesh.ops.create_cone(q, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=d.length); s.add(n, q, Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4())
    def sph(s, n, x, y, z, r, sy=1, seg=12, sx=1, sz=1):
        q = bmesh.new(); bmesh.ops.create_uvsphere(q, u_segments=seg, v_segments=max(5, seg // 2 + 1), radius=r); s.add(n, q, Matrix.Translation((x, y, z)) @ Matrix.Diagonal((sx, sy, sz, 1)))
    def tor(s, n, x, y, z, R, r, ax='y', seg=32, ms=8, arc=1):
        q = bmesh.new(); g = []
        N = seg if arc == 1 else seg + 1
        for i in range(N):
            a = 2 * math.pi * arc * i / seg; g.append([q.verts.new(((R + r * math.cos(t)) * math.cos(a), (R + r * math.cos(t)) * math.sin(a), r * math.sin(t))) for t in (2 * math.pi * j / ms for j in range(ms))])
        for i in range(seg):
            A, B = g[i], g[(i + 1) % N]
            for j in range(ms): q.faces.new((A[j], B[j], B[(j + 1) % ms], A[(j + 1) % ms]))
        M = {'z': Matrix(), 'y': Matrix.Rotation(-math.pi / 2, 4, 'X'), 'x': Matrix.Rotation(math.pi / 2, 4, 'Y')}[ax]; s.add(n, q, Matrix.Translation((x, y, z)) @ M)
    def wedge(s, n1, n2, prof, seg):  # solide de révolution rayé : prof = [(r, y)...]
        for n, o in ((n1, 0), (n2, 1)):
            q = bmesh.new()
            for i in range(o, seg, 2):
                a0, a1 = 2 * math.pi * i / seg, 2 * math.pi * (i + 1) / seg
                for (r0, y0), (r1, y1) in zip(prof, prof[1:]):
                    v = [(r0 * math.cos(a0), y0, r0 * math.sin(a0)), (r1 * math.cos(a0), y1, r1 * math.sin(a0)), (r1 * math.cos(a1), y1, r1 * math.sin(a1)), (r0 * math.cos(a1), y0, r0 * math.sin(a1))]
                    u = []
                    for p in v:
                        if not u or all((Vector(p) - Vector(k)).length > 1e-4 for k in u): u.append(p)
                    if len(u) > 2: q.faces.new([q.verts.new(p) for p in u])
            s.add(n, q, Matrix())
    def save(s, name):
        bpy.ops.object.select_all(action='DESELECT') if bpy.context.scene.objects else None
        for o in list(bpy.data.objects): bpy.data.objects.remove(o)
        T = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))); tri = 0
        for n, q in s.bm.items():
            q.transform(T); bmesh.ops.remove_doubles(q, verts=q.verts, dist=1e-4) if n in () else None
            me = bpy.data.meshes.new(n); q.to_mesh(me); q.free(); me.materials.append(mat(n))
            for p in me.polygons: p.use_smooth = True
            me.set_sharp_from_angle(angle=math.radians(38)); o = bpy.data.objects.new('FOR_' + n, me); bpy.context.collection.objects.link(o); me.calc_loop_triangles(); tri += len(me.loop_triangles)
        p = os.path.join(OUT, name + '.glb'); bpy.ops.export_scene.gltf(filepath=p, export_format='GLB', export_yup=True, export_texcoords=False, export_apply=True); print(name, tri, 'triangles', os.path.getsize(p) // 1024, 'Ko', len(s.bm), 'matieres')

def ampoules(k, pts, r=.13, n='lampe'):
    for p in pts: k.sph(n, *p, r, seg=6)
def ring(R, y, n): return [(R * math.cos(2 * math.pi * i / n), y, R * math.sin(2 * math.pi * i / n)) for i in range(n)]
def fanion(k, y, c='rouge'):
    k.cyl('boisf', 0, y + .5, 0, .05, .05, 1.1, 6); q = bmesh.new(); v = [q.verts.new(p) for p in ((0.04, y + 1.05, 0), (.9, y + .8, 0), (.04, y + .55, 0))]; q.faces.new(v); w = [q.verts.new((p.co.x, p.co.y, .01)) for p in reversed(v)]; q.faces.new(w); k.add(c, q, Matrix())
def chapiteau(k, a='rouge', b='creme'):
    k.wedge(a, b, [(2.5, 0), (2.4, 2.6)], 16); k.wedge(a, b, [(3.0, 2.25), (3.0, 2.65), (1.7, 3.5), (.75, 4.3), (.12, 5.3)], 16)
    for i in range(16): t = 2 * math.pi * (i + .5) / 16; k.sph(a if i % 2 == 0 else b, 2.98 * math.cos(t), 2.25, 2.98 * math.sin(t), .45, sy=.6, seg=8, sx=.9, sz=.9)
    ampoules(k, ring(3.1, 2.75, 14)); k.sph('jaune', 0, 5.35, 0, .2, seg=8); fanion(k, 5.4)
    k.box('noir', 0, .95, -2.42, 1.3, 1.9, .2, .05)
def stand(k, a='rouge', b='creme'):
    k.box(a, 0, .55, -.9, 4, 1.1, .7); k.box('jaune', 0, 1.15, -.95, 4.3, .16, 1.0)
    for i in range(5): k.box(b, -1.6 + i * .8, .55, -1.27, .4, 1.0, .06, 0)
    for x in (-1.95, 1.95):
        for z in (-1.1, 1.1): k.cyl('boisf', x, 1.5, z, .1, .1, 3, 8)
    k.box('violet', 0, 1.4, 1.15, 4, 2.8, .15); 
    for i in range(8): k.box(a if i % 2 else b, -1.93 + i * .55, 3.15, -.35, .55, .14, 3.2, 0, rx=.22); k.sph(a if i % 2 else b, -1.93 + i * .55, 2.72, -1.92, .28, sz=.35, seg=8)
    ampoules(k, [(-1.9 + i * .54, 2.6, -1.5) for i in range(8)], .11)
    for i in range(5): k.sph(('rose', 'jaune', 'bleu', 'vert', 'orange')[i], -1.4 + i * .7, 1.95, .9, .27, seg=8); k.sph(('rose', 'jaune', 'bleu', 'vert', 'orange')[(i + 2) % 5], -1.05 + i * .6, 2.5, .95, .2, seg=8)
def popcorn(k):
    k.box('rouge', 0, .9, 0, 1.7, .9, 1.1); k.box('verre', 0, 1.75, 0, 1.45, .9, .9, .03); k.box('jaune', 0, 1.36, 0, 1.75, .1, 1.15); 
    for i in range(12): k.sph('creme', random.uniform(-.55, .55), 2.2 + random.random() * .18, random.uniform(-.3, .3), .2, seg=6)
    for i in range(6): k.box('rouge' if i % 2 else 'creme', -.82 + i * .33, 2.75, 0, .33, .22, 1.5, .03)
    for x in (-.75, .75): k.cyl('jaune', x, 2.3, 0, .05, .05, 1, 6); k.tor('jaune', x * 1.25, .5, 0, .45, .07, 'x', 16, 6); k.cyl('boisf', x * 1.25, .5, 0, .1, .1, .12, 8, 'x')
    for i in range(3): k.rod('jaune', (-.94, .5 - .42 * math.cos(i * 1.05), -.42 * math.sin(i * 1.05)), (-.94, .5 + .42 * math.cos(i * 1.05), .42 * math.sin(i * 1.05)), .03); k.rod('jaune', (.94, .5 - .42 * math.cos(i * 1.05), -.42 * math.sin(i * 1.05)), (.94, .5 + .42 * math.cos(i * 1.05), .42 * math.sin(i * 1.05)), .03)
def ballons(k, h=2.6):
    P = [(-.45, 0, 0), (.4, .15, .1), (0, .6, -.1), (.1, .1, .5), (-.1, .2, -.5)]
    for (x, y, z), c in zip(P, ('rose', 'jaune', 'bleu', 'turq', 'orange')): k.sph(c, x, h + y, z, .42, 1.15, 10); k.rod('blanc', (x, h + y - .45, z), (0, 0, 0), .015, 3)
def guirlande(k, a, b, creux=1.2, n=10):
    p = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - creux * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t) for t in (i / n for i in range(n + 1))]
    for u, v in zip(p, p[1:]): k.rod('boisf', u, v, .035, 4)
    ampoules(k, [(x, y - .18, z) for x, y, z in p[1:-1]], .17)
def poteau(k, h=5.5): k.cyl('boisf', 0, h / 2, 0, .16, .12, h, 8); k.sph('njaune', 0, h + .15, 0, .28, seg=8)
def ile(k, r=5.5):
    pr = [(r * .98, 0), (r, -.35), (r * .93, -.9), (r * .72, -2.4), (r * .35, -4.2), (.05, -5)]
    k.cyl('bois', 0, -.12, 0, r * .98, r * .98, .24, 24); k.wedge('violet', 'violet', pr[1:3], 18); k.wedge('prune', 'prune', pr[2:], 14); k.tor('bleu', 0, -.15, 0, r, .22, 'y', 28, 6); ampoules(k, ring(r + .25, -.42, 22), .13)
    n = int(r * 2.6)
    for i in range(n):
        a = 2 * math.pi * i / n
        if abs(math.sin(a) + 1) < .25: continue
        k.cyl('jaune', (r - .3) * math.cos(a), .45, (r - .3) * math.sin(a), .09, .09, .9, 6)
    k.tor('jaune', 0, .8, 0, r - .3, .06, 'y', 28, 5)

# ---- décor fixe
k = Kit()
def pose(f, x, y, z, ry=0, s=1, *a): k.push(x, y, z, ry, s); f(k, *a); k.pop()
H = math.pi / 2
for sd in (-1, 1):
    ry = -sd * H  # la devanture (−z) regarde la piste
    for i, z in enumerate((-4, 3, 24, 34, 116)): # quais des stands
        x = sd * (6.9 + 3); k.box('bois', x, -.35, z, 5.6, .7, 6.4, .12); k.box('bleu', x, -.75, z, 5.9, .35, 6.7, .1); k.cyl('violet', x, -5.5, z, .9, .7, 9.6, 12); ampoules(k, [(x + sd * 2.95, -.75, z - 2.8 + j * .93) for j in range(7)], .13)
        if (i + (sd > 0)) % 2: pose(stand, x + sd * .4, 0, z, ry, 1.15, ('rouge', 'bleu', 'violet', 'rose', 'turq')[i], 'creme')
        else: pose(chapiteau, x + sd * .2, 0, z, ry, .95, ('violet', 'rouge', 'rose', 'bleu', 'rouge')[i], 'creme')
    pose(popcorn, sd * 9, 0, 9.2, ry, 1.1); k.box('bois', sd * 9.4, -.35, 9.2, 3.6, .7, 3.4, .12); k.cyl('violet', sd * 9.4, -4, 9.2, .5, .4, 7, 10)
    for z0, z1, x, y in ((-8, 14, 6.6, 0), (14, 30, 6.6, 0), (30, 45, 6.6, 0), (110, 124, 6.6, 0), (232, 250, 8.7, 0), (250, 266, 8.7, 0)):
        for z in (z0, z1): pose(poteau, sd * x, y - .6, z)
        guirlande(k, (sd * x, y + 4.8, z0), (sd * x, y + 4.8, z1))
    for z, x, y in ((46.5, 8.9, 0), (83.5, 8.9, 0), (164, 8.9, 14.4), (171, 8.9, 14.4), (233, 8.9, 0)): pose(ballons, sd * x, y, z, 0, 1.15)
for (x, y, z, r, q) in ((-24, -3, 18, 6, 0), (25, -4, 40, 6.5, 1), (-25, -2, 66, 6, 2), (24, -2, 100, 5.5, 0), (-24, 4, 150, 6, 1), (25, 7, 176, 5.5, 2), (-27, 0, 205, 6.5, 0), (25, -2, 232, 6.5, 1), (-24, -2, 262, 6, 2), (24, -1, 280, 5.5, 0)):
    k.push(x, y, z, random.uniform(-.5, .5) + (H if x < 0 else -H)); ile(k, r)
    if q == 0: k.push(-1.6, 0, .4, 0, 1.05); chapiteau(k); k.pop(); k.push(2.9, 0, -.8, .3, .9); popcorn(k); k.pop(); k.push(2.6, 0, 2); ballons(k); k.pop()
    elif q == 1: k.push(-1.9, 0, .6, .2); stand(k, 'turq'); k.pop(); k.push(2.4, 0, .8, 0, .8); chapiteau(k, 'violet'); k.pop()
    else: k.push(0, 0, .3, 0, 1.25); chapiteau(k, 'bleu'); k.pop(); k.push(-3.6, 0, -1.2); ballons(k); k.pop(); k.push(3.4, 0, -1.6, -.4, .85); popcorn(k); k.pop()
    k.pop()
# pied de la grande roue (axe en x = 24, y = 14, z = 134) et socle du manège (x = -25, z = 112)
k.push(24, 14, 134)
for zz in (-2.6, 2.6):
    for sx in (-1, 1): k.rod('violet', (sx * 7.5, -17, zz * 1.5), (0, 0, zz), .5, 8)
    k.rod('violet', (-5, -11, zz * 1.33), (5, -11, zz * 1.33), .28, 8); k.cyl('jaune', 0, 0, zz, 1, 1, .5, 16, 'z', .08); ampoules(k, [(sx * 7.5 * t, -17 * t, zz * (1 + .5 * t) + math.copysign(.5, zz)) for sx in (-1, 1) for t in (i / 12 for i in range(1, 12))], .17)
k.cyl('gris', 0, 0, 0, .45, .45, 5.6, 12, 'z'); k.box('bois', 0, -17.3, 0, 19, .8, 11, .2); k.box('bleu', 0, -17.8, 0, 19.6, .5, 11.6, .15); k.cyl('prune', 0, -21, 0, 3, 6.5, 6.5, 12); k.pop()
k.push(-25, -2, 112); ile(k, 8); k.cyl('jaune', 0, .3, 0, 6, 6, .6, 28, b=.1); k.pop()
# piliers de la plateforme haute et du toboggan
for z in (131, 139): [k.cyl('violet', sx * 4.5, -3.4, z, .6, .5, 15, 10) for sx in (-1, 1)]
for z in (148, 156): [k.cyl('violet', sx * 4.5, -1, z, .6, .5, 19.6, 10) for sx in (-1, 1)]
for z, h in ((165, 14.4), (171, 14.4), (186, 9.0), (200, 6.2), (212, 2.6)):
    for sx in (-1, 1): k.cyl('violet', sx * 6.4, h - 1.4 - (h + 9) / 2, z, .7, .55, h + 9, 10); k.tor('njaune', sx * 6.4, h - 3.2, z, .75, .12, 'y', 14, 5)
    if h > 5: k.rod('violet', (-6.4, h - 3, z), (6.4, h - 8, z), .25); k.rod('violet', (6.4, h - 3, z), (-6.4, h - 8, z), .25)
k.save('foraine')

# ---- grande roue (tourne autour de z), rayon 12
k = Kit(); R = 12
for zz in (-1.9, 1.9):
    k.tor('rose', 0, 0, zz, R, .34, 'z', 48, 7); k.tor('nrose', 0, 0, zz + math.copysign(.33, zz), R, .13, 'z', 48, 5); k.tor('turq', 0, 0, zz, R * .55, .2, 'z', 32, 6)
    for i in range(10): a = 2 * math.pi * i / 10; k.rod('violet', (0, 0, zz), (R * math.cos(a), R * math.sin(a), zz), .17, 6); ampoules(k, [(R * t * math.cos(a), R * t * math.sin(a), zz + math.copysign(.25, zz)) for t in (.2, .3, .4, .5, .6, .7, .8, .9)], .16)
    ampoules(k, [(R * math.cos(2 * math.pi * i / 40), R * math.sin(2 * math.pi * i / 40), zz + math.copysign(.5, zz)) for i in range(40)], .15); k.cyl('jaune', 0, 0, zz, 1.5, 1.5, .4, 20, 'z', .08); k.tor('nrose', 0, 0, zz + math.copysign(.3, zz), 1.1, .16, 'z', 20, 6)
for i in range(10): a = 2 * math.pi * i / 10; k.rod('gris', (R * math.cos(a), R * math.sin(a), -1.9), (R * math.cos(a), R * math.sin(a), 1.9), .13)
k.save('foraine_roue')
# ---- cabine (accrochée en 0,0,0)
k = Kit(); k.cyl('corps', 0, -2.6, 0, 1.0, 1.35, 1.2, 16, b=.12); k.cyl('verre', 0, -1.55, 0, 1.25, 1.25, 1.0, 14, caps=False); k.cyl('corps', 0, -.75, 0, 1.45, .4, .7, 16, b=.05); k.tor('jaune', 0, -2.05, 0, 1.36, .1, 'y', 20, 5); [k.rod('jaune', (1.22 * math.cos(a), -2.05, 1.22 * math.sin(a)), (1.22 * math.cos(a), -1.05, 1.22 * math.sin(a)), .06) for a in (.4, 1.97, 3.54, 5.11)]; k.rod('jaune', (0, -.5, 0), (0, 0, 0), .1); k.save('foraine_cabine')
# ---- manège tournant (posé en 0,0,0)
k = Kit(); k.cyl('creme', 0, .15, 0, 5.6, 5.6, .3, 28); k.cyl('rose', 0, 2.8, 0, 1.3, 1.1, 5.2, 14); k.wedge('rouge', 'creme', [(6.4, 5.1), (6.5, 5.6), (3.5, 6.9), (.3, 8.6)], 20); k.tor('jaune', 0, 5.15, 0, 6.4, .2, 'y', 32, 6); ampoules(k, ring(6.65, 5.35, 28), .16); ampoules(k, ring(1.45, 3.4, 8), .14); k.sph('njaune', 0, 8.8, 0, .4, seg=10)
for i in range(8):
    a = 2 * math.pi * i / 8; h = .5 * math.sin(i * 2.4); k.push(4.4 * math.cos(a), 1.6 + h, 4.4 * math.sin(a), -a); c = ('blanc', 'rose', 'turq', 'jaune')[i % 4]
    k.cyl('jaune', 0, 1.1 - h, 0, .08, .08, 5, 6); k.sph(c, 0, 0, 0, .5, .85, 10, .75, 1.5); k.rod(c, (0, .2, .6), (0, .95, .95), .24, 8); k.sph(c, 0, 1.05, 1.15, .28, .85, 8, .8, 1.4); [k.rod(c, (sx * .22, -.2, zz), (sx * .24, -.95, zz * 1.5), .1, 6) for sx in (-1, 1) for zz in (-.5, .5)]; k.box('violet', 0, .42, -.05, .7, .16, .7, .05); [k.sph('orange', 0, .55 + j * .22, .5 + j * .13, .17, seg=6) for j in range(4)]; k.sph('orange', 0, .1, -.85, .22, 1.5, 6); k.pop()
k.save('foraine_manege')
# ---- auto tamponneuse (avant = +z)
k = Kit(); k.box('noir', 0, .28, 0, 2.3, .42, 2.9, .2); k.tor('noir', 0, .32, 0, 1.25, .26, 'y', 24, 8); k.sph('corps', 0, .55, .55, 1.0, .75, 16, 1.0, 1.05); k.box('corps', 0, .62, -.55, 1.75, .6, 1.35, .22); k.box('noir', 0, .95, -.35, 1.2, .3, .9, .1); k.box('creme', 0, 1.15, -.95, 1.3, .75, .3, .12); k.tor('noir', 0, 1.25, .22, .28, .05, 'z', 14, 5); k.box('blanc', 0, .9, .95, .34, .75, 1.1, .1, rx=.42)
for sx in (-.55, .55): k.sph('lampe', sx, .72, 1.42, .2, seg=8)
k.rod('gris', (0, .9, -1.2), (0, 3.4, -1.35), .05); k.sph('nrose', 0, 3.45, -1.35, .16, seg=8); k.tor('njaune', 0, .55, 0, 1.38, .06, 'y', 24, 5); k.save('foraine_auto')
# ---- tasse tournante : on court sur le thé (dessus à y = 0), rayon 2.9
k = Kit(); R = 2.9; k.cyl('orange', 0, -.06, 0, R - .3, R - .3, .1, 28); k.wedge('corps', 'corps', [(R - .32, 0), (R - .28, .1), (R, .1), (R, -.35), (R * .86, -1.5), (R * .6, -2.3), (R * .45, -2.45)], 28); k.tor('blanc', 0, .06, 0, R - .1, .16, 'y', 32, 6)
for i in range(10): a = 2 * math.pi * i / 10; k.sph('blanc', (R - .17) * math.cos(a), -.8, (R - .17) * math.sin(a), .34, seg=8)
k.cyl('creme', 0, -2.55, 0, 3.6, 2.4, .25, 28); k.tor('njaune', 0, -2.5, 0, 3.3, .1, 'y', 32, 5); k.tor('corps', R + .55, -.95, 0, .72, .2, 'z', 18, 7); k.cyl('violet', 0, -8, 0, .7, .6, 11, 12)
for i in range(3): a = 2 * math.pi * i / 3; k.box('creme', 1.35 * math.cos(a), .0, 1.35 * math.sin(a), .9, .05, .22, 0, ry=-a)
k.save('foraine_tasse')
