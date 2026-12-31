"""金物に映りこむ部屋（朝の玄関）を焼く。 python env.py 出力.npy"""
import bpy, sys, numpy as np
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
def mat(c, r=.6, e=None, s=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r
    if e: b.inputs['Emission Color'].default_value = (*e, 1); b.inputs['Emission Strength'].default_value = s
    return m
def box(c, s, m): bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s; o.data.materials.append(m); return o
# 見る人は +z（手前）、上が +y。ジャケットは原点、部屋は手前に広がる
wall, floor, wood, dark = mat((.62, .60, .56)), mat((.30, .20, .12), .35), mat((.22, .12, .06), .4), mat((.02, .02, .022), .4)
W, H, D = 200, 260, 330
box((0, -130, D/2-40), (2*W, 2, D), floor); box((0, 130, D/2-40), (2*W, 2, D), wall)
box((-W, 0, D/2-40), (2, H, D), wall); box((W, 0, D/2-40), (2, H, D), wall); box((0, 0, D-40), (2*W, H, 2), wall); box((0, 0, -42), (2*W, H, 2), mat((.10, .10, .10)))
sky = mat((0, 0, 0), 1, (.80, .92, 1.0), 26); lamp = mat((0, 0, 0), 1, (1, .72, .42), 30)
for y in (-20, 62): # 左の窓。桟が映ると金物らしく見える
    for z in (50, 112): box((-W+3, y, z), (3, 74, 54), sky)
box((95, 60, D-44), (46, 100, 3), mat((0, 0, 0), 1, (.82, .92, 1.), 7))     # 奥のすりガラスの戸
box((60, 126, 120), (60, 4, 60), lamp)                                         # 天井の灯り
box((30, -10, D-46), (100, 230, 4), wood); box((95, 60, D-46), (56, 110, 4), dark)
box((W-22, -40, 120), (40, 170, 120), mat((.32, .30, .27), .5)); box((W-46, -60, 90), (4, 40, 4), dark)
box((-40, -30, 190), (46, 190, 34), mat((.05, .055, .07), .8)); box((-40, 78, 190), (22, 28, 24), mat((.35, .22, .16), .6))   # のぞきこむ人の影
c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); S.collection.objects.link(co); S.camera = co; c.type = 'PANO'; c.panorama_type = 'EQUIRECTANGULAR'; co.location = (0, 0, 2); c.clip_start = .1
co.rotation_euler = Vector((0, 0, 1)).to_track_quat('-Z', 'Y').to_euler()
S.render.engine = 'CYCLES'; S.cycles.samples = 220; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.render.resolution_x = 512; S.render.resolution_y = 256; S.view_settings.view_transform = 'Raw'
S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '32'; S.render.filepath = '/tmp/env.exr'; bpy.ops.render.render(write_still=True)
im = bpy.data.images.load('/tmp/env.exr'); a = np.empty(512*256*4, np.float32); im.pixels.foreach_get(a); a = a.reshape(256, 512, 4)[::-1, :, :3]
np.save(sys.argv[1], a); print(a.mean((0, 1)), a.max())
from PIL import Image
e = lambda q, m: (np.sqrt(np.clip(q/m, 0, 1))*255+np.random.default_rng(0).random(q.shape)).clip(0, 255).astype(np.uint8)
Image.fromarray(e(a, 26)).save('../img/env.webp', quality=92, method=6); Image.fromarray(e(a, 3)).save('../t/env.png')
