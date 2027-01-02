# 描いた絵(png)を img/*.webp にし、寸法を dims.js に書く。 python pack.py <人の絵> <背景などの絵> <人ではないものの絵>
import sys,json,os,glob
from PIL import Image,ImageFilter
import numpy as np
A,B,C=sys.argv[1:4];O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');G=O+'/img/';os.makedirs(G,exist_ok=True);D={};r=lambda v:round(float(v),3)
SZ={'u':(1,66),'s':(1,60),'sy':(1,60),'y':(1,66),'w':(1,68),'b':(1,66)}
for f in sorted(glob.glob(A+'/*.json')):
    n=os.path.basename(f)[:-5];j=json.load(open(f));u=j['up'];d=dict(chin=r(u['chin']),foot=r(u['foot']),grip=r(u['grip']),ank=r(u['ank']),img={})
    for k,b in j['img'].items():
        im=Image.open(f'{A}/{n}_{k}.png').convert('RGBA');bb=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();w,h=im.size;m=b[2]/w
        im.crop(bb).save(f'{G}{n}_{k}.webp',quality=SZ.get(k,(1,70))[1],alpha_quality=70,method=6)
        d['img'][k]=[r(b[0]+bb[0]*m),r(b[1]+(h-bb[3])*m),r((bb[2]-bb[0])*m),r((bb[3]-bb[1])*m)]
    D[n]=d
Image.open(B+'/bg.png').convert('RGB').save(G+'bg.webp',quality=74,method=6) # 部屋ぜんぶ（粗め）
near=Image.open(B+'/near.png').convert('RGB');w,h=near.size;s=w/2.2;mk=Image.open(B+'/front.png').getchannel('A');k=mk.size[0]/2.2
a=mk.crop((0,round((3.25-.2)*k),mk.size[0],round((3.25+.72)*k))).resize((w,h),Image.LANCZOS)
# 人の背中側に来る近くの絵は、上の端をぼかしてなじませる
m=np.ones((near.size[1],w));t=int(.06*s);m[:t]*=np.linspace(0,1,t)[:,None];m[-t:]*=np.linspace(1,0,t)[:,None];n2=near.convert('RGBA');n2.putalpha(Image.fromarray((m*255).astype('uint8')));n2.save(G+'near.webp',quality=74,alpha_quality=60,method=6)
l=near.convert('RGBA');al=np.minimum(np.asarray(a).astype(float),m*255);l.putalpha(Image.fromarray(al.astype('uint8')).filter(ImageFilter.GaussianBlur(.6)))
# 手前のふちだけ使う（箱の下のほうは near にもうある）
q=(0,0,w,round(.42*s));l.crop(q).save(G+'lip.webp',quality=74,alpha_quality=80,method=6)
D['near']=[-1.1,-.72,2.2,.92];D['lip']=[-1.1,r(.2-.42),2.2,.42]
hd=Image.open(B+'/hand.png').convert('RGBA');W,H=hd.size;e=2.6/H;bb=hd.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();hd.crop(bb).save(G+'hand.webp',quality=68,alpha_quality=70,method=6);D['hand']=[r(-.65+bb[0]*e),r(-.35+(H-bb[3])*e),r((bb[2]-bb[0])*e),r((bb[3]-bb[1])*e)]
# 最初の1枚（ふつうのティッシュ）。絵は 幅1.2m 高さ1.5m、下の端が -0.05m
t=Image.open(B+'/tissue.png').convert('RGBA');W,H=t.size;e=1.5/H;bb=t.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();t.crop(bb).save(G+'tissue_u.webp',quality=60,alpha_quality=70,method=6)
D['tissue']=dict(chin=.72,foot=.02,grip=.98,ank=.1,img={'u':[r(-.6+bb[0]*e),r(-.05+(H-bb[3])*e),r((bb[2]-bb[0])*e),r((bb[3]-bb[1])*e)]})
# みかん。絵は .5m 四方、下の端が -0.05m
t=Image.open(B+'/mikan.png').convert('RGBA');W,H=t.size;e=.5/H;bb=t.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();t.crop(bb).save(G+'mikan_u.webp',quality=72,alpha_quality=70,method=6)
D['mikan']=dict(chin=.095,foot=0,grip=.23,ank=.02,img={'u':[r(-.25+bb[0]*e),r(-.05+(H-bb[3])*e),r((bb[2]-bb[0])*e),r((bb[3]-bb[1])*e)]})
# 人ではないもの。高さの上から .29m を「顔」とみなす
for f in sorted(glob.glob(C+'/*.json')):
    n=os.path.basename(f)[:-5];
    if n=='hako':continue # 中の人を入れる前の箱
    w,h,y=json.load(open(f));t=Image.open(f[:-5]+'.png').convert('RGBA');e=w/t.size[0];bb=t.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();q=t.crop(bb);q.save(G+n+'_u.webp',quality=72,alpha_quality=70,method=6);b=[r(-w/2+bb[0]*e),r(y+(t.size[1]-bb[3])*e),r((bb[2]-bb[0])*e),r((bb[3]-bb[1])*e)];top=b[1]+b[3]
    D[n]=dict(chin=r(max(.09,top-.27)),foot=0,grip=r(top-.075),ank=.02,img={'u':b})
for n in('yoru','umi','uchu'):Image.open(f'{B}/w_{n}.png').convert('RGB').save(f'{G}w_{n}.webp',quality=70,method=6)
open(O+'/dims.js','w').write('/* src/pack.py が作る。絵の置き場所 [左, 下, 幅, 高さ] m */\nwindow.DIM='+json.dumps(D)+';\n');print(sum(os.path.getsize(p) for p in glob.glob(G+'*'))//1024,'KB')
