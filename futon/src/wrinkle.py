"""しわの絵（くり返し）を焼く。布を平らなまま縮めたときの折れ方を計算する。 python wrinkle.py"""
import numpy as np
from PIL import Image
N=256; Lx=130.; rng=np.random.default_rng(5)
k=2*np.pi*np.fft.fftfreq(N,Lx/N); KX,KY=np.meshgrid(k,k); K2=KX**2+KY**2; K2i=np.where(K2>0,1/np.maximum(K2,1e-9),0)
F=np.fft.fft2; I=lambda a:np.fft.ifft2(a).real
def noise(l0,l1):
    a=F(rng.standard_normal((N,N))); q=np.sqrt(K2); a*=np.exp(-(q*l0/2/np.pi)**2)*(1-np.exp(-(q*l1/2/np.pi)**2)); r=I(a); return r/r.std()
Y=60.; kap=.10; S=.75
K0=noise(5,34)*.0105+noise(11,60)*.0052
h=noise(5,30)*.12; C=4.
for it in range(3000):
    H=F(h); hx,hy=I(1j*KX*H),I(1j*KY*H); hxx,hyy,hxy=I(-KX*KX*H),I(-KY*KY*H),I(-KX*KY*H)
    chi=Y*F(-(hxx*hyy-hxy**2)+K0)*K2i**2
    sxx,syy,sxy=I(-KY*KY*chi),I(-KX*KX*chi),I(KX*KY*chi)
    a=Y*.5*np.array([(hx*hx).mean(),(hy*hy).mean()]); c=S*(1 if it<2200 else .8)
    sxx=np.clip(sxx+a[0]-c,-9,30); syy=np.clip(syy+a[1]-c,-9,30)
    f=1j*KX*F(sxx*hx+sxy*hy)+1j*KY*F(sxy*hx+syy*hy)
    H=H+.35*(f-kap*K2**2*H)/(kap*K2**2+C*K2+.02); H[0,0]=0; h=I(H)
    if it%1000==0: print(it,h.std(),np.abs(hx).std(),flush=True)
H=F(h); hx,hy=I(1j*KX*H),I(1j*KY*H); print('slope',hx.std(),np.abs(hx).max())
s=1/.55; e=lambda a:np.clip(a*s*127+128,0,255).astype(np.uint8)
hh=(h-h.min())/(h.max()-h.min()); np.save('/tmp/h.npy',h)
Image.fromarray(np.dstack([e(hx),e(hy),(hh*255).astype(np.uint8)])).save('../img/wrinkle.webp',quality=88,method=6)
n=np.dstack([-hx,-hy,np.ones_like(hx)]);n/=np.linalg.norm(n,axis=2,keepdims=True); L=np.array([-.5,-.6,.62]);Image.fromarray((np.clip(n@L/np.linalg.norm(L),0,1)*255).astype(np.uint8)).save('/tmp/w.png')
