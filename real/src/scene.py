"""リアル：玄関から洗面所までを真上から見た光景を Blender で焼く。長さは cm。x=右、t=下へ（世界の y=-t）、z=上
python scene.py モード 出力.exr 倍率 サンプル数 作業フォルダ [x0 t0 x1 t1]
モード: sky=空の光 am=朝の日 pm=夕方の日 lamp=夜の灯り heat=こたつの熱 height=高さ（(z+20)/100）。うしろに _w を付けると、全部を白い紙にしたときの光
作業フォルダには prep.py と ../../kotatsu/src/tatami.py の出力、../../koishi/src/geo.py の出力（shoe/ の中）、../../osatsu/img の front.webp と back.webp、uwagi_nuno.py の出力（uwagi.npz）、gothic.ttf（日本語のゴシック体）を置く。
焼く組: sky am pm lamp を倍率1で f_*.exr、heat を .5 で（範囲は -75 0 75 300）f_heat.exr、sky_w am_w pm_w lamp_w を .25 で w_*.exr、height を .25 で h.exr。そのあと pack.py"""
import bpy, sys, os, math, random, numpy as np
ROOT = os.path.abspath(__file__).rsplit('/real/', 1)[0]
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
WHITE = sys.argv[1][-2:] == '_w'
mode, out, scale, spp, W = sys.argv[1].removesuffix('_w'), sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
CROP = [float(a) for a in sys.argv[6:10]] or None
WX, WT, RES = 150., 6640*150/2048, 2048   # 縦は 6640 画素
GZ = -13.   # 玄関の床の高さ
CZ = 8.     # 台所の天板の高さ
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; random.seed(4); rng = np.random.default_rng(4)
ss = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and 'Radius' not in a else v
    return m
def node(m, t, **k):
    n = m.node_tree.nodes.new('ShaderNode'+t)
    for a, v in k.items():
        if a[0] == '_': setattr(n, a[1:], v)
        else: n.inputs[a.replace('_', ' ')].default_value = v
    return n
def link(m, a, b): m.node_tree.links.new(a, b)
def bs(m): return m.node_tree.nodes['Principled BSDF']
def bump(m, src, dist, st=1.):
    b = node(m, 'Bump', Strength=st, Distance=dist); link(m, src, b.inputs['Height']); link(m, b.outputs[0], bs(m).inputs['Normal']); return b
def math_(m, op, a, b=0.):
    n = node(m, 'Math', _operation=op)
    for i, v in enumerate((a, b)):
        if isinstance(v, (int, float)): n.inputs[i].default_value = v
        else: link(m, v, n.inputs[i])
    return n.outputs[0]
def pos(m, sc=(1, 1, 1), loc=(0, 0, 0), rot=0., obj=False):
    g = node(m, 'TexCoord').outputs['Object'] if obj else node(m, 'NewGeometry').outputs['Position']; p = node(m, 'Mapping'); p.inputs['Scale'].default_value = sc; p.inputs['Location'].default_value = loc; p.inputs['Rotation'].default_value = (0, 0, rot); link(m, g, p.inputs[0]); return p.outputs[0]
def noise(m, v, sc, det=5., ro=.6, dis=0.): n = node(m, 'TexNoise', Scale=sc, Detail=det, Roughness=ro, Distortion=dis); link(m, v, n.inputs['Vector']); return n.outputs[0]
def ramp(m, f, stops):
    r = node(m, 'ValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for q, (p, c) in zip(e, stops): q.position = p; q.color = (*c, 1) if isinstance(c, tuple) else (c, c, c, 1)
    link(m, f, r.inputs[0]); return r.outputs[0]
def mix(m, f, a, b, mode_='MIX'):
    n = node(m, 'MixRGB', _blend_type=mode_)
    for i, v in enumerate((f, a, b)):
        if isinstance(v, (int, float)): n.inputs[i].default_value = v if i == 0 else (v, v, v, 1)
        elif isinstance(v, tuple): n.inputs[i].default_value = (*v, 1)
        else: link(m, v, n.inputs[i])
    return n.outputs[0]
def img(m, f, v, data=False, ext='REPEAT'):
    t = node(m, 'TexImage', _extension=ext); t.image = bpy.data.images.load(f if f[0] == '/' else W+'/'+f)
    if data: t.image.colorspace_settings.name = 'Non-Color'
    link(m, v, t.inputs[0]); return t
def col(m, c): link(m, c, bs(m).inputs['Base Color'])
def rough(m, c): link(m, c, bs(m).inputs['Roughness'])
def put(o, m, smooth=False):
    o.data.materials.append(m)
    if smooth: o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons))
    return o
def box(x, t, z, sx, st, sz, m, rot=0., bev=0., seg=4):
    """z は底の高さ"""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, -t, z+sz/2), rotation=(0, 0, rot)); o = bpy.context.object; o.scale = (sx, st, sz); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = seg
    return put(o, m, bool(bev))
def raw(V, F, m, uv=None, smooth=True, M=None):
    me = bpy.data.meshes.new('g'); me.from_pydata(np.asarray(V).tolist(), [], np.asarray(F).tolist() if not isinstance(F, list) else F)
    if uv is not None:
        l = me.uv_layers.new(); i = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', i); l.data.foreach_set('uv', np.asarray(uv)[i].astype(np.float32).ravel())
    o = bpy.data.objects.new('g', me); S.collection.objects.link(o)
    if M is not None: o.matrix_world = M
    return put(o, m, smooth)
def grid(P, m, uv=None, close=False, M=None):
    ny, nx, _ = P.shape; r = range(nx if close else nx-1); return raw(P.reshape(-1, 3), [(j*nx+i, j*nx+(i+1) % nx, (j+1)*nx+(i+1) % nx, (j+1)*nx+i) for j in range(ny-1) for i in r], m, None if uv is None else uv.reshape(-1, 2), True, M)
def lathe(prof, m, M, n=128, sub=1):
    p = np.array(prof, float); a = np.linspace(0, 2*np.pi, n, endpoint=False); P = np.stack([p[:, :1]*np.cos(a), p[:, :1]*np.sin(a), np.repeat(p[:, 1:], n, 1)], -1); o = grid(P, m, None, True, M)
    if sub: d = o.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = sub
    return o
def at(x, t, z, rz=0., s=1.): return Matrix.Translation((x, -t, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(s, 4)
def tube(pts, r, m, flat=1., n=12, M=None, cyc=False):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; s = c.splines.new('NURBS'); s.points.add(len(pts)-1); s.order_u = 4; s.use_endpoint_u = not cyc; s.use_cyclic_u = cyc
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    c.bevel_depth = r; c.bevel_resolution = 5; c.resolution_u = 10; c.use_fill_caps = True; o = bpy.data.objects.new('c', c); S.collection.objects.link(o); o.data.materials.append(m)
    if M is not None: o.matrix_world = M
    return o

# ---------- 玄関：黒っぽいタイルと目地。砂ぼこりと、すれた跡 ----------
ti = mat('tile', Specular_IOR_Level=.4); P0 = pos(ti); br = node(ti, 'TexBrick', Scale=1., _offset=0., Mortar_Size=.22, Mortar_Smooth=.35, Brick_Width=14.6, Row_Height=14.6, Color1=(.40, .40, .40, 1), Color2=(.62, .62, .62, 1), Mortar=(0, 0, 0, 1)); link(ti, pos(ti, loc=(5, 3.4, 0)), br.inputs['Vector'])
big, mid, fine = noise(ti, P0, .035, 6), noise(ti, P0, .5, 8, .7), noise(ti, P0, 7., 4, .7)
c = mix(ti, br.outputs['Color'], (.050, .052, .055), (.115, .112, .106)); c = mix(ti, ramp(ti, mid, [(.35, 0.), (.75, .5)]), c, (.16, .15, .135)); c = mix(ti, ramp(ti, fine, [(.58, 0.), (.68, .45)]), c, (.24, .23, .21))
c = mix(ti, br.outputs['Fac'], c, mix(ti, mid, (.10, .092, .08), (.21, .195, .17))); c = mix(ti, ramp(ti, big, [(.45, 0.), (.72, .42)]), c, (.27, .235, .185)); col(ti, c); rough(ti, ramp(ti, mid, [(.3, .38), (.7, .72)]))
h = math_(ti, 'ADD', math_(ti, 'MULTIPLY', br.outputs['Fac'], -1.), math_(ti, 'ADD', math_(ti, 'MULTIPLY', mid, .28), math_(ti, 'MULTIPLY', fine, .10))); bump(ti, h, .28, .9)
box(0, 36, GZ-4, 330, 114, 4, ti)
# 砂と小石
st = mat('stone', Roughness=.72, Specular_IOR_Level=.35); pv = pos(st, obj=True); c = ramp(st, noise(st, pv, 3.2, 9, .75), [(.33, (.16, .145, .13)), (.47, (.46, .42, .36)), (.60, (.62, .58, .52)), (.72, (.82, .79, .74))]); v = node(st, 'TexVoronoi', Scale=9.); link(st, pv, v.inputs['Vector']); c = mix(st, ramp(st, v.outputs['Distance'], [(.10, .85), (.20, 0.)]), c, (.05, .045, .042)); col(st, c); bump(st, noise(st, pv, 6., 8, .7), .12, .7)
def pebble(x, t, z, r, sd):
    q = np.random.default_rng(sd); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5 if r > .5 else 2, radius=1); o = bpy.context.object; n = len(o.data.vertices); V = np.empty(n*3); o.data.vertices.foreach_get('co', V); V = V.reshape(-1, 3); d = 1.
    for k in range(7): a = q.normal(size=3); a /= np.linalg.norm(a); d = d-.16*np.maximum(V@a-.52, 0)*1.6+.035*np.sin(V@q.normal(size=3)*2.6+q.uniform(0, 6))
    V = V*np.reshape(d, (-1, 1))*np.array([1.12, .92, .74]); o.data.vertices.foreach_set('co', V.ravel()); o.scale = (r,)*3; o.rotation_euler = (q.uniform(-.2, .2), q.uniform(-.2, .2), q.uniform(0, 6)); o.location = (x, -t, z+r*.66); return put(o, st, True)
for i in range(150):
    t, x = random.uniform(2, 90), random.uniform(-74, 74)
    if abs(x) < 31 and 6 < t < 49: continue
    pebble(x, t, GZ, .05+.16*random.random()**4, i)
for i, (x, t, r) in enumerate(((-24, 60, .42), (9.5, 84, .5), (52, 38, .6), (-58, 71, .55))): pebble(x, t, GZ, r, 900+i)
# ---------- 玄関マット：ココヤシの毛。題字は毛の色で出す ----------
MW, MT, MCX, MCT, MR = 60., 37., 0., 27.5, math.radians(1.2); im = bpy.data.images.load(W+'/mat.png'); mw, mh = im.size; a = np.empty(mw*mh*4, np.float32); im.pixels.foreach_get(a); a = a.reshape(mh, mw, 4)[..., 0]
base = mat('matbase', Base_Color=(.05, .035, .02), Roughness=1.); box(MCX, MCT, GZ, MW-1, MT-1, .7, base, MR, .3)
N = int(MW*MT*(95 if scale > .3 else 45)); u, v = rng.random(N), rng.random(N); keep = (np.abs(u-.5)*MW < MW/2-.3+rng.normal(0, .12, N)) & (np.abs(v-.5)*MT < MT/2-.3+rng.normal(0, .12, N)); u, v = u[keep], v[keep]; N = len(u)
ink = a[np.clip((v*mh).astype(int), 0, mh-1), np.clip((u*mw).astype(int), 0, mw-1)] < .5; K = 5; L = rng.uniform(1.15, 1.75, N); X, Y = (u-.5)*MW, (v-.5)*MT; low = np.sin(X*.33+2*np.sin(Y*.21))*np.sin(Y*.41+1.); worn = np.exp(-((X-4)/15)**2-((Y+3)/10)**2)
tl = rng.normal(0, .30, (N, 2))+np.stack([.16*low+.10, .12*np.sin(X*.2)-.22*worn], 1); cur = rng.normal(0, .16, (N, 2)); s = np.linspace(0, 1, K)
PP = np.stack([X[:, None]+(tl[:, :1]*s+cur[:, :1]*np.sin(s*3)*.6)*L[:, None], Y[:, None]+(tl[:, 1:]*s+cur[:, 1:]*np.sin(s*3)*.6)*L[:, None], .6+L[:, None]*s*(1-.22*worn[:, None])*(1-.12*s)], -1)
hc = bpy.data.hair_curves.new('coir'); hc.add_curves([K]*N); hc.attributes['position'].data.foreach_set('vector', PP.astype(np.float32).ravel()); ra = hc.attributes.get('radius') or hc.attributes.new('radius', 'FLOAT', 'POINT'); ra.data.foreach_set('value', np.repeat((rng.uniform(.028, .055, N))[:, None]*np.ones(K), 1, 0).astype(np.float32).ravel())
tone = np.clip(rng.normal(.5, .2, N), 0, 1)[:, None]; C = np.array([.215, .125, .055])*(1-tone)+np.array([.50, .335, .175])*tone; Ck = np.array([.012, .011, .011])*(1-tone)+np.array([.040, .036, .033])*tone; C = np.where(ink[:, None], Ck, C); C = C*(1+.12*low[:, None]); at_ = hc.attributes.new('tone', 'FLOAT_COLOR', 'CURVE'); at_.data.foreach_set('color', np.c_[C, np.ones(N)].astype(np.float32).ravel())
cm = mat('coir', Roughness=.62, Specular_IOR_Level=.3); q = node(cm, 'Attribute', _attribute_name='tone'); col(cm, q.outputs['Color']); hc.materials.append(cm); o = bpy.data.objects.new('coir', hc); S.collection.objects.link(o); o.matrix_world = at(MCX, MCT, GZ, MR)
# ---------- 上がりかまちと廊下 ----------
def wood(name, c0, c1, plank, dirx, ro=(.24, .42), coat=.25, gap=True):
    m = mat(name, Coat_Weight=coat, Coat_Roughness=.18); p = pos(m); q = node(m, 'SeparateXYZ'); link(m, p, q.inputs[0]); al, ac = (q.outputs[0], q.outputs[1]) if dirx else (q.outputs[1], q.outputs[0]); r = math_(m, 'MULTIPLY', ac, 1/plank); idx = math_(m, 'FLOOR', r); wn = node(m, 'TexWhiteNoise', _noise_dimensions='1D'); link(m, idx, wn.inputs['W']); rv = wn.outputs['Value']
    cb = node(m, 'CombineXYZ'); link(m, math_(m, 'MULTIPLY', math_(m, 'ADD', al, math_(m, 'MULTIPLY', rv, 900.)), .018), cb.inputs[0]); link(m, math_(m, 'MULTIPLY', ac, .42), cb.inputs[1]); link(m, math_(m, 'MULTIPLY', rv, 50.), cb.inputs[2])
    g = noise(m, cb.outputs[0], 1., 4., .55, .9); rings = math_(m, 'FRACT', math_(m, 'MULTIPLY', g, 7.)); cf = node(m, 'CombineXYZ'); link(m, math_(m, 'MULTIPLY', al, .35), cf.inputs[0]); link(m, math_(m, 'MULTIPLY', ac, 9.), cf.inputs[1]); link(m, rv, cf.inputs[2]); fi = noise(m, cf.outputs[0], 1., 6., .7)
    f = math_(m, 'ADD', math_(m, 'MULTIPLY', ramp(m, rings, [(0., 0.), (.75, .8), (.95, 1.), (1., 0.)]), .42), math_(m, 'MULTIPLY', fi, .62)); c = mix(m, f, c1, c0); c = mix(m, 1., c, ramp(m, rv, [(0., .72), (1., 1.18)]), 'MULTIPLY'); pore = ramp(m, fi, [(.30, .45), (.42, 1.)]); c = mix(m, .8, c, pore, 'MULTIPLY'); hgt = math_(m, 'MULTIPLY', fi, .25)
    if gap: e = math_(m, 'ABSOLUTE', math_(m, 'SUBTRACT', math_(m, 'FRACT', r), .5)); gp = ramp(m, e, [(.488, 0.), (.497, 1.)]); c = mix(m, gp, c, (.012, .007, .004)); hgt = math_(m, 'SUBTRACT', hgt, gp)
    col(m, c); w = noise(m, p, .07, 6., .65); rough(m, ramp(m, w, [(.3, ro[0]), (.7, ro[1])])); bump(m, hgt, .06, .8); return m
hall = wood('hall', (.46, .265, .13), (.215, .105, .045), 9.2, True); kam = wood('kam', (.30, .150, .066), (.13, .056, .022), 40, True, (.16, .30), .5, False)
box(0, 111, -5, 330, 30, 5, hall); box(0, 95.2, -13, 330, 5.4, 13.35, kam, 0, .5); box(0, 127, -5, 330, 4.4, 5.25, kam, 0, .12)
# ---------- 目覚まし時計（あおむけ）。針はページのほうで描く ----------
CX, CT, CR = 17.5, 108.5, 5.6; ch = mat('chrome', Metallic=1., Base_Color=(.72, .71, .69), Roughness=.10); en = mat('enamel', Base_Color=(.36, .018, .012), Roughness=.16, Coat_Weight=1., Coat_Roughness=.04); bump(en, noise(en, pos(en), .8, 3), .02, .4); T = at(CX, CT, 0, math.radians(-9))
lathe([(0, 0), (5.2, 0), (6.05, .5), (6.35, 1.6), (6.35, 3.6), (6.2, 4.2), (6.05, 4.3)], en, T); lathe([(6.28, 4.05), (6.36, 4.35), (6.2, 4.75), (5.9, 4.82), (5.66, 4.55), (5.62, 4.1), (5.62, 4.0)], ch, T)
fc = mat('face', Roughness=.42, Coat_Weight=.6, Coat_Roughness=.05); uv = node(fc, 'UVMap').outputs[0]; col(fc, img(fc, 'face.png', uv).outputs[0]); r_ = CR+.08; q_ = np.linspace(0, 2*np.pi, 128, endpoint=False); raw(np.stack([r_*np.cos(q_), r_*np.sin(q_), 0*q_+4.12], 1), [tuple(range(128))], fc, np.stack([.5+.5*np.cos(q_), .5+.5*np.sin(q_)], 1), False, T)
for s_ in (-1, 1):
    B = T @ Matrix.Translation((s_*4.15, 6.9, 2.2)) @ Matrix.Rotation(-s_*.52, 4, 'Z') @ Matrix.Rotation(-math.pi/2, 4, 'X'); lathe([(0, 1.9), (.9, 1.8), (1.9, 1.35), (2.45, .6), (2.6, 0), (2.5, -.05), (2.3, .5), (1.6, 1.2), (0, 1.5)], ch, B); lathe([(0, 2.45), (.35, 2.35), (.4, 2.1), (.3, 1.8)], ch, B)
    tube([(s_*3.4, 5.2, 2.2), (s_*3.8, 6.1, 2.2), (s_*4.2, 7.2, 2.2)], .2, ch, M=T); tube([(s_*3.6, -5., 2.2), (s_*4.4, -6.2, 2.2), (s_*4.9, -7.1, 2.2)], .26, ch, M=T); lathe([(0, .5), (.42, .4), (.45, 0), (.4, -.4), (0, -.5)], mat('gum%d' % s_, Base_Color=(.02, .02, .02), Roughness=.6), T @ Matrix.Translation((s_*4.95, -7.2, 2.2)))
tube([(-3.4, 8.6, 2.2), (-3., 9.9, 2.2), (0, 10.7, 2.2), (3., 9.9, 2.2), (3.4, 8.6, 2.2)], .2, ch, M=T); tube([(0, 6.1, 2.2), (0, 8.4, 2.2)], .14, ch, M=T); lathe([(0, .42), (.3, .3), (.42, 0), (.3, -.3), (0, -.42)], ch, T @ Matrix.Translation((0, 8.3, 2.2)))
# ---------- お札：しわと、角の折れ ----------
n1, n2 = 240, 128; BW, BH = 16., 8.5; u, v = np.meshgrid(np.linspace(0, 1, n1), np.linspace(0, 1, n2)); x, y = (u-.5)*BW, (v-.5)*BH; z = np.zeros_like(x)
for _ in range(34):
    th = rng.uniform(0, np.pi); d = x*np.cos(th)+y*np.sin(th)-rng.uniform(-7, 7); ln = -x*np.sin(th)+y*np.cos(th)-rng.uniform(-6, 6); z += rng.choice([-1, 1])*rng.uniform(.02, .10)*np.exp(-np.abs(d)/rng.uniform(.25, .9))*np.exp(-(ln/rng.uniform(1.5, 4.5))**2)
z += .30*np.exp(-np.abs(x-.15)/1.1)+.16*np.sin(x*.55+.4)*np.sin(y*.6+1)+.20*(np.abs(x)/8)**3+.10*(y/4.2)**2; z -= z.min(); z += .10
d = (x+y)/2**.5-6.75; f = np.maximum(d, 0); an = np.minimum(f/.16, 2.75); xx = x-(f-np.where(f > 0, np.minimum(f, .4)*.0+f*np.cos(an), 0))/2**.5; yy = y-(f-f*np.cos(an))/2**.5; z = z+np.where(f > 0, .10+.20*np.sin(np.minimum(an, np.pi))+f*.16, 0)
bi = mat('bill', Roughness=.8, Specular_IOR_Level=.22); uv_ = node(bi, 'UVMap').outputs[0]; A, B_ = img(bi, 'front.webp', uv_).outputs[0], img(bi, 'back.webp', uv_).outputs[0]; bf = node(bi, 'NewGeometry').outputs['Backfacing']; c = mix(bi, bf, A, B_); c = mix(bi, .55, c, ramp(bi, noise(bi, uv_, 5., 8, .7), [(.3, (.66, .56, .42)), (.65, (1., 1., 1.))]), 'MULTIPLY'); col(bi, c); bump(bi, noise(bi, uv_, 70., 6, .7), .03, .6)
grid(np.stack([xx, yy, z], -1), bi, np.stack([u, v], -1), M=at(-15, 107.5, 0, math.radians(11)))
cn = mat('coin', Metallic=1., Base_Color=(.60, .36, .20), Roughness=.32); cn2 = mat('coin2', Metallic=1., Base_Color=(.62, .60, .56), Roughness=.28)
for m_, x_, t_, R_, z_, sd in ((cn, -3.4, 115.0, 1.17, 0, 1), (cn2, -5.2, 116.2, 1.13, .15, 2)):
    v = pos(m_, obj=True); bump(m_, noise(m_, v, 2.6, 3, .4), .10, .7); lathe([(0, .10), (R_*.86, .10), (R_*.9, .15), (R_*.98, .15), (R_, .1), (R_, 0)], m_, at(x_, t_, z_, sd), sub=0)
# ---------- 畳 ----------
ta = mat('tatami', Specular_IOR_Level=.32, Roughness=.6, Sheen_Weight=.06); v = pos(ta, (1/60, 1/62, 1)); tc = img(ta, 'tatami_c.png', v).outputs[0]; ag = ramp(ta, noise(ta, pos(ta), .045, 5), [(.3, .80), (.7, 1.10)]); col(ta, mix(ta, 1., tc, ag, 'MULTIPLY')); bump(ta, img(ta, 'tatami_h.png', v, True).outputs[0], .16, 1.)
he = mat('heri', Roughness=.75, Sheen_Weight=.2); p = pos(he); q = node(he, 'SeparateXYZ'); link(he, p, q.inputs[0]); a1 = math_(he, 'SINE', math_(he, 'MULTIPLY', q.outputs[0], 44.)); a2 = math_(he, 'SINE', math_(he, 'MULTIPLY', q.outputs[1], 44.)); fx = math_(he, 'ABSOLUTE', math_(he, 'SUBTRACT', math_(he, 'FRACT', math_(he, 'MULTIPLY', q.outputs[1], 1/2.4)), .5)); fy = math_(he, 'ABSOLUTE', math_(he, 'SUBTRACT', math_(he, 'FRACT', math_(he, 'MULTIPLY', q.outputs[0], 1/3.)), .5)); k = math_(he, 'LESS_THAN', math_(he, 'ABSOLUTE', math_(he, 'SUBTRACT', math_(he, 'ADD', fx, fy), .3)), .05); col(he, mix(he, k, (.020, .032, .026), (.17, .14, .06))); bump(he, math_(he, 'MULTIPLY', a1, a2), .05, .7)
box(0, 176, -5, 330, 93.6, 5, ta); box(-43.5, 176, -.4, 5.8, 93.6, .55, he, 0, .1); box(-43.5, 176, -.3, .12, 93.7, .6, mat('gp', Base_Color=(.004, .003, .002)))
# ---------- こたつ ----------
TX0, TX1, TT0, TT1 = -11., 66., 151., 184.; TZ = 37.; cx, cy, hx, hy = (TX0+TX1)/2, -(TT0+TT1)/2, (TX1-TX0)/2, (TT1-TT0)/2
bo = wood('ita', (.235, .105, .042), (.085, .032, .012), 77, True, (.26, .36), .2, False); o = box(cx, (TT0+TT1)/2, TZ, 2*hx, 2*hy, 3.4, bo, 0, 1.1, 8)
fu = mat('futon', Roughness=1., Sheen_Weight=.08, Sheen_Roughness=.5, Specular_IOR_Level=.08); uvn = node(fu, 'UVMap').outputs[0]; su = node(fu, 'SeparateXYZ'); link(fu, uvn, su.inputs[0])
def band(src, per, c0, w): return math_(fu, 'LESS_THAN', math_(fu, 'ABSOLUTE', math_(fu, 'SUBTRACT', math_(fu, 'FRACT', math_(fu, 'ADD', math_(fu, 'MULTIPLY', src, 1/per), 100-c0+.5)), .5)), w/per/2)
def threads(s_): c = mix(fu, band(s_, 21, .0, 8.2), (.26, .035, .022), (.030, .040, .062)); c = mix(fu, band(s_, 21, .5, 4.4), c, (.52, .43, .28)); c = mix(fu, band(s_, 21, .5, .9), c, (.20, .03, .02)); return mix(fu, band(s_, 21, .255, .7), c, (.55, .47, .32))
wb = [math_(fu, 'ADD', su.outputs[i], math_(fu, 'MULTIPLY', noise(fu, uvn, .25), .5)) for i in (0, 1)]; tw = math_(fu, 'LESS_THAN', math_(fu, 'FRACT', math_(fu, 'MULTIPLY', math_(fu, 'ADD', su.outputs[0], su.outputs[1]), 1/.24)), .5); fz = noise(fu, uvn, 2.2, 6, .72); c = mix(fu, tw, threads(wb[0]), threads(wb[1])); col(fu, mix(fu, 1., c, ramp(fu, fz, [(.25, .7), (.75, 1.25)]), 'MULTIPLY')); lo = noise(fu, uvn, .16, 2.5, .5, .6); bump(fu, math_(fu, 'ADD', math_(fu, 'MULTIPLY', fz, .10), math_(fu, 'MULTIPLY', lo, 1.5)), 1., .75)
rc = 5.; per = [2*(hx-rc), math.pi/2*rc, 2*(hy-rc), math.pi/2*rc]*2; nS, nD = 1500, 130
def edge(s_):   # 天板のふちを一周する点と外向き
    k = 0
    while s_ > per[k]: s_ -= per[k]; k += 1
    a = -math.pi/2+(k//2)*math.pi/2; n = np.array([math.cos(a), math.sin(a)]); tg = np.array([-n[1], n[0]]); h1, h2 = (hy, hx) if k//2 % 2 == 0 else (hx, hy)
    if k % 2 == 0: return n*h1+tg*(s_-(h2-rc)), n
    b = a+s_/rc; m = np.array([math.cos(b), math.sin(b)]); n2_ = np.array([-n[1], n[0]]); return n*(h1-rc)+n2_*(h2-rc)+m*rc, m
sm = np.linspace(0, sum(per), nS, endpoint=False); E_ = [edge(q) for q in sm]; Ep, En = np.array([e[0] for e in E_]), np.array([e[1] for e in E_]); Lt = sum(per)
fo = np.zeros(nS); f2 = np.zeros(nS)
for k_, a_ in ((9, .5), (14, .6), (23, .5), (37, .32), (58, .16)): q0 = rng.uniform(0, 6.3); fo += a_*(1-1.7*np.abs(np.sin(np.pi*k_*sm/Lt+q0+.6*np.sin(2*np.pi*3*sm/Lt+q0*2)))**.8); f2 += a_*np.sin(2*np.pi*k_*sm/Lt+q0*3)
cor = np.zeros(nS); acc = 0
for k in range(8): acc += per[k]; cor += np.exp(-(((sm-(acc-per[k]/2)+Lt/2) % Lt-Lt/2)/9)**2) if k % 2 else 0
r = np.linspace(0, 1, nD)[:, None]; REACH = 26+1.6*f2+3.*cor; dd = r*REACH; fall = (1-ss(0, 21, dd))**1.25; zz = (TZ-.3)*fall; amp = np.clip(dd/8, 0, 1)*(1+1.1*cor); lay = ss(17, 24, dd)
zz = zz+fo*amp*(2.3*(1-lay)+.9*lay)*np.exp(-np.maximum(dd-20, 0)/14)+.4*np.sin(sm*.8+dd*.3)*np.clip(dd/6, 0, 1)*.5
lift = np.exp(-((Ep[:, 0]+cx-9)/13)**2)*(En[:, 1] < -.7); zz = np.maximum(zz, .5+1.5*lay)+lift*ss(13, 25, dd)*4.6; out_ = dd+.8*fo*np.clip(dd/10, 0, 1)
zz -= ss(.965, 1., r)*1.6*(1-lift*.6); P = np.stack([cx+Ep[:, 0]+En[:, 0]*out_, cy+Ep[:, 1]+En[:, 1]*out_, np.maximum(zz, .1)], -1); run = np.cumsum(np.concatenate([np.zeros((1, nS)), np.linalg.norm(np.diff(P, axis=0), axis=2)]), 0); UV = np.stack([Ep[:, 0]+En[:, 0]*run, Ep[:, 1]+En[:, 1]*run], -1)
o = grid(P, fu, UV, True); d = o.modifiers.new('t', 'SOLIDIFY'); d.thickness = .9; d.offset = -1
# みかん、湯のみ
mk = mat('mikan', Roughness=.34, Specular_IOR_Level=.5, Subsurface_Weight=.25, Subsurface_Radius=(1., .35, .08), Subsurface_Scale=.5); v = pos(mk, obj=True); vo = node(mk, 'TexVoronoi', Scale=5.2); link(mk, v, vo.inputs['Vector']); col(mk, mix(mk, ramp(mk, noise(mk, v, .8, 4), [(.35, 0.), (.7, 1.)]), (.86, .235, .012), (.90, .36, .025))); bump(mk, ramp(mk, vo.outputs['Distance'], [(0., 0.), (.45, 1.)]), .045, .7); gr = mat('heta', Base_Color=(.12, .19, .045), Roughness=.7)
def mikan(x, t, R_, rx, rz, z=TZ+3.4):
    M = Matrix.Translation((x, -t, z+R_*.76)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Scale(R_, 4); a = np.linspace(-np.pi/2, np.pi/2, 60); lathe([(max(math.cos(b), 0)*(1+.03*math.cos(4*b)), math.sin(b)*.78-(.10*math.exp(-(math.cos(b)/.22)**2) if b > 0 else -.05*math.exp(-(math.cos(b)/.2)**2))) for b in a], mk, M, 96, 0)
    lathe([(0, .74), (.05, .735), (.10, .70), (.09, .67)], gr, M, 24)
mikan(4, 160, 3.7, .18, 1); mikan(11.2, 163.5, 3.5, -.3, 2); mikan(5.8, 167.6, 3.3, .5, .4); mikan(48, 176, 3.6, .3, 3)
ya = mat('yaki', Roughness=.30, Coat_Weight=.4); v = pos(ya, obj=True); col(ya, ramp(ya, noise(ya, v, .9, 8, .7), [(.35, (.055, .085, .095)), (.6, (.16, .22, .225)), (.75, (.34, .36, .33))])); bump(ya, noise(ya, v, 1.2, 5), .08, .5); T = at(25.5, 171, TZ+3.4); lathe([(0, .3), (2.6, .3), (2.7, 0), (3., 0), (3.2, .5), (3.65, 2.5), (3.75, 6), (3.7, 7.6), (3.55, 7.75), (3.4, 7.6), (3.42, 5.5), (3.3, 2.5), (2.6, 1.), (0, .8)], ya, T)
cha = mat('ocha', Base_Color=(.16, .19, .022), Roughness=.02, Specular_IOR_Level=.5); lathe([(0, 5.9), (3.2, 5.9), (3.4, 5.96), (3.46, 6.05)], cha, T, sub=0)
# リモコン
RW, RL = 5., 17.6; bk = mat('body', Base_Color=(.018, .018, .02), Roughness=.42); T = at(9.5, 212.2, 0, math.radians(-14)); o = box(0, 0, 0, RW, RL, 1.7, bk, 0, .5); o.matrix_world = T @ Matrix.Translation((0, 0, .85))
rm = mat('remote', Roughness=.38); uv_ = node(rm, 'UVMap').outputs[0]; t_ = img(rm, ROOT+'/kotatsu/img/remote.webp', uv_); col(rm, t_.outputs[0]); bump(rm, t_.outputs[1], .5, .9); x_, y_ = RW/2-.32, RL/2-.32; raw([(-x_, -y_, 1.712), (x_, -y_, 1.712), (x_, y_, 1.712), (-x_, y_, 1.712)], [(0, 1, 2, 3)], rm, [(.064, .018), (.936, .018), (.936, .982), (.064, .982)], False, T)
# ---------- 台所：ステンレスの天板 ----------
kf = wood('kf', (.20, .115, .06), (.09, .045, .02), 11, True); box(0, 226, -5, 330, 7, 5, kf)
sl = mat('steel', Metallic=1., Base_Color=(.56, .565, .56), Anisotropic=.5); n_ = noise(sl, pos(sl, (.35, 24, 1)), 1., 6, .7); bump(sl, n_, .02, .8); rough(sl, ramp(sl, noise(sl, pos(sl), .11, 3, .5, .3), [(.3, .315), (.7, .35)])); tg_ = node(sl, 'CombineXYZ', X=1.); link(sl, tg_.outputs[0], bs(sl).inputs['Tangent']); box(0, 279.5, -5, 330, 101, CZ+5, sl, 0, .7); box(0, 334, -5, 330, 14, 5, kf)
def V_(r_, a, x): return (x, r_*math.cos(a), r_*math.sin(a))
RT = at(-1., 257, CZ, math.radians(9)); R0, X0, X1 = 2.5, -15., 15.; fi = mat('film', Base_Color=(.62, .67, .69), Roughness=.13, Specular_IOR_Level=.75, Subsurface_Weight=.7, Subsurface_Scale=.5, Coat_Weight=1., Coat_Roughness=.05); bump(fi, noise(fi, pos(fi, (3.2, .22, .22), obj=True), 1., 5, .6), .10, .5)
def roll(r0, r1, x0, x1, mt, n=180, wob=0.):
    a = np.linspace(0, 2*np.pi, n, endpoint=False); X_ = np.linspace(x0, x1, 200); r2 = r0+wob*(np.sin(X_*.9)*.5+np.sin(X_*2.3+1)*.3+rng.normal(0, .15, 200)); P = np.array([[V_(rr, b, xx_) for b in a] for rr, xx_ in zip(r2, X_)]); e1 = np.array([[V_(r1, b, x1) for b in a]]); e0 = np.array([[V_(r1, b, x0) for b in a]]); P = np.concatenate([e0, P, e1, e0]); P[:, :, 2] += R0; return grid(P, mt, None, True, RT)
roll(R0, 1.6, X0, X1, fi, wob=.02); cd_ = mat('card', Base_Color=(.40, .275, .165), Roughness=.85); roll(1.6, 1.35, X0-.5, X1+.5, cd_)
# 引き出したフィルム：ロールの上から手前へたれて、くしゃっと寄っている
fm = mat('sheet', Roughness=.04, Transmission_Weight=1., IOR=1.45, Base_Color=(.97, .985, 1.)); nt = fm.node_tree; tr = node(fm, 'BsdfTransparent'); gl = node(fm, 'BsdfGlossy'); gl.inputs['Roughness'].default_value = .05; di = node(fm, 'BsdfDiffuse'); di.inputs[0].default_value = (.85, .9, .95, 1); fr = node(fm, 'Fresnel'); fr.inputs[0].default_value = 1.55; m1 = node(fm, 'MixShader'); m2 = node(fm, 'MixShader'); m1.inputs[0].default_value = .055; link(fm, tr.outputs[0], m1.inputs[1]); link(fm, di.outputs[0], m1.inputs[2]); link(fm, math_(fm, 'MULTIPLY', fr.outputs[0], 1.5), m2.inputs[0]); link(fm, m1.outputs[0], m2.inputs[1]); link(fm, gl.outputs[0], m2.inputs[2]); link(fm, m2.outputs[0], [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0].inputs[0])
nu, nv = 420, 300; u, v = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); LEN = 21.; ln = v*LEN; edge_ = 1.8*np.sin(u*9+1)+1.1*np.sin(u*23)+.5*np.sin(u*51+2); ln = ln*(1+edge_*v/LEN); pin_ = 1-.30*ss(.15, 1, v)*(1+.1*np.sin(v*6)); x = (u-.5)*29.6*pin_+1.2*ss(.2, 1, v)
wr = 0
for k_ in range(26): c0 = rng.uniform(0, 1); w0 = rng.uniform(.004, .022); wr = wr+rng.choice([-1, 1], p=[.3, .7])*rng.uniform(.15, .75)*np.exp(-np.abs(u-c0-(v-.5)*rng.uniform(-.22, .22)-.02*np.sin(v*rng.uniform(3, 9)))/w0)*ss(rng.uniform(0, .35), rng.uniform(.5, .9), v)
for k_ in range(26): th = rng.uniform(0, 3.14); d = (u-rng.random())*28*np.cos(th)+(v-rng.uniform(.4, 1.))*20*np.sin(th); wr = wr+rng.uniform(.05, .22)*np.exp(-np.abs(d)/rng.uniform(.15, .5))*ss(.3, .6, v)
q = ln/(R0+.05); a = np.minimum(q, 1.9); over = np.maximum(ln-1.9*(R0+.05), 0); yb, zb = -np.sin(a)*(R0+.05), R0+np.cos(a)*(R0+.05); z0 = R0+np.cos(1.9)*(R0+.05); y = np.where(over > 0, yb-over*.93, yb); z = np.where(over > 0, .12+(z0-.12)*np.exp(-over/2.2), zb)+np.abs(wr)*ss(0, 3, over)+.03*np.abs(wr); grid(np.stack([x, y, z], -1), fm, M=RT)
# ラップの箱
bx = mat('hako', Roughness=.5, Coat_Weight=.35, Coat_Roughness=.2); T = at(3, 242.5, CZ, math.radians(-3)); o = box(0, 0, 0, 31.4, 5.4, 5.2, mat('hs', Base_Color=(.62, .60, .55), Roughness=.6), 0, .08); o.matrix_world = T @ Matrix.Translation((0, 0, 2.6)); col(bx, img(bx, 'hako.png', node(bx, 'UVMap').outputs[0]).outputs[0]); raw([(-15.65, -2.65, 5.215), (15.65, -2.65, 5.215), (15.65, 2.65, 5.215), (-15.65, 2.65, 5.215)], [(0, 1, 2, 3)], bx, [(0, 0), (1, 0), (1, 1), (0, 1)], False, T)
# 茶わんとごはん、水滴
ce = mat('cer', Base_Color=(.80, .785, .74), Roughness=.10, Coat_Weight=.6, Coat_Roughness=.03); T = at(-37, 263, CZ); lathe([(0, .5), (2.4, .5), (2.5, 0), (2.9, 0), (3., .8), (4.9, 2.4), (6.1, 4.8), (6.5, 6.6), (6.3, 6.7), (5.9, 5.), (4.7, 2.9), (2.6, 1.4), (0, 1.1)], ce, T); lathe([(6.17, 4.9), (6.46, 6.), (6.52, 6.35)], mat('ai', Base_Color=(.02, .05, .2), Roughness=.12), T)
rice = mat('rice', Base_Color=(.87, .86, .81), Roughness=.36, Subsurface_Weight=.5, Subsurface_Radius=(1, 1, .9), Subsurface_Scale=.25); bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1); g0 = bpy.context.object; g0.data.materials.append(rice); g0.data.polygons.foreach_set('use_smooth', [True]*len(g0.data.polygons)); g0.scale = (.31, .135, .125); g0.location = (0, 0, -80)
for i in range(1500):
    rr = 5.3*math.sqrt(random.random()); b = random.uniform(0, 6.283); o = bpy.data.objects.new('r', g0.data); S.collection.objects.link(o); o.scale = g0.scale; o.location = (-37+rr*math.cos(b), -263+rr*math.sin(b), CZ+7.4-.095*rr*rr+random.uniform(-.25, .25)); o.rotation_euler = (random.uniform(-.7, .7), random.uniform(-.7, .7), random.uniform(0, 6.3))
wa = mat('water', Roughness=0., Transmission_Weight=1., IOR=1.33)
for i in range(110):
    x_, t_ = random.uniform(-72, 72), random.uniform(233, 298)
    if abs(x_) < 19 and 238 < t_ < 284 or math.hypot(x_+37, t_-263) < 8: continue
    q = .09+.36*random.random()**3; bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=q, location=(x_, -t_, CZ)); o = bpy.context.object; o.scale = (random.uniform(.9, 1.3), random.uniform(.9, 1.2), .42); put(o, wa, True)
for f_ in ('shoe.py', 'mizu.py', 'uwagi.py'): exec(open(__file__.replace('scene.py', f_)).read())

# ---------- 光 ----------
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[1].default_value = 0.
def area(x, t, z, sx, sy, e, c, tgt=None, spread=math.pi):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = sx, sy; l.energy = e; l.color = c; l.spread = spread; o = bpy.data.objects.new('a', l); S.collection.objects.link(o); o.location = (x, -t, z); o.rotation_euler = (o.location-Vector((tgt[0], -tgt[1], 0) if tgt else (x, -t, -100))).to_track_quat('Z', 'Y').to_euler(); o.visible_camera = False; return o
SUN = {'am': ((.80, .50, .74), (1., .86, .66), 34.), 'pm': ((-.90, .22, .43), (1., .50, .20), 30.)}   # 日の来る向き（x, 世界の y, z）
def gobo(L, holes):   # 日ざしの窓：床に落ちる四角い光を決めて、そのぶんだけ穴をあけた板を日の向きに置く。穴には桟がある
    dk = mat('dark', Base_Color=(0, 0, 0), Roughness=1., Specular_IOR_Level=0.); Z = 120.; L = np.array(L)/L[2]; g = .5
    xs, ys = np.arange(-240, 240, g), np.arange(-560, 120, g); X, Y = np.meshgrid(xs, ys, indexing='ij'); op = np.zeros(X.shape, bool)
    for (x0, t0, x1, t1, zf, nx, ny, skew) in holes:
        U = X-(t0+t1)/2*0+skew*(-Y-(t0+t1)/2); u_ = (U-x0)/(x1-x0); v_ = (-Y-t0)/(t1-t0); i = (u_ > 0) & (u_ < 1) & (v_ > 0) & (v_ < 1); b = 1.5
        i &= ((u_*nx) % 1*(x1-x0)/nx > b) & ((v_*ny) % 1*(t1-t0)/ny > b); op |= i
    if mode == 'am':   # 葉のかげ
        q = np.random.default_rng(12)
        for _ in range(330):
            cx_, cy_ = q.normal(34, 20), q.normal(-18, 17); th = q.uniform(0, 3.14); a_, b_ = q.uniform(1.8, 4.2), q.uniform(.9, 1.7); dx, dy = X-cx_, Y-cy_; e = ((dx*np.cos(th)+dy*np.sin(th))/a_)**2+((-dx*np.sin(th)+dy*np.cos(th))/b_)**2 < 1; op &= ~e
    I, J = np.where(~op[:-1, :-1]); nx_ = len(ys); V = np.stack([X.ravel()+L[0]*Z, Y.ravel()+L[1]*Z, np.full(X.size, Z)], -1); k = I*nx_+J; F = np.stack([k, k+nx_, k+nx_+1, k+1], -1); o = raw(V, F, dk, None, False); o.visible_camera = o.visible_glossy = o.visible_diffuse = o.visible_transmission = False
    big_ = raw([(-3000, -3000, Z+1), (3000, -3000, Z+1), (3000, 3000, Z+1), (-3000, 3000, Z+1)], [(0, 1, 2, 3)], dk); big_.hide_render = True
if mode == 'sky':
    bg.inputs[0].default_value = (.80, .90, 1.0, 1); bg.inputs[1].default_value = .16
    area(115, -70, 110, 150, 120, 78e3*3, (.86, .93, 1.), (10, 40)); area(-190, 120, 120, 130, 170, 78e3*3.2, (.84, .92, 1.), (0, 130)); area(180, 250, 110, 120, 110, 78e3*2.4, (.88, .95, 1.), (0, 230)); area(-170, 385, 110, 100, 110, 78e3*2.2, (.88, .95, 1.), (0, 368)); area(-175, 455, 105, 120, 110, 78e3*2.3, (.88, .95, 1.), (0, 440))
elif mode in SUN:
    L, c, e = SUN[mode]; l = bpy.data.lights.new('s', 'SUN'); l.energy = e; l.angle = math.radians(.9); l.color = c; o = bpy.data.objects.new('s', l); S.collection.objects.link(o); o.rotation_euler = Vector(L).to_track_quat('Z', 'Y').to_euler()
    gobo(L, [(-24, 6, 50, 84, 0, 3, 4, .22), (-36, 97, 30, 121, 0, 4, 1, .22), (-46, 136, 40, 204, 0, 4, 2, .22), (-20, 236, 60, 292, 0, 3, 2, .22), (-34, 299, 40, 326, 0, 3, 1, .22), (-22, 352, 44, 396, 0, 3, 2, .22), (-26, 416, 40, 474, 0, 3, 3, .22)] if mode == 'am' else [(-60, 14, 30, 78, 0, 4, 3, -.30), (-38, 98, 62, 124, 0, 4, 1, -.3), (-70, 176, 26, 218, 0, 4, 2, -.30), (-40, 240, 34, 296, 0, 3, 3, -.30), (-40, 302, 30, 326, 0, 3, 1, -.30), (-52, 346, 18, 390, 0, 3, 2, -.30), (-46, 414, 22, 470, 0, 3, 3, -.30)])
elif mode == 'lamp':
    area(34, 150, 250, 46, 46, 62e3*5.2, (1., .72, .42)).visible_glossy = False; area(-60, 150, 200, 20, 20, 62e3*.5, (1., .72, .42), (10, 170)); area(-30, 24, 200, 18, 18, 62e3*2.6, (1., .66, .34), (0, 40)); area(-105, 300, 150, 90, 90, 62e3*.8, (1., .84, .62), (0, 262)); area(46, 352, 190, 24, 24, 62e3*2.0, (1., .80, .55), (0, 366)).visible_glossy = False; area(30, 440, 210, 34, 34, 62e3*2.6, (1., .76, .47), (0, 440)).visible_glossy = False; bg.inputs[0].default_value = (.18, .28, .62, 1); bg.inputs[1].default_value = .018
elif mode == 'heat':
    for x_, t_ in ((3, 205), (9, 207), (15, 205)): l = bpy.data.lights.new('h', 'POINT'); l.energy = 5200; l.color = (1., .10, .02); l.shadow_soft_size = .8; o = bpy.data.objects.new('h', l); S.collection.objects.link(o); o.location = (x_, -t_, 3.2)
# ---------- カメラ：真上から、遠近なしで ----------
cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); S.collection.objects.link(co); S.camera = co; cd.type = 'ORTHO'; cd.clip_end = 1000
x0, t0, x1, t1 = CROP or (-WX/2, 0, WX/2, WT); co.location = ((x0+x1)/2, -(t0+t1)/2, 115); cd.ortho_scale = max(x1-x0, t1-t0); S.render.resolution_x, S.render.resolution_y = round((x1-x0)/WX*RES*scale), round((t1-t0)/WX*RES*scale)
if mode == 'height':   # 高さをそのまま明るさにして写す
    hm = bpy.data.materials.new('h'); hm.use_nodes = True; nt = hm.node_tree; nt.nodes.clear(); e = node(hm, 'Emission'); g_ = node(hm, 'NewGeometry'); q = node(hm, 'SeparateXYZ'); u_ = node(hm, 'OutputMaterial'); link(hm, g_.outputs['Position'], q.inputs[0]); link(hm, math_(hm, 'MULTIPLY', math_(hm, 'ADD', q.outputs[2], 20.), .01), e.inputs[1]); link(hm, e.outputs[0], u_.inputs[0]); S.view_layers[0].material_override = hm; bg.inputs[1].default_value = 0.
if WHITE: S.view_layers[0].material_override = mat('white', Base_Color=(.8, .8, .8), Roughness=1., Specular_IOR_Level=0.)   # 貼り紙に当たる光
S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_denoising = mode != 'height'; c.sample_clamp_indirect = 5; c.max_bounces = 8; c.transparent_max_bounces = 12; c.caustics_refractive = c.caustics_reflective = False
S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.view_settings.view_transform = 'Standard'; S.render.filepath = out; bpy.ops.render.render(write_still=True)
