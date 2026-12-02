# Kit de fabrication des skins 3D Zaki (bpy 5.x, sans interface).
# Unités : mètres, Z en haut, l'avant du perso regarde -Y (convention glTF importé).
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix, Quaternion
from mathutils.bvhtree import BVHTree

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PARTS = []          # (objet, os)
MATS = {}

def lin(c):  # composante sRGB 0..255 -> linéaire
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def mat(name, hexcol, rough=0.55, emit=0.0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    r, g, bl = (hexcol >> 16) & 255, (hexcol >> 8) & 255, hexcol & 255
    b.inputs['Base Color'].default_value = (lin(r), lin(g), lin(bl), 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = 0.0
    if emit:
        b.inputs['Emission Color'].default_value = (lin(r), lin(g), lin(bl), 1)
        b.inputs['Emission Strength'].default_value = emit
    MATS[name] = m
    return m

# ---------------------------------------------------------------- corps de base
def load_base(arm_x=0.36, leg_z=0.17, keep_arms=True, keep_legs=True, arm_col=None, leg_col=None, hand_col=None, foot_col=None, arm_scale=1.0):
    """Importe base.glb, enlève tronc+tête (cachés dans la forme), garde bras et jambes recolorés."""
    global PARTS, MATS
    PARTS = []; MATS = {}
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'models', 'base.glb'))
    for o in list(bpy.data.objects):
        if o.name.startswith('Icosphere'): bpy.data.objects.remove(o)
    arm = bpy.data.objects['Armature']; body = bpy.data.objects['char1']
    if arm.animation_data and arm.animation_data.action:
        pass
    for pb in arm.pose.bones: pb.matrix_basis.identity()
    me = body.data
    S = 100.0  # maillage en cm
    bm = bmesh.new(); bm.from_mesh(me)
    kill = []
    names = {g.index: g.name for g in body.vertex_groups}
    dl = bm.verts.layers.deform.active
    for v in bm.verts:
        x, z = v.co.x / S, v.co.z / S
        isarm = abs(x) >= arm_x and 0.22 < z < 0.66
        isleg = z <= leg_z
        if not ((isarm and keep_arms) or (isleg and keep_legs)): kill.append(v)
    bmesh.ops.delete(bm, geom=kill, context='VERTS')
    # recoloration : 4 matériaux (bras, main, jambe, pied)
    me.materials.clear()
    cols = [arm_col, hand_col or arm_col, leg_col or arm_col, foot_col or leg_col or arm_col]
    for i, c in enumerate(cols): me.materials.append(mat('membre%d' % i, c if c is not None else 0xcccccc, 0.6))
    for f in bm.faces:
        c = sum((v.co for v in f.verts), Vector()) / len(f.verts)
        x, z = c.x / S, c.z / S
        if z <= leg_z: f.material_index = 3 if z < 0.045 else 2
        else: f.material_index = 1 if abs(x) > 0.47 else 0
        f.smooth = True
    bm.to_mesh(me); bm.free()
    return arm, body

# ---------------------------------------------------------------- formes
def _obj(name, bm, material, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = smooth
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if material is not None: me.materials.append(material)
    return o

def add(o, bone='Spine01'):
    PARTS.append((o, bone)); return o

def quadsphere(n=24):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=n, use_grid_fill=True)
    for v in bm.verts: v.co = v.co.normalized()
    return bm

def sq(name, c, r, p=2.0, material=None, deform=None, n=24, rot=None, bone='Spine01'):
    """Superellipsoïde centrée en c, rayons r ; p=2 ellipsoïde, p grand = boîte arrondie.
    deform(v local normalisé (-1..1), point) -> point modifié."""
    rx, ry, rz = r
    n = max(3, min(n, int(2 + max(r) * 58)))   # finesse adaptée à la taille de la pièce
    bm = quadsphere(n)
    for v in bm.verts:
        u = v.co.copy()
        t = (abs(u.x) ** p + abs(u.y) ** p + abs(u.z) ** p) ** (-1.0 / p)
        q = u * t
        P = Vector((q.x * rx, q.y * ry, q.z * rz))
        if deform: P = deform(q, P)
        if rot: P = rot @ P
        v.co = P + Vector(c)
    o = _obj(name, bm, material)
    return add(o, bone) if bone else o

def ell(name, c, r, material=None, **k): return sq(name, c, r, 2.0, material, **k)

def tube(name, pts, radius, material, bone='Spine01', taper=None, res=12, caps=True, cyclic=False, vec=False):
    """Tube lisse le long d'une suite de points (liste de Vector/tuple)."""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'
    cu.bevel_depth = radius; cu.bevel_resolution = 3; cu.use_fill_caps = caps; cu.resolution_u = min(res, 8)
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1); sp.use_cyclic_u = cyclic
    for bp, p in zip(sp.bezier_points, pts):
        bp.co = Vector(p); bp.handle_left_type = bp.handle_right_type = ('VECTOR' if vec else 'AUTO')
    if taper:
        for bp, t in zip(sp.bezier_points, taper): bp.radius = t
    o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o)
    o = to_mesh(o); o.data.materials.append(material)
    for p in o.data.polygons: p.use_smooth = True
    return add(o, bone) if bone else o

def to_mesh(o):
    dg = bpy.context.evaluated_depsgraph_get()
    e = o.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(e)
    n = bpy.data.objects.new(o.name + '_m', me); bpy.context.scene.collection.objects.link(n)
    n.matrix_world = o.matrix_world.copy()
    bpy.data.objects.remove(o)
    return n

def cone(name, c, r1, r2, h, material, axis=(0, 0, 1), seg=32, bone='Spine01', smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r1, radius2=r2, depth=h)
    q = Vector((0, 0, 1)).rotation_difference(Vector(axis).normalized())
    for v in bm.verts: v.co = q @ v.co + Vector(c)
    o = _obj(name, bm, material, smooth)
    if smooth:
        mod = o.modifiers.new('ws', 'WEIGHTED_NORMAL') if False else None
    return add(o, bone) if bone else o

def lathe(name, prof, material, c=(0, 0, 0), seg=48, bone='Spine01', sx=1.0, sy=1.0, closed=False):
    """Révolution autour de Z d'un profil [(r, z), ...] (de bas en haut)."""
    bm = bmesh.new(); rings = []
    for (r, z) in prof:
        ring = []
        for i in range(seg):
            a = 2 * math.pi * i / seg
            ring.append(bm.verts.new((c[0] + r * math.cos(a) * sx, c[1] + r * math.sin(a) * sy, c[2] + z)))
        rings.append(ring)
    if closed: rings.append(rings[0])
    for k in range(len(rings) - 1):
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]))
    if not closed and prof[0][0] > 1e-4: bm.faces.new(list(reversed(rings[0])))
    if not closed and prof[-1][0] > 1e-4: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    o = _obj(name, bm, material)
    return add(o, bone) if bone else o

# ---------------------------------------------------------------- surface / décalcomanies
class Surf:
    """Surface cible (un ou plusieurs objets) pour poser visage et motifs."""
    def __init__(self, *objs):
        dg = bpy.context.evaluated_depsgraph_get()
        bm = bmesh.new()
        for o in objs:
            t = bmesh.new(); t.from_mesh(o.evaluated_get(dg).to_mesh() if o.type == 'MESH' else o.data)
            t.transform(o.matrix_world); tmp = bpy.data.meshes.new('t'); t.to_mesh(tmp); t.free()
            bm.from_mesh(tmp); bpy.data.meshes.remove(tmp)
        bm.normal_update()
        self.bvh = BVHTree.FromBMesh(bm); self.bm = bm
    def hit(self, x, z, d=(0, 1, 0), y0=-5.0, origin=None):
        d = Vector(d).normalized()
        o = Vector(origin) if origin is not None else Vector((x, y0, z))
        if origin is None and abs(d.y) < 0.5:  # tir latéral : x,z = (y,z) dans le plan
            o = Vector((-d.x * 5, x, z)) if abs(d.x) > 0.5 else Vector((x, z, -d.z * 5))
        loc, nor, i, dist = self.bvh.ray_cast(o, d)
        if loc is None:  # hors de la forme : point le plus proche
            loc, nor, i, dist = self.bvh.find_nearest(o + d * 4.6)
        return loc, nor

def frame(n):
    """Base orthonormée (u droite, v haut, n normale) autour d'une normale."""
    n = Vector(n).normalized(); up = Vector((0, 0, 1))
    if abs(n.dot(up)) > 0.95: up = Vector((0, 1, 0))
    u = up.cross(n).normalized()  # pour n=-Y : u = +X ? up x n = (0,0,1)x(0,-1,0) = (1,0,0)
    v = n.cross(u).normalized()
    return u, v, n

def decal(name, surf, cx, cz, R, material, h=lambda r: 0.0, off=0.002, rings=8, seg=36, d=(0, 1, 0), rot=0.0,
          bone='Spine01', sink=0.004, per_vertex=True, origin=None):
    """Motif posé sur la surface : forme 2D (R(theta) en mètres) projetée, relief h(rho)."""
    loc, nor = surf.hit(cx, cz, d, origin=origin)
    if loc is None: raise RuntimeError('decal %s : rien touché en (%.3f,%.3f)' % (name, cx, cz))
    u, v, n = frame(nor)
    if rot:
        cr, sr = math.cos(rot), math.sin(rot); u, v = u * cr + v * sr, -u * sr + v * cr
    bm = bmesh.new(); grid = []
    center = bm.verts.new(loc + n * (off + h(0.0)))
    for k in range(1, rings + 1):
        rho = k / rings; ring = []
        for i in range(seg):
            a = 2 * math.pi * i / seg
            rr = R(a) * rho
            p = loc + u * (rr * math.cos(a)) + v * (rr * math.sin(a))
            # projection sur la surface le long de -n
            hl, hn = surf.bvh.ray_cast(p + n * 0.15, -n)[:2]
            if hl is None: hl, hn = surf.bvh.find_nearest(p)[:2]
            nn = hn if per_vertex else n
            hh = h(rho) if k < rings else -sink
            ring.append(bm.verts.new(hl + nn * (off + hh if k < rings else hh)))
        grid.append(ring)
    for i in range(seg):
        bm.faces.new((center, grid[0][i], grid[0][(i + 1) % seg]))
    for k in range(rings - 1):
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((grid[k][i], grid[k + 1][i], grid[k + 1][j], grid[k][j]))
    bm.normal_update()
    # orienter vers l'extérieur
    bm.faces.ensure_lookup_table(); f0 = bm.faces[0]
    if f0.normal.dot(n) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    o = _obj(name, bm, material)
    return add(o, bone) if bone else o

def R_ell(a, b):
    return lambda t: 1.0 / math.sqrt((math.cos(t) / a) ** 2 + (math.sin(t) / b) ** 2)

def dome(H, flat=0.0):
    return lambda r: H * math.sqrt(max(0.0, 1 - r * r)) + flat

def R_mouth(w, hgt, top=0.15):
    """Bouche ouverte en D : bord haut plat, bas en demi-ellipse. Centre sur le bord haut - 0.3*hgt."""
    t0 = hgt * 0.3
    def R(t):
        s = math.sin(t); c = math.cos(t)
        e = 1.0 / math.sqrt((c / w) ** 2 + (s / (hgt * 0.7 if s < 0 else hgt * 0.45)) ** 2)
        if s > 1e-3: e = min(e, t0 / s)
        return e
    return R

# ---------------------------------------------------------------- visage mignon
def face(surf, x0, z0, sep, eye_r, style='brown', brows=True, cheeks=True, mouth='open', mouth_dz=None,
         mouth_w=None, scale=1.0, d=(0, 1, 0), brow_col=0x5a2e12, cheek_col=0xff8fa0, eye_h=None, ext=None, iris_col=0x3b1a0c):
    """Visage : yeux (blanc, iris, pupille, 2 reflets), sourcils, joues, bouche.
    style : 'brown' (gros yeux blanc+iris brun), 'black' (yeux noirs brillants ovales)."""
    W = mat('blancoeil', 0xffffff, 0.25); IR = mat('iris%06x' % iris_col, iris_col, 0.2); PU = mat('pupille', 0x080404, 0.15)
    HL = mat('reflet', 0xffffff, 0.1, emit=0.6)
    eye_h = eye_h or eye_r * 1.12
    out = []
    for sgn in (-1, 1):
        ex = x0 + sgn * sep / 2
        if style == 'brown':
            sc = decal('oeil', surf, ex, z0, R_ell(eye_r, eye_h), W, h=dome(eye_r * 0.45), d=d)
            s2 = Surf(sc)
            decal('iris', s2, ex + sgn * eye_r * 0.0, z0 - eye_h * 0.08, R_ell(eye_r * 0.74, eye_h * 0.78), IR, h=dome(eye_r * 0.06), off=0.0015, d=d)
            s3 = Surf(sc)
            decal('pup', s3, ex, z0 - eye_h * 0.1, R_ell(eye_r * 0.4, eye_h * 0.44), PU, h=dome(eye_r * 0.07), off=0.0035, d=d)
            decal('reflet', s3, ex + eye_r * 0.22, z0 + eye_h * 0.2, R_ell(eye_r * 0.2, eye_r * 0.2), HL, h=dome(eye_r * 0.06), off=0.0065, d=d)
            decal('reflet2', s3, ex - eye_r * 0.2, z0 - eye_h * 0.36, R_ell(eye_r * 0.09, eye_r * 0.09), HL, h=dome(eye_r * 0.04), off=0.006, d=d)
        else:  # yeux noirs ovales brillants
            sc = decal('oeil', surf, ex, z0, R_ell(eye_r * 0.78, eye_h), PU, h=dome(eye_r * 0.35), d=d)
            s3 = Surf(sc)
            decal('reflet', s3, ex + eye_r * 0.2, z0 + eye_h * 0.35, R_ell(eye_r * 0.26, eye_r * 0.26), HL, h=dome(eye_r * 0.05), off=0.003, d=d)
        if brows:
            B = mat('sourcil', brow_col, 0.5)
            loc, nor = surf.hit(ex, z0 + eye_h * 1.5, d)
            u, v, n = frame(nor)
            pts = []
            for k in range(5):
                t = (k / 4 - 0.5) * 2
                p = Vector((ex + t * eye_r * 0.75, 0, z0 + eye_h * 1.45 + (1 - t * t) * eye_r * 0.22 + sgn * t * eye_r * 0.06))
                hl, hn = surf.hit(p.x, p.z, d)[:2]
                pts.append(hl + hn * 0.006)
            tube('sourcil', pts, eye_r * 0.1, B, taper=[0.6, 0.9, 1, 0.9, 0.6])
        if cheeks:
            C = mat('joue', cheek_col, 0.7)
            decal('joue', surf, ex + sgn * eye_r * 0.55, z0 - eye_h * 1.25, R_ell(eye_r * 0.62, eye_r * 0.36), C, h=dome(0.002), off=0.0012, d=d)
    md = mouth_dz if mouth_dz is not None else eye_h * 1.35
    mw = mouth_w or eye_r * 0.75
    if mouth == 'open':
        M = mat('bouche', 0x5c1010, 0.5); L = mat('langue', 0xf06478, 0.5)
        m = decal('bouche', surf, x0, z0 - md, R_mouth(mw, mw * 0.95), M, h=lambda r: 0.0015, off=0.0015, d=d)
        sm = Surf(m)
        decal('langue', sm, x0, z0 - md - mw * 0.42, R_ell(mw * 0.55, mw * 0.3), L, h=dome(0.0015), off=0.001, d=d)
    elif mouth == 'smile':
        M = mat('bouche', 0x5c1010, 0.5)
        pts = []
        for k in range(7):
            t = (k / 6 - 0.5) * 2
            hl, hn = surf.hit(x0 + t * mw, z0 - md + t * t * mw * 0.45, d)[:2]
            pts.append(hl + hn * 0.005)
        tube('bouche', pts, mw * 0.11, M)
    return out

# ---------------------------------------------------------------- export
def finish(key, arm, body, out_dir=None):
    bpy.ops.object.select_all(action='DESELECT')
    inv = body.matrix_world.inverted()
    objs = []
    for o, bone in PARTS:
        if o.type != 'MESH': o = to_mesh(o)
        o.vertex_groups.clear()
        vg = o.vertex_groups.new(name=bone)
        vg.add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
        objs.append(o)
    if any(o.data.color_attributes.get('Col') for o in objs):
        for o in objs + [body]:
            me = o.data
            if not me.color_attributes.get('Col'):
                ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
                for d in ca.data: d.color = (1, 1, 1, 1)
    if os.environ.get('ZDBG'):
        import collections; c = collections.Counter()
        for o in objs: c[o.name.split('.')[0].split('_m')[0]] += len(o.data.vertices)
        print('PARTS', c.most_common(12), 'total', sum(c.values()))
    for o in objs: o.select_set(True)
    body.select_set(True); bpy.context.view_layer.objects.active = body
    bpy.ops.object.join()
    # hauteur
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); e = body.evaluated_get(dg); me = e.to_mesh()
    zs = [(e.matrix_world @ v.co) for v in me.vertices]
    mn = Vector((min(p.x for p in zs), min(p.y for p in zs), min(p.z for p in zs)))
    mx = Vector((max(p.x for p in zs), max(p.y for p in zs), max(p.z for p in zs)))
    e.to_mesh_clear()
    out = os.path.join(out_dir or os.path.join(ROOT, 'models'), key + '.glb')
    bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); body.select_set(True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_skins=True,
                              export_animations=True, export_yup=True, export_apply=False, export_texcoords=False)
    H = mx.z - mn.z
    print('HAUTEUR %s %.4f  H_FIX %.3f / 1.2  largeur %.3f  prof %.3f  minz %.3f' % (key, H, H, mx.x - mn.x, mx.y - mn.y, mn.z))
    return H

def stub_arms(col, sh=(0.40, 0.58), hand=(0.57, 0.36), r=0.075, r2=None, y=0.0, name='bras', material=None, shape=None):
    """Bras courts et ronds (comme sur les images 2D), attachés aux os des bras."""
    M = material or mat('bras', col, 0.55)
    r2 = r2 or r * 1.1
    for sgn, bone in ((1, 'LeftArm'), (-1, 'RightArm')):
        a = Vector((sgn * sh[0], y, sh[1])); b = Vector((sgn * hand[0], y, hand[1]))
        if shape:
            shape(sgn, bone, M)
            continue
        mid = (a + b) / 2 + Vector((sgn * 0.01, 0, 0.01))
        tube(name, [a, mid, b], 1.0, M, bone=bone, taper=[r, (r + r2) / 2, r2])
        ell(name + '_main', tuple(b), (r2, r2 * 0.9, r2), M, bone=bone)

def stub_legs(col, x=0.16, top=0.30, r=0.075, foot=(0.085, 0.11, 0.05), foot_col=None, y=0.0, material=None, foot_mat=None, foot_dy=-0.025, toes=0):
    """Jambes courtes et pieds ronds, attachés aux os des cuisses."""
    M = material or mat('jambe', col, 0.55)
    FM = foot_mat or (mat('pied', foot_col, 0.55) if foot_col is not None else M)
    for sgn, bone in ((1, 'LeftUpLeg'), (-1, 'RightUpLeg')):
        tube('jambe', [(sgn * x, y, top), (sgn * x, y, (top + foot[2]) / 2), (sgn * x, y, foot[2] + 0.01)], 1.0, M, bone=bone, taper=[r, r, r * 0.95])
        if toes:
            for k in range(toes):
                t = (k - (toes - 1) / 2) * 0.55
                a = Vector((sgn * x, y, foot[2])); b = Vector((sgn * x + t * foot[0] * 0.9, y - foot[1] * 1.1, 0.022))
                tube('doigt', [a, (a + b) / 2 + Vector((0, 0, 0.005)), b], 1.0, FM, bone=bone, taper=[foot[2] * 0.6, foot[2] * 0.5, foot[2] * 0.45])
                ell('bout', tuple(b), (foot[2] * 0.45,) * 3, FM, bone=bone)
        else:
            sq('pied', (sgn * x, y + foot_dy, foot[2]), foot, p=2.6, material=FM, bone=bone,
               deform=lambda q, P, h=foot[2]: Vector((P.x, P.y, max(P.z, -h + 0.004) if P.z < 0 else P.z)))

# ---------------------------------------------------------------- outils supplémentaires
def R_poly(pts):
    """Forme 2D étoilée autour de (0,0) donnée par un polygone [(u,v),...] -> R(theta)."""
    P = [Vector((a, b)) for a, b in pts]
    def R(t):
        d = Vector((math.cos(t), math.sin(t))); best = 0.0
        for i in range(len(P)):
            a, b = P[i], P[(i + 1) % len(P)]
            e = b - a; den = d.x * (-e.y) - d.y * (-e.x)
            if abs(den) < 1e-12: continue
            s_ = (a.x * (-e.y) - a.y * (-e.x)) / den
            u_ = (d.x * a.y - d.y * a.x) / den
            if s_ > 0 and -1e-9 <= u_ <= 1 + 1e-9: best = max(best, s_)
        return best
    return R

def heart_pts(w, h, n=48):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        x = 16 * math.sin(t) ** 3; y = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((x / 17 * w, (y + 2.5) / 17 * h))
    return pts

def star_pts(ro, ri, n=5, a0=math.pi / 2):
    return [((ro if i % 2 == 0 else ri) * math.cos(a0 + math.pi * i / n), (ro if i % 2 == 0 else ri) * math.sin(a0 + math.pi * i / n)) for i in range(2 * n)]

def slab(name, pts, thick, material, origin=(0, 0, 0), u=(1, 0, 0), v=(0, 0, 1), bone='Spine01', bevel=None, smooth_pts=True):
    """Plaque arrondie (aile, feuille, nageoire, étoile...) : contour 2D [(a,b)] dans le plan (u,v) posé en origin."""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    b = bevel if bevel is not None else thick * 0.45
    cu.extrude = max(thick / 2 - b, 0.0005); cu.bevel_depth = b; cu.bevel_resolution = 3; cu.resolution_u = 8
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1); sp.use_cyclic_u = True
    for bp, (a, c) in zip(sp.bezier_points, pts):
        bp.co = (a, c, 0); bp.handle_left_type = bp.handle_right_type = ('AUTO' if smooth_pts else 'VECTOR')
    o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o)
    U = Vector(u).normalized(); V = Vector(v).normalized(); N = U.cross(V).normalized(); V = N.cross(U)
    M = Matrix((U, V, N)).transposed().to_4x4(); M.translation = Vector(origin)
    o.matrix_world = M
    o = to_mesh(o)
    me = o.data
    for vv in me.vertices: vv.co = o.matrix_world @ vv.co
    o.matrix_world = Matrix.Identity(4)
    me.materials.append(material)
    for p in me.polygons: p.use_smooth = True
    return add(o, bone) if bone else o

def ring_on(name, surf, cx, cz, rx, rz, r, material, n=24, d=(0, 1, 0), off=0.0, bone='Spine01'):
    """Bourrelet qui suit la surface autour d'un ovale (bord de capuche, bouche de requin...)."""
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        hl, hn = surf.hit(cx + rx * math.cos(a), cz + rz * math.sin(a), d)[:2]
        if hl is None: continue
        pts.append(hl + hn * off)
    return tube(name, pts, r, material, bone=bone, cyclic=True)

def belt(name, surf, z, hgt, thick, material, cx=0.0, cy=0.0, n=64, tilt=0.0, bone='Spine01', a0=0.0, a1=2 * math.pi, closed=True):
    """Bande qui fait le tour du corps à la hauteur z (ceinture, bandeau, col...). tilt : pente (dz par x)."""
    bm = bmesh.new(); rows = []
    m = n if closed else n + 1
    for k in range(3):
        dz = (k - 1) * hgt / 2; row = []
        for i in range(m):
            a = a0 + (a1 - a0) * i / n
            dirv = Vector((math.cos(a), math.sin(a), 0))
            zz = z + dz + tilt * dirv.x
            o = Vector((cx, cy, zz)) + dirv * 3
            hl, hn = surf.bvh.ray_cast(o, -dirv)[:2]
            if hl is None: hl = Vector((cx, cy, zz)); hn = dirv
            prof = thick * (1.0 if k == 1 else 0.55)
            row.append(bm.verts.new(hl + dirv * prof))
        rows.append(row)
    inner = []
    for k in (0, 2):
        row = []
        for i in range(m):
            a = a0 + (a1 - a0) * i / n
            dirv = Vector((math.cos(a), math.sin(a), 0))
            row.append(bm.verts.new(rows[k][i].co - dirv * thick * 2.0))
        inner.append(row)
    ring = [inner[0], rows[0], rows[1], rows[2], inner[1]]
    for k in range(len(ring) - 1):
        for i in range(n if closed else n):
            j = (i + 1) % m if closed else i + 1
            bm.faces.new((ring[k][i], ring[k][j], ring[k + 1][j], ring[k + 1][i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    o = _obj(name, bm, material)
    sub = o.modifiers.new('s', 'SUBSURF'); sub.levels = 1
    o = to_mesh(o)
    return add(o, bone) if bone else o

def stripes(o, normal, cuts, mats):
    """Coupe l'objet par des plans (normale, décalages) et donne un matériau par bande (len(mats)=len(cuts)+1)."""
    me = o.data
    for m in mats:
        if m.name not in [x.name for x in me.materials]: me.materials.append(m)
    idx = {m.name: [x.name for x in me.materials].index(m.name) for m in mats}
    bm = bmesh.new(); bm.from_mesh(me)
    N = Vector(normal).normalized()
    for c in cuts:
        geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
        bmesh.ops.bisect_plane(bm, geom=geom, plane_co=N * c, plane_no=N)
    for f in bm.faces:
        d = f.calc_center_median().dot(N)
        k = sum(1 for c in cuts if d > c)
        f.material_index = idx[mats[k].name]
    bm.to_mesh(me); bm.free()
    return o

def gradient(o, fn):
    """Dégradé doux : couleur par sommet, fn(point monde) -> 0xRRGGBB. Le matériau doit être créé par gmat()."""
    me = o.data
    ca = me.color_attributes.get('Col') or me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for v in me.vertices:
        c = fn(o.matrix_world @ v.co)
        ca.data[v.index].color = (lin((c >> 16) & 255), lin((c >> 8) & 255), lin(c & 255), 1)
    return o

def gmat(name, rough=0.5):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    ca = nt.nodes.new('ShaderNodeVertexColor'); ca.layer_name = 'Col'
    nt.links.new(ca.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    MATS[name] = m
    return m

def mix(c1, c2, t):
    t = max(0.0, min(1.0, t))
    return sum(int(((c1 >> s) & 255) * (1 - t) + ((c2 >> s) & 255) * t) << s for s in (16, 8, 0))

def multi(stops, t):
    """Dégradé à plusieurs couleurs : stops = [(t, 0xRRGGBB), ...]"""
    for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
        if t <= t1: return mix(c0, c1, (t - t0) / max(t1 - t0, 1e-6))
    return stops[-1][1]

def hand_pos(sgn, sh=(0.40, 0.58), hand=(0.57, 0.36)):
    return Vector((sgn * hand[0], 0, hand[1]))
