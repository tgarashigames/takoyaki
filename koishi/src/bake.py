"""靴の中に回りこむ光を、頂点ごとに Blender で焼く。python bake.py 作業フォルダ 状態(0=踏んだ .5 1=かかとを上げた) サンプル数
look を付けると確認用の絵も出す。足の回転と太陽の向きは ../gl.js と同じ値にすること"""
import bpy, sys, math, numpy as np
from mathutils import Vector, Matrix
W, L, spp = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]); look = len(sys.argv) > 4
LIFT, PIV = 14*math.pi/180, (0, 22.5, .3); SUN = (.22, -.62, 1.0)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.device = 'CPU'; S.cycles.max_bounces = 12; S.cycles.diffuse_bounces = 10; S.cycles.sample_clamp_indirect = 8
def mat(n, c, tr=0.):
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); d = t.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (*c, 1)
    if tr: a = t.nodes.new('ShaderNodeBsdfTranslucent'); a.inputs[0].default_value = (1, .96, .9, 1); x = t.nodes.new('ShaderNodeMixShader'); x.inputs[0].default_value = tr; t.links.new(d.outputs[0], x.inputs[1]); t.links.new(a.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], o.inputs[0])
    else: t.links.new(d.outputs[0], o.inputs[0])
    return m
def obj(n, m, M=None):
    z = np.load(f'{W}/{n}.npz'); V = z['V'].copy()
    if M is not None: V = (np.c_[V, np.ones(len(V))]@np.array(M).T)[:, :3]
    me = bpy.data.meshes.new(n); me.from_pydata(V.tolist(), [], z['F'].tolist()); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); me.materials.append(m); me.color_attributes.new('b', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = me.color_attributes['b']
    o = bpy.data.objects.new(n, me); S.collection.objects.link(o); return o
R = Matrix.Translation(PIV)@Matrix.Rotation(-LIFT*L, 4, 'X')@Matrix.Translation([-v for v in PIV])
O = [obj('upper', mat('u', (.46, .45, .44), .10)), obj('insole', mat('i', (.20, .25, .30))), obj('foot', mat('f', (.42, .41, .39)), R)]
bpy.ops.mesh.primitive_plane_add(size=400, location=(0, 12, -3)); bpy.context.object.data.materials.append(mat('g', (.30, .29, .27)))
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 13, -.75)); b = bpy.context.object; b.scale = (10.5, 29, 1); b.data.materials.append(mat('sole', (.2, .2, .2)))
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.72, .86, 1.12, 1); bg.inputs[1].default_value = 1.
sd = bpy.data.lights.new('s', 'SUN'); sd.energy = 9; sd.angle = .03; sd.color = (1, .90, .74); so = bpy.data.objects.new('s', sd); S.collection.objects.link(so); so.rotation_euler = Vector(SUN).to_track_quat('Z', 'Y').to_euler()
S.render.bake.target = 'VERTEX_COLORS'; S.render.bake.use_pass_color = False
def bake(sky, d, i):
    bg.inputs[1].default_value = 1. if sky else 0.; so.hide_render = sky; r = []
    for o in O:
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; f = set(); d and f.add('DIRECT'); i and f.add('INDIRECT'); bpy.ops.object.bake(type='DIFFUSE', pass_filter=f, target='VERTEX_COLORS'); a = np.empty(len(o.data.vertices)*4, np.float32); o.data.color_attributes['b'].data.foreach_get('color', a); r.append(a.reshape(-1, 4)[:, :3])
    return r
A = bake(True, True, True); B = bake(False, False, True)
def smooth(c, F, n=4):
    e = np.vstack([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); e = np.vstack([e, e[:, ::-1]])
    for _ in range(n): s = c.copy(); k = np.ones(len(c)); np.add.at(s, e[:, 0], c[e[:, 1]]); np.add.at(k, e[:, 0], 1); c = s/k[:, None]
    return c
np.savez(f'{W}/light{L:g}.npz', **{n: smooth(a + b, np.load(f'{W}/{n}.npz')['F']) for n, a, b in zip(('upper', 'insole', 'foot'), A, B)})
for n, a, b in zip(('upper', 'insole', 'foot'), A, B): print(n, 'sky', a.mean(0), 'sun', b.mean(0), a.max(), b.max())
if look:
    bg.inputs[1].default_value = 1; so.hide_render = False; cd = bpy.data.cameras.new('c'); c = bpy.data.objects.new('c', cd); S.collection.objects.link(c); S.camera = c; S.render.resolution_x, S.render.resolution_y = 390, 780; cd.sensor_fit = 'VERTICAL'; S.cycles.samples = 48; S.cycles.use_denoising = True; S.view_settings.view_transform = 'AgX'; S.view_settings.exposure = 1.5
    for k, (p, t, fv) in enumerate([((0, -5.5, 6.2), (0, 10, .2), 50), ((-.3, -4, 4.6), (0, 12, 1), 62), ((-2.3, 6, 1.9), (-2.2, 14, 1.2), 70)]):
        c.location = p; c.rotation_euler = (Vector(t) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); cd.angle = math.radians(fv); cd.clip_start = 5 if k < 2 else .1; S.render.filepath = f'{W}/look{L:g}_{k}.png'; bpy.ops.render.render(write_still=True)
