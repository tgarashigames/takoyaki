"""ラップの端、どこ：台所の写真（背景）と、映り込み用の全周画像を Blender で焼く。
使い方: python scene.py plate|env 出力先 倍率(0-1) サンプル数
長さの単位は cm。カメラとロールの寸法は ../index.html の CAM / ROLL と同じ値にすること。"""
import bpy, sys, math, random
from mathutils import Vector, Matrix
mode, out, scale, spp = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4])
random.seed(7)
R, YAW, XL, XR, CORE = 2.4, math.radians(-15), -11.0, 3.7, 1.55
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and 'Radius' not in a else v
    return m
def emit(name, col, s):
    return mat(name, Base_Color=(0, 0, 0), Emission_Color=col, Emission_Strength=s, Specular_IOR_Level=0.0)
def node(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items():
        if a[0] == '_': setattr(n, a[1:], v)
        else: n.inputs[a].default_value = v
    return n
def link(m, a, b): m.node_tree.links.new(a, b)
def bsdf(m): return m.node_tree.nodes['Principled BSDF']
def put(o, m, smooth=False):
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    return o
def box(c, s, m, rot=0, bev=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=(0, 0, rot)); o = bpy.context.object
    o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev:
        d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 4
    return put(o, m, bool(bev))
def lathe(prof, loc, m, n=96):
    v, f = [], []
    for r, z in prof:
        for i in range(n):
            a = 2*math.pi*i/n; v.append((r*math.cos(a), r*math.sin(a), z))
    for j in range(len(prof)-1):
        for i in range(n): f.append((j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i))
    me = bpy.data.meshes.new('l'); me.from_pydata(v, [], f); o = bpy.data.objects.new('l', me)
    S.collection.objects.link(o); o.location = loc
    d = o.modifiers.new('s', 'SUBSURF'); d.render_levels = 1
    return put(o, m, True)
def bump(m, src, dist, strength=1.0):
    b = node(m, 'ShaderNodeBump', Strength=strength, Distance=dist); link(m, src, b.inputs['Height']); link(m, b.outputs[0], bsdf(m).inputs['Normal'])
def coords(m, sc):
    c = node(m, 'ShaderNodeTexCoord'); p = node(m, 'ShaderNodeMapping'); p.inputs['Scale'].default_value = sc
    link(m, c.outputs['Object'], p.inputs[0]); return p.outputs[0]

# ステンレスの天板：横向きの細かい磨き目と、拭きあとのむら
st = mat('steel', Metallic=1.0, Base_Color=(.50, .505, .50), Roughness=.26)
n1 = node(st, 'ShaderNodeTexNoise', Scale=1.0, Detail=6.0, Roughness=.7); link(st, coords(st, (.35, 26, 1)), n1.inputs['Vector'])
bump(st, n1.outputs['Fac'], .010, .55)
n2 = node(st, 'ShaderNodeTexNoise', Scale=.11, Detail=5.0, Roughness=.62, Distortion=.25); link(st, coords(st, (1, 1, 1)), n2.inputs['Vector'])
mr = node(st, 'ShaderNodeMapRange'); [mr.inputs[i].default_value.__class__ for i in (1, 2, 3, 4)]
mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = .3, .7, .17, .29
link(st, n2.outputs['Fac'], mr.inputs[0]); link(st, mr.outputs[0], bsdf(st).inputs['Roughness'])
box((0, -20, -1), (260, 92, 2), st)
# 壁のタイル
ti = mat('tile', Roughness=.09, Base_Color=(.78, .77, .73))
br = node(ti, 'ShaderNodeTexBrick', Scale=1.0); br.offset = 0
br.inputs['Color1'].default_value = (.80, .79, .75, 1); br.inputs['Color2'].default_value = (.74, .735, .70, 1); br.inputs['Mortar'].default_value = (.33, .31, .28, 1)
br.inputs['Mortar Size'].default_value = .16; br.inputs['Mortar Smooth'].default_value = .3; br.inputs['Brick Width'].default_value = 9.8; br.inputs['Row Height'].default_value = 9.8
c = node(ti, 'ShaderNodeTexCoord'); mp = node(ti, 'ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (math.pi/2, 0, 0); link(ti, c.outputs['Object'], mp.inputs[0])
sx = node(ti, 'ShaderNodeSeparateXYZ'); cx = node(ti, 'ShaderNodeCombineXYZ'); link(ti, c.outputs['Object'], sx.inputs[0]); link(ti, sx.outputs[0], cx.inputs[0]); link(ti, sx.outputs[2], cx.inputs[1])
link(ti, cx.outputs[0], br.inputs['Vector']); link(ti, br.outputs['Color'], bsdf(ti).inputs['Base Color'])
box((3, 27, 40), (260, 2, 90), ti)
# 部屋
wall = mat('wall', Base_Color=(.34, .29, .24), Roughness=.9); floor = mat('floor', Base_Color=(.16, .10, .06), Roughness=.5)
box((0, -210, 60), (420, 2, 260), wall); box((-150, -90, 60), (2, 260, 260), wall); box((160, -90, 60), (2, 260, 260), wall)
box((0, -90, 172), (420, 260, 2), mat('ceil', Base_Color=(.62, .59, .54), Roughness=.9)); box((0, -90, -86), (420, 260, 2), floor)
box((0, 12, 86), (260, 46, 50), mat('cab', Base_Color=(.42, .33, .24), Roughness=.35))
# 手元灯
box((2, -3, 59.6), (54, 5.4, 2.6), mat('fix', Base_Color=(.8, .8, .78), Roughness=.4), bev=.3)
box((2, -3, 57.9), (50, 3.4, 1.0), emit('tube', (1.0, .90, .76), 17), bev=.4)
# 夕方の窓（さん付き）
wn = emit('win', (.42, .60, 1.0), 5.5)
box((-147, -78, 74), (1, 92, 82), wn)
fr = mat('frame', Base_Color=(.10, .09, .08), Roughness=.5)
box((-145.5, -78, 74), (2, 5, 84), fr); box((-145.5, -78, 88), (2, 94, 3), fr)
for y in (-126, -30): box((-145.5, y, 74), (3, 5, 90), fr)
for z in (31, 117): box((-145.5, -78, z), (3, 100, 5), fr)
box((40, -150, 169.5), (46, 46, 3), emit('ceilL', (1, .80, .56), 2.6), bev=1)   # 奥の部屋の灯り
# ぼけて見える小物
cer = mat('cer', Base_Color=(.82, .80, .74), Roughness=.12); 
lathe([(0, .5), (2.6, .5), (2.8, 0), (3.2, 0), (3.3, .8), (5.4, 2.6), (6.7, 5.2), (7.0, 7.0), (6.75, 7.05), (6.4, 5.3), (5.1, 3.0), (3, 1.4), (0, 1.1)], (10.5, 15.5, 0), cer)
band = mat('band', Base_Color=(.03, .08, .26), Roughness=.12); lathe([(6.55, 4.75), (6.80, 5.3), (6.90, 5.9)], (10.5, 15.5, 0), band)
sp = mat('sponge', Base_Color=(.85, .55, .06), Roughness=1.0); v = node(sp, 'ShaderNodeTexVoronoi', Scale=4.0); link(sp, coords(sp, (1, 1, 1)), v.inputs['Vector']); bump(sp, v.outputs['Distance'], .2)
box((-13, 19, 1.4), (10.5, 6.6, 2.7), sp, .22, .4); box((-13, 19, 3.1), (10.5, 6.6, .8), mat('scour', Base_Color=(.03, .16, .06), Roughness=1.0), .22, .2)
soy = mat('soy', Base_Color=(.05, .012, .004), Roughness=.05); lathe([(0, 0), (2.9, 0), (3.1, .4), (3.1, 10), (1.4, 14), (1.3, 18)], (-1.5, 21, 0), soy)
box((-1.5, 21, 5.2), (6.35, 6.35, 5.4), mat('lab', Base_Color=(.62, .06, .03), Roughness=.6), .2, 2.6)
# 水滴
w = mat('water', Roughness=0.0, Transmission_Weight=1.0, IOR=1.33, Base_Color=(1, 1, 1))
for _ in range(95):
    x, y = random.uniform(-16, 14), random.uniform(-19, 14)
    if abs(y+x*.27) < 4.2: continue
    if random.random() < .55 and y < 0: continue
    r = .07+.34*random.random()**3
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=r, location=(x, y, 0)); o = bpy.context.object
    o.scale = (random.uniform(.9, 1.3), random.uniform(.9, 1.2), .42); o.rotation_euler[2] = random.random()*3; put(o, w, True)

M = Matrix.Rotation(YAW, 4, 'Z') @ Matrix.Translation((0, 0, R))
if mode == 'plate':
    # ロール本体。つやは実行時に足すので、ここでは白くにごった地だけ
    fl = mat('film', Base_Color=(.47, .51, .525), Roughness=1.0, Specular_IOR_Level=0.0, Subsurface_Weight=.75, Subsurface_Scale=.5, Subsurface_Radius=(1, 1, 1))
    ring = mat('ring', Base_Color=(.62, .67, .69), Roughness=.35)
    wv = node(ring, 'ShaderNodeTexNoise', Scale=1.0, Detail=5.0); c = node(ring, 'ShaderNodeTexCoord'); sx = node(ring, 'ShaderNodeSeparateXYZ'); link(ring, c.outputs['Object'], sx.inputs[0])
    le = node(ring, 'ShaderNodeVectorMath', _operation='LENGTH'); cx = node(ring, 'ShaderNodeCombineXYZ'); link(ring, sx.outputs[0], cx.inputs[0]); link(ring, sx.outputs[1], cx.inputs[1]); link(ring, cx.outputs[0], le.inputs[0])
    ml = node(ring, 'ShaderNodeMath', _operation='MULTIPLY'); ml.inputs[1].default_value = 34; link(ring, le.outputs['Value'], ml.inputs[0]); link(ring, ml.outputs[0], wv.inputs['Vector'])
    cr = node(ring, 'ShaderNodeMixRGB'); cr.inputs[1].default_value = (.36, .41, .43, 1); cr.inputs[2].default_value = (.82, .86, .87, 1); link(ring, wv.outputs['Fac'], cr.inputs[0]); link(ring, cr.outputs[0], bsdf(ring).inputs['Base Color']); bump(ring, wv.outputs['Fac'], .03)
    card = mat('card', Base_Color=(.36, .25, .155), Roughness=.85); nn = node(card, 'ShaderNodeTexNoise', Scale=9.0, Detail=6.0); link(card, coords(card, (1, 1, .3)), nn.inputs['Vector']); bump(card, nn.outputs['Fac'], .03)
    def tube(ro, ri, x0, x1, ms):
        n = 256; v = []; f = []
        for r, x in ((ro, x0), (ro, x1), (ri, x1), (ri, x0)):
            for i in range(n): a = 2*math.pi*i/n; v.append((r*math.cos(a), r*math.sin(a), x))
        mi = []
        for j in range(4):
            for i in range(n): f.append((j*n+i, j*n+(i+1) % n, ((j+1) % 4)*n+(i+1) % n, ((j+1) % 4)*n+i)); mi.append(j % 2 and 1 or 0)
        me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); o = bpy.data.objects.new('t', me); S.collection.objects.link(o)
        for m in ms: me.materials.append(m)
        for p, k in zip(me.polygons, mi): p.material_index = k; p.use_smooth = k == 0
        o.matrix_world = M @ Matrix.Rotation(math.pi/2, 4, 'Y'); return o
    tube(R, CORE+.01, XL, XR, (fl, ring)); tube(CORE, CORE-.22, XL-.6, XR+.55, (card, card))

cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); S.collection.objects.link(co); S.camera = co
cd.clip_start = .1; cd.clip_end = 1000
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = spp; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02
S.cycles.use_denoising = True; S.cycles.sample_clamp_indirect = 8; S.cycles.max_bounces = 8
if mode == 'plate':
    P, T = Vector((.8, -22.5, 24)), Vector((.8, -2.75, 1.5))
    co.location = P; co.rotation_euler = (T-P).to_track_quat('-Z', 'Y').to_euler()
    cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36; cd.lens = 36/(2*math.tan(math.radians(20.5)/2))
    cd.dof.use_dof = True; cd.dof.focus_distance = 29.3; cd.dof.aperture_fstop = cd.lens/36*1.9
    S.render.resolution_x, S.render.resolution_y = int(1242*scale), int(2700*scale)
else:
    co.location = M @ Vector((0, 0, .8)); co.rotation_euler = (math.pi/2, 0, 0)
    cd.type = 'PANO'
    try: cd.panorama_type = 'EQUIRECTANGULAR'
    except Exception: cd.cycles.panorama_type = 'EQUIRECTANGULAR'
    S.render.resolution_x, S.render.resolution_y = int(2048*scale), int(1024*scale)
S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'
S.view_settings.view_transform = 'Raw' if False else 'Standard'
S.render.filepath = out; print('CAM', [list(r) for r in co.matrix_world], cd.lens); bpy.ops.render.render(write_still=True)
