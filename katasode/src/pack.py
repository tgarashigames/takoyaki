"""描くための形を1つにまとめる。 python pack.py → img/shape.bin, shape.json"""
import sys, json, bpy, numpy as np; from mathutils import Vector; from mathutils.bvhtree import BVHTree
s = np.load('build/sweater.npz'); r = np.load('build/rest.npz'); g = np.load('build/garment.npz'); h = np.load('build/hand.npz'); l = np.load('build/lhand.npz'); SR, ER, WR, SL, EL, WL = s['el']
nz = lambda v: v/np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
def ao(P, N, bv, dist=11, n=40):
    rng = np.random.default_rng(1); o = np.empty(len(P)); D = nz(rng.standard_normal((n, 3)))
    for i, (p, q) in enumerate(zip(P, N)):
        a = 0
        for d in D: a += (lambda x: 1 if x[0] is None else (x[3]/dist)**.6*.8)(bv.ray_cast(Vector(p+q*.12), Vector(nz(d+q*1.01)), dist))
        o[i] = a/n
    return o
bin_, meta = [], {}; off = 0
def put(k, a, t):
    global off
    b = np.ascontiguousarray(a, t).tobytes(); b += b'\0'*(-len(b) % 4); meta[k] = [off, int(np.size(a)), t]; bin_.append(b); off += len(b)
i8 = lambda n: np.clip(np.round(n*127), -127, 127)
# 体：セーター0 ズボン1 肌2 かみ3
P, N, T, W, K, UV = [], [], [], [], [], []; b0 = 0
def add(p, n, t, w, k, uv): global b0; P.append(p); N.append(n); T.append(t+b0); W.append(w); K.append(np.full(len(p), k)); UV.append(uv); b0 += len(p)
sp, sn, st, sw = s['P'], s['N'], s['T'], s['W']; arm = sw[:, 0]+sw[:, 1]+sw[:, 2]; larm = sw[:, 3]
tz = sp[st].mean(1); vis = ~((tz[:, 2] < -9) & (np.abs(tz[:, 0]) < 13)); st = st[vis]   # 胸の側は見えない
ta = arm[st].mean(1) > .5; tl = larm[st].mean(1) > .5
def sub(mask, uvf, wr=False):
    t = st[mask]; ids, inv = np.unique(t, return_inverse=True); t = inv.reshape(-1, 3); uv = uvf(sp[ids]); p, n, w = sp[ids], sn[ids], sw[ids]
    if wr:   # 輪の継ぎ目をまたぐ三角は、点を増やして模様をつなぐ
        per = wr; u = uv[t][:, :, 0]; bad = u.max(1)-u.min(1) > per/2; ex = {}; q = t.copy(); ep = []
        for i in np.where(bad)[0]:
            for c in range(3):
                v = t[i, c]
                if uv[v, 0] < 0: ex.setdefault(v, len(ids)+len(ex)); q[i, c] = ex[v]
        e = np.array(list(ex), int); uv = np.concatenate([uv, uv[e]+[per, 0]]); p, n, w = [np.concatenate([a, a[e]]) for a in (p, n, w)]; t = q
    add(p, n, t, w[:, :3], 0, uv)
sub(~ta & ~tl, lambda p: np.stack([p[:, 0]+np.sign(p[:, 0])*np.clip(6-p[:, 2], 0, 20)*np.clip((np.abs(p[:, 0])-9)/6, 0, 1), p[:, 1]], 1))
def auv(S, E, Wr):
    def f(p):
        a = nz(E-S); k = (p-S)@a > np.linalg.norm(E-S); b = nz(Wr-E); L1 = np.linalg.norm(E-S); v = np.where(k, L1+(p-E)@b, (p-S)@a); c = np.where(k[:, None], E+((p-E)@b)[:, None]*b, S+((p-S)@a)[:, None]*a); d = p-c; return np.stack([np.arctan2(d[:, 0]*np.sign(S[0]), d[:, 2])*5.6, -v], 1)
    return f
sub(ta, auv(SR, ER, WR), 2*np.pi*5.6); sub(tl, auv(SL, EL, WL), 2*np.pi*5.6)
p, n, t = r['pP'], r['pN'], r['pT']; t = t[(p[t].mean(1)[:, 1] < -46) & (p[t].mean(1)[:, 1] > -128) & (n[t].mean(1)[:, 2] > -.55)]; ids, inv = np.unique(t, return_inverse=True); add(p[ids], n[ids], inv.reshape(-1, 3), np.zeros((len(ids), 3)), 1, p[ids][:, :2])
p, n, t = r['hP'], r['hN'], r['hT']; t = t[(n[t].mean(1)[:, 2] > -.6) & (p[t].mean(1)[:, 1] < 27) & ((np.abs(p[t].mean(1)[:, 0]) < 8.2) | (p[t].mean(1)[:, 1] > 12))]; ids, inv = np.unique(t, return_inverse=True); p, n, t = p[ids], n[ids], inv.reshape(-1, 3); add(p, n, t, np.zeros((len(p), 3)), 2, p[:, :2])
# かみ：頭の後ろを少しふくらませる。えりあしは、まん中が少し下がる
line = 11.2-1.6*np.exp(-(p[:, 0]/2.2)**2)+np.clip(np.abs(p[:, 0])-4.5, 0, 9)*.55+np.clip(-1.5-p[:, 2], 0, 9)*1.3; hgt = p[:, 1]-line; ear = (np.abs(p[:, 0]) > 6.7) & (p[:, 1] < 23.2) & (p[:, 2] < 3.4)
hh = np.where(ear, -1, hgt); k = (hh[t] > -.6).all(1); ids, inv = np.unique(t[k], return_inverse=True); q = p[ids]; ho = np.clip(hh[ids], 0, 9); th = 1.75*(1-np.exp(-ho/2.6))+.10*np.sin(q[:, 0]*2.3+q[:, 1]*.6)*np.clip(ho, 0, 1)
add(q+n[ids]*(th[:, None]-.05*(ho < .05)[:, None]), n[ids], inv.reshape(-1, 3), np.zeros((len(ids), 3)), 3, np.stack([q[:, 0], ho], 1))
add(l['P'], l['N'], l['T'], np.zeros((len(l['P']), 3)), 2, l['P'][:, :2])
P, N, T, W, K, UV = map(np.concatenate, (P, N, T, W, K, UV)); print('body', len(P), len(T), [int((K == i).sum()) for i in range(4)]); assert len(P) < 65536
bv = BVHTree.FromPolygons(P.tolist(), T.tolist()); A = ao(P, N, bv)
f = N[T].mean(1); fn = np.cross(P[T[:, 1]]-P[T[:, 0]], P[T[:, 2]]-P[T[:, 0]]); print('winding', ((f*fn).sum(1) > 0).mean())
put('bp', P*200, 'i2'); put('bn', np.c_[i8(nz(N)), K], 'i1'); put('bw', np.c_[np.clip(W, 0, 1)*255, A*255], 'u1'); put('bu', UV*300, 'i2'); put('bt', T, 'u2')
hv = lambda k: ao(h['P'+k], h['N'+k], BVHTree.FromPolygons(h['P'+k].tolist(), h['T'].tolist()), 5, 32)
put('ha', h['Pa']*1000, 'i2'); put('hb', h['Pb']*1000, 'i2'); put('hna', np.c_[i8(nz(h['Na'])), hv('a')*127], 'i1'); put('hnb', np.c_[i8(nz(h['Nb'])), hv('b')*127], 'i1'); put('ht', h['T'], 'u2')
# 上着
put('cv', g['V']*200, 'i2'); put('cq', g['Q'], 'u2'); put('cu', np.c_[g['U']*200, g['part']*100], 'i2'); put('rr', g['ringR'], 'u2'); put('rl', g['ringL'], 'u2'); put('cb', g['B'], 'u2'); put('fr', g['FR'], 'u2'); put('fl', g['FL'], 'u2'); put('co', g['CO'], 'u2')
meta['nring'] = list(g['ringR'].shape); meta['nb'] = list(g['B'].shape); meta['nf'] = list(g['FR'].shape); meta['nco'] = list(g['CO'].shape)
# 体の背中がわの高さ。布がのる面
X0, Y0, NX, NY = -30, -112, 62, 130; H = np.full((NY, NX), -40.); k = (W[:, 0]+W[:, 1]+W[:, 2] < .45)
bb = BVHTree.FromPolygons(P.tolist(), T[k[T].all(1)].tolist())
for j in range(NY):
    for i in range(NX):
        x = bb.ray_cast(Vector((X0+i, Y0+j, 60)), Vector((0, 0, -1)))
        if x[0] is not None: H[j, i] = x[0][2]
put('hm', np.round(np.clip(H, -40, 40)*100), 'i2'); meta['hm0'] = [X0, Y0, NX, NY]; meta['arm'] = np.round(np.array([SR, ER, WR, SL, EL, WL]), 3).tolist()
open('img/shape.bin', 'wb').write(b''.join(bin_)); json.dump(meta, open('img/shape.json', 'w')); print('bytes', off)
