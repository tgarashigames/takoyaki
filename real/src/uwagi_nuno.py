"""上着を布の計算で床に置く。 python uwagi_nuno.py 出力.npz [目の細かさ cm]
型紙は、前と後ろの2枚を脇で縫い合わせた形。x=右、y=えりの向き（すその下が 0）、z=上。前は x=0 で切れていて、YZ から下だけ閉まっている（ファスナー）"""
import bpy, sys, numpy as np
from scipy.spatial import Delaunay, cKDTree
class Path:   # 多角形の内側か
    def __init__(s, p): s.p = np.array(p, float)
    def contains_points(s, q):
        r = np.zeros(len(q), bool); a = s.p; b = np.roll(a, -1, 0)
        for (x0, y0), (x1, y1) in zip(a, b):
            if y0 != y1: r ^= ((y0 > q[:, 1]) != (y1 > q[:, 1])) & (q[:, 0] < (x1-x0)*(q[:, 1]-y0)/(y1-y0)+x0)
        return r
out, h = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else .8; K = .1; YZ = 27.; rng = np.random.default_rng(3); ss = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
R = [(0, 0), (20.5, 0), (21.5, 6.2), (26.5, 9), (27.5, 22), (27.5, 35), (33, 24), (41.5, 3.6), (41.2, -2.4), (49.2, .4), (50.2, 6.6), (43, 25), (34, 44), (28, 52), (22, 55.5), (8.6, 60.5), (8.2, 66.6)]
side = R[1:]   # ここは前と後ろを縫い合わせる（すそ、そで口、えりの上は開いている）
def dens(P): return np.concatenate([np.linspace(a, b, max(int(np.hypot(*np.subtract(b, a))/h), 1), endpoint=False) for a, b in zip(P[:-1], P[1:])]+[[P[-1]]])
def layer(top0, split):
    poly = R+[(4.5, top0+(66.8-top0)*.45 if split else 66.9), (0, top0)]; B = dens(poly+[poly[0]])[:-1]; g = Path(poly); xs, ys = np.arange(0, 52, h), np.arange(-3, 68, h*.866); X, Y = np.meshgrid(xs, ys); X[1::2] += h/2; I = np.stack([X.ravel(), Y.ravel()], 1); I = I+rng.normal(0, .06*h, I.shape); I = I[g.contains_points(I)]; I = I[cKDTree(B).query(I)[0] > h*.62]
    P = np.concatenate([B, I]); T = Delaunay(P).simplices; c = P[T].mean(1); T = T[g.contains_points(c)]; e1, e2 = P[T[:, 1]]-P[T[:, 0]], P[T[:, 2]]-P[T[:, 0]]; cr = e1[:, 0]*e2[:, 1]-e1[:, 1]*e2[:, 0]; T = T[np.abs(cr) > h*h*.02]; cr = cr[np.abs(cr) > h*h*.02]; T[cr < 0] = T[cr < 0][:, ::-1]; return P, T
def mirror(P, T, split):   # 左右をつなぐ。split なら YZ より上の x=0 は別々のまま
    mid = np.abs(P[:, 0]) < 1e-6; join = mid & (P[:, 1] < YZ) if split else mid; m = np.empty(len(P), int); m[join] = np.where(join)[0]; m[~join] = len(P)+np.arange((~join).sum()); Q = P[~join]*[-1, 1]; return np.concatenate([P, Q]), np.concatenate([T, m[T][:, ::-1]]), np.concatenate([np.ones(len(P)), -np.ones(len(Q))])
Pf, Tf, Sf = mirror(*layer(60., True), True); Pb, Tb, Sb = mirror(*layer(66.9, False), False)
L = Path(R); seam = dens(side); 
def dist(P, line): return cKDTree(line).query(P*np.array([0, 1])+np.abs(P)*np.array([1, 0]))[0]
df, db = dist(Pf, dens(side)), dist(Pb, dens(side)); mouth = lambda P: (P[:, 1] < .05) & (np.abs(P[:, 0]) < 20.3) | (np.abs(P[:, 0]) > 41.3) & (P[:, 1] < .3) & (P[:, 1] < -2.4+(np.abs(P[:, 0])-41.2)*.35+.1)
sf, sb = (df < 1e-6) & ~mouth(Pf), (db < 1e-6) & ~mouth(Pb); tr = cKDTree(Pf[sf]); idx = np.where(sf)[0]; mp = np.arange(len(Pb))+len(Pf); d, j = tr.query(Pb); w = sb & (d < 1e-4); mp[w] = idx[j[w]]; print('縫った', w.sum(), sb.sum())
V2 = np.concatenate([Pf, Pb]); lay = np.concatenate([np.zeros(len(Pf)), np.ones(len(Pb))]); sg = np.concatenate([Sf, Sb]); F = np.concatenate([Tf, mp[Tb][:, ::-1]]); use = np.unique(F); re_ = -np.ones(len(V2), int); re_[use] = np.arange(len(use)); V2, lay, sg, F = V2[use], lay[use], sg[use], re_[F]; dd = np.concatenate([df, db])[use]; print('点', len(V2), '面', len(F))
ax = np.abs(V2[:, 0]); y = V2[:, 1]; front = lay == 0
rib = np.where(ax < 24, ss(6.6, 6., y), 0); cu = (y-3.6)-(ax-41.5)*.345; rib = np.maximum(rib, np.where(ax > 36, ss(.5, 0, cu), 0)); top = np.where(front, 60.+np.minimum(ax/8.4, 1)**1.2*6.6, 66.9); rib = np.maximum(rib, np.where(ax < 9.5, ss(-6.9, -6.3, y-top), 0))
z = np.where(front, .5+2.6*np.sqrt(np.clip(dd/9, 0, 1)), .15); z = z+.12*np.sin(V2[:, 0]*.9+y*.5)*np.sin(y*.7)
P0 = np.stack([V2[:, 0], y, z], 1)
s = np.clip((y-YZ)/33, 0, 1.1); edge = front & (y > YZ-.01) & (ax < 1e-6); q = sg*ss(7, 0, ax)*front*(y > YZ-6); P1 = P0.copy(); P1[:, 0] += q*(1.*s+14.5*s**1.4); P1[:, 2] += np.where(front, (1.2*s+4.*ss(.55, .95, s))*ss(7, 0, ax), 0)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.gravity = (0, 0, -3.)
me = bpy.data.meshes.new('u'); me.from_pydata((P0*K).tolist(), [], F.tolist()); o = bpy.data.objects.new('u', me); S.collection.objects.link(o); o.shape_key_add(name='a'); k = o.shape_key_add(name='b'); k.data.foreach_set('co', (P1*K).astype(np.float32).ravel()); k.value = 0; k.keyframe_insert('value', frame=1); k.value = 1; k.keyframe_insert('value', frame=30)
pin = o.vertex_groups.new(name='pin'); shr = o.vertex_groups.new(name='shr'); tk = o.vertex_groups.new(name='tk')
soft = (np.sin(V2[:, 0]*.33+1.3*np.sin(y*.21))*np.sin(y*.27+.8)*.5+.5)
for i in range(len(V2)):
    if edge[i] and y[i] < 54: pin.add([i], 1. if y[i] > YZ+2 else .4, 'REPLACE')
    shr.add([i], float(np.clip(.42*(.6+.4*soft[i])*(1-rib[i])+.0+rib[i]*(.92 if y[i] < 40 else .5), 0, 1)), 'REPLACE'); tk.add([i], float(rib[i]), 'REPLACE')
m = o.modifiers.new('cl', 'CLOTH'); c = m.settings; c.quality = 7; c.mass = .2; c.tension_stiffness = c.compression_stiffness = 35; c.shear_stiffness = 10; c.bending_stiffness = .9; c.bending_model = 'ANGULAR'; c.vertex_group_mass = 'pin'; c.pin_stiffness = 1.; c.vertex_group_shrink = 'shr'; c.shrink_min = -.16; c.shrink_max = .17; c.air_damping = 2
cs = m.collision_settings; cs.distance_min = .006; cs.use_self_collision = True; cs.self_distance_min = .014; cs.self_friction = 5; cs.collision_quality = 3
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 3, -.01)); g = bpy.context.object; g.modifiers.new('k', 'COLLISION'); g.collision.thickness_outer = .004; g.collision.cloth_friction = 8
N = 75; m.point_cache.frame_end = N
import time; t0 = time.time()
for f in range(1, N+1):
    S.frame_set(f)
    if f % 15 == 0: print(f, round(time.time()-t0, 1), flush=True)
a = np.empty(len(V2)*3, np.float32); ob = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); ob.data.vertices.foreach_get('co', a); a = a.reshape(-1, 3)/K; print('範囲', a.min(0), a.max(0))
np.savez_compressed(out, V=a, F=F, P=V2, lay=lay, sg=sg, rib=rib, edge=edge, top=top, YZ=YZ)
