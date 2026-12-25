import sys;sys.path.insert(0,'/tmp/w')
from shade import *
import numpy as np
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.mesh.primitive_plane_add(size=.2);cyc(16);o=bpy.context.object;m=bpy.data.materials.new('m');m.use_nodes=True;o.data.materials.append(m);i=bpy.data.images.new('i',8,8,float_buffer=True);t=m.node_tree.nodes.new('ShaderNodeTexImage');t.image=i;m.node_tree.nodes.active=t
l=bpy.data.lights.new('L','POINT');l.energy=75;q=bpy.data.objects.new('L',l);q.location=(0,0,2);bpy.context.scene.collection.objects.link(q)
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT'});a=np.array(i.pixels[:]).reshape(-1,4);print('CAL',a.mean(0)*4,75/(4*np.pi**2),75/(4*np.pi))
