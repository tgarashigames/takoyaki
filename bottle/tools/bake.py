import sys,time;sys.path.insert(0,'/tmp/w')
from shade import *
import numpy as np
which=sys.argv[1];spp=int(sys.argv[2]);bpy.ops.wm.open_mainfile(filepath='/tmp/w/room0.blend');shade();lights(lamp=which=='lamp',candle=which=='candle');cyc(spp);sc=bpy.context.scene;sc.cycles.use_adaptive_sampling=False
sc.render.threads_mode='FIXED';sc.render.threads=2
ob=bpy.data.objects;static=['static'];mov=[o.name for o in ob if o.type=='MESH' and o.name not in('static','pane','key')]
def bake(names,hide,size,out,direct):
    for o in ob:
        if o.type=='MESH':o.hide_render=o.name in hide
    img=bpy.data.images.new(out,size,size,float_buffer=True);img.colorspace_settings.name='Non-Color'
    for m in bpy.data.materials:
        if not m.node_tree:continue
        n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=img;m.node_tree.nodes.active=n
    bpy.ops.object.select_all(action='DESELECT')
    for n in names:ob[n].select_set(True);ob[n].data.uv_layers.active=ob[n].data.uv_layers['LM']
    bpy.context.view_layer.objects.active=ob[names[0]]
    bpy.ops.object.bake(type='DIFFUSE',pass_filter={'INDIRECT'}|({'DIRECT'} if direct else set()),margin=6,margin_type='EXTEND',use_clear=True)
    a=np.zeros(size*size*4,'f4');img.pixels.foreach_get(a);np.save(f'/tmp/w/lm_{out}.npy',a.reshape(size,size,4)[...,:3]);print('BAKED',out,a.max(),a.mean(),time.process_time(),flush=True)
t=which=='candle'
if len(sys.argv)>3:bake(static,mov,512,which+'_test',t);sys.exit()
bake([m for m in mov if m!='lamp'],[],1024,which+'_mov',t);bake(['lamp'],[],1024,which+'_lampobj',True);bake(static,['shelf','trunk','trunklid','ball','lid','jug','chair','door'],2048,which+'_static',t)
