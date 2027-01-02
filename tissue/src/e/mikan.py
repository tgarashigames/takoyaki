# みかん（10人のうちの1人）。下の端が 0、直径 .36m
import sys;sys.path.insert(0,'/tmp/t')
import rn,bpy,math
rn.reset(int(sys.argv[-1]));rn.lights();R=.18;K=.86
bpy.ops.mesh.primitive_uv_sphere_add(segments=160,ring_count=100,radius=R);o=bpy.context.object;me=o.data
for v in me.vertices:
    x,y,z=v.co;r=math.hypot(x,y)/R;a=math.atan2(y,x);d=math.exp(-(r/.20)**2)*.13 if z>0 else 0
    v.co=(x*(1+.012*math.cos(5*a)),y*(1+.012*math.cos(5*a)),(z*(1+.02*math.sin(3*a)*r)-d*R)*K)
me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o.location=(0,0,R*K)
m=bpy.data.materials.new('o');m.use_nodes=True;t=m.node_tree;L=t.links.new;p=[n for n in t.nodes if n.type=='BSDF_PRINCIPLED'][0];I=p.inputs;I['Roughness'].default_value=.38;I['Subsurface Weight'].default_value=.15;I['Subsurface Scale'].default_value=.01;I['Coat Weight'].default_value=.15
tc=rn.nd(t,'ShaderNodeTexCoord');z=rn.nd(t,'ShaderNodeTexNoise');z.inputs['Scale'].default_value=9;L(tc.outputs['Object'],z.inputs['Vector']);c=rn.nd(t,'ShaderNodeValToRGB');c.color_ramp.elements[0].color=(.80,.17,.008,1);c.color_ramp.elements[1].color=(.95,.31,.015,1);c.color_ramp.elements[0].position=.35;c.color_ramp.elements[1].position=.7;L(z.outputs[0],c.inputs[0]);L(c.outputs[0],I['Base Color'])
v=rn.nd(t,'ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=75;L(tc.outputs['Object'],v.inputs['Vector']);b=rn.nd(t,'ShaderNodeBump');b.inputs['Strength'].default_value=.35;b.inputs['Distance'].default_value=.003;L(v.outputs['Distance'],b.inputs['Height']);L(b.outputs[0],I['Normal']);me.materials.append(m)
# へた
g=bpy.data.materials.new('g');g.use_nodes=True;q=[n for n in g.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0];q.inputs['Base Color'].default_value=(.13,.22,.04,1);q.inputs['Roughness'].default_value=.7
V=[(0,0,.012)];n=100
for k in range(n):
    a=2*math.pi*k/n;r=.016+.019*abs(math.cos(2.5*a))**1.5;V.append((r*math.cos(a),r*math.sin(a),.006-.1*r))
h=bpy.data.meshes.new('h');h.from_pydata(V,[],[(0,k+1,(k+1)%n+1) for k in range(n)]);ho=bpy.data.objects.new('h',h);bpy.context.collection.objects.link(ho);ho.location=(0,0,R*K*2-.022);h.materials.append(g);ho.modifiers.new('s','SOLIDIFY').thickness=.005
bpy.ops.mesh.primitive_cylinder_add(radius=.008,depth=.022,location=(0,0,R*K*2-.008));bpy.context.object.data.materials.append(g)
c_,s_=math.cos(rn.EL),math.sin(rn.EL);rn.cam(0,0,.5,.5,800);k=bpy.context.scene.camera;y=.2;k.location.z+=y*c_;k.location.y+=y*s_;rn.shoot('/tmp/t/out/mikan.png')
