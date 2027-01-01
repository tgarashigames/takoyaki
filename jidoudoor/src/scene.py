import bpy,sys,math,random
from mathutils import Vector
MODE=sys.argv[1]; W=int(sys.argv[2]); SPP=int(sys.argv[3]); OUT=sys.argv[4]
random.seed(7); bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def mat(n,c,r=.5,m=0,e=0,a=1,tex=None,bump=None,tr=0,coat=0):
    M=bpy.data.materials.new(n); M.use_nodes=True; t=M.node_tree; b=next((x for x in t.nodes if x.type=='BSDF_PRINCIPLED'),None)
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m
    b.inputs['Transmission Weight'].default_value=tr; b.inputs['Coat Weight'].default_value=coat
    if e: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=e
    if tex:
        i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(tex); t.links.new(i.outputs[0],b.inputs['Base Color'])
        if e: t.links.new(i.outputs[0],b.inputs['Emission Color'])
    return M
def nodes(M): return M.node_tree,next(x for x in M.node_tree.nodes if x.type=='BSDF_PRINCIPLED')
def tiles(n,c1,c2,mort,w,h,r0,r1,ns=3,bump=.15,off=0,ms=.006):
    M=mat(n,c1); t,b=nodes(M); g=t.nodes.new('ShaderNodeNewGeometry'); br=t.nodes.new('ShaderNodeTexBrick'); br.offset=off
    br.inputs['Color1'].default_value=(*c1,1); br.inputs['Color2'].default_value=(*c2,1); br.inputs['Mortar'].default_value=(*mort,1); br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=w; br.inputs['Row Height'].default_value=h; br.inputs['Mortar Size'].default_value=ms
    t.links.new(g.outputs['Position'],br.inputs['Vector']); no=t.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=ns; no.inputs['Detail'].default_value=8; t.links.new(g.outputs['Position'],no.inputs['Vector'])
    mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.38; mr.inputs[2].default_value=.62; mr.inputs[3].default_value=r0; mr.inputs[4].default_value=r1; t.links.new(no.outputs[0],mr.inputs[0]); t.links.new(mr.outputs[0],b.inputs['Roughness'])
    mx=t.nodes.new('ShaderNodeMixRGB'); mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.35; t.links.new(br.outputs[0],mx.inputs[1]); t.links.new(no.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],b.inputs['Base Color'])
    bp=t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.004; bp.invert=True; t.links.new(br.outputs[1],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal']); return M
def box(x0,x1,y0,y1,z0,z1,m,bev=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,y1-y0,z1-z0); o.data.materials.append(m)
    if bev: bpy.ops.object.transform_apply(location=False,rotation=False); q=o.modifiers.new('b','BEVEL'); q.width=bev;q.segments=3
    return o
def quad(p,m):  # 左下,右下,右上,左上
    me=bpy.data.meshes.new('q'); me.from_pydata(p,[],[(0,1,2,3)]); uv=me.uv_layers.new(); [setattr(uv.data[i],'uv',u) for i,u in enumerate([(0,0),(1,0),(1,1),(0,1)])]; me.materials.append(m); o=bpy.data.objects.new('q',me); S.collection.objects.link(o); return o
def facing(x,y0,y1,z0,z1,m): return quad([(x,y1,z0),(x,y0,z0),(x,y0,z1),(x,y1,z1)],m) # -x を向く板（カメラから読める）
T='/tmp/j/tex/'
alu=mat('alu',(.62,.63,.64),.28,1); dark=mat('dark',(.03,.03,.035),.4); wht=mat('wht',(.8,.79,.76),.6); gasket=mat('gk',(.02,.02,.02),.5)
fl=tiles('floor',(.66,.64,.60),(.62,.60,.57),(.25,.24,.23),.6,.6,.10,.22,2,.1,0,.003)
sw=tiles('side',(.20,.19,.185),(.15,.145,.14),(.05,.05,.05),.3,.3,.06,.42,1.1,.4,.5,.006)
rd=mat('road',(.03,.03,.032),.3); t,b=nodes(rd); n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.6; mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.4; mr.inputs[2].default_value=.6; mr.inputs[3].default_value=.05; mr.inputs[4].default_value=.5; t.links.new(n.outputs[0],mr.inputs[0]); t.links.new(mr.outputs[0],b.inputs['Roughness'])
# 床と歩道
box(-6,3.2,-7,-.02,-.1,0,fl); box(-20,60,.02,4,-.1,-.005,sw); box(-20,3.2,-.05,.05,-.1,.004,alu); box(-20,60,4,4.18,-.12,.0,mat('curb',(.35,.35,.34),.6)); box(-20,80,4.18,13,-.3,-.13,rd); box(-20,80,13,17,-.1,0,sw)
for i in range(9): box(-10+i*8,-6+i*8,8.5,8.65,-.13,-.127,mat('ln',(.7,.7,.68),.5))
mm=mat('mat',(.05,.055,.06),.95); box(-1.0,1.0,-1.5,-.22,0,.012,mm,.004); box(-1.0,1.0,.3,1.3,-.005,.01,mm,.004)
# 店の中
wall=mat('wall',(.72,.68,.61),.7); box(3.2,3.4,-7,0,0,2.75,wall); box(-6,3.2,-7.2,-7,0,2.75,wall); box(-6,3.4,-7,.1,2.75,2.85,mat('ceil',(.78,.78,.76),.8)); box(3.185,3.2,-7,-.05,0,.1,dark)
lamp=mat('lamp',(1,.93,.84),.5,e=9)
for x in(-3.6,-1.2,1.2): 
    for y in(-1.2,-3.0,-4.8): box(x-.6,x+.6,y-.09,y+.09,2.735,2.752,lamp)
fr=mat('frame',(.10,.07,.05),.35)
def poster(y0,y1,z0,z1,tex): box(3.17,3.2,y0-.03,y1+.03,z0-.03,z1+.03,fr); facing(3.168,y0,y1,z0,z1,mat(tex,(1,1,1),.35,tex=T+tex,e=.12))
poster(-1.62,-.92,1.02,2.0,'poster.png'); poster(-2.5,-1.95,1.2,1.97,'hours.png')
# 傘立てと傘
um=box(2.72,3.1,-.72,-.34,0,.5,alu,.01)
for i,c in enumerate([(.05,.07,.2),(.5,.03,.04),(.75,.75,.72),(.02,.02,.02)]):
    bpy.ops.mesh.primitive_cone_add(radius1=.012,radius2=.045,depth=.72,location=(2.82+.09*(i%2)*2,-.62+.2*(i//2),.5)); o=bpy.context.object; o.rotation_euler=(.08*(-1)**i,.1,0); o.data.materials.append(mat('u',c,.45))
    bpy.ops.mesh.primitive_torus_add(major_radius=.05,minor_radius=.011,location=(2.82+.09*(i%2)*2+.04,-.62+.2*(i//2),.93),rotation=(1.57,0,0)); bpy.context.object.data.materials.append(fr)
# 観葉植物
pot=mat('pot',(.75,.73,.70),.4); leaf=mat('leaf',(.045,.14,.035),.4)
bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=.15,radius2=.2,depth=.38,location=(2.75,-2.95,.19)); bpy.context.object.data.materials.append(pot)
for i in range(70):
    a=random.uniform(0,6.28); l=random.uniform(.35,.75); z=.4+random.uniform(0,.75); p=[];k=6
    for j in range(k+1):
        u=j/k; r=.03+l*u*.7; h=z+l*(u*1.0-u*u*.9); w=.045*math.sin(math.pi*min(1,u*.92+.06)); dx,dy=math.cos(a),math.sin(a); p+=[(2.75+dx*r-dy*w,-2.95+dy*r+dx*w,h),(2.75+dx*r+dy*w,-2.95+dy*r-dx*w,h)]
    me=bpy.data.meshes.new('l'); me.from_pydata(p,[],[(2*j,2*j+1,2*j+3,2*j+2) for j in range(k)]); me.materials.append(leaf); o=bpy.data.objects.new('l',me); S.collection.objects.link(o)
# 棚
sh=mat('shelf',(.55,.42,.28),.5)
for r,(y0,y1) in enumerate([(-6.9,-3.4)]):
    for z in(.15,.55,.95,1.35,1.75): box(2.75,3.18,y0,y1,z-.02,z,sh)
    for z in(.15,.55,.95,1.35):
        y=y0+.03
        while y<y1-.12:
            w=random.uniform(.07,.16);h=random.uniform(.15,.32);c=random.choice([(.7,.1,.08),(.75,.55,.1),(.1,.25,.45),(.15,.35,.15),(.8,.78,.7),(.4,.2,.1)]); box(2.85,3.1,y,y+w,z,z+h,mat('g',c,.35),.005); y+=w+.012
# 正面のガラスと枠（動く2枚は別に描く）
glass=bpy.data.materials.new('glass'); glass.use_nodes=True; t=glass.node_tree; t.nodes.clear(); o_=t.nodes.new('ShaderNodeOutputMaterial'); mx=t.nodes.new('ShaderNodeMixShader'); tr_=t.nodes.new('ShaderNodeBsdfTransparent'); tr_.inputs[0].default_value=(.93,.96,.95,1); gl=t.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.0; fz=t.nodes.new('ShaderNodeFresnel'); fz.inputs[0].default_value=1.45; cl=t.nodes.new('ShaderNodeMath'); cl.operation='MULTIPLY'; cl.inputs[1].default_value=.55; t.links.new(fz.outputs[0],cl.inputs[0]); t.links.new(cl.outputs[0],mx.inputs[0]); t.links.new(tr_.outputs[0],mx.inputs[1]); t.links.new(gl.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o_.inputs[0])
quad([(1.72,0,.06),(3.2,0,.06),(3.2,0,2.14),(1.72,0,2.14)],glass)
quad([(-6,0,2.42),(3.2,0,2.42),(3.2,0,2.75),(-6,0,2.75)],glass)
box(-6,3.2,-.11,.07,2.14,2.42,alu,.008); box(1.70,1.745,-.05,.05,0,2.14,alu,.004); box(3.12,3.2,-.05,.05,0,2.75,alu); box(1.72,3.2,-.04,.04,0,.07,alu)
box(-.16,.16,-.17,-.10,2.20,2.29,dark,.02) # センサー
# 外：となりの店、自販機、街灯、車、向かいのビル
brick=tiles('brick',(.20,.09,.06),(.15,.07,.05),(.22,.2,.18),.22,.07,.7,.9,9,.3,.5,.006)
box(3.4,60,-7,-.02,0,9,mat('b0',(.13,.12,.115),.8)); box(3.4,20,.0,.12,2.75,3.6,mat('sgn',(.05,.06,.07),.4))
x=4.3; lit=[(1,.62,.30),(1,.80,.55),(.75,.88,1),(1,.45,.22)]
for i in range(8):
    w=3.2; c=lit[i%4]; box(x+.3,x+w,-.01,.01,.3,2.4,mat('win',c,.4,e=3.2 if i%3 else 1.6)); box(x+.3,x+w,.02,.5+.3*(i%2),2.5,2.6,mat('awn',random.choice([(.35,.04,.04),(.04,.14,.10),(.5,.4,.2)]),.7))
    box(x+.2,x+.28,.2,1.0,2.9,3.9,mat('side',lit[(i+1)%4],.4,e=4)); x+=w+.5
facing(4.49,.2,1.0,2.9,3.9,mat('sg1',(1,1,1),.4,tex=T+'sign1.png',e=2.5)); 
# 自販機
box(6.0,6.9,.1,.85,0,1.85,mat('vm',(.75,.75,.76),.3),.02); facing(5.995,.14,.81,.75,1.78,mat('vmf',(1,1,1),.2,tex=T+'vend.png',e=2.2)); box(5.97,6.0,.2,.75,.25,.45,dark)
# 街灯と木
for i in range(7):
    X=5+i*8; 
    bpy.ops.mesh.primitive_cylinder_add(radius=.055,depth=4.6,location=(X,3.6,2.3)); bpy.context.object.data.materials.append(dark)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.17,location=(X,3.6,4.7)); bpy.context.object.data.materials.append(mat('sl',(1,.66,.34),.5,e=55))
    bpy.ops.mesh.primitive_cylinder_add(radius=.09,depth=3,location=(X+4,3.5,1.5)); bpy.context.object.data.materials.append(mat('trk',(.06,.045,.035),.9))
    for k in range(60):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=random.uniform(.15,.35),location=(X+4+random.gauss(0,.6),3.5+random.gauss(0,.6),3.9+random.gauss(0,.55))); bpy.context.object.data.materials.append(leaf)
for i,(X,Y,c) in enumerate([(14,6,(1,.04,.02)),(22,6.2,(1,.04,.02)),(33,6,(1,.04,.02)),(20,11,(1,.95,.85)),(36,11,(1,.95,.85)),(48,11.2,(1,.95,.85))]):
    box(X,X+4.2,Y-.9,Y+.9,.1,.85,mat('car',random.choice([(.02,.02,.025),(.4,.4,.42),(.12,.02,.02)]),.15,coat=1),.15); box(X+.8,X+3.4,Y-.75,Y+.75,.85,1.35,mat('cw',(.02,.02,.025),.1),.2)
    for s in(-.65,.65): box(X-.02,X+.02,Y+s-.14,Y+s+.14,.55,.7,mat('lt',c,.3,e=30 if i<3 else 90))
for i in range(12):
    X=-12+i*7.5; H=random.uniform(9,24); box(X,X+7.2,17,27,0,H,mat('bd',(.07,.07,.08),.8))
    for f in range(int(H/3.1)):
        c=random.choice(lit)
        for k in range(8):
            if random.random()<.3: q=random.uniform(.9,1.5);box(X+.5+k*.8,X+1.12+k*.8,16.97,17,f*3.1+1,f*3.1+1+q,mat('w',c if random.random()<.7 else random.choice(lit),.5,e=random.choice([.25,.5,.9,1.6,2.6])))
# 道のつきあたり
for i in range(5): 
    H=random.uniform(12,26); Y=-4+i*6.5; box(78,88,Y,Y+6.2,0,H,mat('be',(.06,.065,.08),.8))
    for f in range(int(H/3.1)):
        for k in range(4):
            if random.random()<.5: box(77.9,78,Y+.5+k*1.4,Y+1.5+k*1.4,f*3.1+1,f*3.1+2.4,mat('w',random.choice(lit),.5,e=random.uniform(1,4)))
# 空（日が落ちたあと）
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; t=w.node_tree; bg=next((n for n in t.nodes if n.type=='BACKGROUND'),None) or t.nodes.new('ShaderNodeBackground'); co=t.nodes.new('ShaderNodeTexCoord'); sp=t.nodes.new('ShaderNodeSeparateXYZ'); ra=t.nodes.new('ShaderNodeValToRGB'); t.links.new(co.outputs['Generated'],sp.inputs[0]); t.links.new(sp.outputs[2],ra.inputs[0]); t.links.new(ra.outputs[0],bg.inputs[0]); e=ra.color_ramp.elements; e[0].position=0;e[0].color=(.75,.36,.20,1);e[1].position=.55;e[1].color=(.035,.075,.20,1); q=e.new(.16);q.color=(.26,.24,.38,1); bg.inputs[1].default_value=.62
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); S.collection.objects.link(co); S.camera=co; cam.type='PANO'; cam.panorama_type='EQUIRECTANGULAR'
S.render.engine='CYCLES'; S.cycles.samples=SPP; S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=6; S.cycles.sample_clamp_indirect=4; S.cycles.transparent_max_bounces=12
if MODE=='bg':
    # 全方位の絵から、使うところだけ。yaw -32..58（左＝外がプラス）、pitch -52..46
    cam.longitude_min=math.radians(-58); cam.longitude_max=math.radians(32); cam.latitude_min=math.radians(-52); cam.latitude_max=math.radians(46)
    co.location=(-3.0,-.75,1.45); co.rotation_euler=(math.pi/2,0,-math.pi/2); cam.dof.use_dof=True; cam.dof.focus_distance=3.4; cam.dof.aperture_fstop=1; cam.lens=50; 
    cam.dof.aperture_fstop=.62
    S.render.resolution_x=W; S.render.resolution_y=int(W*98/90); S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.6; S.render.image_settings.file_format='PNG'
else:
    co.location=(-.1,.05,1.5); co.rotation_euler=(math.pi/2,0,-math.pi/2); S.render.resolution_x=W; S.render.resolution_y=W//2; S.render.image_settings.file_format='HDR'
S.render.filepath=OUT; bpy.ops.render.render(write_still=True)
