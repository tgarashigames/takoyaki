"""腕と手の形を作る。 python arm.py base.obj default.mhskel default_weights.mhw 作業フォルダ
形は MakeHuman（CC0）。できる形は「腕の座標」：原点=手首、+z=ひじの向き(s)、+y=手の甲、x=残り。長さは cm。左腕を作り、右は鏡にする"""
import bpy, sys, json, numpy as np
from mathutils import Vector; from mathutils.bvhtree import BVHTree
V, T, F, g = [], [], [], None
for l in open(sys.argv[1]):
    p = l.split()
    if not p: continue
    if p[0] == 'v': V.append([float(a)*10 for a in p[1:4]])
    elif p[0] == 'vt': T.append([float(a) for a in p[1:3]])
    elif p[0] == 'g': g = p[1]
    elif p[0] == 'f' and g == 'body': F.append([tuple(int(a or 0)-1 for a in q.split('/')[:2]) for q in p[1:]])
V, T = np.array(V), np.array(T); sk = json.load(open(sys.argv[2])); wt = json.load(open(sys.argv[3]))['weights']
J = lambda n: V[sk['joints'][n]].mean(0); nz = lambda v: v/np.linalg.norm(v); H = lambda b: J(sk['bones'][b]['head']); E = lambda b: J(sk['bones'][b]['tail'])
wr, el = H('wrist.L'), H('lowerarm01.L'); print('forearm', np.linalg.norm(el-wr))
def rot(ax, t): x, y, z = nz(ax); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
# 手の甲の向き：指のつけ根4つの面から
k = [H(f'finger{i}-1.L') for i in (2, 3, 4, 5)]; ax = nz(el-wr); acr = nz(k[3]-k[0]); back = nz(np.cross(acr, k[1]-wr)); side_ = nz(np.cross(ax, back))
if back[1] < 0: back = -back
print('back', back, 'ax', ax)
Z = ax; Y = nz(back-Z*(back@Z)); X = np.cross(Y, Z); B = np.stack([X, Y, Z])
W = {b: np.zeros(len(V)) for b in wt}
for b, l in wt.items():
    if len(l): a = np.array(l); W[b][a[:, 0].astype(int)] = a[:, 1]
def pose(curl, thumb, spread=0., wrist=-.2):
    M = {}
    def m(b):
        if b in M: return M[b]
        par = sk['bones'][b]['parent'] if b.endswith('.L') and ('finger' in b or 'metacarpal' in b or 'wrist' in b) else None
        P = m(par) if par and ('finger' in par or 'metacarpal' in par or 'wrist' in par) else (np.eye(3), np.zeros(3)); R = np.eye(3)
        if b.startswith('finger'):
            i, j = int(b[6]), int(b[8]); d = nz(E(b)-H(b))
            if i == 1: a = nz(np.cross(d, nz(k[1]+k[2]-2*H(b)))); R = rot(a, thumb[j-1])
            else: a = nz(np.cross(d, -back)); R = rot(a, curl[j-1]*(1+.12*(i-2)))
            if b == 'finger1-1.L':   # 親指を、人さし指の横にそえる
                rd = nz(k[0]-k[3]); to = nz(-ax*.86+rd*.42-back*.20); v = np.cross(d, to); R = rot(v, np.arccos(np.clip(d@to, -1, 1))*.85) @ R
            if j == 1 and i > 1: R = rot(back, spread*(i-3.4)) @ R
        if b == 'wrist.L': R = rot(nz(np.cross(-ax, -back)), wrist)
        h = H(b); M[b] = (P[0]@R, P[0]@(h-R@h)+P[1]); return M[b]
    Q = np.zeros_like(V); s = np.zeros(len(V))
    for b, w in W.items():
        if w.max() == 0: continue
        R, t = m(b) if b.endswith('.L') and ('finger' in b or 'metacarpal' in b or 'wrist' in b) else (np.eye(3), np.zeros(3)); Q += w[:, None]*(V@R.T+t); s += w
    return np.where(s[:, None] > 0, Q/np.maximum(s, 1e-6)[:, None], V)
S = bpy.context.scene; bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
loc = (V-wr)@B.T; fs = [f for f in F if (loc[[v for v, _ in f]][:, 2] < 23).all() and np.hypot(loc[[v for v, _ in f]][:, 0], loc[[v for v, _ in f]][:, 1]).max() < 14 and V[f[0][0]][0] > 0]; ids = sorted({v for f in fs for v, _ in f}); mp = {v: i for i, v in enumerate(ids)}; print('verts', len(ids))
def sub(P):
    me = bpy.data.meshes.new('m'); me.from_pydata(P.tolist(), [], [[mp[v] for v, _ in f] for f in fs]); [setattr(q, 'use_smooth', True) for q in me.polygons]
    o = bpy.data.objects.new('m', me); S.collection.objects.link(o); d = o.modifiers.new('s', 'SUBSURF'); d.levels = 1; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles()
    a = np.empty(len(e.vertices)*3, np.float32); e.vertices.foreach_get('co', a); n = np.empty_like(a); e.vertices.foreach_get('normal', n); t = np.empty(len(e.loop_triangles)*3, np.int32); e.loop_triangles.foreach_get('vertices', t); return a.reshape(-1, 3), n.reshape(-1, 3), t.reshape(-1, 3)
def ao(P, N, t, dist=6, n=64):
    bv = BVHTree.FromPolygons(P.tolist(), t.tolist()); rng = np.random.default_rng(1); r = np.empty(len(P))
    for i, (p, q) in enumerate(zip(P, N)):
        d = rng.standard_normal((n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; d += q; d /= np.linalg.norm(d, axis=1)[:, None]+1e-6; o = Vector(p+q*.06); r[i] = np.mean([1 if (h := bv.ray_cast(o, Vector(c), dist))[0] is None else (h[3]/dist)**.5*.8 for c in d])
    return r
rest = sub(loc[ids])   # 元の姿勢。つめや関節の場所を決めるのに使う
out = {}
for nm, c, th in (('a', (-.12, -.20, -.08), (-.05, 0, .05)), ('b', (.14, .22, .16), (.12, .12, .12))):
    q = (pose(c, th, .03)-wr)@B.T; P, N, t = sub(q[ids]); out['p'+nm] = P; out['n'+nm] = N; out['ao'+nm] = ao(P, N, t)
# 色を塗る目印：つめ、関節、手のひら
R, RN, _ = rest; L = lambda p: (p-wr)@B.T; nail = np.full(len(R), 9.); nd = np.zeros((len(R), 2)); kn = np.zeros(len(R))
for i in range(1, 6):
    a, b = L(H(f'finger{i}-3.L')), L(E(f'finger{i}-3.L')); d = nz(b-a); m1 = L(H(f'finger{i}-2.L')); m0 = L(H(f'finger{i}-1.L'))
    near = np.linalg.norm(np.cross(R-a, d), axis=1) < 1.3; tt = (R-a)@d; up = np.array([0, 1., 0]) if i > 1 else None
    if i == 1:  # 親指のつめは、指の横向きの面にある
        up = nz(np.cross(d, nz(L(k[1])-L(k[0])+[0, 0, 0]))); up = up if up[1] > 0 else -up
    up = nz(up-d*(up@d)); sd = np.cross(d, up); tip = tt[near & (tt > 0)].max(); w_ = .52 if i == 1 else .42 if i < 5 else .34; ln = .62 if i == 1 else .5
    u = ((R-a)@sd)/w_; v = (tt-(tip-ln-.12))/ln; r = (np.abs(u)**3+np.abs(v)**3)**(1/3); ok = near & (RN@up > .1); nail = np.where(ok, np.minimum(nail, r), nail)
    for p, rr, kk in ((a, .55, .8), (m1, .7, 1.), (m0, .9, .8)): kn = np.maximum(kn, kk*np.exp(-(np.linalg.norm(R-p-up*.5, axis=1)/rr/1.3)**2)*(RN@up > 0))
out.update(rest=R, rn=RN, nail=nail, kn=kn, t=t); np.savez(sys.argv[4]+'/arm.npz', **out)
print(len(R), len(t))
