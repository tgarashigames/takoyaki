import bpy,numpy as np
bpy.ops.wm.open_mainfile(filepath='/tmp/w/train.blend')
o=bpy.data.objects['static'];me=o.data;n=len(me.polygons);no=np.zeros(len(me.loops)*3,'f4');me.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3)
fn=np.zeros(n*3,'f4');me.polygon_normals.foreach_get('vector',fn);fn=fn.reshape(-1,3);tot=np.zeros(n,'i4');me.polygons.foreach_get('loop_total',tot);id=np.repeat(np.arange(n),tot)
bad=np.zeros(n,bool);np.logical_or.at(bad,id,(no*fn[id]).sum(1)<.8);sm=np.zeros(n,bool);me.polygons.foreach_get('use_smooth',sm);print('flat',bad.sum(),n);sm&=~bad;me.polygons.foreach_set('use_smooth',sm);me.update();bpy.ops.wm.save_mainfile()
