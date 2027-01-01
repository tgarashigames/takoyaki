"""会議室と人を Blender（Cycles）で焼く。
  python scene.py plate 出力.png サンプル数 [抜く板の番号 0-3]   部屋（人なし）
  python scene.py table 出力.png サンプル数                      手前の机だけ（透明）
  python scene.py hito:名前:顔:高さ 出力.png サンプル数 [x0,y0,x1,y1]  人だけ（透明）。高さ=足の裏の高さ(m)
長さは m。カメラは原点の真上 1.5m で、+y を水平に見る。大きさは WxH（既定 1080x2400）、地平線は上から HZ"""
import bpy, sys, math, os, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
W, H, HZ = 1080, 2400, 1221; D, BY, CZ = 3.4, 5.0, 2.35; HALF = .975; RX = 1.34; K = float(os.environ.get('K', 1))
jobs = [a.split('|') for a in sys.argv[1:]]   # "plate|out|spp|opt"
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.use_denoising = True; S.cycles.max_bounces = 7; S.cycles.transparent_max_bounces = 24; S.cycles.caustics_reflective = S.cycles.caustics_refractive = False
S.render.resolution_x, S.render.resolution_y = int(W*K), int(H*K); S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = 1.05; S.render.image_settings.color_mode = 'RGBA'; S.render.use_persistent_data = True
c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); S.collection.objects.link(co); S.camera = co
co.location = (0, 0, 1.5); co.rotation_euler = (math.pi/2, 0, 0); c.sensor_fit = 'HORIZONTAL'; c.sensor_width = 36; c.lens = 18/(HALF/D); c.shift_y = -(H/2-HZ)/W; c.clip_start = .1
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.8, .9, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .25
ROOM = []; TABLE = []; HITO = {}
def mat(n, col=(.8, .8, .8), rough=.5, **k):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and 'Radius' not in a else v
    return m
def nd(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items():
        if a[0] == '_': setattr(n, a[1:], v)
        else: n.inputs[a].default_value = v
    return n
bs = lambda m: m.node_tree.nodes['Principled BSDF']; ln = lambda m, a, b: m.node_tree.links.new(a, b)
def bump(m, scale, strength, dist=.002, detail=4, t='ShaderNodeTexNoise'):
    tc = nd(m, 'ShaderNodeTexCoord'); n = nd(m, t, Scale=scale)
    if t == 'ShaderNodeTexNoise': n.inputs['Detail'].default_value = detail
    b = nd(m, 'ShaderNodeBump', Strength=strength, Distance=dist); ln(m, tc.outputs['Object'], n.inputs['Vector']); ln(m, n.outputs[0], b.inputs['Height']); ln(m, b.outputs[0], bs(m).inputs['Normal']); return n
def obj(me, m, grp=ROOM, smooth=False):
    o = bpy.data.objects.new(me.name, me); S.collection.objects.link(o); me.materials.append(m) if m else None; grp.append(o)
    if smooth: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    return o
def box(x, y, z, sx, sy, sz, m, bev=.004, grp=ROOM, rot=(0, 0, 0)):
    """中心と大きさ"""
    v = [(a*sx/2, b*sy/2, d*sz/2) for a in (-1, 1) for b in (-1, 1) for d in (-1, 1)]; f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = bpy.data.meshes.new('b'); me.from_pydata(v, [], f); o = obj(me, m, grp); o.location = (x, y, z); o.rotation_euler = rot
    if bev: q = o.modifiers.new('b', 'BEVEL'); q.width = min(bev, min(sx, sy, sz)*.45); q.segments = 3; q.harden_normals = False
    return o
def lathe(pts, x, y, z, m, grp=ROOM, n=40):
    v = [(r*math.cos(a*2*math.pi/n), r*math.sin(a*2*math.pi/n), h) for r, h in pts for a in range(n)]; f = [(i*n+a, i*n+(a+1) % n, (i+1)*n+(a+1) % n, (i+1)*n+a) for i in range(len(pts)-1) for a in range(n)]
    me = bpy.data.meshes.new('l'); me.from_pydata(v, [], f); o = obj(me, m, grp, True); o.location = (x, y, z); return o
def tube(pts, r, m, grp=ROOM, closed=False):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 4; s = cu.splines.new('BEZIER' if len(pts) > 2 else 'POLY')
    if s.type == 'BEZIER':
        s.bezier_points.add(len(pts)-1)
        for p, q in zip(s.bezier_points, pts): p.co = q; p.handle_left_type = p.handle_right_type = 'AUTO'
    else:
        s.points.add(len(pts)-1)
        for p, q in zip(s.points, pts): p.co = (*q, 1)
    s.use_cyclic_u = closed; o = bpy.data.objects.new('t', cu); S.collection.objects.link(o); cu.materials.append(m); grp.append(o); return o
def text(s, x, y, z, size, m, font, grp=ROOM, al='CENTER'):
    cu = bpy.data.curves.new('x', 'FONT'); cu.body = s; cu.font = bpy.data.fonts.load(font, check_existing=True); cu.size = size; cu.align_x = al; o = bpy.data.objects.new('x', cu); S.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (math.pi/2, 0, 0); cu.materials.append(m); grp.append(o); return o
GO, TE = '/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf', '/tmp/w/font/Yomogi-Regular.ttf'
# ---------- 部屋
TL = []
def room(hole=None):
    wall = mat('wall', (.74, .73, .69), .75); bump(wall, 260, .25, .001); ceil = mat('ceil', (.84, .84, .81), .95)
    n = bump(ceil, 130, .9, .004, 9); r = nd(ceil, 'ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .36; r.color_ramp.elements[0].color = (.42, .42, .40, 1); r.color_ramp.elements[1].position = .46; r.color_ramp.elements[1].color = (.84, .84, .81, 1); ln(ceil, n.outputs[0], r.inputs[0]); ln(ceil, r.outputs[0], bs(ceil).inputs['Base Color'])
    bar = mat('bar', (.86, .86, .85), .4); alu = mat('alu', (.62, .63, .64), .32, Metallic=1.); blk = mat('blk', (.025, .025, .028), .45); skirt = mat('sk', (.16, .15, .14), .5)
    box(0, BY+.05, 1.25, 3.2, .1, 2.7, wall, 0); box(-RX-.05, 2.3, 1.25, .1, 5.6, 2.7, wall, 0)
    # 右はガラスの間仕切り
    fr = mat('fr', (.72, .73, .73), .35); gl = mat('gl', (.9, .95, .94), .32, Transmission_Weight=.85, IOR=1.45, Alpha=1.); box(RX+.05, 2.3, 2.2, .07, 5.6, .5, wall, 0); box(RX+.05, 2.3, .06, .07, 5.6, .12, fr)
    for y in (.2, 1.4, 2.6, 3.8, 4.95): box(RX+.05, y, 1.05, .07, .05, 2, fr)
    box(RX+.05, 2.3, 1.05, .008, 5.6, 1.9, gl, 0); out = mat('out', (.45, .47, .5), .9); box(RX+.9, 2.3, 1.2, .02, 5.6, 2.4, out, 0)
    # 左の壁に窓とブラインド
    win = mat('win', (0, 0, 0), 1, Emission_Color=(.82, .92, 1.), Emission_Strength=3.2); box(-RX+.001, 3.55, 1.62, .01, 1.7, 1.1, win, 0); sl = mat('sl', (.8, .8, .77), .45)
    for i in range(38): box(-RX+.03, 3.55, 1.09+i*.029, .024, 1.72, .0016, sl, 0, rot=(0, .62, 0))
    for y in (2.68, 4.42): box(-RX+.01, y, 1.62, .03, .05, 1.2, fr)
    box(-RX+.03, 3.55, 2.2, .05, 1.78, .05, sl); box(-RX+.03, 3.55, 1.06, .05, 1.78, .03, sl)
    # 床
    car = mat('car', (.09, .1, .115), .95); bump(car, 700, .8, .003); box(0, 2.3, -.01, 4.6, 5.6, .02, car, 0); box(0, BY-.006, .04, 3, .012, .08, skirt)
    # 天井: 60cm の板と、さん。照明は埋めこみの蛍光灯
    T = .6; xs = [-1.5+T*i for i in range(6)]; lamp = mat('lamp', (0, 0, 0), 1, Emission_Color=(1, .985, .94), Emission_Strength=15); lou = mat('lou', (.85, .86, .86), .25, Metallic=.9)
    hx = [-.74, -.25, .25, .74]
    for j in range(-1, 10):
        for i in range(-3, 3):
            x, y = T*i+T/2, .1+T*j+T/2
            if (i in (-2, 1)) and j in (0, 1, 3, 4, 6, 7): continue
            o = box(x, y, CZ+.012, T-.022, T-.022, .016, ceil, .002); TL.append((x, y, o))
    for i in range(-3, 4): box(T*i, 2.9, CZ+.004, .024, 6, .008, bar, .001)
    for j in range(-1, 11): box(0, .1+T*j, CZ+.0035, 3.6, .024, .008, bar, .001)
    for x in (-.9, .9):
        for y0 in (.1, 1.9, 3.7):
            box(x, y0+.6, CZ+.13, .56, 1.18, .01, bar, 0)
            for s in (-1, 1): box(x+s*.28, y0+.6, CZ+.07, .01, 1.18, .12, bar, 0)
            for s in (-1, 1): box(x, y0+.6+s*.59, CZ+.07, .56, .01, .12, bar, 0)
            for s in (-.13, .13): tube([(x+s, y0+.05, CZ+.085), (x+s, y0+1.15, CZ+.085)], .014, lamp)
            for q in range(13): box(x, y0+.06+q*.09, CZ+.03, .55, .003, .045, lou, 0)
            for s in (-.14, 0, .14): box(x+s, y0+.6, CZ+.03, .003, 1.16, .05, lou, 0)
    dk = mat('dk', (.03, .03, .032), .95)   # 天井裏
    for a in ((0, 2.4, CZ+.5, 5, 7, .02), (-1.9, 2.4, CZ+.4, .02, 7, .9), (1.9, 2.4, CZ+.4, .02, 7, .9), (0, 5.3, CZ+.4, 5, .02, .9), (0, -.6, CZ+.4, 5, .02, .9)): box(*a, dk, 0)
    wh = mat('wh', (.85, .85, .83), .4); lathe([(0, -.035), (.03, -.035), (.05, -.022), (.055, 0)], .02, 2.25, CZ, wh); lathe([(0, -.05), (.012, -.05), (.014, -.02), (.035, -.006), (.036, 0)], .1, 4.35, CZ, alu)
    # ホワイトボード
    wb = mat('wb', (.88, .89, .89), .12, Coat_Weight=.5); box(.02, BY-.025, 1.5, 1.72, .02, .92, wb, .002)
    for z in (1.04, 1.96): box(.02, BY-.028, z, 1.76, .035, .028, alu)
    for x in (-.84, .88): box(x, BY-.028, 1.5, .028, .035, .94, alu)
    box(.02, BY-.06, 1.03, 1.5, .07, .014, alu); ink = mat('ink', (.02, .025, .05), .5); red = mat('red', (.5, .02, .02), .5)
    text('本日の議題', -.76, BY-.0365, 1.80, .115, ink, TE, al='LEFT'); [text(s, -.7, BY-.0365, z, .088, ink, TE, al='LEFT') for s, z in (('1. 来期の方向性（ふわっと）', 1.62), ('2. 空気感について', 1.47), ('3. その他', 1.32))]; text('※ 天井に注意', .3, BY-.0365, 1.13, .085, red, TE)
    for x, m in ((-.2, ink), (-.06, red)): tube([(x, BY-.07, 1.045), (x+.12, BY-.07, 1.045)], .008, m)
    # 時計、貼り紙
    lathe([(0, .0), (.125, .0), (.13, .01), (.13, .035), (.118, .037), (.117, .028), (0, .028)], 0, 0, 0, blk).matrix_world = __import__('mathutils').Matrix.Translation((-1.1, BY, 2.02))@__import__('mathutils').Matrix.Rotation(math.pi/2, 4, 'X')
    lathe([(0, .029), (.116, .029)], 0, 0, 0, wh).matrix_world = __import__('mathutils').Matrix.Translation((-1.1, BY, 2.02))@__import__('mathutils').Matrix.Rotation(math.pi/2, 4, 'X')
    for a, l, r in ((-60, .06, .005), (48, .09, .0035)): t = math.radians(a); tube([(-1.1, BY-.033, 2.02), (-1.1+math.sin(t)*l, BY-.033, 2.02+math.cos(t)*l)], r, blk)
    pp = mat('pp', (.86, .86, .84), .7); pr = mat('pr', (.62, .03, .03), .6); box(1.12, BY-.004, 1.5, .297, .003, .42, pp, 0); y = BY-.0075
    text('会議中は', 1.12, y, 1.655, .038, ink, GO); text('浮かないで', 1.12, y, 1.60, .044, pr, GO); text('ください', 1.12, y, 1.55, .038, ink, GO); tube([(.995, y, 1.515), (1.245, y, 1.515)], .002, ink)
    lathe([(0, 0), (.017, .0), (.017, .002)], 0, 0, 0, ink, n=24).matrix_world = __import__('mathutils').Matrix.Translation((1.12, y, 1.445))@__import__('mathutils').Matrix.Rotation(math.pi/2, 4, 'X')
    for a, b, q in (((1.12, 1.425), (1.118, 1.385), .012), ((1.118, 1.385), (1.145, 1.377), .007), ((1.145, 1.377), (1.15, 1.35), .006), ((1.12, 1.415), (1.145, 1.4), .005), ((1.118, 1.415), (1.092, 1.4), .005)): tube([(a[0], y, a[1]), (b[0], y, b[1])], q*.6, ink)
    tube([(1.05, y, 1.49), (1.19, y, 1.49)], .003, pr)
    for x in (1.075, 1.165): tube([(x, y, 1.345), (x, y, 1.38)], .002, pr)
    # いす
    for x in hx: chair(x, D+.1, blk, alu)
def chair(x, y, blk, alu):
    fab = mat('fab', (.035, .04, .05), .9); bump(fab, 900, .6, .001); box(x, y-.02, .44, .46, .44, .06, fab, .028)
    v, f = [], []; nx, nz = 13, 11
    for j in range(nz):
        for i in range(nx): u, t = i/(nx-1)*2-1, j/(nz-1); wd = .215-.03*t*t; v.append((x+u*wd, y+.27-.05*u*u+.06*t-.05*math.sin(t*2.6), .58+.47*t-.012*u*u*t*2))
    f = [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(nz-1) for i in range(nx-1)]; me = bpy.data.meshes.new('ch'); me.from_pydata(v, [], f); o = obj(me, fab, smooth=True); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = .018
    ring = [v[i] for i in range(0, nx, 3)]+[v[j*nx+nx-1] for j in range(2, nz, 2)]+[v[(nz-1)*nx+i] for i in range(nx-4, -1, -3)]+[v[j*nx] for j in range(nz-3, 0, -2)]; tube(ring, .011, blk, closed=True)
    for s in (-1, 1): box(x+s*.245, y, .665, .05, .24, .024, blk, .01); tube([(x+s*.245, y+.02, .655), (x+s*.25, y+.04, .45)], .012, blk)
    tube([(x, y+.3, .8), (x, y+.3, .5), (x, y+.05, .41)], .02, blk); tube([(x, y, .42), (x, y, .1)], .025, alu)
def table():
    top = mat('top', (.72, .71, .68), .33); bump(top, 400, .06, .0005); edge = mat('edge', (.2, .2, .21), .5); alu = mat('alu2', (.55, .56, .57), .3, Metallic=1.); blk = mat('blk2', (.03, .03, .033), .4); G = TABLE
    box(0, 2.82, .705, 3.0, .72, .028, top, .004, G); box(0, 2.455, .705, 3.0, .012, .03, edge, .003, G); pan = mat('pan', (.6, .595, .57), .5); box(0, 2.52, .38, 3.0, .018, .56, pan, .002, G); box(0, 2.505, .09, 3.0, .03, .03, alu, .002, G)
    for x in (-.5, .5): box(x, 2.508, .38, .004, .004, .56, edge, 0, G)
    Z = .7195; pp = mat('paper', (.87, .87, .85), .7)
    for x, y, r in ((-.72, 2.72, .06), (-.24, 2.66, -.1), (.3, 2.7, .03), (.66, 2.67, -.05), (-.02, 2.9, .5)):
        for k in range(3): box(x+k*.004, y+k*.003, Z+.0006+k*.0009, .21, .297, .0007, pp, 0, G, (0, 0, r+k*.03))
        ink = mat('ink2', (.25, .25, .27), .7)
        for q in range(9): L = random.uniform(.08, .16); a = r+.06; px, py = -.085+L/2, .12-q*.025; box(x+.008+px*math.cos(a)-py*math.sin(a), y+.006+px*math.sin(a)+py*math.cos(a), Z+.0032, L, .0035, .0002, ink, 0, G, (0, 0, a))
    lid = mat('lid', (.33, .34, .36), .35, Metallic=.9)
    for x, a in ((-.47, .07), (.47, -.06)):   # ノートパソコン（こちらへ背中を向けている）
        box(x, 2.98, Z+.008, .32, .22, .014, lid, .005, G, (0, 0, a)); o = box(x, 2.86, Z+.118, .32, .006, .215, lid, .004, G, (-.25, 0, a)); lathe([(0, 0), (.011, 0)], x, 2.828, Z+.125, alu, G, 20).rotation_euler = (math.pi/2-.25, 0, a)
    tea = mat('tea', (.5, .33, .05), .05, Transmission_Weight=.9, IOR=1.33); pet = mat('pet', (.95, .97, .96), .04, Transmission_Weight=.95, IOR=1.2); lab = mat('lab', (.03, .22, .07), .4); cap = mat('cap', (.78, .78, .76), .4); lw = mat('lw', (.8, .8, .74), .5)
    for x, y in ((-.95, 2.78), (-.13, 2.76), (.16, 2.84), (.9, 2.84)):
        lathe([(0, .002), (.027, .002), (.031, .01), (.031, .06), (.0295, .065), (.031, .07), (.031, .145), (.026, .168), (.013, .19), (.0125, .2), (0, .2)], x, y, Z, tea, G); lathe([(0, .222), (.0145, .222), (.015, .219), (.015, .203), (.0125, .201)], x, y, Z, cap, G); lathe([(.0316, .075), (.0316, .14)], x, y, Z, lab, G); lathe([(.0318, .095), (.0318, .118)], x, y, Z, lw, G)
    lathe([(0, .042), (.03, .042), (.052, .036), (.062, .018), (.062, 0)], .02, 2.62, Z, blk, G); lathe([(0, .0425), (.012, .0425)], .02, 2.62, Z, alu, G)
    red = mat('pen', (.5, .02, .02), .3); tube([(-.6, 2.58, Z+.005), (-.47, 2.62, Z+.005)], .0045, red, G); tube([(.52, 2.6, Z+.005), (.64, 2.56, Z+.005)], .0045, blk, G)
# ---------- 人
def imgmat(n, path, kind):
    m = mat(n, rough={'skin': .5, 'cloth': .9, 'shoe': .3, 'hair': .45, 'eye': .06, 'teeth': .25, 'tongue': .4}.get(kind, .5)); t = nd(m, 'ShaderNodeTexImage', _image=bpy.data.images.load(path, check_existing=True)); b = bs(m); ln(m, t.outputs[0], b.inputs['Base Color'])
    if kind in ('hair', 'brow', 'lash', 'glass', 'eye'):
        if kind == 'hair':
            p = nd(m, 'ShaderNodeMath', _operation='MULTIPLY_ADD'); p.use_clamp = True; p.inputs[1].default_value = 1.9; p.inputs[2].default_value = -.35; ln(m, t.outputs[1], p.inputs[0]); ln(m, p.outputs[0], b.inputs['Alpha']); b.inputs['Specular IOR Level'].default_value = .35
            bu = nd(m, 'ShaderNodeBump', Strength=.5, Distance=.002); ln(m, t.outputs[0], bu.inputs['Height']); ln(m, bu.outputs[0], b.inputs['Normal'])
        elif kind == 'glass': p = nd(m, 'ShaderNodeMapRange'); p.inputs[1].default_value = .55; p.inputs[2].default_value = .8; p.inputs[3].default_value = .05; ln(m, t.outputs[1], p.inputs[0]); ln(m, p.outputs[0], b.inputs['Alpha']); b.inputs['Roughness'].default_value = .15
        else: ln(m, t.outputs[1], b.inputs['Alpha'])
    if kind == 'skin':
        b.inputs['Subsurface Weight'].default_value = .22; b.inputs['Subsurface Radius'].default_value = (.012, .005, .003); b.inputs['Subsurface Scale'].default_value = .6; tc = nd(m, 'ShaderNodeTexCoord'); n = nd(m, 'ShaderNodeTexNoise', Scale=900, Detail=3); bu = nd(m, 'ShaderNodeBump', Strength=.16, Distance=.0006); ln(m, tc.outputs['Object'], n.inputs['Vector']); ln(m, n.outputs[0], bu.inputs['Height']); bt = nd(m, 'ShaderNodeBump', Strength=.25, Distance=.0012); ln(m, t.outputs[0], bt.inputs['Height']); ln(m, bu.outputs[0], bt.inputs['Normal']); ln(m, bt.outputs[0], b.inputs['Normal'])
    if kind == 'cloth':
        b.inputs['Sheen Weight'].default_value = .12; b.inputs['Specular IOR Level'].default_value = .25; tc = nd(m, 'ShaderNodeTexCoord'); n = nd(m, 'ShaderNodeTexNoise', Scale=11, Detail=2.2, Distortion=.6); bu = nd(m, 'ShaderNodeBump', Strength=.45, Distance=.016); ln(m, tc.outputs['Object'], n.inputs['Vector']); ln(m, n.outputs[0], bu.inputs['Height'])
        f = nd(m, 'ShaderNodeTexNoise', Scale=700); b2 = nd(m, 'ShaderNodeBump', Strength=.35, Distance=.001); ln(m, tc.outputs['Object'], f.inputs['Vector']); ln(m, f.outputs[0], b2.inputs['Height']); ln(m, bu.outputs[0], b2.inputs['Normal']); b3 = nd(m, 'ShaderNodeBump', Strength=.6, Distance=.003); ln(m, t.outputs[0], b3.inputs['Height']); ln(m, b2.outputs[0], b3.inputs['Normal']); ln(m, b3.outputs[0], b.inputs['Normal'])
    return m
def hito(name, kao, z):
    import shain; parts, h = shain.make(name, kao); G = []; p = shain.P[name]; off = Vector((p['x'], D if name != 'bucho' else D+.95, z))
    low = min(v[np.unique(f), 1].min() for _, v, f, *_ in parts); pz = h.head('pelvis')[2]
    tr = lambda v: np.stack([v[..., 0], -(v[..., 2]-pz), v[..., 1]-low], -1)/10
    for n, v, f, uv, tex, kind in parts:
        u, inv = np.unique(f, return_inverse=True); inv = inv.reshape(-1, 3); ok = (inv[:, 0] != inv[:, 1]) & (inv[:, 1] != inv[:, 2]) & (inv[:, 0] != inv[:, 2]); inv, uv = inv[ok], uv[ok]
        me = bpy.data.meshes.new(n); me.from_pydata(tr(v[u]).tolist(), [], inv.tolist()); l = me.uv_layers.new(); a = np.zeros(len(me.loops)*2); U = uv.reshape(-1, 2).astype(float).copy(); U[:, 1] = 1-U[:, 1] if FLIP else U[:, 1]; l.data.foreach_set('uv', U.ravel()); o = obj(me, imgmat(name+n, tex, kind), G, True); o.location = off
        if kind == 'cloth':   # 服の小さな穴をふさぐ
            import bmesh; bm = bmesh.new(); bm.from_mesh(me); U_ = bm.loops.layers.uv[0]; r = bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=14)
            for fc in r['faces']:
                q = [next(l[U_].uv.copy() for l in lp.vert.link_loops if l.face is not fc and l.face not in r['faces']) for lp in fc.loops]
                for lp, c_ in zip(fc.loops, q): lp[U_].uv = q[0]
            bm.to_mesh(me); bm.free()
        if kind in ('cloth', 'skin', 'shoe'):
            if kind == 'cloth': q = o.modifiers.new('c', 'CORRECTIVE_SMOOTH'); q.factor = .5; q.iterations = 6; q.use_only_smooth = True
            if kind == 'cloth': q = o.modifiers.new('o', 'SOLIDIFY'); q.thickness = .004; q.offset = 1
            q = o.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1
    if name != 'bucho':   # 社員証
        bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); cl = [o for o in G if o.type == 'MESH' and any(o.name.startswith(n) for n, _ in p['wear'])]
        def front(x, z):
            ys = [o.matrix_world@r[1] for o in cl for r in [o.evaluated_get(dg).ray_cast(o.matrix_world.inverted()@Vector((x, off.y-1, z)), Vector((0, 1, 0)))] if r[0]]; return min(q.y for q in ys) if ys else None
        nk = Vector(tr(h.head('neck_01')))+off; st = mat('st', dict(tanaka=(.02, .1, .35), suzuki=(.35, .03, .05), sato=(.02, .1, .35), yamamoto=(.02, .2, .12), inoue=(.02, .1, .35), nakamura=(.35, .03, .05)).get(name, (.02, .2, .12)), .6); zb = nk.z-.24
        for s in (-1, 1):
            pts = []
            for i in range(7):
                t = i/6; x = off.x+s*.062*(1-t)+s*.004*t; z = nk.z-.005+(zb-nk.z)*t; y = front(x, z); pts.append((x, (y if y else nk.y-.03)-.005, z))
            for i in range(1, 5): pts[i] = (pts[i][0], min(pts[i][1], pts[0][1]+(pts[6][1]-pts[0][1])*i/6) if i else pts[i][1], pts[i][2])
            tube(pts, .0034, st, G)
        y = min(filter(None, (front(off.x+a, zb-b) for a in (-.03, 0, .03) for b in (0, .05, .09))))-.006; cd = mat('cd', (.85, .86, .87), .25); box(off.x, y, zb-.047, .062, .002, .09, cd, .001, G); box(off.x, y-.0015, zb-.012, .062, .001, .014, st, 0, G); box(off.x-.012, y-.0015, zb-.042, .024, .001, .03, mat('ph', (.35, .42, .5), .5), 0, G); box(off.x+.0, y-.0015, zb-.07, .046, .001, .004, mat('li', (.1, .1, .1), .5), 0, G)
    P3 = lambda b: Vector(tr(h.head(b)))+off
    pp = mat('pp3', (.86, .86, .84), .7)
    if p['pose'] == 'memo':
        nb = mat('nb', (.03, .05, .12), .5); a = P3('middle_01_l'); b = P3('middle_01_r'); y = (a.y+b.y)/2-.02; zc = min(a.z, b.z)+.006; box(off.x-.01, y, zc, .21, .148, .012, nb, .003, G, (.28, 0, .03)); box(off.x-.01, y-.002, zc+.008, .2, .14, .006, pp, .001, G, (.28, 0, .03)); tube([tuple(P3('index_02_r')+Vector((0, -.01, .045))), tuple(P3('index_02_r')+Vector((.02, -.035, -.045)))], .0045, mat('pen3', (.02, .02, .02), .3), G)
    if p['pose'] == 'paper':
        a, b = P3('index_01_l'), P3('index_01_r'); m = (a+b)/2; box(m.x, m.y-(.085 if name == 'kobayashi' else .06), m.z+.03, .297, .0015, .21, pp, 0, G, (-.8, 0, .04))
    HITO[(name, kao, z)] = G; print(name, 'head top', max((o.matrix_world@v.co).z for o in G if o.type == 'MESH' for v in o.data.vertices), 'waist', P3('spine_01'), 'neck', P3('neck_01'), 'head', P3('head')); return G
FLIP = False
# ---------- 焼く
kinds = {j[0].split(':')[0] for j in jobs}; hole = next((int(j[3]) for j in jobs if j[0] == 'plate' and len(j) > 3), None)
room(); table(); bpy.context.view_layer.update()
def vis(grp, cam, hold=False):
    for o in grp: o.visible_camera = cam; o.is_holdout = hold
for j in jobs:
    k = j[0].split(':'); S.cycles.samples = int(j[2]); S.render.filepath = j[1]; S.render.use_border = False; S.render.use_crop_to_border = True
    for G in HITO.values():
        for o in G: bpy.data.objects.remove(o, do_unlink=True)
    HITO.clear()
    if k[0] == 'plate':
        vis(ROOM, True); vis(TABLE, True); S.render.film_transparent = False
        for x, y, o in TL: o.location.z = CZ+.012; o.rotation_euler = (0, 0, 0); o.location.x = x
        if len(j) > 3 and j[3] != '':
            hx = [-.74, -.25, .25, .74][int(j[3])]; t = min((t for t in TL if abs(t[1]-D) < .31), key=lambda t: abs(t[0]-hx)); t[2].location.z = CZ+.14; t[2].rotation_euler = (.28, .2, .1); t[2].location.x += .1
    elif k[0] == 'table': vis(ROOM, False); vis(TABLE, True); S.render.film_transparent = True
    elif k[0] == 'hito': vis(ROOM, False); S.render.film_transparent = True; hito(k[1], k[2], float(k[3]))
    elif k[0] == 'all':
        vis(ROOM, True); vis(TABLE, True); S.render.film_transparent = False
        for q in k[1:]: n, f, z = q.split(','); hito(n, f, float(z))
    WW = 1400 if k[0] == 'hito' else W; S.render.resolution_x = int(WW*K); c.lens = 18/(HALF*WW/W/D); c.shift_y = -(H/2-HZ)/max(WW, 0)
    for o in TABLE: o.hide_render = k[0] == 'hito'
    b = j[4] if len(j) > 4 else ''
    if b: x0, y0, x1, y1 = (float(v) for v in b.split(',')); S.render.use_border = True; S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y = x0/WW, x1/WW, 1-y1/H, 1-y0/H
    bpy.ops.render.render(write_still=True); print('OK', j)
