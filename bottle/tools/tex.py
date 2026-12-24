import numpy as np,os,math,random
from PIL import Image,ImageDraw,ImageFilter,ImageFont
from scipy import ndimage as nd
os.makedirs('/tmp/w/tex',exist_ok=True);N=1024;rg=np.random.default_rng(5)
yy,xx=np.mgrid[0:N,0:N]/N
def noise(beta,fx=1,fy=1,lo=0,seed=None):
    r=np.random.default_rng(seed) if seed is not None else rg;f=np.fft.fft2(r.standard_normal((N,N)));u=np.fft.fftfreq(N)*N;U,Vv=np.meshgrid(u*fx,u*fy);k=np.hypot(U,Vv);k[0,0]=1e9;f*=np.where(k<lo,0,k**-beta);n=np.fft.ifft2(f).real;return (n-n.mean())/n.std()
def warp(a,dx,dy):return nd.map_coordinates(a,[(yy+dy)*N%N,(xx+dx)*N%N],order=1,mode='wrap')
g=lambda a,s:nd.gaussian_filter(a,s,mode='wrap')
S=lambda a,lo,hi:(lambda t:t*t*(3-2*t))(np.clip((a-lo)/(hi-lo),0,1))
def save(n,c,h,r,k):
    c=np.clip(c,0,1);Image.fromarray((c*255).astype('u1')).save(f'/tmp/w/tex/{n}_c.png')
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;l=np.sqrt(dx*dx+dy*dy+1);nn=np.stack([-dx/l,dy/l,1/l],-1);Image.fromarray(((nn*.5+.5)*255).astype('u1')).save(f'/tmp/w/tex/{n}_n.png')
    Image.fromarray((np.clip(r,0,1)*255).astype('u1')).save(f'/tmp/w/tex/{n}_r.png')
def mixc(a,b,t):return np.array(a)*(1-t[...,None])+np.array(b)*t[...,None]
# wood, grain runs along v (height)
def wood(n,pore,ringk,light,dark,wear):
    big=noise(1.7,1,9);w=warp(big,noise(1.8)*.01,0*xx);ring=.5+.5*np.sin((xx*5+w*.17)*2*np.pi*ringk*0+w*ringk*2.4);ring=ring**1.6
    fib=noise(.7,1,34,6);fib2=noise(.35,1,60,40);po=S(noise(.45,1,26,30),1.5,2.4)*pore
    t=np.clip(.50*ring+.16*fib+.09*fib2+.10*noise(1.6)+.28,0,1);c=mixc(light,dark,t);c*=(1-.55*po)[...,None]
    st=S(noise(1.5),1.0,2.4);c*=(1-.25*st*wear)[...,None];sc=S(noise(.9,22,1,8),2.5,3.4)*wear;c=c*(1-.18*sc[...,None])+.18*sc[...,None]*.9
    h=-.5*po-.10*fib-.05*ring+.03*fib2-.3*sc;r=.42+.16*ring+.10*fib2*.4+.22*po+.10*st+.05*noise(1.2);save(n,c,h,r,2.2)
wood('wood',.8,1.5,(.86,.73,.60),(.46,.32,.23),.6);wood('oak',1.,2.0,(.90,.80,.66),(.52,.39,.28),1.3)
# old oil paint on boards: strokes, craze, chips down to wood
b=noise(.8,1,18,4);cr=noise(1.3);chip=S(noise(1.25,1,2.2,3)+.35*noise(.6,1,3),2.35,2.6);dirt=S(noise(1.5),.2,2.2)
c=mixc((.86,.87,.85),(.70,.70,.66),np.clip(.35+.18*b+.35*dirt,0,1));c=c*(1-chip[...,None])+mixc((.62,.48,.36),(.42,.30,.2),np.clip(.5+.3*b,0,1))*chip[...,None]
save('paint',c,.14*b+.16*g(rg.standard_normal((N,N)),2)*3-1.2*g(chip,1.),.46+.10*dirt+.05*b+.35*chip,2.0)
# metals
sm=S(noise(1.45),-.2,1.8);sc=np.clip(noise(.5,1,30,20),0,9)*.06+np.clip(noise(.5,26,1,20),0,9)*.05;sp=S(noise(.9,lo=12),1.8,2.8)
save('brass',mixc((1,.93,.80),(.62,.52,.40),np.clip(sm*.8+sp*.6,0,1)),-.2*sp+sc*.4,.24+.26*sm+.6*sc+.25*sp,1.)
save('iron',mixc((.9,.88,.86),(.55,.42,.34),np.clip(sm+sp,0,1)),.35*noise(1.0,lo=10)-.3*sp,.5+.25*sm,2)
# leather: cells
P=rg.random((2600,2))*N;from scipy.spatial import cKDTree
Q=np.concatenate([P+[i*N,j*N] for i in(-1,0,1) for j in(-1,0,1)]);d,_=cKDTree(Q).query(np.stack([yy*N,xx*N],-1).reshape(-1,2),k=2);e=(d[:,1]-d[:,0]).reshape(N,N);cell=S(e,0,7);wr=S(noise(1.3),.6,2.4)
save('leather',mixc((.62,.60,.58),(1,.97,.93),np.clip(.55*cell+.35+.12*noise(1.5)-.1,0,1))*(1+.25*wr[...,None]),.9*cell+.3*noise(1.2),.62-.18*cell+.10*noise(1.4)*.5+.1*wr,1.6)
def weave(n,k,rough,fz,am):
    a=np.sin(xx*2*np.pi*k);b=np.sin(yy*2*np.pi*k);wa=np.abs(np.sin(xx*np.pi*k));wb=np.abs(np.sin(yy*np.pi*k));chk=((np.floor(xx*k)+np.floor(yy*k))%2);h=np.where(chk>0,wa**.6*(.6+.4*wb),wb**.6*(.6+.4*wa));h=h+fz*noise(.4,lo=30)*.12;ir=noise(.6,1,40,2)*.05+noise(.6,40,1,2)*.05
    v=np.clip(.62+.33*h+ir+.05*noise(1.5),0,1.05);save(n,np.stack([v,v*.985,v*.96],-1),h,rough+0*xx+.05*noise(1.2),am)
weave('linen',96,.88,1,1.3);weave('wool',52,.95,3.2,1.7)
sp=S(noise(1.0,lo=14),.8,2);lp=S(noise(1.0,lo=10),1.3,2.4);c=mixc((.80,.62,.43),(.42,.27,.16),np.clip(sp*.9,0,1));c=c*(1-.3*lp[...,None])+.3*lp[...,None]*np.array((.95,.8,.6));save('cork',c+.03*noise(.6)[...,None],-.9*sp+.2*noise(.9),.9+0*xx,2)
u=(xx*3+yy*3)%1;h=np.sin(u*np.pi)**.7;fi=noise(.5,1,1,40);save('rope',mixc((.45,.36,.25),(1,.93,.8),np.clip(h*.8+.08*fi,0,1)),h*3+fi*.1,.95+0*xx,2)
# ---- the printed and written things
A=2048;im=Image.new('RGB',(A,A),(214,196,156));D=ImageDraw.Draw(im,'RGBA');rd=random.Random(3)
def F(s):
    return ImageFont.load_default(size=s)
def R4(x0,y0,x1,y1):return [int(v*A) for v in(x0,y0,x1,y1)]
def blob(cx,cy,r,k=80,s=0):
    ph=[rd.random()*6.28 for _ in range(7)];return [(cx+r*math.cos(a)*(1+sum(.26/(j+1)*math.sin((j+1)*a+ph[j]) for j in range(1,7))),cy+r*.8*math.sin(a)*(1+sum(.26/(j+1)*math.sin((j+1)*a+ph[j]) for j in range(1,7)))) for a in [6.2832*i/k for i in range(k)]]
x0,y0,x1,y1=R4(0,0,.5,.355);D.rectangle((x0,y0,x1,y1),fill=(206,190,150));
for i in range(0,1024,64):D.line((i,0,i,y1),fill=(110,85,50,80));
for i in range(0,730,64):D.line((0,i,x1,i),fill=(110,85,50,80))
for cx,cy in((300,480),(760,200)):
    for i in range(32):a=i*math.pi/16;D.line((cx,cy,cx+1400*math.cos(a),cy+1400*math.sin(a)),fill=(130,70,50,42))
for cx,cy,r in((180,170,120),(560,360,150),(860,520,130),(420,120,60),(900,110,70),(250,610,70)):
    p=blob(cx,cy,r)
    for w,al in((26,40),(16,60),(8,90)):D.line(p+[p[0]],fill=(90,110,110,al),width=w,joint='curve')
    D.polygon(p,fill=(186,158,102,255));D.line(p+[p[0]],fill=(74,50,28,255),width=3)
    for _ in range(int(r/7)):
        q,s=cx+(rd.random()-.5)*r,cy+(rd.random()-.5)*r*.8;D.line((q-9,s+6,q,s-8,q+9,s+6),fill=(80,56,32,200),width=2)
for i in range(130):
    q,s=rd.randrange(20,1000),rd.randrange(20,700);D.text((q,s),str(rd.randrange(3,48)),font=F(11),fill=(70,60,50,130))
pts=[(210,300),(330,420),(400,520),(560,560),(700,470),(742,330)]
for a,b in zip(pts,pts[1:]):
    for t in range(0,10,2):D.line((a[0]+(b[0]-a[0])*t/10,a[1]+(b[1]-a[1])*t/10,a[0]+(b[0]-a[0])*(t+1)/10,a[1]+(b[1]-a[1])*(t+1)/10),fill=(150,34,24,230),width=4)
D.ellipse((726,314,758,346),outline=(150,34,24,255),width=4)
for r in(76,70,48):D.ellipse((300-r,480-r,300+r,480+r),outline=(70,45,25,255),width=2)
for i in range(16):
    a=i*math.pi/8-math.pi/2;L=70 if i%4==0 else 52 if i%2==0 else 36;D.polygon([(300+L*math.cos(a),480+L*math.sin(a)),(300+9*math.cos(a+.8),480+9*math.sin(a+.8)),(300,480),(300+9*math.cos(a-.8),480+9*math.sin(a-.8))],fill=(120,40,28,235) if i%2==0 else (70,45,25,235))
D.rectangle((10,10,1012,716),outline=(70,45,25,255),width=5);D.rectangle((20,20,1002,706),outline=(70,45,25,255),width=2)
# painting of a ship under a moon
x0,y0,x1,y1=R4(.5,0,.82,.23);w,h=x1-x0,y1-y0;q=np.zeros((h,w,3));Y,Xx=np.mgrid[0:h,0:w];ho=.58*h;sk=np.clip(Y/ho,0,1)[...,None];q[:]=np.array((.10,.14,.17))*(1-sk)+np.array((.50,.46,.34))*sk;nz=nd.zoom(rg.standard_normal((h//40+2,w//40+2)),40,order=3)[:h,:w];q+=(.05*nz*(Y<ho))[...,None];r=np.hypot(Xx-w*.68,Y-h*.26);q+=np.exp(-r/90)[...,None]*np.array((.5,.45,.3));q[r<20]=(.98,.94,.78);sea=Y>=ho;wv=np.sin(Y*.55+3*np.sin(Xx*.03+Y*.05))*.5+nz*.3;q[sea]=np.array((.08,.13,.14))+.05*wv[sea][:,None];gl=np.exp(-((Xx-w*.68)/(20+(Y-ho)*.35))**2)*(wv>.1);q[sea]+=(gl[sea]*.5)[:,None]*np.array((1,.9,.6));im.paste(Image.fromarray((np.clip(q,0,1)*255).astype('u1')),(x0,y0))
sx,sy=x0+w*.36,y0+ho+10;D.polygon([(sx-80,sy-16),(sx+86,sy-22),(sx+64,sy+16),(sx-62,sy+16)],fill=(24,18,14,255))
for mx,mh in((-46,130),(4,165),(48,120)):
    D.line((sx+mx,sy-10,sx+mx,sy-mh),fill=(20,15,12,255),width=4)
    for k in range(3):
        t=sy-mh+14+k*mh*.27;ww=(20+k*8);D.polygon([(sx+mx-ww*.8,t),(sx+mx+ww*.8,t),(sx+mx+ww+4,t+mh*.23),(sx+mx-ww+6,t+mh*.23)],fill=(150-k*14,136-k*14,104-k*12,255))
# a drawing: a bottle with a room in it
x0,y0,x1,y1=R4(.82,0,1,.24);D.rectangle((x0,y0,x1,y1),fill=(200,184,146));cx=(x0+x1)//2;ink=(58,40,26,255);bt=y1-70
D.line([(cx-110,bt-10),(cx-110,bt-190),(cx-96,bt-226),(cx-40,bt-262),(cx-30,bt-290),(cx-30,bt-330)],fill=ink,width=4,joint='curve');D.line([(cx+110,bt-10),(cx+110,bt-190),(cx+96,bt-226),(cx+40,bt-262),(cx+30,bt-290),(cx+30,bt-330)],fill=ink,width=4,joint='curve');D.line((cx-110,bt-10,cx-100,bt,cx+100,bt,cx+110,bt-10),fill=ink,width=4);D.rectangle((cx-26,bt-352,cx+26,bt-318),fill=(140,100,60,255),outline=ink,width=3)
D.rectangle((cx-74,bt-170,cx+74,bt-16),outline=ink,width=3);D.rectangle((cx-44,bt-140,cx+44,bt-40),outline=ink,width=2)
for a,b in((-1,-1),(1,-1),(-1,1),(1,1)):D.line((cx+a*74,bt-93+b*77,cx+a*44,bt-90+b*50),fill=ink,width=2)
D.ellipse((cx-10,bt-94,cx+10,bt-74),outline=ink,width=2);D.line((cx,bt-74,cx,bt-44),fill=ink,width=3);D.rectangle((cx+4,bt-70,cx+14,bt-54),outline=ink,width=2)
for i in range(26):D.line((cx-120+i*9,bt+6,cx-132+i*9,bt+20),fill=(58,40,26,120),width=1)
# rug
x0,y0,x1,y1=R4(0,.355,.5,.5);D.rectangle((x0,y0,x1,y1),fill=(94,26,24))
for k,cc in((14,(170,140,92)),(24,(28,42,54)),(48,(170,140,92)),(56,(94,26,24))):D.rectangle((x0+k,y0+k,x1-k,y1-k),fill=cc)
for i in range(x0+60,x1-50,34):
    for yb in(y0+36,y1-36):D.polygon([(i-9,yb),(i,yb-8),(i+9,yb),(i,yb+8)],fill=(180,150,100,255))
for i in range(5):
    cx=x0+140+i*186;cy=(y0+y1)//2
    for r,cc in((78,(28,42,54)),(62,(176,146,98)),(48,(94,26,24)),(28,(176,146,98)),(14,(28,42,54))):D.polygon([(cx-r,cy),(cx,cy-r),(cx+r,cy),(cx,cy+r)],fill=cc)
a=np.asarray(im).astype('f4').copy();q=a[y0:y1,x0:x1];tx=np.add.outer(np.sin(np.arange(q.shape[0])*1.9),np.sin(np.arange(q.shape[1])*1.9));q*=(1+.09*tx+.10*nd.gaussian_filter(rg.standard_normal(q.shape[:2]),1.4)*2)[...,None];im=Image.fromarray(np.clip(a,0,255).astype('u1'));D=ImageDraw.Draw(im,'RGBA')
def scribble(x,y,w,s,al=205):
    X_=x;ph=rd.random()*9
    while X_<x+w:
        L=rd.randrange(int(s*1.4),int(s*5));P=[]
        for i in range(0,L,2):
            t=(X_+i)*.9/s*3+ph;P.append((X_+i+s*.12*math.cos(t),y+s*.30*math.sin(t)*(1.8 if rd.random()<.07 else 1)+rd.random()*.7))
        if X_+L<x+w and len(P)>1:D.line(P,fill=(40,30,34,al),width=2,joint='curve')
        X_+=L+int(s*.8)
for (a0,b0,a1,b1) in((0,.5,.25,.86),(.25,.5,.5,.86)):
    x0,y0,x1,y1=R4(a0,b0,a1,b1);D.rectangle((x0,y0,x1,y1),fill=(216,202,168))
    for k in range(17):scribble(x0+46,y0+80+k*36,410-(rd.randrange(200) if k%6==5 else 0),15)
x0,y0,x1,y1=R4(.5,.5,1,.86);D.rectangle((x0,y0,x1,y1),fill=(218,205,172))
for pg in(0,1):
    ox=x0+pg*512
    for k in range(18):
        y=y0+88+k*34;D.line((ox+40,y+10,ox+476,y+10),fill=(90,110,130,60))
        if pg==0 or k<6 or k>15:scribble(ox+46,y,420,14)
ox=x0+512+256;oy=y0+470
D.ellipse((ox-70,oy-30,ox+70,oy+90),outline=(40,30,34,220),width=3);D.rectangle((ox-20,oy-86,ox+20,oy-28),outline=(40,30,34,220),width=3);D.line((ox-150,oy-120,ox-24,oy-70),fill=(40,30,34,220),width=3);D.rectangle((ox-34,oy+10,ox+34,oy+64),outline=(40,30,34,220),width=2)
D.line((x0+512,y0,x0+512,y1),fill=(60,40,20,150),width=4)
# dials
for k,(a0,b0) in enumerate(((0,.86),(.14,.86))):
    x0,y0=int(a0*A),int(b0*A);r=143;cx,cy=x0+r,y0+r;D.rectangle((x0,y0,x0+286,y0+286),fill=(226,218,196))
    for i in range(60 if k==0 else 41):
        a=i*math.pi/30 if k==0 else math.radians(130+i*7);L=20 if i%5==0 else 9;D.line((cx+122*math.cos(a),cy+122*math.sin(a),cx+(122-L)*math.cos(a),cy+(122-L)*math.sin(a)),fill=(24,20,18,255),width=5 if i%5==0 else 2)
    if k==0:
        for i,t in enumerate('XII I II III IIII V VI VII VIII IX X XI'.split()):a=i*math.pi/6-math.pi/2;D.text((cx+86*math.cos(a),cy+86*math.sin(a)),t,font=F(24),fill=(24,20,18,255),anchor='mm')
        for a,L,w in((-math.pi/2+.35,60,9),(-math.pi/2+4.1,92,6)):D.line((cx,cy,cx+L*math.cos(a),cy+L*math.sin(a)),fill=(20,18,24,255),width=w)
    else:D.line((cx-20,cy+30,cx+60,cy-80),fill=(20,18,24,255),width=6);D.text((cx,cy+60),'STORM  RAIN  FAIR',font=F(14),fill=(24,20,18,255),anchor='mm')
    D.ellipse((cx-9,cy-9,cx+9,cy+9),fill=(150,120,60,255))
a=np.asarray(im).astype('f4');n=nd.zoom(noise(1.6),2,order=1);f=noise(.8);f=nd.zoom(f,2,order=1);a=a*(1-.10*np.clip(n,-1,2.5)*.6+.035*f)[...,None]*np.array((1,.985,.95));Image.fromarray(np.clip(a,0,255).astype('u1')).save('/tmp/w/tex/print_c.png')
