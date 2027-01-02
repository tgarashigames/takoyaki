# 最初の1枚: ふつうのティッシュ
import sys;sys.path.insert(0,'/tmp/t')
import rn,bpy,math,json
rn.reset(int(sys.argv[-1]));rn.lights();c,s=math.cos(rn.EL),math.sin(rn.EL);X=.06
def f(u,v):
    k=2*u-1;w=.085+.36*v**1.5;y=v*(1.38-.62*abs(k)**1.25-.10*math.sin(u*9+.5)*abs(k));a=.022+.05*v*(1-.35*v)
    x=w*k*(1-.12*v*math.sin(u*5))+.02*math.sin(v*5+1)*(1-v)+X*v
    z=a*math.sin(u*31+1.2*math.sin(v*3+u*4))+.05*v*math.sin(u*7+v*3)+.012*math.sin(v*17+u*23)*v
    return(x,z,y)
V=[];nu,nv=260,160
for j in range(nv):
    for i in range(nu):V.append(f(i/(nu-1),j/(nv-1)))
F=[(j*nu+i,j*nu+i+1,(j+1)*nu+i+1,(j+1)*nu+i) for j in range(nv-1) for i in range(nu-1)]
me=bpy.data.meshes.new('t');me.from_pydata(V,[],F);me.polygons.foreach_set('use_smooth',[True]*len(F));o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o)
m=bpy.data.materials.new('p');m.use_nodes=True;t=m.node_tree;L=t.links.new;p=[n for n in t.nodes if n.type=='BSDF_PRINCIPLED'][0];p.inputs['Base Color'].default_value=(.95,.95,.94,1);p.inputs['Roughness'].default_value=.95;p.inputs['Subsurface Weight'].default_value=.3;p.inputs['Subsurface Scale'].default_value=.03
tr=rn.nd(t,'ShaderNodeBsdfTranslucent');tr.inputs[0].default_value=(.95,.95,.94,1);mx=rn.nd(t,'ShaderNodeMixShader');mx.inputs[0].default_value=.35;out=[n for n in t.nodes if n.type=='OUTPUT_MATERIAL'][0];L(p.outputs[0],mx.inputs[1]);L(tr.outputs[0],mx.inputs[2]);L(mx.outputs[0],out.inputs[0])
z=rn.nd(t,'ShaderNodeTexNoise');z.inputs['Scale'].default_value=22;z.inputs['Detail'].default_value=6;b=rn.nd(t,'ShaderNodeBump');b.inputs['Strength'].default_value=.3;b.inputs['Distance'].default_value=.02;L(z.outputs[0],b.inputs['Height']);L(b.outputs[0],p.inputs['Normal']);me.materials.append(m)
rn.cam(0,0,1.2,1.5,520);k=bpy.context.scene.camera;y=.7;k.location.z+=y*c;k.location.y+=y*s;rn.shoot('/tmp/t/out/tissue.png')
