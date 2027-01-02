# 手、札、窓の外の絵（ぼけた夜景・海・宇宙）、箱の中の小さい課長。 python extra.py
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np,json
O='/tmp/t/ob/';rng=np.random.default_rng(4)
h=Image.open('/tmp/t/out/hand.png').convert('RGBA');W,H=h.size;s=H/2.6;bb=h.getbbox();y1=bb[3];t=h.crop((bb[0],int(y1-.95*s),bb[2],y1)).rotate(180,expand=True);t=t.crop(t.getbbox());k=640*.62/s;t=t.resize((int(t.width*k),int(t.height*k)),Image.LANCZOS);im=Image.new('RGBA',(int(.56*640),t.height+100));im.paste(t,((im.width-t.width)//2,50),t);im.save(O+'te.png');json.dump([.56,im.height/640,-50/640],open(O+'te.json','w'))
# 札
im=Image.new('RGBA',(358,420));d=ImageDraw.Draw(im);FONT='/mnt/project-files/shorts/tool/dela.ttf';f=ImageFont.truetype(FONT,62)
p=Image.new('RGBA',(300,200),(244,241,232,255));q=ImageDraw.Draw(p);q.text((150,62),'ただいま',font=ImageFont.truetype(FONT,42),anchor='mm',fill=(40,38,36));q.text((150,132),'休憩中',font=f,anchor='mm',fill=(170,32,26))
n=np.asarray(p).astype(float).copy();yy,xx=np.mgrid[0:200,0:300];sh=1-.10*(xx/300)-.05*np.sin(xx/40.)*(yy/200)+rng.normal(0,.008,(200,300));n[...,:3]*=sh[...,None];p=Image.fromarray(n.clip(0,255).astype('uint8'))
st=Image.new('RGBA',(18,190));a=np.zeros((190,18,4));g=np.linspace(1.05,.7,18);a[...,:3]=np.array([196,158,110])*g[None,:,None];a[...,3]=255;st=Image.fromarray(a.clip(0,255).astype('uint8'))
im.paste(st,(170,180),st);im.paste(p,(29,20),p);im=im.resize((358,420));im.save(O+'fuda.png');json.dump([.56,420/640,-50/640],open(O+'fuda.json','w'))
# 箱の中の小さい課長
b=Image.open(O+'hako.png').convert('RGBA');B=json.load(open(O+'hako.json'));k=Image.open('/tmp/t/sp/kacho_c.png').convert('RGBA');k=k.crop(k.getbbox());k=k.crop((0,0,k.width,int(k.height*.72)));z=150/k.width;k=k.resize((150,int(k.height*z)),Image.LANCZOS);im=Image.new('RGBA',(b.width,b.height+120));im.paste(b,(0,120),b);slot_y=120+b.height-int((.1405+.08)*640*.97)+2;tmp=Image.new('RGBA',im.size);tmp.paste(k,((im.width-150)//2,slot_y-k.height+6),k);m=Image.new('L',im.size,0);dm=ImageDraw.Draw(m);dm.rectangle((0,0,im.width,slot_y),fill=255);dm.ellipse((im.width//2-46,slot_y-7,im.width//2+46,slot_y+7),fill=255);al=Image.fromarray(np.minimum(np.asarray(m),np.asarray(tmp.getchannel('A'))));tmp.putalpha(al);im.alpha_composite(tmp);im.save(O+'hakoko.png');json.dump([B[0],im.height/640,B[2]],open(O+'hakoko.json','w'))
# 窓の外: 幅2.2m 高さ2.9m ぶん
w,hh=560,484;yy,xx=np.mgrid[0:hh,0:w]/hh;lerp=lambda c0,c1,t:np.array(c0)*(1-t[...,None])+np.array(c1)*t[...,None]
n=lerp([10,14,34],[52,48,74],np.clip(yy,0,1)**1.5);L=np.zeros((hh,w,3))
for _ in range(150):
    x=rng.random()*w;y=hh*(.62+.36*rng.random());r=rng.uniform(5,17);c=np.array([[255,190,110],[255,225,180],[170,205,255],[255,110,90],[150,255,210]][rng.choice(5,p=[.42,.3,.15,.09,.04])]);d=np.hypot(xx*hh-x,yy*hh-y);L+=np.clip((r-d)/1.8,0,1)[...,None]*c*rng.uniform(.10,.5)
Image.fromarray((n+L).clip(0,255).astype('uint8')).save('/tmp/t/out/w_yoru.png')
t=np.clip(yy/.66,0,1);n=np.where((yy<.66)[...,None],lerp([86,150,205],[205,228,238],t),lerp([30,110,140],[96,190,190],np.clip((yy-.66)/.22,0,1)));n=np.where((yy>.9)[...,None],np.array([226,208,170]),n);g=rng.normal(0,1,(hh,w));g=np.asarray(Image.fromarray(g.astype('float32')).resize((w//8,hh*2),Image.BILINEAR).resize((w,hh),Image.BILINEAR));n=n+np.where((yy>.66)&(yy<.9),g*60,0)[...,None]
cl=rng.normal(0,1,(12,9)).astype('float32');cl=np.asarray(Image.fromarray(cl).resize((w,hh),Image.BICUBIC));n=n+(np.clip(cl-.2,0,1)*60*(yy<.55))[...,None];Image.fromarray(n.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(7)).save('/tmp/t/out/w_umi.png')
n=np.zeros((hh,w,3))+np.array([5,6,13]);nb=np.asarray(Image.fromarray(rng.normal(0,1,(9,7)).astype('float32')).resize((w,hh),Image.BICUBIC));n+=np.clip(nb,0,2)[...,None]*np.array([16,10,28])
for _ in range(520):
    x,y=rng.integers(1,w-1),rng.integers(1,hh-1);v=rng.random()**4*230+25;n[y,x]+=v
    if v>150:n[y-1:y+2,x]+=v*.3;n[y,x-1:x+2]+=v*.3
cx,cy,R=.50*w,.70*hh,.19*hh;X=(xx*hh-w*.62)/R;Y=(yy*hh-cy)/R;r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));li=np.clip(X*-.62+Y*-.45+Z*.64,0,1)
def fb(a,b_):
    o=0
    for k,f in((1,1),(.5,2),(.25,4),(.13,8)):o=o+k*np.asarray(Image.fromarray(rng.normal(0,1,(a*f,b_*f)).astype('float32')).resize((w,hh),Image.BICUBIC))
    return o
la=fb(9,7)>.45;cd=np.clip(fb(14,9)*.9+.0,0,1);e=np.where(la[...,None],np.array([70,98,48]),np.array([16,58,128]));e=e*(1-cd[...,None]*.85)+235*cd[...,None]*.85;e=e*(li[...,None]**.8*1.25+.02);al=np.clip((1-np.sqrt(r2))*R/1.5,0,1)[...,None];halo=np.clip(1-(np.sqrt(r2)-1)/.14,0,1)*(r2>1)*np.clip(X*-.6+Y*-.45+.5,0,1);n=n*(1-al)+e*al+halo[...,None]**2*np.array([60,120,220]);Image.fromarray(n.clip(0,255).astype('uint8')).save('/tmp/t/out/w_uchu.png')
