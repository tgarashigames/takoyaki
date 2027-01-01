"""畳の絵を焼く。 1枚=90x180cm の色と、い草の目。 python tatami.py"""
import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(3); W,H=512,1024 # 90 x 180cm、目は横に走る
y,x=np.mgrid[0:H,0:W].astype(np.float32); cy=y/H*180; cx=x/W*90
def nz(sx,sy,w=W,h=H):
    a=rng.random((max(2,int(h/sy)),max(2,int(w/sx)))).astype(np.float32); return np.asarray(Image.fromarray((a*255).astype(np.uint8)).resize((w,h),Image.BICUBIC),np.float32)/255-.5
base=np.array([.60,.545,.335]); g=np.array([.50,.525,.33]); c=np.ones((H,W,3))*base
c=c+(g-base)*np.clip(nz(200,300)+.5,0,1)[...,None]*.5
v=1+.11*nz(60,1.5)+.09*nz(12,1)+.10*nz(90,60)+.05*nz(3,1); c*=v[...,None]
r=np.abs(np.mod(cy,1.45)/1.45-.5)*2; c*=(1-.16*np.clip((r-.55)/.45,0,1)**2)[...,None]           # 目のみぞ
c*=(1-.035*(np.abs(np.mod(cx,1.5)/1.5-.5)*2>.8))[...,None]
b=np.minimum(cx,90-cx)<2.8; t=.5+.5*np.sin(cy*6.0)*np.sin(cx*9); hc=np.array([.115,.135,.115])*(1+.25*t[...,None]+.3*nz(2,2)[...,None]); c=np.where(b[...,None],hc,c)
e=np.exp(-np.maximum(np.minimum(cx,90-cx)-2.8,0)/.5)*(~b); c*=(1-.35*e)[...,None]; c*=(1-.7*np.exp(-np.minimum(np.minimum(cx,90-cx),np.minimum(cy,180-cy))/.18))[...,None]
Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).save('../img/tatami.webp',quality=82,method=6); print(c.mean((0,1)))
