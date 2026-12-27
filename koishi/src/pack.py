"""形と光を 1 つの json に、布の凹凸を webp にまとめる。python pack.py 作業フォルダ 出力フォルダ"""
import numpy as np, sys, json, base64
from PIL import Image
W, O = sys.argv[1:3]; bin_ = b''; meta = {}
def add(k, a, t):
    global bin_
    a = np.ascontiguousarray(a.astype({'i2': np.int16, 'u2': np.uint16, 'i1': np.int8, 'u1': np.uint8}[t])).tobytes(); bin_ += b'\0'*(-len(bin_) % 4); meta[k] = [len(bin_), len(a)//(2 if t[1] == '2' else 1), t]; bin_ += a
enc = lambda c: np.clip(np.sqrt(np.maximum(c, 0)/2)*255 + .5, 0, 255)
L = [np.load(f'{W}/light{l}.npz') for l in ('0', '0.5', '1')]
for n in ('upper', 'insole', 'foot'):
    z = np.load(f'{W}/{n}.npz'); c = np.clip(z['C'], -1, 1)*127 if 'C' in z else np.full(len(z['V']), 127); add(n + 'p', np.round(z['V']*1000), 'i2'); add(n + 'n', np.c_[np.round(z['N']*127), c], 'i1')
    for i in range(3): add(f'{n}l{i}', np.c_[enc(L[i][n]), np.zeros(len(c))], 'u1')
    add(n + 't', z['F'].reshape(-1), 'u2')
from scipy.interpolate import griddata
g = np.load(W + '/grid.npz'); gx = -6 + np.arange(49)*.25; gy = -1.5 + np.arange(121)*.25; V = np.load(W + '/insole.npz')['V']
for k in 'hds': add('g' + k, np.round(np.clip(g[k], -9, 9)*1000), 'i2')
for i in range(3): add(f'gl{i}', enc(griddata(V[:, :2], L[i]['insole'], tuple(np.meshgrid(gx, gy)), method='nearest')), 'u1')
json.dump({'b': meta, 'bin': base64.b64encode(bin_).decode()}, open(O + '/shape.json', 'w'), separators=(',', ':')); print(len(bin_)//1024, 'KB')
# 布。RG=傾き B=高さ。どれも 512px でくり返せる
N = 512; rng = np.random.default_rng(3); yy, xx = np.mgrid[0:N, 0:N]/N
def noise(fx, fy):   # くり返せるノイズ
    f = np.fft.fft2(rng.normal(size=(N, N))); ky = np.fft.fftfreq(N)*N; kx = ky; f *= np.exp(-(kx[None]/fx)**2 - (ky[:, None]/fy)**2); a = np.fft.ifft2(f).real; return a/a.std()
def save(n, h, k):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1))/2*k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0))/2*k; q = np.sqrt(1 + gx*gx + gy*gy); h = (h - h.min())/(h.max() - h.min())
    Image.fromarray(np.clip(np.stack([-gx/q*127 + 128, -gy/q*127 + 128, h*255], -1), 0, 255).astype(np.uint8)).save(f'{O}/{n}.webp', quality=88, method=6)
# 靴下：メリヤス編み。V の字の糸が段ごとに重なる
nx, ny = 10, 14; wob = noise(5, 5)*.035; u = (xx*nx + wob) % 1; v = yy*ny + noise(5, 5)*.03; H = np.full((N, N), -1.)
for r in range(-1, 3):
    t = (v % 1) + r - .5   # この段の中での位置
    for s in (-1, 1):
        c = .5 + s*(.10 + .27*np.clip(t + .25, -.3, 1.6)**.9 if False else .06 + .25*np.clip((t + .35)/1.35, 0, 1)); d = (u - c)/.215; k = (t > -.35) & (t < 1.0) & (abs(d) < 1)
        tw = .10*np.sin((d*1.1 + s*t*4.2)*6.283*1.0); H = np.where(k, np.maximum(H, np.sqrt(np.maximum(1 - d*d, 0))*(1 + tw*.5) - .55*t + .1*np.cos(np.pi*np.clip(t, -.5, 1))), H)
H = np.maximum(H, -.75) + .055*noise(150, 60) + .05*noise(60, 150); save('knit', H, 9)
# 中敷き：細かい起毛のメッシュ地
a = np.sin(xx*6.283*30)*np.sin(yy*6.283*30 + np.pi*np.floor(xx*30 % 2)); save('sole', .5*a + .22*noise(170, 60) + .22*noise(60, 170) + .15*noise(8, 8), 2.2)
# 内張り：六角の穴のメッシュ
px, py = xx*14, yy*16; s = np.floor(py) % 2; du = ((px + .5*s) % 1) - .5; dv = (py % 1) - .5; e = np.minimum(np.hypot(du, dv*1.0), 9); e2 = np.hypot(np.abs(du) - .5, np.abs(dv) - 1.); m = np.clip((e - .20)/.16, 0, 1); save('mesh', m*m*(3 - 2*m) + .06*noise(160, 160), 7)
