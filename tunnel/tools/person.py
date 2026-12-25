# the one who mimics: body from MakeHuman (CC0), long coat and scarf made here, a few faces as morphs
import sys,re;sys.path.insert(0,'/tmp/w')
from mh import *
import bpy,bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
M,a=pack('base.pack');V=a['positions'].reshape(-1,3).astype('f8').copy();tm,z=pack('targets.pack')
def tgt(V,n,w):
    o,c,s=tm['targets'][n];r=slice(o,o+c);i=np.cumsum(z['idx'][r].astype('i8'))
    for k,ax in enumerate('xyz'):
        d=(z[ax+'lo'][r].astype('u2')|(z[ax+'hi'][r].astype('u2')<<8)).astype('i2');np.add.at(V[:,k],i,np.cumsum(d.astype('i4')).astype('i2')*s*w)
tgt(V,'macrodetails/asian-female-young',1);tgt(V,'macrodetails/universal-female-young-averagemuscle-averageweight',.5);tgt(V,'macrodetails/universal-female-young-averagemuscle-minweight',.5)
E='expression/units/asian/';SK={}
for n,l in dict(blink=[('eye-left-closure',1),('eye-right-closure',1)],wide=[('eye-left-opened-up',1),('eye-right-opened-up',1),('eyebrows-left-up',.7),('eyebrows-right-up',.7),('eyebrows-left-inner-up',.6),('eyebrows-right-inner-up',.6)],mouth=[('mouth-open',.45),('mouth-parling',.3)]).items():
    q=V.copy();[tgt(q,E+t,w) for t,w in l];SK[n]=q
names=[b['name'] for b in M['bones']];par={b['name']:b['parent'] for b in M['bones']}
drop=lambda n:re.match(r'(breast|toe|jaw|levator|oculi|orbic|oris|risor|special|tempor|tongue)',n)
def up(n):
    while drop(n):n=par[n]
    return n
nm=[up(n) for n in names];W=[dict() for _ in V]
for v in range(len(V)):
    for k in range(a['wOff'][v],a['wOff'][v+1]):
        b=nm[a['wBone'][k]];W[v][b]=W[v].get(b,0)+float(a['wVal'][k])
ground=V[:13380,1].min();C=lambda p:Vector((p[0]*.106,-p[2]*.106,(p[1]-ground)*.106));J=lambda k:C(V[M['joints'][k]].mean(0))
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
arm=bpy.data.armatures.new('rig');rig=bpy.data.objects.new('rig',arm);sc.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
for b in M['bones']:
    if drop(b['name']):continue
    e=arm.edit_bones.new(b['name']);e.head=J(b['head']);e.tail=J(b['tail'])
    if (e.tail-e.head).length<1e-4:e.tail=e.head+Vector((0,0,.01))
for b in M['bones']:
    if not drop(b['name']) and b['parent']:arm.edit_bones[b['name']].parent=arm.edit_bones[up(b['parent'])]
bpy.ops.object.mode_set(mode='OBJECT')
obs={}
def mesh(name,P,F,U,w,keys=None,ready=False):
    P=[p if ready else C(p) for p in P];used=sorted({i for f in F for i in f});mp={o:n for n,o in enumerate(used)}
    me=bpy.data.meshes.new(name);me.from_pydata([P[i] for i in used],[],[[mp[i] for i in f] for f in F]);me.uv_layers.new(name='UVMap').data.foreach_set('uv',np.array(U,'f4').ravel());me.shade_smooth()
    ob=bpy.data.objects.new(name,me);sc.collection.objects.link(ob);me.materials.append(bpy.data.materials.new(name));g={}
    for i in used:
        for b,x in w[i].items():
            if x>1e-3:
                if b not in g:g[b]=ob.vertex_groups.new(name=b)
                g[b].add([mp[i]],x,'REPLACE')
    if keys:
        ob.shape_key_add(name='Basis')
        for k,Q in keys.items():
            s=ob.shape_key_add(name=k);[setattr(s.data[mp[i]],'co',C(Q[i])) for i in used]
    
    if keys:
        for k in list(ob.data.shape_keys.key_blocks)[1:]:k.value=0
    ob.parent=rig;ob.modifiers.new('a','ARMATURE').object=rig;obs[name]=ob;return ob
cat=json.load(open(A+'catalog.json'));dele=np.zeros(len(V),bool)
def proxy(f,name,cut=True,keys=False):
    m,q=pack(f);r=q['refs'].reshape(-1,3);w=q['weights'].reshape(-1,3);o=q['offsets'].reshape(-1,3)
    def fit(V):
        s=[abs(V[x[0]][k]-V[x[1]][k])/x[2] for k,x in enumerate(m['scale'])] if m.get('scale') else [1,1,1];return (V[r]*w[...,None]).sum(1)+o*s
    ws=[]
    for i in range(len(r)):
        d={}
        for j in range(3):
            for b,x in W[r[i][j]].items():d[b]=d.get(b,0)+x*max(0,float(w[i][j]))
        t=sum(d.values()) or 1;d={b:x/t for b,x in d.items()}
        if name=='outfit':
            for b in list(d):
                if re.match(r'(wrist|finger|metacarpal)',b):x=d.pop(b);k='lowerarm02'+b[-2:];d[k]=d.get(k,0)+x
        ws.append(d)
    F=[];U=[];k=0;uv=q['uvs'].reshape(-1,2)
    for n in q['faceSizes'].tolist():F.append(tuple(q['faceVerts'][k:k+n].tolist()));U+=uv[q['faceUVs'][k:k+n]].tolist();k+=n
    if cut and 'deleteVerts' in q:dele[q['deleteVerts']]=1
    return mesh(name,fit(V),F,U,ws,{k:fit(v) for k,v in SK.items()} if keys else None)
g=lambda k,i:next(x for x in cat[k] if x['id']==i)['file']
proxy(g('outfits','toigo_female_double-breasted_suit'),'outfit');proxy(g('shoes','shoes03'),'shoes');proxy(g('hair','bob02'),'hair',False)
proxy('proxies/eyebrows_eyebrow001.pack','brows',keys=True);proxy('proxies/eyelashes_eyelashes01.pack','lashes',keys=True);proxy('proxies/eyes_high-poly.pack','eyes')
fv=a['faceVerts'].reshape(-1,4);fu=a['faceUVs'].reshape(-1,4);uv=a['uvs'].reshape(-1,2);ok=(fv<13380).all(1)&~dele[fv].any(1)
F=[];U=[]
for f,u in zip(fv[ok],fu[ok]):
    n=4 if len(set(f))==4 else 3;F.append(tuple(f[:n].tolist()));U+=uv[u[:n]].tolist()
mesh('skin',V,F,U,W,SK)
c=obs['outfit'].data;bv=BVHTree.FromPolygons([v.co[:] for v in c.vertices],[p.vertices[:] for p in c.polygons]);s=obs['skin'].data;ks=s.shape_keys.key_blocks
for v,n in zip(s.vertices,[v.normal.copy() for v in s.vertices]):
    q=bv.find_nearest(v.co,.016)
    if q[0] is not None:
        d=n*.007*min(1,2*(1-q[3]/.016));v.co-=d
        for k in ks:k.data[v.index].co-=d
# coat skirt: a shell that hangs from the waist round both legs, open a little at the front
hip=J('l-upperleg') if 'l-upperleg' in M['joints'] else rig.data.bones['upperleg01.L'].head_local;zt=hip.z+.20;zb=.40;NA=56;NZ=16
vs=[v.co for v in c.vertices];P=[];Fc=[];Uc=[];w=[]
def ring(z):
    pts=[p for p in vs if abs(p.z-z)<.035];cy=(max(p.y for p in pts)+min(p.y for p in pts))/2;return pts,cy
top,cy=ring(zt-.02);rx=max(abs(p.x) for p in top if abs(p.x)<.3);ry=(max(p.y for p in top)-min(p.y for p in top))/2
R=[]
for j in range(NZ+1):
    zz=zt+(zb-zt)*j/NZ;q=[p for p in vs if abs(p.z-zz)<.03 and abs(p.x)<.24] if zz>hip.z-.10 else []
    R.append((max([abs(p.x) for p in q]+[0]),(max(p.y for p in q)-min(p.y for p in q))/2 if q else 0))
for j in range(1,NZ+1):R[j]=(max(R[j][0],R[j-1][0]+.004),max(R[j][1],R[j-1][1]+.004))
rx,ry=R[0]
for j in range(NZ+1):
    t=j/NZ;zz=zt+(zb-zt)*t
    for i in range(NA+1):
        an=-np.pi/2-.10+(2*np.pi+.16)*i/NA;fl=1+.06*t;fold=1+.045*t*np.sin(an*9+1.3)+.02*t*np.sin(an*17)
        ov=.014*max(0,(i-(NA-6))/6)
        x=np.cos(an)*(R[j][0]+.012)*fl*fold;y=cy+np.sin(an)*(R[j][1]+.016)*(fl+.05*t)*fold-ov
        P.append(Vector((x,y,zz)));sd=np.clip(x/.09,-1,1);leg=min(.62,.1+.75*t)
        lw,rw=leg*(.5+.5*sd),leg*(.5-.5*sd);kn=max(0,(t-.72)/.28)*.25
        w.append({'root':1-leg,'upperleg01.L':lw*(1-kn),'upperleg01.R':rw*(1-kn),'lowerleg01.L':lw*kn,'lowerleg01.R':rw*kn})
for j in range(NZ):
    for i in range(NA):
        q=j*(NA+1)+i;Fc.append((q,q+NA+1,q+NA+2,q+1));Uc+=[(i/NA*1.2,-j/NZ*.7),(i/NA*1.2,-(j+1)/NZ*.7),((i+1)/NA*1.2,-(j+1)/NZ*.7),((i+1)/NA*1.2,-j/NZ*.7)]
mesh('skirt',P,Fc,Uc,w,ready=True)
# scarf: wound twice, one end hanging
nk=rig.data.bones['neck01'].head_local;hd=rig.data.bones['head'].head_local;P=[];Fc=[];Uc=[];w=[];rng=np.random.default_rng(3)
def sweep(path,wd,th,wf):
    b0=len(P);n=len(path);S=14
    for i,p in enumerate(path):
        t=(path[min(i+1,n-1)]-path[max(i-1,0)]).normalized();o=Vector((p.x-nk.x,p.y-nk.y,0));o=o.normalized() if o.length>1e-4 else Vector((0,-1,0));o=(o-t*o.dot(t)).normalized();u=t.cross(o)
        for s in range(S):
            an=2*np.pi*s/S;ww,hh=wd(i/(n-1)),th(i/(n-1));r=1+.10*np.sin(3*an+i*.5)+.06*np.sin(i*1.3+s)
            P.append(p+u*np.cos(an)*ww*r+o*np.sin(an)*hh*r);w.append(wf(i/(n-1),P[-1]))
    for i in range(n-1):
        for s in range(S):
            q=[b0+i*S+s,b0+(i+1)*S+s,b0+(i+1)*S+(s+1)%S,b0+i*S+(s+1)%S];Fc.append(tuple(q));Uc.extend([(i/n*2.2,s/S*.22),((i+1)/n*2.2,s/S*.22),((i+1)/n*2.2,(s+1)/S*.22),(i/n*2.2,(s+1)/S*.22)])
    for e in(0,n-1):Fc.append(tuple(b0+e*S+s for s in(range(S) if e else reversed(range(S)))));Uc.extend([(0,0)]*S)
base=nk+Vector((0,-.012,-.028));path=[]
for i in range(76):
    t=i/75;an=t*4*np.pi+.6;rr=.088+.020*(1-t)+.006*np.sin(an*3);path.append(base+Vector((np.cos(an)*rr*1.05,np.sin(an)*rr*1.0-.012,.004+.050*t+.010*np.sin(an+1))))
wn=lambda t,p:{'neck01':.45,'spine01':.55} if p.z<base.z+.05 else {'neck01':.7,'neck02':.3}
sweep(path,lambda t:.038,lambda t:.022,wn)
ch=min(p.y for p in vs if abs(p.x)<.1 and abs(p.z-(nk.z-.22))<.05);path=[Vector((.050+.02*np.sin(i*.25),mix,base.z+.03-.40*i/20)) for i in range(21) for mix in [min(ch-.018,-.0)+(.0 if i>4 else (4-i)*.006)]]
bn=[b.name for b in rig.data.bones if b.name.startswith('spine')]
sweep(path,lambda t:.052+.012*t,lambda t:.012,lambda t,p:{'spine01':max(0,1-t*1.6),'spine02':min(1,t*1.6)*(1-max(0,t-.6)),'spine03':min(1,t*1.6)*max(0,t-.6)})
mesh('scarf',P,Fc,Uc,w,ready=True)
P=[];Fc=[];Uc=[];w=[];n=48
for i in range(n):
    an=2*np.pi*i/n
    for dx,dz in((.013,-.026),(.024,-.024),(.026,0),(.024,.024),(.013,.026)):P.append(Vector((np.cos(an)*(rx+dx),cy+np.sin(an)*(ry+dx+.004),zt+dz)));w.append({'root':1})
for i in range(n):
    for k in range(4):a0=i*5+k;b0=((i+1)%n)*5+k;Fc.append((a0,b0,b0+1,a0+1));Uc+=[(i/n*6,k/4*.3),((i+1)/n*6,k/4*.3),((i+1)/n*6,(k+1)/4*.3),(i/n*6,(k+1)/4*.3)]
b0=len(P)
for y,sz in((-.032,.034),(-.040,.030)):
    for x,zz in((-1,-1),(1,-1),(1,1),(-1,1)):P.append(Vector((x*sz,cy-ry+y,zt+zz*sz)));w.append({'root':1})
Fc+=[(b0+4,b0+5,b0+6,b0+7)]+[(b0+i,b0+(i+1)%4,b0+4+(i+1)%4,b0+4+i) for i in range(4)];Uc+=[(0,0),(.1,0),(.1,.1),(0,.1)]*5
mesh('belt',P,Fc,Uc,w,ready=True)
print({k:(len(o.data.vertices),len(o.data.polygons)) for k,o in obs.items()},'h',max(v.co.z for v in obs['hair'].data.vertices),'spines',[(b.name,round(b.head_local.z,2)) for b in rig.data.bones if 'spine' in b.name or 'neck' in b.name or b.name in('root','head','eye.L')],'hip',hip)
# look
def mat(n,img=None,col=(1,1,1),r=.8,al=False):
    t=obs[n].data.materials[0];t.use_nodes=True;N=t.node_tree;p=N.nodes['Principled BSDF'];p.inputs['Roughness'].default_value=r;p.inputs['Base Color'].default_value=(*col,1)
    if img:
        i=N.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(A+'textures/'+img);x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;x.inputs[7].default_value=(*col,1);N.links.new(i.outputs[0],x.inputs[6]);N.links.new(x.outputs[2],p.inputs['Base Color'])
        if al:N.links.new(i.outputs[1],p.inputs['Alpha'])
mat('skin','skin_young_asian_female.jpg',r=.5);mat('hair','hair_bob02.png',(.05,.04,.04),.5,True);mat('brows','eyebrows_eyebrow001.png',(.3,.25,.25),.8,True);mat('lashes','eyelashes_eyelashes01.png',(1,1,1),.8,True);mat('eyes','eyes_darkbrown.png',r=.1,al=True)
mat('outfit','outfit_toigo_female_double-breasted_suit.jpg',(.55,.6,.7));mat('shoes','outfit_shoes03.jpg');mat('skirt',None,(.03,.035,.045));mat('belt',None,(.02,.018,.018),.4);mat('scarf',None,(.28,.02,.03))
bpy.ops.wm.save_as_mainfile(filepath='/tmp/w/person.blend')
w_=bpy.data.worlds.new('w');sc.world=w_;w_.use_nodes=True;w_.node_tree.nodes['Background'].inputs[0].default_value=(.4,.45,.5,1)
l=bpy.data.lights.new('l','AREA');l.energy=60;l.size=1;o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=(.6,-1.2,2.8);o.rotation_euler=(Vector((0,0,1.2))-o.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;sc.render.engine='CYCLES';sc.cycles.samples=16;sc.render.resolution_x=360;sc.render.resolution_y=480
for i,(p,t,ln) in enumerate([((.5,-3.6,1.2),(0,0,.82),75),((.15,-1.1,1.5),(0,-.05,1.45),90)]):
    cam.location=p;cam.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();cam.data.lens=ln;sc.render.filepath=f'/tmp/w/person_{i}.png';bpy.ops.render.render(write_still=True)
