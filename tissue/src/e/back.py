# うしろ姿の人。 python back.py -- <番号> <samples> <出力>
import sys,json,os;sys.path.insert(0,'/tmp/t')
import rn,mh,bpy,math
from cast import *
a=sys.argv[sys.argv.index('--')+1:];o=CAST[int(a[0])];out=a[2];n='ushiro';rn.reset(int(a[1]));rn.lights();c,s=math.cos(rn.EL),math.sin(rn.EL);info={}
for pose,shots in(('up',[('u',-1,.84,2.3,420)]),('mid',[('sy',-1,.95,2.3,300),('y',.14,.92,.72,620)]),('stand',[('c',.14,.64,.66,720),('s',-1,.8,1.95,300)])):
    b,q=rn.person(o,POSE[pose],FACE['yada']);chin=rn.ys(mh.LAST['chin']);ft=rn.ys(mh.LAST['sole'])
    info.setdefault(pose,dict(chin=chin,foot=ft,grip=(rn.ys(q['wrist.L'])+rn.ys(q['wrist.R']))/2,ank=rn.ys(q['foot.L'])))
    for m in b:m.rotation_euler=(0,0,math.pi)
    for nm,d,w,h,px in shots:
        y0=ft-.04 if d<0 else chin-d;cy=y0+h/2;rn.cam(0,0,w,h,px);k=bpy.context.scene.camera;k.location.z+=cy*c;k.location.y+=cy*s;rn.shoot(f'{out}/{n}_{nm}.png');info.setdefault('img',{})[nm]=[-w/2,y0,w,h]
    rn.clear(b)
json.dump(info,open(f'{out}/{n}.json','w'))
