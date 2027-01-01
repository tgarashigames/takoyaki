"""tsugi.py で焼いた、いちばん下の場面（t=401.95 から 486.33）を、いまの img/ につなぐ。 python tsugi_pack.py EXRのフォルダ img
EXR は f_{sky,am,pm,lamp}（倍率1）、w_{同じ}（.25）、h（.25）。数字の決まりは pack.py と同じ。img の大きさを見て、もうつないであれば、そこだけを入れかえる"""
import bpy, sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d
I, O = sys.argv[1:3]; rng = np.random.default_rng(0); MX = dict(sky=.6, am=5., pm=4., lamp=1.2); USU = dict(sky=.66, am=.42, pm=.62, lamp=.66); AK = dict(sky=.92, am=.46, pm=.85, lamp=.92); Y0 = 5488
def ex(n):
    im = bpy.data.images.load(f'{I}/{n}.exr'); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1, :, :3].copy()
old = lambda n: np.asarray(Image.open(f'{O}/{n}.webp').convert('RGB')).astype(np.float32)/255
def q(x, m): return Image.fromarray((np.sqrt(np.clip(x/m, 0, 1))*255+rng.random(x.shape)*.999).clip(0, 255).astype(np.uint8))
def below(n, new, q_): a = Image.open(f'{O}/{n}.webp').convert('RGB'); k = round(Y0*a.width/2048); o = Image.new('RGB', (a.width, k+new.height)); o.paste(a.crop((0, 0, a.width, k)), (0, 0)); o.paste(new, (0, k)); o.save(f'{O}/{n}.webp', quality=q_, method=6)
L = {}
for k, m in MX.items():
    a = ex('f_'+k); t = 401.95+np.arange(len(a))*150/2048; a = a*np.where(t < 405.2, USU[k], AK[k])[:, None, None]
    e = old('w_'+k+'_b')[-14:].mean(0)**2*m; f = a[:14].mean(0); sm = lambda x: gaussian_filter1d(x, 24, axis=0, mode='nearest'); g = (sm(e)+2e-3)/(sm(f)+2e-3); w = (np.clip((405.0-t)/3., 0, 1)**1.)[:, None, None]; w = np.where(t[:, None, None] < 405.2, w*w*(3-2*w), 0); print(k, 'つなぎ目の比', g.mean(0).round(2)); a = a*(1+(g[None]-1)*w); L[k] = a
    im = q(a, m); c = round(im.width*38/150); im.save(f'{O}/w_{k}_c.webp', quality=88, method=6); im.crop((im.width//2-c, 0, im.width//2+c, im.height)).save(f'{O}/m_{k}_c.webp', quality=88, method=6); below('l_'+k, q(ex('w_'+k), m), 78)
below('height', Image.fromarray((ex('h')*255+.5).clip(0, 255).astype(np.uint8)), 95)
def tm(x): x = x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); return Image.fromarray((x.clip(0, 1)**(1/2.2)*255).astype(np.uint8))
for n, x in (('day', 1.5*(1.5*L['sky']+.55*L['am'])), ('night', 2.1*L['lamp'])): im = tm(x); below(n, im.resize((1024, 576), Image.LANCZOS), 78); below(n+'_s', im.resize((96, 54), Image.LANCZOS), 60)
