"""玄関の写真を焼く。 python room.py bg|env 出力 サンプル数
x=右 y=上 z=手前（人の背中のほう）、cm。人は原点に、戸口を向いて立つ。床は y=-140。カメラは gl.js と同じ値"""
import bpy, sys, numpy as np; from mathutils import Vector, Matrix
mode, out, spp = sys.argv[1], sys.argv[2], int(sys.argv[3])
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
def mat(c, r=.6, e=None, s=0, **k):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r
    if e: b.inputs['Emission Color'].default_value = (*e, 1); b.inputs['Emission Strength'].default_value = s
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = v
    return m
def noise(m, sc, d, c2=None, stretch=(1, 1, 1)):
    t = m.node_tree; N = lambda n: t.nodes.new(n); co = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch; t.links.new(co.outputs['Object'], mp.inputs[0]); x = N('ShaderNodeTexNoise'); x.inputs['Scale'].default_value = sc; x.inputs['Detail'].default_value = 8; t.links.new(mp.outputs[0], x.inputs['Vector']); b = t.nodes['Principled BSDF']
    if d: u = N('ShaderNodeBump'); u.inputs['Distance'].default_value = d; u.inputs['Strength'].default_value = .5; t.links.new(x.outputs[0], u.inputs['Height']); t.links.new(u.outputs[0], b.inputs['Normal'])
    if c2: r = N('ShaderNodeMix'); r.data_type = 'RGBA'; r.inputs[6].default_value = b.inputs['Base Color'].default_value; r.inputs[7].default_value = (*c2, 1); g = N('ShaderNodeMapRange'); g.inputs[1].default_value = .35; g.inputs[2].default_value = .65; t.links.new(x.outputs[0], g.inputs[0]); t.links.new(g.outputs[0], r.inputs[0]); t.links.new(r.outputs[2], b.inputs['Base Color'])
    return m
def box(c, s, m, bev=.6):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.data.materials.append(m)
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 2
    return o
wall = noise(mat((.50, .44, .36), .9), .5, .12, (.46, .40, .33)); wood = noise(mat((.115, .055, .028), .42), .22, .05, (.065, .030, .016), (3.2, .16, 1)); lite = noise(mat((.36, .22, .12), .5), .2, .04, (.27, .155, .08), (.2, 3, 1)); blk = mat((.02, .02, .02), .35); brass = mat((.55, .42, .22), .3, Metallic=1.); tile = noise(mat((.16, .15, .14), .5), .3, .06, (.12, .115, .11)); F = -140; DZ = -125
box((0, 40, DZ-6), (520, 400, 10), wall, 0); box((0, F-5, 100), (520, 10, 520), tile, 0); box((0, 118, 100), (520, 6, 520), mat((.6, .57, .52), .9), 0); box((-150, 0, 100), (10, 300, 520), wall, 0); box((165, 0, 100), (10, 300, 520), wall, 0); box((0, 0, 380), (520, 300, 6), wall, 0)
# 戸。たての板と、細長いすりガラス
x0, w, h = -8, 96, 226; box((x0, F+h/2, DZ), (w+16, h+10, 12), blk, 1); 
for i in range(6): box((x0-w/2+w/12+i*w/6, F+h/2, DZ+5), (w/6-.7, h-2, 6), wood, .5)
glass = mat((0, 0, 0), .4, (.80, .91, 1.), 2.1)
for y in (-88, -40, 8, 56): box((x0+34, y, DZ+8.4), (13, 38, 1.4), glass, .4); box((x0+34, y, DZ+7.6), (16, 41, 1.6), blk, .4)
box((x0-38, -52, DZ+13), (3.2, 46, 3.2), brass, 1.4); [box((x0-38, y, DZ+10), (2, 2, 6), brass, .5) for y in (-32, -72)]; box((x0-38, -18, DZ+9), (5, 9, 2), brass, .8)
# 右の下駄箱と小物
box((92, F+48, DZ+36), (70, 96, 62), lite, .8); box((92, F+97.5, DZ+36), (74, 3, 66), wood, .6); box((74, F+48, DZ+67.4), (.7, 88, .6), blk, 0); box((70, F+56, DZ+68), (1.4, 14, 2), blk, .5)
cer = noise(mat((.55, .60, .60), .25), .4, .05, (.45, .52, .54)); P = [(0, 0), (8, 0), (10, 5), (10, 12), (7, 19), (4, 23), (4.6, 26), (3.6, 26)]; n = 40; V = [(68+r*np.cos(a), F+99+y, DZ+42+r*np.sin(a)) for r, y in P for a in np.arange(n)/n*2*np.pi]; me = bpy.data.meshes.new('v'); me.from_pydata([tuple(map(float, v)) for v in V], [], [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for j in range(len(P)-1) for i in range(n)]); [setattr(q, 'use_smooth', True) for q in me.polygons]; o = bpy.data.objects.new('v', me); S.collection.objects.link(o); me.materials.append(cer)
rng = np.random.default_rng(4); leaf = mat((.10, .12, .05), .6)
for i in range(0):   # 枝もの
    a = rng.uniform(-.5, .5); b = rng.uniform(-.3, .3); L = rng.uniform(28, 52); p = np.array([68, F+123, DZ+42.]); d = np.array([np.sin(a), np.cos(a), np.sin(b)])
    for k in range(8): p = p+d*L/8; d = d+rng.normal(0, .08, 3); d /= np.linalg.norm(d); bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=10, ring_count=6, location=p.tolist()); o = bpy.context.object; o.scale = (rng.uniform(.8, 2.2), rng.uniform(1.4, 3), .3); o.rotation_euler = rng.uniform(-1, 1, 3).tolist(); o.data.materials.append(leaf if rng.random() < .8 else mat((.45, .10, .05), .6))
box((-88, 28, DZ+2), (34, 46, 3), wood, .5); box((-88, 28, DZ+3.6), (28, 40, 1), mat((.62, .58, .50), .8), 0); box((-88, 24, DZ+4.2), (14, 18, .4), mat((.20, .27, .24), .8), 0)   # 額
for i, c in enumerate(((.03, .05, .10), (.25, .03, .03))): o = box((-84-i*9, F+42, DZ+16+i*3), (4.4, 78, 4.4), mat(c, .5), 2); o.rotation_euler = (.06, 0, .05-.09*i)   # かさ
# 光：左うしろの上の窓あかりと、天井の灯り
def area(p, to, s, e, c):
    L = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); S.collection.objects.link(L); L.data.energy = e; L.data.shape = 'RECTANGLE'; L.data.size, L.data.size_y = s; L.data.color = c; L.location = p; L.rotation_euler = (Vector(to)-Vector(p)).to_track_quat('-Z', 'Y').to_euler(); L.visible_camera = mode == 'env'; return L
area((-120, 100, 190), (0, -40, 0), (90, 90), 520000, (1., .93, .84)); area((60, 112, -40), (60, -140, -60), (40, 40), 70000, (1., .72, .45))
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; S.world.node_tree.nodes['Background'].inputs[0].default_value = (.02, .02, .022, 1)
c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); S.collection.objects.link(co); S.camera = co; c.clip_end = 5000; c.clip_start = 1
S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.view_settings.view_transform = 'Raw'
if mode == 'bg':
    co.location = (3, -43, 250); c.sensor_fit = 'VERTICAL'; c.angle = 2*np.arctan(65/250); S.render.resolution_y = 1440; S.render.resolution_x = round(1440*.62); c.dof.use_dof = True; c.dof.focus_distance = 250; c.dof.aperture_fstop = .085
else: co.location = (0, -30, 14); c.type = 'PANO'; c.panorama_type = 'EQUIRECTANGULAR'; S.render.resolution_x, S.render.resolution_y = 256, 128
S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '32'; S.render.filepath = f'/tmp/{mode}.exr'; bpy.ops.render.render(write_still=True)
im = bpy.data.images.load(f'/tmp/{mode}.exr'); W, H = im.size; a = np.empty(W*H*4, np.float32); im.pixels.foreach_get(a); a = a.reshape(H, W, 4)[::-1, :, :3]; np.save(out, a); print(mode, a.shape, a.mean((0, 1)), np.percentile(a, 99), a.max())
