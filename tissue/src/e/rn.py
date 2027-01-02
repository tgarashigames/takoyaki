import bpy,numpy as np,os,mh,math
from mathutils import Vector
TX=mh.A+'textures/'
def reset(samples=48,transparent=True):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.samples=samples;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.use_adaptive_sampling=True;c.adaptive_threshold=.03
    c.max_bounces=6;c.transparent_max_bounces=24;c.caustics_reflective=c.caustics_refractive=False;s.render.film_transparent=transparent;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.15
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.use_persistent_data=True;return s
def nd(t,k,**kw):
    n=t.nodes.new(k)
    for a,v in kw.items():setattr(n,a,v)
    return n
def img(t,f,data=False):
    n=nd(t,'ShaderNodeTexImage');n.image=bpy.data.images.load(f,check_existing=True)
    if data:n.image.colorspace_settings.name='Non-Color'
    return n
def mat(name,kind,tex=None,nrm=None,tint=None,rough=.8,val=1,sat=1):
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree;L=t.links.new;p=[n for n in t.nodes if n.type=='BSDF_PRINCIPLED'][0];I=p.inputs;I['Roughness'].default_value=rough;nin=None
    if tex:
        i=img(t,TX+tex);c=i.outputs['Color']
        if val!=1 or sat!=1:
            h=nd(t,'ShaderNodeHueSaturation');h.inputs['Value'].default_value=val;h.inputs['Saturation'].default_value=sat;L(c,h.inputs['Color']);c=h.outputs[0]
        if tint:
            x=nd(t,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');x.inputs[0].default_value=1;L(c,x.inputs[6]);x.inputs[7].default_value=(*tint,1);c=x.outputs[2]
        L(c,I['Base Color'])
        if kind in('hair','brow','cloth','eye'):
            a=i.outputs['Alpha']
            if kind=='hair':
                r=nd(t,'ShaderNodeMapRange');r.inputs[1].default_value=.15;r.inputs[2].default_value=.7;L(a,r.inputs[0]);a=r.outputs[0]
            L(a,I['Alpha'])
    if nrm and os.path.exists(TX+nrm):
        i2=img(t,TX+nrm,True);q=nd(t,'ShaderNodeNormalMap');q.inputs[0].default_value=.8;L(i2.outputs[0],q.inputs[1]);nin=q.outputs[0]
    def bump(src,st,dist,prev):
        b=nd(t,'ShaderNodeBump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=dist;L(src,b.inputs['Height']);
        if prev:L(prev,b.inputs['Normal'])
        return b.outputs[0]
    if kind=='skin':
        I['Subsurface Weight'].default_value=.18;I['Subsurface Radius'].default_value=(1,.35,.2);I['Subsurface Scale'].default_value=.008;I['Roughness'].default_value=.48;I['Specular IOR Level'].default_value=.42
        g=nd(t,'ShaderNodeRGBToBW');L(i.outputs[0],g.inputs[0]);nin=bump(g.outputs[0],.25,.002,None);z=nd(t,'ShaderNodeTexNoise');z.inputs['Scale'].default_value=900;tc=nd(t,'ShaderNodeTexCoord');L(tc.outputs['Object'],z.inputs['Vector']);nin=bump(z.outputs[0],.12,.0006,nin)
    if kind=='cloth':
        z=nd(t,'ShaderNodeTexNoise');z.inputs['Scale'].default_value=9;z.inputs['Detail'].default_value=3;z.inputs['Distortion'].default_value=.8;tc=nd(t,'ShaderNodeTexCoord');L(tc.outputs['Object'],z.inputs['Vector']);nin=bump(z.outputs[0],.35,.02,nin)
        z=nd(t,'ShaderNodeTexNoise');z.inputs['Scale'].default_value=500;L(tc.outputs['Object'],z.inputs['Vector']);nin=bump(z.outputs[0],.3,.001,nin);I['Sheen Weight'].default_value=.25;I['Sheen Roughness'].default_value=.5
    if kind=='hair':
        g=nd(t,'ShaderNodeRGBToBW');L(i.outputs[0],g.inputs[0]);nin=bump(g.outputs[0],.5,.003,nin);I['Roughness'].default_value=.55;I['Specular IOR Level'].default_value=.12
    if kind=='eye':I['Roughness'].default_value=.05;I['Coat Weight'].default_value=.6
    if nin:L(nin,I['Normal'])
    return m
def mesh(name,q,F,U,uv,m,sub=0,solid=0):
    me=bpy.data.meshes.new(name);V=np.c_[q[:,0],-q[:,2],q[:,1]];me.from_pydata(V.tolist(),[],[tuple(int(i) for i in f) for f in F]);l=me.uv_layers.new();ix=np.concatenate([u for u in U]).astype(int)
    if len(ix)==len(l.data):l.data.foreach_set('uv',uv[ix].astype('f').ravel())
    else:print('uv mismatch',name,len(ix),len(l.data))
    me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(m);ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob)
    if solid:x=ob.modifiers.new('o','SOLIDIFY');x.thickness=solid;x.offset=1
    if sub:x=ob.modifiers.new('s','SUBSURF');x.levels=x.render_levels=sub
    return ob
MC={}
def person(o,pose,face):
    R,P,G=mh.build(o,pose,face);obs=[]
    for n,(q,F,U,uv,meta) in R.items():
        tn=o.get('tint',{}).get(n,{});mt=meta.get('material',{});tex=mt.get('diffuse');key=(o['id'],n)
        if key not in MC:
            if n=='body':m=mat(n,'skin','skin_'+o['skin']+'.jpg',val=o.get('skval',1),sat=o.get('sksat',.9))
            elif 'eyes_' in n:m=mat(n,'eye','eyes_'+o.get('eye','blackbrown')+'.png')
            elif 'eyebrow' in n or 'eyelash' in n:m=mat(n,'brow',n+'.png',tint=(.25,.2,.18))
            elif 'teeth' in n or 'tongue' in n:m=mat(n,'teeth',n+('.png' if 'teeth' in n else '.jpg'),rough=.3)
            else:
                k='hair' if 'hair' in n else 'cloth'
                if tn.get('dye') or tn.get('solid'):tex=tex.replace('.','_dye.' if tn.get('dye') else '_solid.')
                m=mat(n,'shoe' if 'shoes' in n else k,tex,nrm=mt.get('normal'),tint=tn.get('c'),rough=.4 if 'shoes' in n else .85,val=tn.get('val',1),sat=tn.get('sat',1))
            MC[key]=m
        obs.append(mesh(n,q,F,U,uv,MC[key],sub=1 if n=='body' or 'outfit' in n or 'eyes_' in n else 0))
    return obs,P
def clear(obs):
    for b in obs:me=b.data;bpy.data.objects.remove(b);bpy.data.meshes.remove(me)
def light(loc,target,size,power,col):
    l=bpy.data.lights.new('a','AREA');l.size=size;l.energy=power;l.color=col;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);return o
def lights():
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;bg=[n for n in w.node_tree.nodes if n.type=='BACKGROUND'][0];bg.inputs[0].default_value=(.74,.82,.95,1);bg.inputs[1].default_value=.42
    light((-4.5,-3.2,4.5),(0,0,1),3,520,(1,.95,.87));light((4,-4,2.2),(0,0,1),4,90,(.85,.92,1));light((2.5,3.5,3.5),(0,0,1.2),2,260,(1,.97,.92));light((0,-2.5,.05),(0,0,1.2),2.4,16,(1,.9,.78))
EL=math.radians(14)
def cam(cx,cy,w,h,px):
    """正面の、少し上から。w×h[m] を 1m=px で写す。cy は体に沿った高さ"""
    s=bpy.context.scene
    if not s.camera:c=bpy.data.cameras.new('c');c.type='ORTHO';o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);s.camera=o
    o=s.camera;o.data.ortho_scale=max(w,h);o.location=(cx,-12*math.cos(EL),cy+12*math.sin(EL));o.rotation_euler=(math.pi/2-EL,0,0);s.render.resolution_x=round(w*px);s.render.resolution_y=round(h*px)
def shoot(f):bpy.context.scene.render.filepath=f;bpy.ops.render.render(write_still=True)

def ys(p):return p[1]*math.cos(EL)-p[2]*math.sin(EL)
