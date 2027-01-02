# 壁の絵（1階ぶん 3.6m×3.2m を1枚）と、床・天井を Blender で描く。 python scene.py <tex> <out> <名前,名前…> <横の画素> <サンプル数>
# 壁は y=0 の面。カメラは -y 側から、まっすぐ見る（平行投影）。x=-1.8〜1.8、z=0〜3.2
import bpy,sys,math,random
TX,OUT,NAMES,W,SPP=sys.argv[1],sys.argv[2],sys.argv[3].split(','),int(sys.argv[4]),int(sys.argv[5])
def mat(n,c,r=.5,m=0,e=0,tex=None,tr=0,bump=0,bs=60):
    M=bpy.data.materials.new(n);M.use_nodes=True;t=M.node_tree;b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m;b.inputs['Transmission Weight'].default_value=tr
    if e:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=e
    if tex:
        i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(f'{TX}/{tex}.png');t.links.new(i.outputs[0],b.inputs['Base Color'])
        if e:t.links.new(i.outputs[0],b.inputs['Emission Color'])
    if bump:
        g=t.nodes.new('ShaderNodeNewGeometry');no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=bs;no.inputs['Detail'].default_value=6;t.links.new(g.outputs['Position'],no.inputs['Vector'])
        p=t.nodes.new('ShaderNodeBump');p.inputs['Strength'].default_value=bump;p.inputs['Distance'].default_value=.003;t.links.new(no.outputs[0],p.inputs['Height']);t.links.new(p.outputs[0],b.inputs['Normal'])
        # しみ：大きなむら
        n2=t.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=1.3;n2.inputs['Detail'].default_value=8;t.links.new(g.outputs['Position'],n2.inputs['Vector'])
        mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=.35;mr.inputs[2].default_value=.7;mr.inputs[3].default_value=.84;mr.inputs[4].default_value=1.04;t.links.new(n2.outputs[0],mr.inputs[0])
        mx=t.nodes.new('ShaderNodeVectorMath');mx.operation='SCALE';mx.inputs[0].default_value=c;t.links.new(mr.outputs[0],mx.inputs['Scale']);t.links.new(mx.outputs[0],b.inputs['Base Color'])
    return M
def wood(n,c1,c2,r=.45,sc=(1.2,14,14)):
    M=mat(n,c1,r);t=M.node_tree;b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');g=t.nodes.new('ShaderNodeNewGeometry');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=sc;no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.2;no.inputs['Detail'].default_value=9;no.inputs['Distortion'].default_value=.6;cr=t.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.36;cr.color_ramp.elements[1].position=.66;cr.color_ramp.elements[0].color=(*c1,1);cr.color_ramp.elements[1].color=(*c2,1)
    for a,bb in[(g.outputs['Position'],mp.inputs[0]),(mp.outputs[0],no.inputs['Vector']),(no.outputs[0],cr.inputs[0]),(cr.outputs[0],b.inputs['Base Color'])]:t.links.new(a,bb)
    return M
def box(x0,x1,y0,y1,z0,z1,m,bev=.004,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));o=bpy.context.object;o.scale=(x1-x0,y1-y0,z1-z0);o.data.materials.append(m);bpy.ops.object.transform_apply(location=False,rotation=False)
    if bev:q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=3
    if rot:o.rotation_euler=rot
    return o
def sign(x0,x1,z0,z1,y,tex,e=0,r=.6):
    me=bpy.data.meshes.new('q');me.from_pydata([(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],[],[(0,1,2,3)]);uv=me.uv_layers.new()
    for i,u in enumerate([(0,0),(1,0),(1,1),(0,1)]):uv.data[i].uv=u
    me.materials.append(mat(tex,(1,1,1),r,tex=tex,e=e));o=bpy.data.objects.new('q',me);bpy.context.scene.collection.objects.link(o);return o
def cyl(x,y,z,r,d,m,rot=(0,0,0),v=48):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=(x,y,z),rotation=rot,vertices=v);o=bpy.context.object;o.data.materials.append(m);bpy.ops.object.shade_smooth_by_angle();return o
def rod(a,b,r,m):
    from mathutils import Vector
    a,b=Vector(a),Vector(b);d=b-a;o=cyl(*((a+b)/2),r,d.length,m);o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');return o
def sph(x,y,z,r,m,s=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),segments=40,ring_count=24);o=bpy.context.object;o.scale=s;o.data.materials.append(m);bpy.ops.object.shade_smooth();return o
def ladder(x,z0,h,alu,y=-.05,tilt=.0,w=.46):   # たたんで立てかけた脚立
    for dy in(0,.07):
        for s in(-1,1):rod((x+s*w/2,y-.16-dy,z0),(x+s*w*.34,y-.02-dy,z0+h),.017,alu)
        n=int(h/.28)
        for i in range(1,n):
            k=i/n;ww=w*(1-.32*k)/2;box(x-ww,x+ww,y-.16-dy+.14*k-.03,y-.16-dy+.14*k+.03,z0+h*k-.012,z0+h*k+.012,alu,.003)
    box(x-w*.36,x+w*.36,y-.13,y+.02,z0+h-.01,z0+h+.03,alu)
def bulb(x,y,z,s,glass,brass):
    sph(x,y,z,.05*s,glass,(1,1,1.08));cyl(x,y,z+.062*s,.02*s,.05*s,brass)
def room():
    S=bpy.context.scene;pl=mat('pl',(.66,.585,.45),.9,bump=.35)
    box(-1.9,1.9,0,.1,-.3,3.5,pl,0)
    beam=wood('beam',(.16,.085,.04),(.26,.15,.075))
    for z in(0,3.2):box(-1.9,1.9,-.045,.02,z-.055,z+.055,beam,.006)     # 階のさかいの木
    for x in(-1.55,1.55):box(x-.05,x+.05,-.03,.02,-.3,3.5,wood('post',(.18,.1,.05),(.28,.165,.085),sc=(14,14,1.2)),.006)
    return dict(pl=pl,beam=beam,alu=mat('alu',(.68,.69,.7),.3,1),wht=mat('wht',(.82,.81,.78),.45),dark=mat('dk',(.03,.03,.035),.4),red=mat('red',(.55,.02,.015),.25),glass=mat('gl',(.9,.93,.95),.05,0,tr=.9),brass=mat('br',(.75,.55,.25),.3,1),beam2=wood('w2',(.3,.17,.08),(.45,.28,.14)))
def sky(w=512,h=512):
    import numpy as np
    from PIL import Image
    rs=np.random.RandomState(4);n=sum(np.array(Image.fromarray((rs.rand(2**k,2**k)*255).astype('uint8')).resize((w,h),Image.BICUBIC),float)/2**k for k in range(2,7));n=(n-n.min())/(n.max()-n.min());c=np.clip((n-.45)*3.2,0,1)[...,None];a=np.array([120,172,226.]);Image.fromarray((a*(1-c)+np.array([250,250,252.])*c).astype('uint8')).save(f'{TX}/sky.png')
def window(x,z,w,h,M):
    sign(x-w/2,x+w/2,z-h/2,z+h/2,-.012,'sky',e=1.5)
    for a in((x-w/2-.05,x-w/2,z-h/2-.05,z+h/2+.05),(x+w/2,x+w/2+.05,z-h/2-.05,z+h/2+.05),(x-w/2,x+w/2,z+h/2,z+h/2+.05),(x-w/2-.03,x+w/2+.03,z-h/2-.05,z-h/2),(x-.018,x+.018,z-h/2,z+h/2)):box(a[0],a[1],-.06,0,a[2],a[3],M['alu'])
def s0(M):
    box(-1.9,1.9,-.022,0,0,.95,M['beam2'],0);box(-1.9,1.9,-.05,0,.93,.99,M['beam']);box(-1.9,1.9,-.035,0,0,.12,M['beam'])
    for i in range(-9,10):box(i*.2-.003,i*.2+.003,-.025,0,.12,.93,M['dark'],0)
    ladder(.86,.0,1.95,M['alu']);sign(.63,1.09,1.02,1.35,-.245,'kya')
    sign(-1.02,-.62,1.35,1.83,-.008,'cal');cyl(-.82,-.03,2.36,.2,.06,M['dark'],(math.pi/2,0,0));o=sign(-1.0,-.64,2.18,2.54,-.062,'clk');cut(o,.175)
    cyl(-.95,-.13,.3,.075,.44,M['red']);cyl(-.95,-.13,.55,.03,.08,M['dark']);rod((-.95,-.13,.57),(-.85,-.16,.5),.012,M['dark'])
def cut(o,r):   # 四角い絵を丸く
    me=o.data;c=sum((v.co for v in me.vertices),start=me.vertices[0].co*0)/4;n=48;y=c.y
    nm=bpy.data.meshes.new('c');nm.from_pydata([(c.x+r*math.cos(2*math.pi*i/n),y,c.z+r*math.sin(2*math.pi*i/n)) for i in range(n)],[],[tuple(range(n))]);uv=nm.uv_layers.new()
    for l in nm.loops:v=nm.vertices[l.vertex_index].co;uv.data[l.index].uv=(.5+(v.x-c.x)/r*.5,.5+(v.z-c.z)/r*.5)
    nm.materials.append(me.materials[0]);o.data=nm
def s1(M):
    window(-.82,1.55,.62,1.15,M);sign(.6,1.06,1.0,1.41,-.008,'kou')
    box(.48,1.2,-.22,0,2.15,2.44,M['wht'],.03);box(.53,1.15,-.226,-.1,2.17,2.21,M['dark'],.004);rod((1.12,-.05,2.15),(1.12,-.05,1.75),.018,M['wht'])
def door(x,z,M):
    box(x-.4,x+.4,-.04,0,z,z+2.02,M['beam'],.006);box(x-.34,x+.34,-.055,0,z+.02,z+1.96,M['beam2'],.006);
    for a in(.2,1.1):box(x-.24,x+.24,-.062,0,z+a,z+a+.68,M['beam2'],.012)
    sph(x-.27,-.1,z+.98,.03,M['brass']);cyl(x-.27,-.07,z+.98,.014,.05,M['brass'],(math.pi/2,0,0))
def s2(M):
    door(.82,.62,M);sign(.67,.97,2.3,2.42,-.065,'nikai');box(.5,1.14,-.2,0,.56,.6,M['beam'])
    sl=mat('sl',(.35,.04,.05),.7);[box(x-.045,x+.045,-.2,-.02,.6,.66,sl,.02) for x in(.68,.79)]
    box(-.9,-.74,-.014,0,1.3,1.54,M['wht'],.008);box(-.845,-.795,-.026,0,1.37,1.47,M['wht'],.006);sign(-.93,-.71,1.6,1.68,-.006,'sw')
def s3(M):
    vel=mat('v',(.72,.68,.58),.9)
    for i,(x,z) in enumerate([(-.8,2.35),(-.8,1.3),(.82,1.85)]):
        box(x-.25,x+.25,-.035,0,z-.33,z+.33,M['beam'],.01);box(x-.2,x+.2,-.038,0,z-.28,z+.28,vel,0);bulb(x,-.075,z-.02,2.0,M['glass'],M['brass']);sign(x-.1,x+.1,z-.44,z-.373,-.01,f'dai{i}',r=.3)
def s4(M):
    w=mat('vm',(.75,.76,.78),.3);box(.5,1.2,-.32,0,.75,2.35,w,.02);sign(.55,1.15,1.35,2.28,-.325,'vend',e=.7);box(.56,1.14,-.335,0,.84,1.06,M['dark'],.01);box(1.0,1.12,-.33,0,1.15,1.28,M['dark'],.004)
    box(.44,1.26,-.36,0,.68,.75,M['alu']);[rod((x,-.33,.7),(x,0,.35),.014,M['alu']) for x in(.55,1.15)]
    sign(-1.03,-.61,1.15,1.97,-.008,'ato');box(-1.05,-.59,-.02,0,1.97,2.0,M['dark']);box(-1.05,-.59,-.02,0,1.12,1.15,M['dark'])
def s5(M):
    o=sign(-1.12,-.52,1.5,2.1,-.02,'sky',e=1.5);cut(o,.3)
    bpy.ops.mesh.primitive_torus_add(major_radius=.325,minor_radius=.035,location=(-.82,-.02,1.8),rotation=(math.pi/2,0,0),major_segments=64);bpy.context.object.data.materials.append(M['brass']);bpy.ops.object.shade_smooth()
    sign(.6,1.04,1.45,1.92,-.01,'saki')
    for z in(.5,):[cyl(x,-.07,1.6,.03,3.9,M['wht']) for x in(-1.22,)]
def s6(M):
    ladder(.82,.45,2.35,M['alu']);[box(.82+s*.2-.02,.82+s*.2+.02,-.28,0,.42,.45,M['dark']) for s in(-1,1)];sign(.56,1.08,1.5,1.62,-.245,'naga')
    window(-.82,1.9,.62,.8,M)
sky()
for n in NAMES:
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;random.seed(5)
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=next(x for x in w.node_tree.nodes if x.type=='BACKGROUND');bg.inputs[0].default_value=(.62,.72,.86,1);bg.inputs[1].default_value=.55
    def area(loc,to,size,e,c):
        from mathutils import Vector
        l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=size;l.color=c;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co
    if n in('yuka','tenjo'):
        if n=='yuka':
            a=wood('f',(.30,.17,.075),(.46,.29,.14),.28,(14,1.2,14))
            for i in range(24):box(-1.8+i*.15,-1.8+i*.15+.1485,-1.8,1.8,-.02,0,wood(f'f{i}',(.28+.05*random.random(),.155,.07),(.44+.05*random.random(),.28,.135),.3,(14,1.2+random.random(),14)),.001)
        else:
            m=mat('c',(.74,.73,.69),.95,bump=.9,bs=90)
            for i in range(4):
                for j in range(4):box(-1.8+i*.9+.003,-1.8+i*.9+.897,-1.8+j*.9+.003,-1.8+j*.9+.897,-.02,0,m,.004)
            box(-2,2,-2,2,-.05,-.015,mat('d',(.2,.19,.17),.9),0)
        co.location=(0,0,5);cam.ortho_scale=3.6;area((-3,2,3),(0,0,0),3,170,(1,.95,.88));rx,ry=W,W
    else:
        M=room();globals()[n](M);co.location=(0,-6,1.6);co.rotation_euler=(math.pi/2,0,0);cam.ortho_scale=3.6;rx,ry=W,round(W*3.2/3.6)
        area((-2.6,-3.0,4.6),(.3,0,1.3),1.6,300,(1,.94,.85));area((3,-4,1.5),(0,0,1.6),3,60,(.8,.88,1))
    S.render.engine='CYCLES';S.cycles.samples=SPP;S.cycles.use_denoising=True;S.render.resolution_x=rx;S.render.resolution_y=ry;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=-.1;S.render.filepath=f'{OUT}/{n}.png';bpy.ops.render.render(write_still=True)
