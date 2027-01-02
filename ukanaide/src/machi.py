"""夕方の街（sora.py で空の下に重ねる）。 python machi.py 出力.png   屋上の高さから見た、逆光のビル群。透明"""
import bpy, math, random, sys
random.seed(5); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = 24; S.cycles.use_denoising = True
S.render.resolution_x, S.render.resolution_y = 1080, 560; S.render.film_transparent = True; S.view_settings.view_transform = 'AgX'; S.render.image_settings.color_mode = 'RGBA'
c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); S.collection.objects.link(o); S.camera = o; o.location = (0, 0, 62); o.rotation_euler = (math.pi/2, 0, 0); c.lens = 34; c.shift_y = -.16; c.clip_end = 9000
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.45, .42, .62, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
l = bpy.data.lights.new('s', 'SUN'); l.energy = 5; l.color = (1, .5, .22); l.angle = .02; q = bpy.data.objects.new('s', l); S.collection.objects.link(q); q.rotation_euler = (math.radians(-80), 0, math.radians(-38))
def mat(i):
    m = bpy.data.materials.new('m'); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; N = lambda k: t.nodes.new(k); g = N('ShaderNodeNewGeometry'); sp = N('ShaderNodeSeparateXYZ'); t.links.new(g.outputs['Position'], sp.inputs[0])
    def math_(op, a, v=None):
        n = N('ShaderNodeMath'); n.operation = op
        for k, x in enumerate((a, v)):
            if x is None: continue
            if isinstance(x, (int, float)): n.inputs[k].default_value = x
            else: t.links.new(x, n.inputs[k])
        return n.outputs[0]
    px, pz = random.choice((2.2, 3, 3.6)), 3.6; h = math_('ADD', sp.outputs[0], sp.outputs[1]); fx, fz = math_('FRACT', math_('DIVIDE', h, px)), math_('FRACT', math_('DIVIDE', sp.outputs[2], pz))
    win = math_('MULTIPLY', math_('GREATER_THAN', fx, random.choice((.12, .3, .4))), math_('GREATER_THAN', fz, random.choice((.35, .5)))); nz = N('ShaderNodeSeparateXYZ'); t.links.new(g.outputs['Normal'], nz.inputs[0]); win = math_('MULTIPLY', win, math_('LESS_THAN', nz.outputs[2], .5))
    cb = N('ShaderNodeCombineXYZ'); t.links.new(math_('FLOOR', math_('DIVIDE', h, px)), cb.inputs[0]); t.links.new(math_('FLOOR', math_('DIVIDE', sp.outputs[2], pz)), cb.inputs[1]); cb.inputs[2].default_value = i; wn = N('ShaderNodeTexWhiteNoise'); t.links.new(cb.outputs[0], wn.inputs[0])
    on = math_('MULTIPLY', win, math_('GREATER_THAN', wn.outputs[0], random.choice((.72, .85, .94)))); mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; k = random.uniform(.16, .5); t.links.new(win, mx.inputs[0]); mx.inputs[6].default_value = (k, k*.96, k*.9, 1); mx.inputs[7].default_value = (.04, .05, .07, 1); t.links.new(mx.outputs[2], b.inputs['Base Color'])
    t.links.new(math_('SUBTRACT', .75, math_('MULTIPLY', win, .6)), b.inputs['Roughness']); b.inputs['Emission Color'].default_value = (1, .72, .38, 1); t.links.new(math_('MULTIPLY', on, random.uniform(.5, 1.3)), b.inputs['Emission Strength'])
    # 遠いほど、かすむ
    cd = N('ShaderNodeCameraData'); hz = math_('SUBTRACT', 1, math_('EXPONENT', math_('DIVIDE', cd.outputs['View Distance'], -1500))); e = N('ShaderNodeEmission'); e.inputs[0].default_value = (.78, .36, .2, 1); ms = N('ShaderNodeMixShader'); t.links.new(hz, ms.inputs[0]); t.links.new(b.outputs[0], ms.inputs[1]); t.links.new(e.outputs[0], ms.inputs[2]); t.links.new(ms.outputs[0], t.nodes['Material Output'].inputs[0]); return m
M = [mat(i) for i in range(14)]
def box(x, y, z, a, b, h, m, r=0): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z+h/2), rotation=(0, 0, r)); o = bpy.context.object; o.scale = (a, b, h); o.data.materials.append(m)
for i in range(420):
    y = 110+2900*random.random()**1.5; x = (random.random()-.5)*(y*1.35+80); tall = random.random() < .12; h = random.uniform(60, 130) if tall and y > 350 else random.uniform(10, 46 if y < 300 else 62); a, b = random.uniform(13, 34), random.uniform(13, 30); m = random.choice(M); r = random.choice((0, 0, .2, -.15)); box(x, y, 0, a, b, h, m, r)
    if random.random() < .6: box(x+random.uniform(-3, 3), y, h, a*.35, b*.4, random.uniform(2, 5), m, r)
    if tall and random.random() < .5: box(x, y, h, .5, .5, random.uniform(8, 20), m)
box(0, 1600, -1, 6000, 3400, 1, M[0]); S.render.filepath = sys.argv[1]; bpy.ops.render.render(write_still=True)
