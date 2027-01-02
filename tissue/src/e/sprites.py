import sys,json,os;sys.path.insert(0,'/tmp/t')
import rn,mh
from cast import *
a=sys.argv[sys.argv.index('--')+1:];k=float(a[1]) if len(a)>1 else 1;out=a[2] if len(a)>2 else '/tmp/t/sp';os.makedirs(out,exist_ok=True)
rn.reset(28 if k==1 else 16);rn.lights();c,s=rn.math.cos(rn.EL),rn.math.sin(rn.EL)
for i in a[0].split(','):
    o=CAST[int(i)];n=o['id'];info={}
    def go(pose,face,shots):
        b,q=rn.person(o,POSE[pose],FACE[face]);hy=rn.ys(q['head']);chin=rn.ys(mh.LAST['chin']);ft=min(rn.ys(mh.LAST['sole']),0) if 0 else rn.ys(mh.LAST['sole'])
        info.setdefault(pose,dict(chin=chin,foot=ft,grip=(rn.ys(q['wrist.L'])+rn.ys(q['wrist.R']))/2,gx=abs(q['wrist.L'][0]),ank=rn.ys(q['foot.L']),ax=abs(q['foot.L'][0]),cx=q['head'][0]))
        for nm,x0,y0,w,h,px in shots(chin,ft):
            # 画面上の高さ y0..y0+h（ys の値）を写す
            cy=(y0+h/2);rn.cam(0,0,w,h,px*k);import bpy;cam=bpy.context.scene.camera;cam.location.z+=cy*c;cam.location.y+=cy*s;rn.shoot(f'{out}/{n}_{nm}.png');info.setdefault('img',{})[nm]=[-w/2,y0,w,h]
        rn.clear(b)
    hd=lambda nm:(lambda ch,ft:[(nm,0,ch-.14,.64,.66,720)])
    wd=lambda nm:(lambda ch,ft:[(nm,0,ch-.14,.92,.72,620)])
    if len(a)>3 and a[3]=='ok': # うまくいったときの笑顔と、目をつぶった顔
        info=json.load(open(f'{out}/{n}.json'));go('stand','warau',hd('w'));go('mid','warau',lambda ch,ft:[('y',0,ch-.14,.92,.72,620),('sy',0,ft-.04,.95,2.3,300)]);go('stand','mabataki',hd('b'));json.dump(info,open(f'{out}/{n}.json','w'));continue
    if len(a)>3: # 手を動かす3枚だけ描き直す
        info=json.load(open(f'{out}/{n}.json'));info.pop('mid');info.pop('k1');info.pop('k2');go('mid','kushi',wd('m'));go('k1','kushi',wd('k1'));go('k2','kushi',wd('k2'));json.dump(info,open(f'{out}/{n}.json','w'));continue
    go('up','naka',lambda ch,ft:[('u',0,ft-.04,.84,2.3,420),('uc',0,ch-.14,.64,.66,720)])
    go('up','hanasu',hd('uo'));go('up','gaman',hd('ug'));go('mid','kushi',wd("m"));go('k1','kushi',wd("k1"));go('k2','kushi',wd("k2"));go('stand','yada',hd('c'))
    go('stand','hanasu',lambda ch,ft:[('o',0,ch-.14,.64,.66,720),('s',0,ft-.04,.8,1.95,300)])
    json.dump(info,open(f'{out}/{n}.json','w'))
