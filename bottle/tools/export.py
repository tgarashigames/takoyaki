# everything the game loads, in one packed file: header json, then 4-byte aligned arrays
import sys,os,json,gzip,struct;sys.path.insert(0,'/tmp/w')
import bpy,numpy as np
OUT='/home/user/takoyaki/bottle/';head={'mesh':[],'bones':[]};blob=bytearray()
def put(a):
    global blob
    while len(blob)%4:blob.append(0)
    o=len(blob);blob+=a.tobytes();return[o,a.size,a.dtype.name]
def meshes(o,group,uv2,skin=None,mats=None):
    dg=bpy.context.evaluated_depsgraph_get();me=(o if skin else o.evaluated_get(dg)).data;me=me if skin else o.evaluated_get(dg).to_mesh();me.calc_loop_triangles()
    nl=len(me.loops);co=np.zeros(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',co);co=co.reshape(-1,3);vi=np.zeros(nl,'i4');me.loops.foreach_get('vertex_index',vi)
    no=np.zeros(nl*3,'f4');me.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3);uv=np.zeros(nl*2,'f4');me.uv_layers['UVMap'].data.foreach_get('uv',uv);uv=uv.reshape(-1,2)
    u2=np.zeros(nl*2,'f4')
    if uv2:me.uv_layers['LM'].data.foreach_get('uv',u2)
    u2=u2.reshape(-1,2);col=np.ones((nl,4),'f4')
    if not skin:c=np.zeros(nl*4,'f4');me.color_attributes['Col'].data.foreach_get('color',c);col=c.reshape(-1,4)
    P=co[vi][:,[0,2,1]]*[1,1,-1];Nn=no[:,[0,2,1]]*[1,1,-1]
    tr=np.zeros(len(me.loop_triangles)*3,'i4');me.loop_triangles.foreach_get('loops',tr);tr=tr.reshape(-1,3);mi=np.zeros(len(me.loop_triangles),'i4');me.loop_triangles.foreach_get('material_index',mi)
    if skin:
        order,gn=skin;J=np.zeros((len(me.vertices),4),'u1');Wt=np.zeros((len(me.vertices),4),'f4')
        for v in me.vertices:
            g=sorted(((e.weight,order[gn[e.group]]) for e in v.groups),reverse=True)[:4];s=sum(x for x,_ in g) or 1
            for k,(x,b) in enumerate(g):J[v.index,k]=b;Wt[v.index,k]=x/s
    for m in range(len(me.materials)):
        t=tr[mi==m]
        if not len(t):continue
        l=t.ravel();ps=P[l];lo=ps.min(0);ex=float(max((ps.max(0)-lo).max(),1e-6));q=np.round((ps-lo)/ex*65535).astype('u2');U=uv[l];uo=np.floor(U.min(0));us=float(max((U-uo).max(),1e-3))
        cols=[np.concatenate([q,np.zeros((len(l),1),'u2')],1).view('u1').reshape(len(l),-1),np.concatenate([np.round(Nn[l]*127).astype('i1'),np.zeros((len(l),1),'i1')],1).view('u1'),np.round((U-uo)/us*65535).astype('u2').view('u1').reshape(len(l),-1),np.round(u2[l]*65535).astype('u2').view('u1').reshape(len(l),-1),np.round(np.clip(col[l],0,1)*255).astype('u1')]
        if skin:cols+=[J[vi[l]],np.round(Wt[vi[l]]*255).astype('u1')]
        rows=np.concatenate(cols,1);un,ix,inv=np.unique(rows,axis=0,return_index=True,return_inverse=True)
        # keep first-use order, so the index list packs well
        rk=np.argsort(ix);re=np.empty(len(ix),'i8');re[rk]=np.arange(len(ix));f=ix[rk];id_=re[inv.ravel()]
        d=dict(g=group,m=me.materials[m].name if not mats else mats,lo=lo.tolist(),ex=ex,uo=uo.tolist(),us=us,n=len(f),at=[round(float(x),5) for x in (o.location.x,o.location.z,-o.location.y)])
        d['p']=put(q[f].ravel().astype('u2'));d['nr']=put(np.concatenate([np.round(Nn[l][f]*127).astype('i1'),np.zeros((len(f),1),'i1')],1).ravel());d['uv']=put(np.round((U[f]-uo)/us*65535).astype('u2').ravel())
        if uv2:d['u2']=put(np.round(u2[l][f]*65535).astype('u2').ravel())
        if not skin:d['c']=put(np.round(np.clip(col[l][f][:,:3],0,1)*255).astype('u1').ravel())
        else:d['j']=put(J[vi[l]][f].ravel());d['w']=put(np.round(Wt[vi[l]][f]*255).astype('u1').ravel())
        d['i']=put(id_.astype('u2' if len(f)<65536 else 'u4'));head['mesh'].append(d)
bpy.ops.wm.open_mainfile(filepath='/tmp/w/room0.blend')
for o in list(bpy.data.objects):
    if o.type=='MESH':meshes(o,o.name,o.name not in('pane','key'))
nr=len(blob);bpy.ops.wm.open_mainfile(filepath='/tmp/w/c1.blend')
rig=bpy.data.objects['rig'];B=rig.data.bones;order={}
def walk(b):
    order[b.name]=len(order);h=b.head_local;t=b.tail_local;head['bones'].append([b.name,order[b.parent.name] if b.parent else -1,*[round(float(x),5) for x in(h.x,h.z,-h.y,t.x,t.z,-t.y)]])
    for c in b.children:walk(c)
for b in B:
    if not b.parent:walk(b)
for o in list(bpy.data.objects):
    if o.type=='MESH':
        for m in list(o.modifiers):o.modifiers.remove(m)
        meshes(o,'me',False,(order,{g.index:g.name for g in o.vertex_groups}),o.name)
h=json.dumps(head,separators=(',',':')).encode();h+=b' '*((-len(h))%4);b=struct.pack('<I',len(h))+h+bytes(blob);z=gzip.compress(b,9);open(OUT+'room.bin','wb').write(z);print('packed',len(b),len(z),'room',nr,'tris',sum(d['i'][1] for d in head['mesh'])//3,[(d['g'],d['m'],d['n']) for d in head['mesh'] if d['g']=='me'])
