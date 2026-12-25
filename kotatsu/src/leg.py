"""足とジャージの形を作る。 python leg.py base.obj 肌の画像 作業フォルダ
形と肌は MakeHuman（CC0）。ジャージは体の形をふくらませ、布の計算でしわを付ける"""
import bpy, sys, os, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pose import *; from mathutils import Vector; from mathutils.bvhtree import BVHTree
V, T, F, g = [], [], [], None
for l in open(sys.argv[1]):
    p = l.split()
    if not p: continue
    if p[0] == 'v': V.append([float(a)*10 for a in p[1:4]])
    elif p[0] == 'vt': T.append([float(a) for a in p[1:3]])
    elif p[0] == 'g': g = p[1]
    elif p[0] == 'f' and g == 'body': F.append([tuple(int(a or 0)-1 for a in q.split('/')[:2]) for q in p[1:]])
V, T = np.array(V), np.array(T)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
def mesh(P, f, uv=None):
    me = bpy.data.meshes.new('m'); me.from_pydata(P.tolist(), [], f); 
    if uv is not None: me.uv_layers.new().data.foreach_set('uv', np.array(uv, np.float32).ravel())
    for q in me.polygons: q.use_smooth = True
    o = bpy.data.objects.new('m', me); S.collection.objects.link(o); return o
def cut(keep, off=0.):
    fs = [f for f in F if keep(V[[v for v, _ in f]])]; ids = sorted({v for f in fs for v, _ in f}); m = {v: i for i, v in enumerate(ids)}
    return V[ids], [[m[v] for v, _ in f] for f in fs], [T[t] for f in fs for _, t in f]
def subdiv(o, n):
    d = o.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = n; return read(o)
def read(o):
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles(); a = np.empty(len(e.vertices)*3, np.float32); e.vertices.foreach_get('co', a); n = np.empty_like(a); e.vertices.foreach_get('normal', n)
    t = np.empty(len(e.loop_triangles)*3, int); e.loop_triangles.foreach_get('loops', t); v = np.empty(len(e.loops), int); e.loops.foreach_get('vertex_index', v); uv = None
    if e.uv_layers: uv = np.empty(len(e.loops)*2, np.float32); e.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    return a.reshape(-1, 3), n.reshape(-1, 3), t.reshape(-1, 3), v, uv, [list(p.vertices) for p in e.polygons]
def ao(P, N, bv, dist, n=72):
    rng = np.random.default_rng(1); r = np.empty(len(P))
    for i, (p, q) in enumerate(zip(P, N)):
        d = rng.standard_normal((n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; d += q; d /= np.linalg.norm(d, axis=1)[:, None]+1e-6; o = Vector(p+q*.12); r[i] = np.mean([1 if (h := bv.ray_cast(o, Vector(k), dist))[0] is None else (h[3]/dist)**.5*.8 for k in d])
    return r
rest = pose(np.array([0, -30, 11.]), np.array([4, 40, 7.3]), roll=.25)
# 足
P, f, uv = cut(lambda q: q[:, 1].max() < -58 and q[:, 0].max() < 0); o = mesh(P, f, uv); P, N, t, lv, luv, _ = subdiv(o, 1); w = weights(P); ax_ = nz(ANK-KNEE); tt = (P-KNEE)@ax_; c0 = KNEE+tt[:, None]*ax_; P = c0+(P-c0)*(1-.32*ss(31.5, 28.5, tt))[:, None]   # すその中は細くして、布から飛び出さないように
Q = skin(P, w, rest); NQ = skin(N, w, rest, True)
A = ao(Q, NQ, BVHTree.FromPolygons(Q.tolist(), lv[t].tolist()), 7)
key = np.concatenate([lv[:, None], np.round(luv*8192).astype(int)], 1); u, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); vi = lv[first]
np.savez(sys.argv[3]+'/foot.npz', p=P[vi], n=N[vi], uv=luv[first], w=w[vi], ao=A[vi], t=inv[t]); print('foot', len(vi), len(t), 'sole', P[:, 1].min(), 'z', P[:, 2].min(), P[:, 2].max())
# 肌の画像：足のまわりだけ切り出して、つめと赤みを描き足す
from PIL import Image, ImageFilter
im = Image.open(sys.argv[2]).convert('RGB'); U = luv[first]; lo, hi = U.min(0)-.004, U.max(0)+.004; sz = im.size[0]; K = 1024
tex = np.asarray(im.crop((lo[0]*sz, (1-hi[1])*sz, hi[0]*sz, (1-lo[1])*sz)).resize((K, K), Image.BICUBIC)).astype(np.float32)/255
px = (U-lo)/(hi-lo)*[K, -K]+[0, K]; pos = np.full((K, K, 3), 1e3, np.float32); nor = np.zeros((K, K, 3), np.float32)
for a, b, c in inv[t]:
    A_, B_, C_ = px[a], px[b], px[c]; x0, y0 = np.floor(np.minimum(np.minimum(A_, B_), C_)).astype(int)-1; x1, y1 = np.ceil(np.maximum(np.maximum(A_, B_), C_)).astype(int)+2; x0, y0 = max(x0, 0), max(y0, 0)
    X_, Y_ = np.meshgrid(np.arange(x0, min(x1, K))+.5, np.arange(y0, min(y1, K))+.5); D = (B_[0]-A_[0])*(C_[1]-A_[1])-(C_[0]-A_[0])*(B_[1]-A_[1])
    if abs(D) < 1e-9: continue
    u1 = ((X_-A_[0])*(C_[1]-A_[1])-(C_[0]-A_[0])*(Y_-A_[1]))/D; u2 = ((B_[0]-A_[0])*(Y_-A_[1])-(X_-A_[0])*(B_[1]-A_[1]))/D; k = (u1 > -.06) & (u2 > -.06) & (u1+u2 < 1.06); u1, u2 = u1[..., None], u2[..., None]
    pos[y0:y0+k.shape[0], x0:x0+k.shape[1]][k] = (P[vi[a]]*(1-u1-u2)+P[vi[b]]*u1+P[vi[c]]*u2)[k]; nor[y0:y0+k.shape[0], x0:x0+k.shape[1]][k] = (N[vi[a]]*(1-u1-u2)+N[vi[b]]*u1+N[vi[c]]*u2)[k]
ok = pos[..., 1] < 500; fq = np.exp(-2*(np.pi*22)**2*(np.fft.fftfreq(K)[:, None]**2+np.fft.rfftfreq(K)[None]**2)); bl = lambda a, r: np.fft.irfft2(np.fft.rfft2(a.astype(np.float32))*fq, (K, K))
mk = bl(ok, 22)+1e-4; low = np.dstack([bl(tex[..., i]*ok, 22)/mk for i in range(3)]); det = np.where(ok[..., None], tex/np.maximum(low, .05), 1)
x_, y_, z_ = np.where(ok, pos[..., 0], -22), np.where(ok, pos[..., 1], -78), np.where(ok, pos[..., 2], 5)   # つぎ目が出ないよう、大きな色は形から決め、細かい模様だけ写真から取る
toe = ss(12.5, 17.0, z_); kn = np.exp(-((z_-14.6)/.8)**2)*ss(-80.6, -79.6, y_); heel = ss(-1.5, -4.5, z_)*ss(-74.5, -78, y_)*.6; sole = ss(-80.2, -81.2, y_); inn = np.exp(-((x_+18.6)/1.3)**2-((z_-12)/2.2)**2)
vein = np.exp(-(((x_+22)+.7*np.sin(z_*.55)+.25*np.sin(z_*1.7))/.20)**2)*ss(1, 4, z_)*ss(12, 9, z_)*.5+np.exp(-(((x_+20.6)+.5*np.sin(z_*.6+2))/.17)**2)*ss(3, 5, z_)*ss(12, 9, z_)*.4
base = np.array([.735, .555, .435])-toe[..., None]*np.array([-.012, .055, .035])-kn[..., None]*np.array([.03, .075, .065])-heel[..., None]*np.array([-.01, .05, .04])-inn[..., None]*np.array([0, .05, .035])-vein[..., None]*np.array([.085, .045, .025])
# 足の裏：母指球、小指球、指の腹、かかとは赤く、土ふまずは白っぽい。横じわを入れる
g_ = lambda cx, cz, a, b: np.exp(-((x_-cx)/a)**2-((z_-cz)/b)**2)
pad = np.clip(g_(-19.6, 11.6, 1.9, 2.0)+.85*g_(-24.3, 10.0, 2.0, 2.4)+.6*g_(-22, 11.2, 2.6, 1.5)+.95*g_(-22, -2.6, 2.6, 2.7)+.45*g_(-25.2, 4.0, 1.0, 4.5)+.9*ss(15.6, 17.2, z_-.42*np.minimum(x_+20, 0)), 0, 1); arch = g_(-20.2, 4.6, 2.0, 3.6)
wob = .35*np.sin(x_*1.3)+.15*np.sin(x_*3.1+1); cre = sum(k*np.exp(-((z_-c-wob-t*(x_+22))/.055)**2)*ss(x0, x0+1, x_)*ss(x1, x1-1, x_) for c, t, k, x0, x1 in ((8.3, .10, .8, -25, -19), (6.4, -.12, .6, -24, -19.5), (4.4, .16, .5, -24, -20), (2.6, -.08, .35, -24, -20.5), (13.6, .22, .9, -26, -18), (.6, .1, .3, -24, -20)))
under = ss(.15, -.45, nor[..., 1])*ss(-74, -77, y_); base = base*(1-under[..., None])+under[..., None]*(np.array([.765, .575, .455])+arch[..., None]*np.array([.03, .045, .04])-pad[..., None]*np.array([-.01, .085, .068])-cre[..., None]*np.array([.07, .10, .09]))
tex = base*np.clip(det, .7, 1.3)**.9
nail = np.zeros((K, K)); PF = P[vi]; NF = N[vi]
for i, (cx, wd) in enumerate([(-19.3, .80), (-21.45, .50), (-23.2, .46), (-24.7, .42), (-26.0, .38)]):
    k = (np.abs(PF[:, 0]-cx) < .55) & (PF[:, 2] > 13); tip = PF[k][:, 2].max(); cz = tip-(1.0 if i == 0 else .55); ln = .82 if i == 0 else .42
    cx = PF[k & (PF[:, 2] > tip-.5)][:, 0].mean(); print('toe', i, round(cx, 2), round(tip, 2), 'top', PF[k & (np.abs(PF[:, 2]-cz) < .5)][:, 1].max().round(2))
    r = (np.abs((pos[..., 0]-cx)/wd)**2.8+np.abs((pos[..., 2]-cz)/ln)**2.8)**(1/2.8); up = ss(.15, .45, nor[..., 1]); nail = np.maximum(nail, ss(1.0, .90, r)*up); rim = np.exp(-((r-1.03)/.09)**2)*up
    tex *= 1-rim[..., None]*np.array([.30, .42, .42]); fr = ss(cz+ln*.62, cz+ln*.80, pos[..., 2])
    col = np.array([.80, .575, .505])*(1-fr[..., None])+np.array([.86, .78, .66])*fr[..., None]; a = (ss(1.0, .92, r)*up)[..., None]*.8; tex = tex*(1-a)+col*a
rgba = np.dstack([tex, 1-nail*.75]); Image.fromarray((rgba.clip(0, 1)*255).astype(np.uint8)).save(sys.argv[3]+'/foot_c.png'); d = dict(np.load(sys.argv[3]+'/foot.npz')); d['uv'] = (U-lo)/(hi-lo); np.savez(sys.argv[3]+'/foot.npz', **d)
if len(sys.argv) > 4: sys.exit()
# ジャージ：腰からすそまで、右は足首、左はひざ上まで
def keep(q): return q[:, 1].max() < 36 and np.where(q[:, 0] < 0, q[:, 1] > -69, q[:, 1] > -22).all() and np.abs(q[:, 0]).max() < 30
bP, bf, _ = cut(lambda q: q[:, 1].max() < 42 and np.where(q[:, 0] < 0, q[:, 1] > -82, q[:, 1] > -1).all() and np.abs(q[:, 0]).max() < 30); wb = weights(bP); body = mesh(skin(bP, wb, rest), bf); body.scale = (.01,)*3; body.modifiers.new('c', 'COLLISION'); body.collision.thickness_outer = .003; body.collision.cloth_friction = 6
P, f, _ = cut(keep); o = mesh(P, f); P, N, *_, poly = subdiv(o, 2)
nb = [set() for _ in P]
for q in poly:
    for a, b in zip(q, q[1:]+q[:1]): nb[a].add(b); nb[b].add(a)
nbi = [np.fromiter(s, int) for s in nb]; edge = {}
for q in poly:
    for a, b in zip(q, q[1:]+q[:1]): k = (min(a, b), max(a, b)); edge[k] = edge.get(k, 0)+1
bd = {v for k, c in edge.items() if c == 1 for v in k}
s = np.dot(P-KNEE, nz(ANK-KNEE)); cuff = ss(24, 30, s)*(P[:, 0] < 0); X = P+N*(1.7-.95*cuff)[:, None]; axis = nz(ANK-KNEE); X = np.array([x+axis*(31-np.dot(x-KNEE, axis)) if i in bd and s[i] > 22 else x for i, x in enumerate(X)])
t_ = (X-KNEE)@axis; c_ = KNEE+t_[:, None]*axis; rv = X-c_; rl = np.linalg.norm(rv, axis=1)[:, None]; kf = (ss(19, 25, t_)*(P[:, 0] < 0))[:, None]; ring = c_+rv/rl*(5.1-.5*ss(25, 28, t_)[:, None]); X = X*(1-kf)+ring*kf
for _ in range(24): X = np.array([X[i] if i in bd else .5*X[i]+.5*X[nbi[i]].mean(0) for i in range(len(X))])
lf = ss(-1, 4, P[:, 0]) * (P[:, 1] < -2); th_ = np.clip((-2-P[:, 1])/21, 0, 1)*np.pi/2; cp = np.array([10.5, 0, -1.5]); dome = np.stack([cp[0]+(X[:, 0]-cp[0])*np.cos(th_), -2-8*np.sin(th_), cp[2]+(X[:, 2]-cp[2])*np.cos(th_)], 1); X = X*(1-lf[:, None])+dome*lf[:, None]   # 反対の足は見えないので、丸く閉じる
s = np.dot(X-KNEE, axis); w = weights(X); Q = skin(X, w, rest); cl = mesh(Q*.01, poly); pin = cl.vertex_groups.new(name='pin'); pin.add([int(i) for i in np.where((X[:, 1] > 30) | (s > 25) | ((P[:, 0] > 2) & (P[:, 1] < -2)))[0]], 1, 'ADD')
m = cl.modifiers.new('cl', 'CLOTH'); c = m.settings; c.quality = 6; c.mass = .22; c.tension_stiffness = c.compression_stiffness = 12; c.shear_stiffness = 4; c.bending_stiffness = .02; c.shrink_min = -.10; c.vertex_group_mass = 'pin'; c.air_damping = 2
m.collision_settings.distance_min = .003; m.collision_settings.use_self_collision = True; m.collision_settings.self_distance_min = .004; m.point_cache.frame_end = 32; S.frame_end = 32
for k in range(1, 33): S.frame_set(k)
Q, NQ, t, lv, _, _ = read(cl); Q = Q/.01; t = lv[t]; A = ao(Q, NQ, BVHTree.FromPolygons(Q.tolist(), t.tolist()), 9, 48); R = unskin(Q, w, rest)
# 法線も元の姿勢へ戻す
M = sum(w[:, i, None, None]*b[0] for i, b in enumerate(rest)); N0 = np.einsum('nji,nj->ni', M, NQ); N0 /= np.linalg.norm(N0, axis=1)[:, None]
# 横の線：前後の中心からの向き（0=前、±1=横）
ax = np.where(X[:, 1] > KNEE[1], np.interp(X[:, 1], [KNEE[1], HIP[1]], [KNEE[0], HIP[0]]), np.interp(X[:, 1], [ANK[1], KNEE[1]], [ANK[0], KNEE[0]])); az = np.interp(X[:, 1], [ANK[1], KNEE[1], HIP[1], 17], [-.5, 1.5, 0, 0])
ax = np.where(X[:, 1] > -4, ax*(1-ss(-4, 10, X[:, 1])), ax); side = np.arctan2(-(X[:, 0]-ax), X[:, 2]-az)-1.95; side = np.where(side < -np.pi, side+2*np.pi, side); rad = np.hypot(X[:, 2]-az, X[:, 0]-ax)
np.savez(sys.argv[3]+'/pants.npz', p=R, n=N0, w=w, ao=A, t=t, uv=np.stack([side*rad, X[:, 1]], 1), s=np.where(P[:, 0] < 0, s, -99)); print('pants', len(R), len(t), np.isnan(R).any(), np.abs(R-X).max())
