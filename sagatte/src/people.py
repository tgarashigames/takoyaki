"""海に下がる人たちを1人ずつ描く（Blender の bpy 5.x）。 python people.py <ara3d-data/package/assets/> <出力フォルダ> [名前,名前|all] [試し描きの倍率]
体・服・髪は MakeHuman 由来の CC0 データ（npm の ara3d-data）。1人につき、全身の絵1枚と、顔まわりの絵6枚
（0笑う 1話す 2大きく話す 3あごを上げる 4あごを上げて話す 5目をとじる）。カメラは全員同じで、1m = PPM px"""
import sys,json,gzip,re,math,os,numpy as np,bpy
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
A,OUT=sys.argv[1],sys.argv[2];PPM=520;K=float(sys.argv[4]) if len(sys.argv)>4 else 1
def pack(f):
    b=gzip.decompress(open(A+f,'rb').read());n=int.from_bytes(b[4:8],'little');h=json.loads(b[8:8+n]);o=8+n;o+=(-o)%4
    T={'Uint32Array':'<u4','Uint16Array':'<u2','Uint8Array':'u1','Float32Array':'<f4','Int16Array':'<i2','Int8Array':'i1','Int32Array':'<i4'}
    return h['meta'],{a['name']:np.frombuffer(b,T[a['type']],a['length'],o+a['offset']) for a in h['arrays']}
# 名前: 性別, 年(0若い〜1年配), 身長m, 体重(-1〜1), 服, 服の色(None=そのまま), 髪, 髪の色, 肌, 顔の乱数, 手, 小物
P={
'bucho':('m',.75,1.66,.6,'toigo_male_double-breasted_suit',None,'short02','#4a4846','old_asian_male',3,'side',''),
'shunin':('m',.35,1.72,.1,'male_elegantsuit01',None,'short04','#2a211b','middleage_asian_male',8,'side',''),
'shinjin':('m',0,1.76,-.3,'male_casualsuit01',None,'short01','#33261d','young_asian_male',5,'peace',''),
'keiri':('f',.35,1.57,0,'female_elegantsuit01',None,'toigo_curled_under_bob','#3a2a21','middleage_asian_female',2,'front',''),
'otto':('m',.9,1.64,0,'male_casualsuit05',None,'short02','#8d8984','old_asian_male',11,'side','fedora01'),
'tsuma':('f',.9,1.52,.2,'aethelraed_flapper_dress',None,'toigo_inverted_bob','#8f8a84','old_asian_female',7,'front',''),
'oneesan':('f',0,1.60,-.2,'toigo_dress_with_tiered_skirt',None,'toigo_blunt_bob_with_bangs','#3b2619','young_asian_female',4,'peace',''),
'tencho':('m',.45,1.74,.7,'male_worksuit01',None,'short04','#241c17','middleage_asian_male',13,'side',''),
'furo':('f',.55,1.55,0,'mindfront_kimono',None,'rehmanpolanski_hair_bun_brown','#2c211b','middleage_asian_female',9,'front',''),
'tshirt':('m',.1,1.70,.3,'male_casualsuit06',None,'short01','#4a3222','young_asian_male',17,'peace',''),
}
cat=json.load(open(A+'catalog.json'));g=lambda k,i:next(x for x in cat[k] if x['id']==i)
M,a=pack('base.pack');TM,Z=pack('targets.pack');BASE=a['positions'].reshape(-1,3).astype('f8')
def delta(n):
    D=np.zeros_like(BASE);o,c,s=TM['targets'][n];r=slice(o,o+c);i=np.cumsum(Z['idx'][r].astype('i8'))
    for k,ax in enumerate('xyz'):
        d=(Z[ax+'lo'][r].astype('u2')|(Z[ax+'hi'][r].astype('u2')<<8)).astype('i2');np.add.at(D[:,k],i,np.cumsum(d.astype('i4')).astype('i2')*s)
    return D
names=[b['name'] for b in M['bones']];par={b['name']:b['parent'] for b in M['bones']}
drop=lambda n:re.match(r'(breast|toe|eye\.|levator|oculi|orbic|oris|risor|special|tempor|tongue)',n)
def up(n):
    while drop(n):n=par[n]
    return n
nm=[up(n) for n in names];W=[dict() for _ in range(len(BASE))]
for v in range(len(BASE)):
    for k in range(a['wOff'][v],a['wOff'][v+1]):b=nm[a['wBone'][k]];W[v][b]=W[v].get(b,0)+float(a['wVal'][k])
U='expression/units/asian/'
def both(n,w):return[(n.replace('@',s),w) for s in('left','right')]
SMILE=[(U+'mouth-corner-puller',.9),(U+'mouth-retraction',.3),('cheek/l-cheek-trans-up',.4),('cheek/r-cheek-trans-up',.4)]+[('mouth/mouth-scale-horiz-incr',.55),('mouth/mouth-dimples-in',.5),('mouth/mouth-angles-up',.35)]+both(U+'eye-@-opened-up',.18)
WORRY=both(U+'eyebrows-@-inner-up',.75)
EX=[SMILE,
 SMILE+[(U+'mouth-open',.38),(U+'mouth-part-later',.25)],
 SMILE+[(U+'mouth-open',.72)],
 SMILE+WORRY+[(U+'mouth-compression',.25)],
 SMILE+WORRY+[(U+'mouth-open',.5)],
 [(U+'mouth-corner-puller',.5),(U+'mouth-compression',.4)]+both(U+'eye-@-closure',1)]
SK={'old_asian_male':(.78,1.0,.507),'middleage_asian_male':(1.15,.78,.5),'young_asian_male':(1.12,.8,.5),'old_asian_female':(.85,.95,.5),'middleage_asian_female':(1.2,.8,.5),'young_asian_female':(1.15,.8,.5)}   # 肌の色の調整: 鮮やかさ 明るさ 色み
def build(name):
    sex,age,H,wt,outfit,ocol,hair,hcol,skin,seed,hands,extra=P[name];rng=np.random.default_rng(seed);V=BASE.copy();s='male' if sex=='m' else 'female'
    def tgt(n,w):
        if w>0:V[:]+=delta(n)*w
    for y,w in(('young',1-age),('old',age)):
        tgt(f'macrodetails/asian-{s}-{y}',w);tgt(f'macrodetails/universal-{s}-{y}-averagemuscle-averageweight',w*(1-abs(wt)));tgt(f'macrodetails/universal-{s}-{y}-averagemuscle-{"max" if wt>0 else "min"}weight',w*abs(wt))
    def pm(p,q,w):tgt(p if w>0 else q,abs(w))
    for x in('head/head-fat','head/head-scale-horiz','head/head-scale-vert','chin/chin-width','chin/chin-height','chin/chin-prominent','nose/nose-scale-horiz','nose/nose-scale-vert','nose/nose-width1','nose/nose-width3','mouth/mouth-scale-horiz'):
        if x+'-incr' in TM['targets']:pm(x+'-incr',x+'-decr',float(rng.normal(0,.28)))
    w=[float(rng.normal(0,.3)) for _ in range(4)]
    for d in 'lr':
        pm(f'eyes/{d}-eye-height2-incr',f'eyes/{d}-eye-height2-decr',w[0]);pm(f'cheek/{d}-cheek-volume-incr',f'cheek/{d}-cheek-volume-decr',w[1]);pm(f'cheek/{d}-cheek-bones-incr',f'cheek/{d}-cheek-bones-decr',w[2]);pm(f'eyes/{d}-eye-trans-out',f'eyes/{d}-eye-trans-in',w[3]*.6)
        tgt(f'eyes/{d}-eye-bag-incr',age*.5)
    V*=H*10/np.ptp(V[:13380,1]);ground=V[:13380,1].min();V[:,1]-=ground;C=lambda p:Vector((p[0]*.1,-p[2]*.1,p[1]*.1))
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
    J=lambda k:C(V[M['joints'][k]].mean(0))
    arm=bpy.data.armatures.new('rig');rig=bpy.data.objects.new('rig',arm);sc.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
    for b in M['bones']:
        if drop(b['name']):continue
        e=arm.edit_bones.new(b['name']);e.head=J(b['head']);e.tail=J(b['tail'])
        if(e.tail-e.head).length<1e-4:e.tail=e.head+Vector((0,0,.01))
    for b in M['bones']:
        if not drop(b['name']) and b['parent']:arm.edit_bones[b['name']].parent=arm.edit_bones[up(b['parent'])]
    bpy.ops.object.mode_set(mode='OBJECT')
    def material(m,kind,tint=None):
        t=bpy.data.materials.new(kind);t.use_nodes=True;N=t.node_tree;L=N.links.new;p=N.nodes['Principled BSDF'];n=N.nodes.new('ShaderNodeTexImage');f=m['diffuse'];col=None
        if tint:
            d=re.sub(r'(\.\w+)$',r'_dye\1',f)
            if os.path.exists(A+'textures/'+d):f=d
        n.image=bpy.data.images.load(A+'textures/'+f);out=n.outputs[0]
        if tint:
            c=[((int(tint[i:i+2],16)/255)**2.2) for i in(1,3,5)];x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;L(out,x.inputs[6]);x.inputs[7].default_value=(*[min(1,q*(1.6 if kind=='hair' else 1.5)) for q in c],1);out=x.outputs[2]
        if kind=='skin':
            h=N.nodes.new('ShaderNodeHueSaturation');sat,val,hu=SK[skin];h.inputs['Saturation'].default_value=sat;h.inputs['Value'].default_value=val;h.inputs['Hue'].default_value=hu;L(out,h.inputs['Color']);out=h.outputs[0]
        L(out,p.inputs['Base Color']);p.inputs['Roughness'].default_value={'skin':.48,'hair':.5,'eyes':.06,'shoes':.45}.get(kind,.88)
        if m.get('alpha','opaque')!='opaque' and kind not in('skin','eyes'):L(n.outputs[1],p.inputs['Alpha'])
        tc=N.nodes.new('ShaderNodeTexCoord');bp=N.nodes.new('ShaderNodeBump');nz=N.nodes.new('ShaderNodeTexNoise');L(tc.outputs['Object'],nz.inputs['Vector']);L(nz.outputs[0],bp.inputs['Height'])
        if kind=='skin':
            p.inputs['Subsurface Weight'].default_value=.22;p.inputs['Subsurface Radius'].default_value=(1,.32,.16);p.inputs['Subsurface Scale'].default_value=.009;p.inputs['Specular IOR Level'].default_value=.42
            nz.inputs['Scale'].default_value=900;b2=N.nodes.new('ShaderNodeTexNoise');b2.inputs['Scale'].default_value=38;b2.inputs['Detail'].default_value=6;L(tc.outputs['Object'],b2.inputs['Vector']);mx=N.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mr=N.nodes.new('ShaderNodeValToRGB');mr.color_ramp.elements[0].position=.35;mr.color_ramp.elements[0].color=(.86,.7,.66,1);mr.color_ramp.elements[1].position=.62;mr.color_ramp.elements[1].color=(1,1,1,1);L(b2.outputs[0],mr.inputs[0]);mx.inputs[0].default_value=.55;L(out,mx.inputs[6]);L(mr.outputs[0],mx.inputs[7]);L(mx.outputs[2],p.inputs['Base Color']);bp.inputs['Strength'].default_value=.12;bp.inputs['Distance'].default_value=.0006;L(bp.outputs[0],p.inputs['Normal'])
        elif kind=='outfit':
            nz.inputs['Scale'].default_value=14;nz.inputs['Detail'].default_value=5;bp.inputs['Strength'].default_value=.35;bp.inputs['Distance'].default_value=.012;p.inputs['Sheen Weight'].default_value=.15;p.inputs['Specular IOR Level'].default_value=.25
            if m.get('normal'):
                q=N.nodes.new('ShaderNodeTexImage');q.image=bpy.data.images.load(A+'textures/'+m['normal']);q.image.colorspace_settings.name='Non-Color';k=N.nodes.new('ShaderNodeNormalMap');L(q.outputs[0],k.inputs[1]);L(k.outputs[0],bp.inputs['Normal'])
            L(bp.outputs[0],p.inputs['Normal'])
        elif kind=='hair':
            L(n.outputs[0],bp.inputs['Height']);bp.inputs['Strength'].default_value=.9;bp.inputs['Distance'].default_value=.006;L(bp.outputs[0],p.inputs['Normal'])
            p.inputs['Specular IOR Level'].default_value=.22;p.inputs['Anisotropic'].default_value=.6
        return t
    def mesh(nme,Ps,faces,uvs,w,mat,shapes=None):
        me=bpy.data.meshes.new(nme);me.from_pydata([C(p) for p in Ps],[],faces);u=me.uv_layers.new(name='UVMap');u.data.foreach_set('uv',np.array(uvs,'f4').ravel());me.materials.append(mat);me.shade_smooth();ob=bpy.data.objects.new(nme,me);sc.collection.objects.link(ob);G={}
        for i,d in enumerate(w):
            for b,x in d.items():
                if x>1e-3:
                    if b not in G:G[b]=ob.vertex_groups.new(name=b)
                    G[b].add([i],x,'REPLACE')
        if shapes:
            ob.shape_key_add(name='b')
            for i,Q in enumerate(shapes):
                k=ob.shape_key_add(name=f'e{i}');k.data.foreach_set('co',np.array([C(p) for p in Q],'f4').ravel())
        ob.parent=rig;ob.modifiers.new('a','ARMATURE').object=rig;return ob
    sc_=H*10/17.;EV=[V+sum(delta(n)*w for n,w in e)*sc_ for e in EX]
    dele=np.zeros(len(V),bool);obs={}
    def proxy(f,nme,mat=None,cut=True,tint=None,face=False):
        m,q=pack(f);r=q['refs'].reshape(-1,3);w=q['weights'].reshape(-1,3);o=q['offsets'].reshape(-1,3)
        def fit(V):s=[abs(V[x[0]][k]-V[x[1]][k])/x[2] for k,x in enumerate(m['scale'])];return(V[r]*w[...,None]).sum(1)+o*s
        Ps=fit(V);ws=[]
        for i in range(len(Ps)):
            d={}
            for j in range(3):
                for b,x in W[r[i][j]].items():d[b]=d.get(b,0)+x*max(0,float(w[i][j]))
            t=sum(d.values()) or 1;ws.append({b:x/t for b,x in d.items()})
        F=[];Us=[];k=0;uv=q['uvs'].reshape(-1,2)
        for n in q['faceSizes'].tolist():F.append(tuple(q['faceVerts'][k:k+n].tolist()));Us+=uv[q['faceUVs'][k:k+n]].tolist();k+=n
        if nme=='outfit':
            for d in ws:
                for b in list(d):
                    if re.match(r'(wrist|finger|metacarpal)',b):x=d.pop(b);k2='lowerarm02'+b[-2:];d[k2]=d.get(k2,0)+x
        if cut and 'deleteVerts' in q:dele[q['deleteVerts']]=1
        obs[nme]=mesh(nme,Ps,F,Us,ws,material(mat or m['material'],nme,tint),[fit(E) for E in EV] if face else None)
    proxy(g('outfits',outfit)['file'],'outfit',tint=ocol);proxy(g('shoes','shoes04' if sex=='m' else 'shoes03')['file'],'shoes')
    proxy(g('hair',hair)['file'],'hair',cut=False,tint=hcol)
    if extra:proxy(next(x for k in cat.values() if isinstance(k,list) for x in k if isinstance(x,dict) and x.get('id')==extra)['file'],'hat',cut=False)
    proxy('proxies/eyebrows_eyebrow0%s.pack'%('01' if sex=='m' else '10'),'brows',face=True,tint=hcol if age>.6 else None);proxy('proxies/eyelashes_eyelashes01.pack','lashes',face=True);proxy('proxies/teeth_teeth_base.pack','teeth',face=True)
    proxy('proxies/eyes_high-poly.pack','eyes',dict(diffuse='eyes_darkbrown.png',alpha='mask'),face=True)
    fv=a['faceVerts'].reshape(-1,4);fu=a['faceUVs'].reshape(-1,4);uv=a['uvs'].reshape(-1,2);ok=(fv<13380).all(1)&~dele[fv].any(1);S=V.copy()
    F=[];Us=[]
    for f,u in zip(fv[ok],fu[ok]):
        if len(set(f))==4:F.append(tuple(f.tolist()));Us+=uv[u].tolist()
        else:F.append(tuple(f[:3].tolist()));Us+=uv[u[:3]].tolist()
    used=np.unique(np.concatenate([np.array(f) for f in F]));mp=-np.ones(len(V),int);mp[used]=range(len(used))
    obs['skin']=mesh('skin',V[used],[tuple(mp[list(f)].tolist()) for f in F],Us,[W[i] for i in used],material(g('skins',skin)['material'],'skin'),[E[used] for E in EV])
    c=obs['outfit'].data;bv=BVHTree.FromPolygons([v.co[:] for v in c.vertices],[p.vertices[:] for p in c.polygons]);sk=obs['skin'].data;nn=[v.normal.copy() for v in sk.vertices]
    for i,(v,n) in enumerate(zip(sk.vertices,nn)):
        q=bv.find_nearest(v.co,.016)
        if q[0] is not None:
            d=n*.007*min(1,2*(1-q[3]/.016))
            for k in sk.shape_keys.key_blocks:k.data[i].co-=d
            v.co-=d
    for k in('skin','outfit','eyes'):m=obs[k].modifiers.new('s','SUBSURF');m.levels=m.render_levels=1
    # ポーズ。世界の軸のまわりに、その骨から先を回す
    def rot(b,ax,deg):
        bpy.context.view_layer.update();pb=rig.pose.bones[b];R=Matrix.Rotation(math.radians(deg),4,Vector(ax));h=pb.matrix.translation.copy();pb.matrix=Matrix.Translation(h)@R@Matrix.Translation(-h)@pb.matrix
    for d,s_ in(('L',1),('R',-1)):
        up_=rig.pose.bones['upperarm01.'+d];v=(rig.pose.bones['lowerarm01.'+d].head-up_.head).normalized();ang=math.degrees(math.atan2(abs(v.x),-v.z));side=np.sign(v.x) or s_
        if hands=='peace' and d=='R':
            rot('upperarm01.'+d,(0,1,0),side*(ang-10));rot('upperarm01.'+d,(1,0,0),-24);bpy.context.view_layer.update()
            # ひじを曲げて、手を顔の横へ
            lo=rig.pose.bones['lowerarm01.'+d];cur=(rig.pose.bones['wrist.'+d].head-lo.head).normalized();want=Vector((side*.1,-.42,1)).normalized();ax=cur.cross(want);rot('lowerarm01.'+d,ax.normalized(),math.degrees(cur.angle(want)))
            peace(rig,d,side,rot)
        else:
            rot('upperarm01.'+d,(0,1,0),side*(ang-(5 if wt<.5 else 9)));rot('upperarm01.'+d,(1,0,0),4 if hands!='front' else -14)
            if hands=='front':
                bpy.context.view_layer.update();lo=rig.pose.bones['lowerarm01.'+d];cur=(rig.pose.bones['wrist.'+d].head-lo.head).normalized();want=Vector((-side*.72,-.5,-.85+.04*s_)).normalized();rot('lowerarm01.'+d,cur.cross(want).normalized(),math.degrees(cur.angle(want)))
            else:rot('lowerarm01.'+d,(1,0,0),-12)
        rot('upperleg01.'+d,(0,1,0),side*5.5);rot('foot.'+d,(0,1,0),-side*5.5)
    rot('head',(0,0,1),float(rng.normal(0,2.5)));rot('head',(0,1,0),float(rng.normal(0,2)))
    bpy.context.view_layer.update();rig.pose.bones['head'].matrix=rig.pose.bones['head'].matrix@Matrix.Scale(1.07,4)
    return sc,rig,obs,rot,H
def peace(rig,d,side,rot):
    """人さし指と中指だけ伸ばして、手のひらを前へ向ける"""
    U_=bpy.context.view_layer.update;B=rig.pose.bones;U_()
    w=B['wrist.'+d].head.copy();m=B['finger3-1.'+d].head.copy();i=B['finger2-1.'+d].head.copy();p=B['finger5-1.'+d].head.copy()
    f=(m-w).normalized();n=(i-w).cross(p-w).normalized()
    if d=='R':n=-n
    # 前腕をひねって手のひらを -y へ
    want=Vector((0,-1,0));pr=(want-f*want.dot(f)).normalized();ang=math.degrees(n.angle(pr));sg=1 if f.dot(n.cross(pr))>0 else -1
    rot('lowerarm02.'+d,f,sg*ang*.5);U_();rot('wrist.'+d,f,sg*ang*.5);U_()
    w=B['wrist.'+d].head.copy();i=B['finger2-1.'+d].head.copy();p=B['finger5-1.'+d].head.copy();ax=(p-i).normalized();f=(B['finger3-1.'+d].head-w).normalized()
    palm=f.cross(ax);s=1 if palm.dot(Vector((0,-1,0)))>0 else -1
    for n_ in(4,5):
        for j,q in((1,70),(2,85),(3,50)):rot(f'finger{n_}-{j}.{d}',ax,-s*q if True else 0);U_()
    rot(f'finger1-2.{d}',ax,-s*30);U_();rot(f'finger1-3.{d}',ax,-s*40);U_()
    y=Vector((0,1,0))
    for n_,q in((2,-9),(3,7)):rot(f'finger{n_}-1.{d}',y,q*side*-1);U_()
def light(sc):
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree;b=N.nodes['Background'];tc=N.nodes.new('ShaderNodeTexCoord');sp=N.nodes.new('ShaderNodeSeparateXYZ');r=N.nodes.new('ShaderNodeValToRGB');N.links.new(tc.outputs['Generated'],sp.inputs[0]);N.links.new(sp.outputs[2],r.inputs[0])
    e=r.color_ramp.elements;e[0].position=0;e[0].color=(.34,.33,.28,1);e[1].position=1;e[1].color=(.22,.42,.8,1);q=e.new(.02);q.color=(.82,.9,.98,1);q=e.new(.3);q.color=(.45,.65,.95,1);N.links.new(r.outputs[0],b.inputs[0]);b.inputs[1].default_value=1.2
    l=bpy.data.lights.new('sun','SUN');l.energy=3.0;l.angle=.09;l.color=(1,.93,.82);o=bpy.data.objects.new('sun',l);sc.collection.objects.link(o);o.rotation_euler=(Vector((0,0,0))-Vector((-1.1,-1.35,1.25))).to_track_quat('-Z','Y').to_euler()
def shoot(sc,cx,z0,w,h,f,ppm,smp):
    """x=cx を中心に、下端 z0 から、幅w 高さh（m）を切り取る"""
    D=9.;zc=1.45;c=bpy.data.objects.get('cam')
    if not c:c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));sc.collection.objects.link(c);sc.camera=c
    c.location=(0,-D,zc);c.rotation_euler=(math.pi/2,0,0);m=max(w,h);c.data.sensor_width=36;c.data.lens=36*D/m;c.data.shift_x=cx/m;c.data.shift_y=(z0+h/2-zc)/m;c.data.clip_end=100
    r=sc.render;r.engine='CYCLES';r.resolution_x=round(w*ppm*K);r.resolution_y=round(h*ppm*K);r.film_transparent=True;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';sc.cycles.samples=smp;sc.cycles.use_denoising=True;sc.cycles.max_bounces=6;sc.cycles.transparent_max_bounces=24;sc.cycles.use_adaptive_sampling=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.25
    r.threads_mode='FIXED';r.threads=int(os.environ.get('TH',4));r.filepath=f;bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    info={}
    for n in(P if sys.argv[3:4] in([],['all']) else sys.argv[3].split(',')):
        sc,rig,obs,rot,H=build(n);light(sc)
        def ex(i):
            for o in obs.values():
                if o.data.shape_keys:
                    for k in o.data.shape_keys.key_blocks[1:]:k.value=float(k.name==f'e{i}')
        ex(0);bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get()
        e=obs['skin'].evaluated_get(dg);co=[v.co.copy() for v in e.data.vertices];hz=rig.pose.bones['head'].head.z
        def chin_(hz):
            co=[v.co.copy() for v in obs['skin'].evaluated_get(bpy.context.evaluated_depsgraph_get()).data.vertices];fr=[c for c in co if c.z>hz-.05 and abs(c.x-rig.pose.bones['head'].head.x)<.008];m=min(q.y for q in fr);return min(c.z for c in fr if c.y<m+.055)
        shoot(sc,0,-.03,.84,2.0,f'{OUT}/{n}_body.png',PPM,int(os.environ.get('SMP',48)))
        face=[c for c in co if c.z>hz-.05 and abs(c.x)<.05];top=max(c.z for c in face);front=[c for c in face if abs(c.x)<.006]
        # あごの下の点: いちばん前に出た所のうち、口の下
        mouth=np.mean([rig.pose.bones['jaw'].tail.z]) if 'jaw' in rig.pose.bones else hz+.03
        chin=min((c.z for c in front if c.y<min(q.y for q in front)+.055),default=hz)
        info[n]=dict(H=H,chin=round(chin,4),top=round(top,4),jaw=round(mouth,4));z0=round(chin-.13,3);info[n]['z0']=z0
        for i in range(6):
            ex(i)
            if i==3:rot('neck02',(1,0,0),-9);rot('head',(1,0,0),-13);bpy.context.view_layer.update();info[n]['chin2']=round(chin_(rig.pose.bones['head'].head.z),4)
            if i==5:rot('head',(1,0,0),13);rot('neck02',(1,0,0),9)
            shoot(sc,0,z0,.40,.48,f'{OUT}/{n}_f{i}.png',PPM*1.25,int(os.environ.get('SMP',48)))
        json.dump(info[n],open(f'{OUT}/{n}.json','w'));print(n,info[n])
