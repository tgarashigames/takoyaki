"""くり返し使う布目。 python cloth.py  img/weave.webp: rg=ナイロンの織り目(2.4cm) ba無し b=むら / img/knit.webp: 中に着たニット(8目×8段) rg=傾き b=影"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
rng = np.random.default_rng(0); G = lambda a, s: gaussian_filter(a, s, mode='wrap'); st = lambda a: (a-a.mean())/a.std()
def save(h, k, b, f, q): dx = (np.roll(h, -1, 1)-np.roll(h, 1, 1))*k; dy = -(np.roll(h, -1, 0)-np.roll(h, 1, 0))*k; im = np.dstack([dx+.5, dy+.5, b]); print(f, np.abs(dx).max(), dx.std()); Image.fromarray((im*255+rng.random(im.shape)).clip(0, 255).astype(np.uint8)).save(f, quality=q, method=6)
# 綾織り（2/2）
N = 512; T = 64; y, x = np.mgrid[:N, :N]/N*T; i, j = np.floor(x).astype(int), np.floor(y).astype(int); up = ((i+j) % 4) < 2; u, v = x % 1-.5, y % 1-.5
jit = lambda a: st(G(rng.standard_normal(T), .6))[a]
warp = np.cos(u*2.7)*(.8+.2*np.cos(v*1.5)); weft = np.cos(v*2.7)*(.8+.2*np.cos(u*1.5)); h = np.where(up, warp*(1+.10*jit(i)), weft*.86*(1+.10*jit(j)-0)); h = G(h, 1.0)+.05*st(G(rng.standard_normal((N, N)), .7))
save(h, .8, (.5+.10*st(G(rng.standard_normal((N, N)), 2))+.25*(h-h.mean())).clip(0, 1), '../img/weave.webp', 86)
# ニット：太い糸の V 字をならべる
N = 512; C = 8; y, x = np.mgrid[:N, :N]/N; h = np.full((N, N), -9.); f = np.zeros((N, N))
for r in range(-1, C+2):
    for c in range(-1, C+1):
        for s in (-1, 1):
            cx, cy = (c+.5+s*.235)/C, (r+.5)/C; dx, dy = (x-cx)*C, (y-cy)*C; a = s*.42; u = dx*np.cos(a)-dy*np.sin(a)*1; w = dx*np.sin(a)+dy*np.cos(a); q = 1-(u/.285)**2-(w/.80)**2
            z = np.sqrt(np.maximum(q, 0))*.30-.12*w*1.0-abs(0)*.0; m = (q > 0) & (z > h); h[m] = z[m]; ph = w*13+u*9*s; f[m] = (np.cos(ph*2.2)*np.sqrt(np.maximum(q, 0)))[m]
h[h < -5] = -.12; fz = st(G(rng.standard_normal((N, N)), 1.1)); H = G(h, 1.6)*1.+.020*f+.010*fz; ao = np.clip(1-4.5*np.maximum(G(h, 9)-G(h, 1.2), 0), 0, 1)
save(H, 5., (ao*(.93+.05*fz)).clip(0, 1), '../img/knit.webp', 88)
