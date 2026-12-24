import numpy as np,os,json,gzip,struct
from PIL import Image
from scipy import ndimage as nd
O='/home/user/takoyaki/bottle/tex/';T='/tmp/w/tex/';A='/tmp/w/n/ara3d-data/package/assets/textures/';K={}
def web(a,n,q=88):
    if n.startswith('lm_'):a=a+(np.random.default_rng(1).random(a.shape)-.5)/255
    Image.fromarray(np.clip(a*255+.5,0,255).astype('u1')).save(O+n+'.webp',quality=q,method=6)
def soft(a):# noise is finer than light: a small blur inside islands only
    m=(a.sum(-1)>1e-6).astype('f4');w=nd.gaussian_filter(m,1.1);b=np.stack([nd.gaussian_filter(a[...,c]*m,1.1) for c in range(3)],-1)/np.maximum(w,1e-3)[...,None]
    d=np.abs(b-a).mean(-1)/(b.mean(-1)+1e-3);k=np.clip((.9-d)/.4,0,1)[...,None];r=np.where(m[...,None]>0,b*k+a*(1-k),0)
    i=nd.distance_transform_edt(m==0,return_distances=False,return_indices=True);return r[i[0],i[1]]
L={}
for w in('lamp','candle'):
    s=np.load(f'/tmp/w/lm_{w}_static.npy') if os.path.exists(f'/tmp/w/lm_{w}_static.npy') else np.zeros((2048,2048,3),'f4')+.02
    m=np.load(f'/tmp/w/lm_{w}_mov.npy');o=np.load(f'/tmp/w/lm_{w}_lampobj.npy');m=np.where(o.sum(-1,keepdims=True)>0,o,m);L[w]=(soft(s),soft(m))
for w,k in(('lamp','LL'),('candle','LC')):
    hi=.4 if w=='lamp' else .5;K[k]=hi
    for a,n in zip(L[w],('static','mov')):print(w,n,a.mean(),np.percentile(a,[50,90,99,99.9]));web(np.sqrt(np.clip(a[::-1]/hi,0,1)),f'lm_{n}_{w}',90)
sh={}
for w,k in(('lamp','EL'),('candle','EC')):
    p=np.load(f'/tmp/w/pano_{w}.npy');h,wd=p.shape[:2];K[k]=6.;web(np.sqrt(np.clip(p[::-1]/6,0,1)),f'env_{w}',90)
    v=(np.arange(h)+.5)/h;u=(np.arange(wd)+.5)/wd;th=(v-.5)*np.pi;ph=(u-.5)*2*np.pi;Y=np.sin(th)[:,None]*np.ones(wd);X=np.cos(th)[:,None]*np.sin(ph);Z=-np.cos(th)[:,None]*np.cos(ph);dw=np.cos(th)[:,None]*(np.pi/h)*(2*np.pi/wd)*np.ones(wd)
    q=np.clip(p,0,6 if w=='lamp' else 3);bs=[.282095+0*X,.488603*Y,.488603*Z,.488603*X,1.092548*X*Y,1.092548*Y*Z,.315392*(3*Z*Z-1),1.092548*X*Z,.546274*(X*X-Y*Y)];co=[1]+[2/3]*3+[1/4]*5
    sh[w]=[[float((q[...,c]*b*dw).sum()*z) for c in range(3)] for b,z in zip(bs,co)];print(w,'sh0',sh[w][0])
def rs(f,s,m='RGB'):return np.asarray(Image.open(f).convert(m).resize((s,s),Image.LANCZOS)).astype('f4')/255
for n in('wood','oak','paint','brass','iron','leather','linen','wool','cork','rope'):
    z=1024 if n in('wood','oak','paint','leather') else 512;web(rs(T+n+'_c.png',z),n+'_c',84);q=rs(T+n+'_n.png',z);q[...,2]=rs(T+n+'_r.png',z,'L');web(q,n+'_n',84)
web(rs(T+'print_c.png',2048),'print_c',84)
web(rs(A+'skin_young_asian_male.jpg',2048),'skin_c',86);web(rs(A+'outfit_male_casualsuit01.jpg',1024),'outfit_c',84);q=rs(A+'outfit_male_casualsuit01_normal.jpg',1024);q[...,2]=1;web(q,'outfit_n',84)
web(rs(A+'outfit_shoes04.jpg',512),'shoes_c',84);q=rs(A+'outfit_shoes04_normal.jpg',512);q[...,2]=1;web(q,'shoes_n',84)
def bleed(f,s):
    a=rs(f,s,'RGBA');m=a[...,3]>.02;i=nd.distance_transform_edt(~m,return_distances=False,return_indices=True);a[...,:3]=a[...,:3][i[0],i[1]];return a
web(bleed(A+'hair_short01.png',1024),'hair_c',84);web(bleed(A+'eyebrows_eyebrow001.png',256),'brows_c',84);web(bleed(A+'eyelashes_eyelashes01.png',256),'lashes_c',84);web(bleed(A+'eyes_darkbrown.png',512),'eyes_c',88)
I=lambda P:P/(4*np.pi**2);K['KL']=I(75);K['KC']=I(4.5)
f='/home/user/takoyaki/bottle/room.bin';b=gzip.decompress(open(f,'rb').read());n=struct.unpack('<I',b[:4])[0];h=json.loads(b[4:4+n]);h['k']=K;h['sh']=sh;j=json.dumps(h,separators=(',',':')).encode();j+=b' '*((-len(j))%4);open(f,'wb').write(gzip.compress(struct.pack('<I',len(j))+j+b[4+n:],9));print(K,os.path.getsize(f),sum(os.path.getsize(O+x) for x in os.listdir(O)))
