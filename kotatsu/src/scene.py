"""こたつから出たら負け：こたつの中の写真を Blender で焼く。長さは cm。y=0 が手前のはし、奥が +y。
python scene.py モード 出力.exr 倍率 サンプル数 作業フォルダ
モード: floor=こたつの中の床と布団の内側 / env=床の近くから見た全周 / look=モデルも入れた確認用
カメラは ../gl.js と同じ値にすること"""
import bpy, sys, math, random, os, numpy as np
from mathutils import Vector
mode, out, scale, spp, W = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; random.seed(4)
HS, HL, HC = 28, 14, (1., .15, .035)   # ヒーターの大きさ、明るさ、色。../gl.js と同じ値にすること
def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and 'Radius' not in a else v
    return m
def emit(name, col, s): return mat(name, Base_Color=(0, 0, 0), Emission_Color=col, Emission_Strength=s, Specular_IOR_Level=0.0)
def node(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items():
        if a[0] == '_': setattr(n, a[1:], v)
        else: n.inputs[a].default_value = v
    return n
def link(m, a, b): m.node_tree.links.new(a, b)
def bsdf(m): return m.node_tree.nodes['Principled BSDF']
def bump(m, src, dist, st=1.0): b = node(m, 'ShaderNodeBump', Strength=st, Distance=dist); link(m, src, b.inputs['Height']); link(m, b.outputs[0], bsdf(m).inputs['Normal'])
def put(o, m, smooth=False):
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    return o
def box(c, s, m, rot=0, bev=0.):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=(0, 0, rot)); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 4
    return put(o, m, bool(bev))
def grid(P, m, uv=None):
    ny, nx, _ = P.shape; me = bpy.data.meshes.new('g'); me.from_pydata(P.reshape(-1, 3).tolist(), [], [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)])
    if uv is not None:
        l = me.uv_layers.new(); idx = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', idx); l.data.foreach_set('uv', uv.reshape(-1, 2)[idx].astype(np.float32).ravel())
    o = bpy.data.objects.new('g', me); S.collection.objects.link(o); return put(o, m, True)

# 畳。へり（布の縁）が y=37..43 を横切る
ta = mat('tatami', Roughness=.62, Specular_IOR_Level=.32, Sheen_Weight=.05)
ge = node(ta, 'ShaderNodeNewGeometry'); mp = node(ta, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1/60, 1/62, 1); mp.inputs['Location'].default_value = (.5, .013, 0); link(ta, ge.outputs['Position'], mp.inputs[0])
def img(m, f, data=False):
    t = node(m, 'ShaderNodeTexImage'); t.image = bpy.data.images.load(W+'/'+f)
    if data: t.image.colorspace_settings.name = 'Non-Color'
    return t
tc, th = img(ta, 'tatami_c.png'), img(ta, 'tatami_h.png', True); link(ta, mp.outputs[0], tc.inputs[0]); link(ta, mp.outputs[0], th.inputs[0])
big = node(ta, 'ShaderNodeTexNoise', Scale=.045, Detail=5., Roughness=.6); link(ta, ge.outputs['Position'], big.inputs['Vector'])
ag = node(ta, 'ShaderNodeMapRange'); ag.inputs[1].default_value, ag.inputs[2].default_value, ag.inputs[3].default_value, ag.inputs[4].default_value = .3, .7, .84, 1.12; link(ta, big.outputs['Fac'], ag.inputs[0])
mu = node(ta, 'ShaderNodeVectorMath', _operation='SCALE'); link(ta, tc.outputs[0], mu.inputs[0]); link(ta, ag.outputs[0], mu.inputs['Scale']); link(ta, mu.outputs[0], bsdf(ta).inputs['Base Color']); bump(ta, th.outputs[0], .16, 1.)
box((0, -60, -2), (420, 194, 4), ta); box((0, 131.5, -2), (420, 177, 4), ta); box((0, 40, -3), (420, 8, 4), mat('gap', Base_Color=(.02, .015, .01)))
he = mat('heri', Base_Color=(.022, .034, .026), Roughness=.75, Sheen_Weight=.25)
c = node(he, 'ShaderNodeNewGeometry'); wv = node(he, 'ShaderNodeTexWave', Scale=2.6, _bands_direction='X'); wy = node(he, 'ShaderNodeTexWave', Scale=2.6, _bands_direction='Y'); link(he, c.outputs['Position'], wv.inputs['Vector']); link(he, c.outputs['Position'], wy.inputs['Vector'])
ad = node(he, 'ShaderNodeMath', _operation='MULTIPLY'); link(he, wv.outputs['Fac'], ad.inputs[0]); link(he, wy.outputs['Fac'], ad.inputs[1]); bump(he, ad.outputs[0], .05, .8)
# へりの柄：小さな菱形
sx = node(he, 'ShaderNodeSeparateXYZ'); link(he, c.outputs['Position'], sx.inputs[0])
def M(op, a, b=None, m=he):
    n = node(m, 'ShaderNodeMath', _operation=op)
    for i, v in enumerate((a, b)):
        if v is None: continue
        if isinstance(v, (int, float)): n.inputs[i].default_value = v
        else: link(m, v, n.inputs[i])
    return n.outputs[0]
fx = M('ABSOLUTE', M('SUBTRACT', M('FRACT', M('MULTIPLY', sx.outputs[0], 1/2.4)), .5)); fy = M('ABSOLUTE', M('SUBTRACT', M('FRACT', M('MULTIPLY', M('SUBTRACT', sx.outputs[1], 37.0), 1/3.0)), .5))
dm = M('ADD', fx, fy); k = M('MULTIPLY', M('LESS_THAN', M('ABSOLUTE', M('SUBTRACT', dm, .30)), .045), .8)
mx = node(he, 'ShaderNodeMixRGB'); mx.inputs[1].default_value = (.020, .032, .025, 1); mx.inputs[2].default_value = (.15, .125, .055, 1); link(he, k, mx.inputs[0]); link(he, mx.outputs[0], bsdf(he).inputs['Base Color'])
box((0, 38.45, -.5), (420, 2.9, 1.24), he, bev=.12); box((0, 41.55, -.5), (420, 2.9, 1.24), he, bev=.12)
# こたつの中。天板とヒーターは真上にあるので、カメラには写さず、光だけ使う
wood = mat('wood', Base_Color=(.10, .052, .026), Roughness=.42); n = node(wood, 'ShaderNodeTexNoise', Scale=1., Detail=7., Roughness=.65); m2 = node(wood, 'ShaderNodeMapping'); m2.inputs['Scale'].default_value = (.05, 1.4, 1.4); g2 = node(wood, 'ShaderNodeNewGeometry'); link(wood, g2.outputs['Position'], m2.inputs[0]); link(wood, m2.outputs[0], n.inputs['Vector'])
cr = node(wood, 'ShaderNodeMixRGB'); cr.inputs[1].default_value = (.045, .021, .010, 1); cr.inputs[2].default_value = (.17, .088, .042, 1); link(wood, n.outputs['Fac'], cr.inputs[0]); link(wood, cr.outputs[0], bsdf(wood).inputs['Base Color']); bump(wood, n.outputs['Fac'], .02)
hide = []
hide.append(box((0, 48, 37), (92, 116, 4), mat('ita', Base_Color=(.16, .085, .045), Roughness=.7)))
hide.append(box((0, 48, 32), (HS, HS, 1), emit('heat', HC, HL)))
for x in (-27, 27):
    box((x, 93, 17.5), (5.4, 5.4, 35), wood, bev=.7); hide.append(box((x, -30, 17.5), (5, 5, 35), wood))
hide.append(box((0, 93, 32.5), (54, 2.4, 5), wood, bev=.3))
# 手前：めくった布団のすきまから、部屋の光が少し入る
hide.append(box((0, -52, 26), (70, 1, 40), emit('room', (.80, .88, 1.0), 2.4)))
fu = mat('futon', Roughness=1., Sheen_Weight=.55, Sheen_Roughness=.55, Specular_IOR_Level=.15); uvn = node(fu, 'ShaderNodeUVMap'); su = node(fu, 'ShaderNodeSeparateXYZ'); link(fu, uvn.outputs[0], su.inputs[0])
def band(src, per, c0, w): return M('LESS_THAN', M('ABSOLUTE', M('SUBTRACT', M('FRACT', M('ADD', M('MULTIPLY', src, 1/per, fu), 100-c0+.5, fu), None, fu), .5, fu), None, fu), w/per/2, fu)
def mixc(f, a, b, fac=1.):
    n = node(fu, 'ShaderNodeMixRGB'); link(fu, M('MULTIPLY', f, fac, fu), n.inputs[0]) if fac != 1 else link(fu, f, n.inputs[0])
    for i, v in ((1, a), (2, b)):
        if isinstance(v, tuple): n.inputs[i].default_value = (*v, 1)
        else: link(fu, v, n.inputs[i])
    return n.outputs[0]
def threads(src):  # 1方向の色糸のならび
    c = mixc(band(src, 21, .0, 8.2), (.215, .135, .068), (.042, .050, .064)); c = mixc(band(src, 21, .5, 4.4), c, (.34, .27, .165)); c = mixc(band(src, 21, .5, .9), c, (.17, .026, .018)); return mixc(band(src, 21, .255, .7), c, (.40, .34, .23))
U = [M('ADD', su.outputs[i], M('MULTIPLY', node(fu, 'ShaderNodeTexNoise', Scale=.25).outputs[0], .5, fu), fu) for i in (0, 1)]
warp, weft = threads(U[0]), threads(U[1]); tw = M('FRACT', M('MULTIPLY', M('ADD', su.outputs[0], su.outputs[1], fu), 1/.17, fu), None, fu); mx = node(fu, 'ShaderNodeMixRGB'); link(fu, M('LESS_THAN', tw, .5, fu), mx.inputs[0]); link(fu, warp, mx.inputs[1]); link(fu, weft, mx.inputs[2])
fz = node(fu, 'ShaderNodeTexNoise', Scale=2.2, Detail=6., Roughness=.72); link(fu, uvn.outputs[0], fz.inputs['Vector']); vs = node(fu, 'ShaderNodeVectorMath', _operation='SCALE'); link(fu, mx.outputs[0], vs.inputs[0]); link(fu, M('ADD', M('MULTIPLY', fz.outputs['Fac'], .7, fu), .65, fu), vs.inputs['Scale']); link(fu, vs.outputs[0], bsdf(fu).inputs['Base Color'])
lo = node(fu, 'ShaderNodeTexNoise', Scale=.16, Detail=2.5, Distortion=.6); link(fu, uvn.outputs[0], lo.inputs['Vector']); bump(fu, M('ADD', M('MULTIPLY', fz.outputs['Fac'], .12, fu), M('MULTIPLY', lo.outputs["Fac"], 1.8, fu), fu), 1., .8)
# 布団の内側：天板のふちから下がって、畳の上へ広がる
rng = np.random.default_rng(5)
def drape(n, L, f):   # n=横の点の数 L=横の長さ f=(横の位置, 高さ, ひだ) → 座標
    u = np.linspace(-L/2, L/2, n); t = np.linspace(0, 1, 90); U_, T_ = np.meshgrid(u, t); w = np.zeros_like(U_)
    for k_, a_ in ((.115, 1.5), (.21, 1.0), (.37, .55), (.62, .22)):
        p0, p1 = rng.uniform(0, 6.3, 2); c_ = np.sin(U_*k_*(1+.10*T_)+p0+.8*np.sin(U_*.05+p1)+T_*1.1*rng.uniform(-1, 1)); w += a_*(1-np.abs(c_)**.8*1.6)
    run = 62*T_; hang = np.minimum(run, 36.5); lay = np.maximum(run-36.5, 0); amp = .25+.95*np.clip(run/34, 0, 1)*np.exp(-lay/14); r_ = 1-np.exp(-lay/2.2)
    z = np.maximum(36-hang, .35)+.9*r_*np.exp(-lay/9)+np.maximum(w, -.6)*.28*r_; out = 8.5*(np.minimum(run, 36.5)/36.5)**1.7+lay*.93+w*amp*(1-r_*.6); return f(U_, out, z), np.stack([U_, run], -1)
for f, L in ((lambda u, o, z: np.stack([u, 100+o, z], -1), 150), (lambda u, o, z: np.stack([-39-o, 40-u, z], -1), 170), (lambda u, o, z: np.stack([39+o, 40+u, z], -1), 170)):
    P, uv = drape(520, L, f); fo = grid(P, fu, uv)
wall = mat('wall', Base_Color=(.05, .045, .04), Roughness=.9); hide.append(box((0, 40, 80), (420, 420, 1), wall))
for o in hide: o.visible_camera = mode == 'env'
if mode == 'look' and os.path.exists(W+'/look.py'): exec(open(W+'/look.py').read())
cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); S.collection.objects.link(co); S.camera = co; cd.clip_start = .5; cd.clip_end = 2000
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = spp; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02; S.cycles.use_denoising = True; S.cycles.sample_clamp_indirect = 6; S.cycles.max_bounces = 7
if mode == 'env':
    co.location = (0, 45, 12); co.rotation_euler = (math.pi/2, 0, 0); cd.type = 'PANO'
    try: cd.panorama_type = 'EQUIRECTANGULAR'
    except Exception: cd.cycles.panorama_type = 'EQUIRECTANGULAR'
    S.render.resolution_x, S.render.resolution_y = int(512*scale), int(256*scale)
else:
    P, T = Vector((0, -40, 84)), Vector((0, 46, 0)); co.location = P; co.rotation_euler = (T-P).to_track_quat('-Z', 'Y').to_euler()
    cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 36; cd.lens = 18/math.tan(math.radians(22.5)); S.render.resolution_x, S.render.resolution_y = int(1488*scale), int(2400*scale)
S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_mode = 'RGBA'; S.render.image_settings.color_depth = '16'; S.view_settings.view_transform = 'Standard'
S.render.filepath = out; bpy.ops.render.render(write_still=True)
