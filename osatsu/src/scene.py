"""お札が戻ってくる：自販機の手元の写真を Blender で焼く。
使い方: python scene.py idle|lit|cloth 出力.exr 倍率(0-1) サンプル数 フォント.ttf
長さは cm。x=右、y=奥（お金を入れる面が y=0）、z=上（台が z=0）。カメラと差し込み口の寸法は ../gl.js と同じ値にすること。"""
import bpy, sys, math, random
from mathutils import Vector
mode, out, scale, spp, font = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
random.seed(5); lit = mode == 'lit'
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; F = bpy.data.fonts.load(font)

def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) else v
    return m
def emit(name, col, s): return mat(name, Base_Color=(0, 0, 0), Emission_Color=col, Emission_Strength=s, Specular_IOR_Level=0.0)
def node(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items(): n.inputs[a].default_value = v
    return n
def link(m, a, b): m.node_tree.links.new(a, b)
def bs(m): return m.node_tree.nodes['Principled BSDF']
def coords(m, sc):
    c = node(m, 'ShaderNodeTexCoord'); p = node(m, 'ShaderNodeMapping'); p.inputs['Scale'].default_value = sc; link(m, c.outputs['Object'], p.inputs[0]); return p.outputs[0]
def rng(m, src, a, b, c, d):
    r = node(m, 'ShaderNodeMapRange'); [setattr(r.inputs[i+1], 'default_value', v) for i, v in enumerate((a, b, c, d))]; link(m, src, r.inputs[0]); return r.outputs[0]
def bump(m, src, dist, st=1.0):
    b = node(m, 'ShaderNodeBump', Strength=st, Distance=dist); link(m, src, b.inputs['Height']); link(m, b.outputs[0], bs(m).inputs['Normal'])
def worn(m, base, dirt, rough):   # 使いこまれたむら
    n = node(m, 'ShaderNodeTexNoise', Scale=1.0, Detail=8.0, Roughness=.68, Distortion=.4); link(m, coords(m, (.22, .22, .22)), n.inputs['Vector'])
    x = node(m, 'ShaderNodeMixRGB'); x.inputs[1].default_value = (*base, 1); x.inputs[2].default_value = (*dirt, 1); link(m, rng(m, n.outputs['Fac'], .52, .75, 0, .8), x.inputs[0]); link(m, x.outputs[0], bs(m).inputs['Base Color'])
    link(m, rng(m, n.outputs['Fac'], .35, .7, rough, rough + .22), bs(m).inputs['Roughness'])
def box(c, s, m, bev=0.0, seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev:
        d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = seg
        for p in o.data.polygons: p.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    o.data.materials.append(m); return o
def cyl(c, r, h, m, bev=.06, n=64):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=c, rotation=(math.pi/2, 0, 0), vertices=n); o = bpy.context.object
    d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 3; d.limit_method = 'ANGLE'
    for p in o.data.polygons: p.use_smooth = True
    o.modifiers.new('n', 'WEIGHTED_NORMAL'); o.data.materials.append(m); return o
def text(s, c, size, m, al='CENTER'):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.font = F; cu.size = size; cu.align_x = al; cu.align_y = 'CENTER'; cu.extrude = .004
    o = bpy.data.objects.new('t', cu); S.collection.objects.link(o); o.location = c; o.rotation_euler = (math.pi/2, 0, 0); cu.materials.append(m)
def poly(pts, x0, x1, m, bev=.08):   # yz の断面を x 方向に伸ばす
    n = len(pts); v = [(x0, *p) for p in pts] + [(x1, *p) for p in pts]; f = [tuple(range(n)), tuple(range(2*n-1, n-1, -1))] + [(i, i+n, (i+1) % n+n, (i+1) % n) for i in range(n)]
    me = bpy.data.meshes.new('p'); me.from_pydata(v, [], f); me.validate(); o = bpy.data.objects.new('p', me); S.collection.objects.link(o)
    import bmesh; b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
    d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 4; d.limit_method = 'ANGLE'; d.angle_limit = .3
    for p in me.polygons: p.use_smooth = True
    o.modifiers.new('n', 'WEIGHTED_NORMAL'); me.materials.append(m); return o

# 台：横に磨いたステンレス。細かい傷とくもり
st = mat('steel', Metallic=1.0, Base_Color=(.105, .112, .12), Roughness=.36)
n1 = node(st, 'ShaderNodeTexNoise', Scale=1.0, Detail=5.0, Roughness=.7); link(st, coords(st, (.3, 24, 1)), n1.inputs['Vector']); bump(st, n1.outputs['Fac'], .010, .5)
n2 = node(st, 'ShaderNodeTexNoise', Scale=.16, Detail=7.0, Roughness=.66, Distortion=.5); link(st, coords(st, (1, 1, 1)), n2.inputs['Vector']); link(st, rng(st, n2.outputs['Fac'], .35, .68, .40, .60), bs(st).inputs['Roughness'])
box((0, -10.2, -1.5), (90, 21.6, 3), st, .45, 6)
sc = mat('scr', Metallic=1.0, Base_Color=(.20, .21, .22), Roughness=.45)
for _ in range(60):
    x, y, L, a = random.uniform(-9, 9), random.uniform(-20, -4), random.uniform(.2, 1.5), random.gauss(0, .6)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(x, y, .0015), rotation=(0, 0, a)); o = bpy.context.object; o.scale = (L, random.uniform(.004, .010), 1); o.data.materials.append(sc)
# 本体の面：白い塗装板
wh = mat('white', Roughness=.35, Coat_Weight=.25, Coat_Roughness=.2); worn(wh, (.50, .50, .46), (.24, .22, .18), .32)
box((0, 1.5, 29.6), (90, 3, 59), wh, .1)
box((0, -.10, 6.1), (90, .2, .05), mat('gap', Base_Color=(.01, .01, .01), Roughness=.9))
# お札の入れ口
pl = mat('plastic', Roughness=.42); worn(pl, (.030, .031, .034), (.07, .068, .062), .38)
pn = node(pl, 'ShaderNodeTexNoise', Scale=24.0, Detail=3.0); link(pl, coords(pl, (1, 1, 1)), pn.inputs['Vector']); bump(pl, pn.outputs['Fac'], .012, .35)
HW = 3.62                              # 口の半分の幅
poly([(-3.9, -.3), (-3.9, .02), (-1.75, 1.18), (.5, 1.22), (.5, -.3)], -HW-.02, HW+.02, pl, .05)            # 下の舌
for s in (-1, 1): poly([(-4.1, -.3), (-4.1, .35), (-3.2, 1.75), (-1.9, 2.4), (.5, 2.4), (.5, -.3)], s*HW if s > 0 else -HW-1.35, HW+1.35 if s > 0 else -HW, pl, .16)
poly([(-1.6, 1.78), (-1.95, 2.15), (-1.95, 2.9), (-.9, 5.3), (.5, 5.3), (.5, 1.78)], -HW-1.35, HW+1.35, pl, .14)   # 上のくちびる
box((0, .4, 1.5), (2*HW, .05, .7), mat('hole', Base_Color=(0, 0, 0), Roughness=1))
for i in range(5): box((-2.4+i*1.2, -2.6, .72), (.10, 1.5, .05), pl).rotation_euler[0] = math.atan2(1.16, 2.15)
ye = mat('ink', Base_Color=(.75, .73, .66), Roughness=.6)
def onslope(s, x, t, size):            # 上のくちびるの斜面に字をのせる
    a, b = Vector((0, -1.95, 2.9)), Vector((0, -.9, 5.3)); p = a.lerp(b, t); d = (b-a).normalized(); nn = Vector((0, -d.z, d.y)); p += nn*.012
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.font = F; cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; o = bpy.data.objects.new('t', cu); S.collection.objects.link(o)
    o.location = (x, p.y, p.z); o.rotation_euler = (math.atan2(d.z, d.y), 0, 0); cu.materials.append(ye)
onslope('お札', 0, .64, 1.25); onslope('まっすぐ入れてください', 0, .24, .56)
# 金額の窓
fr = mat('frame', Metallic=1.0, Base_Color=(.42, .42, .41), Roughness=.32)
box((-2.9, -.12, 8.9), (6.0, .5, 2.9), fr, .14); box((-2.9, -.33, 8.9), (5.5, .16, 2.4), mat('glass', Base_Color=(.006, .007, .007), Roughness=.08), .05)
# 小銭の口と返却レバー
cyl((3.0, -.1, 8.9), 1.25, .5, fr); cyl((3.0, -.36, 8.9), 1.02, .12, pl); box((3.0, -.44, 8.9), (.24, .1, 1.45), mat('slit', Base_Color=(0, 0, 0), Roughness=1), .05)
cyl((5.7, -.1, 8.9), .82, .5, fr); box((5.7, -.55, 8.9), (.36, .7, 1.5), fr, .12)
da = mat('dark', Base_Color=(.05, .05, .05), Roughness=.6); text('おつり', (5.7, -.012, 7.35), .66, da); text('小銭', (3.0, -.012, 7.0), .66, da)
# 飲みものを選ぶボタン（名前のない、ただのボタン）
for i, x in enumerate((-7.8, -2.6, 2.6, 7.8)):
    box((x, -.12, 12.75), (4.4, .4, 1.7), fr, .12)
    b = emit('b%d' % i, (.10, .80, .36), 2.6) if lit else mat('b%d' % i, Base_Color=(.05, .10, .07), Roughness=.18, Transmission_Weight=.0, Coat_Weight=.6)
    box((x, -.34, 12.75), (3.9, .3, 1.25), b, .12); text('70', (x, -.5, 12.75), 1.15, mat('bt', Base_Color=(.01, .04, .02), Roughness=.6) if lit else mat('bt', Base_Color=(.32, .42, .35), Roughness=.6))
# あかり：上の商品棚の光、右の街灯、夜の空
box((0, -1.6, 19), (60, 1.6, .5), emit('shelf', (.86, .95, 1.0), 13)); box((0, -2.6, 20.5), (62, 3.4, 1.4), mat('hood', Base_Color=(.3, .3, .3), Roughness=.6))
box((75, -40, 34), (1, 26, 22), emit('street', (1.0, .56, .24), 24))
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.10, .14, .24, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
gr = mat('asphalt', Base_Color=(.02, .02, .022), Roughness=.8); gn = node(gr, 'ShaderNodeTexNoise', Scale=.9, Detail=6.0); link(gr, coords(gr, (1, 1, 1)), gn.inputs['Vector']); bump(gr, gn.outputs['Fac'], 1.0); box((0, -80, -70), (400, 200, 1), gr)

if mode == 'cloth':   # ハンカチだけを、背景なしで焼く（画面の横 .32〜.68、下から .36〜.56 を切り出す。gl.js の CLOTH と同じ）
    for o in list(bpy.data.objects): o.visible_camera = False
    cx, cy, hw = 0, -8.6, 1.7
    cl = mat('cloth', Roughness=.95, Sheen_Weight=.35); c = node(cl, 'ShaderNodeTexCoord'); sp = node(cl, 'ShaderNodeSeparateXYZ'); link(cl, c.outputs['Object'], sp.inputs[0])
    def stripe(ax, per, wd, off):
        a = node(cl, 'ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = 1/per; a.inputs[2].default_value = off; link(cl, sp.outputs[ax], a.inputs[0])
        f = node(cl, 'ShaderNodeMath'); f.operation = 'FRACT'; link(cl, a.outputs[0], f.inputs[0]); g = node(cl, 'ShaderNodeMath'); g.operation = 'LESS_THAN'; g.inputs[1].default_value = wd; link(cl, f.outputs[0], g.inputs[0]); return g.outputs[0]
    prev = None
    for ax, per, wd, off, col, k in ((0, 1.5, .42, .3, (.045, .10, .20), .6), (1, 1.5, .42, .1, (.045, .10, .20), .6), (0, 1.5, .06, .05, (.45, .10, .07), .8), (1, 1.5, .06, .85, (.45, .10, .07), .8)):
        m2 = node(cl, 'ShaderNodeMixRGB'); m2.inputs[1].default_value = (.44, .47, .47, 1); m2.inputs[2].default_value = (*col, 1)
        if prev: link(cl, prev, m2.inputs[1])
        q = node(cl, 'ShaderNodeMath'); q.operation = 'MULTIPLY'; q.inputs[1].default_value = k; link(cl, stripe(ax, per, wd, off), q.inputs[0]); link(cl, q.outputs[0], m2.inputs[0]); prev = m2.outputs[0]
    link(cl, prev, bs(cl).inputs['Base Color'])
    wn = node(cl, 'ShaderNodeTexNoise', Scale=1.0, Detail=2.0); link(cl, coords(cl, (26, 26, 26)), wn.inputs['Vector']); bump(cl, wn.outputs['Fac'], .03, .7)
    tx = bpy.data.textures.new('n', 'CLOUDS'); tx.noise_scale = 1.3
    for i in range(4):          # 四つにたたんだ布
        o = box((cx + (.05, -.07, .04, 0)[i], cy + (-.02, .06, -.05, .03)[i], .11 + i*.17), (hw*2 - i*.05, hw*2 - (i % 2)*.12, .19), cl); o.rotation_euler[2] = (.10, .07, .12, .09)[i]
        o.modifiers.clear(); d = o.modifiers.new('b', 'BEVEL'); d.width = .085; d.segments = 3; d = o.modifiers.new('s', 'SUBSURF'); d.subdivision_type = 'SIMPLE'; d.levels = d.render_levels = 5
        d = o.modifiers.new('d', 'DISPLACE'); d.texture = tx; d.strength = .22; d.mid_level = .5; d.direction = 'Z'; d.texture_coords = 'GLOBAL'
        for p in o.data.polygons: p.use_smooth = True
    S.render.film_transparent = True
cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); S.collection.objects.link(co); S.camera = co
P, T = Vector((0, -32, 29)), Vector((0, -8.2, 2.5)); co.location = P; co.rotation_euler = (T-P).to_track_quat('-Z', 'Y').to_euler()
cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36; cd.lens = 18/.2; cd.clip_start = .1; cd.clip_end = 1000     # 横の半分の tan = .2
cd.dof.use_dof = True; cd.dof.focus_distance = 34.5; cd.dof.aperture_fstop = cd.lens/36*2.6
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = spp; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02; S.cycles.use_denoising = True; S.cycles.sample_clamp_indirect = 8; S.cycles.max_bounces = 6
S.render.resolution_x, S.render.resolution_y = int(1242*scale), int(2700*scale); S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.view_settings.view_transform = 'Standard'
if mode == 'cloth': S.render.use_border = S.render.use_crop_to_border = True; S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y = .32, .68, .36, .56; cd.dof.use_dof = False
S.render.filepath = out; bpy.ops.render.render(write_still=True)
