# 「化石」の相手。人くらいの大きさの肉食恐竜の骨を、bpy で組んで書き出す。 python kyoryu.py <出力glb>
# 前は -y（glTF では +z）。節ごとに別の部品：ashi(脚と尾) > dou(胴、腰で回る) > kubi > atama > ago、dou > te(両手。肩で回る)
import bpy,sys,math,random
import numpy as np
from mathutils import Vector
from skimage import measure
R=random.Random(4);bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;D=bpy.data
parts={}
def put(o,n,p):parts.setdefault(n,[]).append(o)
def ball(n,p,r,sc=(1,1,1),sub=2,rot=(0,0,0)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=r,location=p,rotation=rot);o=bpy.context.object;o.scale=sc;put(o,n,p);return o
def bone(n,a,b,r,k=1.55,mid=.8,flat=1):
    a,b=Vector(a),Vector(b);d=b-a;N=10;s=9;V=[];F=[]
    for i in range(s):
        t=i/(s-1);q=r*(mid+(k-mid)*abs(2*t-1)**2.6)*(1 if 0<i<s-1 else .7);V+=[(q*math.cos(2*math.pi*j/N),q*flat*math.sin(2*math.pi*j/N),t*d.length) for j in range(N)]
    for i in range(s-1):
        for j in range(N):F.append((i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j))
    F+=[tuple(range(N))[::-1],tuple(range((s-1)*N,s*N))];me=D.meshes.new('b');me.from_pydata(V,[],F);o=D.objects.new('b',me);S.collection.objects.link(o);o.location=a;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();put(o,n,a)
def tube(n,pts,r,tip=.5):
    for i in range(len(pts)-1):
        k=1-(1-tip)*i/(len(pts)-1);bone(n,pts[i],pts[i+1],r*k,1.04,1)
def vert(n,p,r,sp,yaw=0,w=1):   # 背骨1つ。上に突起、横に短い突起
    ball(n,p,r,(w,.8,1),2);bone(n,p,(p[0],p[1]+sp*.35*math.sin(yaw),p[2]+sp),r*.3,1.3,.9,1.9)
    for s in(-1,1):bone(n,p,(p[0]+s*r*2.1,p[1],p[2]+r*.5),r*.28,1.2)
HIP=(0,0,1.05);NK=(0,-.74,1.12);HD=(0,-.9,1.52);SH=(0,-.62,.93)
# 脚と尾
for s in(-1,1):
    x=s*.13;bone('ashi',(x,0,1.0),(x*1.25,-.24,.62),.036);bone('ashi',(x*1.25,-.24,.62),(x*1.2,.12,.33),.028);bone('ashi',(x*1.25+.02*s,-.22,.6),(x*1.2+.02*s,.12,.33),.012);bone('ashi',(x*1.2,.12,.33),(x*1.2,0,.07),.024)
    for a in(-.45,0,.45):
        q=(x*1.2,0,.06)
        for L,r in((.1,.016),(.08,.013),(.06,.011)):e=(q[0]+L*math.sin(a),q[1]-L*math.cos(a),max(.02,q[2]-.018));bone('ashi',q,e,r);q=e
        bone('ashi',q,(q[0],q[1]-.045,.005),.011,1,.5)
for i in range(22):t=i/21;vert('ashi',(0,.1+1.55*t,1.08+.12*math.sin(t*2.6)),.036*(1-t*.75),.085*(1-t),0)
# 胴
for i in range(11):t=i/10;vert('dou',(0,.03-.74*t,1.09+.05*math.sin(t*3.1)),.04,.115*(1-.3*t))
for s in(-1,1):
    bone('dou',(s*.06,.13,1.12),(s*.07,-.17,1.15),.05,1.3,1,.3);bone('dou',(s*.07,.01,1.05),(s*.05,-.16,.72),.022,1.3);bone('dou',(s*.07,.03,1.05),(s*.05,.24,.76),.02,1.3)
    for i in range(9):
        t=i/8;y=-.16-.5*t;L=.3+.14*math.sin(.5+t*2.2);w=.15-.02*abs(t-.5);P=[]
        for k in range(8):a=k/7*2.35;P.append((s*w*math.sin(a+.05)*1.05,y-.05*k/7-.05*math.sin(a),1.1-L*(1-math.cos(a))*.56))
        tube('dou',P,.0135,.55)
    bone('dou',(s*.13,-.5,1.07),(s*.1,-.68,.88),.032,1.2,1,.35)
for i in range(5):ball('dou',(0,-.3-.08*i,.76+.01*i),.028,(1,1.3,.5))
# 首
for i in range(8):
    t=i/7;a=Vector(NK);b=Vector(HD);p=a.lerp(b,t)+Vector((0,-.09*math.sin(t*3.14)*(1-1.3*t),0));vert('kubi',tuple(p),.036-.006*t,.055,2)
    for s in(-1,1):bone('kubi',tuple(p),(s*.05,p.y+.05,p.z-.05),.008)
# 頭：横から見た形を厚みつきで彫る
def carve(f,lo,hi,h):
    g=[np.arange(lo[i],hi[i],h) for i in range(3)];X,Y,Z=np.meshgrid(*g,indexing='ij');V=f(X,Y,Z);v,F,_,_=measure.marching_cubes(V,0,spacing=(h,)*3);return v+np.array(lo),F
sm=lambda a,b,k:-np.log(np.exp(-k*a)+np.exp(-k*b))/k
def ell(y,z,cy,cz,a,b,th=0):
    c,s=math.cos(th),math.sin(th);u=(y-cy)*c+(z-cz)*s;v=-(y-cy)*s+(z-cz)*c;return (np.sqrt((u/a)**2+(v/b)**2)-1)*min(a,b)
def skull(X,Y,Z):   # y: 0=首 -.46=鼻先
    t=np.clip(-Y/.46,0,1);top=.105+.035*np.sin(np.clip(t*3.3,0,3.14))-.105*t**2.2;bot=-.015+.018*np.sin(t*5);mid=(top+bot)/2;hh=(top-bot)/2;w=(.085-.055*t**.8)*(.75+.25*np.sin(np.clip(t*3,0,3.14)))
    e=np.sqrt((np.abs(X)/w)**2.6+(np.abs(Z-mid)/hh)**2.6+1e-9)**(1/1.3*1.0)
    d=(e-1)*.03;d=np.maximum(d,np.maximum(Y-0,-.46-Y))
    for cy,cz,a,b,th in((-.155,.085,.037,.042,.2),(-.262,.058,.052,.03,.25),(-.345,.043,.022,.014,.3),(-.05,.075,.03,.038,-.1),(-.425,.036,.018,.011,.3)):d=np.maximum(d,-ell(Y,Z,cy,cz,a,b,th))
    inn=np.maximum((np.abs(X)/(w*.62))-1,(np.abs(Z-mid)/(hh*.72))-1)*.02;return np.maximum(d,-inn)
def jaw(X,Y,Z):
    t=np.clip(-Y/.44,0,1);top=.0+.012*np.sin(t*3.1)+.035*np.exp(-((t-.12)/.1)**2);bot=-.055+.028*t**1.5;c=(.08-.05*t**.9);ins=(np.abs(X)-c);d=np.maximum(np.abs(ins)-.011,np.maximum(Z-top,bot-Z));d=np.where(t>.9,np.maximum(np.abs(X)-c-.011,np.maximum(Z-top,bot-Z)),d);d=np.maximum(d,np.maximum(Y,-.45-Y));return np.maximum(d,-ell(Y,Z,-.11,-.02,.03,.014))
def addm(n,f,lo,hi,off):
    v,F=carve(f,lo,hi,.0058);me=D.meshes.new('s');me.from_pydata([tuple(q) for q in v],[],[tuple(int(i) for i in q) for q in F]);o=D.objects.new('s',me);S.collection.objects.link(o);o.location=off;m=o.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=3;m=o.modifiers.new('d','DECIMATE');m.ratio=.3;put(o,n,off)
addm('atama',skull,(-.11,-.48,-.05),(.11,.02,.17),HD);addm('ago',jaw,(-.11,-.47,-.08),(.11,.02,.06),(HD[0],HD[1],HD[2]-.02))
for s in(-1,1):
    for i in range(13):
        t=.3+.68*i/12;y=-.46*t;w=(.085-.055*t**.8)*.86;L=.034*(1-.35*abs(t-.65))*(.8+.4*R.random())
        bone('atama',(s*w,HD[1]+y,HD[2]-.008),(s*w,HD[1]+y+.008,HD[2]-.012-L),.0075,1,.55)
        c=(.08-.05*t**.9);bone('ago',(s*c,HD[1]-.44*t,HD[2]-.018),(s*c,HD[1]-.44*t+.006,HD[2]+.008),.006,1,.5)
# 手。名刺を前に出す形。手首の先が (0,-.98,.80) あたり
for s in(-1,1):
    a=(s*.11,SH[1],SH[2]);b=(s*.15,-.6,.74);c=(s*.085,-.84,.8);bone('te',a,b,.019);bone('te',b,c,.014);bone('te',(b[0]+.015*s,b[1],b[2]),(c[0]+.015*s,c[1],c[2]),.01)
    for k,(dx,dz) in enumerate(((.0,.016),(-.022*s,-.012),(.02*s,-.01))):
        q=(c[0]+dx*.4,c[1]-.02,c[2]+dz);e=(q[0]-s*.012+dx,q[1]-.075,q[2]+.004);g=(e[0]-s*.02,e[1]-.05,.803+(.006 if k==0 else -.008));bone('te',q,e,.009);bone('te',e,g,.0075);bone('te',g,(g[0]-s*.01,g[1]-.03,g[2]-.002),.008,1,.45)
piv={'ashi':(0,0,0),'dou':HIP,'kubi':NK,'atama':HD,'ago':(HD[0],HD[1],HD[2]-.02),'te':SH};par={'dou':'ashi','kubi':'dou','atama':'kubi','ago':'atama','te':'dou'};ob={}
m=D.materials.new('hone');m.use_nodes=True;nt=m.node_tree;b=nt.nodes.get('Principled BSDF');b.inputs['Roughness'].default_value=.62;va=nt.nodes.new('ShaderNodeVertexColor');va.layer_name='Col';nt.links.new(va.outputs[0],b.inputs['Base Color'])
from mathutils import noise as N
for n,os in parts.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in os:o.select_set(True)
    bpy.context.view_layer.objects.active=os[0];bpy.ops.object.convert(target='MESH');bpy.ops.object.join();o=bpy.context.object;o.name=n;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);S.cursor.location=piv[n];bpy.ops.object.origin_set(type='ORIGIN_CURSOR');bpy.ops.object.shade_smooth()
    me=o.data;me.materials.clear();me.materials.append(m);a=me.color_attributes.new('Col','BYTE_COLOR','POINT')
    for v in me.vertices:
        p=(o.matrix_world@v.co);q=.5+.5*N.fractal(p*9,1,2,5);q2=.5+.5*N.fractal(p*42,1,2,3);k=max(0,min(1,q*.75+q2*.35));f=.72+.28*max(0,v.normal.z*.6+.5);a.data[v.index].color=(*[ (x+(y-x)*k)*f for x,y in zip((.26,.165,.09),(.78,.66,.48))],1)
    ob[n]=o
for c,pn in par.items():ob[c].parent=ob[pn];ob[c].matrix_parent_inverse=ob[pn].matrix_world.inverted()
print({n:len(o.data.polygons) for n,o in ob.items()})
bpy.ops.export_scene.gltf(filepath=sys.argv[-1],export_format='GLB',export_vertex_color='MATERIAL',export_normals=True,export_texcoords=False)
