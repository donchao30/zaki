# Kit commun des décors de maps (Blender).
# Repère du jeu : x = droite, y = haut, z = vers l'arrivée.
import bpy, bmesh, math, sys, os, random
from mathutils import Matrix, Vector
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../maps')
random.seed(7)
C = dict(creme='fff0d2', rouge='e8303f', rose='ff4fa6', bleu='2a8fe0', turq='25c9c0', jaune='ffc62e', violet='7a3fd0', nuit='3a2470', bois='c07a3e', boisf='8a5228', blanc='ffffff', noir='26223a', orange='ff8a2a', cuivre='c87838', cuivref='8a4a24', framb='b82a5a', sarcelle='1f9c94', lavande='b49cf0', menthe='9af0d8', nuage='f4f0ff', lune='ffe27a', peau='ffd8b0', eau='38c8ec', mousse='ffffff', citron='fff04a', papier='fff8e4', bleuc='3a78ff', chrome='c8d2e4', fonce='1c1850', magenta='e8249a', lime='8aff3a', vert='4fd05a', verre='9fe4ff', prune='6a2a86', gris='8a8fb0', corps='ff00ff')
E_ = dict(lampe=('ffd98a', 1.0), nrose=('ff4fc0', .85), ncyan=('4fe8ff', .85), njaune=('ffd23f', .8), nvert=('7dff6a', .8), nbleu=('4a8aff', .85), fenetre=('ffd070', .9), lunee=('ffe490', .45))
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
            me.set_sharp_from_angle(angle=math.radians(38)); o = bpy.data.objects.new('MAP_' + n, me); bpy.context.collection.objects.link(o); me.calc_loop_triangles(); tri += len(me.loop_triangles)
        p = os.path.join(OUT, name + '.glb'); bpy.ops.export_scene.gltf(filepath=p, export_format='GLB', export_yup=True, export_texcoords=False, export_apply=True); print(name, tri, 'triangles', os.path.getsize(p) // 1024, 'Ko', len(s.bm), 'matieres')


H = math.pi / 2
def ampoules(k, pts, r=.13, n='lampe'):
    for p in pts: k.sph(n, *p, r, seg=6)
def ring(R, y, n): return [(R * math.cos(2 * math.pi * i / n), y, R * math.sin(2 * math.pi * i / n)) for i in range(n)]
def poly(k, n, pts, th, M=None):
    """Plaque : contour 2D (x,y) épaissi en z."""
    q = bmesh.new(); f = q.faces.new([q.verts.new((x, y, -th / 2)) for x, y in pts]); r = bmesh.ops.extrude_face_region(q, geom=[f]); bmesh.ops.translate(q, verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, 0, th)); bmesh.ops.recalc_face_normals(q, faces=q.faces[:]); bmesh.ops.triangulate(q, faces=q.faces[:]); k.add(n, q, M or Matrix())
def etoile(R, r, n=5, a=H): return [((R if i % 2 == 0 else r) * math.cos(a + math.pi * i / n), (R if i % 2 == 0 else r) * math.sin(a + math.pi * i / n)) for i in range(2 * n)]
def secteur(k, n, r0, r1, a0, a1, y0, y1, seg=8):
    q = bmesh.new(); V = []
    for i in range(seg + 1):
        a = a0 + (a1 - a0) * i / seg; c, s = math.cos(a), math.sin(a); V.append([q.verts.new((r * c, y, r * s)) for r, y in ((r0, y1), (r1, y1), (r1, y0), (r0, y0))])
    for A, B in zip(V, V[1:]):
        for j in range(4): q.faces.new((A[j], B[j], B[(j + 1) % 4], A[(j + 1) % 4]))
    q.faces.new(V[0]); q.faces.new(V[-1][::-1]); bmesh.ops.recalc_face_normals(q, faces=q.faces[:]); k.add(n, q, Matrix())
def engrenage(k, R, th, dents=12, c1='cuivre', c2='cuivref', ax='z'):
    P = []
    for i in range(dents):
        a = 2 * math.pi * i / dents; w = math.pi / dents
        for f, r in ((-.95, .84), (-.55, 1), (.05, 1), (.45, .84)): P.append((R * r * math.cos(a + f * w), R * r * math.sin(a + f * w)))
    poly(k, c1, P, th); k.tor(c2, 0, 0, 0, R * .62, th * .62, 'z', 28, 6); k.cyl(c2, 0, 0, 0, R * .24, R * .24, th * 1.6, 16, 'z')
    for i in range(5): a = 2 * math.pi * i / 5; k.cyl(c2, R * .43 * math.cos(a), R * .43 * math.sin(a), 0, R * .1, R * .1, th * 1.12, 10, 'z')
def nuage(k, s=1, n='nuage', g=None):
    g = g or random; k.sph(n, 0, 0, 0, 1.6 * s, .7, 10); [k.sph(n, x * s, y * s, z * s, r * s, .8, 9) for x, y, z, r in ((1.5, -.1, .2, 1.1), (-1.5, -.15, .1, 1.15), (.6, .5, -.4, 1.1), (-.6, .45, .4, 1.05), (2.4, -.25, 0, .7), (-2.4, -.3, 0, .7))]
