# tileable surfaces: colour is a grey multiplier except where a pattern needs hue; normal.xy + roughness in b
import numpy as np;from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as nd
import os;O='/tmp/w/out/tex/';os.makedirs(O,exist_ok=True);rng=np.random.default_rng(5)
def noise(s,b,x=1,y=1):
    f=np.fft.fftfreq(s)*s;k=np.sqrt((f[None]*x)**2+(f[:,None]*y)**2);k[0,0]=1;a=np.fft.ifft2(np.fft.fft2(rng.standard_normal((s,s)))*np.where(k<1,0,k**-b)).real;a-=a.mean();return a/a.std()
def save(n,c,h,k,r,s=None,q=82):
    if c is not None:Image.fromarray(np.clip(c*255+.5,0,255).astype('u1')).save(O+n+'_c.webp',quality=q,method=6)
    if h is not None:
        gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;l=np.sqrt(gx*gx+gy*gy+1);z=np.stack([-gx/l*.5+.5,gy/l*.5+.5,np.clip(r,0,1)],-1);Image.fromarray(np.clip(z*255+.5,0,255).astype('u1')).save(O+n+'_n.webp',quality=86,method=6)
g3=lambda a,c=(1,1,1):np.clip(a,0,1)[...,None]*np.array(c)
S=512
# floor: speckled lino, worn
sp=nd.gaussian_filter(rng.random((S,S)),.7,mode='wrap');sp=(sp-sp.mean())/sp.std();n1=noise(S,1.6);c=.62+.05*n1+.12*(sp>1.5)-.14*(sp<-1.6);scr=nd.gaussian_filter(np.maximum(noise(S,.6,1,6),2.2)-2.2,.6);save('floor',g3(c+scr*.05,(1,1,.97)),nd.gaussian_filter(sp,.8)*.3+n1*.4,.25,.50+.10*n1-.05*scr)
# melamine wall
n1=noise(S,1.9);n2=noise(S,.5);save('wall',g3(.93+.022*n1+.006*n2),n2*.12+n1*.5,.16,.42+.05*n1)
# steel: drawn lengthwise
b=noise(S,.35,1,14);n1=noise(S,1.8);save('steel',g3(.88+.03*b+.03*n1),b*.25,.18,.34+.05*b+.06*n1)
# seat plush: pile and a small woven figure
y,x=np.mgrid[0:S,0:S]/S;p=8;u=(x*p)%1-.5;v=(y*p+((x*p)//1%2)*.5)%1-.5;d=np.abs(u)+np.abs(v);fig=np.clip((.17-d)*30,0,1)*.9+np.clip((.035-np.abs(d-.27))*40,0,1)*.45;pile=nd.gaussian_filter(rng.standard_normal((S,S)),.8,mode='wrap');pile/=pile.std();n1=noise(S,1.7)
base=np.array([.055,.20,.125]);hi=np.array([.23,.38,.20]);c=(base+(hi-base)*fig[...,None])*(1+.16*pile+.10*n1)[...,None];save('seat',np.clip(c,0,1)**(1/2.2),pile*.8+fig*.6+n1*.4,.5,.95+0*x)
# wool cloth for the coat, twill; and a rib knit for the scarf
S=256;y,x=np.mgrid[0:S,0:S]/S;tw=np.sin((x+y)*2*np.pi*48)*.5+.5;f=nd.gaussian_filter(rng.standard_normal((S,S)),.7,mode='wrap');f/=f.std();n1=noise(S,1.5);save('wool',g3(.74+.10*tw+.07*f+.04*n1),tw*.8+f*.5,.5,.9+0*x)
S=512;y,x=np.mgrid[0:S,0:S]/S;cx=(x*14)%1-.5;sg=np.where(cx>0,1,-1);v=(y*22+np.abs(cx)*1.1*1)%1;h=np.exp(-((np.abs(cx)-.24)/.15)**2)*(0.55+.45*np.sin(v*2*np.pi));f=nd.gaussian_filter(rng.standard_normal((S,S)),.8,mode='wrap');f/=f.std();save('knit',g3(.50+.45*h+.05*f),h*3+f*.25,.9,.95+0*x)
# leather for the bag
S=512;q=rng.random((900,2))*S;yy,xx=np.mgrid[0:S,0:S];from scipy.spatial import cKDTree
Q=np.concatenate([q+[i*S,j*S] for i in(-1,0,1) for j in(-1,0,1)]);d,_=cKDTree(Q).query(np.stack([yy.ravel(),xx.ravel()],1),k=2);cr=np.clip((d[:,1]-d[:,0]).reshape(S,S)/5,0,1);n1=noise(S,1.6);save('leather',g3(.70+.16*cr+.07*n1),cr*1.2+n1*.2,.7,.55-.10*cr+.05*n1)
# glass: smears, wiped arcs, a few prints. Drawn additively, so black is clean
S=1024;n1=noise(S,1.5);n2=noise(S,1.1,1,5);a=np.clip(.05+.035*n1+.03*np.maximum(n2,0),0,1);yy,xx=np.mgrid[0:S,0:S]/S
for cx,cy,r in((.3,1.1,.75),(.75,1.15,.8)):
    dd=np.hypot(xx-cx,yy-cy);a+=.05*np.clip(1-np.abs(dd-r)/.02,0,1)+.02*np.sin(dd*420)*np.clip(1-np.abs(dd-r+.1)/.1,0,1)
for i in range(26):
    cx,cy=rng.random(2)*[1,.7]+[0,.2];an=rng.random()*3;ux=(xx-cx)*np.cos(an)+(yy-cy)*np.sin(an);uy=-(xx-cx)*np.sin(an)+(yy-cy)*np.cos(an);e=(ux/.0062)**2+(uy/.009)**2;a+=np.where(e<1,.10*(.5+.5*np.sin(np.hypot(ux,uy-.004)*7000)),0)
Image.fromarray(np.clip(a*255,0,255).astype('u1')).save(O+'glass.webp',quality=80,method=6)
# printed things: one atlas 2048, 4 columns x 8 rows (cells 512x256)
F='/mnt/project-files/shorts/tool/dela.ttf';I=Image.new('RGB',(2048,2048),'#d8d6cc');D=ImageDraw.Draw(I)
import glob;cand=glob.glob('/usr/share/fonts/**/*.[ot]t[fc]',recursive=True);jp=[f for f in cand if any(k in f for k in('CJK','ipa','takao','noto-cjk','Gothic','Mincho'))];print(jp[:12])
font=lambda s,f=None:ImageFont.truetype(f or (jp[0] if jp else F),s)
def at(c,r,w=1,h=1):return(c*512,r*256,(c+w)*512,(r+h)*256)
def put(b,bg,L,rule=None):
    D.rectangle(b,fill=bg)
    for t,x,y,s,col,f in L:D.text((b[0]+x,b[1]+y),t,font=font(s,f),fill=col,anchor='mm')
    if rule:D.rectangle((b[0]+18,b[1]+18,b[2]-18,b[3]-18),outline=rule,width=4)
put(at(0,0,2),'#173a5c',[('眠っているあいだに、着いている。',512,104,58,'#f2efe4',None),('夜の寝具　ふとんの月野',512,190,34,'#9fc3dc',None)])
put(at(2,0,2),'#e9e2cf',[('忘れ物は、ありませんか。',512,104,66,'#7a1f24',F),('窓の中も、ご確認ください',512,190,34,'#44403a',None)],'#7a1f24')
put(at(0,1,2),'#cfa63a',[('終点まで、ゆっくり。',512,104,70,'#2b2118',F),('環状線　深夜の旅',512,190,34,'#4a3a20',None)])
put(at(0,2,2),'#1d2326',[('つぎは　　終点　　終点',512,128,72,'#ffb347',None)])
put(at(2,2,2),'#f0eee6',[('窓に　ふれないで　ください',512,96,56,'#222',None),('DO NOT TOUCH THE WINDOW',512,176,34,'#555',None)],'#c23')
def tall(c,bg,T,s,col,sub,sc,f=None):
    b=at(c,4,1,4);D.rectangle(b,fill=bg)
    for i,ch in enumerate(T):D.text((b[0]+256,b[1]+110+i*(s+14)),ch,font=font(s,f),fill=col,anchor='mm')
    D.text((b[0]+256,b[1]+950),sub,font=font(34),fill=sc,anchor='mm')
tall(0,'#efe9dc','となりの席','128' and 128,'#23405a','路線案内','#666');tall(1,'#7c1f28','鏡の町へ',170,'#f6e7c8','冬の一泊きっぷ','#f0c987',F);tall(2,'#22463c','もう一人',170,'#efe6cf','募集中。夜だけの仕事','#b9d2bd',F)
I.save(O+'print_c.webp',quality=84,method=6)
