"""人の形（うしろ姿）を作る。 python geo.py → build/geo.npz
セーター、ズボン、首と頭、両手、かみの毛。右腕だけは遊ぶときに骨で動かす。原点=両肩の高さ"""
import sys, bpy, numpy as np; sys.path.insert(0, 'src')
from body import *; from mathutils import Vector; from mathutils.bvhtree import BVHTree
Y0 = 53.5; O = np.array([0, Y0, 0])
# はじめの姿勢：両腕を下ろす。左(画面の左)は少し外、右は遊ぶ腕のもと
def aim(b, e, d): a = nz(TL(b)-HD(b)) if e is None else nz(e-HD(b)); d = nz(np.array(d, float)); c = np.cross(a, d); s = np.linalg.norm(c); return rot(c/s, np.arctan2(s, a@d))
R = {}; WR = {}
for sd, sg in (('L', -1), ('R', 1)):
    el, wr = HD('lowerarm01.'+sd), HD('wrist.'+sd); u = aim('upperarm01.'+sd, el, (sg*.13, -1, .03)); R['upperarm01.'+sd] = u
    f = nz(wr-el); d = nz(np.array([sg*.10, -1, -.16])); g = u@f; c = np.cross(g, d); s = np.linalg.norm(c); w = rot(c/s, np.arctan2(s, g@d)); R['lowerarm01.'+sd] = u.T@w@u
for sd, sg in (('L', -1), ('R', 1)): R['upperleg01.'+sd] = rot((0, 0, 1), -sg*.075)
P, M = pose(R); P = P-O
jo = lambda b, tail=False: (M[b][0]@(TL(b) if tail else HD(b))+M[b][1])-O
SR, ER, WRr, SL, EL, WL = jo('upperarm01.R'), jo('lowerarm01.R'), jo('wrist.R'), jo('upperarm01.L'), jo('lowerarm01.L'), jo('wrist.L')
print('S', SR, 'E', ER, 'W', WRr, 'len', np.linalg.norm(SR-ER), np.linalg.norm(ER-WRr), 'fing', jo('finger3-3.R', True), 'neck', jo('neck01'), 'hip', jo('upperleg01.R'), 'knee', jo('lowerleg01.R'))
# 骨ごとの重みをまとめる
sumw = lambda f: sum((W[b] for b in W if f(b)), np.zeros(len(V)))
isf = lambda b, s: b.endswith(s) and any(k in b for k in ('finger', 'metacarp', 'wrist'))
wU = {s: sumw(lambda b: b in ('upperarm01.'+s, 'upperarm02.'+s)) for s in 'LR'}; wF = {s: sumw(lambda b: b in ('lowerarm01.'+s, 'lowerarm02.'+s)) for s in 'LR'}; wH = {s: sumw(lambda b: isf(b, '.'+s)) for s in 'LR'}
wHead = sumw(lambda b: b in ('head', 'neck01', 'neck02', 'neck03') or sk['bones'][b]['parent'] and not b.endswith('x') and HD(b)[1] > 62)
wLeg = sumw(lambda b: 'leg' in b or 'foot' in b or 'toe' in b or 'pelvis' in b)
bpy.ops.wm.read_factory_settings(use_empty=True); SC = bpy.context.scene; K = .01
def mesh(P, f, k=K):
    me = bpy.data.meshes.new('m'); me.from_pydata((np.asarray(P)*k).tolist(), [], [list(map(int, q)) for q in f]); [setattr(q, 'use_smooth', True) for q in me.polygons]; o = bpy.data.objects.new('m', me); SC.collection.objects.link(o); return o
def read(o, k=K):
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles(); a = np.empty(len(e.vertices)*3, np.float32); e.vertices.foreach_get('co', a); n = np.empty_like(a); e.vertices.foreach_get('normal', n); t = np.empty(len(e.loop_triangles)*3, np.int32); e.loop_triangles.foreach_get('vertices', t); return a.reshape(-1, 3)/k, n.reshape(-1, 3), t.reshape(-1, 3)
def cut(keep, P=P):
    k = np.array([keep[f].all() for f in F]); fs = [f for f, q in zip(F, k) if q]; ids = np.unique(np.concatenate([np.array(f) for f in fs])); m = -np.ones(len(V), int); m[ids] = np.arange(len(ids)); return ids, [m[f] for f in fs]
def nearest_w(Q, ids_pts, ws):   # いちばん近い体の点から重みをもらう
    from mathutils.kdtree import KDTree
    kd = KDTree(len(ids_pts)); [kd.insert(Vector(p), i) for i, p in enumerate(ids_pts)]; kd.balance(); out = np.zeros((len(Q), ws.shape[1]))
    for i, q in enumerate(Q):
        r = kd.find_n(Vector(q), 6); d = np.array([x[2] for x in r])+.3; k = 1/d**2; out[i] = (ws[[x[1] for x in r]]*k[:, None]).sum(0)/k.sum()
    return out
bodyv = np.arange(13380); used = np.zeros(len(V), bool); used[np.unique(np.concatenate([np.array(f) for f in F]))] = True
col = mesh(P[:len(V)], [f for f in F]); 
def loose(ids, fs, off, frames, sub=1, P=P):
    bm = P[ids]; o = mesh(bm, fs); d = o.modifiers.new('s', 'SMOOTH'); d.iterations = 14; d.factor = .6; q, n, _ = read(o)
    q = q+n*(off(q) if callable(off) else off)[:, None] if callable(off) else q+n*off
    o2 = mesh(q, fs); d = o2.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = sub; q, n, t = read(o2)
    me = o2.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); pf = [list(p.vertices) for p in me.polygons]; bpy.data.objects.remove(o); bpy.data.objects.remove(o2); return q, pf
what = sys.argv[1] if len(sys.argv) > 1 else 'all'
# セーター：体をふくらませた形を、布の計算で少したるませる
arm = wU['L']+wF['L']+wU['R']+wF['R']; yb = P[:, 1]
keep = used & (wHead < .45) & (wH['L'] < .5) & (wH['R'] < .5) & (yb > -51)
keep &= ~((wHead > .2) & (yb > 7.5))
ids, fs = cut(keep)
q, pf = loose(ids, fs, lambda q: np.where(np.abs(q[:, 0]) > 17, 1.1, 1.4+.6*np.clip((-q[:, 1]-20)/25, 0, 1)), 0)
lo = np.array([p for p in q]); o = mesh(q*np.array([1, 1, 1]), pf)
g = o.vertex_groups.new(name='pin'); wn = nearest_w(q, P[ids], np.stack([wHead, wH['L']+wH['R']], 1)[ids])
e = {}
for f in pf:
    for a, b in zip(f, f[1:]+f[:1]): k = (min(a, b), max(a, b)); e[k] = e.get(k, 0)+1
bd = sorted({v for k, c in e.items() if c == 1 for v in k}); print('sweater', len(q), 'boundary', len(bd))
g.add(bd, 1, 'ADD')
cm = col.modifiers.new('c', 'COLLISION'); col.collision.thickness_outer = .003; col.collision.cloth_friction = 8
m = o.modifiers.new('cl', 'CLOTH'); s = m.settings; s.quality = 5; s.mass = .25; s.tension_stiffness = s.compression_stiffness = 15; s.shear_stiffness = 5; s.bending_stiffness = .35; s.vertex_group_mass = 'pin'; s.use_dynamic_mesh = False; s.shrink_min = -.055
c = m.collision_settings; c.distance_min = .003; c.collision_quality = 2
SC.frame_end = m.point_cache.frame_end = 70
for f in range(1, 61): SC.frame_set(f)
ss_ = o.modifiers.new('s', 'SMOOTH'); ss_.iterations = 1; ss_.factor = .4
sP, sN, sT = read(o); q0, _ = loose(ids, fs, lambda q: np.full(len(q), 1.2), 0, P=V-O); print('sweater done', np.isnan(sP).any(), sP.min(0), sP.max(0)); sW = nearest_w(q0, (V-O)[used], np.stack([wU['R'], wF['R'], wH['R'], wU['L']+wF['L']], 1)[used])
ed = np.array([(a, b) for f in pf for a, b in zip(f, f[1:]+f[:1])]); dg = np.bincount(np.r_[ed[:, 0], ed[:, 1]], minlength=len(sP))[:, None]
for _ in range(10): a = np.zeros_like(sW); np.add.at(a, ed[:, 0], sW[ed[:, 1]]); np.add.at(a, ed[:, 1], sW[ed[:, 0]]); sW = .4*sW+.6*a/np.maximum(dg, 1)

k = np.clip((np.abs(sP[:, 0])-7)/8, 0, 1)[:, None]; sW = sW*(k*k*(3-2*k))   # 首まわりは腕につられない
for _ in range(14):   # わきの下の、つぶれたしわをならす
    a = np.zeros_like(sP); np.add.at(a, ed[:, 0], sP[ed[:, 1]]); np.add.at(a, ed[:, 1], sP[ed[:, 0]]); w = np.exp(-(((np.abs(sP[:, 0])-16.5)/4)**2+((sP[:, 1]+14)/5)**2))[:, None]*.6; sP = sP*(1-w)+a/np.maximum(dg, 1)*w
fn = np.cross(sP[sT[:, 1]]-sP[sT[:, 0]], sP[sT[:, 2]]-sP[sT[:, 0]]); sN = np.zeros_like(sP); [np.add.at(sN, sT[:, c], fn) for c in range(3)]; sN /= np.maximum(np.linalg.norm(sN, axis=1), 1e-9)[:, None]
np.savez('build/sweater.npz', P=sP, N=sN, T=sT, W=sW, el=np.array([SR, ER, WRr, SL, EL, WL]))
# ズボン
ids, fs = cut(used & (yb < -40) & (wH['L']+wH['R']+arm < .1)); q, pf = loose(ids, fs, lambda q: 1.2+1.4*np.clip((-q[:, 1]-60)/40, 0, 1), 0, sub=0); o = mesh(q, pf); d = o.modifiers.new('s', 'SMOOTH'); d.iterations = 8; pP, pN, pT = read(o)
# 肌：首と頭（顔の側は見えない）、両手
def skin(keep, sub, P=P):
    ids, fs = cut(keep, P); o = mesh(P[ids], fs); d = o.modifiers.new('s', 'SUBSURF'); d.levels = sub; return read(o)
hP, hN, hT = skin(used & (yb > 1) & (wHead > .02) & (P[:, 2] > -8), 1)
np.savez('build/rest.npz', pP=pP, pN=pN, pT=pT, hP=hP, hN=hN, hT=hT)
# 手。指をそろえて差しこむ形(a)と、出たあとの開いた形(b)。手首が原点、+x=指の先
from itertools import product
def hand(sd, curl, thumb, spread, wrist=0.):
    Q = dict(R); fi = lambda i, j: f'finger{i}-{j}.{sd}'; k = [HD(fi(i, 1)) for i in (2, 3, 4, 5)]; w0 = HD('wrist.'+sd); ax = nz(k[1]-w0); acr = nz(k[3]-k[0]); back = nz(np.cross(acr, ax)); th = HD(fi(1, 1)); 
    if back@(nz(TL(fi(3, 3))-HD(fi(3, 1)))) > 0: back = -back      # 指は手のひら側へ少し曲がっている
    for i in (2, 3, 4, 5):
        for j in (1, 2, 3):
            d = nz(TL(fi(i, j))-HD(fi(i, j))); a = nz(np.cross(d, -back)); r = rot(a, curl[j-1]*(1+.10*(i-2)))
            if j == 1: r = rot(back, spread*(i-3.3)*np.sign(np.cross(back, acr)@ax))@r
            Q[fi(i, j)] = r
    d = nz(TL(fi(1, 3))-HD(fi(1, 1))); to = nz(ax*thumb[0]-acr*thumb[1]-back*thumb[2]); c = np.cross(d, to); Q[fi(1, 1)] = rot(c, np.arcsin(np.clip(np.linalg.norm(c), 0, 1))*thumb[3])
    H, MM = pose(Q); H = H-O; wm = MM['wrist.'+sd]; f = nz(wm[0]@ax); b = nz(wm[0]@back); b = nz(b-f*(b@f)); return H, wm[0]@w0+wm[1]-O, np.stack([f, np.cross(b, f), b])
out = {}
for nm, a in (('a', ((-.10, -.12, -.05), (.93, .30, .25, .95), -.02)), ('b', ((-.22, -.16, -.10), (.55, .80, .1, .7), .11))):
    H, w0, B = hand('R', *a[:2], a[2]); ids, fs = cut(used & (wH['R'] > .12) , H); o = mesh((H[ids]-w0)@B.T, fs); d = o.modifiers.new('s', 'SUBSURF'); d.levels = 1; out['P'+nm], out['N'+nm], out['T'] = read(o); print('hand', nm, out['P'+nm].min(0).round(1), out['P'+nm].max(0).round(1), len(out['P'+nm]))
    if nm == 'a': w3 = nearest_w(out['Pa'], (H[ids]-w0)@B.T, np.stack([sumw(lambda b: 'finger' in b and b[8] == '3' and b.endswith('.R')), wF['R']], 1)[ids]); out['tip'] = w3
np.savez('build/hand.npz', **out)
H, w0, B = hand('L', (.10, .12, .08), (.8, .35, .3, .8), .0); lP, lN, lT = skin(used & (wH['L'] > .12), 0, H); np.savez('build/lhand.npz', P=lP, N=lN, T=lT)
