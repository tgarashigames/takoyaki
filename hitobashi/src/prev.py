import bpy,pickle,numpy as np,sys
R=pickle.load(open('/tmp/w/h/all.pkl','rb'));bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
exs=sys.argv[2].split(',') if len(sys.argv)>2 else ['']*8
def mat(t,al):
    m=bpy.data.materials.new('m');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];i=nt.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(t,check_existing=True);nt.links.new(i.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.6
    if al:nt.links.new(i.outputs[1],b.inputs['Alpha'])
    return m
for k,(n,ps) in enumerate(R):
    for p in ps:
        v=p['p'].copy()
        for e in exs[k].split('+'):
            if e and e in p['ex']:v+=p['ex'][e]
        f=1 if k%2==0 else -1
        v=np.c_[v[:,0]*f,-v[:,2]*f+k*.5*-1,v[:,1]] # blender z-up
        v[:,0]-=f*.15
        me=bpy.data.meshes.new(n);me.from_pydata(v.tolist(),[],p['i'].tolist());me.update()
        uv=me.uv_layers.new();ix=p['i'].ravel();uv.data.foreach_set('uv',p['uv'][ix].ravel());me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
        o=bpy.data.objects.new(n,me);sc.collection.objects.link(o);me.materials.append(mat(p['tex'],p['name'] not in('skin','eye')))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.6,.7,.85,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
l=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN'));l.data.energy=3;l.data.angle=.05;l.rotation_euler=(.6,.5,0);sc.collection.objects.link(l)
c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(c);sc.camera=c;c.data.type='ORTHO'
z=sys.argv[3].split(',') if len(sys.argv)>3 else ['0','-1.75','4.2']
c.location=(float(z[0]),float(z[1]),5);c.data.ortho_scale=float(z[2])
sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.use_denoising=True;sc.render.resolution_x=1000;sc.render.resolution_y=1000;sc.view_settings.view_transform='AgX' if 0 else 'Standard';sc.render.filepath=sys.argv[1];bpy.ops.render.render(write_still=True)
