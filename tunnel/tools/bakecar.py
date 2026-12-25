import bpy,numpy as np,sys,time
bpy.ops.wm.open_mainfile(filepath='/tmp/w/train.blend');sc=bpy.context.scene;S=int(sys.argv[1]);N=int(sys.argv[2])
sc.render.engine='CYCLES';sc.cycles.samples=N;sc.cycles.max_bounces=6;sc.cycles.diffuse_bounces=5;sc.cycles.sample_clamp_indirect=4
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
o=bpy.data.objects['static'];bpy.data.objects['pane'].hide_render=False
p=bpy.data.materials['pane'].node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(.01,.012,.015,1);p.inputs['Roughness'].default_value=.05
if 'pano' in sys.argv:
    c=bpy.data.cameras.new('c');c.type='PANO';c.panorama_type='EQUIRECTANGULAR';k=bpy.data.objects.new('c',c);sc.collection.objects.link(k);sc.camera=k;k.location=(0,.8,1.2);k.rotation_euler=(np.pi/2,0,0)
    sc.render.resolution_x=512;sc.render.resolution_y=256;sc.cycles.samples=96;sc.render.image_settings.file_format='OPEN_EXR';sc.render.filepath='/tmp/w/pano.exr';bpy.ops.render.render(write_still=True)
    i=bpy.data.images.load('/tmp/w/pano.exr');a=np.zeros(512*256*4,'f4');i.pixels.foreach_get(a);np.save('/tmp/w/pano.npy',a.reshape(256,512,4)[...,:3]);sys.exit()
for m in o.data.materials:
    if m.name=='steel':m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.0
i=bpy.data.images.new('lm',S,S,float_buffer=True)
for m in o.data.materials:
    n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=i;m.node_tree.nodes.active=n
o.data.uv_layers.active=o.data.uv_layers['LM'];bpy.context.view_layer.objects.active=o;o.select_set(True)
t=time.time();sc.render.bake.margin=3;bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=3);a=np.zeros(S*S*4,'f4');i.pixels.foreach_get(a);np.save('/tmp/w/lm.npy',a.reshape(S,S,4)[...,:3]);print('baked',S,N,time.time()-t)
