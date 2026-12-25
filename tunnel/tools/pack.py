# every shape the game loads, in one gzip: length, header json, then aligned arrays
import bpy,json,gzip,struct,numpy as np,os
from PIL import Image
from scipy import ndimage as nd
O='/tmp/w/out/';head={'mesh':[],'bones':[]};blob=bytearray()
def put(a):
    while len(blob)%4:blob.append(0)
    o=len(blob);blob.extend(a.tobytes());return[o,a.size,a.dtype.name]
def three(a):return a[:,[0,2,1]]*np.array([1,1,-1])
def meshes(o,lm=False,skin=None):
    me=o.data;me.calc_loop_triangles();nl=len(me.loops);nv=len(me.vertices)
    co=np.zeros(nv*3,'f4');keys=me.shape_keys.key_blocks if me.shape_keys else None
    (keys[0].data if keys else me.vertices).foreach_get('co',co);co=co.reshape(-1,3);vi=np.zeros(nl,'i4');me.loops.foreach_get('vertex_index',vi);no=np.zeros(nl*3,'f4');me.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3)
    uv=np.zeros(nl*2,'f4');me.uv_layers['UVMap'].data.foreach_get('uv',uv);uv=uv.reshape(-1,2);u2=np.zeros(nl*2,'f4')
    if lm:me.uv_layers['LM'].data.foreach_get('uv',u2)
    u2=u2.reshape(-1,2);P=three(co);N=three(no);nt=len(me.loop_triangles);tr=np.zeros(nt*3,'i4');me.loop_triangles.foreach_get('loops',tr);tr=tr.reshape(-1,3);mi=np.zeros(nt,'i4');me.loop_triangles.foreach_get('material_index',mi)
    if skin:
        gn={g.index:g.name for g in o.vertex_groups};J=np.zeros((nv,4),'u1');W=np.zeros((nv,4),'f4')
        for v in me.vertices:
            g=sorted(((e.weight,skin[gn[e.group]]) for e in v.groups),reverse=True)[:4];s=sum(x for x,_ in g) or 1
            for k,(x,b) in enumerate(g):J[v.index,k]=b;W[v.index,k]=x/s
    for m in range(len(me.materials)):
        t=tr[mi==m]
        if not len(t):continue
        l=t.ravel();ps=P[vi[l]];lo=ps.min(0);ex=float(max(np.ptp(ps,0).max(),1e-6));q=np.round((ps-lo)/ex*65535).astype('u2');n=np.round(N[l]*127).astype('i1');U=uv[l];uo=np.floor(U.min(0));us=float(max((U-uo).max(),1e-3));Q=np.round((U-uo)/us*65535).astype('u2');Q2=np.round(np.clip(u2[l],0,1)*65535).astype('u2')
        cols=[q.astype('i8'),n.astype('i8'),Q.astype('i8'),Q2.astype('i8')]
        if keys:cols.append(vi[l][:,None])
        un,ix,inv=np.unique(np.concatenate(cols,1),axis=0,return_index=True,return_inverse=True);rk=np.argsort(ix);re=np.empty(len(ix),'i8');re[rk]=np.arange(len(ix));f=ix[rk];ii=re[inv.ravel()]
        d=dict(g='me' if skin else o.name,m=me.materials[m].name,lo=[round(float(x),6) for x in lo],ex=ex,uo=uo.tolist(),us=us)
        d['p']=put(q[f].ravel());d['nr']=put(n[f].ravel());d['uv']=put(Q[f].ravel())
        if lm:d['u2']=put(Q2[f].ravel())
        if skin:d['j']=put(J[vi[l]][f].ravel());d['w']=put(np.round(W[vi[l]][f]*255).astype('u1').ravel())
        if keys:
            d['mo']={}
            for k in list(keys)[1:]:
                c=np.zeros(nv*3,'f4');k.data.foreach_get('co',c);dl=three(c.reshape(-1,3)-co)[vi[l]][f];mx=float(np.abs(dl).max()) or 1;w=np.flatnonzero(np.abs(dl).max(1)>2e-5);d['mo'][k.name]=[mx,put(w.astype('u2')),put(np.round(dl[w]/mx*32767).astype('i2').ravel())]
        d['i']=put(ii.astype('u2' if len(f)<65536 else 'u4'));head['mesh'].append(d)
bpy.ops.wm.open_mainfile(filepath='/tmp/w/train.blend');[meshes(bpy.data.objects[n],n=='static') for n in('static','pane')]
bpy.ops.wm.open_mainfile(filepath='/tmp/w/props.blend');[meshes(bpy.data.objects[n]) for n in('bag','phone','key')]
bpy.ops.wm.open_mainfile(filepath='/tmp/w/person.blend');B=bpy.data.objects['rig'].data.bones;order={}
def walk(b):
    order[b.name]=len(order);h=b.head_local;t=b.tail_local;head['bones'].append([b.name,order[b.parent.name] if b.parent else -1,*[round(float(x),5) for x in(h.x,h.z,-h.y,t.x,t.z,-t.y)]]);[walk(c) for c in b.children]
[walk(b) for b in B if not b.parent];[meshes(o,False,order) for o in bpy.data.objects if o.type=='MESH']
# light map: noise is finer than light, so smooth inside islands; stored as a square root
a=np.load('/tmp/w/lm.npy');m=(a.sum(-1)>1e-6).astype('f4');w=nd.gaussian_filter(m,.9);b=np.stack([nd.gaussian_filter(a[...,c]*m,.9) for c in range(3)],-1)/np.maximum(w,1e-3)[...,None];b=np.where(m[...,None]>0,b,0);i=nd.distance_transform_edt(m==0,return_distances=False,return_indices=True);b=b[i[0],i[1]]
hi=float(np.percentile(a[m>0],99.7));im=np.sqrt(np.clip(b[::-1]/hi,0,1));im=im+(np.random.default_rng(1).random(im.shape)-.5)/255;Image.fromarray(np.clip(im*255+.5,0,255).astype('u1')).save(O+'tex/light.webp',quality=92,method=6)
p=np.load('/tmp/w/pano.npy')[::-1];Image.fromarray(np.clip(np.sqrt(np.clip(p/10,0,1))*255+.5,0,255).astype('u1')).save(O+'tex/env.webp',quality=92,method=6);head['k']={'lm':hi,'env':10}
A='/tmp/w/n/ara3d-data/package/assets/textures/'
def web(n,o,s,q=84,al=False,mul=None):
    im=Image.open(A+n).convert('RGBA' if al else 'RGB').resize((s,s),Image.LANCZOS);v=np.asarray(im).astype('f4')/255
    if al:k=v[...,3]>.02;i=nd.distance_transform_edt(~k,return_distances=False,return_indices=True);v=v.copy();v[...,:3]=v[...,:3][i[0],i[1]]
    Image.fromarray((v*255+.5).astype('u1')).save(O+'tex/'+o+'.webp',quality=q,method=6)
web('skin_young_asian_female.jpg','skin_c',2048,86);web('hair_bob02.png','hair_c',1024,84,True);web('eyebrows_eyebrow001.png','brows_c',256,84,True);web('eyelashes_eyelashes01.png','lashes_c',256,84,True);web('eyes_darkbrown.png','eyes_c',512,88,True);web('outfit_toigo_female_double-breasted_suit.jpg','outfit_c',1024);web('outfit_shoes03.jpg','shoes_c',512)
j=json.dumps(head,separators=(',',':')).encode();j+=b' '*((-len(j))%4);b=struct.pack('<I',len(j))+j+bytes(blob);open(O+'car.bin','wb').write(gzip.compress(b,9))
print('hi',hi,'bin',os.path.getsize(O+'car.bin'),'tex',sum(os.path.getsize(O+'tex/'+x) for x in os.listdir(O+'tex')),'tris',{d['g']+'/'+d['m']:d['i'][1]//3 for d in head['mesh']})
