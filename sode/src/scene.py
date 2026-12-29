"""袖が落ちてくる：洗面台の写真を Blender で焼く。 python scene.py bg|env|pos 出力 倍率 サンプル数
長さは cm。x=右、y=奥、z=上。洗面台の上の面が z=0。カメラは ../gl.js と同じ値にすること"""
import bpy, sys, math, random, numpy as np
from mathutils import Vector, Matrix
mode, out, scale, spp = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4])
EYE, PITCH, TX, TY = (0, -26, 70), 12, .27, .27/.44   # TX,TY=画面の半分の幅と高さ（tan）
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; random.seed(2)
def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) else v
    return m
def node(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items():
        if a[0] == '_': setattr(n, a[1:], v)
        else: n.inputs[a].default_value = v
    return n
def link(m, a, b): m.node_tree.links.new(a, b)
def bs(m): return m.node_tree.nodes['Principled BSDF']
def emit(name, col, s): return mat(name, Base_Color=(0, 0, 0), Emission_Color=col, Emission_Strength=s, Specular_IOR_Level=0.)
def bump(m, src, d, st=1.): b = node(m, 'ShaderNodeBump', Strength=st, Distance=d); link(m, src, b.inputs['Height']); link(m, b.outputs[0], bs(m).inputs['Normal'])
def put(o, m, sm=True):
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = sm
    return o
def mesh(P, f, m, sub=0):
    me = bpy.data.meshes.new('m'); me.from_pydata([tuple(p) for p in P], [], f); me.validate(); o = bpy.data.objects.new('m', me); S.collection.objects.link(o)
    if sub: d = o.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = sub
    return put(o, m)
def box(c, s, m, bev=.1):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 3; put(o, m); o.modifiers.new('n', 'WEIGHTED_NORMAL'); return o
def lathe(prof, c, m, n=96, sx=1, sy=1, p=2.):   # prof=[(半径, 高さ)]
    P = []
    for r, z in prof:
        for i in range(n):
            a = i/n*2*math.pi; k = (abs(math.cos(a))**p+abs(math.sin(a))**p)**(-1/p); P.append((c[0]+r*sx*k*math.cos(a), c[1]+r*sy*k*math.sin(a), c[2]+z))
    return mesh(P, [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for j in range(len(prof)-1) for i in range(n)], m)
def tube(pts, r, m, n=40):
    P = []; N = len(pts)
    for i, q in enumerate(pts):
        t = (Vector(pts[min(i+1, N-1)])-Vector(pts[max(i-1, 0)])).normalized(); a = Vector((1, 0, 0)); b = t.cross(a).normalized(); rr = r[i] if isinstance(r, list) else r
        for k in range(n): h = k/n*2*math.pi; P.append(Vector(q)+a*math.cos(h)*(rr if not isinstance(rr, tuple) else rr[0])+b*math.sin(h)*(rr if not isinstance(rr, tuple) else rr[1]))
    return mesh(P, [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for j in range(N-1) for i in range(n)]+[tuple(range(n))[::-1], tuple(range((N-1)*n, N*n))], m)
# 陶器の洗面ボウルと、ひと続きの台
ce = mat('ceramic', Base_Color=(.70, .71, .70), Roughness=.13, Coat_Weight=.5, Coat_Roughness=.04)
n = node(ce, 'ShaderNodeTexNoise', Scale=.09, Detail=3.); bump(ce, n.outputs[0], .12, .35)
RX, RY, CY = 23., 17., 1.; prof = [(1.75/20, -13.6), (.12, -13.55), (.3, -13.0), (.5, -11.6), (.68, -9.2), (.82, -6.2), (.91, -3.2), (.955, -1.2), (.985, -.35), (1.02, -.02), (1.06, .10), (1.10, .10), (1.16, 0.)]
NA = 128; P = []; ang = [i/NA*2*math.pi for i in range(NA)]
def sq(a, p): return (abs(math.cos(a))**p+abs(math.sin(a))**p)**(-1/p)
dense = []
for i in range(len(prof)-1):
    p0, p1, p2, p3 = [np.array(prof[max(0, min(len(prof)-1, i+k))]) for k in (-1, 0, 1, 2)]
    for t in np.linspace(0, 1, 6, endpoint=False): dense.append(tuple(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3)))
dense.append(prof[-1])
for r, z in dense:
    for a in ang: k = sq(a, 2+.5*r); P.append((RX*r*k*math.cos(a), CY+RY*r*k*math.sin(a), z))
k0 = len(dense)
for e in (0, 1):
    for a in ang: q = max(abs(math.cos(a))/60, abs(math.sin(a))/(30 if math.sin(a) > 0 else 24)); P.append((math.cos(a)/q, (CY if 1 else 0)+math.sin(a)/q-(0), -.0 if e == 0 else -4))
mesh(P, [(j*NA+i, j*NA+(i+1) % NA, (j+1)*NA+(i+1) % NA, (j+1)*NA+i) for j in range(k0+1) for i in range(NA)], ce)
ch = mat('chrome', Base_Color=(.80, .81, .82), Metallic=1., Roughness=.07); dk = mat('dark', Base_Color=(.012, .012, .013), Roughness=.4)
nn = node(ch, 'ShaderNodeTexNoise', Scale=.5, Detail=6.); mr = node(ch, 'ShaderNodeMapRange'); [setattr(mr.inputs[i+1], 'default_value', v) for i, v in enumerate((.35, .75, .05, .2))]; link(ch, nn.outputs[0], mr.inputs[0]); link(ch, mr.outputs[0], bs(ch).inputs['Roughness'])
# 排水口
lathe([(2.3, -13.45), (2.25, -13.3), (1.75, -13.3), (1.65, -13.8), (1.6, -16)], (0, CY, 0), ch); lathe([(0.001, -12.9), (1.2, -12.95), (1.4, -13.15), (1.38, -13.4), (.3, -13.5), (.3, -16)], (0, CY, 0), ch); lathe([(.001, -15), (3, -15)], (0, CY, 0), dk)
# 蛇口：1本のレバー。口の先は (0, 6.2, 13)
lathe([(3.0, 0), (3.0, .5), (2.75, .8), (2.4, .9), (2.35, 9.5), (2.3, 10.2), (2.05, 10.6), (.001, 10.7)], (0, 22, 0), ch, 64)
tube([(0, 22, 7.4), (0, 19.5, 8.7), (0, 16, 10.4), (0, 12.5, 11.9), (0, 9.5, 12.9), (0, 7.4, 13.0), (0, 6.3, 12.3), (0, 6.1, 11.6)], [(1.75, 1.5), (1.65, 1.35), (1.5, 1.15), (1.38, 1.0), (1.3, .98), (1.25, 1.05), (1.2, 1.15), (1.18, 1.18)], ch).modifiers.new('s', 'SUBSURF').render_levels = 2
lathe([(1.0, 11.5), (1.0, 11.35), (.001, 11.35)], (0, 6.1, 0), dk, 40)
tube([(0, 23, 10.9), (0, 22, 11.6), (0, 19, 13.0), (0, 15, 14.6), (0, 13.5, 15.1)], [(1.9, .55), (1.95, .6), (1.35, .45), (1.05, .36), (.9, .28)], ch).modifiers.new('s', 'SUBSURF').render_levels = 2
# せっけんのボトル
bo = mat('bottle', Base_Color=(.62, .54, .40), Roughness=.3, Transmission_Weight=.0, Subsurface_Weight=.3); lb = mat('label', Base_Color=(.80, .79, .74), Roughness=.6)
wp = mat('pump', Base_Color=(.75, .75, .73), Roughness=.35)
lathe([(.001, 0), (2.9, .05), (3.15, .4), (3.15, 12), (2.9, 13.2), (1.5, 14.2), (1.4, 15)], (12.6, 21.5, 0), bo, 64); lathe([(3.18, 2.2), (3.18, 10.5)], (12.6, 21.5, 0), lb, 64)
lathe([(1.6, 14.6), (1.6, 16.2), (.55, 16.3), (.5, 18.6), (1.25, 18.7), (1.25, 19.7), (.001, 19.8)], (12.6, 21.5, 0), wp, 48); tube([(12.6, 21.5, 19.2), (11.6, 19.6, 19.3), (10.7, 17.8, 19.1), (10.5, 17.4, 18.4)], .5, wp)
# 壁のタイル
ti = mat('tile', Base_Color=(.42, .50, .49), Roughness=.16, Coat_Weight=.4); gr = mat('grout', Base_Color=(.42, .41, .38), Roughness=.9); box((0, 33.4, 40), (160, 1, 90), gr)
n2 = node(ti, 'ShaderNodeTexNoise', Scale=.35, Detail=4.); bump(ti, n2.outputs[0], .10, .5); oi = node(ti, 'ShaderNodeObjectInfo'); mx = node(ti, 'ShaderNodeMixRGB'); mx.inputs[1].default_value = (.36, .45, .44, 1); mx.inputs[2].default_value = (.50, .57, .55, 1); link(ti, oi.outputs['Random'], mx.inputs[0]); link(ti, mx.outputs[0], bs(ti).inputs['Base Color'])
base = box((0, 32.75, 0), (4.72, .8, 4.72), ti, .22); base.location = (0, 32.75, -50)
for i in range(-14, 15):
    for j in range(0, 9): o = bpy.data.objects.new('t', base.data); S.collection.objects.link(o); o.location = (i*5, 32.75+random.uniform(-.05, .05), 2.6+j*5); o.rotation_euler = (random.uniform(-.006, .006), 0, random.uniform(-.006, .006)); [setattr(o.modifiers.new('b', 'BEVEL'), k, v) for k, v in (('width', .22),)]
box((0, 32, .1), (160, 1.2, .5), mat('silicone', Base_Color=(.55, .55, .53), Roughness=.5), .2)
# 台に残った水滴
wa = mat('water', Base_Color=(1, 1, 1), Roughness=.0, Transmission_Weight=1., IOR=1.33)
for i in range(70):
    x, y = random.uniform(-24, 24), random.uniform(16, 30) if i % 3 else random.uniform(-19, -16.5); r = random.uniform(.12, .5)**1.3+.05
    if math.hypot(x, y-22) < 3.6 or math.hypot(x-12.6, y-21.5) < 4 or (abs(x)/RX)**2.5+(abs(y-CY)/RY)**2.5 < 1.45: continue
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, y, .02), segments=24, ring_count=12); o = bpy.context.object; o.scale = (1, random.uniform(.8, 1.3), .42); put(o, wa)
# 部屋と光。左手の窓から冬の朝の光、上に小さい照明
wl = mat('wall', Base_Color=(.27, .25, .22), Roughness=.9)
for c, s in (((0, 34.5, 120), (300, 1, 160)), ((130, -60, 60), (1, 300, 300)), ((0, -190, 60), (300, 1, 300)), ((0, -60, 190), (300, 300, 1)), ((0, -60, -80), (300, 300, 1)), ((-110, -60, -20), (1, 300, 120)), ((-110, -60, 170), (1, 300, 60)), ((-110, 30, 90), (1, 60, 110)), ((-110, -150, 90), (1, 110, 110))): box(c, s, wl, .01)
win = box((-112, -45, 92), (1, 95, 95), emit('win', (.74, .88, 1.), 17.)); lamp = box((10, 10, 178), (40, 14, 2), emit('lamp', (1., .74, .46), 9.))
box((0, 33.6, 100), (110, .3, 74), mat('mirror', Base_Color=(.9, .9, .9), Metallic=1., Roughness=.01))
# 自分のおなか（袖と同じ、グレーのトレーナー）と床
sw = mat('sweat', Base_Color=(.17, .172, .18), Roughness=1., Sheen_Weight=.3, Specular_IOR_Level=.1); a1 = node(sw, 'ShaderNodeTexNoise', Scale=3.2, Detail=6., Roughness=.8); a2 = node(sw, 'ShaderNodeMixRGB'); a2.inputs[1].default_value = (.10, .102, .108, 1); a2.inputs[2].default_value = (.27, .272, .28, 1); link(sw, node(sw, 'ShaderNodeNewGeometry').outputs['Position'], a1.inputs['Vector']); link(sw, a1.outputs[0], a2.inputs[0]); link(sw, a2.outputs[0], bs(sw).inputs['Base Color']); a3 = node(sw, 'ShaderNodeTexNoise', Scale=.11, Detail=3., Distortion=.3); link(sw, node(sw, 'ShaderNodeNewGeometry').outputs['Position'], a3.inputs['Vector']); bump(sw, a3.outputs[0], 1.6, .7)
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, -47, 10), segments=96, ring_count=64); b_ = bpy.context.object; b_.scale = (20, 14.5, 46); put(b_, sw); b_.visible_camera = mode != 'env'
fl = mat('floor', Base_Color=(.10, .06, .035), Roughness=.4); box((0, -60, -79), (300, 300, 1), fl)
c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); S.collection.objects.link(o); S.camera = o; R = S.render; R.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.max_bounces = 7; S.cycles.use_denoising = True; S.cycles.sample_clamp_indirect = 6; R.image_settings.file_format = 'OPEN_EXR'; R.filepath = out; S.view_settings.view_transform = 'Raw' if mode == 'pos' else 'Standard'
if mode == 'env': o.location = (0, -2, 10); o.rotation_euler = (math.pi/2, 0, 0); c.type = 'PANO'; c.panorama_type = 'EQUIRECTANGULAR'; R.resolution_x, R.resolution_y = 512, 256
else:
    o.location = EYE; o.rotation_euler = (math.radians(PITCH), 0, 0); c.sensor_fit = 'HORIZONTAL'; c.angle = 2*math.atan(TX); R.resolution_x, R.resolution_y = int(1000*scale), int(1000*scale*TY/TX)
if mode == 'pos':   # 影を落とす場所を知るための、各画素の位置（m単位でなく cm）
    m = bpy.data.materials.new('p'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); g = nt.nodes.new('ShaderNodeNewGeometry'); e = nt.nodes.new('ShaderNodeEmission'); q = nt.nodes.new('ShaderNodeOutputMaterial'); v = nt.nodes.new('ShaderNodeVectorMath'); v.operation = 'ADD'; v.inputs[1].default_value = (100, 100, 100); nt.links.new(g.outputs['Position'], v.inputs[0]); nt.links.new(v.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], q.inputs[0])
    S.view_layers[0].material_override = m; S.cycles.use_denoising = False; S.cycles.samples = 4; S.cycles.max_bounces = 0; S.cycles.sample_clamp_indirect = 0
bpy.ops.render.render(write_still=True)
