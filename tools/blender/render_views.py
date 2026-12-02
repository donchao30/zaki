# Rendu 4 vues (face, 3/4, profil, dos) d'un .glb, fond transparent, en pose de repos.
# python3 render_views.py in.glb out_prefix [size] [views=face,tq,side,back]
import bpy, sys, math
from mathutils import Vector
a = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
src, out = a[0], a[1]
size = int(a[2]) if len(a) > 2 else 512
views = (a[3] if len(a) > 3 else 'face,tq,side,back').split(',')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
for o in list(bpy.data.objects):
    if o.name.startswith('Icosphere'): bpy.data.objects.remove(o)
for o in bpy.data.objects:
    if o.type == 'ARMATURE':
        o.animation_data_clear() if o.animation_data else None
        for pb in o.pose.bones: pb.matrix_basis.identity()
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
mn = Vector((1e9,)*3); mx = Vector((-1e9,)*3)
for o in bpy.data.objects:
    if o.type != 'MESH': continue
    e = o.evaluated_get(dg); me = e.to_mesh()
    for v in me.vertices:
        w = e.matrix_world @ v.co
        mn = Vector(map(min, mn, w)); mx = Vector(map(max, mx, w))
    e.to_mesh_clear()
c = (mn+mx)/2; h = mx.z-mn.z
print('BBOX', tuple(round(x,3) for x in mn), tuple(round(x,3) for x in mx), 'H', round(h,4))
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.device = 'CPU'
try: sc.cycles.use_denoising = True
except: pass
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = size
sc.view_settings.view_transform = 'Standard'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.7
def light(n, rot, e):
    L = bpy.data.lights.new(n, 'SUN'); L.energy = e; L.angle = 0.3
    o = bpy.data.objects.new(n, L); sc.collection.objects.link(o); o.rotation_euler = [math.radians(x) for x in rot]
light('k', (50, 0, -30), 3.2); light('f', (60, 0, 140), 1.2); light('r', (-30, 0, 180), 1.0)
cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'
co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
cam.ortho_scale = max(h, mx.x-mn.x, mx.y-mn.y) * 1.12
# glTF : avant du perso = -Y dans Blender
ang = {'face': 0, 'tq': 35, 'side': 90, 'back': 180}
for vname in views:
    t = math.radians(ang[vname])
    d = Vector((math.sin(t), -math.cos(t), 0.08)).normalized() * 10
    co.location = c + d
    co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f'{out}_{vname}.png'
    bpy.ops.render.render(write_still=True)
