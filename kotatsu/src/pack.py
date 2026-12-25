"""焼いた画像と形を、ページで読む形にまとめる。 python pack.py 作業フォルダ 出力先"""
import bpy, sys, os, json, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, O = sys.argv[1], sys.argv[2]
def exr(f):
    im = bpy.data.images.load(W+'/'+f); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1]
rng = np.random.default_rng(0)
def enc(a, mx): return ((np.sqrt(np.clip(a/mx, 0, 1))*255+rng.random(a.shape)).clip(0, 255)).astype(np.uint8)
meta = {}
if os.path.exists(W+'/floor.exr'): Image.fromarray(enc(exr('floor.exr')[..., :3], .6)).save(O+'/floor.webp', quality=88, method=6)
if os.path.exists(W+'/futon.exr'):
    a = exr('futon.exr'); al = a[..., 3:]; h = a.shape[0]; y0 = int(np.argmax(al[..., 0].max(1) > .02))-8; c = a[..., :3]/np.maximum(al, 1e-3); c = np.where(al > .02, c, .03)
    out = np.concatenate([enc(c, .6), (al*255).clip(0, 255).astype(np.uint8)], 2)[y0:]; Image.fromarray(out).save(O+'/futon.webp', quality=88, method=6); meta['fy'] = y0/h*1.2; meta['fh'] = 1.2*(h-y0)/h
e = exr('env.exr')[..., :3]; H, Wd = e.shape[:2]; print('env', e.max(), e.mean((0, 1)))
Image.fromarray(enc(e, 16)).resize((256, 128), Image.LANCZOS).save(O+'/env.webp', quality=95, method=6)
th = (np.arange(H)+.5)/H*np.pi; ph = ((np.arange(Wd)+.5)/Wd-.5)*2*np.pi; z = np.cos(th)[:, None]*np.ones(Wd); x = np.sin(th)[:, None]*np.sin(ph); y = np.sin(th)[:, None]*np.cos(ph); dw = np.sin(th)[:, None]*(np.pi/H)*(2*np.pi/Wd)
Y = [.282095*np.ones_like(x), .488603*y, .488603*z, .488603*x, 1.092548*x*y, 1.092548*y*z, .315392*(3*z*z-1), 1.092548*x*z, .546274*(x*x-y*y)]; A = [1, 2/3, 2/3, 2/3, .25, .25, .25, .25, .25]   # irradiance/π
meta['sh'] = [[round(float((e[..., c]*b*dw).sum()*k), 5) for c in range(3)] for b, k in zip(Y, A)]
# 布団の格子（外側の面）
D = np.load(W+'/cloth.npz')['p'][26:]; n = np.cross(np.gradient(D, axis=1), np.gradient(D, axis=0)); n /= np.linalg.norm(n, axis=2)[..., None]; n *= np.sign(n[..., 2:3]+1e-6); P = D+n*2.2
last = P[-1]; P = np.concatenate([P, [last+[0, 1.4, -1.0]], [last+[0, 2.6, -2.2]]]); P[..., 2] = np.maximum(P[..., 2], .05)
blob = bytearray(); meta['b'] = {}
def add(k, a, t):
    while len(blob) % 4: blob.append(0)
    a = np.ascontiguousarray(a.astype(t)); meta['b'][k] = [len(blob), int(a.size), {'<i2': 'i2', '<u2': 'u2', 'i1': 'i1', 'u1': 'u1'}[t]]; blob.extend(a.tobytes())
meta['fg'] = list(P.shape[:2]); add('fp', P*200, '<i2')
for k in ('foot', 'pants'):
    d = np.load(W+'/'+k+'.npz'); add(k+'p', d['p']*200, '<i2'); add(k+'n', np.concatenate([d['n']*127, d['ao'][:, None]*127], 1).round(), 'i1'); w = d['w']/d['w'].sum(1)[:, None]
    i = np.argsort(-w, 1)[:, :2]; ww = np.take_along_axis(w, i, 1); ww /= ww.sum(1)[:, None]; add(k+'w', np.stack([i[:, 0], i[:, 1], (ww[:, 0]*255).round(), 0*i[:, 0]], 1), 'u1')
    add(k+'u', np.stack([d['uv'][:, 0], 1-d['uv'][:, 1]], 1)*65535 if k == 'foot' else np.stack([d['uv'][:, 0]*400, d['s']*300], 1).clip(-32000, 32000), '<u2' if k == 'foot' else '<i2'); add(k+'t', d['t'], '<u2')
Image.open(W+'/foot_c.png').save(O+'/foot.webp', quality=90, method=6, exact=True)
# リモコンの表面：rgb=色、a=高さ
K = 40; RW, RL = 5.0, 17.6; w, h = int(RW*K*2), int(RL*K*2); col = Image.new('RGB', (w, h), (21, 21, 23)); hh = Image.new('L', (w, h), 120); dc, dh = ImageDraw.Draw(col), ImageDraw.Draw(hh)
ft = lambda s: ImageFont.truetype('/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf', s)
def btn(cx, cy, bw, bh, c, t='', tc=(225, 225, 222), r=None, s=30, z=205):
    b = [(cx-bw/2)*K*2, (cy-bh/2)*K*2, (cx+bw/2)*K*2, (cy+bh/2)*K*2]; r = (r if r is not None else min(bw, bh)/2)*K*2; g = [b[0]-5, b[1]-5, b[2]+5, b[3]+5]; dc.rounded_rectangle(g, r+5, (9, 9, 10)); dh.rounded_rectangle(g, r+5, 70); dc.rounded_rectangle(b, r, c); dh.rounded_rectangle(b, r, z)
    if t: dc.text((cx*K*2, cy*K*2), t, tc, ft(s), anchor='mm')
def lab(x, y, t, s=19, c=(170, 170, 168)): dc.text((x*K*2, y*K*2), t, c, ft(s), anchor='mm')
g = (74, 75, 78); btn(.95, 1.15, .95, .95, (150, 22, 20), '', s=20); lab(.95, 1.95, '電源'); btn(4.05, 1.15, 1.1, .6, g, '入力', s=22)
lab(1.35, 2.55, '地デジ', 18); 
for i, t in enumerate(('地デジ', 'BS', 'CS')): btn(1.0+i*1.5, 2.95, 1.15, .5, (52, 53, 56), t, s=20, r=.12)
for i in range(12): btn(1.0+(i % 3)*1.5, 4.0+(i//3)*.88, 1.15, .64, (196, 196, 190), str(i+1), (25, 25, 27), s=36, r=.22)
btn(1.1, 8.9, .85, 2.3, g, r=.4); btn(3.9, 8.9, .85, 2.3, g, r=.4); lab(1.1, 8.15, '＋', 34, (230, 230, 226)); lab(1.1, 9.65, '－', 34, (230, 230, 226)); lab(3.9, 8.1, '∧', 32, (230, 230, 226)); lab(3.9, 9.7, '∨', 32, (230, 230, 226)); lab(1.1, 7.5, '音量'); lab(3.9, 7.5, 'チャンネル'); btn(2.5, 8.45, .8, .5, g, '消音', s=20); btn(2.5, 9.4, .8, .5, g, '番組表', s=16)
for i, c in enumerate(((36, 70, 150), (150, 30, 28), (30, 110, 56), (178, 140, 30))): btn(.95+i*1.03, 10.75, .8, .38, c, r=.1)
btn(2.5, 12.75, 2.7, 2.7, (44, 45, 48), r=1.35, z=175); btn(2.5, 12.75, 1.15, 1.15, (82, 83, 87), '決定', s=26)
for x, y, t in ((2.5, 11.72, '▲'), (2.5, 13.78, '▼'), (1.47, 12.75, '◀'), (3.53, 12.75, '▶')): lab(x, y, t, 20, (210, 210, 206))
btn(.95, 14.35, .95, .5, g, '戻る', s=20); btn(4.05, 14.35, .95, .5, g, 'メニュー', s=16)
for i, t in enumerate(('◀◀', '▶', '▶▶')): btn(1.0+i*1.5, 15.35, 1.1, .5, (52, 53, 56), t, s=18, r=.12)
hh = hh.filter(ImageFilter.GaussianBlur(3.2)); u = np.asarray(col).astype(np.float32); u *= (1+.03*rng.standard_normal((h, w, 1))); im = np.dstack([u.clip(0, 255).astype(np.uint8), np.asarray(hh)])
Image.fromarray(im).resize((w//2*1, h//2*1), Image.LANCZOS).save(O+'/remote.webp', quality=92, method=6, exact=True)
import base64; meta['bin'] = base64.b64encode(bytes(blob)).decode(); open(O+'/shape.json', 'w').write(json.dumps(meta, separators=(',', ':'))); print(len(blob), meta['fg'])
