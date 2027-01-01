"""書けないペン：玄関の土間に置いた段ボール箱、伝票、配達の人の靴、ボールペンを Blender で焼く。長さは cm。
python scene.py plate|pen 出力.exr 倍率 サンプル数 [靴の姿 base|tap1|tap2|lean|gone]
箱の上の面が z=0。x は右、y は上（奥）。箱の奥のふちが y=0。カメラは真上。画面の横はば = 12cm"""
import bpy, sys, math, random
from mathutils import Vector, Matrix
mode, out, scale, spp = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]); pose = sys.argv[5] if len(sys.argv) > 5 else 'base'
random.seed(5); W = 'w/'  # 作業フォルダ（slip.png を置く）
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
FL, H, CY = -40., 45., -8.5   # 土間の高さ、カメラの高さ、カメラの y
Y0, Y1 = 7., -23.             # 焼く範囲（箱の面の上で）

def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and 'Radius' not in a else v
    return m
def node(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items():
        if a[0] == '_': setattr(n, a[1:], v)
        else: n.inputs[a.replace('_', ' ')].default_value = v
    return n
def link(m, a, b): m.node_tree.links.new(a, b)
def bsdf(m): return m.node_tree.nodes['Principled BSDF']
def coords(m, sc, rot=(0, 0, 0)):
    c = node(m, 'ShaderNodeTexCoord'); p = node(m, 'ShaderNodeMapping'); p.inputs['Scale'].default_value = sc; p.inputs['Rotation'].default_value = rot; link(m, c.outputs['Object'], p.inputs[0]); return p.outputs[0]
def bump(m, src, dist, st=1., prev=None):
    b = node(m, 'ShaderNodeBump', Strength=st, Distance=dist); link(m, src, b.inputs['Height']); link(m, b.outputs[0], bsdf(m).inputs['Normal'])
    if prev: link(m, prev.outputs[0], b.inputs['Normal'])
    return b
def ramp(m, src, stops):
    r = node(m, 'ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for q, (p, c) in zip(e, stops): q.position = p; q.color = (*c, 1)
    link(m, src, r.inputs[0]); return r.outputs[0]
def noise(m, sc, detail=5., rough=.6, scale=1.): n = node(m, 'ShaderNodeTexNoise', Scale=scale, Detail=detail, Roughness=rough); link(m, coords(m, sc), n.inputs['Vector']); return n.outputs[0]
def mesh(name, v, f, m, smooth=True, sub=0):
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.validate(); o = bpy.data.objects.new(name, me); S.collection.objects.link(o); o.data.materials.append(m)
    for p in me.polygons: p.use_smooth = smooth
    if sub: d = o.modifiers.new('s', 'SUBSURF'); d.render_levels = sub; d.levels = sub
    return o
def box(c, s, m, bev=0., rot=0.):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=(0, 0, rot)); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.data.materials.append(m)
    if bev:
        d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 4
        for p in o.data.polygons: p.use_smooth = True
    return o
def area(loc, to, sx, sy, col, e):
    d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = sx, sy; d.color = col; d.energy = e; o = bpy.data.objects.new('a', d); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(to)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def rings(rs, m, sub=0, caps=(True, True), closed=True):
    n = len(rs[0]); v = [p for r in rs for p in r]; f = [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for j in range(len(rs)-1) for i in range(n if closed else n-1)]
    if caps[0]: f.append(tuple(range(n-1, -1, -1)))
    if caps[1]: f.append(tuple((len(rs)-1)*n+i for i in range(n)))
    return mesh('r', v, f, m, True, sub)
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(min(1, max(0, (x-a)/(b-a))))

# 光：玄関の戸口（奥、曇り空）から入る。手前は家の中の灯り
def lights():
    area((-26, 118, 74), (0, -6, -4), 120, 100, (.86, .93, 1.), 330000)
    area((30, -90, 120), (0, -10, 0), 60, 60, (1., .84, .66), 42000)
    d = bpy.data.lights.new('sun', 'SUN'); d.energy = 3.2; d.angle = math.radians(3.2); d.color = (1., .87, .70); o = bpy.data.objects.new('sun', d); S.collection.objects.link(o); o.rotation_euler = (-Vector((-.62, .60, .62))).to_track_quat('-Z', 'Y').to_euler()
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.62, .68, .76, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .5

def cardboard():
    m = mat('card', Roughness=.86, Specular_IOR_Level=.25)
    fib = noise(m, (7, 24, 2), 6, .7); big = noise(m, (.12, .10, .1), 5, .6); fl = node(m, 'ShaderNodeTexWave', Scale=.42, Distortion=.35, Detail=1.); link(m, coords(m, (1, 1, 1)), fl.inputs['Vector'])
    c = node(m, 'ShaderNodeMixRGB', _blend_type='MIX'); c.inputs[1].default_value = (.40, .245, .125, 1); c.inputs[2].default_value = (.47, .305, .17, 1); link(m, big, c.inputs[0])
    sp = node(m, 'ShaderNodeMixRGB', _blend_type='MULTIPLY'); sp.inputs[0].default_value = .55; link(m, c.outputs[0], sp.inputs[1]); link(m, ramp(m, fib, [(.30, (.74, .70, .65)), (.50, (.97, .97, .96)), (.75, (1, 1, 1))]), sp.inputs[2]); link(m, sp.outputs[0], bsdf(m).inputs[0])
    b1 = bump(m, fl.outputs['Fac'], .035, .45); bump(m, fib, .012, .55, b1); return m

def scene():
    card = cardboard(); o = box((0, -19.9, FL/2), (46, 39.8, -FL), card, .22)
    # 合わせ目と、透明の荷造りテープ
    box((1.15, -19.9, .004), (.09, 40.2, .02), mat('gap', Base_Color=(.05, .03, .015), Roughness=1.))
    tp = mat('tape', Base_Color=(.50, .32, .15), Roughness=.22, Coat_Weight=.6, Coat_Roughness=.10); n = noise(tp, (.55, .12, 1), 4, .55); bump(tp, n, .10, .55)
    v, f = [], []; ny = 120
    for j in range(ny+1):
        y = .1-40*j/ny
        for i in range(13): x = 1.2-2.45+4.9*i/12; v.append((x, y, .030-.012*math.exp(-((x-1.2)/.25)**2)+.004*math.sin(y*1.3+x*2.)))
    for j in range(ny):
        for i in range(12): f.append((j*13+i, j*13+i+1, (j+1)*13+i+1, (j+1)*13+i))
    mesh('tape', v, f, tp)
    # 伝票
    pm = mat('slip', Roughness=.62, Specular_IOR_Level=.35, Subsurface_Weight=.0); im = bpy.data.images.load(W+'slip.png'); t = node(pm, 'ShaderNodeTexImage', _image=im); t.extension = 'EXTEND'; u = node(pm, 'ShaderNodeUVMap'); u.uv_map = 'u'; link(pm, u.outputs[0], t.inputs[0])
    mu = node(pm, 'ShaderNodeMixRGB', _blend_type='MULTIPLY'); mu.inputs[0].default_value = 1; link(pm, t.outputs[0], mu.inputs[1]); mu.inputs[2].default_value = (.90, .895, .875, 1); link(pm, mu.outputs[0], bsdf(pm).inputs[0]); bump(pm, noise(pm, (9, 9, 9), 5, .7), .006, .35)
    nx, ny, SW, SH = 80, 118, 10.4, 15.4; v, f, uv = [], [], []
    for j in range(ny+1):
        for i in range(nx+1):
            a, b = i/nx, j/ny; x, y = (a-.5)*SW, -.6-b*SH; r = math.radians(-.5); cx, cy = 0, -8.3; X = cx+(x-cx)*math.cos(r)-(y-cy)*math.sin(r); Y = cy+(x-cx)*math.sin(r)+(y-cy)*math.cos(r)
            d1 = math.hypot((1-a)*SW, (1-b)*SH); d2 = math.hypot(a*SW, b*SH); ed = min(a, 1-a)*SW, min(b, 1-b)*SH
            z = .06+.012*math.sin(a*5+b*3)*math.sin(b*7+1)+.55*max(0, 1-d1/3.4)**2.2+.16*max(0, 1-d2/2.2)**2+.03*max(0, 1-ed[1]/.8)**2
            v.append((X, Y, z)); uv.append((a, 1-b))
    for j in range(ny):
        for i in range(nx): p = j*(nx+1)+i; f.append((p+nx+1, p+nx+2, p+1, p))
    o = mesh('slip', v, f, pm); l = o.data.uv_layers.new(name='u')
    for lp in o.data.loops: l.data[lp.index].uv = uv[lp.vertex_index]
    d = o.modifiers.new('t', 'SOLIDIFY'); d.thickness = .02; d.offset = 1
    # 土間：小さめの石のタイル
    g = mat('doma', Roughness=.55); br = node(g, 'ShaderNodeTexBrick', Scale=1.); br.offset = 0
    for k, c in (('Color1', (.27, .265, .255, 1)), ('Color2', (.33, .325, .31, 1)), ('Mortar', (.10, .095, .09, 1))): br.inputs[k].default_value = c
    br.inputs['Mortar Size'].default_value = .28; br.inputs['Mortar Smooth'].default_value = .4; br.inputs['Brick Width'].default_value = 15; br.inputs['Row Height'].default_value = 15; link(g, coords(g, (1, 1, 1)), br.inputs['Vector'])
    q = node(g, 'ShaderNodeMixRGB', _blend_type='MULTIPLY'); q.inputs[0].default_value = .8; link(g, br.outputs[0], q.inputs[1]); link(g, ramp(g, noise(g, (.7, .7, .7), 8, .75), [(.32, (.55, .54, .53)), (.55, (1, 1, 1)), (.7, (1.25, 1.24, 1.2))]), q.inputs[2]); link(g, q.outputs[0], bsdf(g).inputs[0]); bump(g, br.outputs['Fac'], -.15, .6)
    o = box((4, 40, FL-.5), (300, 300, 1), g)
    if pose != 'gone': shoes()

def shoe(side):
    """つま先が手前（-y）。原点はかかとの下。戻り値は動かすための親"""
    up = mat('upper', Base_Color=(.030, .034, .042), Roughness=.72); bump(up, noise(up, (7, 7, 7), 4, .6), .05, .5)
    cap = mat('cap', Base_Color=(.62, .60, .55), Roughness=.42); sole = mat('sole', Base_Color=(.70, .685, .64), Roughness=.5); lace = mat('lace', Base_Color=(.78, .77, .73), Roughness=.85); cloth = mat('pants', Base_Color=(.060, .078, .072), Roughness=.92); bump(cloth, noise(cloth, (.25, .25, .07), 4, .6), 1.2, .5)
    L = 28.; obs = []
    def hw(t): # t:0 つま先 1 かかと。外と内
        a = 5.1*math.sqrt(max(0, 1-(1-min(t/.26, 1))**2.3)); b = 5.1-1.25*sm(.28, .60, t)+.25*sm(.7, .9, t); c = math.sqrt(max(0, 1-max(0, (t-.88)/.12)**2.2)); return a*b/5.1*c+.02
    def cxx(t): return side*(1.0*(1-sm(0, .5, t))-.2)  # つま先が内へ寄る
    # 靴底
    N = 40; M_ = 24
    def outline(gr, z): 
        L_, R_ = [], []
        for i in range(N+1): t = .5-.5*math.cos(math.pi*i/N); y = L-L*t; w = hw(t)+gr; L_.append((cxx(t)-w, -(L*(1-t))*1.0, z)); R_.append((cxx(t)+w, -(L*(1-t)), z))
        return L_+R_[::-1][1:-1]
    obs.append(rings([outline(.05, 0), outline(.42, .35), outline(.45, 2.1), outline(.25, 2.55), outline(-.5, 2.6)], sole, 0, (True, True)))
    # 甲
    def hh(t): return 2.6+(2.7*math.sqrt(max(0, 1-(1-min(t/.14, 1))**2.2)))+4.9*sm(.16, .62, t)+.6*sm(.8, 1, t)
    rs, rc = [], []
    for i in range(N+1):
        t = .004+.992*(.5-.5*math.cos(math.pi*i/N)); w, h = hw(t)*.965, hh(t); pw = 2.7-.7*sm(.15, .5, t); r = []
        for k in range(M_+1): a = math.pi*k/M_; c, s = math.cos(a), math.sin(a); r.append((cxx(t)-w*math.copysign(abs(c)**(2/pw), c), -(L*(1-t)), 2.3+(h-2.3)*abs(s)**(2/pw)))
        rs.append(r)
        if t < .20: rc.append([(cxx(t)+(x-cxx(t))*1.03, y-.05, 2.3+(z-2.3)*1.035) for x, y, z in r])
    obs.append(rings(rs, up, 1, (False, False), False)); obs.append(rings(rc, cap, 1, (False, False), False))
    # ひも、べろ
    for i in range(5):
        t = .34+.062*i; y = -L*(1-t); h = hh(t); wx = 2.0+.12*i
        for sg in (-1, 1):
            v = [(cxx(t)+sg*wx, y, h-.25), (cxx(t)+sg*wx*.55, y-.55, h+.32), (cxx(t), y-.95, h+.42), (cxx(t)-sg*wx*.55, y-1.35, h+.20), (cxx(t)-sg*wx, y-1.75, h-.42)]
            cu = bpy.data.curves.new('l', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .34; s = cu.splines.new('NURBS'); s.points.add(4); s.use_endpoint_u = True
            for p, q in zip(s.points, v): p.co = (*q, 1)
            o = bpy.data.objects.new('l', cu); S.collection.objects.link(o); cu.materials.append(lace); obs.append(o)
    legs = []; r_ = []
    for j in range(26):
        z = 5.2+j*2.4; k = j/25; R = 7.6+1.6*k; r_.append([(cxx(1)+side*1.2*k+(R+.35*math.sin(3*a+z*.5)+.25*math.sin(5*a-z*.8))*math.cos(a), -9.2+5*k*.3+(R*1.12+.4*math.sin(2*a+z*.35))*math.sin(a), z+.7*math.sin(a+1)*(j < 2)) for a in [2*math.pi*i/48 for i in range(48)]])
    legs.append(rings(r_, cloth, 1, (False, False)))
    e = bpy.data.objects.new('p', None); S.collection.objects.link(e)
    for o in obs: o.parent = e
    e2 = bpy.data.objects.new('g', None); S.collection.objects.link(e2); e.parent = e2
    for o in legs: o.parent = e2
    return e2, e

def shoes():
    for side, x, y, a in ((-1, -4.6, 36.6, 4), (1, 4.2, 35.0, -6)):
        g, f = shoe(side); g.location = (x, y, FL); g.rotation_euler[2] = math.radians(-a if side < 0 else -a)
        tap = {'tap1': 7, 'tap2': 15}.get(pose, 0) if side > 0 else 0
        if tap: f.rotation_euler[0] = math.radians(-tap)
        if pose == 'lean' and side < 0: g.location.x -= .8; g.location.y += 1.4; g.rotation_euler[2] += math.radians(-7)

def pen():
    """ペン先が原点。x は右、y は上。手前右へ傾けて持つ"""
    metal = mat('metal', Metallic=1., Base_Color=(.66, .66, .67), Roughness=.17); grip = mat('grip', Base_Color=(.018, .018, .020), Roughness=.55); body = mat('body', Base_Color=(.012, .035, .115), Roughness=.16, Coat_Weight=.5); ball = mat('tip', Metallic=1., Base_Color=(.55, .50, .42), Roughness=.25)
    ax = Vector((.33, -.56, .76)).normalized(); M = Matrix.Translation((0, 0, .02)) @ ax.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    def lathe(prof, m, sub=1):
        n = 64; o = rings([[(r*math.cos(2*math.pi*i/n), r*math.sin(2*math.pi*i/n), z) for i in range(n)] for r, z in prof], m, sub, (True, True)); o.matrix_world = M; return o
    lathe([(.035, 0), (.05, .03), (.055, .10), (.115, .32), (.12, .34), (.12, .62)], ball)
    lathe([(.15, .56), (.17, .58), (.40, 1.72), (.415, 1.80), (.415, 1.90)], metal)
    g = [(.40, 1.90), (.46, 1.94)]
    for i in range(9): z = 2.05+i*.36; g += [(.50, z), (.50, z+.22), (.455, z+.26), (.455, z+.32)]
    lathe(g+[(.50, 5.35), (.47, 5.42)], grip, 1); lathe([(.47, 5.40), (.50, 5.43), (.50, 5.55), (.47, 5.58)], metal)
    lathe([(.45, 5.55), (.49, 5.60), (.50, 8), (.50, 12.6), (.47, 12.68)], body); lathe([(.47, 12.6), (.50, 12.64), (.50, 12.95), (.40, 13.02), (.26, 13.04), (.26, 13.9), (.22, 13.98)], metal)
    c = box((0, .62, 11.0), (.30, .09, 3.9), metal, .04); c.matrix_world = M @ c.matrix_world

lights()
cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); S.collection.objects.link(co); S.camera = co; cd.clip_start = .1; cd.clip_end = 1000
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = spp; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02; S.cycles.use_denoising = True; S.cycles.sample_clamp_indirect = 8; S.cycles.max_bounces = 8
cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36
if mode == 'plate':
    scene(); co.location = (0, CY, H); cd.lens = 36*H/12; RX = 1290; RY = round(RX*(Y0-Y1)/12); S.render.resolution_x, S.render.resolution_y = int(RX*scale), int(RY*scale)
    cd.shift_y = ((Y0+Y1)/2-CY)/12; cd.dof.use_dof = True; cd.dof.focus_distance = H; cd.dof.aperture_fstop = cd.lens/10/2.0*1.0
    if pose != 'base': S.render.use_border = True; S.render.use_crop_to_border = True; S.render.border_min_x, S.render.border_max_x = 0, 1; S.render.border_min_y, S.render.border_max_y = 1-7.5/(Y0-Y1), 1
else:
    pen(); S.render.film_transparent = True; co.location = (0, 0, H); cd.lens = 36*H/12; RX, RY = 900, 1500; k = 900/1290*12; cd.lens = 36*H/k; S.render.resolution_x, S.render.resolution_y = int(RX*scale), int(RY*scale); cd.shift_x = .5-.10; cd.shift_y = -(RY/RX*.5-.05)
S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_mode = 'RGBA'; S.render.image_settings.color_depth = '16'; S.view_settings.view_transform = 'Standard'
S.render.filepath = out; bpy.ops.render.render(write_still=True)
