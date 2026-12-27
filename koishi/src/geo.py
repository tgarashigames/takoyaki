"""靴の中の小石：靴の中と、靴下をはいた足の形を作る。長さは cm。x=右（小指側） y=かかとからつま先 z=上。右足
python geo.py 作業フォルダ"""
import numpy as np, sys
from scipy.interpolate import splprep, splev, RegularGridInterpolator
from scipy.ndimage import distance_transform_edt
from skimage.measure import marching_cubes
from skimage.draw import polygon2mask
W = sys.argv[1]
ss = lambda a, b, x: (lambda t: t*t*(3 - 2*t))(np.clip((x - a)/(b - a), 0, 1))
def smin(a, b, k): h = np.clip(.5 + .5*(b - a)/k, 0, 1); return b*(1 - h) + a*h - k*h*(1 - h)
smax = lambda a, b, k: -smin(-a, -b, k)
# 中敷きの輪郭
OUT = np.array([(0, -.1), (1.9, .5), (3.15, 2.4), (3.45, 5.5), (3.6, 9), (4.05, 12.5), (4.65, 16), (4.7, 18.8), (4.0, 21.8), (2.7, 24.2), (.7, 26.3), (-1.6, 27), (-3.5, 25.9), (-4.5, 23), (-4.75, 19.5), (-4.25, 16), (-3.45, 12.5), (-3.2, 9), (-3.3, 5.5), (-3.0, 2.4), (-1.8, .5)])
tck, _ = splprep(np.vstack([OUT, OUT[:1]]).T, s=0, per=True); PL = np.array(splev(np.linspace(0, 1, 800)[:-1], tck)).T
G = .05; ox, oy = -8., -4.; nx, ny = 321, 701
m = polygon2mask((nx, ny), (PL - [ox, oy])/G); D2 = (distance_transform_edt(~m) - distance_transform_edt(m))*G
d2 = lambda x, y: RegularGridInterpolator((ox + np.arange(nx)*G, oy + np.arange(ny)*G), D2, bounds_error=False, fill_value=9.)(np.stack([x, y], -1))
# 中敷きの高さ：ふちが上がり、土踏まずが盛り上がり、かかとが少しくぼむ
def floor_h(x, y): d = d2(x, y); return .55*ss(-1.25, .15, d)**1.6 + 1.05*np.exp(-((y - 12.2)/4.0)**2)*ss(.2, -3.5, x) - .22*np.exp(-((x/2.3)**2 + ((y - 4)/3.)**2)) - .10*np.exp(-(((x + .2)/3.4)**2 + ((y - 18.)/2.2)**2))
def mesh(f, lo, hi, s):
    ax = [np.arange(a, b + s/2, s) for a, b in zip(lo, hi)]; g = np.stack(np.meshgrid(*ax, indexing='ij'), -1); v = np.concatenate([f(g[i]) .reshape(1, g.shape[1], g.shape[2]) for i in range(len(ax[0]))])
    V, F, _, _ = marching_cubes(v, 0, spacing=(s,)*3); V += np.array(lo); return V, F
def grad(f, V, e=.12): n = np.stack([f(V + np.eye(3)[i]*e) - f(V - np.eye(3)[i]*e) for i in range(3)], -1); return n/np.linalg.norm(n, axis=1, keepdims=True)
# 靴の内側の空洞。上へいくほど狭まり、つま先は天井がある。はき口はパッドがふくらむ
def cav(P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; sh = d2(x, y); H = np.interp(y, [-2, 9, 14, 19, 23, 27], [12, 10.5, 7.8, 5.3, 4.1, 3.2])
    d = sh + .10*np.maximum(z, 0)*ss(10, 16, y) + .05*np.maximum(z - 3, 0) + .62*np.exp(-((z - 5.6)/1.25)**2)*ss(12.5, 8.5, y) - .12*np.sin(np.clip(z, 0, 3)*np.pi/3)
    return smax(d, z - H + .085*(x + .5)**2, 2.4)
rim = lambda y: np.interp(y, [-1, 1, 4.5, 8, 10.5, 12.5], [6.9, 6.7, 5.7, 5.9, 7.2, 9.5])
V, F = mesh(cav, (-6, -1.2, -.6), (6, 28.2, 11), .26); c = V[F].mean(1)
keep = (c[:, 2] > -.35) & ~((c[:, 1] < 12.1) & (c[:, 2] > rim(c[:, 1]) + .3)); F = F[keep]; u, F = np.unique(F, return_inverse=True); V = V[u]; F = F.reshape(-1, 3); N = -grad(cav, V)   # 内向き
a = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); fl = (a*N[F].mean(1)).sum(1) < 0; F[fl] = F[fl][:, ::-1]
np.savez(W + '/upper.npz', V=V, F=F, N=N, C=np.maximum(rim(V[:, 1]) - V[:, 2], V[:, 1] - 12.4))   # C<0 は、はき口の外
# 中敷き
s = .24; X, Y = np.meshgrid(np.arange(-5.2, 5.21, s), np.arange(-.6, 27.6, s), indexing='ij'); ok = d2(X, Y) < .8; idx = -np.ones(X.shape, int); idx[ok] = np.arange(ok.sum()); q = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4); q = q[(q >= 0).all(1)]
x, y = X[ok], Y[ok]; e = .06; h = floor_h(x, y); N = np.stack([-(floor_h(x + e, y) - floor_h(x - e, y))/2/e, -(floor_h(x, y + e) - floor_h(x, y - e))/2/e, np.ones_like(x)], -1); N /= np.linalg.norm(N, axis=1, keepdims=True)
np.savez(W + '/insole.npz', V=np.stack([x, y, h], -1), F=np.vstack([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]), N=N)
# 足
def ell(P, c, r): r = np.array(r, float); q = (P - np.array(c)); k0 = np.linalg.norm(q/r, axis=-1); k1 = np.linalg.norm(q/r/r, axis=-1); return k0*(k0 - 1)/np.maximum(k1, 1e-6)
def cap(P, a, b, ra, rb): a = np.array(a, float); b = np.array(b, float) - a; t = np.clip(((P - a)@b)/(b@b), 0, 1); return np.linalg.norm(P - a - t[..., None]*b, axis=-1) - (ra + (rb - ra)*t)
def foot(P):
    d = ell(P, (0, 3.55, 3.0), (2.95, 3.35, 3.15)); u = lambda b, k: smin(d, b, k)
    d = u(cap(P, (1.35, 5, 2.0), (2.45, 15.5, 1.65), 2.1, 1.75), 1.1); d = u(cap(P, (-2.75, 18.5, 1.75), (2.75, 16.4, 1.45), 1.85, 1.55), 1.0); d = u(cap(P, (-2.75, 23.6, 1.35), (-2.6, 19.5, 1.7), 1.25, 1.35), .9); d = u(cap(P, (-1., 22.9, 1.2), (2.3, 20.4, 1.05), 1.0, .95), 1.1)
    d = u(cap(P, (-.35, 5.6, 3.2), (-1.5, 17.8, 3.15), 2.1, 1.75), 1.0); d = u(cap(P, (-1.6, 20.6, 1.55), (1.9, 18.6, 1.4), 1.25, 1.2), .9)
    d = u(cap(P, (-.2, 6.6, 6.0), (-.9, 18, 2.9), 2.75, 1.8), 1.8); d = u(cap(P, (0, 5.6, 8.2), (0, 6.2, 26), 3.05, 3.9), 2.2); d = u(cap(P, (0, 2.2, 5.), (0, 3.5, 13.), 1.15, 1.5), 1.6)
    return smax(d, floor_h(P[..., 0], P[..., 1]) + .04 - P[..., 2], .55)
V, F = mesh(foot, (-5.8, -.9, -.6), (5.8, 26, 15), .28); N = grad(foot, V); a = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); fl = (a*N[F].mean(1)).sum(1) < 0; F[fl] = F[fl][:, ::-1]
k = V[F].mean(1)[:, 2] < 14.4; F = F[k]; u, F = np.unique(F, return_inverse=True); F = F.reshape(-1, 3); np.savez(W + '/foot.npz', V=V[u], F=F, N=N[u])
# ゲーム用の格子：床の高さ、輪郭までの距離、足の裏の高さ（踏んだとき）
g = .25; gx = -6 + np.arange(49)*g; gy = -1.5 + np.arange(121)*g; X, Y = np.meshgrid(gx, gy, indexing='xy'); zz = np.arange(-.5, 9, .05); P = np.stack(np.broadcast_arrays(X[..., None], Y[..., None], zz), -1); f = foot(P) < 0; so = np.where(f.any(-1), zz[f.argmax(-1)], 9.)
np.savez(W + '/grid.npz', h=floor_h(X, Y), d=d2(X, Y), s=so)
c = so - floor_h(X, Y); print('すきま（行=y 列=x -4..4）'); print('      ' + ' '.join(f'{x:4.1f}' for x in gx[8:41:3]))
for j in range(6, 115, 6): print(f'{gy[j]:5.1f} ' + ' '.join(f'{v:4.1f}' for v in c[j, 8:41:3]))
for n in ('upper', 'insole', 'foot'): z = np.load(f'{W}/{n}.npz'); print(n, z['V'].shape, z['F'].shape, np.isnan(z['N']).sum())
