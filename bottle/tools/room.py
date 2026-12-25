import bpy,bmesh,math,random,sys,os,numpy as np
from mathutils import Vector,Matrix
random.seed(7);R=random.random
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
W=1.8;H=2.7;HOLE=.33
# tile = metres one repeat of the picture covers; all of it is written in three.js axes (y up), turned at the end
MAT={'wood':1.1,'oak':1.1,'paint':1.1,'brass':.7,'iron':.7,'leather':.24,'cloth':.35,'wool':.35,'linen':.35,'print':1,'cork':.4,'rope':.3,'wax':1,'black':1,'glassy':1,'plaster':1.6}
mats={k:bpy.data.materials.new(k) for k in MAT}
G={}
class Grp:
    def __init__(s,n,o=(0,0,0)):
        s.n=n;s.o=Vector(o);s.bm=bmesh.new();s.uv=s.bm.loops.layers.uv.new('UVMap');s.col=s.bm.loops.layers.color.new('Col');s.m=[];G[n]=s
    def mi(s,m):
        if m not in s.m:s.m.append(m)
        return s.m.index(m)
def finish(g,faces,m,M,tint,proj='box',grain=None,smooth=False,uv=None):
    i=g.mi(m);t=MAT[m];off=(R()*7,R()*7)
    L=M.to_3x3() if M else Matrix.Identity(3)
    for f in faces:
        f.material_index=i;f.smooth=smooth;n=f.normal
        for l in f.loops:
            c=l.vert.co
            if uv:l[g.uv].uv=uv(c,n)
            else:
                ax=max(range(3),key=lambda k:abs(n[k]));a,b=[(2,1),(0,2),(0,1)][ax];p=(c[a],c[b])
                if grain is not None:
                    if b==grain:p=(p[0],p[1])
                    elif a==grain:p=(p[1],p[0])
                l[g.uv].uv=(p[0]/t+off[0],p[1]/t+off[1])
            l[g.col]=(*tint,1)
    if M:
        vs={v for f in faces for v in f.verts};bmesh.ops.transform(g.bm,matrix=M,verts=list(vs))
def tn(c,v=.12):
    k=1-v/2+(R()-.5)*v*2;return tuple(min(1,max(0,x*k)) for x in c)
def T(p,r=(0,0,0)):
    return Matrix.Translation(Vector(p))@Matrix.Rotation(r[1],4,'Y')@Matrix.Rotation(r[0],4,'X')@Matrix.Rotation(r[2],4,'Z')
def box(g,w,h,d,p,m='wood',c=(1,1,1),r=(0,0,0),bev=.004,seg=1,v=.12,skip='',smooth=True):
    bm=g.bm;before=set(bm.faces);q=bmesh.ops.create_cube(bm,size=1);vs=q['verts']
    for x in vs:x.co=Vector((x.co.x*w,x.co.y*h,x.co.z*d))
    bev=min(bev,w*.3,h*.3,d*.3)
    if bev>0:bmesh.ops.bevel(bm,geom=list({e for x in vs for e in x.link_edges}),offset=bev,segments=seg,affect='EDGES',profile=.6)
    fs=[f for f in bm.faces if f not in before];bm.normal_update()
    grain=max(range(3),key=lambda k:(w,h,d)[k]);big=[]
    for f in fs:f.smooth=smooth
    finish(g,fs,m,T(p,r),tn(c,v),grain=grain,smooth=smooth)
    if skip: # drop faces nobody can see; also keeps the small copy open to the eye
        D={'+y':(0,1,0),'-y':(0,-1,0),'+x':(1,0,0),'-x':(-1,0,0),'+z':(0,0,1),'-z':(0,0,-1)};bm.normal_update()
        kill=[f for f in fs if f.is_valid and any(f.normal.dot(Vector(D[k]))>.9 for k in skip.split())];bmesh.ops.delete(bm,geom=kill,context='FACES')
def lathe(g,prof,p,m='brass',c=(1,1,1),n=28,r=(0,0,0),s=1,arc=2*math.pi,v=.05,cap=False,want=1):
    bm=g.bm;rows=[];full=arc>6.28;N=n if full else n+1
    for i in range(N):
        a=arc*i/n;rows.append([bm.verts.new((x*math.cos(a)*s,y*s,x*math.sin(a)*s)) for x,y in prof])
    fs=[]
    for i in range(n):
        A=rows[i];B=rows[(i+1)%N]
        for k in range(len(prof)-1):
            vs=[A[k],A[k+1],B[k+1],B[k]]
            if prof[k][0]<1e-6:vs=[A[k],A[k+1],B[k+1]]
            elif prof[k+1][0]<1e-6:vs=[A[k],A[k+1],B[k]]
            f=bm.faces.new(vs);fs.append(f);f.material_index=0
    L=[0]
    for k in range(1,len(prof)):L.append(L[-1]+math.dist(prof[k],prof[k-1])*s)
    bm.normal_update();i=g.mi(m);t=MAT[m];tt=tn(c,v);rad=max(x for x,_ in prof)*s;ph=R()
    idx=0
    for q in range(n):
        for k in range(len(prof)-1):
            f=fs[idx];idx+=1;f.material_index=i;f.smooth=True
            for l in f.loops:
                row=q if l.vert in rows[q] else q+1;src=rows[q] if row==q else rows[(q+1)%N];kk=src.index(l.vert)
                l[g.uv].uv=(row/n*arc*rad/t+ph,L[kk]/t+ph);l[g.col]=(*tt,1)
    q_=sum(f.calc_area()*(f.normal.x*f.calc_center_median().x+f.normal.z*f.calc_center_median().z)/max(1e-9,math.hypot(f.calc_center_median().x,f.calc_center_median().z))+f.calc_area()*f.normal.y for f in fs);A_=sum(f.calc_area() for f in fs)
    if abs(q_)>.08*A_ and q_*want<0:
        for f in fs:f.normal_flip()
        bm.normal_update()
    vs=[v for r_ in rows for v in r_ if v.link_faces];bmesh.ops.delete(bm,geom=[v for r_ in rows for v in r_ if not v.link_faces],context='VERTS')
    bmesh.ops.transform(bm,matrix=T(p,r),verts=vs);return vs
def cyl(g,a,h,p,m='brass',c=(1,1,1),n=20,r=(0,0,0),b=None,e=.003):
    b=a if b is None else b;return lathe(g,[(0,-h/2),(b-e,-h/2),(b,-h/2+e),(a,h/2-e),(a-e,h/2),(0,h/2)],p,m,c,n,r)
def torus(g,Ra,ra,p,m='brass',c=(1,1,1),n=40,k=12,r=(0,0,0),arc=2*math.pi):
    return lathe(g,[(Ra+ra*math.cos(6.2832*i/k),-ra*math.sin(6.2832*i/k)) for i in range(k+1)],p,m,c,n,r,arc=arc)
def tube(g,pts,ra,m='rope',c=(1,1,1),k=8):
    bm=g.bm;P=[Vector(p) for p in pts];rings=[];up=Vector((0,1,0))
    for i,p in enumerate(P):
        t=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized();a=t.cross(up)
        if a.length<.1:a=t.cross(Vector((1,0,0)))
        a.normalize();b=t.cross(a);rings.append([bm.verts.new(p+ra*(a*math.cos(6.2832*j/k)+b*math.sin(6.2832*j/k))) for j in range(k)])
    i0=g.mi(m);L=0;tt=tn(c,.05)
    for i in range(len(P)-1):
        L2=L+(P[i+1]-P[i]).length
        for j in range(k):
            f=bm.faces.new([rings[i][j],rings[i][(j+1)%k],rings[i+1][(j+1)%k],rings[i+1][j]]);f.smooth=True;f.material_index=i0
            for l,uvv in zip(f.loops,[(L,j),(L,j+1),(L2,j+1),(L2,j)]):l[g.uv].uv=(uvv[0]/MAT[m],uvv[1]/k*.35);l[g.col]=(*tt,1)
        L=L2
def quad(g,w,h,p,r,m,rect,c=(1,1,1),cx=1,cy=1,f_=None):
    """a sheet showing one rectangle (x0,y0,x1,y1 in 0..1, y down) of the print atlas"""
    bm=g.bm;V=[[bm.verts.new((w*(i/cx-.5),h*(j/cy-.5),f_(i/cx,j/cy) if f_ else 0)) for i in range(cx+1)] for j in range(cy+1)];mi=g.mi(m);x0,y0,x1,y1=rect
    for j in range(cy):
        for i in range(cx):
            f=bm.faces.new([V[j][i],V[j][i+1],V[j+1][i+1],V[j+1][i]]);f.smooth=True;f.material_index=mi
            for l,(a,b) in zip(f.loops,[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]):l[g.uv].uv=(x0+(x1-x0)*a/cx,1-(y1+(y0-y1)*b/cy));l[g.col]=(*c,1)
    bmesh.ops.transform(bm,matrix=T(p,r),verts=[v for q in V for v in q])
def soft(g,w,h,d,p,m,c,nx=22,nz=22,amp=.02,puff=.6,r=(0,0,0),seed=1,skirt=False):
    """a cushion or a blanket: rounded box with folds"""
    bm=g.bm;top=[];mi=g.mi(m);t=MAT[m]
    def fold(x,z):return amp*(math.sin(x*9+seed+2*math.sin(z*4+seed))*.5+math.sin(z*13+x*5+seed*2)*.3+math.sin((x+z)*23+seed)*.15)
    for s in (1,-1):
        V=[]
        for j in range(nz+1):
            row=[]
            for i in range(nx+1):
                u=2*i/nx-1;v=2*j/nz-1;e=(1-abs(u)**6)*(1-abs(v)**6);y=(h/2)*max(0,e)**(puff*.5);row.append(bm.verts.new((u*w/2*(1-.03*(1-e)),s*y+(fold(u*w/2,v*d/2)*max(0,e)**.3 if s>0 else 0),v*d/2*(1-.03*(1-e)))))
            V.append(row)
        for j in range(nz):
            for i in range(nx):
                q=[V[j][i],V[j+1][i],V[j+1][i+1],V[j][i+1]];q=q if s>0 else q[::-1];f=bm.faces.new(q);f.smooth=True;f.material_index=mi
                for l in f.loops:l[g.uv].uv=(l.vert.co.x/t,l.vert.co.z/t);l[g.col]=(*c,1)
        top.append([x for q in V for x in q])
    bmesh.ops.transform(bm,matrix=T(p,r),verts=top[0]+top[1])
OAK=(.78,.62,.48);MAH=(.62,.36,.24);DARK=(.40,.27,.20);GREEN=(.33,.46,.40);CREAM=(.88,.84,.72)
S=Grp('static')
# ---- floor: 20 boards, each cut at different places
bw=2*W/20
for i in range(20):
    z=-W-.4
    while z<W:
        L=.9+R()*1.3;a=max(z,-W);b=min(z+L,W)
        if b-a>.03:box(S,bw-.0025,.03,b-a-.003,(-W+bw*(i+.5),-.015,(a+b)/2),'oak',(.60,.44,.33),bev=.0025,v=.22,skip='-y')
        z+=L
# ---- walls. dir: normal into the room. local x along the wall, z out of it
class Wall:
    def __init__(s,ry,px,pz):s.M=T((px,0,pz),(0,ry,0));s.ry=ry
    def p(s,x,y,z):
        q=s.M@Vector((x,y,z));return tuple(q)
WN=Wall(0,0,-W);WS=Wall(math.pi,0,W);WE=Wall(-math.pi/2,W,0);WW=Wall(math.pi/2,-W,0)
back={0:'-z',math.pi:'+z',-math.pi/2:'+x',math.pi/2:'-x'}
def wb(w,sx,sy,sz,x,y,z,m='wood',c=MAH,**k):
    before=len(S.bm.faces);box(S,sx,sy,sz,w.p(x,y,z),m,c,r=(0,w.ry,0),skip=back[w.ry],**k)
def wallrun(w,x0,x1,holes=()):
    """painted boards above, mahogany panels below; holes: (x0,x1,y0,y1)"""
    n=round((x1-x0)/.12);bw=(x1-x0)/n
    for i in range(n):
        a=x0+i*bw;seg=[(1.0,H)]
        for h in holes:
            if a+bw>h[0]+.001 and a<h[1]-.001:
                seg=[s for y0,y1 in seg for s in ((y0,min(y1,h[2])),(max(y0,h[3]),y1)) if s[1]-s[0]>.01]
        for y0,y1 in seg:wb(w,bw-.0015,y1-y0,.02,a+bw/2,(y0+y1)/2,-.01,'paint',GREEN,bev=.004,v=.10)
    lo=[(x0,x1)]
    for h in holes:
        if h[2]<.5:lo=[s for a,b in lo for s in ((a,min(b,h[0])),(max(a,h[1]),b)) if s[1]-s[0]>.02]
    for a,b in lo:
        L=b-a;wb(w,L,.98,.02,(a+b)/2,.49,-.012,'wood',MAH,bev=0,v=.02);k=max(1,round(L/.62));pw=L/k
        wb(w,L,.14,.03,(a+b)/2,.07,.012,'wood',MAH);wb(w,L,.10,.026,(a+b)/2,.90,.010,'wood',MAH);wb(w,L,.035,.06,(a+b)/2,.985,.022,'wood',MAH,bev=.012,seg=3);wb(w,L,.025,.04,(a+b)/2,.153,.014,'wood',MAH,bev=.01,seg=2)
        for i in range(k+1):
            x=a+i*pw;x=min(max(x,a+.045),b-.045);wb(w,.09,.72,.025,x,.50,.0095,'wood',MAH)
        for i in range(k):
            cx=a+(i+.5)*pw;wb(w,pw-.16,.60,.022,cx,.5,.004,'wood',MAH,bev=.02,seg=2)
DW=.41
PY=1.52;PR=.17
wallrun(WN,-W,W,[(-DW,DW,0,2.0)]);wallrun(WS,-W,W);wallrun(WE,-W,W,[]);wallrun(WW,-W,W,[])
for w in(WN,WS,WE,WW):
    for x in(-W+.05,W-.05):wb(w,.10,H,.06,x,H/2,.03,'wood',DARK,bev=.01,seg=2)
    wb(w,2*W,.13,.07,0,H-.065,.035,'wood',DARK,bev=.012,seg=2)
for w,xs in((WN,(-1.0,1.0)),(WS,()),(WE,(-.95,.95)),(WW,(-.95,.15))):
    for x in xs:wb(w,.09,H-1.0-.13,.045,x,1.0+(H-1.13)/2,.022,'wood',DARK,bev=.008,seg=2)
# ---- ceiling: boards round the hole, with beams
def ceiling():
    bm=S.bm;mi=S.mi('paint');N=18
    for i in range(N):
        x0=-W+2*W/N*i+.001;x1=x0+2*W/N-.002;c=tn(CREAM,.1);off=(R()*5,R()*5)
        def strip(z0f,z1f):
            K=8;xs=[x0+(x1-x0)*k/K for k in range(K+1)]
            for k in range(K):
                a,b=xs[k],xs[k+1];q=[bm.verts.new(v) for v in((a,H,z0f(a)),(b,H,z0f(b)),(b,H,z1f(b)),(a,H,z1f(a)))]
                f=bm.faces.new(q);f.normal_update()
                if f.normal.y>0:f.normal_flip()
                f.material_index=mi
                for l in f.loops:l[S.uv].uv=(l.vert.co.x/1.1+off[0],l.vert.co.z/1.1+off[1]);l[S.col]=(*c,1)
        h=lambda x:math.sqrt(max(0,HOLE**2-x*x))
        if x1<-HOLE or x0>HOLE:strip(lambda x:-W,lambda x:W)
        else:strip(lambda x:-W,lambda x:-h(x));strip(h,lambda x:W)
ceiling()
for z in(-1.25,-.62,.62,1.25):box(S,2*W,.13,.11,(0,H-.065,z),'wood',DARK,bev=.012,seg=2,skip='+y')
for x in(-.62,.62):box(S,.10,.11,1.16,(x,H-.055,0),'wood',DARK,bev=.01,seg=2,skip='+y')
lathe(S,[(HOLE,.16),(HOLE,0),(HOLE+.004,-.018),(HOLE+.03,-.024),(HOLE+.055,-.018),(HOLE+.06,0)],(0,H,0),'brass',n=56,want=-1)
for i in range(12):a=i*math.pi/6;lathe(S,[(0,-.006),(.006,-.004),(.008,0)],(math.cos(a)*(HOLE+.035),H-.022,math.sin(a)*(HOLE+.035)),'brass',n=8,want=-1)
# ---- door frame, and the gap between the wall and the glass
for s in(-1,1):wb(WN,.09,2.05,.10,s*(DW+.045),1.025,.03,'wood',DARK,bev=.01,seg=2)
wb(WN,1.0,.10,.10,0,2.05,.03,'wood',DARK,bev=.01,seg=2)
box(S,.82,.03,.7,(0,-.015,-W-.33),'oak',(.42,.33,.26));
for s in(-1,1):box(S,.02,2.0,.7,(s*(DW+.01),1,-W-.35),'wood',DARK,bev=0)
box(S,.84,.02,.7,(0,2.01,-W-.35),'wood',DARK,bev=0)
# ---- portholes: brass rings with a dog-bolt; the pane itself is the 'pane' group
P=Grp('pane')
def port(w,x,PR=PR):
    r=(math.pi/2,0,0);ry=w.ry
    def put(prof,z,n=48,m='brass',c=(1,1,1)):lathe(S,prof,w.p(x,PY,z),m,c,n,(math.pi/2,ry,0))
    put([(PR+.002,-.03),(PR,.012),(PR+.01,.028),(PR+.035,.034),(PR+.05,.026),(PR+.075,.022),(PR+.085,.010),(PR+.088,-.002)],0)
    for i in range(8):
        a=i*math.pi/4+.39;lathe(S,[(0,.012),(.007,.011),(.010,.006),(.0105,0)],w.p(x+math.cos(a)*(PR+.066),PY+math.sin(a)*(PR+.066),.021),'brass',n=10,r=(math.pi/2,ry,0))
    for a in(-.5,math.pi+.5):
        q=w.p(x+math.cos(a)*(PR+.10),PY+math.sin(a)*(PR+.10),.03);lathe(S,[(0,-.012),(.018,-.012),(.018,.02),(.008,.028),(0,.028)],q,'brass',n=14,r=(math.pi/2,ry,0));box(S,.055,.012,.012,w.p(x+math.cos(a)*(PR+.10),PY+math.sin(a)*(PR+.10),.055),'brass',r=(0,ry,0))
    lathe(P,[(0,0),(PR+.012,0)],w.p(x,PY,.004),'glassy',(.02,.03,.04),n=40,r=(math.pi/2,ry,0))
port(WE,.35);port(WW,.75);port(WS,.04,.205)
# ---- berth, west side
BX=-W+.42;BZ0=-W+.03;BZ1=.32;BL=BZ1-BZ0;BC=(BZ0+BZ1)/2
box(S,.84,.05,BL,(BX,.44,BC),'wood',MAH);box(S,.03,.36,BL,(BX+.40,.235,BC),'wood',MAH,bev=0);box(S,.80,.44,.03,(BX,.22,BZ1-.015),'wood',MAH)
box(S,.05,.09,BL,(BX+.40,.045,BC),'wood',DARK);box(S,.035,.17,BL,(BX+.405,.545,BC),'wood',MAH,bev=.01,seg=3)
for i in range(3):
    z=BZ0+BL*(i+.5)/3;box(S,.02,.25,BL/3-.05,(BX+.42,.255,z),'wood',MAH,bev=.008,seg=2)
    for s in(-.12,.12):lathe(S,[(0,.024),(.010,.022),(.014,.014),(.007,.006),(.012,0)],(BX+.43,.27,z+s),'brass',n=14,r=(0,0,-math.pi/2))
box(S,.84,.75,.04,(BX,.61,BZ1-.0),'wood',MAH,bev=.012,seg=3)
soft(S,.76,.17,BL-.06,(BX-.01,.53,BC-.01),'linen',(.86,.82,.74),amp=.006,puff=.35,seed=3)
soft(S,.80,.10,1.32,(BX+.0,.60,BZ1-.72),'wool',(.36,.13,.11),nx=36,nz=48,amp=.020,puff=.30,seed=5)
soft(S,.80,.07,.20,(BX+.0,.637,BZ1-1.36),'linen',(.88,.85,.78),nx=30,nz=12,amp=.012,puff=.5,seed=9)
soft(S,.56,.17,.36,(BX-.02,.655,BZ0+.24),'linen',(.90,.87,.80),amp=.012,puff=1.1,seed=2,r=(.10,.06,0))
# ---- desk, east side
DX=W-.335;DZ=.35;DL=1.36
box(S,.67,.035,DL,(DX,.755,DZ),'wood',MAH,bev=.010,seg=3)
for s in(-1,1):
    box(S,.60,.70,.42,(DX+.02,.385,DZ+s*(DL/2-.23)),'wood',MAH,bev=.004)
    for k in range(3):
        y=.18+k*.215;box(S,.018,.185,.36,(DX-.29,y+.03,DZ+s*(DL/2-.23)),'wood',MAH,bev=.007,seg=2)
        box(S,.006,.035,.09,(DX-.301,y+.035,DZ+s*(DL/2-.23)),'brass',bev=.002);torus(S,.022,.0035,(DX-.306,y+.028,DZ+s*(DL/2-.23)),'brass',n=16,k=6,r=(0,0,math.pi/2),arc=math.pi)
    box(S,.62,.05,.44,(DX+.01,.025,DZ+s*(DL/2-.23)),'wood',DARK)
box(S,.02,.10,.50,(DX-.28,.69,DZ),'wood',MAH);box(S,.025,.09,DL,(W-.03,.815,DZ),'wood',MAH,bev=.008,seg=2)
box(S,.44,.002,.62,(DX-.04,.7735,DZ),'leather',(.28,.40,.33),bev=0)
# things on it
def book(g,w,h,d,p,r,c,m='leather'):
    M=T(p,r)
    def b(sx,sy,sz,q,mm,cc):box(g,sx,sy,sz,tuple(M@Vector(q)),mm,cc,r=r,bev=.0025,seg=2)
    b(w,.004,d,(0,h/2-.002,0),m,c);b(w,.004,d,(0,-h/2+.002,0),m,c);b(.005,h,d,(-w/2,0,0),m,c);b(w-.012,h-.009,d-.012,(.001,0,0),'linen',(.86,.78,.62))
quad(S,.42,.30,(DX-.06,.786,DZ+.02),(-math.pi/2,math.pi/2+.05,0),'print',(.5,.5,1,.86),cx=24,cy=4,f_=lambda a,b:.014*(1-abs(2*a-1)**2.2)**1.0*(1 if abs(a-.5)>.02 else .55))
box(S,.31,.010,.43,(DX-.06,.780,DZ+.02),'leather',(.30,.17,.11),r=(0,.05,0),bev=.003)
lathe(S,[(0,0),(.055,0),(.062,.006),(.058,.010),(.02,.012),(.014,.02),(.017,.05),(.013,.062),(.026,.068),(.024,.078),(.012,.078),(.012,.066)],(DX+.13,.773,DZ-.42),'brass',n=36)
lathe(S,[(0,.10),(.0085,.099),(.0112,.094),(.0115,0),(.014,-.004)],(DX+.13,.848,DZ-.42),'wax',(.93,.88,.74),n=20);cyl(S,.001,.012,(DX+.13,.953,DZ-.42),'black',n=6)
lathe(S,[(0,0),(.030,0),(.033,.006),(.032,.034),(.022,.042),(.012,.043),(.012,.05),(.015,.052)],(DX+.18,.773,DZ+.18),'black',(.12,.14,.2),n=24)
tube(S,[(DX+.18,.80,DZ+.18),(DX+.16,.88,DZ+.21),(DX+.10,.97,DZ+.25)],.0022,'linen',(.9,.88,.8),6)
for k,(L,ra) in enumerate([(.13,.026),(.11,.022),(.09,.018)]):cyl(S,ra,L,(DX+.17-.0*k,.773+.027,DZ+.36+sum([.13,.11,.09][:k])+L/2-.0),'brass' if k%2 else 'leather',(1,1,1) if k%2 else (.2,.1,.07),n=28,r=(math.pi/2,0,0))
for i,(c,wd) in enumerate([((.36,.12,.10),.20),((.14,.22,.26),.18),((.34,.25,.12),.19)]):book(S,wd,.032,.14,(DX+.17,.773+.016+.033*i,DZ-.20),(0,.2-.25*i,0),c)
quad(S,.20,.28,(DX-.12,.7755,DZ+.44),(-math.pi/2,math.pi/2-.25,0),'print',(0,.5,.25,.86));quad(S,.18,.25,(DX-.02,.7762,DZ+.50),(-math.pi/2,math.pi/2+.3,0),'print',(.25,.5,.5,.86))
# wall shelf over the desk, and small brass things
def shelf(w,x,y,L):
    wb(w,L,.022,.17,x,y,.085,'wood',MAH,bev=.006,seg=2)
    for s in(-1,1):wb(w,.02,.12,.12,x+s*(L/2-.08),y-.07,.06,'wood',MAH,bev=.006)
    wb(w,L,.010,.010,x,y+.05,.16,'brass',(1,1,1))
shelf(WE,-.98,1.45,.78)
x=-1.30
while x<-.72:
    wd=.022+R()*.03;h=.17+R()*.08;c=random.choice([(.34,.12,.10),(.12,.22,.18),(.42,.30,.12),(.13,.16,.26),(.26,.15,.10),(.40,.36,.28)]);q=WE.p(x+wd/2,1.461+h/2,.085);box(S,wd,h,.13,q,'leather',c,r=(0,WE.ry,0),bev=.006,seg=2);
    for yy in(.25,-.28):box(S,wd+.001,.004,.131,WE.p(x+wd/2,1.461+h/2+h*yy,.085),'brass',(1,.85,.55),r=(0,WE.ry,0),bev=0)
    x+=wd+.002
# clock / barometer (north-left), chart (north-right), frames
def disc(w,x,y,ra,rect):
    lathe(S,[(ra-.012,-.0),(ra-.012,.02),(ra-.004,.030),(ra+.010,.030),(ra+.020,.018),(ra+.022,-.01)],w.p(x,y,.02),'brass',n=40,r=(math.pi/2,w.ry,0));quad(S,2*ra,2*ra,w.p(x,y,.022),(0,w.ry,0),'print',rect)
wb(WN,.24,.56,.03,-1.38,1.62,.022,'wood',MAH,bev=.012,seg=3);disc(WN,-1.38,1.73,.085,(.0,.86,.14,1));disc(WN,-1.38,1.49,.055,(.14,.86,.28,1))
def frame(w,x,y,a,b,rect):
    quad(S,a,b,w.p(x,y,.014),(0,w.ry,0),'print',rect)
    for s in(-1,1):wb(w,.03,b+.06,.028,x+s*(a/2+.012),y,.018,'wood',DARK,bev=.008,seg=2);wb(w,a+.05,.03,.028,x,y+s*(b/2+.012),.018,'wood',DARK,bev=.008,seg=2)
frame(WN,1.38,1.62,.62,.44,(0,0,.5,.355));frame(WS,1.42,1.62,.36,.26,(.5,0,.82,.23));frame(WW,-.35,1.62,.30,.40,(.82,0,1,.24))
# south: a door that was boarded up long ago
SX=-.80 # wall x runs the other way here
for s in(-1,1):wb(WS,.09,2.05,.05,SX+s*.42,1.025,.04,'wood',DARK,bev=.01,seg=2)
wb(WS,.93,.10,.05,SX,2.05,.04,'wood',DARK,bev=.01,seg=2);wb(WS,.75,2.0,.03,SX,1.0,.024,'wood',(.50,.31,.22))
for y in(.30,.98,1.66):wb(WS,.71,.11,.02,SX,y,.045,'wood',(.46,.28,.20),bev=.006,seg=2)
for y,a in((1.45,.16),(1.05,-.12),(.62,.09)):
    q=WS.p(SX,y,.085);box(S,1.02,.13,.022,q,'oak',(.70,.58,.46),r=(0,math.pi,a),bev=.004)
    for s in(-1,1):
        for k in(-.03,.03):lathe(S,[(0,.004),(.006,.003),(.007,0)],WS.p(SX-s*.44*math.cos(a),y+s*.44*math.sin(a)*1+k,.097),'iron',n=8,r=(math.pi/2,WS.ry,0))
torus(S,.032,.007,WS.p(SX+.28,.98,.075),'brass',n=24,k=8,r=(math.pi/2,0,0))
# coat pegs with a coil of rope and a life ring
wb(WS,.9,.10,.022,.85,1.92,.014,'wood',DARK,bev=.008,seg=2)
for x in(.62,.80,1.0,1.08):
    lathe(S,[(0,.07),(.012,.066),(.015,.058),(.008,.045),(.007,0)],WS.p(x,1.92,.02),'brass',n=12,r=(math.pi/2,math.pi,0))
LB=WS.p(.62,1.62,.07);N=48
torus(S,.215,.052,LB,'linen',(.86,.82,.74),n=48,k=14,r=(math.pi/2,0,0))
for i in range(4):a=i*math.pi/2+.785;torus(S,.215,.0545,LB,'linen',(.52,.12,.09),n=8,k=14,r=(math.pi/2,0,0),arc=.42) if 0 else lathe(S,[(.215+.0545*math.cos(6.2832*j/14),-.0545*math.sin(6.2832*j/14)) for j in range(15)],LB,'linen',(.50,.12,.09),8,(math.pi/2,0,a-.2),arc=.42)
c=WS.p(1.10,1.55,.06)
for k in range(7):
    ra=.13+.012*math.sin(k*2.1);tube(S,[(c[0]+math.cos(a)*ra,c[1]+.18*math.sin(a)*(1+.05*math.sin(k)),c[2]+.022*math.sin(k*1.7)+.006*math.sin(a*3+k)) for a in [6.2832*i/36 for i in range(37)]],.0095,'rope',(.72,.60,.42),7)
tube(S,[(c[0]+.13*math.sin(i*.9)*.3,c[1]-.17-.05*i,c[2]) for i in range(8)],.0095,'rope',(.72,.60,.42),7)
# rug
quad(S,2.1,.95,(-.02,.004,.42),(-math.pi/2,0,0),'print',(0,.355,.5,.5),cx=20,cy=14,f_=lambda a,b:.003+.003*math.sin(a*19)*math.sin(b*13))
# ==== things that move. each has its own origin
B=Grp('shelf',(0,0,-1.58))
for x in(-.455,.455):box(B,.035,1.96,.34,(x,1.08,0),'wood',MAH,bev=.005)
box(B,.88,1.94,.015,(0,1.08,-.155),'wood',DARK,bev=0)
for i in range(5):box(B,.88,.028,.32,(0,.13+i*.46,0),'wood',MAH,bev=.004)
box(B,1.02,.055,.40,(0,2.075,0),'wood',DARK,bev=.016,seg=3);box(B,.98,.08,.37,(0,.10,0),'wood',DARK,bev=.01,seg=2)
for x in(-.40,.40):
    for z in(-.12,.12):cyl(B,.032,.022,(x,.032,z),'brass',n=20,r=(0,0,math.pi/2) if 0 else (math.pi/2,0,0));box(B,.03,.03,.034,(x,.055,z),'iron')
for row in range(4):
    x=-.425;y=.144+row*.46
    while x<.40:
        wd=.020+R()*.034;h=.22+R()*.14;lean=0
        if R()<.07:x+=.05+R()*.05;continue
        c=random.choice([(.34,.12,.10),(.12,.22,.18),(.40,.28,.12),(.13,.16,.26),(.24,.14,.10),(.38,.34,.26),(.30,.08,.09),(.17,.13,.11)]);d=.17+R()*.06
        if x+wd>.43:break
        box(B,wd,h,d,(x+wd/2,y+h/2,.12-d/2),'leather',c,bev=.007,seg=2)
        for yy in random.sample([-.36,-.28,.26,.33,.38],2):box(B,wd+.0012,.0035,d,(x+wd/2,y+h/2+h*yy,.1206-d/2),'brass',(1,.82,.5),bev=0)
        x+=wd+.0015
    cyl(B,.005,.90,(0,y+.09,.148),'brass',n=8,r=(0,0,math.pi/2))
K=Grp('trunk',(-.62,0,1.38))
box(K,.74,.36,.44,(0,.20,0),'leather',(.30,.17,.11),bev=.012,seg=3,skip='+y');box(K,.71,.02,.41,(0,.36-.30,0),'linen',(.5,.42,.32));
for s in(-1,1):box(K,.012,.32,.41,(s*.352,.21,0),'linen',(.42,.35,.27),bev=0);box(K,.71,.32,.012,(0,.21,s*.202),'linen',(.42,.35,.27),bev=0)
for x in(-.25,.25):box(K,.05,.365,.452,(x,.2,0),'wood',(.55,.36,.24),bev=.005,skip='+y')
for x in(-.36,.36):
    for z in(-.21,.21):
        for y in(.05,.35):box(K,.05,.06,.05,(x*.985,y,z*.985),'brass',bev=.006,seg=2)
box(K,.752,.018,.012,(0,.375,.222),'brass');box(K,.752,.018,.012,(0,.375,-.222),'brass')
# straw nest
for i in range(170):
    a=R()*6.28;x=(R()-.5)*.62;z=(R()-.5)*.34;y=.13+R()*.09;L=.05+R()*.05;tube(K,[(x,y,z),(x+math.cos(a)*L*.5,y+.014,z+math.sin(a)*L*.5),(x+math.cos(a)*L,y-.004,z+math.sin(a)*L)],.0016,'linen',(.72,.56,.30),3)
KL=Grp('trunklid',(-.62,.385,1.60))
def lid():
    pr=[(.222*math.cos(a),.13*math.sin(a)) for a in [math.pi*i/20 for i in range(21)]];bm=KL.bm
    for (x0,x1,s,m,c) in [(-.37,.37,1,'leather',(.30,.17,.11)),(-.275,-.225,1.03,'wood',(.55,.36,.24)),(.225,.275,1.03,'wood',(.55,.36,.24))]:
        mi=KL.mi(m);A=[bm.verts.new((x0,y*s,z*s-.222)) for z,y in pr];Bv=[bm.verts.new((x1,y*s,z*s-.222)) for z,y in pr];t=MAT[m]
        fs=[bm.faces.new([A[i],A[i+1],Bv[i+1],Bv[i]]) for i in range(20)]+[bm.faces.new(A[::-1]),bm.faces.new(Bv)]
        for q,f in enumerate(fs):
            f.smooth=q<20;f.material_index=mi
            for l in f.loops:
                v=l.vert.co;l[KL.uv].uv=((v.x if q<20 else v.z)/t,(math.atan2(v.y,v.z+.222)*.2 if q<20 else v.y)/t);l[KL.col]=(*c,1)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    box(KL,.752,.022,.452,(0,-.002,-.222),'brass',bev=.004);box(KL,.08,.075,.02,(0,-.012,-.448),'brass',bev=.006,seg=2);box(KL,.72,.006,.42,(0,-.012,-.222),'linen',(.5,.42,.32),bev=0)
lid()
Cc=Grp('chair',(.72,0,.40))
box(Cc,.42,.03,.42,(0,.445,0),'wood',MAH,bev=.010,seg=3);soft(Cc,.40,.075,.40,(0,.478,0),'leather',(.36,.13,.10),amp=.003,puff=.7,nx=16,nz=16)
for z in(-.18,.18):
    lathe(Cc,[(0,0),(.012,0),(.016,.02),(.012,.05),(.020,.20),(.014,.23),(.022,.26),(.022,.43)],(.18,0,z),'wood',MAH,n=14)
    tube(Cc,[(-.18,0,z),(-.18,.44,z),(-.20,.62,z),(-.245,.96,z)],.017,'wood',MAH,10)
for y,x in((.60,-.198),(.90,-.234)):box(Cc,.022,.07 if y>.8 else .04,.36,(x,y,0),'wood',MAH,bev=.008,seg=2,r=(0,0,.12))
for z in(-.12,-.06,0,.06,.12):tube(Cc,[(-.198,.60,z),(-.234,.90,z)],.007,'wood',MAH,8)
for z in(-.18,.18):tube(Cc,[(-.18,.17,z),(.18,.17,z)],.009,'wood',MAH,8)
tube(Cc,[(0,.17,-.18),(0,.17,.18)],.009,'wood',MAH,8)
Ba=Grp('ball',(1.35,.13,-1.1))
lathe(Ba,[(.13*math.sin(math.pi*i/20),-.13*math.cos(math.pi*i/20)) for i in range(21)],(0,0,0),'glassy',(.35,.62,.52),n=32)
D=Grp('door',(-DW,0,-W+.0))
box(D,2*DW,2.0,.04,(DW,1.0,-.03),'wood',(.50,.31,.22),bev=.004)
for y in(.12,1.0,1.88):box(D,2*DW-.02,.14 if y!=1 else .30,.018,(DW,y,-.004),'wood',(.52,.32,.22),bev=.006,seg=2)
for x in(.07,2*DW-.07):box(D,.12,1.98,.018,(x,1,-.0042),'wood',(.52,.32,.22),bev=.006,seg=2)
for y in(.35,1.65):box(D,.52,.045,.008,(.27,y,.008),'iron',bev=.003);[lathe(D,[(0,.006),(.009,.004),(.011,0)],(x,y,.012),'iron',n=8,r=(math.pi/2,0,0)) for x in(.08,.25,.45)]
lathe(D,[(0,.006),(.15,.006),(.165,.012),(.175,.006),(.178,0)],(DW,.21,.006),'brass',n=48,r=(math.pi/2,0,0));lathe(D,[(0,0),(.052,0)],(DW,.215,.0135),'black',(.0,.0,.0),n=24,r=(math.pi/2,0,0));
La=Grp('lamp',(.70,H-.10,-.55))
cyl(La,.004,.36,(0,-.18,0),'iron',n=8);lathe(La,[(0,.02),(.045,.018),(.05,0),(.05,-.02)],(0,.0,0),'brass',n=24)
lathe(La,[(.0,-.36),(.022,-.36),(.026,-.37),(.024,-.42),(.05,-.44),(.10,-.465),(.17,-.52),(.205,-.575),(.208,-.582),(.204,-.582),(.168,-.525),(.098,-.472),(.03,-.45)],(0,0,0),'brass',n=48)
tube(La,[(.115,-.50,.0),(.115,-.62,0),(.117,-.78,0)],.0016,'linen',(.8,.75,.6),5);lathe(La,[(0,-.012),(.008,-.010),(.013,0),(.008,.010),(0,.013)],(.117,-.79,0),'brass',n=14)
Li=Grp('lid',(0,H,0));lathe(Li,[(0,.012),(HOLE-.03,.012),(HOLE-.006,.03),(HOLE-.004,.14)],(0,0,0),'cork',(1,1,1),n=48,want=-1)
def keygrp():
    k=Grp('key');torus(k,.0125,.0034,(0,.030,0),'brass',n=28,k=10,r=(math.pi/2,0,0));cyl(k,.0031,.052,(0,-.008,0),'brass',n=14);lathe(k,[(.0031,-.004),(.0052,-.002),(.0052,.002),(.0031,.004)],(0,.013,0),'brass',n=14);lathe(k,[(.0031,-.003),(.0046,0),(.0031,.003)],(0,.007,0),'brass',n=14)
    box(k,.013,.007,.0034,(.0085,-.029,0),'brass',bev=.0008);box(k,.009,.005,.0034,(.0065,-.019,0),'brass',bev=.0008)
keygrp()
J=Grp('jug',(.16,0,-W-.20));pr=[(0,.004),(.050,0),(.056,.004),(.074,.035),(.080,.075),(.070,.12),(.046,.158),(.040,.185),(.048,.215),(.060,.232),(.057,.234),(.044,.214),(.036,.185),(.042,.156),(.066,.12),(.075,.075),(.070,.04),(.05,.012),(0,.010)]
lathe(J,pr,(0,0,0),'brass',n=40);tube(J,[(.050,.222,0),(.085,.215,0),(.112,.175,0),(.110,.125,0),(.078,.085,0)],.0065,'brass',k=10)
# ---- to Blender axes, as objects
X=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)));obs={}
for n,g in G.items():
    me=bpy.data.meshes.new(n);bmesh.ops.transform(g.bm,matrix=X,verts=g.bm.verts);
    bmesh.ops.triangulate(g.bm,faces=[f for f in g.bm.faces if len(f.verts)>4]);g.bm.to_mesh(me)
    for m in g.m:me.materials.append(mats[m])
    o=bpy.data.objects.new(n,me);o.location=X.to_3x3()@g.o;sc.collection.objects.link(o);obs[n]=o
    bpy.context.view_layer.objects.active=o;wn=o.modifiers.new('wn','WEIGHTED_NORMAL');wn.keep_sharp=True
    print(n,len(me.polygons),g.m)

def lm(names,margin):
    bpy.ops.object.select_all(action='DESELECT')
    for n in names:
        o=obs[n];o.data.uv_layers.new(name='LM');o.data.uv_layers.active=o.data.uv_layers['LM'];o.select_set(True)
    bpy.context.view_layer.objects.active=obs[names[0]];bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.0,island_margin=0);bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.average_islands_scale();bpy.ops.uv.pack_islands(margin_method='FRACTION',margin=margin,rotate=True,shape_method='AABB');bpy.ops.object.mode_set(mode='OBJECT')
    for n in names:
        o=obs[n];o.data.uv_layers['UVMap'].active_render=True
lm(['static'],.0011);lm([n for n in obs if n not in('static','pane','key')],.0022)
import numpy as np
for n in('static','shelf','trunk'):
    d=obs[n].data;u=np.zeros(len(d.loops)*2,'f4');d.uv_layers['LM'].data.foreach_get('uv',u);u=u.reshape(-1,2);ls=np.zeros(len(d.polygons),'i4');d.polygons.foreach_get('loop_start',ls);print(n,'uv2',u.min(0),u.max(0))
bpy.ops.wm.save_as_mainfile(filepath='/tmp/w/room0.blend')
