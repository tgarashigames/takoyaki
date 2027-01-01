"""奥の壁と窓を焼く。x=-190..190、z=0..250 の正面。 python wall.py"""
import bpy, math, random
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; random.seed(4)
def mat(c,r=.7,e=None,s=0,tr=0):
    m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r
    if e: b.inputs['Emission Color'].default_value=(*e,1); b.inputs['Emission Strength'].default_value=s
    if tr:
        t=n.nodes.new('ShaderNodeBsdfTranslucent'); t.inputs[0].default_value=(*c,1); p=n.nodes.new('ShaderNodeBsdfTransparent'); x=n.nodes.new('ShaderNodeMixShader'); x.inputs[0].default_value=.5; y=n.nodes.new('ShaderNodeMixShader'); y.inputs[0].default_value=tr
        n.links.new(b.outputs[0],x.inputs[1]); n.links.new(t.outputs[0],x.inputs[2]); n.links.new(x.outputs[0],y.inputs[1]); n.links.new(p.outputs[0],y.inputs[2]); n.links.new(y.outputs[0],n.nodes['Material Output'].inputs[0])
    return m
def box(c,s,m,bv=.4):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(scale=True,location=False,rotation=False); o.data.materials.append(m)
    if bv: q=o.modifiers.new('b','BEVEL'); q.width=bv; q.segments=2
    return o
wallm=mat((.71,.665,.585),.9); n=wallm.node_tree; nt=n.nodes.new('ShaderNodeTexNoise'); nt.inputs['Scale'].default_value=1.2; nt.inputs['Detail'].default_value=8; bp=n.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.25; bp.inputs['Distance'].default_value=.3; gc=n.nodes.new('ShaderNodeNewGeometry'); n.links.new(gc.outputs['Position'],nt.inputs['Vector']); n.links.new(nt.outputs['Fac'],bp.inputs['Height']); n.links.new(bp.outputs[0],n.nodes['Principled BSDF'].inputs['Normal'])
wood=mat((.30,.185,.10),.45); alu=mat((.62,.62,.60),.35); floor=mat((.50,.46,.29),.7)
X0,X1,Z0,Z1=-150,110,6,186
box(((-400+X0)/2,3,125),(400+X0,6,250),wallm,0); box(((400+X1)/2,3,125),(400-X1,6,250),wallm,0); box(((X0+X1)/2,3,(Z1+250)/2),(X1-X0,6,250-Z1),wallm,0); box(((X0+X1)/2,3,Z0/2),(X1-X0,6,Z0),wood)
for x in (X0,X1): box((x,-1,(Z0+Z1)/2),(5,8,Z1-Z0+5),wood)
box(((X0+X1)/2,-1,Z1),(X1-X0+5,8,5),wood); box((0,-.8,247),(800,3,4),wood); box((-275,-.8,4),(250,2,8),wood); box((255,-.8,4),(290,2,8),wood)
for a,b,y in ((X0+2,-18,6),(-23,X1-2,9)):
    for x in (a+2.5,b-2.5): box((x,y,(Z0+Z1)/2),(5,3,Z1-Z0-4),alu)
    for z in (Z0+4,Z1-4): box(((a+b)/2,y,z),(b-a,3,6),alu)
# 外：ぼけた庭と空
for i,(z0,z1,c,s) in enumerate(((0,70,(.42,.55,.34),3.2),(70,120,(.66,.78,.62),6),(120,420,(.86,.93,1.),10.5))): box((-20,260+i,(z0+z1)/2),(900,1,z1-z0),mat((0,0,0),1,c,s),0)
for i in range(26): 
    bpy.ops.mesh.primitive_uv_sphere_add(radius=random.uniform(14,40),location=(random.uniform(-330,260),random.uniform(180,240),random.uniform(20,105))); g=random.uniform(.6,1.2); bpy.context.object.data.materials.append(mat((.1*g,.2*g,.06*g),.9,(.42*g,.60*g,.30*g),1.9))
# カーテン
def curtain(x0,x1,m,y,amp,n,z0,z1,ph=0):
    V=[];Fc=[];NX=n*14
    for j in range(24):
        for i in range(NX+1):
            u=i/NX; z=z1+(z0-z1)*j/23; w=amp*(.55+.45*j/23); V.append((x0+(x1-x0)*u+1.2*math.sin(u*n*6.28*.5+j*.11+ph),y+w*math.sin(u*n*6.283+ph+.5*math.sin(j*.17+u*5))+.4*math.sin(u*41+j*.3),z))
    for j in range(23):
        for i in range(NX): a=j*(NX+1)+i; Fc.append((a,a+1,a+NX+2,a+NX+1))
    me=bpy.data.meshes.new('c'); me.from_pydata(V,[],Fc); me.shade_smooth(); o=bpy.data.objects.new('c',me); S.collection.objects.link(o); me.materials.append(m)
lace=mat((.93,.94,.93),.9,tr=.34); dr=mat((.47,.52,.50),.95,tr=.02)
curtain(-150,-92,lace,-6,3.0,9,3,190); curtain(74,112,lace,-6,3.0,7,3,190,1); curtain(-188,-136,dr,-13,4.2,6,2,194); curtain(98,146,dr,-13,4.2,6,2,194,2)
box((-20,-10,197),(350,3,3),wood)
# 低い棚と小物
box((172,-22,24),(60,36,48),mat((.36,.225,.125),.5),1); box((172,-41,34),(52,1.5,16),mat((.40,.25,.14),.5)); box((172,-41,14),(52,1.5,16),mat((.40,.25,.14),.5))
box((158,-24,54),(16,12,12),mat((.80,.78,.72),.5),2); bpy.ops.mesh.primitive_cylinder_add(radius=7,depth=13,location=(182,-24,54)); bpy.context.object.data.materials.append(mat((.55,.30,.20),.7))
for i in range(22):
    a=random.uniform(0,6.28); t=random.uniform(.25,1.0); bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(182+12*t*math.cos(a),-24+12*t*math.sin(a),64+20*(1-t)+random.uniform(0,8)),rotation=(random.uniform(-.8,.8),random.uniform(-.8,.8),a)); o=bpy.context.object; o.scale=(6,3,.6); o.data.materials.append(mat((.13,.27,.10),.5))
box((0,-200,-1),(800,420,2),floor,0); box((0,-420,125),(800,4,250),mat((.6,.56,.5)),0); box((0,-200,252),(800,420,2),mat((.62,.55,.44)),0)
for x in (-270,270): box((x,-200,125),(4,420,250),wallm,0)
bpy.ops.object.light_add(type='AREA',location=(-20,40,110)); l=bpy.context.object; l.data.size=250; l.data.size_y=170; l.data.shape='RECTANGLE'; l.data.energy=900000; l.data.color=(.86,.93,1); l.rotation_euler=(-math.pi/2,0,0); l.visible_camera=False
bpy.ops.object.light_add(type='AREA',location=(0,-300,230)); l=bpy.context.object; l.data.size=300; l.data.energy=260000; l.data.color=(1,.9,.78); l.rotation_euler=(math.radians(35),0,0); l.visible_camera=False
c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; c.type='ORTHO'; c.ortho_scale=380; co.location=(0,-300,125); co.rotation_euler=(math.pi/2,0,0); c.clip_end=2000
S.render.engine='CYCLES'; S.cycles.samples=72; S.cycles.use_denoising=True; S.cycles.max_bounces=5; S.cycles.transparent_max_bounces=8; S.render.resolution_x=760; S.render.resolution_y=500; S.view_settings.view_transform='AgX'; S.view_settings.exposure=-1.2
S.render.image_settings.file_format='PNG'; S.render.filepath='/tmp/wall.png'; bpy.ops.render.render(write_still=True)
