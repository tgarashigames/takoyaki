"""噛まれた裏地：左の前の端と、スライダーの口のあいだに、余った布をはさんで計算する。 python uwagi_shiwa.py 作業フォルダ （uwagi.npz に S と SF を足す）"""
import bpy, sys, numpy as np
f = sys.argv[1]+'/uwagi.npz'; d = dict(np.load(f)); V, P, L, sg, YZ = d['V'], d['P'], d['lay'], d['sg'], float(d['YZ']); K = .1; rng = np.random.default_rng(5)
i = np.where((L == 0) & (np.abs(P[:, 0]) < 1e-6) & ((sg == -1) | (P[:, 1] < YZ)))[0]; i = i[np.argsort(P[i, 1])]; E = lambda y: np.stack([np.interp(y, P[i, 1], V[i, k]) for k in range(3)], -1)
na, nb = 60, 48; a, b = np.meshgrid(np.linspace(0, 1, na), np.linspace(0, 1, nb)); A = E(YZ+2.2+a*7.2)+np.array([1.0, 0, .1]); m = E(np.array(YZ+.9)); B = np.stack([m[0]+.05+(a-.5)*1.3, m[1]+0*a, m[2]+.55+.12*np.sin(a*31)], -1)
Q = A*(1-b[..., None])+B*b[..., None]; Q[..., 0] += -2.6*np.sin(np.pi*b**.8)*(.45+a*.55); Q[..., 2] += 1.5*np.sin(np.pi*b)**.6+rng.normal(0, .02, a.shape);
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.gravity = (0, 0, -3.); F = [(j*na+k, j*na+k+1, (j+1)*na+k+1, (j+1)*na+k) for j in range(nb-1) for k in range(na-1)]
me = bpy.data.meshes.new('s'); me.from_pydata((Q.reshape(-1, 3)*K).tolist(), [], F); o = bpy.data.objects.new('s', me); S.collection.objects.link(o); 
pin = o.vertex_groups.new(name='pin'); pin.add(list(range(na))+list(range((nb-1)*na, nb*na)), 1., 'REPLACE')
md = o.modifiers.new('c', 'CLOTH'); c = md.settings; c.shrink_min = -.55; c.quality = 6; c.mass = .12; c.tension_stiffness = c.compression_stiffness = 25; c.shear_stiffness = 6; c.bending_stiffness = .06; c.bending_model = 'ANGULAR'; c.vertex_group_mass = 'pin'; c.air_damping = 2; cs = md.collision_settings; cs.distance_min = .003; cs.use_self_collision = True; cs.self_distance_min = .010; cs.collision_quality = 2
# 下じき：上着の表面をなめらかにしたもの
xs, ys = np.meshgrid(np.arange(-9, 11, .5), np.arange(-4, 16, .5)); near = V[(L == 0)]; g = np.array([[near[np.argsort(np.hypot(near[:, 0]-m[0]-x, near[:, 1]-m[1]-y))[:6], 2].mean() for x in xs[0]] for y in ys[:, 0]]); n = xs.shape[1]; gm = bpy.data.meshes.new('g'); gm.from_pydata((np.stack([xs+m[0], ys+m[1], g+.35], -1).reshape(-1, 3)*K).tolist(), [], [(j*n+k, j*n+k+1, (j+1)*n+k+1, (j+1)*n+k) for j in range(n-1) for k in range(n-1)]); go = bpy.data.objects.new('g', gm); S.collection.objects.link(go); go.modifiers.new('k', 'COLLISION'); go.collision.thickness_outer = .004; go.collision.cloth_friction = 10
md.point_cache.frame_end = 60
for k in range(1, 46): S.frame_set(k)
a_ = np.empty(na*nb*3, np.float32); o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.vertices.foreach_get('co', a_); a_ = a_.reshape(-1, 3)/K; print(a_.min(0), a_.max(0), m); d['S'], d['SF'] = a_, np.array(F); np.savez_compressed(f, **d)
