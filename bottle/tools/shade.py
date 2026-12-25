import bpy,math
from mathutils import Vector
NM={'wood':.8,'oak':.9,'paint':.8,'brass':.5,'iron':1,'leather':.55,'linen':.6,'wool':1,'cork':.8,'rope':1}
def shade(tex='/tmp/w/tex/'):
    for m in bpy.data.materials:
        n=m.name;m.use_nodes=True;t=m.node_tree;p=t.nodes.get('Principled BSDF')
        if not p:continue
        def im(s,cs):
            i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(tex+n+s+'.png',check_existing=True);i.image.colorspace_settings.name=cs;i.name=s;return i
        v=t.nodes.new('ShaderNodeVertexColor');v.layer_name='Col'
        if n in NM or n=='print':
            c=im('_c','sRGB');x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;t.links.new(c.outputs[0],x.inputs[6]);t.links.new(v.outputs[0],x.inputs[7]);t.links.new(x.outputs[2],p.inputs['Base Color'])
        else:t.links.new(v.outputs[0],p.inputs['Base Color'])
        if n in NM:
            r=im('_r','Non-Color');t.links.new(r.outputs[0],p.inputs['Roughness']);q=im('_n','Non-Color');k=t.nodes.new('ShaderNodeNormalMap');k.uv_map='UVMap';k.inputs[0].default_value=NM[n];t.links.new(q.outputs[0],k.inputs[1]);t.links.new(k.outputs[0],p.inputs['Normal'])
        else:p.inputs['Roughness'].default_value={'print':.85,'wax':.4,'black':.5,'glassy':.08}[n]
        if n in('brass','iron'):p.inputs['Metallic'].default_value=1 if n=='brass' else .8
        if n=='brass':
            x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;x.inputs[7].default_value=(.88,.60,.28,1);t.links.new(t.nodes['Mix'].outputs[2],x.inputs[6]);t.links.new(x.outputs[2],p.inputs['Base Color'])
P3=lambda x,y,z:Vector((x,-z,y))
def lights(lamp=1,candle=1):
    sc=bpy.context.scene
    def pt(p,e,c,r):
        l=bpy.data.lights.new('L','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r;o=bpy.data.objects.new('L',l);o.location=p;sc.collection.objects.link(o);return o
    if lamp:pt(P3(.70,2.6-.555,-.55),75*lamp,(1,.72,.42),.035)
    if candle:pt(P3(1.8-.335+.13,.978,.35-.42),4.5*candle,(1,.58,.24),.012)
    if not sc.world:sc.world=bpy.data.worlds.new('w')
    sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
def cyc(s=64):
    sc=bpy.context.scene;sc.render.engine='CYCLES';c=sc.cycles;c.samples=s;c.use_adaptive_sampling=True;c.max_bounces=8;c.diffuse_bounces=6;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.sample_clamp_indirect=4;c.caustics_reflective=False;c.caustics_refractive=False
