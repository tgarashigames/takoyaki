import bpy,sys,math,random
MODE,W,SPP,OUT=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
random.seed(7); bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; TX='/tmp/r/tex/'
# ゲームの座標 (x 右, y 上, z 手前) で書く。Blender へは (x,-z,y)
V=lambda x,y,z:(x,-z,y)
def mat(n,c,r=.5,m=0,e=0,tex=None,tr=0,coat=0):
    M=bpy.data.materials.new(n); M.use_nodes=True; t=M.node_tree; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m; b.inputs['Transmission Weight'].default_value=tr; b.inputs['Coat Weight'].default_value=coat
    if e: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=e
    if tex:
        i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(TX+tex,check_existing=True); t.links.new(i.outputs[0],b.inputs['Base Color'])
        if e: t.links.new(i.outputs[0],b.inputs['Emission Color'])
    return M
def noisy(M,s=6,lo=.2,hi=.45,col=.12):
    t=M.node_tree; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); g=t.nodes.new('ShaderNodeNewGeometry'); n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=8; t.links.new(g.outputs['Position'],n.inputs['Vector'])
    r=t.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value=.35;r.inputs[2].default_value=.65;r.inputs[3].default_value=lo;r.inputs[4].default_value=hi; t.links.new(n.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],b.inputs['Roughness']); return M
def wood(n,c1,c2):
    M=mat(n,c1,.35); t=M.node_tree; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED'); g=t.nodes.new('ShaderNodeNewGeometry'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.2,22,22); no=t.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=2; no.inputs['Detail'].default_value=10; no.inputs['Distortion'].default_value=.6
    ra=t.nodes.new('ShaderNodeValToRGB'); ra.color_ramp.elements[0].position=.3;ra.color_ramp.elements[0].color=(*c2,1);ra.color_ramp.elements[1].position=.7;ra.color_ramp.elements[1].color=(*c1,1)
    t.links.new(g.outputs['Position'],mp.inputs[0]);t.links.new(mp.outputs[0],no.inputs['Vector']);t.links.new(no.outputs[0],ra.inputs[0]);t.links.new(ra.outputs[0],b.inputs['Base Color']);return M
def box(x0,x1,y0,y1,z0,z1,m,bev=0,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=V((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,z1-z0,y1-y0); o.data.materials.append(m)
    bpy.ops.object.transform_apply(location=False,rotation=False)
    if bev: q=o.modifiers.new('b','BEVEL'); q.width=bev;q.segments=4; [setattr(p,'use_smooth',True) for p in o.data.polygons]; o.modifiers.new('w','WEIGHTED_NORMAL')
    if rot: o.rotation_euler[2]=rot
    return o
def front(x0,x1,y0,y1,z,m,tilt=0):
    dz=tilt; p=[V(x0,y0,z),V(x1,y0,z),V(x1,y1,z-dz),V(x0,y1,z-dz)]
    me=bpy.data.meshes.new('q'); me.from_pydata(p,[],[(0,1,2,3)]); uv=me.uv_layers.new(); [setattr(uv.data[i],'uv',u) for i,u in enumerate([(0,0),(1,0),(1,1),(0,1)])]; me.materials.append(m); o=bpy.data.objects.new('q',me); S.collection.objects.link(o); return o
def cyl(x,y0,y1,z,r,m,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=40,radius1=r,radius2=r2 or r,depth=y1-y0,location=V(x,(y0+y1)/2,z)); o=bpy.context.object; o.data.materials.append(m); [setattr(p,'use_smooth',len(p.vertices)==4) for p in o.data.polygons]; return o
blk=noisy(mat('blk',(.035,.036,.04),.45),30,.35,.5); gry=mat('gry',(.28,.29,.30),.45); wht=mat('wht',(.80,.79,.76),.5); stl=mat('stl',(.66,.67,.68),.28,1); rub=mat('rub',(.02,.02,.022),.8)
top=wood('top',(.56,.40,.25),(.42,.28,.16)); grn=mat('grn',(.012,.14,.07),.4)
# 床・壁・天井
fl=noisy(mat('fl',(.62,.60,.56),.2),2,.08,.25); box(-7,7,-.1,0,-9,3,fl); wall=mat('wall',(.74,.72,.66),.7); box(-7,7,0,2.9,-6.2,-6,wall); box(-7.1,-7,0,2.9,-6,3,wall); box(7,7.1,0,2.9,-6,3,wall); box(-7,7,0,2.9,3,3.1,wall)
box(-7,7,2.8,2.9,-6,3,mat('ceil',(.78,.78,.76),.8)); lamp=mat('lamp',(1,.96,.9),.5,e=8)
for x in(-3.6,-1.2,1.2,3.6):
    for z in(-4.6,-2.8,-1.0,.9): box(x-.6,x+.6,2.785,2.8,z-.09,z+.09,lamp)
# 帳場
box(-3,3,.885,.92,-.98,-.16,top,.008); box(-3,3,.05,.885,-.92,-.2,wht); box(-3,3,.60,.68,-.2,-.195,grn); box(-3,3,0,.05,-.9,-.24,rub)
box(-.2,.2,.92,.923,-.36,-.17,rub,.001)
# 印刷機の台と本体
box(-.105,.105,.92,1.105,-.80,-.60,gry,.012); box(-.095,.095,1.105,1.235,-.79,-.59,blk,.016)
box(-.07,.07,1.232,1.238,-.668,-.648,mat('slot',(.004,.004,.004),.9)); box(-.072,.072,1.236,1.241,-.646,-.640,stl,.001)
box(.055,.063,1.2,1.208,-.592,-.588,mat('led',(.1,1,.35),.4,e=9)); box(-.07,.02,1.185,1.197,-.5905,-.589,mat('pl',(.4,.41,.42),.4))
# レジ本体と画面
box(-.66,-.30,.92,1.03,-.86,-.50,gry,.012); box(-.64,-.32,.94,1.01,-.499,-.495,mat('dr',(.16,.165,.17),.4)); box(-.5,-.46,1.03,1.2,-.72,-.68,blk)
o=box(-.63,-.33,1.10,1.30,-.70,-.675,blk,.008); front(-.615,-.345,1.12,1.28,-.6745,mat('pos',(1,1,1),.25,e=1.3,tex='pos.png'))
# カード読みとり機、皿、ペン立て、あめ
box(.33,.43,.92,.955,-.62,-.44,blk,.01); front(.345,.415,.956,.957,-.5,mat('crd',(.2,.5,.8),.2,e=1),.07)
box(.30,.56,.92,.932,-.40,-.24,mat('tray',(.03,.16,.11),.6),.005); 
cyl(.66,.92,1.02,-.62,.035,stl); 
for i,c in enumerate([(.6,.05,.05),(.05,.1,.4),(.02,.02,.02)]): cyl(.65+i*.012,.95,1.1+.01*i,-.63+.012*i,.004,mat('pen',c,.3))
cyl(-.42,.92,1.0,-.33,.055,mat('jar',(.9,.95,.95),.05,tr=.9))
for i in range(40):
    a=random.uniform(0,6.28);r=.042*math.sqrt(random.random());bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.011,location=V(-.42+r*math.cos(a),.935+random.uniform(0,.05),-.33+r*math.sin(a)));bpy.context.object.data.materials.append(mat('c',random.choice([(.8,.08,.05),(.85,.6,.05),(.1,.45,.2),(.85,.8,.7)]),.25))
# からあげの箱（右の奥）
box(.95,1.75,.92,1.0,-1.35,-.95,stl,.01); box(.95,1.75,1.44,1.52,-1.35,-.95,stl,.01); front(.97,1.73,1.45,1.515,-.945,mat('hot',(1,1,1),.4,e=1.5,tex='hot.png')); box(.97,1.73,1.425,1.44,-1.2,-1.1,mat('hl',(1,.6,.25),.5,e=14))
for z in(1.17,): box(.97,1.73,z,z+.008,-1.3,-1.0,stl)
fry=noisy(mat('fry',(.42,.17,.04),.5),60,.4,.7)
for y in(1.02,1.2):
    for i in range(34):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=random.uniform(.022,.032),location=V(random.uniform(1,1.7),y+random.uniform(0,.02),random.uniform(-1.28,-1.02)));o=bpy.context.object;o.scale=(1.2,.9,.8);o.data.materials.append(fry)
# 奥の棚。店員のうしろ
shm=mat('sh',(.82,.81,.78),.4); tag=mat('tag',(1,.95,.7),.5)
def shelf(x0,x1,z,ys,d=.38):
    box(x0-.03,x0,0,ys[-1]+.34,z-d,z,shm);box(x1,x1+.03,0,ys[-1]+.34,z-d,z,shm);box(x0,x1,0,ys[-1]+.34,z-d-.02,z-d,shm)
    for y in ys:
        box(x0,x1,y-.025,y,z-d,z,shm); box(x0,x1,y-.03,y+.004,z,z+.006,mat('rail',(.9,.88,.8),.5)); x=x0+.02
        while x<x1-.13:
            k=random.randrange(20);n=random.choice([1,2,2,3]);w=random.uniform(.11,.15);h=w*random.uniform(1.25,1.55)
            g=mat('g%d'%k,(1,1,1),.35,tex='g%d.png'%k);side=mat('s',random.choice([(.5,.1,.06),(.1,.25,.15),(.5,.35,.08),(.75,.72,.65)]),.5)
            box(x+w*.2,x+w*.75,y-.025,y+.001,z+.006,z+.009,tag)
            for j in range(n):
                if x+w>x1-.01: break
                dz=random.uniform(0,.02);box(x,x+w,y,y+h,z-.3,z-.035-dz,side,.006);front(x+.003,x+w-.003,y+.003,y+h-.003,z-.0335-dz,g);x+=w+.008
            x+=.012
shelf(-2.9,-1.05,-3.3,[.2,.62,1.04,1.46,1.86]);shelf(-.98,.98,-3.3,[.2,.62,1.04,1.46,1.86]);shelf(1.05,2.9,-3.3,[.2,.62,1.04,1.46,1.86])
box(-2.9,2.9,2.25,2.6,-3.5,-3.42,grn,.01); front(-.75,.75,2.28,2.57,-3.415,mat('sg',(1,1,1),.4,e=1.1,tex='sign.png'))
# はり紙と時計
pf=mat('pf',(.06,.06,.06),.4)
box(-.93,-.31,1.47,1.93,-2.98,-2.965,wht); front(-.92,-.32,1.48,1.92,-2.96,mat('po',(1,1,1),.5,e=.15,tex='poster.png')); cyl(-.62,1.93,2.8,-2.97,.004,stl)
front(.95,1.3,2.25,2.6,-3.40,mat('ck',(1,1,1),.4,tex='clock.png'))
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=(.9,.95,1,1); bg.inputs[1].default_value=.25
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); S.collection.objects.link(co); S.camera=co
S.render.engine='CYCLES'; S.cycles.samples=SPP; S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=6; S.cycles.sample_clamp_indirect=4
if MODE=='bg':
    co.location=V(0,1.56,.40); co.rotation_euler=(math.radians(90-11),0,0); cam.sensor_fit='VERTICAL'; cam.angle=math.radians(68); cam.clip_start=.02
    cam.dof.use_dof=True; cam.dof.focus_distance=1.25; cam.dof.aperture_fstop=3.2; cam.lens=cam.lens
    S.render.resolution_x=W; S.render.resolution_y=int(W/.72); S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=float(sys.argv[5]) if len(sys.argv)>5 else 0; S.render.image_settings.file_format='PNG'
else:
    cam.type='PANO'; cam.panorama_type='EQUIRECTANGULAR'; co.location=V(0,1.5,-1.0); co.rotation_euler=(math.pi/2,0,0); S.render.resolution_x=W; S.render.resolution_y=W//2; S.render.image_settings.file_format='HDR'
S.render.filepath=OUT; bpy.ops.render.render(write_still=True)
