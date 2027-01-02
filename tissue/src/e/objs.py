# 箱から出てくる「人ではないもの」。下の端が 0、単位 m。 python objs.py -- <名前,名前 | all> <samples> <出力>
import sys;sys.path.insert(0,'/tmp/t')
import rn,bpy,math,json,random,os
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:];out=a[2];os.makedirs(out,exist_ok=True);nd=rn.nd;pi=math.pi
def M(c,r=.5,sss=0,coat=0,c2=None,scale=8,bump=0,bs=60,metal=0,trans=0,emit=0,vor=False,lo=.35,hi=.7):
    m=bpy.data.materials.new('m');m.use_nodes=True;t=m.node_tree;L=t.links.new;p=[n for n in t.nodes if n.type=='BSDF_PRINCIPLED'][0];I=p.inputs;I['Base Color'].default_value=(*c,1);I['Roughness'].default_value=r;I['Subsurface Weight'].default_value=sss;I['Subsurface Scale'].default_value=.02;I['Coat Weight'].default_value=coat;I['Metallic'].default_value=metal;I['Transmission Weight'].default_value=trans
    if emit:I['Emission Color'].default_value=(*c,1);I['Emission Strength'].default_value=emit
    tc=nd(t,'ShaderNodeTexCoord')
    if c2:
        z=nd(t,'ShaderNodeTexNoise');z.inputs['Scale'].default_value=scale;z.inputs['Detail'].default_value=5;L(tc.outputs['Object'],z.inputs['Vector']);q=nd(t,'ShaderNodeValToRGB');e=q.color_ramp.elements;e[0].color=(*c,1);e[1].color=(*c2,1);e[0].position=lo;e[1].position=hi;L(z.outputs[0],q.inputs[0]);L(q.outputs[0],I['Base Color'])
    if bump:
        z=nd(t,'ShaderNodeTexVoronoi' if vor else 'ShaderNodeTexNoise');z.inputs['Scale'].default_value=bs;L(tc.outputs['Object'],z.inputs['Vector']);b=nd(t,'ShaderNodeBump');b.inputs['Strength'].default_value=.5;b.inputs['Distance'].default_value=bump;L(z.outputs[0],b.inputs['Height']);L(b.outputs[0],I['Normal'])
    return m
def add(V,F,m,smooth=True,loc=(0,0,0),sub=0):
    me=bpy.data.meshes.new('o');me.from_pydata(V,[],F);me.polygons.foreach_set('use_smooth',[smooth]*len(me.polygons));me.materials.append(m);o=bpy.data.objects.new('o',me);o.location=loc;bpy.context.collection.objects.link(o)
    if sub:x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=sub
    return o
def spl(P,n=10):
    """点をなめらかに結ぶ"""
    R=[];Q=[P[0]]+P+[P[-1]]
    for i in range(1,len(Q)-2):
        for k in range(n):
            t=k/n;R.append(tuple(.5*(2*Q[i][j]+(Q[i+1][j]-Q[i-1][j])*t+(2*Q[i-1][j]-5*Q[i][j]+4*Q[i+1][j]-Q[i+2][j])*t*t+(3*Q[i][j]-Q[i-1][j]-3*Q[i+1][j]+Q[i+2][j])*t**3) for j in(0,1)))
    return R+[P[-1]]
def lathe(P,m,f=None,n=96,loc=(0,0,0),smooth=True,c=True):
    """(半径,高さ) の列を回す。f(a,r,z)->(r,z) で形をくずす"""
    V=[];F=[]
    for r,z in P:
        for k in range(n):
            an=2*pi*k/n;r2,z2=f(an,max(r,0),z) if f else(max(r,0),z);V.append((r2*math.cos(an),r2*math.sin(an),z2))
    for j in range(len(P)-1):
        for k in range(n):F.append((j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k))
    if c:F+=[tuple(range(n))[::-1],tuple((len(P)-1)*n+k for k in range(n))]
    return add(V,F,m,smooth,loc)
def ball(r,loc,m,s=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=40,radius=r,location=loc);o=bpy.context.object;o.scale=s;bpy.ops.object.shade_smooth();o.data.materials.append(m);return o
def slab(pts,d,m,bev=.02,loc=(0,0,0),seg=5,smooth=True):
    """正面から見た形を、厚さ d で押し出して角を丸める"""
    n=len(pts);V=[(x,-d/2,z) for x,z in pts]+[(x,d/2,z) for x,z in pts];F=[tuple(range(n)),tuple(range(n,2*n))[::-1]]+[(k,n+k,n+(k+1)%n,(k+1)%n) for k in range(n)]
    o=add(V,F,m,smooth,loc);b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE';b.angle_limit=.6;return o
def rod(p,q,r,m):
    p,q=Vector(p),Vector(q);bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=(q-p).length,location=(p+q)/2,vertices=32);o=bpy.context.object;o.rotation_euler=(q-p).to_track_quat('Z','Y').to_euler();bpy.ops.object.shade_smooth();o.data.materials.append(m);return o
def rr(w,h,r,z0,n=8):
    """角の丸い四角"""
    P=[]
    for cx,cz,a0 in((w/2-r,z0+r,-90),(w/2-r,z0+h-r,0),(-w/2+r,z0+h-r,90),(-w/2+r,z0+r,180)):
        for k in range(n+1):an=math.radians(a0+90*k/n);P.append((cx+r*math.cos(an),cz+r*math.sin(an)))
    return P
def tofu():
    o=slab([(-.17,0),(.17,0),(.17,.27),(-.17,.27)],.26,M((.93,.90,.80),.28,.5,.35,bump=.004,bs=26),.022);o.rotation_euler=(0,0,.35)
def onigiri():
    P=[];c=[(-.17,.05),(.17,.05),(0,.33)]
    for i,(x,z) in enumerate(c):
        for k in range(13):
            an=math.radians([180,-90,30][i]+120*k/12+([0,0,0][i]));an=math.radians([150,270,30][i]+120*k/12);P.append((x+.05*math.cos(an),z+.05*math.sin(an)))
    rice=M((.93,.92,.88),.45,.4,.2,bump=.02,bs=42,vor=True);slab(P,.17,rice,.05,seg=8)
    nori=M((.012,.02,.012),.5,0,.2,c2=(.03,.045,.025),scale=40,bump=.004,bs=90);slab([(-.085,-.004),(.085,-.004),(.085,.16),(-.085,.16)],.185,nori,.012)
def tamago():lathe(spl([(0,0),(.07,.008),(.125,.06),(.145,.13),(.13,.22),(.085,.305),(.035,.345),(0,.352)]),M((.95,.93,.88),.22,.5,.3,bump=.001,bs=12))
def daikon():
    w=M((.90,.90,.84),.35,.35,.25,bump=.003,bs=30);lathe(spl([(0,0),(.012,.03),(.05,.18),(.095,.42),(.118,.68),(.115,.80),(.07,.845),(0,.85)]),w,lambda a,r,z:(r*(1+.02*math.sin(a*3+z*9)),z));g=M((.55,.72,.35),.4,.3);lathe([(.119,.69),(.121,.74),(.1162,.80),(.071,.846)],g,c=False)
    l=M((.10,.28,.04),.5,0,.1,c2=(.25,.45,.10),scale=18)
    random.seed(3)
    for k in range(13):
        an=k*2.4;t=.05+.10*(k%4)/3;L=.30+.12*random.random();V=[];F=[];n=14
        for j in range(n):
            u=j/(n-1);rr_=t*u*1.9+.02;z=.84+L*u-.10*u*u;wd=.007+.045*max(0,u-.25)**.8*(1+.45*math.sin(j*2.6))*(1 if u<.96 else .3)
            for s in(-1,0,1):V.append((rr_*math.cos(an)-s*wd*math.sin(an),rr_*math.sin(an)+s*wd*math.cos(an),z+(.012 if s else 0)))
        for j in range(n-1):
            for s in(0,1):F.append((j*3+s,j*3+s+1,j*3+s+4,j*3+s+3))
        add(V,F,l).modifiers.new('s','SOLIDIFY').thickness=.003
def chikuwa():
    m=M((.90,.80,.62),.45,.3,.15,c2=(.42,.20,.06),scale=9,bump=.006,bs=30,lo=.45,hi=.62);lathe([(.055,.0),(.095,.0),(.11,.02),(.115,.06),(.113,.4),(.116,.78),(.11,.84),(.095,.86),(.055,.86),(.05,.84),(.05,.5),(.05,.02)],m,lambda a,r,z:(r*(1+.018*math.sin(a*2+z*11)),z),c=False)
def yunomi():
    m=M((.16,.24,.30),.3,0,.6,c2=(.30,.38,.40),scale=5,bump=.004,bs=14);lathe([(.085,0),(.09,.012),(.115,.03),(.135,.06),(.142,.16),(.145,.27),(.147,.30),(.142,.306),(.135,.30),(.132,.26),(.125,.06),(0,.05)],m,lambda a,r,z:(r*(1+.006*math.sin(a*5+z*30)),z));lathe([(.1475,.262),(.1485,.28),(.1485,.301)],M((.75,.70,.60),.35,0,.6),c=False);lathe([(0,.255),(.131,.255)],M((.30,.38,.06),.08,0,1))
def denkyu():
    g=M((.97,.95,.88),.12,.3,.8,emit=.55);lathe(spl([(.066,.10),(.075,.13),(.125,.19),(.15,.26),(.14,.33),(.095,.385),(.04,.405),(0,.408)]),g);s=M((.75,.73,.68),.25,metal=1);P=[(.0,0),(.02,0),(.03,.012),(.05,.018)]
    for k in range(5):z=.02+k*.016;P+=[(.062,z+.002),(.068,z+.008),(.062,z+.014)]
    lathe(P+[(.066,.102)],s)
def cone():
    o=M((.85,.10,.015),.42,0,.2,bump=.002,bs=40);w=M((.92,.92,.90),.3,0,.4);R=lambda z:.15-.125*(z-.03)/.47
    slab(rr(.40,.03,.012,0),.40,o,.008);lathe([(.16,.03),(.15,.04)]+[(R(z),z) for z in(.05,.15)],o);lathe([(R(z)+.0015,z) for z in(.15,.25)],w,c=False);lathe([(R(z),z) for z in(.25,.32)],o,c=False);lathe([(R(z)+.0015,z) for z in(.32,.40)],w,c=False);lathe([(R(.40),.40),(R(.485),.485),(.018,.50),(.012,.497),(0,.49)],o)
def kokeshi():
    w=M((.80,.58,.34),.3,.1,.5,c2=(.72,.48,.26),scale=5);r=M((.55,.03,.02),.3,0,.5);b=M((.012,.01,.01),.3,0,.5);lathe(spl([(0,0),(.09,0),(.10,.015),(.098,.15),(.085,.34),(.075,.42),(.045,.45)]),w);ball(.135,(0,0,.555),w,(1,1,.92))
    for z in(.05,.075,.30,.325):
        rad=.1005 if z<.1 else .0905;lathe([(rad,z),(rad,z+.012)],r,c=False)
    def on(x,z,rx,rz,m,R=.1365,c=(0,.555)):
        y=-math.sqrt(max(0,R*R-x*x-((z-c[1])/.92)**2));ball(1,(x,y,z),m,(rx,.004,rz))
    for s in(-1,1):on(s*.048,.552,.024,.0045,b);on(s*.05,.585,.028,.004,b);on(s*.085,.525,.016,.010,M((.75,.25,.18),.5))
    on(0,.508,.010,.006,r);on(0,.532,.004,.010,b)
    lathe([(.1385*math.cos(t),.555+.1385*.92*math.sin(t)) for t in[.95+k*.0625 for k in range(11)]],b)
    for s in(-1,1):ball(.05,(s*.118,-.01,.575),b,(.55,1,1.1))
    for x,z in((0,.22),(-.025,.19),(.025,.19),(0,.17),(0,.195)):ball(1,(x,-.0945,z),r if z!=.195 else M((.8,.6,.1),.4),(.018,.006,.018))
def pin():
    w=M((.93,.92,.88),.15,0,.8);r=M((.65,.02,.02),.15,0,.8);P=spl([(0,0),(.055,0),(.068,.02),(.095,.12),(.108,.24),(.095,.36),(.062,.48),(.045,.56),(.046,.63),(.062,.71),(.058,.78),(.030,.815),(0,.82)],14);lathe(P,w)
    for z0,z1 in((.535,.555),(.58,.60)):lathe([(x+.0012,z) for x,z in P if z0<=z<=z1],r,c=False)
def toire():
    p=M((.94,.94,.93),.9,.1,bump=.003,bs=45);lathe([(.05,0),(.15,0),(.156,.006),(.157,.02),(.157,.28),(.155,.295),(.15,.30),(.05,.30),(.048,.295),(.048,0)],p,lambda a,r,z:(r*(1+.004*math.sin(a*3)),z),c=False);lathe([(.0465,0),(.0465,.299)],M((.50,.36,.22),.8),c=False)
    V=[];n=24
    for j in range(n):
        u=j/(n-1);z=.285-.33*u;y=-.158-.012*math.sin(u*3)-.02*u*u
        for x in(-.155,.0,.0):V.append((x*.98+(0 if x else 0),y*(1 if x else 1)+(.158*(1-math.cos(0)) ),z))
    V=[];
    for j in range(n):
        u=j/(n-1);z=.297-.31*u
        for k in range(9):an=-pi/2+.95*(k/8-.1);R=.1595+.018*u*u+.003*math.sin(u*9+k);V.append((R*math.cos(an),R*math.sin(an),z))
    add(V,[(j*9+k,j*9+k+1,j*9+k+10,j*9+k+9) for j in range(n-1) for k in range(8)],p).modifiers.new('s','SOLIDIFY').thickness=.0015
def ishi():
    o=ball(.18,(0,0,.15),M((.20,.19,.175),.85,c2=(.42,.40,.37),scale=14,bump=.014,bs=26),(1,.85,.8));x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=1;t=bpy.data.textures.new('c','CLOUDS');t.noise_scale=.16;t.noise_depth=3;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=.13;d.mid_level=.5
def saboten():
    g=M((.07,.22,.06),.5,.1,.15,c2=(.13,.32,.10),scale=9);lathe([(.085,0),(.095,.01),(.125,.15),(.138,.15),(.142,.155),(.142,.19),(.125,.19),(.12,.17),(0,.165)],M((.55,.20,.09),.8,bump=.003,bs=40));lathe([(0,.172),(.122,.172)],M((.12,.08,.05),.95,bump=.02,bs=60));f=lambda a,r,z:(r*(1+.09*abs(math.cos(a*6))-.045),z);c=[(.05,.165),(.10,.20),(.118,.28),(.112,.37),(.08,.435),(.03,.46),(0,.462)];P=spl(c);lathe(P,g,f)
    w=M((.92,.88,.72),.5)
    for k in range(12):
        an=pi*k/6
        for z in(.215,.25,.285,.32,.355,.39,.42):
            r=min(P,key=lambda p:abs(p[1]-z))[0]*1.045
            for d in(-.5,0,.5):rod((r*math.cos(an),r*math.sin(an),z),((r+.024)*math.cos(an+d*.25),(r+.024)*math.sin(an+d*.25),z+.008+.008*d),.0011,w)
    for k in range(7):ball(1,(.018*math.cos(k*.9),.018*math.sin(k*.9),.47),M((.85,.12,.32),.5,.2),(.014,.014,.022))
def yuki():
    s=M((.90,.93,.97),.75,.5,bump=.01,bs=40);b=M((.015,.012,.012),.6);ball(.165,(0,0,.15),s,(1,1,.94));ball(.122,(0,0,.38),s);o=rod((0,-.118,.375),(0,-.20,.368),.011,M((.85,.30,.03),.5))
    for x in(-.042,.042):ball(.013,(x,-.110,.415),b)
    for k in range(5):x=(k-2)*.018;ball(.006,(x,-.1135,.340+.004*abs(k-2)**1.6),b)
    for z in(.12,.19):ball(.013,(0,-.163,z),b)
    w=M((.12,.07,.04),.9);rod((-.12,0,.24),(-.215,-.02,.34),.006,w);rod((.12,0,.24),(.215,-.02,.34),.006,w);rod((-.185,-.014,.308),(-.20,-.014,.27),.004,w);rod((.185,-.014,.308),(.205,-.014,.275),.004,w)
    r=M((.06,.16,.42),.35,0,.3);ball(1,(0,0,.478),r,(.098,.098,.012));lathe([(.085,.482),(.065,.56),(0,.56)],r)
def pan():
    P=[(-.14,0),(.14,0),(.145,.02),(.14,.17),(.165,.21),(.165,.27),(.12,.305),(0,.32),(-.12,.305),(-.165,.27),(-.165,.21),(-.14,.17),(-.145,.02)];slab(P,.11,M((.55,.27,.08),.7,c2=(.40,.17,.04),scale=7,bump=.003,bs=60),.018);slab([(x*.915,.014+z*.915) for x,z in P],.113,M((.94,.87,.70),.9,.2,bump=.007,bs=75,vor=True),.006)
def tako():
    o=lathe(spl([(0,0),(.08,.01),(.145,.07),(.16,.15),(.14,.235),(.08,.29),(0,.305)]),M((.62,.33,.10),.5,.1,.3,c2=(.36,.14,.03),scale=7,bump=.01,bs=22),lambda a,r,z:(r*(1+.02*math.sin(a*3+z*12)),z))
    lathe(spl([(.0,.318),(.07,.308),(.115,.28),(.142,.24),(.150,.21)]),M((.05,.015,.004),.12,0,1),lambda a,r,z:(r*1.01,z-(.07*max(0,math.sin(a*4+.6))**2+.02*math.sin(a*7))*(r/.15)**4),c=False)
    w=M((.95,.90,.72),.25,.2,.6)
    for k in range(4):
        x0=-.085+k*.057;p=None
        for j in range(15):
            t=-1+2*j/14;y=t*.12;x=x0+.012*math.sin(j*1.4);rr2=x*x+y*y;z=.318-.9*rr2-18*rr2*rr2
            if p:rod(p,(x,y,z),.0052,w)
            ball(.0052,(x,y,z),w);p=(x,y,z)
    random.seed(5);n=M((.06,.16,.04),.8);kt=M((.80,.50,.34),.6)
    for k in range(110):
        r=.125*math.sqrt(random.random());an=random.random()*6.3;x,y=r*math.cos(an),r*math.sin(an);z=.322-.9*r*r-18*r**4;ball(1,(x,y,z),n,(.005,.003,.0015))
    for k in range(7):
        r=.085*math.sqrt(random.random());an=k*.9;x,y=r*math.cos(an),r*math.sin(an);V=[(x-.02,y,.32),(x+.02,y+.01,.322),(x+.026,y+.01,.372),(x+.004,y-.008,.388),(x-.022,y,.365)];add(V,[(0,1,2,3,4)],kt)
def bin_():
    g=M((.010,.035,.012),.08,0,1);lathe(spl([(0,0),(.095,0),(.105,.015),(.106,.06),(.106,.44),(.100,.50),(.060,.60),(.036,.68),(.033,.80),(.036,.83)],8),g);l=M((.88,.84,.72),.8);lathe([(.1068,.13),(.1068,.37)],l,c=False);c=M((.75,.72,.68),.3,metal=1);lathe([(.036,.80),(.037,.845),(.034,.853),(0,.854)],c)
    r=M((.55,.03,.02),.7);V=[];n=40
    for q in range(9):
        for k in range(n):an=2*pi*k/n;x=.055*q/8*math.cos(an);V.append((x,-math.sqrt(.1078**2-x*x),.25+.055*q/8*math.sin(an)))
    add(V,[(j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k) for j in range(8) for k in range(n)],r)
def daruma():
    r=M((.62,.02,.015),.4,0,.4,bump=.003,bs=18);w=M((.92,.87,.76),.5);b=M((.01,.01,.01),.4);go=M((.75,.50,.12),.35,metal=.6);P=spl([(0,0),(.10,0),(.155,.04),(.178,.13),(.165,.24),(.12,.325),(.05,.365),(0,.37)],12);lathe(P,r)
    R=lambda z:min(P,key=lambda p:abs(p[1]-z))[0]
    def on(x,z,rx,rz,m,d=.0):rad=R(z);ball(1,(x,-math.sqrt(max(0,rad*rad-x*x))-d,z),m,(rx,.006,rz))
    V=[];F=[];n=40;m_=12
    for j in range(m_+1):
        for k in range(n):
            an=2*pi*k/n;q=j/m_;x=.108*q*math.cos(an);z=.225+.075*q*math.sin(an)*(1-.12*abs(math.cos(an)));rad=R(z)+.0035;V.append((x,-math.sqrt(max(0,rad*rad-x*x)),z))
    for j in range(m_):
        for k in range(n):F.append((j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k))
    add(V,F,w)
    for s in(-1,1):
        on(s*.045,.228,.027,.027,b,.002);on(s*.045,.228,.0235,.0235,M((.97,.96,.93),.3),.005)
        for k in range(9):on(s*(.02+.0075*k),.268+.012*math.sin(k/8*pi),.008,.009,b,.002);
        for k in range(7):on(s*(.035+.008*k),.178-.0045*k+.002*k*k*.3,.007,.007,b,.002)
    on(-.045,.228,.012,.012,b,.009);on(0,.170,.018,.005,M((.6,.05,.04),.5),.003)
    for s in(-1,1):
        for k in range(8):on(s*(.05+.008*k),.10-.006*k,.005,.007,go,.001);on(s*(.03+.008*k),.075-.004*k,.005,.006,go,.001)
def hako():
    g=M((.62,.72,.66),.7);slab([(-.20,0),(.20,0),(.20,.14),(-.20,.14)],.20,g,.004,seg=2);ball(1,(0,0,.141),M((.01,.01,.01),.9),(.072,.030,.002));ball(1,(0,0,.1405),M((.88,.90,.92),.1,0,1),(.082,.038,.002));slab([(-.10,.045),(.10,.045),(.10,.10),(-.10,.10)],.204,M((.85,.86,.83),.8),.002,seg=2)
O={'tofu':tofu,'onigiri':onigiri,'tamago':tamago,'daikon':daikon,'chikuwa':chikuwa,'yunomi':yunomi,'denkyu':denkyu,'cone':cone,'kokeshi':kokeshi,'pin':pin,'toire':toire,'ishi':ishi,'saboten':saboten,'yuki':yuki,'pan':pan,'tako':tako,'bin':bin_,'daruma':daruma,'hako':hako}
c_,s_=math.cos(rn.EL),math.sin(rn.EL)
for n in(list(O) if a[0]=='all' else a[0].split(',')):
    rn.reset(int(a[1]));rn.lights();O[n]();bpy.context.view_layer.update();h=max((o.matrix_world@Vector(v)).z for o in bpy.data.objects if o.type=='MESH' for v in o.bound_box);H=h+.16;W=.56;rn.cam(0,0,W,H,640);k=bpy.context.scene.camera;y=H/2-.08;k.location.z+=y*c_;k.location.y+=y*s_;rn.shoot(f'{out}/{n}.png');json.dump([W,H,-.08],open(f'{out}/{n}.json','w'))
