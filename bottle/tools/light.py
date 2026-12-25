"""After finalize.py and lod.mjs: quieter light maps and smaller pictures.
A stray bright sample in a dark corner turns into a coloured dot once the room is exposed; it is taken out here."""
import numpy as np,sys,os
from PIL import Image
from scipy import ndimage as nd
O=sys.argv[1] if len(sys.argv)>1 else '/home/user/takoyaki/bottle/tex/'
def quiet(a):
    m=a.sum(-1)>1e-6;i=nd.distance_transform_edt(~m,return_distances=False,return_indices=True);a=a[i[0],i[1]]
    med=np.stack([nd.median_filter(a[...,c],5) for c in range(3)],-1);y=a.mean(-1,keepdims=True);ym=med.mean(-1,keepdims=True)
    a=np.where(y>ym*1.35+.0006,med,a)
    # in the dark, colour is mostly noise: take it from a wide neighbourhood, keep the brightness
    w=np.stack([nd.gaussian_filter(a[...,c],7) for c in range(3)],-1);b=np.stack([nd.gaussian_filter(a[...,c],1.3) for c in range(3)],-1)
    hue=w/np.maximum(w.mean(-1,keepdims=True),1e-5);k=np.clip(1-b.mean(-1,keepdims=True)/.03,0,1)
    return b*(1-k)+hue*b.mean(-1,keepdims=True)*k
for w,hi in(('lamp',.4),('candle',.5)):
    s=np.load(f'/tmp/w/lm_{w}_static.npy');m=np.load(f'/tmp/w/lm_{w}_mov.npy');o=np.load(f'/tmp/w/lm_{w}_lampobj.npy');m=np.where(o.sum(-1,keepdims=True)>0,o,m)
    for a,n in((s,'static'),(m,'mov')):
        a=quiet(a.astype('f4'));h=a.shape[0]//2
        if n=='static':a=a[:h*2,:h*2].reshape(h,2,h,2,3).mean((1,3))
        q=np.sqrt(np.clip(a[::-1]/hi,0,1));Image.fromarray(np.clip(q*255+.5,0,255).astype('u1')).save(O+f'lm_{n}_{w}.webp',quality=93,method=6)
for n,z in dict(paint_n=512,oak_n=512,leather_n=512,leather_c=512,hair_c=512,outfit_c=512,outfit_n=512,skin_c=1024,wood_n=512).items():
    im=Image.open(O+n+'.webp')
    if im.width>z:im.resize((z,z),Image.LANCZOS).save(O+n+'.webp',quality=86,method=6)
