"""ジャケットの表地のしわを、Blender の布の計算で作る。縫い目が縮んで寄る、あのしわ。 python shell.py [乱数の種]
横 0..9cm（ファスナーの端から）× 縦 20cm（上下はつながる）。出力 img/shell.webp: rg=傾き b=くぼみの影"""
import bpy, sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
seed = int(sys.argv[1]) if len(sys.argv) > 1 else 4; rng = np.random.default_rng(seed); H = .13; W, L = 9.1, 26.; nx, ny = int(W/H)+1, int(L/H)+1; K = .1  # 10倍の大きさで計算する
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.gravity = (0, 0, -1.2)
xs, ys = np.arange(nx)*H, np.arange(ny)*H; X, Y = np.meshgrid(xs, ys)
Z = sum(gaussian_filter(rng.standard_normal(X.shape), s)*s*k for s, k in ((2, .10), (6, .22), (14, .35))); Z *= np.clip(X/1.2, 0, 1)
ex = 1.0
me = bpy.data.meshes.new('c'); P = np.stack([X, Y, Z+.12*np.clip((X-.95)/.5, 0, 1)], 2).reshape(-1, 3)*K; q = lambda j, i: j*nx+i
me.from_pydata(P.tolist(), [], [(q(j, i), q(j, i+1), q(j+1, i+1), q(j+1, i)) for j in range(ny-1) for i in range(nx-1)]); o = bpy.data.objects.new('c', me); S.collection.objects.link(o)
pin = o.vertex_groups.new(name='pin'); shr = o.vertex_groups.new(name='shr')
for j in range(ny):
    for i in range(nx):
        x = xs[i]; w = 1. if i == 0 else .0; w = max(w, .0 if x < W-.2 else .5)
        if w: pin.add([q(j, i)], w, 'REPLACE')
        s = max(np.exp(-((x-.30)/.12)**2), np.exp(-((x-.95)/.12)**2)); v = .30+.70*s - .30*np.exp(-((x-4.5)/2.6)**2)*(.6+.4*np.sin(ys[j]*.9)); shr.add([q(j, i)], float(np.clip(v, 0, 1)), 'REPLACE')
m = o.modifiers.new('cl', 'CLOTH'); c = m.settings; c.quality = 8; c.mass = .15; c.tension_stiffness = c.compression_stiffness = 40; c.shear_stiffness = 12; c.bending_stiffness = 1.2; c.bending_model = 'ANGULAR'
c.vertex_group_mass = 'pin'; c.pin_stiffness = 1.; c.vertex_group_shrink = 'shr'; c.shrink_min = -.075; c.shrink_max = .055; c.air_damping = 3; m.collision_settings.distance_min = .003; m.collision_settings.use_self_collision = False
for s in (.30, .95):  # 縫い目は中わたに押さえられている
    pass
bpy.ops.mesh.primitive_plane_add(size=6, location=(.4, 1.3, -.012)); g = bpy.context.object; g.modifiers.new('k', 'COLLISION'); g.collision.thickness_outer = .002; g.collision.cloth_friction = 6
m.point_cache.frame_end = 60
for f in range(1, 46): S.frame_set(f)
a = np.array([v.co for v in o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.vertices]).reshape(ny, nx, 3)/K; z = a[..., 2]; print('z', z.min(), z.max(), z.std())
from scipy.interpolate import griddata, RectBivariateSpline
z = RectBivariateSpline(ys, xs, z)(np.linspace(0, 26, 1331), np.linspace(0, 9, 461)); z = gaussian_filter(z, (3.4, 3.0))*.80; n = 154  # 上下をつなぐ
z = z[100:100+1024+n]; t = np.linspace(0, 1, n)[:, None]; t = t*t*(3-2*t); z[:n] = z[1024:1024+n]*(1-t)+z[:n]*t; z = z[:1024]; h = 20/1024
dy = (np.roll(z, -1, 0)-np.roll(z, 1, 0))/(2*h); dx = np.gradient(z, 9/461, axis=1)
bl = lambda s: gaussian_filter(z, s, mode=('wrap', 'nearest'))
ao = np.clip(1-2.2*np.maximum(bl(8)-z, 0)-1.1*np.maximum(bl(24)-z, 0), .25, 1); print('slope', np.abs(dx).max(), np.abs(dy).max(), dy.std())
im = np.dstack([dx/2.4+.5, dy/2.4+.5, ao]); im = (im*255+rng.random(im.shape)).clip(0, 255).astype(np.uint8); Image.fromarray(im[::-1]).resize((512, 1024), Image.LANCZOS).save('../img/shell.webp', quality=93, method=6)
nn = np.dstack([-dx, -dy, np.ones_like(dx)]); nn /= np.linalg.norm(nn, axis=2, keepdims=True); l = np.array([-.6, .45, .66]); Image.fromarray(((nn@l).clip(0, 1)*ao*255).astype(np.uint8)[::-1]).resize((450, 1000)).save('../t/shell.png')
