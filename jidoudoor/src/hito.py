import bpy,sys,glob,os
import numpy as np
from PIL import Image
R='/home/user/microsoft/microsoft-rocketbox/Assets/'
def conv(n):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    d=glob.glob(R+f'Avatars/*/{n}')[0]
    bpy.ops.import_scene.fbx(filepath=f'{d}/Export/{n}.fbx')
    for o in list(bpy.data.objects):
        if o.type=='EMPTY': bpy.data.objects.remove(o)
    for a in list(bpy.data.actions): bpy.data.actions.remove(a)
    for m in bpy.data.materials:
        kind=m.name.split('_')[-1].split('.')[0]; f=glob.glob(f'{d}/Textures/*_{kind}_color.tga')
        print(n,m.name,kind,f)
        nt=m.node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial'); b=nt.nodes.new('ShaderNodeBsdfPrincipled'); nt.links.new(b.outputs[0],out.inputs[0]); m.name=kind
        b.inputs['Roughness'].default_value=.55 if kind=='head' else .85
        def tex(src,size,mode,cs):
            im=Image.open(src); print(im.size,im.mode, im.getextrema()); im=im.convert(mode).resize((size,size),Image.LANCZOS); p=f'/tmp/j/raw/{n}_{os.path.basename(src)[:-4]}.png'; im.save(p)
            t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(p); t.image.colorspace_settings.name=cs; return t
        al=kind not in('head','body')
        t=tex(f[0],512 if al else 1024,'RGBA' if al else 'RGB','sRGB'); nt.links.new(t.outputs['Color'],b.inputs['Base Color'])
        if al: nt.links.new(t.outputs['Alpha'],b.inputs['Alpha'])
        g=f[0].replace('_color','_normal')
        if os.path.exists(g):
            t=tex(g,512,'RGB','Non-Color'); q=nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(t.outputs['Color'],q.inputs['Color']); nt.links.new(q.outputs[0],b.inputs['Normal'])
    bpy.ops.export_scene.gltf(filepath=f'/tmp/j/raw/{n}.glb',export_format='GLB',export_animations=False,export_skins=True,export_all_influences=False,export_tangents=False)
def anim(n):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    f=glob.glob(R+f'Animations/*/{n}.max.fbx')[0]; bpy.ops.import_scene.fbx(filepath=f)
    for o in list(bpy.data.objects):
        if o.type=='EMPTY': bpy.data.objects.remove(o)
    bpy.context.scene.render.fps=30
    a=next(o for o in bpy.data.objects if o.type=='ARMATURE').animation_data.action; e=min(a.frame_range[1],91); bpy.context.scene.frame_start=1;bpy.context.scene.frame_end=int(e)
    bpy.ops.export_scene.gltf(filepath=f'/tmp/j/raw/{n}.glb',export_format='GLB',export_animations=True,export_animation_mode='ACTIVE_ACTIONS',export_frame_range=True,export_force_sampling=True,export_optimize_animation_size=False)
    print(n,a.frame_range[:])
for n in sys.argv[1:]: (anim if n[0] in 'mf' else conv)(n)
