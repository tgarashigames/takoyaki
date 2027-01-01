# 谷の景色。Blender（pip の bpy）で描いて、橋の真ん中から見た全方位の絵にする。同じ地形を、遊ぶときの奥行き用に粗い網でも書き出す
# python tani.py <出力.png> <横の大きさ> <サンプル数>
import bpy,sys,math,numpy as np
from mathutils import Vector,noise
OUT,RW,SP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;rs=np.random.RandomState(7)
G=3.62;DEEP=-13
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def fb(x,y,z=0,o=5):return noise.fractal(Vector((x,y,z)),1,2,o)
def hgt(x,y): # 高さ。x=川の流れ y=橋の向き
    c=2.2*math.sin(x*.045)*ss(6,40,abs(x))+5*math.sin(x*.021+.6)*ss(25,90,abs(x));d=y-c*1.;s=1 if d>0 else -1;a=abs(d)
    w=G+1.1*ss(3,14,abs(x))+2.5*ss(20,70,abs(x))+(.55*fb(x*.35,s*9,0))*ss(1.6,3.2,abs(x))
    t=ss(w-1.5,w,a);up=-13.4+1.1*fb(x*.5,y*.5,3)+t*13.3
    top=ss(w,w+1,a)*(.25*fb(x*.4,y*.4,8))*ss(1.5,3,abs(x))+ss(w+6,w+70,a)*46+ss(10,60,a)*9*fb(x*.03,y*.03,5)
    return up+top
def grid(nx,ny,fx,fy):
    X=[fx(i/nx*2-1) for i in range(nx+1)];Y=[fy(j/ny*2-1) for j in range(ny+1)]
    V=[(x,y,hgt(x,y)) for y in Y for x in X];F=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)];return V,F
pw=lambda R,a,b:(lambda t:math.copysign(a*abs(t)+(R-a)*abs(t)**b,t))
fxh,fyh=pw(160,14,4),pw(110,7,5)
def obj(n,V,F,m,smooth=True):
    me=bpy.data.meshes.new(n);me.from_pydata(V,[],F);me.update();me.polygons.foreach_set('use_smooth',[smooth]*len(F));o=bpy.data.objects.new(n,me);sc.collection.objects.link(o)
    if m:me.materials.append(m)
    return o
def M(n):m=bpy.data.materials.new(n);m.use_nodes=True;return m,m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def N(ns,t,**k):
    n=ns.new(t)
    for a,v in k.items():
        if a[0]=='_':n.inputs[a[1:].replace('_',' ')].default_value=v
        else:setattr(n,a,v)
    return n
def ramp(ns,*st):
    r=ns.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    for i,(p,c) in enumerate(st):
        x=e[i] if i<2 else e.new(p);x.position=p;x.color=(*c,1)
    return r
# 岩
m,ns,ln,b=M('rock');tc=N(ns,'ShaderNodeNewGeometry');n1=N(ns,'ShaderNodeTexNoise',_Scale=.9,_Detail=12,_Roughness=.62);n2=N(ns,'ShaderNodeTexVoronoi',feature='DISTANCE_TO_EDGE',_Scale=.8);n3=N(ns,'ShaderNodeTexNoise',_Scale=7,_Detail=10,_Roughness=.7)
mp=N(ns,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,2.2);ln.new(tc.outputs['Position'],mp.inputs[0])
for n in(n1,n2,n3):ln.new(mp.outputs[0],n.inputs['Vector'])
r=ramp(ns,(.25,(.035,.033,.03)),(.75,(.30,.27,.23)),(.5,(.13,.125,.115)));ln.new(n1.outputs[0],r.inputs[0])
sx=N(ns,'ShaderNodeSeparateXYZ');ln.new(tc.outputs['Normal'],sx.inputs[0]);ad=N(ns,'ShaderNodeMath',operation='ADD');ln.new(sx.outputs[2],ad.inputs[0]);mu=N(ns,'ShaderNodeMath',operation='MULTIPLY');mu.inputs[1].default_value=.9;ln.new(n3.outputs[0],mu.inputs[0]);ln.new(mu.outputs[0],ad.inputs[1])
mr=ramp(ns,(.62,(0,0,0)),(.9,(1,1,1)));ln.new(ad.outputs[0],mr.inputs[0]);mo=ramp(ns,(.3,(.018,.035,.008)),(.75,(.10,.15,.03)));ln.new(n3.outputs[0],mo.inputs[0])
mx=N(ns,'ShaderNodeMix',data_type='RGBA');ln.new(mr.outputs[0],mx.inputs[0]);ln.new(r.outputs[0],mx.inputs[6]);ln.new(mo.outputs[0],mx.inputs[7]);ln.new(mx.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.85
ht=N(ns,'ShaderNodeMath',operation='ADD');q=N(ns,'ShaderNodeMath',operation='MULTIPLY');q.inputs[1].default_value=.35;ln.new(n3.outputs[0],q.inputs[0]);ln.new(n1.outputs[0],ht.inputs[0]);ln.new(q.outputs[0],ht.inputs[1])
bp=N(ns,'ShaderNodeBump',_Strength=1,_Distance=.35);ln.new(ht.outputs[0],bp.inputs['Height']);ln.new(bp.outputs[0],b.inputs['Normal']);rock=m
fine=RW>1200
V,F=grid(420 if fine else 260,340 if fine else 220,fxh,fyh)
# 崖のごつごつ: 壁は横へ押し出す
V2=[]
for x,y,z in V:
    k=float(ss(-13.2,-11,z)*(1-ss(-.8,-.15,z)));s=1 if y>0 else -1
    d=(.75*fb(x*.55,z*.8,s*4,6)+.35*abs(fb(x*1.6,z*1.9,s*7,5)))*k;V2.append((x,y+s*(d+.15*k),z))
obj('ground',V2,F,rock)
# 川
m,ns,ln,b=M('water');tc=N(ns,'ShaderNodeNewGeometry');mp=N(ns,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(.55,1.4,1);ln.new(tc.outputs['Position'],mp.inputs[0])
n1=N(ns,'ShaderNodeTexNoise',_Scale=1.3,_Detail=8,_Distortion=1.2);n2=N(ns,'ShaderNodeTexNoise',_Scale=.8,_Detail=12,_Roughness=.75,_Distortion=1.5)
for n in(n1,n2):ln.new(mp.outputs[0],n.inputs['Vector'])
fo=ramp(ns,(.56,(.02,.15,.13)),(.70,(.75,.82,.8)),(.60,(.07,.30,.26)));ln.new(n2.outputs[0],fo.inputs[0]);ln.new(fo.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.12;b.inputs['IOR'].default_value=1.33
bp=N(ns,'ShaderNodeBump',_Strength=.7,_Distance=.25);ln.new(n1.outputs[0],bp.inputs['Height']);ln.new(bp.outputs[0],b.inputs['Normal'])
obj('river',[(-160,-60,-12.75),(160,-60,-12.75),(160,60,-12.75),(-160,60,-12.75)],[(0,1,2,3)],m)
# 川の大きな石
bm=[]
for k in range(4):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5);o=bpy.context.object
    for v in o.data.vertices:
        p=v.co.copy();v.co=p*(1+.42*fb(p.x*.9+k*9,p.y*.9,p.z*.9,6));v.co.z*=.7
    o.data.materials.append(rock);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));o.location=(0,0,-300);bm.append(o.data)
def inst(me,p,s,rz,tilt=0):o=bpy.data.objects.new('i',me);o.location=p;o.scale=(s,s,s) if not isinstance(s,tuple) else s;o.rotation_euler=(tilt*rs.uniform(-1,1),tilt*rs.uniform(-1,1),rz);sc.collection.objects.link(o)
for i in range(150):
    x=rs.normal(0,14) if i<110 else rs.uniform(-60,60);y=rs.uniform(-2.7,2.7);e=abs(y)/2.7;s=rs.uniform(.15,.45)+.9*e*e*rs.rand();inst(bm[i%4],(x,y+2.2*math.sin(x*.045)*float(ss(6,40,abs(x))),-12.9+s*.15),s,rs.uniform(0,6),.3)
# 葉
def leafm(n,c1,c2):
    m,ns,ln,b=M(n);oi=N(ns,'ShaderNodeObjectInfo');g=N(ns,'ShaderNodeNewGeometry');a=N(ns,'ShaderNodeMath',operation='ADD');ln.new(oi.outputs['Random'],a.inputs[0]);ln.new(g.outputs['Random Per Island'],a.inputs[1]);h=N(ns,'ShaderNodeMath',operation='MULTIPLY');h.inputs[1].default_value=.5;ln.new(a.outputs[0],h.inputs[0]);r=ramp(ns,(0,c1),(1,c2));ln.new(h.outputs[0],r.inputs[0]);ln.new(r.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.5
    t=N(ns,'ShaderNodeBsdfTranslucent');ln.new(r.outputs[0],t.inputs[0]);mx=N(ns,'ShaderNodeMixShader');mx.inputs[0].default_value=.4;ln.new(b.outputs[0],mx.inputs[1]);ln.new(t.outputs[0],mx.inputs[2]);ln.new(mx.outputs[0],ns['Material Output'].inputs[0]);return m
L1=leafm('l1',(.035,.085,.012),(.16,.24,.035));L2=leafm('l2',(.012,.04,.012),(.045,.095,.025));L3=leafm('l3',(.05,.12,.02),(.22,.30,.06))
bk,ns,ln,b=M('bark');b.inputs['Base Color'].default_value=(.06,.042,.03,1);b.inputs['Roughness'].default_value=.95
def leaves(C,Nn,sz,asp=.5): # 中心の並びから、葉を1枚ずつ（折れたひし形）
    V=[];F=[]
    for c,n in zip(C,Nn):
        u=rs.normal(size=3);u-=n*(u@n);u/=np.linalg.norm(u)+1e-9;w=np.cross(n,u);s=sz*rs.uniform(.6,1.3);i=len(V);V+=[tuple(c-u*s),tuple(c+w*s*asp+n*s*.12),tuple(c+u*s),tuple(c-w*s*asp+n*s*.12)];F.append((i,i+1,i+2,i+3))
    return V,F
def broad(seed,n,R=2.6,H=7):
    rs.seed(seed);C=[];Nn=[]
    for k in range(26):
        t=rs.uniform(0,6.28);e=rs.uniform(-.5,1);r=R*rs.uniform(.25,.9)*math.sqrt(max(.05,1-e*e*.8));c=np.array([math.cos(t)*r,math.sin(t)*r,H*.66+e*H*.34]);d=rs.normal(size=(n//26,3));d/=np.linalg.norm(d,axis=1)[:,None];q=R*.38*rs.uniform(.6,1.2);rr=rs.uniform(.6,1,size=(len(d),1));C+=list(c+d*rr*q*[1,1,.65]);Nn+=list((lambda a:a/np.linalg.norm(a,axis=1)[:,None])(d*.5+[0,0,.8]+rs.normal(size=d.shape)*.35))
    V,F=leaves(C,Nn,.11);return V,F
def cedar(seed,n,R=1.7,H=13):
    rs.seed(seed);C=[];Nn=[]
    for k in range(70):
        h=(k/70)**.85;z=1.8+h*(H-1.8);t=k*2.4+rs.uniform(-.3,.3);l=R*(1-h)**.75*rs.uniform(.75,1.15)+.12;m_=max(8,int(n/70*(1-h*.7)))
        q=rs.uniform(.1,1,m_)**.7*l;sp=rs.normal(size=m_)*.13*(.4+q);C+=[np.array([math.cos(t)*a-math.sin(t)*b_,math.sin(t)*a+math.cos(t)*b_,z-.28*a*a/max(l,.3)+rs.normal()*.06]) for a,b_ in zip(q,sp)]
        Nn+=[(lambda v:v/np.linalg.norm(v))(np.array([math.cos(t)*.3,math.sin(t)*.3,1])+rs.normal(size=3)*.35) for _ in range(m_)]
    return leaves(C,Nn,.13,.28)
def trunk(H,r):
    V=[];F=[]
    for j in range(9):
        for i in range(8):a=i*.7854;k=r*(1-j/9*.85)*(1.35 if j==0 else 1);V.append((math.cos(a)*k+.05*math.sin(j),math.sin(a)*k,H*j/8-.5))
    for j in range(8):
        for i in range(8):F.append((j*8+i,j*8+(i+1)%8,j*8+8+(i+1)%8,j*8+8+i))
    return V,F
T=[]
LN=16000 if fine else 6000
for k in range(6):
    if k<3:(V,F),(tv,tf),lm=broad(k+1,LN),trunk(5,.13),(L1,L3,L1)[k]
    else:(V,F),(tv,tf),lm=cedar(k+1,LN),trunk(12.5,.17),L2
    me=bpy.data.meshes.new('t');o=len(V);me.from_pydata(list(V)+tv,[],F+[tuple(a+o for a in f) for f in tf]);me.materials.append(lm);me.materials.append(bk);me.polygons.foreach_set('material_index',[0]*len(F)+[1]*len(tf));me.update();T.append(me)
rs.seed(5);fern=[]
for k in range(3): # しだ・草
    C=[];Nn=[]
    for j in range(16):
        t=rs.uniform(0,6.28);l=rs.uniform(.25,.5)
        for q in np.linspace(.1,1,16):
            for s in(-1,1):C.append(np.array([math.cos(t)*q*l-math.sin(t)*s*.05*(1.2-q),math.sin(t)*q*l+math.cos(t)*s*.05*(1.2-q),.32*q-.38*q*q]));v=np.array([math.cos(t)*.3*q,math.sin(t)*.3*q,1])+rs.normal(size=3)*.2;Nn.append(v/np.linalg.norm(v))
    V,F=leaves(C,Nn,.045,.4);me=bpy.data.meshes.new('f');me.from_pydata(V,[],F);me.materials.append(L3 if k==2 else L1);me.update();fern.append(me)
cnt=0
while cnt<(1500 if fine else 900): # 木。近くは広葉樹、遠くは杉
    x=rs.normal(0,45);y=rs.choice([-1,1])*(rs.exponential(22)+5.2);z=hgt(x,y)
    if z<-1 or (abs(x)<3.2 and abs(y)<15):continue
    far=abs(y)>14 or abs(x)>40;k=rs.randint(3,6) if rs.rand()<(.72 if far else .25) else rs.randint(0,3);s=rs.uniform(.7,1.25)*(1 if far else .8);inst(T[k],(x,y,z-.2),s,rs.uniform(0,6.28),.05);cnt+=1
for i in range(8500 if fine else 4200): # 崖と岸の、しだ
    s=rs.choice([-1,1]);x=rs.normal(0,9)
    if rs.rand()<.62:
        z=rs.uniform(-11.5,-.1);y=s*(G-.55-1.0*(1-(z+12)/12)+rs.uniform(-.1,.35));
        if fb(x*.5,z*.6,s*3)<-.02:continue
        inst(fern[i%3],(x,y,z),rs.uniform(.35,.95),rs.uniform(0,6.28),.9)
    else:
        y=s*rs.uniform(G+.05,9)
        if abs(x)<1.15:continue
        inst(fern[i%3],(x,y,hgt(x,y)),rs.uniform(.5,1.3),rs.uniform(0,6.28),.2)
# 空と太陽と、もや
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;ns=w.node_tree.nodes;ln=w.node_tree.links;bg=ns['Background'];tc=N(ns,'ShaderNodeTexCoord');sx=N(ns,'ShaderNodeSeparateXYZ');ln.new(tc.outputs['Generated'],sx.inputs[0]);r=ramp(ns,(0,(.72,.80,.86)),(.75,(.11,.26,.58)),(.2,(.42,.60,.80)));ln.new(sx.outputs[2],r.inputs[0])
n=N(ns,'ShaderNodeTexNoise',_Scale=2.2,_Detail=11,_Roughness=.58,_Distortion=.3);mp=N(ns,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,2.6);ln.new(tc.outputs['Generated'],mp.inputs[0]);ln.new(mp.outputs[0],n.inputs['Vector']);cr=ramp(ns,(.5,(0,0,0)),(.72,(1,1,1)));ln.new(n.outputs[0],cr.inputs[0]);mx=N(ns,'ShaderNodeMix',data_type='RGBA');ln.new(cr.outputs[0],mx.inputs[0]);ln.new(r.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.95,.96,.98,1);ln.new(mx.outputs[2],bg.inputs[0]);bg.inputs[1].default_value=1.45
l=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN'));l.data.energy=6.2;l.data.angle=.012;l.data.color=(1,.93,.82);SUN=Vector((-.45,-.30,.84));l.rotation_euler=SUN.to_track_quat('Z','Y').to_euler();sc.collection.objects.link(l)
c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(c);sc.camera=c;c.data.type='PANO';c.data.clip_end=2000
try:c.data.panorama_type='EQUIRECTANGULAR'
except Exception:c.data.cycles.panorama_type='EQUIRECTANGULAR'
c.location=(0,0,1.3);c.rotation_euler=(math.pi/2,0,0) # 絵の真ん中が +y（橋の先）
vl=sc.view_layers[0];
sc.render.engine='CYCLES';sc.cycles.samples=SP;sc.cycles.use_adaptive_sampling=True;sc.cycles.adaptive_threshold=.03;sc.cycles.use_denoising=True;sc.cycles.max_bounces=5;sc.cycles.transparent_max_bounces=4;sc.render.resolution_x=RW;sc.render.resolution_y=RW//2
sc.view_settings.view_transform='Standard';sc.render.image_settings.file_format='OPEN_EXR_MULTILAYER' if 0 else 'PNG'
sc.render.filepath=OUT;bpy.ops.render.render(write_still=True)
# もや: カメラからの遠さだけをもう1回描いて、遠いほど空の色へ寄せる
m,ns,ln,b=M('dist');cd=N(ns,'ShaderNodeCameraData');q=N(ns,'ShaderNodeMath',operation='DIVIDE');q.inputs[1].default_value=200;e=N(ns,'ShaderNodeEmission');ln.new(cd.outputs['View Distance'],q.inputs[0]);ln.new(q.outputs[0],e.inputs[0]);ln.new(e.outputs[0],ns['Material Output'].inputs[0])
vl.material_override=m;bg.inputs[1].default_value=0;l.data.energy=0;sc.cycles.samples=6;sc.cycles.use_denoising=False;sc.view_settings.view_transform='Raw';sc.render.filepath=OUT+'.d.png';bpy.ops.render.render(write_still=True)
from PIL import Image
A=np.asarray(Image.open(OUT).convert('RGB'))/255.;D_=np.asarray(Image.open(OUT+'.d.png').convert('RGB'))[:,:,0]/255.*200
k=(1-np.exp(-np.maximum(D_-10,0)/85))[:,:,None]*.85;A=A*(1-k)+np.array([.70,.79,.85])*k;Image.fromarray((A*255).astype('uint8')).save(OUT)
# 奥行き用の粗い網（three の向き: x=x, y=z, z=-y）
V,F=grid(56,64,pw(160,12,4),pw(110,7,5));np.savez(OUT+'.npz',v=np.array([(x,max(z,-12.75),-y) for x,y,z in V],np.float32),f=np.array(F))
