"""部屋の写真。python heya.py 服.blend 出力フォルダ 倍率 サンプル数 番号(0,1,5… または all)"""
import bpy, sys, math, random, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fuku import *
def setup(W, H, spp, cam, look, lens, exp=0., look_='AgX - Medium High Contrast'):
    S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.denoiser = 'OPENIMAGEDENOISE'; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02
    S.render.resolution_x, S.render.resolution_y = W, H; S.view_settings.view_transform = 'AgX'; S.view_settings.look = look_; S.view_settings.exposure = exp; S.render.image_settings.file_format = 'PNG'; S.cycles.max_bounces = 6
    c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(c); S.camera = c; c.location = cam; c.rotation_euler = (Vector(look)-Vector(cam)).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = lens; c.data.sensor_fit = 'VERTICAL'; c.data.sensor_height = 24; c.data.clip_end = 5000
    return S, c
def area(loc, look, size, power, col):
    l = bpy.data.lights.new('a', 'AREA'); l.size = size; l.energy = power; l.color = col; o = bpy.data.objects.new('a', l); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(look)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def finish(o, sub=1, th=.0022):
    for m in list(o.modifiers): o.modifiers.remove(m)
    s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = th; s.offset = 0; d = o.modifiers.new('d', 'SUBSURF'); d.levels = d.render_levels = sub; d.use_limit_surface = False
def bx(c, s, m, bev=.004, rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=rot); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 3
    o.data.materials.append(m); return o
WALL = .62
def room():
    S = bpy.context.scene
    # 床：板目
    f = mat('yuka', (.3,.2,.1), .38, Specular_IOR_Level=.4); L = f.node_tree.links.new; b = f.node_tree.nodes['Principled BSDF']; t = N(f, 'ShaderNodeTexCoord')
    br = N(f, 'ShaderNodeTexBrick', Color1=(.34,.205,.11,1), Color2=(.255,.145,.072,1), Mortar=(.05,.028,.014,1), Scale=1., Mortar_Size=.0012, Brick_Width=.95, Row_Height=.095); L(t.outputs['Object'], br.inputs['Vector'])
    mp = N(f, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.5, 40, 1); L(t.outputs['Object'], mp.inputs[0]); nz = N(f, 'ShaderNodeTexNoise', Scale=2.2, Detail=8., Distortion=.6); L(mp.outputs[0], nz.inputs['Vector'])
    mx = N(f, 'ShaderNodeMix', _data_type='RGBA', _blend_type='MULTIPLY'); mx.inputs[0].default_value = .75; L(br.outputs[0], mx.inputs[6]); rr = N(f, 'ShaderNodeValToRGB'); rr.color_ramp.elements[0].position = .3; rr.color_ramp.elements[0].color = (.45,.42,.4,1); rr.color_ramp.elements[1].position = .65; L(nz.outputs[0], rr.inputs[0]); L(rr.outputs[0], mx.inputs[7]); L(mx.outputs[2], b.inputs['Base Color'])
    bp = N(f, 'ShaderNodeBump', Strength=.15, Distance=.001); L(br.outputs[1], bp.inputs['Height']); bp.invert = True; L(bp.outputs[0], b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, WALL-3, 0)); o = bpy.context.object; o.scale = (6, 6, 1); bpy.ops.object.transform_apply(scale=True); o.data.materials.append(f)
    # 壁紙：細かいでこぼこ
    w = mat('kabe', (.70,.655,.58), .95); L = w.node_tree.links.new; nz = N(w, 'ShaderNodeTexNoise', Scale=170., Detail=4.); t = N(w, 'ShaderNodeTexCoord'); L(t.outputs['Object'], nz.inputs['Vector']); bp = N(w, 'ShaderNodeBump', Strength=.35, Distance=.002); L(nz.outputs[0], bp.inputs['Height']); L(bp.outputs[0], w.node_tree.nodes['Principled BSDF'].inputs['Normal'])
    bx((0, WALL+.05, 1.3), (6, .1, 2.6), w, 0); bx((-1.55, WALL-3, 1.3), (.1, 6, 2.6), w, 0)
    wh = mat('haba', (.72,.69,.63), .5); bx((0, WALL-.006, .035), (6, .012, .07), wh, .003); bx((-1.494, WALL-3, .035), (.012, 6, .07), wh, .003)
    # コンセント
    bx((-.62, WALL-.004, .25), (.07, .008, .115), wh, .003); dk = mat('kuro', (.02,.02,.02), .5)
    for z in (.225,.272):
        for x in (-.006,.006): bx((-.62+x, WALL-.0085, z), (.0018, .001, .009), dk, 0)
    # 使われていないハンガー。壁のフックにかかっている
    hw = mat('hanger', (.45,.27,.13), .35); mt = mat('metal', (.7,.7,.7), .25, Metallic=1.)
    def tube(pts, r, m, cyc=False):
        cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 4; sp = cu.splines.new('NURBS'); sp.points.add(len(pts)-1); sp.use_endpoint_u = not cyc; sp.use_cyclic_u = cyc; sp.order_u = 3
        for p, q in zip(sp.points, pts): p.co = (*q, 1)
        o = bpy.data.objects.new('t', cu); S.collection.objects.link(o); cu.materials.append(m); return o
    for hx, hz, tl in ((.50, 1.50, .03), (.565, 1.50, -.05)):
        y = WALL-.04-(.03 if tl < 0 else 0); rail = [(hx+.0, y, hz+.02),(hx+.022, y, hz+.036),(hx+.026,y,hz+.008),(hx,y,hz-.02),(hx,y,hz-.05)]; tube(rail, .0018, mt)
        tube([(hx-.21,y+.012,hz-.155),(hx-.19,y+.004,hz-.14),(hx-.06,y,hz-.062),(hx,y,hz-.05),(hx+.06,y,hz-.062),(hx+.19,y+.004,hz-.14),(hx+.21,y+.012,hz-.155)], .0085, hw)
        tube([(hx-.17,y,hz-.135),(hx+.17,y,hz-.135)], .005, hw)
    tube([(.36, WALL-.05, 1.53),(.75, WALL-.05, 1.53)], .007, mt)
    for x in (.38,.73): tube([(x, WALL, 1.53),(x, WALL-.05, 1.53)], .006, mt)
    # からっぽの洗濯かご
    kg = mat('kago', (.62,.56,.45), .8); L = kg.node_tree.links.new; cx, cy = -.66, .28
    import math as mm
    for k in range(17):
        z = .012+k*.021; r = .155+k*.0022; tube([(cx+r*mm.cos(a*mm.tau/28)*(1+.012*(-1)**(a+k)), cy+r*mm.sin(a*mm.tau/28)*(1+.012*(-1)**(a+k)), z) for a in range(28)], .0098, kg, True)
    bpy.ops.mesh.primitive_cylinder_add(radius=.15, depth=.01, location=(cx, cy, .008)); bpy.context.object.data.materials.append(kg)
    # 光：右から夕方の窓、左の奥に電球
    S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; S.world.node_tree.nodes['Background'].inputs[0].default_value = (.30,.36,.50,1); S.world.node_tree.nodes['Background'].inputs[1].default_value = .16
    area((2.1, -1.5, 1.7), (0, .1, .55), .9, 46, (1.,.70,.42)); area((-1.2, -2.6, 2.3), (0, 0, .5), 1.6, 15, (.62,.74,1.))
CAM = dict(cam=(.42, -2.75, 1.22), look=(.0, .12, .60), lens=33)
if __name__ == '__main__':
    src, out, sc, spp, which = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
    bpy.ops.wm.open_mainfile(filepath=src); S = bpy.context.scene
    bpy.data.objects.remove(bpy.data.objects['floor'])
    G = sorted([o for o in bpy.data.objects if o.name[0] == 'g' and o.name[1:3].isdigit()], key=lambda o: o.name)
    for o in bpy.data.objects:
        if o not in G:
            for m in list(o.modifiers):
                if m.type == 'COLLISION': o.modifiers.remove(m)
    for g in G: finish(g)
    room(); setup(int(900*sc), int(1000*sc), spp, **CAM, exp=.55)
    if which == 'z':   # 宇宙でできた服が、椅子にかかっている
        m = mat('uchu', (.004,.006,.014), .8); nt = m.node_tree; L = nt.links.new; b = nt.nodes['Principled BSDF']; uv = N(m, 'ShaderNodeTexCoord').outputs['UV']
        v = N(m, 'ShaderNodeTexVoronoi', Scale=95.); L(uv, v.inputs['Vector']); sz = N(m, 'ShaderNodeMath', _operation='LESS_THAN'); L(v.outputs['Distance'], sz.inputs[0]); pw = N(m, 'ShaderNodeSeparateXYZ'); L(v.outputs['Color'], pw.inputs[0]); q = N(m, 'ShaderNodeMath', _operation='POWER'); q.inputs[1].default_value = 7.; L(pw.outputs[0], q.inputs[0]); q2 = N(m, 'ShaderNodeMath', _operation='MULTIPLY'); q2.inputs[1].default_value = .24; L(q.outputs[0], q2.inputs[0]); L(q2.outputs[0], sz.inputs[1])
        nz = N(m, 'ShaderNodeTexNoise', Scale=3.2, Detail=9., Distortion=1.4); L(uv, nz.inputs['Vector']); r = N(m, 'ShaderNodeValToRGB'); L(nz.outputs[0], r.inputs[0]); E = r.color_ramp.elements; E[0].position = .42; E[0].color = (.0015,.003,.010,1); E[1].position = .74; E[1].color = (.55,.30,.34,1); e = E.new(.56); e.color = (.030,.035,.13,1); e = E.new(.65); e.color = (.17,.06,.20,1)
        a = N(m, 'ShaderNodeMix', _data_type='RGBA'); L(sz.outputs[0], a.inputs[0]); L(r.outputs[0], a.inputs[6]); a.inputs[7].default_value = (6.,6.4,7.,1); L(a.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .9; b.inputs['Sheen Weight'].default_value = .3
        for i, g in enumerate(G):
            g.hide_render = i > 6; g.data.materials.clear(); g.data.materials.append(m)
        S.render.filepath = f'{out}/z0.png'; bpy.ops.render.render(write_still=True); print('RR z'); sys.exit()
    for n in (range(len(G)+1) if which == 'all' else map(int, which.split(','))):
        for i, g in enumerate(G): g.hide_render = i >= n
        S.render.filepath = f'{out}/a{n:02d}.png'; bpy.ops.render.render(write_still=True); print('RR', n, flush=True)
