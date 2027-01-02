# 層ごとの中身。haikei.py の道具（box, cyl, rockwall, person …）をそのまま使う。上端 z=0、下へ -z。手前が -y
P=math.pi
def concrete():return mat('conc',(.34,.33,.31),.85,noise=[5,(.24,.235,.225)],bump=.004)
def slab(z0,z1,y0=-.02,y1=3):   # 切った床の断面。手前の面に砂利まじりのコンクリート
    o=box(-W/2-.2,W/2+.2,z0,z1,y0,y1,mat('slab',(.36,.35,.33),.9,noise=[28,(.19,.18,.17)],bump=.006),0)
    if z1-z0>.15:
        for i in range(9):cyl((-W/2+i*.3+.05,y0-.006,z0+.05),(-W/2+i*.3+.05,y0+.03,z0+.05),.009,mat('tekkin',(.28,.12,.06),.6,.7),12)
    return o
def steel():return mat('steel',(.62,.63,.65),.38,1,noise=[8,(.45,.46,.48)])
def dark():return mat('ashi',(.08,.08,.09),.45,.8)
def wood():return mat('wood',(.38,.23,.12),.7,noise=[4,(.24,.14,.07)],bump=.002)
def soil(n='soil',a=(.13,.085,.05),b=(.07,.045,.028)):return mat(n,a,.97,noise=[3.5,b],bump=.02)
def room(z0,z1,floor,wall,depth=2.3,lamps=2,le=24,lc=(1,.97,.92)):
    """z0=床の面 z1=天井の面。奥と左右の壁・天井・明かり"""
    box(-2,2,z0,z1,depth,depth+.1,wall);box(-2,2,z0-.05,z0,-.012,depth+.1,floor,0);box(-2,2,z1,z1+.02,-.012,depth+.1,mat('tenjo',(.8,.8,.78),.9,noise=[90,(.6,.6,.58)],bump=.001),0)
    for i in range(lamps):
        x=(i-(lamps-1)/2)*1.15;box(x-.32,x+.32,z1-.02,z1-.004,.5,1.7,mat('lamp',(1,1,1),emit=(1,.97,.9),es=7),0)
    rect((0,.3,z1-.1),2,.8,le,lc);rect((0,-2.4,(z0+z1)/2+.3),2.2,2,le*.55,lc,(P/2,0,0))
def soilband(z0,z1,y=-.02,amp=.09,seed=1,m=None,sc=1.6):return rockwall(z0,z1,y+.06,m or soil(),amp,sc,seed=seed,res=.025)
def sign(s,x,z,y,w,h,fg=(.02,.02,.02),bg=(.85,.84,.8),size=None,name=None):
    box(x-w/2,x+w/2,z-h/2,z+h/2,y,y+.012,mat('sg'+str(bg),bg,.6),.002)
    L=s.split('\n');sz=size or h*.72/len(L)
    for i,t in enumerate(L):text(t,(x,y-.003,z+((len(L)-1)/2-i)*sz*1.12),sz,mat('fg'+str(fg),fg,.7),ex=.0008)
def kaigi():
    world((.9,.95,1),.5)
    wall=mat('wall',(.74,.73,.69),.8,bump=.0006);box(-2,2,-3,0,2.2,2.3,wall)
    box(-2,2,-3.05,-3,-.1,2.3,mat('carpet',(.11,.13,.17),.95,noise=[60,(.16,.18,.22)],bump=.003),0)
    slab(-.2,.05);box(-2,2,-.32,-.3,0,2.3,mat('tenjo',(.8,.8,.78),.9,noise=[90,(.6,.6,.58)],bump=.001))
    for x in(-.6,.6):box(x-.3,x+.3,-.335,-.318,.3,1.5,mat('lamp',(1,1,1),emit=(1,.97,.9),es=9),0)
    box(-.95,.95,-2.05,-.62,2.17,2.21,mat('mado',(.5,.7,.9),emit=(.5,.68,.95),es=1.1),0)
    for i in range(26):
        o=box(-.98,.98,-.006,.006,-.022,.022,mat('blind',(.83,.84,.83),.5),0);o.location=(0,2.1,-.66-i*.053);o.rotation_euler=(.75,0,0)
    for z in(-.6,-2.08):box(-1.02,1.02,z-.03,z+.03,2.06,2.2,mat('alu',(.7,.71,.72),.35,1))
    d=mat('desk',(.42,.29,.18),.4,noise=[3,(.33,.21,.12)]);box(-1.5,1.5,-2.3,-2.265,1.05,1.75,d)
    for x in(-1,1):box(x-.02,x+.02,-3,-2.3,1.2,1.6,dark())
    ch=mat('isu',(.05,.055,.07),.8,bump=.001)
    for x in(-.75,0,.75):box(x-.21,x+.21,-2.15,-1.9,1.85,1.9,ch,.02);box(x-.2,x+.2,-2.56,-2.5,1.5,1.9,ch,.02);cyl((x,1.75,-3),(x,1.75,-2.55),.025,dark());cyl((x,1.75,-2.99),(x,1.75,-2.96),.2,dark())
    for x,y in((-.5,1.3),(.35,1.4)):box(x-.1,x+.1,-2.264,-2.258,y-.14,y+.14,mat('kami',(.9,.9,.88),.8),0)
    cyl((.1,1.25,-2.265),(.1,1.25,-2.18),.035,mat('yunomi',(.2,.32,.3),.3))
    sign('名刺は\n低めに',-.45,-1.32,2.0,.36,.3,size=.1)
    rect((0,-1.6,-.9),2.2,1.2,26,(1,.97,.92),(1.1,0,0));render(.05)
def yuka():
    world((.55,.6,.7),.12);c=concrete();st=steel()
    box(-2,2,-.012,0,-.02,3,mat('carpet',(.11,.13,.17),.95,noise=[60,(.16,.18,.22)]),0);box(-2,2,-.05,-.012,-.02,3,mat('panel',(.5,.5,.5),.5,.6),0)
    for i in range(5):cyl((-1.05+i*.52,.06,-.2),(-1.05+i*.52,.06,-.05),.016,st)
    for i,co in enumerate([(.02,.1,.4),(.35,.03,.02),(.05,.05,.05),(.5,.4,.05)]):pipe([(-1.4,.05+i*.04,-.17),(-.4,.03+i*.04,-.15+.02*i),(.3,.06+i*.03,-.18),(1.4,.05+i*.04,-.16)],.012,mat('cb%d'%i,co,.5))
    slab(-.52,-.2)
    # 天井うら：ダクトと管
    box(-2,2,-3.1,-.5,1.5,1.6,c,0)
    for x in(-.9,.05,.95):
        for z in(0,):cyl((x,.5,-1.25),(x,.5,-.5),.006,dark(),8)
    o=cyl((-1.6,.62,-.98),(1.6,.62,-.98),.27,st,40)
    for i in range(13):cyl((-1.5+i*.25,.62,-.98),(-1.485+i*.25,.62,-.98),.278,st,40)
    for z,r,co in((-1.45,.06,(.05,.16,.4)),(-1.62,.045,(.42,.05,.03)),(-1.8,.075,(.45,.45,.43)),(-2.02,.04,(.5,.33,.03))):
        cyl((-1.6,.35,z),(1.6,.35,z),r,mat('pp%.2f'%z,co,.4,noise=[6,tuple(v*.6 for v in co)]))
        for x in(-.7,.5):cyl((x,.35,z),(x+.05,.35,z),r*1.25,dark())
    pipe([(.75,.25,-.5),(.75,.22,-1.9),(.72,.2,-2.5),(.3,.2,-2.62),(-1.5,.2,-2.62)],.05,mat('gray',(.3,.31,.33),.5))
    sign('5階 床下\nいつもの深さ',-.62,-2.22,.16,.5,.24,(.9,.9,.9),(.02,.17,.09))
    point((0,-.5,-1.3),16,(1,.8,.55),.15);point((.85,-.25,-2.5),10,(1,.75,.45),.05)
    # 木の床下：束と大引き、土、つぼ
    w=wood();slab(-3.3,-3.05)
    for i in range(6):box(-1.18+i*.45,-1.08+i*.45,-3.48,-3.3,-.01,2,w)
    box(-2,2,-3.66,-3.48,.3,.45,w);box(-2,2,-3.66,-3.48,1.3,1.45,w)
    for x in(-.95,0,.95):
        for y in(.37,1.37):box(x-.06,x+.06,-5.55,-3.66,y-.06,y+.06,w);box(x-.17,x+.17,-5.68,-5.55,y-.16,y+.16,c,.02)
    box(-2,2,-4.55,-4.47,.3,.34,w)
    box(-2,2,-6,-3,2.2,2.3,mat('kurai',(.05,.045,.04),.95),0);rockwall(-5.95,-5.5,.9,soil(),.2,1.3,seed=4,res=.03);box(-2,2,-6,-5.66,0,2.3,soil(),0)
    jar=mat('kame',(.16,.07,.035),.25,noise=[5,(.28,.15,.07)])
    for x,y,s in((-.5,.75,1),(.48,.9,1.15),(-.33,1.2,.9)):ball((x,y,-5.66+.17*s),.17*s,jar,4,(1,1,1.15));cyl((x,y,-5.66+.33*s),(x,y,-5.66+.38*s),.11*s,mat('kami',(.8,.76,.66),.8))
    for z,t in((-4.02,'前回'),(-4.3,'前々回'),(-4.86,'新人のころ'),(-5.2,'先代')):   # 柱に書いた、深さの記録
        cyl((-.065,.305,z),(.065,.305,z),.0035,mat('sumi',(.01,.01,.01),.9),6);text(t,(.3 if len(t)<4 else .36,.296,z+.03),.085,mat('fuda',(.85,.82,.72),.9))
    point((.55,.1,-4.1),13,(1,.66,.33),.06);point((-.8,-.3,-5),8,(1,.7,.4),.1)
    soilband(-7.7,-5.68,seed=3)
    for z in(-6.3,-6.9):cyl((-1.6,.03,z),(1.6,.03,z),.11 if z<-6.5 else .07,mat('dokan',(.3,.13,.07),.7,noise=[5,(.2,.09,.05)]))
    slab(-8.05,-7.7);rect((0,-3,-6.5),2,2,30,(1,.85,.7),(P/2,0,0));render(.35)
def desk(x,y,z,mon=1):
    d=mat('desk2',(.62,.61,.58),.5);box(x-.5,x+.5,z+.7,z+.73,y-.33,y+.33,d);box(x-.5,x-.47,z,z+.7,y-.3,y+.3,d);box(x+.47,x+.5,z,z+.7,y-.3,y+.3,d);box(x-.47,x+.47,z+.25,z+.7,y-.31,y-.29,d)
    if mon:box(x-.25,x+.25,z+.84,z+1.14,y-.14,y-.115,mat('mon',(.03,.03,.035),.4));box(x-.03,x+.03,z+.73,z+.9,y-.1,y-.08,dark());box(x-.1,x+.1,z+.73,z+.74,y-.16,y,dark())
    for i in range(3):box(x+.3-.02*i,x+.46-.02*i,z+.73+.02*i,z+.75+.02*i,y-.2,y+.03,mat('fl%d'%i,[(.05,.18,.4),(.5,.08,.05),(.1,.32,.16)][i],.6),.002)
def shita():
    world((.7,.78,1),.15);F=3.3;wall=mat('wall',(.66,.66,.63),.8);cp=mat('carpet2',(.16,.17,.16),.95,noise=[60,(.22,.23,.22)])
    for k in range(3):
        z=-F*(k+1)+.18;slab(z-.18-(.0),z-.05);slab(z+2.72,z+3.12);room(z,z+2.72,cp,[wall,mat('wall2',(.5,.56,.6),.8),mat('wall3',(.63,.56,.47),.8)][k],2.6)
        if k==0:
            box(-.95,.95,z+1.1,z+2.3,2.57,2.6,mat('yoru',(.01,.012,.02),.1),0)
            for i in range(70):x=R.uniform(-.93,.93);h=R.uniform(1.12,1.9);box(x-.01,x+.01,z+h,z+h+.02,2.555,2.565,mat('hi%d'%(i%3),(1,1,1),emit=[(1,.8,.4),(.8,.9,1),(1,.5,.3)][i%3],es=5),0)
            desk(-.66,.75,z);desk(.66,.75,z);person('kaisha',(-.66,1.3,z-.42),0,sit(.35,.75,.75));person('momo',(.66,1.3,z-.42),0,sit(.4,.75,.75))
            sign('経理部',0,z+2.45,.4,.6,.2,(.9,.9,.9),(.03,.08,.2))
        if k==1:
            box(-1.1,1.1,z+.7,z+.74,.5,1.5,mat('desk',(.42,.29,.18),.35,noise=[3,(.33,.21,.12)]))
            for x in(-.9,.9):box(x-.03,x+.03,z,z+.7,.8,1.2,dark())
            for x,i,t in((-.72,'bucho',.3),(0,'mensetsu',.5),(.72,'nitto',.4)):person(i,(x,1.85,z-.42),0,sit(t,.7,.9))
            box(-.7,.7,z+1.5,z+2.35,2.55,2.6,mat('wb',(.92,.93,.94),.15));text('天井の件\n・気にしない',(0,2.54,z+1.95),.17,mat('aka',(.45,.02,.02),.7))
            for x in(-.6,.1,.62):box(x-.1,x+.1,z+.741,z+.745,.75,1.03,mat('kami',(.9,.9,.88),.8),0)
        if k==2:
            sh=mat('tana',(.55,.56,.57),.5,.3)
            for x in(-.85,.85):
                box(x-.33,x+.33,z,z+2,1.9,2.4,sh)
                for j in range(4):box(x-.3,x+.3,z+.1+j*.47,z+.5+j*.47,1.88,1.9,mat('tana2',(.47,.48,.5),.5,.3),.006)
            desk(0,.9,z,1);person('jii',(0,1.45,z-.42),0,sit(.2,.8,.8));person('parka',(-.82,1.1,z),.5,down(.9,1.1));person('hishi',(.86,1.2,z),-.5,down(.2,.2))
            sign('上から失礼があった場合は\nそのままお仕事を続けてください',0,z+2.28,2.1,1.1,.3,(.05,.05,.05),(.85,.7,.1),.085)
    render(.1)
def metro():
    world((.6,.7,.8),.1);t=mat('tile',(.72,.74,.72),.25,noise=[2,(.62,.65,.63)]);soilband(-1.2,0,seed=5);slab(-1.65,-1.2)
    # 改札の階
    z=-4.55;room(z,-1.65,mat('ishiyuka',(.42,.42,.41),.35,noise=[30,(.33,.33,.32)]),t,2.6,2,24,(.95,.98,1))
    for x in(-.9,-.3,.3,.9):box(x-.07,x+.07,z,z+1,.9,2,mat('kaisatsu',(.68,.7,.72),.35,.5),.03);box(x-.05,x+.05,z+1,z+1.01,1,1.3,mat('ao',(.02,.2,.5),.3,emit=(.05,.4,1),es=2),0)
    sign('名刺のりば',0,-2.15,.5,1.1,.3,(.95,.95,.95),(.02,.1,.3));person('murasaki',(-.6,1.5,z),.25,down(.2,.9));person('beige',(.62,1.25,z),-.3,down(.1,.5))
    slab(z-.5,z-.05)
    # ホームと電車
    z2=-8.6;room(z2,z-.5,mat('home',(.3,.3,.3),.7,noise=[25,(.24,.24,.24)]),t,3.2,2,20,(.95,.98,1))
    b=mat('sharyo',(.72,.73,.74),.3,.9);box(-2,2,z2+.1,z2+2.75,1.9,3,b,.03);box(-2,2,z2+.85,z2+1.02,1.885,1.9,mat('obi',(.75,.3,.02),.4),0)
    for x in(-.78,.78):box(x-.42,x+.42,z2+1.1,z2+1.95,1.88,1.91,mat('smado',(1,.96,.85),.1,emit=(1,.93,.78),es=2.4),0);box(x-.45,x+.45,z2+1.07,z2+1.1,1.86,1.92,dark());box(x-.45,x+.45,z2+1.95,z2+1.98,1.86,1.92,dark())
    for x in(-.17,.17):box(x-.155,x+.155,z2+.15,z2+2.05,1.87,1.9,mat('tobira',(.62,.63,.64),.35,.9));box(x-.1,x+.1,z2+1.1,z2+1.85,1.862,1.872,mat('smado'),0)
    box(-2,2,z2,z2+.006,.25,.5,mat('tenji',(.7,.48,.02),.6),0)
    for x,i,r in((-.8,'musubi',.5),(-.33,'nitto',.1),(.42,'hishi',-.2),(.88,'momo',-.5)):person(i,(x,1.15 if i!='nitto' else 1.35,z2),r,{**down(.5,1.3),'Neck':[('X',.35)]})
    sign('まもなく 名刺がまいります',0,z2+2.55,.6,1.5,.22,(1,.55,.05),(.015,.015,.015))
    slab(z2-.45,z2-.05)
    soilband(-H,z2-.45,seed=8,m=soil('soil2',(.16,.12,.085),(.085,.062,.045)),amp=.14);rect((0,-3,-10),2,1.5,22,(1,.88,.75),(P/2,0,0));rect((0,-3,-.6),2,1,12,(1,.88,.75),(P/2,0,0))
    for x,zz,r in((-.7,-9.6,.14),(.6,-10.1,.2),(-.1,-10.6,.12),(.85,-.6,.12)):ball((x,-.02,zz),r,mat('iwa',(.3,.28,.25),.9,noise=[6,(.2,.19,.17)],bump=.01),4,(1.2,.7,.85))
    render(.1)
def onsen():
    world((.8,.6,.4),.05);r=mat('gan',(.17,.13,.1),.75,noise=[2.5,(.075,.06,.05)],bump=.03);bed=(0,)
    def cave(x,z):   # 3つのほら穴
        d=0
        for c in(-2.35,-5.55,-8.75):
            e=1-((x/1.25)**4+((z-c)/1.28)**4);d=max(d,min(1,max(0,e*2.2)))
        return d*2.1
    rockwall(-H,0,.05,r,.24,1.25,seed=11,res=.022,fn=cave)
    water=mat('yu',(.5,.66,.6),.05,trans=.6,bump=.006,emit=(.2,.3,.25),es=.12)
    cast=[[('jii',-.5,.9),('bucho',.5,1.1)],[('nitto',-.45,1.1),('musubi',.52,.85)],[('kaisha',-.55,1),('momo',.1,1.3),('parka',.66,.95)]];P3=down(.3,.5)
    for k,c in enumerate((-2.35,-5.55,-8.75)):
        z=c-.55;box(-1.25,1.25,z-.5,z,.12,2.2,water,0);box(-1.25,1.25,z-.56,z-.5,.1,2.2,r,0)
        for i in range(12):x=-1.2+i*.22;ball((x+R.uniform(-.03,.03),.12+R.uniform(-.04,.05),z-.03),R.uniform(.1,.16),mat('ishi',(.2,.19,.18),.6,noise=[5,(.1,.1,.1)],bump=.01),4,(1.15,.9,.8),(R.random(),R.random(),0))
        for n,x,y in cast[k]:
            person(n,(x,y,z-1.28),R.uniform(-.25,.25),P3);hz=z+.5-.02
            t=mat('tenugui',(.85,.86,.84),.9);b=box(-.095,.095,0,.035,-.07,.07,t,.012);b.location=(x,y+.02,z+ {'jii':.545,'bucho':.5,'nitto':.45,'musubi':.5,'kaisha':.525,'momo':.42,'parka':.47}[n]-.055);b.rotation_euler=(.06,.08,.2)
        point((.95,.5,c+.55),15,(1,.6,.28),.05);point((-.9,.7,c+.5),9,(1,.62,.3),.05)
        for x in(.95,-.9):box(x-.07,x+.07,c+.45,c+.66,.5,.64,mat('andon',(1,.8,.5),emit=(1,.62,.25),es=5),.01)
        sign(['男湯・女湯・名刺湯','ぬれない紙で\nお願いします','肩書きは\n脱衣所へ'][k],[-.1,.28,-.35][k],c+.82,1.6,[1,.62,.5][k],[.17,.27,.27][k],(.03,.02,.01),(.5,.34,.18))
    rect((0,-3,-H/2),2,H,120,(1,.78,.55),(P/2,0,0));render(.55)
def ammo(x,z,r,m,y=-.05,t=2.6,rot=0):
    pts=[];n=70
    for i in range(n):a=i/n*t*2*P;q=r*math.exp(-.16*(t*2*P-a));pts.append((a,q))
    for a,q in pts[10:]:
        ball((x+q*math.cos(a+rot)*.82,y+.02,z+q*math.sin(a+rot)*.82),q*.25,m,2,(1,.7,1))
def bone(a,b,r,m,k=1.7):
    cyl(a,b,r,m,16);ball(a,r*k,m,3,(1,.8,.9));ball(b,r*k,m,3,(1,.8,.9))
def kaseki():
    world((.9,.85,.75),.12);B=[(.42,.3,.18),(.3,.2,.13),(.5,.4,.27),(.24,.19,.16),(.38,.24,.15),(.46,.37,.27),(.2,.16,.14),(.33,.25,.19)]
    def strat(nt,b):   # 地層のしま
        t=nt.nodes.new('ShaderNodeTexCoord');s=nt.nodes.new('ShaderNodeSeparateXYZ');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=.9;n.inputs['Detail'].default_value=5;L=nt.links.new;L(t.outputs['Object'],s.inputs[0]);L(t.outputs['Object'],n.inputs['Vector'])
        a=nt.nodes.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';L(n.outputs[0],a.inputs[0]);a.inputs[1].default_value=.5;L(s.outputs['Z'],a.inputs[2]);w=nt.nodes.new('ShaderNodeTexNoise');w.noise_dimensions='1D';w.inputs['Scale'].default_value=2.1;w.inputs['Detail'].default_value=6;w.inputs['Roughness'].default_value=.75;L(a.outputs[0],w.inputs['W'])
        c=nt.nodes.new('ShaderNodeValToRGB');e=c.color_ramp.elements
        while len(e)<8:e.new(.5)
        for i,q in enumerate(B):e[i].position=.28+i*.065;e[i].color=(*q,1)
        L(w.outputs[0],c.inputs[0]);f=nt.nodes.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=30;f.inputs['Detail'].default_value=8;L(t.outputs['Object'],f.inputs['Vector']);x=nt.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=.55;L(c.outputs[0],x.inputs[6]);L(f.outputs[0],x.inputs[7]);L(x.outputs[2],b.inputs['Base Color'])
        u=nt.nodes.new('ShaderNodeBump');u.inputs['Distance'].default_value=.03;L(w.outputs[0],u.inputs['Height']);u2=nt.nodes.new('ShaderNodeBump');u2.inputs['Distance'].default_value=.008;L(f.outputs[0],u2.inputs['Height']);L(u.outputs[0],u2.inputs['Normal']);L(u2.outputs[0],b.inputs['Normal'])
    m=mat('chisou',rough=.92,extra=strat);rockwall(-H,0,.08,m,.17,1.1,seed=21,res=.022)
    bo=mat('hone',(.72,.62,.46),.65,noise=[9,(.5,.39,.25)],bump=.004);am=mat('ammo',(.5,.33,.2),.4,noise=[7,(.3,.2,.13)],bump=.005);ca=mat('meishiseki',(.8,.77,.68),.8,noise=[12,(.62,.57,.47)],bump=.002)
    for x,z,r,o in((-.7,-.9,.3,0),(.75,-2.05,.2,1),(-.35,-5.2,.24,2),(.72,-7.2,.34,.6),(-.8,-9.9,.22,3),(.2,-10.4,.14,1)):ammo(x,z,r,am,rot=o)
    def card(x,z,a,s='',w=.34):
        b=box(-w/2,w/2,-.1,.1,-.008,.008,ca,.003);b.location=(x,-.1,z);b.rotation_euler=(0,a,0)
        if s:t=text(s,(x,-.112,z),.05,mat('sumi',(.06,.05,.04),.9),(P/2,-a,0))
    card(.45,-1.15,.2,'石器商事\n（名刺）');card(-.1,-2.6,-.35,'三葉虫 本部長');card(-.75,-7.5,.3,'アンモナイト\n巻き担当')
    # さかなの化石も、名刺を出している
    for i in range(20):x=-.75+i*.045;k=math.sin((i+2)/22*P);ball((x,-.09,-3.55),.016,bo,2);[pipe([(x,-.09,-3.55),(x+.02,-.11,-3.55+d*.1*k),(x+.05,-.1,-3.55+d*.2*k)],.006,bo,2) for d in(-1,1)]
    ball((.24,-.09,-3.55),.11,bo,4,(1.25,.6,.9));ball((.29,-.16,-3.52),.022,mat('ana',(.03,.02,.02)),2);card(.58,-3.58,0,'骨太水産',.26);pipe([(.3,-.1,-3.62),(.4,-.12,-3.68),(.47,-.12,-3.62)],.008,bo)
    for i,(x,z) in enumerate(((.7,-4.5),(.1,-6.3),(-.5,-8.7))):   # 三葉虫
        for j in range(9):ball((x,-.07,z-.02*j*1.6),.1-abs(j-3)*.008,am,3,(1,.45,.17))
        ball((x,-.07,z+.03),.1,am,3,(1.1,.5,.6))
    # 手の骨が名刺をつまむ
    for bx,bz,s,t in((.35,-5.75,1,'翼竜観光'),(-.35,-9.3,-1,'マンモス運輸')):
        bone((bx+s*.95,-.03,bz-.25),(bx+s*.42,-.07,bz-.12),.028,bo);bone((bx+s*.95,-.03,bz-.33),(bx+s*.42,-.07,bz-.18),.02,bo)
        for f in range(4):a=(bx+s*.36,-.09,bz-.1-f*.03);b=(bx+s*.24,-.12,bz-.05-f*.045);e=(bx+s*.14,-.125,bz-.03-f*.04);bone(a,b,.01,bo);bone(b,e,.008,bo)
        card(bx,bz-.06,.05*s,t,.32)
    rect((-2.2,-3.2,-H/2),1.4,H,95,(1,.9,.76),(P/2,0,-.6));rect((2,-3,-H/2),1,H,25,(.7,.8,1),(P/2,0,.6));render(.3)
def lava(nt,b,sc=1.3,hot=14):
    L=nt.links.new;t=nt.nodes.new('ShaderNodeTexCoord');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=7;n.inputs['Distortion'].default_value=.8;L(t.outputs['Object'],n.inputs['Vector']);v=nt.nodes.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=sc*2.2;m=nt.nodes.new('ShaderNodeMix');m.data_type='VECTOR';m.inputs[0].default_value=.25;L(t.outputs['Object'],m.inputs[4]);L(n.outputs[1],m.inputs[5]);L(m.outputs[1],v.inputs['Vector'])
    r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=0;e[0].color=(1,.5,.1,1);e[1].position=.075;e[1].color=(0,0,0,1);q=e.new(.022);q.color=(.9,.12,.01,1);L(v.outputs[0],r.inputs[0]);L(r.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=hot
def maguma():
    world((.3,.1,.05),.05)
    def pools(nt,b):
        L=nt.links.new;t=nt.nodes.new('ShaderNodeTexCoord');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.4;n.inputs['Detail'].default_value=8;n.inputs['Distortion'].default_value=1.4;L(t.outputs['Object'],n.inputs['Vector']);r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.3;e[0].color=(.5,.02,.0,1);e[1].position=.68;e[1].color=(1,.62,.12,1);q=e.new(.5);q.color=(1,.16,.01,1);L(n.outputs[0],r.inputs[0]);L(r.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=1.35
    ro=mat('kurogan',(.055,.045,.042),.8,noise=[4,(.03,.025,.024)],bump=.03,extra=lambda nt,b:lava(nt,b,.75,1.6));mg=mat('maguma',(.1,.02,.01),.6,extra=pools)
    def cave(x,z):
        d=0
        for c,cx in((-2.6,.1),(-6.1,-.15),(-9.3,.1)):d=max(d,min(1,max(0,(1-(((x-cx)/1.15)**4+((z-c)/1.15)**4))*2)))
        return d*1.7
    rockwall(-H,0,.05,ro,.34,1.2,seed=31,res=.022,fn=cave)
    for c,cx in((-2.6,.1),(-6.1,-.15),(-9.3,.1)):
        box(cx-1.3,cx+1.3,c-1.1,c-.62,.3,2.3,mg,0)
        for i in range(5):x=cx+R.uniform(-.8,.8);pipe([(x,1.6,c+1),(x+.05,1.55,c+.3),(x-.03,1.5,c-.7)],R.uniform(.03,.075),mg)
        point((cx,.9,c-.3),38,(1,.33,.07),.4)
    sign('足もと注意',-.55,-2.25,1,.62,.2,(.05,.05,.05),(.8,.6,.02));sign('本日の気温\n涼しめ',.5,-5.6,1,.62,.34,(.9,.9,.9),(.02,.12,.3))
    box(.42,.56,-9.9,-9.5,.55,.69,mat('shouka',(.5,.01,.01),.3),.05);box(.47,.51,-9.5,-9.44,.6,.64,dark());sign('消火器',.5,-9.2,.7,.34,.14,(.9,.9,.9),(.5,.01,.01));box(.5,.515,-9.9,-9.2,.72,.735,dark())
    rect((0,-3,-H/2),2,H,110,(1,.5,.25),(P/2,0,0));render(.1)
def mannaka():
    world((1,.7,.35),.3)
    def core(nt,b):
        L=nt.links.new;t=nt.nodes.new('ShaderNodeTexCoord');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=.75;n.inputs['Detail'].default_value=10;n.inputs['Distortion'].default_value=2.2;L(t.outputs['Object'],n.inputs['Vector']);r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.36;e[0].color=(.22,.03,.004,1);e[1].position=.7;e[1].color=(1,.8,.42,1);q=e.new(.52);q.color=(1,.36,.06,1);L(n.outputs[0],r.inputs[0]);L(r.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.62
    m=mat('tetsu',(.35,.16,.06),.28,1,bump=.02,extra=core);rockwall(-H,0,.4,m,.5,.7,seed=41,res=.03)
    st=mat('hi',(.3,.3,.31),.6,noise=[20,(.2,.2,.21)],bump=.003);o=box(-.32,.32,-.55,.55,-.12,.12,st,.02);o.location=(.5,-.1,-H/2)
    for i,c in enumerate('地球のまん中'):text(c,(.5,-.235,-H/2+.42-i*.165),.15,mat('fg2',(.02,.02,.02),.8))
    b=box(-.25,.25,-.3,.3,-.15,.15,mat('dai',(.33,.2,.1),.6),.01);b.location=(-.5,0,-H/2-.5);sign('記念スタンプ',-.5,-H/2-.02,-.1,.56,.16,(.5,.02,.02),(.9,.88,.8))
    rect((0,-4,-H/2),3,H,60,(1,.8,.5),(P/2,0,0));render(-.1)
def ura():
    # 現地から見て正しい向きに作り、できた絵を180度回して使う。下端が地中、上端が空
    world((.55,.75,1),.9);g=-H+2.2
    sky=mat('sora',(0,0,0),1,spec=0,extra=lambda nt,b:None);nt=sky.node_tree;b=nt.nodes['Principled BSDF'];L=nt.links.new;t=nt.nodes.new('ShaderNodeTexCoord');s=nt.nodes.new('ShaderNodeSeparateXYZ');L(t.outputs['Object'],s.inputs[0]);mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=g;mr.inputs[2].default_value=-.3;L(s.outputs['Z'],mr.inputs[0]);r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].color=(.72,.86,1,1);e[1].position=.97;e[1].color=(.002,.004,.018,1);q=e.new(.3);q.color=(.16,.42,.9,1);q=e.new(.72);q.color=(.015,.06,.28,1);L(mr.outputs[0],r.inputs[0])
    n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=.85;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.58;mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,2.1);L(t.outputs['Object'],mp.inputs[0]);L(mp.outputs[0],n.inputs['Vector']);cr=nt.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.5;cr.color_ramp.elements[1].position=.68;L(n.outputs[0],cr.inputs[0]);fd=nt.nodes.new('ShaderNodeMath');fd.operation='MULTIPLY';hh=nt.nodes.new('ShaderNodeValToRGB');h=hh.color_ramp.elements;h[0].position=.14;h[0].color=(0,0,0,1);h[1].position=.3;h[1].color=(.95,.95,.95,1);q=h.new(.5);q.color=(.9,.9,.9,1);q=h.new(.66);q.color=(0,0,0,1);L(mr.outputs[0],hh.inputs[0]);L(cr.outputs[0],fd.inputs[0]);L(hh.outputs[0],fd.inputs[1]);mx=nt.nodes.new('ShaderNodeMix');mx.data_type='RGBA';L(fd.outputs[0],mx.inputs[0]);L(r.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.95,.96,1,1);L(mx.outputs[2],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=1;b.inputs['Base Color'].default_value=(0,0,0,1)
    box(-3,3,g-2,.5,11,11.1,sky,0)
    gr=mat('kusa',(.1,.2,.03),.95,noise=[3,(.17,.24,.05)],bump=.02);box(-3,3,g-.06,g,-.02,11,gr,0);soilband(-H,g-.03,seed=51,m=soil('aka',(.2,.085,.04),(.12,.05,.025)),amp=.13)
    for i in range(1500):   # 草
        x=R.uniform(-1.3,1.3);y=R.uniform(-.02,2.6)**1;h=R.uniform(.04,.13);me=D.meshes.new('k');a=R.uniform(-.03,.03);me.from_pydata([(x-.005,y,g),(x+.005,y,g),(x+a,y-.01,g+h)],[],[(0,1,2)]);o=link(D.objects.new('k',me));setm(o,mat('ha%d'%(i%3),[(.12,.25,.04),(.2,.3,.07),(.08,.18,.03)][i%3],.8))
    hl=mat('oka',(.1,.2,.05),1,noise=[1,(.16,.25,.08)]);ball((-1.2,9,g-1.2),2.2,hl,5,(1.6,.6,.75));ball((1.6,10,g-1.5),2.6,mat('oka2',(.13,.24,.11),1),5,(1.5,.5,.72))
    w=wood()
    for x in(-1.05,-.35,.35,1.05):box(x-.035,x+.035,g,g+.85,3,3.07,w)
    for z in(.35,.68):box(-1.5,1.5,g+z-.035,g+z+.035,2.97,3,w)
    hw=mat('shiro',(.8,.76,.68),.85,bump=.002);box(.25,1.5,g,g+1.5,5,6.5,hw);o=box(-.9,.9,-.04,.04,-1,1,mat('yane',(.45,.14,.07),.8,bump=.01));o.location=(.9,5.6,g+1.62);o.rotation_euler=(.35,0,0);box(.55,.8,g,g+.95,4.97,5,mat('doa',(.06,.22,.3),.5));box(1,1.22,g+.6,g+1,4.97,5,mat('mado2',(.1,.15,.2),.1))
    for x,y in((-.95,1.2),(-.05,1.2)):box(x-.02,x+.02,g,g+1.75,y-.02,y+.02,w)
    pipe([(-.95,1.2,g+1.72),(-.5,1.2,g+1.64),(-.05,1.2,g+1.72)],.005,mat('himo',(.8,.8,.75),.8),2)
    for i,(x,co) in enumerate(((-.82,(.7,.1,.08)),(-.6,(.85,.85,.83)),(-.38,(.08,.25,.55)),(-.2,(.85,.65,.1)))):box(x-.085,x+.085,g+1.36,g+1.66,1.195,1.2,mat('sen%d'%i,co,.9,bump=.004),0)
    person('momo',(.3,1.3,g),-.3,down(.6,1.2));person('hishi',(.72,1.7,g),-.5,down(.2,.6))
    sign('BEM-VINDO\n名刺 ↑',-.45,g+.95,.3,.5,.32,(.95,.95,.9),(.05,.25,.12));box(-.47,-.43,g,g+.8,.31,.34,w)
    l=D.lights.new('sun','SUN');l.energy=3.6;l.angle=.01;l.color=(1,.95,.86);o=link(D.objects.new('sun',l));o.rotation_euler=(.85,.35,0);rect((0,-3,g-1),2,1.5,14,(1,.9,.8),(P/2,0,0));render(0)
