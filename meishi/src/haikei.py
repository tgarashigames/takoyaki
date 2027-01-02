# 層ごとの景色を、Blender（bpy 5.1）の Cycles で「縦に長い断面の絵」として描く。 python haikei.py <層> <出力png> [画質の割合] [サンプル数]
# 絵の幅 W m・高さ H m。上端が z=0、下へ行くほど -z。手前は -y。どの絵も真横から（遠近なし）なので、つなぐとまっすぐ並ぶ
import bpy,sys,math,random
from mathutils import Vector
ARG=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
NAME,OUT=ARG[0],ARG[1];SC=float(ARG[2]) if len(ARG)>2 else 1;SPP=int(ARG[3]) if len(ARG)>3 else 48
GLB='/home/user/b/glb/';R=random.Random(7)
SIZE={'kaigi':(2.4,3.0),'yuka':(2.4,8),'shita':(2.4,9.9),'metro':(2.4,11),'onsen':(2.4,10.5),'kaseki':(2.4,11),'maguma':(2.4,11),'mannaka':(3.7,11),'ura':(2.4,13)}
W,H=SIZE[NAME];TILT=7   # カメラを少しだけ見下ろす向きにして、床の上面を見せる
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;D=bpy.data
def link(o): S.collection.objects.link(o);return o
# ---- 材質 ----
_m={}
def mat(name,col=(.5,.5,.5),rough=.6,metal=0,noise=None,bump=0,emit=None,es=1,trans=0,alpha=1,spec=.5,extra=None):
    """noise=[大きさ, 色2, 強さ] 色むら / bump=でこぼこの深さ(m)"""
    if name in _m:return _m[name]
    m=D.materials.new(name);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'] if 'Principled BSDF' in nt.nodes else nt.nodes.new('ShaderNodeBsdfPrincipled')
    c=(*col,1) if len(col)==3 else col
    b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=spec;b.inputs['Alpha'].default_value=alpha
    if trans:b.inputs['Transmission Weight'].default_value=trans;b.inputs['IOR'].default_value=1.33
    if emit:b.inputs['Emission Color'].default_value=(*emit,1);b.inputs['Emission Strength'].default_value=es
    if noise or bump:
        t=nt.nodes.new('ShaderNodeTexCoord');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=noise[0] if noise else 20;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.62;nt.links.new(t.outputs['Object'],n.inputs['Vector'])
        if noise:
            r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.65;r.color_ramp.elements[0].color=c;k=noise[2] if len(noise)>2 else 1;c2=[c[i]+(noise[1][i]-c[i])*k for i in range(3)];r.color_ramp.elements[1].color=(*c2,1);nt.links.new(n.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs['Base Color'])
        if bump:
            n2=nt.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=(noise[0] if noise else 20)*2.3;n2.inputs['Detail'].default_value=10;nt.links.new(t.outputs['Object'],n2.inputs['Vector']);u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=1;u.inputs['Distance'].default_value=bump;nt.links.new(n2.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
    if extra:extra(nt,b)
    _m[name]=m;return m
def setm(o,m):
    if m:o.data.materials.clear();o.data.materials.append(m)
    return o
def box(x0,x1,z0,z1,y0,y1,m,bev=.004):
    me=D.meshes.new('b');v=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)];me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]);me.update();o=link(D.objects.new('b',me));setm(o,m)
    if bev and min(abs(x1-x0),abs(y1-y0),abs(z1-z0))>bev*2.5:
        q=o.modifiers.new('v','BEVEL');q.width=bev;q.segments=2
    return o
def cyl(a,b,r,m,n=24,r2=None):
    a,b=Vector(a),Vector(b);d=b-a;bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2,rotation=d.to_track_quat('Z','Y').to_euler());o=bpy.context.object;bpy.ops.object.shade_smooth_by_angle(angle=.7);return setm(o,m)
def ball(p,r,m,sub=3,sc=(1,1,1),rot=(0,0,0)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=r,location=p,rotation=rot);o=bpy.context.object;o.scale=sc;bpy.ops.object.shade_smooth();return setm(o,m)
def pipe(pts,r,m,res=4):
    c=D.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=res;c.resolution_u=10;s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for q,p in zip(s.bezier_points,pts):q.co=p;q.handle_left_type=q.handle_right_type='AUTO'
    o=link(D.objects.new('c',c));o.data.materials.append(m);return o
def rect(p,sx,sz,e,col=(1,1,1),rot=(0,0,0)):
    l=D.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sz;l.energy=e;l.color=col;o=link(D.objects.new('a',l));o.location=p;o.rotation_euler=rot;return o
def point(p,e,col=(1,1,1),r=.1):
    l=D.lights.new('p','POINT');l.energy=e;l.color=col;l.shadow_soft_size=r;o=link(D.objects.new('p',l));o.location=p;return o
def text(s,p,size,m,rot=(math.pi/2,0,0),ex=.002):
    c=D.curves.new('t','FONT');c.body=s;c.size=size;c.font=D.fonts.load('/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf',check_existing=True);c.align_x='CENTER';c.align_y='CENTER';c.extrude=ex;o=link(D.objects.new('t',c));o.location=p;o.rotation_euler=rot;o.data.materials.append(m);return o
def world(col,e):
    w=D.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground');b.inputs[0].default_value=(*col,1);b.inputs[1].default_value=e
    o=w.node_tree.nodes.get('World Output') or w.node_tree.nodes.new('ShaderNodeOutputWorld');w.node_tree.links.new(b.outputs[0],o.inputs[0])
def rockwall(z0,z1,y,m,amp=.25,scale=1.2,x0=None,x1=None,seed=0,res=.03,fn=None):
    """でこぼこの岩の壁（手前 -y へふくらむ）。fn(x,z)=奥へ引っこめる量"""
    from mathutils import noise as N
    x0=-W/2-.1 if x0 is None else x0;x1=W/2+.1 if x1 is None else x1;nx=int((x1-x0)/res)+1;nz=int((z1-z0)/res)+1;V=[];F=[]
    for j in range(nz):
        for i in range(nx):
            x=x0+(x1-x0)*i/(nx-1);z=z0+(z1-z0)*j/(nz-1);p=Vector((x*scale+seed*7.1,seed*3.3,z*scale));h=N.fractal(p,1,2.1,7)+.35*N.ridged_multi_fractal(p*2.3,1,2,4,1,2)-.35;V.append((x,y-h*amp+(fn(x,z) if fn else 0),z))
    for j in range(nz-1):
        for i in range(nx-1):a=j*nx+i;F.append((a,a+1,a+nx+1,a+nx))
    me=D.meshes.new('r');me.from_pydata(V,[],F);me.update();o=link(D.objects.new('r',me));setm(o,m);me.shade_smooth();return o
def person(id,loc,rotz=0,pose=None,scale=1,tint=None):
    """Rocketbox の人を置く。pose={骨:(世界の軸 x/y/z, 角度)の列}"""
    old=set(D.objects);bpy.ops.import_scene.gltf(filepath=GLB+id+'.glb');new=[o for o in D.objects if o not in old];arm=next(o for o in new if o.type=='ARMATURE');root=D.objects.new('pr',None);link(root)
    for o in new:
        if o.parent is None:o.parent=root
    for o in new:
        if o.type=='MESH' and o.name.startswith('Icosphere'):o.hide_render=True
    bpy.context.view_layer.update()
    for bn,rs in(pose or {}).items():
        pb=next((b for b in arm.pose.bones if b.name.replace(' ','_')=='Bip01_'+bn or b.name=='Bip01 '+bn.replace('_',' ')),None)
        if not pb:print('no bone',bn,[b.name for b in arm.pose.bones][:6]);continue
        for ax,an in rs:
            from mathutils import Matrix
            M=arm.matrix_world@pb.matrix;piv=M.translation.copy();rot=Matrix.Translation(piv)@Matrix.Rotation(an,4,ax)@Matrix.Translation(-piv);pb.matrix=arm.matrix_world.inverted()@rot@M;bpy.context.view_layer.update()
    root.location=loc;root.rotation_euler=(0,0,rotz);root.scale=(scale,)*3;return root
# 体の前は -y（手前）。すわる：ももを前へ、すねを下へ
def sit(head=0,arms=.9,el=.7):
    p={'L_Thigh':[('X',-1.5)],'R_Thigh':[('X',-1.5)],'L_Calf':[('X',1.45)],'R_Calf':[('X',1.45)]}
    p.update(down(arms,el));p['Neck']=[('X',-head*-.5)];p['Head']=[('X',head*.5)];return p
def down(fwd=0,el=0):
    """腕を下ろして、前へ fwd、ひじを el 曲げる"""
    return {'L_UpperArm':[('Y',.95),('X',-fwd)],'R_UpperArm':[('Y',-.95),('X',-fwd)],'L_Forearm':[('X',-el)],'R_Forearm':[('X',-el)]}
def render(exposure=0,look='AgX - Medium High Contrast'):
    c=D.cameras.new('c');c.type='ORTHO';o=link(D.objects.new('c',c));T=math.radians(TILT);o.location=(0,-20*math.cos(T),-H/2+20*math.sin(T));o.rotation_euler=(math.pi/2-T,0,0);K=math.cos(T);c.ortho_scale=H*K if H>W else W;c.clip_end=80;S.camera=o
    r=S.render;r.engine='CYCLES';r.resolution_x=int(round(W*300*SC/2)*2);r.resolution_y=int(round(H*300*SC/2)*2);r.pixel_aspect_x=1;r.pixel_aspect_y=1;r.resolution_percentage=100;y=S.cycles;y.device='CPU';y.samples=SPP;y.use_adaptive_sampling=True;y.adaptive_threshold=.03;y.use_denoising=True;y.denoiser='OPENIMAGEDENOISE';y.max_bounces=6;y.diffuse_bounces=3;y.glossy_bounces=3;y.transmission_bounces=6;y.transparent_max_bounces=8;y.sample_clamp_indirect=4
    S.view_settings.view_transform='AgX';S.view_settings.look=look;S.view_settings.exposure=exposure;r.image_settings.file_format='PNG';r.filepath=OUT;r.threads_mode='AUTO';bpy.ops.render.render(write_still=True)
import importlib.util,os
sp=importlib.util.spec_from_file_location('sou',os.path.join(os.path.dirname(os.path.abspath(__file__)),'sou.py'));sou=importlib.util.module_from_spec(sp);sou.__dict__.update({k:v for k,v in globals().items() if not k.startswith('__')});sp.loader.exec_module(sou)
getattr(sou,NAME)();print('done',NAME)
