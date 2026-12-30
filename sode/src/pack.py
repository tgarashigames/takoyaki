"""焼いた画像と形を、ページで読む形にまとめる。 python pack.py 作業フォルダ 出力先"""
import bpy, sys, json, base64, numpy as np
from PIL import Image
W, O = sys.argv[1], sys.argv[2]; rng = np.random.default_rng(0)
def exr(f):
    im = bpy.data.images.load(W+'/'+f); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1][..., :3]
enc = lambda a, mx: ((np.sqrt(np.clip(a/mx, 0, 1))*255+rng.random(a.shape)).clip(0, 255)).astype(np.uint8)
Image.fromarray(enc(exr('bg.exr'), 2.)).save(O+'/bg.webp', quality=93, method=6)
p = exr('pos.exr')-100; lo, sz = np.array([-32, -52, -16.]), np.array([64, 90, 32.]); Image.fromarray((((p-lo)/sz).clip(0, 1)*255).round().astype(np.uint8)).save(O+'/pos.png', optimize=True)
e = exr('env.exr'); H, Wd = e.shape[:2]; Image.fromarray(enc(e, 16)).resize((256, 128), Image.LANCZOS).save(O+'/env.webp', quality=92, method=6)
th = (np.arange(H)+.5)/H*np.pi; ph = ((np.arange(Wd)+.5)/Wd-.5)*2*np.pi; z = np.cos(th)[:, None]*np.ones(Wd); x = np.sin(th)[:, None]*np.sin(ph); y = np.sin(th)[:, None]*np.cos(ph); dw = np.sin(th)[:, None]*(np.pi/H)*(2*np.pi/Wd); meta = {}
win = (x < -.5) & (e[..., 2] > 6); d = np.array([(q*win*dw*e[..., 2]).sum() for q in (x, y, z)]); d /= np.linalg.norm(d); meta['key'] = d.round(4).tolist(); meta['kc'] = [round(float((e[..., c]*win*dw).sum()/np.pi), 4) for c in range(3)]; print('key', meta['key'], meta['kc'])
e = np.where(win[..., None], 0, e); Y = [.282095*np.ones_like(x), .488603*y, .488603*z, .488603*x, 1.092548*x*y, 1.092548*y*z, .315392*(3*z*z-1), 1.092548*x*z, .546274*(x*x-y*y)]; A = [1, 2/3, 2/3, 2/3, .25, .25, .25, .25, .25]
meta['sh'] = [round(float((e[..., c]*b*dw).sum()*k), 5) for b, k in zip(Y, A) for c in range(3)]; print('amb', np.array(meta['sh'][:3])*.282)
blob = bytearray(); meta['b'] = {}
def add(k, a, t):
    while len(blob) % 4: blob.append(0)
    a = np.ascontiguousarray(a.astype(t)); meta['b'][k] = [len(blob), int(a.size), t[-2:]]; blob.extend(a.tobytes())
d = np.load(W+'/arm.npz')
for k in 'ab': add('p'+k, np.concatenate([d['p'+k]*1000, d['ao'+k][:, None]*1000], 1).round(), '<i2'); add('n'+k, np.concatenate([d['n'+k]*127, 0*d['ao'+k][:, None]], 1).round(), 'i1')
add('c', np.stack([d['nail'].clip(0, 2)*127, d['kn'].clip(0, 1)*255], 1).round(), 'u1'); add('t', d['t'], '<u2')
s = np.load(W+'/sleeve.npz'); add('s', np.concatenate([s['p']*400, s['ao'][..., None]*400], 2).round(), '<i2'); meta.update(ms=s['ms'].round(3).tolist(), na=int(s['na']), cs=s['c'].round(4).tolist())
meta['bin'] = base64.b64encode(bytes(blob)).decode(); open(O+'/shape.json', 'w').write(json.dumps(meta, separators=(',', ':'))); print('shape', len(blob))
# くり返し使う模様。布と泡。rg=でこぼこの向き、b=むら
N = 256
def nrm(h, k): dx = (np.roll(h, -1, 1)-np.roll(h, 1, 1))*k; dy = (np.roll(h, -1, 0)-np.roll(h, 1, 0))*k; l = np.sqrt(dx*dx+dy*dy+1); return -dx/l, -dy/l
def blur(a, sx, sy=None): sy = sy or sx; f = np.exp(-2*np.pi**2*((np.fft.fftfreq(N)[:, None]*sy)**2+(np.fft.rfftfreq(N)[None]*sx)**2)); return np.fft.irfft2(np.fft.rfft2(a)*f, (N, N))
st = lambda a: (a-a.mean())/a.std()
yy, xx = np.mgrid[:N, :N]/N; W_ = 24; R_ = 20   # 1枚に編み目 24×20
u = (xx*W_) % 1-.5; v = yy*R_; h = np.maximum(np.cos((np.abs(u)-.25)*2*np.pi)*.5+.5, 0)**.7*(.72+.28*np.cos((v+np.abs(u)*1.7)*2*np.pi)); h = h+.10*st(blur(rng.standard_normal((N, N)), .9))
a, b = nrm(h, 1.1); mel = st(blur(rng.standard_normal((N, N)), 1.0, 2.6))*.6+st(blur(rng.standard_normal((N, N)), 3))*.4; bb = (.5+.19*mel)*(.62+.38*h.clip(0, 1.2))
Image.fromarray((np.dstack([a*.5+.5, b*.5+.5, bb]).clip(0, 1)*255).astype(np.uint8)).save(O+'/knit.webp', quality=90, method=6)
def cells(n, seed):
    r = np.random.default_rng(seed); q = r.random((n, 2)); s = .55+.9*r.random(n)**2; m = np.full((N, N), 9.)
    for (cx, cy), k in zip(q, s): dx = np.abs(xx-cx); dy = np.abs(yy-cy); dd = np.hypot(np.minimum(dx, 1-dx), np.minimum(dy, 1-dy))/k*np.sqrt(n); m = np.minimum(m, dd)
    return np.sqrt(np.maximum(1-(m*1.15)**2, 0))
h = np.maximum(cells(90, 1)*1.0, np.maximum(cells(500, 2)*.62, cells(2200, 3)*.42)); a, b = nrm(blur(h, .7)*9, .5); lowf = .5+.2*st(blur(rng.standard_normal((N, N)), 14))
Image.fromarray((np.dstack([a*.5+.5, b*.5+.5, lowf]).clip(0, 1)*255).astype(np.uint8)).save(O+'/foam.webp', quality=88, method=6)
