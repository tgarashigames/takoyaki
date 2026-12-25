# the car: x along it, y away from the glass (0) to the far wall (2.5), z up. Metres.
import bpy,bmesh,numpy as np,math,sys
from mathutils import Vector,Matrix
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;MT={}
def mt(n,c=(1,1,1),r=.6,m=0,e=0):
    if n in MT:return MT[n]
    t=bpy.data.materials.new(n);t.use_nodes=True;p=t.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=m
    if e:p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=e
    MT[n]=t;return t
mt('wall',(.62,.60,.53),.45);mt('floor',(.20,.21,.20),.55);mt('ceil',(.75,.75,.72),.6);mt('steel',(.55,.56,.57),.3,1);mt('seat',(.05,.16,.10),.95);mt('print',(.6,.6,.55),.6);mt('rubber',(.03,.03,.03),.7);mt('kick',(.16,.13,.10),.6);mt('light',(1,.97,.90),.5,0,9);mt('door',(.50,.51,.50),.35,.0)
X0,X1,D,H=-3.3,3.3,2.5,2.24;G={}
def add(o,g='static'):
    G.setdefault(g,[]).append(o);return o
def obj(n,me,m):
    o=bpy.data.objects.new(n,me);sc.collection.objects.link(o)
    if m:me.materials.append(mt(m))
    return o
def uvbox(o,s=1):
    me=o.data;u=me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        n=p.normal;k=max(range(3),key=lambda i:abs(n[i]))
        for l in p.loop_indices:
            c=o.matrix_world@me.vertices[me.loops[l].vertex_index].co;u.data[l].uv={0:(c.y*s,c.z*s),1:(c.x*s,c.z*s),2:(c.x*s,c.y*s)}[k]
def box(a,b,m,bev=.006,g='static',seg=2):
    a,b=Vector(a),Vector(b);bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);
    for v in bm.verts:v.co=Vector((a[i]+(v.co[i]+.5)*(b[i]-a[i]) for i in range(3)))
    if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,.45*min(abs(b[i]-a[i]) for i in range(3))),segments=seg,affect='EDGES',profile=.6)
    me=bpy.data.meshes.new('b');bm.to_mesh(me);bm.free()
    for p in me.polygons:p.use_smooth=True
    o=obj('b',me,m);
    if bev:
        for p in me.polygons:p.use_smooth=p.area<.0016 or False
    uvbox(o);return add(o,g)
def tube(pts,r,m,g='static',n=12,closed=False):
    pts=[Vector(p) for p in pts];bm=bmesh.new();R=[];N=len(pts);up=None
    for i,p in enumerate(pts):
        a=pts[(i-1)%N] if closed or i else p;b=pts[(i+1)%N] if closed or i<N-1 else p;t=(b-a).normalized()
        if up is None:up=Vector((0,0,1)) if abs(t.z)<.9 else Vector((1,0,0))
        u=(up-t*up.dot(t)).normalized();up=u;w=t.cross(u);R.append([bm.verts.new(p+(u*math.cos(2*math.pi*k/n)+w*math.sin(2*math.pi*k/n))*r) for k in range(n)])
    for i in range(N if closed else N-1):
        A,B=R[i],R[(i+1)%N]
        for k in range(n):bm.faces.new((A[k],A[(k+1)%n],B[(k+1)%n],B[k]))
    if not closed:bm.faces.new(R[0][::-1]);bm.faces.new(R[-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new('t');bm.to_mesh(me);bm.free()
    for p in me.polygons:p.use_smooth=len(p.vertices)==4
    o=obj('t',me,m);uvbox(o);return add(o,g)
def quad(a,b,c,d,m,uv=None,g='static'):
    me=bpy.data.meshes.new('q');me.from_pydata([a,b,c,d],[],[(0,1,2,3)]);u=me.uv_layers.new(name='UVMap');o=obj('q',me,m)
    if uv:
        for l,(x,y) in zip(u.data,uv):l.uv=(x,y)
    else:uvbox(o)
    return add(o,g)
bend=lambda a,c,b,r=.05,n=5:[c+(a-c).normalized()*r*(1-t)**2+(b-c).normalized()*r*t**2 for t in[i/n for i in range(n+1)]]
def pipe(ps,r,m='steel',rad=.05,**k):
    ps=[Vector(p) for p in ps];q=[ps[0]]
    for i in range(1,len(ps)-1):q+=bend(ps[i-1],ps[i],ps[i+1],rad)
    return tube(q+[ps[-1]],r,m,**k)
# floor, with a hatch and yellow edge line
box((X0,-.02,-.06),(X1,D,0),'floor',0);box((-.55,1.0,-.002),(.15,1.55,.003),'steel',.002);
# ceiling: middle raised, lights in two rows
box((X0,-.02,H),(X1,D,H+.06),'ceil',0);box((X0,0,H-.13),(X1,.34,H),'ceil',.03);box((X0,D-.40,H-.13),(X1,D,H),'ceil',.03)
for y in(.78,1.72):
    for i in range(4):
        x=X0+.42+i*1.6;box((x,y-.075,H-.055),(x+1.4,y+.075,H-.012),'light',.02);box((x-.03,y-.095,H-.022),(x+1.43,y+.095,H+.002),'steel',.005)
for i in range(5):
    x=X0+.7+i*1.3
    for k in range(7):box((x-.17,1.13+k*.035,H-.012),(x+.17,1.145+k*.035,H+.002),'wall',0)
# far wall: seat bay with three windows, then the doors
FW=[(-2.75,-1.62),(-1.42,-.29),(-.09,1.04)];SX0,SX1=-2.85,1.14;DX0,DX1=1.42,2.72
def wallrow(y0,y1,holes,z0,z1,x0=X0,x1=X1,m='wall'):
    box((x0,y0,0),(x1,y1,z0),m,.0);box((x0,y0,z1),(x1,y1,H),m,0);x=x0
    for a,b in holes:box((x,y0,z0),(a,y1,z1),m,0);x=b
    box((x,y0,z0),(x1,y1,z1),m,0)
wallrow(D,D+.08,FW,.92,1.78,X0,DX0);box((DX1,D,0),(X1,D+.08,H),'wall',0);box((DX0,D,1.92),(DX1,D+.08,H),'wall',0)
def frame(a,b,z0,z1,y,t=.035,d=.022,m='steel'):
    s=-1 if y>1 else 1;Y=sorted((y,y+s*d));
    box((a-t,Y[0],z0-t),(b+t,Y[1],z0),m);box((a-t,Y[0],z1),(b+t,Y[1],z1+t),m);box((a-t,Y[0],z0),(a,Y[1],z1),m);box((b,Y[0],z0),(b+t,Y[1],z1),m)
for a,b in FW:
    frame(a,b,.92,1.78,D);box((a,D+.02,1.46),(b,D+.05,1.49),'steel',.004);box((a,D-.03,1.735),(b,D-.005,1.78),'steel',.01);quad((a,D+.055,.92),(b,D+.055,.92),(b,D+.055,1.78),(a,D+.055,1.78),'pane',g='pane')
# doors: two leaves, each with a tall window
for a,b in((DX0,2.068),(2.072,DX1)):
    w0,w1=a+.13,b-.13;Y=(D+.03,D+.07);box((a,Y[0],0),(b,Y[1],.80),'door',0);box((a,Y[0],1.72),(b,Y[1],1.92),'door',0);box((a,Y[0],.80),(w0,Y[1],1.72),'door',0);box((w1,Y[0],.80),(b,Y[1],1.72),'door',0)
    frame(w0,w1,.80,1.72,D+.03,.018,.012,'rubber');quad((w0,D+.06,.8),(w1,D+.06,.8),(w1,D+.06,1.72),(w0,D+.06,1.72),'pane',g='pane')
box((2.063,D+.022,0),(2.077,D+.05,1.92),'rubber',.003);box((DX0-.05,D-.03,1.92),(DX1+.05,D+.02,2.05),'steel',.01)
for x in(DX0-.025,DX1+.025):box((x-.025,D-.012,0),(x+.025,D+.03,1.92),'steel',.006)
box((DX0,D-.36,.0),(DX1,D-.30,.004),'print',.001);box((DX0,D-.02,-.01),(DX1,D+.05,.012),'steel',.004)
# long seat
def cushion(x0,x1):
    n=int(round((x1-x0)/.46));w=(x1-x0)/n
    for i in range(n):
        a=x0+i*w;box((a+.004,D-.52,.34),(a+w-.004,D-.06,.455),'seat',.045,seg=4);o=box((a+.004,D-.13,.47),(a+w-.004,D-.03,.86),'seat',.045,seg=4)
cushion(SX0,SX1);box((SX0-.02,D-.46,.05),(SX1+.02,D-.04,.34),'kick',.01);box((SX0,D-.47,.09),(SX1,D-.462,.27),'steel',.002)
for i in range(26):x=SX0+.12+i*.15;box((x,D-.474,.12),(x+.09,D-.468,.135),'rubber',0);box((x,D-.474,.19),(x+.09,D-.468,.205),'rubber',0)
for x in(SX0-.05,SX1+.05):
    pipe([(x,D-.02,.62),(x,D-.56,.62),(x,D-.56,H)],.016,rad=.09);tube([(x,D-.56,0),(x,D-.56,.62)],.016,'steel');box((x-.008,D-.52,.10),(x+.008,D-.02,.60),'wall',.004)
# rack over the seat
for y in(D-.34,D-.27,D-.20,D-.13):tube([(SX0-.05,y,1.90),(SX1+.05,y,1.90)],.009,'steel',n=8)
tube([(SX0-.05,D-.37,1.93),(SX1+.05,D-.37,1.93)],.013,'steel')
for i in range(5):x=SX0+i*(SX1-SX0)/4;pipe([(x,D-.37,1.93),(x,D-.36,1.875),(x,D,1.86)],.008,rad=.03,n=8)
# rail for the straps
SY=D-.62;tube([(SX0-.05,SY,1.80),(SX1+.05,SY,1.80)],.014,'steel')
for i in range(4):x=SX0+.2+i*(SX1-SX0-.4)/3;tube([(x,SY,1.80),(x,SY,H)],.012,'steel')
# posters over the windows, and hanging in the middle: one atlas, cells of 1/4 x 1/8
def cell(c,r,w=1,h=1):return[(c/4+.002,1-(r+h)/8+.002),((c+w)/4-.002,1-(r+h)/8+.002),((c+w)/4-.002,1-r/8-.002),(c/4+.002,1-r/8-.002)]
def poster(x,z,w,h,y,uv):box((x-w/2-.008,y-.006,z-h/2-.008),(x+w/2+.008,y,z+h/2+.008),'steel',.002);quad((x-w/2,y-.0075,z-h/2),(x+w/2,y-.0075,z-h/2),(x+w/2,y-.0075,z+h/2),(x-w/2,y-.0075,z+h/2),'print',uv)
for i,x in enumerate((-2.18,-.85,.48)):poster(x,1.955+.0,.62,.155,D-.0,cell(i%2*2,i//2,2,1))
poster(DX0-.17,1.35,.20,.40,D,cell(0,4,1,4));poster(DX1+.29,1.42,.42,.21,D,cell(2,2,2,1) );poster(2.07,1.985,.7,.10,D-.03,cell(0,2,2,1))
for i,x in enumerate((-1.9,.95)):
    y=1.26;z0,z1=1.80,2.13;w=.24
    for s in(1,-1):
        q=[(x+s*.004,y-w*s,z0),(x+s*.004,y+w*s,z0),(x+s*.004,y+w*s,z1),(x+s*.004,y-w*s,z1)];quad(*q,'print',cell(1+i,4,1,4))
    box((x-.012,y-w-.02,z1),(x+.012,y+w+.02,z1+.02),'steel',.004);tube([(x,y,z1),(x,y,H)],.006,'steel',n=8)
# the near side: a sill, one long window, posts. The glass itself is not here.
wallrow(-.07,0,[(-2.15,2.15)],.42,2.0);frame(-2.15,2.15,.42,2.0,0,.04,.03);box((-2.19,-.005,.385),(2.19,.10,.41),'steel',.01)
box((-2.15,-.0,1.955),(2.15,.05,2.0),'steel',.012)
for x in(-2.02,2.02):pass
# near side, right: a post with a hook; a rail to lean on
px,py=1.62,.36;tube([(px,py,0),(px,py,H)],.017,'steel');box((px-.03,py-.03,0),(px+.03,py+.03,.012),'steel',.005);box((px-.03,py-.03,H-.012),(px+.03,py+.03,H),'steel',.005)
pipe([(px-.017,py,1.30),(px-.075,py,1.29),(px-.075,py,1.345)],.007,rad=.03,n=8)
# ends of the car
for x,s in((X0,1),(X1,-1)):
    A=sorted((x-s*.06,x));wy=(.85,1.65);box((A[0],0,0),(A[1],wy[0],H),'wall',0);box((A[0],wy[1],0),(A[1],D,H),'wall',0);box((A[0],wy[0],1.94),(A[1],wy[1],H),'wall',0)
    d=sorted((x-s*.045,x-s*.01));box((d[0],wy[0],0),(d[1],wy[1],1.0),'door',0);box((d[0],wy[0],1.72),(d[1],wy[1],1.94),'door',0);box((d[0],wy[0],1.0),(d[1],wy[0]+.12,1.72),'door',0);box((d[0],wy[1]-.12,1.0),(d[1],wy[1],1.72),'door',0)
    e=x-s*.02;quad(*[(e,y,z) for y,z in(((wy[0]+.12,1.0),(wy[1]-.12,1.0),(wy[1]-.12,1.72),(wy[0]+.12,1.72)) if s<0 else ((wy[1]-.12,1.0),(wy[0]+.12,1.0),(wy[0]+.12,1.72),(wy[1]-.12,1.72)))],'pane',g='pane')
    for y in wy:B=sorted((x,x+s*.02));box((B[0],y-.02,0),(B[1],y+.02,1.96),'steel',.005)
    B=sorted((x,x+s*.035));box((B[0],wy[1]-.09,.92),(B[1],wy[1]-.06,1.12),'steel',.008)
# join, unwrap a second time for light
out=[]
for g,L in G.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in L:o.select_set(True)
    bpy.context.view_layer.objects.active=L[0];bpy.ops.object.join();o=bpy.context.object;o.name=g;out.append(o)
    if g=='static':
        o.data.uv_layers.new(name='LM');o.data.uv_layers.active=o.data.uv_layers['LM'];bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.0012,area_weight=0,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
print([(o.name,len(o.data.polygons),[m.name for m in o.data.materials]) for o in out])
bpy.ops.wm.save_as_mainfile(filepath='/tmp/w/train.blend')
if 'look' in sys.argv:
    sc.render.engine='CYCLES';sc.cycles.samples=24;w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1);sc.view_settings.view_transform='AgX'
    G['pane'][0].hide_render=True if False else False
    cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.sensor_fit='VERTICAL';cam.data.angle=math.radians(68);sc.render.resolution_x=390;sc.render.resolution_y=640
    for i,(p,t) in enumerate((((0,-1.0,1.48),(0,1,1.05)),((.6,-.6,1.48),(2,1.5,1.0)),((-.6,-.4,1.5),(-2.4,1.5,1.0)))):
        cam.location=p;cam.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.render.filepath=f'/tmp/w/look{i}.png';bpy.ops.render.render(write_still=True)
