"""トレーナーの袖を、まくり上げたときのしわを布の計算で作る。 python sleeve.py 作業フォルダ
袖口の位置 c（手首からの cm）を C0 から C1 まで動かし、NF 枚の形を残す。遊ぶときは、となりの2枚をなめらかにつなぐ"""
import bpy, sys, numpy as np
from mathutils import Vector; from mathutils.bvhtree import BVHTree
W = sys.argv[1]; C0, C1, NF, STEP = -2.5, 16.5, 14, 9; NA, L, CUF = 56, 34., 5.5
A = np.load(W+'/arm.npz'); P, t = A['pa'], A['t']
# 前腕の断面：場所 s と向き θ ごとの半径と中心
S_ = np.arange(-4, 23, 1.); th = np.arange(NA)/NA*2*np.pi; cen, rad = [], []
for s in np.clip(S_, .5, 21.5):
    q = P[np.abs(P[:, 2]-s) < .8][:, :2]; c = (q.min(0)+q.max(0))/2; a = np.arctan2(q[:, 1]-c[1], q[:, 0]-c[0]); r = np.hypot(*(q-c).T); o = np.argsort(a); cen.append(c); rad.append(np.interp(th, a[o], r[o], period=2*np.pi))
cen, rad = np.array(cen), np.array(rad); k = np.array([1, 2, 3, 2, 1])/9; sm = lambda a: np.stack([np.convolve(np.pad(a[:, i], 2, 'edge'), k, 'valid') for i in range(a.shape[1])], 1); cen, rad = sm(cen), sm(rad)
def arm(s):
    s = np.clip(s, -4, 22); i = min(int(s+4), len(S_)-2); f = s+4-i; return cen[i]*(1-f)+cen[i+1]*f, rad[i]*(1-f)+rad[i+1]*f
def ring(s, r, z=None): c, _ = arm(s); return np.stack([c[0]+r*np.cos(th), c[1]+r*np.sin(th), np.full(NA, s if z is None else z)], 1)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; K = .01
def mesh(P, f):
    me = bpy.data.meshes.new('m'); me.from_pydata((P*K).tolist(), [], f); [setattr(q, 'use_smooth', True) for q in me.polygons]; o = bpy.data.objects.new('m', me); S.collection.objects.link(o); return o
quads = lambda n: [(j*NA+i, j*NA+(i+1) % NA, (j+1)*NA+(i+1) % NA, (j+1)*NA+i) for j in range(n-1) for i in range(NA)]
zs = np.arange(-4, 52, 1.); body = mesh(np.concatenate([ring(min(z, 22), arm(z)[1]*(1+.012*max(z-22, 0)), z) for z in zs]), quads(len(zs))); body.modifiers.new('c', 'COLLISION'); body.collision.thickness_outer = .002; body.collision.cloth_friction = 3
# 袖。m=袖口からの長さ。はじめの2段は袖口の内側
ms = np.concatenate([[-1.6, -.5], [0., .25], np.arange(.9, CUF, .9), [CUF], np.arange(CUF+.6, L+.01, .6)]); n = len(ms); fw = np.random.default_rng(3)
def shape(c):
    R = []
    top = L-2.5+.42*(c-C0)
    for m in ms:
        if m <= CUF:
            s = c+abs(m) if m < 0 else c+m; _, r = arm(s); g = np.maximum(r+.22, .55*r+.45*3.35+.2) + (.30 if m > .1 else .16 if m >= 0 else -.05 if m > -1 else -.08); e = .10*np.sin(2*th+.6)+.06*np.sin(3*th+2)
            R.append(ring(s, g+e, s-(.12 if m == 0 else 0)))
        else:
            u = (m-CUF)/(L-CUF); s = c+CUF+(top-c-CUF)*u; _, r = arm(s); b = min(1, (m-CUF)/2.2); base = np.maximum(r+.22, .55*r+.45*3.35+.2)+.30; w = 6.0+1.5*u+.55*np.sin(m*1.45+1.3*np.sin(th+m*.2)+.6*np.sin(2*th+1))*(0 if c > C0 else 1)
            q = ring(s, base*(1-b)+w*b); q[:, 1] -= .9*b; R.append(q)
    return np.concatenate(R)
cs = np.linspace(C0, C1, NF); o = mesh(shape(C0), quads(n)); o.shape_key_add(name='b')
for i, c in enumerate(cs[1:], 1):
    kb = o.shape_key_add(name=str(i)); kb.data.foreach_set('co', (shape(c)*K).astype(np.float32).ravel()); f = 20+(i-1)*STEP
    for ff, v in ((f, 0.), (f+STEP-2, 1.), (f+STEP, 1.), (f+2*STEP-2, 0.)): kb.value = v; kb.keyframe_insert('value', frame=ff)
for fc in (o.data.shape_keys.animation_data.action.layers[0].strips[0].channelbags[0].fcurves):
    for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
idx = [j*NA+i for j in range(n) for i in range(NA) if ms[j] <= CUF or j >= n-1]; g = o.vertex_groups.new(name='pin'); g.add(idx, 1, 'ADD')
m = o.modifiers.new('cl', 'CLOTH'); q = m.settings; q.quality = 5; q.mass = .30; q.tension_stiffness = q.compression_stiffness = 18; q.shear_stiffness = 6; q.bending_stiffness = 6.; q.bending_damping = 2.; q.vertex_group_mass = 'pin'; q.air_damping = 2.5; q.pin_stiffness = 5
z = m.collision_settings; z.collision_quality = 2; z.distance_min = .0025; z.use_self_collision = True; z.self_distance_min = .004; z.self_friction = 8
S.gravity = (0, -9.8, -1.5); end = 20+(NF-1)*STEP; S.frame_end = m.point_cache.frame_end = end+1; out = []
for f in range(1, end+1):
    S.frame_set(f)
    if f >= 20 and (f-20) % STEP == 0:
        e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); a = np.empty(len(e.vertices)*3, np.float32); e.vertices.foreach_get('co', a); out.append(a.reshape(-1, 3)/K); print('frame', f, np.isnan(a).any(), out[-1].min(0).round(1), out[-1].max(0).round(1), flush=True)
# 細かいざらつきをならし、腕が布から出ないようにする
fix = np.repeat(ms <= CUF, NA)
for a in out:
    for _ in range(3):
        G = a.reshape(n, NA, 3); H = (np.roll(G, 1, 1)+np.roll(G, -1, 1)+np.concatenate([G[:1], G[:-1]])+np.concatenate([G[1:], G[-1:]]))/4; a[~fix] = (.45*G+.55*H).reshape(-1, 3)[~fix]
    for i in np.where(~fix)[0]:
        c, r = arm(a[i, 2]); d = a[i, :2]-c; l = np.hypot(*d); need = np.interp(np.arctan2(d[1], d[0]), th, r, period=2*np.pi)*(1+.012*max(a[i, 2]-22, 0))+.35
        if l < need: a[i, :2] = c+d/l*need
out = np.array(out); t2 = np.array([[a, b, c] for a, b, c, d in quads(n)]+[[a, c, d] for a, b, c, d in quads(n)])
AO = []; rng = np.random.default_rng(1)
for Q in out:
    bv = BVHTree.FromPolygons(Q.tolist(), t2.tolist()); G = Q.reshape(n, NA, 3); du = np.roll(G, -1, 1)-np.roll(G, 1, 1); dv = np.gradient(G, axis=0); N = np.cross(du, dv).reshape(-1, 3); N /= np.linalg.norm(N, axis=1)[:, None]+1e-9; r = []
    for p, q in zip(Q, N):
        d = rng.standard_normal((40, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; d += q; d /= np.linalg.norm(d, axis=1)[:, None]+1e-6; w = Vector(p+q*.1); r.append(np.mean([1 if (h := bv.ray_cast(w, Vector(c), 4))[0] is None else (h[3]/4)**.5*.8 for c in d]))
    AO.append(r)
np.savez(W+'/sleeve.npz', p=out, ao=np.array(AO), ms=ms, na=NA, c=cs, t=t2, nsign=1); print('ok', out.shape)
