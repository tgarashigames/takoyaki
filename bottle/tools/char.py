import sys,os;sys.path.insert(0,'/tmp/w')
from mh import *
import bpy,re
from mathutils import Vector
OUT=sys.argv[1] if len(sys.argv)>1 else 'casual01'
outfit,hair,shoes,skin=(sys.argv[2:6] if len(sys.argv)>5 else ['male_casualsuit01','short04',None,'young_asian_male'])
if shoes=='-':shoes=None
M,a=pack('base.pack');V=a['positions'].reshape(-1,3).astype('f8').copy()
tm,z=pack('targets.pack')
def tgt(n,w):
    o,c,s=tm['targets'][n];r=slice(o,o+c);i=np.cumsum(z['idx'][r].astype('i8'))
    if tm.get('format')==2 and False:pass
    for k,ax in enumerate('xyz'):
        d=(z[ax+'lo'][r].astype('u2')|(z[ax+'hi'][r].astype('u2')<<8)).astype('i2');np.add.at(V[:,k],i,np.cumsum(d.astype('i4')).astype('i2')*s*w)
I=z['idx'];o,c,s=tm['targets']['macrodetails/asian-male-young'];print('idx',I[o:o+12])
tgt('macrodetails/asian-male-young',1);tgt('macrodetails/universal-male-young-averagemuscle-averageweight',.8);tgt('macrodetails/universal-male-young-averagemuscle-minweight',.2)
print('height',np.ptp(V[:13380],0))
W=[dict() for _ in range(len(V))];names=[b['name'] for b in M['bones']];par={b['name']:b['parent'] for b in M['bones']}
drop=lambda n:re.match(r'(breast|toe|eye\.|jaw|levator|oculi|orbic|oris|risor|special|tempor|tongue)',n)
def up(n):
    while drop(n):n=par[n]
    return n
nm=[up(n) for n in names]
for v in range(len(V)):
    for k in range(a['wOff'][v],a['wOff'][v+1]):
        b=nm[a['wBone'][k]];W[v][b]=W[v].get(b,0)+float(a['wVal'][k])
C=lambda p:Vector((p[0]*.1,-p[2]*.1,p[1]*.1))
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
ground=min(V[:13380,1])
def J(k):return C(V[M['joints'][k]].mean(0)-[0,ground,0])
arm=bpy.data.armatures.new('rig');rig=bpy.data.objects.new('rig',arm);sc.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
for b in M['bones']:
    if drop(b['name']):continue
    e=arm.edit_bones.new(b['name']);e.head=J(b['head']);e.tail=J(b['tail'])
    if (e.tail-e.head).length<1e-4:e.tail=e.head+Vector((0,0,.01))
for b in M['bones']:
    if not drop(b['name']) and b['parent']:arm.edit_bones[b['name']].parent=arm.edit_bones[up(b['parent'])]
bpy.ops.object.mode_set(mode='OBJECT')
def img(f,cs='sRGB'):
    i=bpy.data.images.load(A+'textures/'+f);i.colorspace_settings.name=cs;return i
def material(m,col=None):
    t=bpy.data.materials.new(m['name']);t.use_nodes=True;N=t.node_tree;p=N.nodes['Principled BSDF'];n=N.nodes.new('ShaderNodeTexImage');n.image=img(m['diffuse']);N.links.new(n.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=m['roughness']
    if m['alpha']!='opaque':N.links.new(n.outputs[1],p.inputs['Alpha'])
    if m.get('normal'):
        q=N.nodes.new('ShaderNodeTexImage');q.image=img(m['normal'],'Non-Color');k=N.nodes.new('ShaderNodeNormalMap');N.links.new(q.outputs[0],k.inputs[1]);N.links.new(k.outputs[0],p.inputs['Normal'])
    t.use_backface_culling=not m['doubleSided'];return t
def mesh(name,P,faces,uvs,w,mat):
    me=bpy.data.meshes.new(name);me.from_pydata([C(p-[0,ground,0]) for p in P],[],[f for f in faces]);u=me.uv_layers.new(name='UVMap');u.data.foreach_set('uv',np.array(uvs,'f4').ravel());me.materials.append(mat)
    me.shade_smooth();ob=bpy.data.objects.new(name,me);sc.collection.objects.link(ob);g={}
    for i,d in enumerate(w):
        for b,x in d.items():
            if x>1e-3:
                if b not in g:g[b]=ob.vertex_groups.new(name=b)
                g[b].add([i],x,'REPLACE')
    used=np.zeros(len(P),bool);[used.__setitem__(list(f),True) for f in faces]
    if not used.all():
        import bmesh;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(me);bm.free()
    ob.parent=rig;ob.modifiers.new('a','ARMATURE').object=rig;return ob
cat=json.load(open(A+'catalog.json'));dele=np.zeros(len(V),bool);obs={}
def proxy(f,name,mat=None,cut=True):
    m,q=pack(f);r=q['refs'].reshape(-1,3);w=q['weights'].reshape(-1,3);o=q['offsets'].reshape(-1,3);s=[abs(V[x[0]][k]-V[x[1]][k])/x[2] for k,x in enumerate(m['scale'])]
    P=(V[r]*w[...,None]).sum(1)+o*s;ws=[]
    for i in range(len(P)):
        d={}
        for j in range(3):
            for b,x in W[r[i][j]].items():d[b]=d.get(b,0)+x*max(0,float(w[i][j]))
        t=sum(d.values()) or 1;ws.append({b:x/t for b,x in d.items()})
    F=[];U=[];k=0;uv=q['uvs'].reshape(-1,2)
    for n in q['faceSizes'].tolist():F.append(tuple(q['faceVerts'][k:k+n].tolist()));U+=uv[q['faceUVs'][k:k+n]].tolist();k+=n
    if name=='outfit':
        for d in ws:
            for b in list(d):
                if re.match(r'(wrist|finger|metacarpal)',b):x=d.pop(b);k2='lowerarm02'+b[-2:];d[k2]=d.get(k2,0)+x
    if cut and 'deleteVerts' in q:dele[q['deleteVerts']]=1
    obs[name]=mesh(name,P,F,U,ws,material(mat or m['material']));return obs[name]
g=lambda k,i:next(x for x in cat[k] if x['id']==i)
proxy(g('outfits',outfit)['file'],'outfit')
if shoes:proxy(g('shoes',shoes)['file'],'shoes')
proxy(g('hair',hair)['file'],'hair',cut=False)
proxy('proxies/eyebrows_eyebrow001.pack','brows');proxy('proxies/eyelashes_eyelashes01.pack','lashes')
m=dict(roughness=.15,alpha='mask',doubleSided=False);m['diffuse']='eyes_darkbrown.png';m['name']='eyes';proxy('proxies/eyes_high-poly.pack','eyes',m)
fv=a['faceVerts'].reshape(-1,4);fu=a['faceUVs'].reshape(-1,4);uv=a['uvs'].reshape(-1,2);ok=(fv<13380).all(1)&~dele[fv].any(1)
sm=dict(g('skins',skin)['material']);print(sm)
obs['skin']=mesh('skin',V,[tuple(dict.fromkeys(f.tolist())) if len(set(f))<4 else tuple(f.tolist()) for f in fv[ok]],np.concatenate([uv[u] if len(set(f))==4 else uv[u[:3]] for f,u in zip(fv[ok],fu[ok])]),W,material(sm))
# skin that touches the clothes goes a little under them, so collar and cuffs have a clean edge
from mathutils.bvhtree import BVHTree
for cl in('outfit','shoes'):
    if cl not in obs:continue
    c=obs[cl].data;bv=BVHTree.FromPolygons([v.co[:] for v in c.vertices],[p.vertices[:] for p in c.polygons]);sk=obs['skin'].data;nn=[v.normal.copy() for v in sk.vertices]
    for v,n in zip(sk.vertices,nn):
        q=bv.find_nearest(v.co,.016)
        if q[0] is not None:v.co-=n*.007*min(1,2*(1-q[3]/.016))
print({k:len(o.data.vertices) for k,o in obs.items()},'bones',len(arm.bones))
bpy.ops.wm.save_as_mainfile(filepath=f'/tmp/w/{OUT}.blend')
# preview
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.25,.3,.36,1)
def area(p,t,e,s,c):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=s;l.color=c;o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler()
area((1.8,-2,2.6),(0,0,1.2),90,.8,(1,.86,.7));area((-2,1.5,2),(0,0,1.2),60,1,(.6,.8,1))
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=False;sc.render.resolution_x=360;sc.render.resolution_y=480
for i,(p,t,l) in enumerate([((.9,-3.6,1.2),(0,0,.86),75),((.35,-1.1,1.62),(0,-.05,1.55),90)]):
    cam.location=p;cam.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();cam.data.lens=l;sc.render.filepath=f'/tmp/w/{OUT}_{i}.png';bpy.ops.render.render(write_still=True)
