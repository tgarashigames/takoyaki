# 背景: 部屋のテーブルに置いた人入りティッシュ箱。1m=人の身長の単位（箱は本物の約7倍の大きさ）
import sys;sys.path.insert(0,'/tmp/t')
import rn,bpy,math,random,numpy as np
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:];mode=a[0];PX=float(a[1]);sm=int(a[2])
s=rn.reset(sm,transparent=mode!='all');rn.lights();random.seed(4);nd=rn.nd
BW,BD,BH=1.75,.85,.62;TOP=0 # 箱の上面を z=0 に
def M(n,c=(.8,.8,.8),r=.6,tex=None,**k):
    m=bpy.data.materials.new(n);m.use_nodes=True;p=[q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED'][0];p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r
    for kk,v in k.items():p.inputs[kk.replace('_',' ')].default_value=v
    if tex:i=rn.img(m.node_tree,tex);m.node_tree.links.new(i.outputs[0],p.inputs['Base Color'])
    return m,p
def box(x,y,z,w,d,h,m,bev=.0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=bpy.context.object;o.scale=(w,d,h);bpy.ops.object.transform_apply(location=False,scale=True);o.data.materials.append(m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4
    return o
def grid(name,f,nu,nv,m,uvf=None):
    V=[f(u/(nu-1),v/(nv-1)) for v in range(nv) for u in range(nu)];F=[(j*nu+i,j*nu+i+1,(j+1)*nu+i+1,(j+1)*nu+i) for j in range(nv-1) for i in range(nu-1)]
    me=bpy.data.meshes.new(name);me.from_pydata(V,[],F);l=me.uv_layers.new()
    for p in me.polygons:
        for li,vi in zip(p.loop_indices,p.vertices):l.data[li].uv=(vi%nu/(nu-1),vi//nu/(nv-1))
    me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(m);o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);return o
front=[];back=[]
card,_=M('card',(.72,.81,.77),.55);fm,_=M('front',r=.42,tex='/tmp/t/front.png');sd,_=M('side',r=.42,tex='/tmp/t/side.png')
# 正面（ほんの少しふくらむ）
front.append(grid('f',lambda u,v:((u-.5)*BW,-BD/2-.018*math.sin(u*math.pi)*math.sin(v*math.pi),-BH*(1-v)),30,12,fm))
for k in(-1,1):front.append(grid('sd',lambda u,v,k=k:(k*BW/2,(u-.5)*BD*-k*-1,-BH*(1-v)),4,4,sd))
back.append(grid('bk',lambda u,v:((u-.5)*BW,BD/2,-BH*(1-v)),4,4,card))
# 上面: 楕円の穴をあける。手前半分と奥半分を分ける
EX,EY=.52,.235
def topf(half):
    def f(u,v):
        t=(u if half<0 else -u)*math.pi+(math.pi if half<0 else math.pi) # 手前: pi..2pi
        if half>0:t=math.pi*(1-u)
        cx,cy=math.cos(t),math.sin(t);ex,ey=cx*EX,cy*EY
        q=max(abs(cx)/(BW/2),abs(cy)/(BD/2));bx,by=cx/q,cy/q
        return(ex+(bx-ex)*v,ey+(by-ey)*v,-.006*math.sin(v*3.14))
    return f
front.append(grid('t1',topf(-1),80,8,card));back.append(grid('t2',topf(1),80,8,card))
# 取り口のフィルム: 乳白色。まん中の切れ目が、人の胴のぶんだけ開いて、めくれ上がる
film=bpy.data.materials.new('film');film.use_nodes=True;t=film.node_tree;p=[q for q in t.nodes if q.type=='BSDF_PRINCIPLED'][0];p.inputs['Base Color'].default_value=(.93,.95,.96,1);p.inputs['Roughness'].default_value=.16;p.inputs['Transmission Weight'].default_value=.25;p.inputs['Coat Weight'].default_value=.5
def flm(half):
    def f(u,v):
        t=math.pi+u*math.pi if half<0 else math.pi*(1-u);cx,cy=math.cos(t),math.sin(t)
        hx,hy=.27,.125;r=v # 0 外 → 1 切れ口
        x=EX*cx*(1-r)+hx*cx*abs(cx)**-.0*r;y=EY*1.01*cy*(1-r)+hy*cy*r
        wr=.010*math.sin(u*19+2*math.sin(u*7))+.004*math.sin(u*37+1);up=max(0,(r-.45)/.55)
        z=.004+.075*up**1.5*(.8+.2*math.sin(u*11+2))+wr*r*1.3
        return(x+wr*.7*r,y+wr*.5*r+(.02*up*cy),z)
    return f
front.append(grid('fl1',flm(-1),240,26,film));back.append(grid('fl2',flm(1),240,26,film))
for o in front+back:
    if o.name.startswith('fl'):
        x=o.modifiers.new('s','SOLIDIFY');x.thickness=.003
dark,_=M('in',(.01,.01,.012),1);back.append(grid('in',lambda u,v:((u-.5)*BW*.96,(v-.5)*BD*.96,-.3),2,2,dark))
if mode=='all':
    wood=bpy.data.materials.new('wood');wood.use_nodes=True;t=wood.node_tree;L=t.links.new;p=[q for q in t.nodes if q.type=='BSDF_PRINCIPLED'][0]
    tc=nd(t,'ShaderNodeTexCoord');mp=nd(t,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(.35,4.2,1);L(tc.outputs['Object'],mp.inputs[0]);n1=nd(t,'ShaderNodeTexNoise');n1.inputs['Scale'].default_value=1.6;n1.inputs['Detail'].default_value=9;n1.inputs['Distortion'].default_value=1.1;L(mp.outputs[0],n1.inputs['Vector'])
    mp2=nd(t,'ShaderNodeMapping');mp2.inputs['Scale'].default_value=(1.2,60,1);L(tc.outputs['Object'],mp2.inputs[0]);n2=nd(t,'ShaderNodeTexNoise');n2.inputs['Scale'].default_value=2;n2.inputs['Detail'].default_value=5;L(mp2.outputs[0],n2.inputs['Vector'])
    cr=nd(t,'ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.3;e[0].color=(.16,.075,.03,1);e[1].position=.72;e[1].color=(.46,.26,.12,1);mx=nd(t,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=.55;L(n1.outputs[0],cr.inputs[0]);L(cr.outputs[0],mx.inputs[6]);L(n2.outputs[0],mx.inputs[7]);h=nd(t,'ShaderNodeHueSaturation');h.inputs['Value'].default_value=1.7;L(mx.outputs[2],h.inputs['Color']);L(h.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=.33;p.inputs['Coat Weight'].default_value=.25;p.inputs['Coat Roughness'].default_value=.12
    b=nd(t,'ShaderNodeBump');b.inputs['Strength'].default_value=.15;b.inputs['Distance'].default_value=.02;L(n2.outputs[0],b.inputs['Height']);L(b.outputs[0],p.inputs['Normal'])
    box(0,1.2,-BH-.15,14,6.4,.3,wood,.03)
    # みかん（大きさの手がかり）と湯のみ
    def mikan(x,y,r):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=40,radius=r,location=(x,y,-BH+r*.82));o=bpy.context.object;o.scale=(1,1,.82);bpy.ops.object.shade_smooth();m,p=M('mk',(.9,.27,.02),.38);t=m.node_tree;v=nd(t,'ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=34;tc=nd(t,'ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],v.inputs['Vector']);b=nd(t,'ShaderNodeBump');b.inputs['Strength'].default_value=.35;b.inputs['Distance'].default_value=.012;t.links.new(v.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);p.inputs['Subsurface Weight'].default_value=.15;p.inputs['Subsurface Scale'].default_value=.05;o.data.materials.append(m)
        bpy.ops.mesh.primitive_cylinder_add(radius=r*.09,depth=r*.1,location=(x,y,-BH+r*1.6));bpy.context.object.data.materials.append(M('hta',(.12,.2,.05),.8)[0])
    mikan(-.78,-.98,.23);mikan(.93,-1.12,.225);mikan(1.5,.9,.24)
    # 奥の部屋（ぼける）
    wall,_=M('wall',(.78,.73,.66),.9);box(0,16,4,40,.2,24,wall);fl,_=M('flr',(.33,.2,.11),.5);box(0,9,-5.5,40,16,.2,fl)
    em=bpy.data.materials.new('win');em.use_nodes=True;q=[z for z in em.node_tree.nodes if z.type=='BSDF_PRINCIPLED'][0];q.inputs['Emission Color'].default_value=(.86,.94,1,1);q.inputs['Emission Strength'].default_value=3.2;q.inputs['Base Color'].default_value=(0,0,0,1)
    box(-3.3,15.8,4.2,4.2,.1,8.5,em);fr,_=M('fr',(.9,.89,.86),.5)
    for x in(-5.45,-3.3,-1.2):box(x,15.65,4.2,.22,.2,8.8,fr)
    cu,_=M('cur',(.82,.76,.64),.95);grid('cu',lambda u,v:(-1.1+u*2.0,15.3+.22*math.sin(u*40),-1.6+v*11),120,3,cu);grid('cu2',lambda u,v:(-7.2+u*1.9,15.3+.22*math.sin(u*40),-1.6+v*11),120,3,cu)
    so,_=M('sofa',(.17,.27,.27),.95);box(3.6,13,-3,7,2.4,2.2,so,.35);box(3.6,14,-1.3,7,.9,3,so,.35);cs,_=M('cs',(.75,.42,.15),.95);box(2.2,12.9,-1.1,1.7,.5,1.6,cs,.25)
    sh,_=M('shelf',(.4,.24,.12),.6);box(4.6,15.6,5.0,4.6,.9,.16,sh)
    for i in range(16):
        h=random.uniform(.9,1.6);box(2.8+i*.2+.0,15.5,5.1+h/2,.17,.6,h,M('bk%d'%i,random.choice([(.5,.1,.08),(.1,.2,.35),(.75,.7,.6),(.12,.28,.2),(.7,.5,.15)]),.7)[0])
    po,_=M('pot',(.75,.72,.68),.6);bpy.ops.mesh.primitive_cylinder_add(radius=.45,depth=.8,location=(6.5,15.3,5.5));bpy.context.object.data.materials.append(po)
    lf,_=M('leaf',(.07,.2,.05),.5)
    for i in range(50):
        a_=random.uniform(0,6.28);r_=random.uniform(.1,.9);bpy.ops.mesh.primitive_uv_sphere_add(segments=8,ring_count=6,radius=.24,location=(6.5+r_*math.cos(a_),15.2+.3*math.sin(a_),6.2+random.uniform(0,1.3)));o=bpy.context.object;o.scale=(1,.3,.55);o.rotation_euler=(a_,a_*2,0);o.data.materials.append(lf)
    rn.light((-3,13,6),(0,0,0),6,500,(.9,.95,1))
else:
    for o in back:bpy.data.objects.remove(o)
# カメラ: 透視。取り口(原点)の位置で、人の絵と同じ縮尺
X0,Y0,W_,H_=-1.1,-1.15,2.2,4.4 # 画面上の範囲(m)
DIST=14;rn.cam(0,0,W_,H_,PX);o=s.camera;o.data.type='PERSP';o.location=(0,-DIST*math.cos(rn.EL),DIST*math.sin(rn.EL));o.data.sensor_fit='VERTICAL';o.data.angle_y=2*math.atan(H_/2/DIST);o.data.shift_y=(Y0+H_/2)/H_;o.data.clip_end=200
if mode=='all':o.data.dof.use_dof=True;o.data.dof.focus_distance=DIST;o.data.dof.aperture_fstop=.0;o.data.lens=o.data.lens;o.data.dof.aperture_fstop=.35
if len(a)>4: # y0,y1[m] の帯だけを描く
    y0,y1=map(float,a[4].split(','));r=s.render;r.use_border=r.use_crop_to_border=True;r.border_min_x,r.border_max_x=0,1;r.border_min_y=(y0-Y0)/H_;r.border_max_y=(y1-Y0)/H_
rn.shoot(a[3])
