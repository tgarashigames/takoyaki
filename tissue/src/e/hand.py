import sys;sys.path.insert(0,'/tmp/t')
import rn,mh,bpy,numpy as np
from cast import *
a=sys.argv[sys.argv.index('--')+1:];px=float(a[0]);rn.reset(int(a[1]));rn.lights()
o=dict(id='hand',sex='male',age=.1,skin='young_asian_male',skval=.95,sksat=1.05,wear=[],weight=.45,t={'measure/measure-lowerarm-length-incr':.3})
def go(fc,tw,wr,f):
    p=dict(aim={'upperarm01.R':(-.3,-1,0),'lowerarm01.R':(.1,-1,.0),'wrist.R':wr},twist={'lowerarm02.R':tw*.5,'wrist.R':tw*.5},curl=(20,20),fc=fc)
    R,P,G=mh.build(o,p,{});q,F,U,uv,m=R['body'];keep=np.zeros(len(q));
    for n in ('lowerarm01','lowerarm02','wrist','metacarpal','finger'):
        for i,b in enumerate(mh.ORDER):
            if b.startswith(n) and b.endswith('.R'):keep+=mh.WM[:,i]
    tip=(P['finger2-3.R']+P['finger1-3.R'])/2;S=6.2;q=(q-tip)*S;ix=[i for i,fc_ in enumerate(F) if all(keep[v]>.5 for v in fc_)]
    m=rn.mat('h','skin','skin_young_asian_male.jpg',val=.95,sat=1.05);b=rn.mesh('hand',q,[F[i] for i in ix],[U[i] for i in ix],uv,m,sub=2)
    rn.cam(0,0,1.3,2.6,px);k=bpy.context.scene.camera;y=.95;k.location.z+=y*rn.math.cos(rn.EL);k.location.y+=y*rn.math.sin(rn.EL);rn.shoot(f);rn.clear([b])
Q={'finger2-1':50,'finger2-2':62,'finger2-3':35,'finger3-1':55,'finger3-2':62,'finger3-3':35,'finger4-1':60,'finger4-2':62,'finger4-3':35,'finger5-1':62,'finger5-2':60,'finger5-3':35,'finger1-2':40,'finger1-3':50}
Q2=dict(Q);Q2.update({'finger2-1':38,'finger2-2':48,'finger3-1':44,'finger3-2':50,'finger4-1':50,'finger4-2':52,'finger5-1':55,'finger5-2':50,'finger1-2':120,'finger1-3':60})
V=[(Q,-60,(0,-1,.15)),(Q2,-60,(0,-1,.15)),(Q,-90,(0,-1,.25)),(Q2,-90,(0,-1,.25)),(Q2,-20,(0,-1,.2))]
if len(a)>3:go(*V[int(a[3])],a[2])
else:
    for i,v in enumerate(V):go(*v,f'/tmp/t/hd{i}.png')
