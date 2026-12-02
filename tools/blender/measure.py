# Hauteur (pose de repos) de chaque modèle : python3 measure.py clé...
import bpy, sys
from mathutils import Vector
for k in sys.argv[1:]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath='../../models/%s.glb' % k)
    for o in bpy.data.objects:
        if o.type == 'ARMATURE':
            for pb in o.pose.bones: pb.matrix_basis.identity()
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); zs = []
    for o in bpy.data.objects:
        if o.type != 'MESH' or o.name.startswith('Icosphere'): continue
        e = o.evaluated_get(dg); me = e.to_mesh(); zs += [(e.matrix_world @ v.co).z for v in me.vertices]; e.to_mesh_clear()
    print('H', k, round(max(zs) - min(zs), 3))
