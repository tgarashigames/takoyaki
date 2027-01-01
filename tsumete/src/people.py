# 人の形を取り出す。Microsoft Rocketbox（MIT）の人を、立って並ぶ姿勢と、押す姿勢にして、点と絵を書き出す
#   python people.py <Rocketbox の Assets> <出力> <名前...>
import bpy,sys,glob,os,numpy as np
from mathutils import Matrix,Vector,Quaternion
from PIL import Image
R,O=sys.argv[1],sys.argv[2]
def load(n):
    bpy.ops.wm.read_factory_settings(use_empty=True);d=glob.glob(f'{R}/Avatars/*/{n}')[0];bpy.ops.import_scene.fbx(filepath=f'{d}/Export/{n}.fbx')
    a=next(o for o in bpy.data.objects if o.type=='ARMATURE');m=next(o for o in bpy.data.objects if o.type=='MESH');a.animation_data_clear();return d,a,m
up=lambda:bpy.context.view_layer.update()
class P:
    def __init__(s,a):s.a=a;s.W=a.matrix_world;s.b=a.pose.bones;up();s.rest={b.name:b.matrix_basis.copy() for b in s.b}
    def n(s,k):return s.b['Bip01 '+k]
    def at(s,k):return s.W@s.n(k).head
    def rot(s,k,R): # 世界の向きで回す
        b=s.n(k);M=s.W@b.matrix;h=M.to_translation();b.matrix=s.W.inverted()@(Matrix.Translation(h)@R.to_4x4()@Matrix.Translation(-h)@M);up()
    def aim(s,k,to,d):v=(s.at(to)-s.at(k)).normalized();s.rot(k,v.rotation_difference(Vector(d).normalized()).to_matrix())
    def mv(s,k,d):b=s.n(k);M=s.W@b.matrix;b.matrix=s.W.inverted()@(Matrix.Translation(Vector(d))@M);up()
    def reset(s):
        for b in s.b:b.matrix_basis=s.rest[b.name]
        up()
def ax(a,x):return Matrix.Rotation(a,3,x)
# 体の向きは -y が前。S=1 が左（+x）
def stand(p,k):
    for S,c in((1,'L'),(-1,'R')):
        if k==1 or (k==2 and c=='R'): # 前で手をかさねる / 片手を胸の前に
            hi=k==2
            p.aim(c+' UpperArm',c+' Forearm',(S*.16,-.22 if not hi else -.12,-1));p.aim(c+' Forearm',c+' Hand',(-S*(.62 if not hi else .35),-.75 if not hi else -.8,-.62 if not hi else .35))
        else:
            p.aim(c+' UpperArm',c+' Forearm',(S*.13,.03,-1));p.aim(c+' Forearm',c+' Hand',(S*.03,-.17,-1))
            for f in range(1,5):
                for q in('','1','2'):p.rot(f'{c} Finger{f}{q}',ax(.0,'X')) if 0 else None
        h=p.at(c+' Thigh');p.aim(c+' Thigh',c+' Calf',(S*.0,0,-1));p.aim(c+' Calf',c+' Foot',(0,.02,-1))
def push(p,deep): # 係員。前足を曲げ、後ろ足をのばして、両手で押す
    ln=.16+.2*deep
    p.rot('Pelvis',ax(ln*.55,'X'));p.rot('Spine1',ax(ln*.55,'X'));p.rot('Neck',ax(-ln*.5,'X'));p.rot('Head',ax(-ln*.35,'X'))
    p.aim('L Thigh','L Calf',(.05,-.52-.1*deep,-1));p.aim('L Calf','L Foot',(.0,.24+.12*deep,-1))
    p.aim('R Thigh','R Calf',(-.05,.30+.1*deep,-1));p.aim('R Calf','R Foot',(-.02,.55+.1*deep,-1))
    for S,c in((1,'L'),(-1,'R')):
        t='Foot';v=(p.at(c+' Toe0')-p.at(c+' Foot'));want=Vector((S*.12,-1,-.42)) if c=='L' else Vector((S*.12,-1,-.85));p.rot(c+' Foot',v.normalized().rotation_difference(want.normalized()).to_matrix())
        p.aim(c+' UpperArm',c+' Forearm',(S*.22,-.72,-.62+.2*deep));p.aim(c+' Forearm',c+' Hand',(-S*.1,-1,.10-.02*deep))
        f=(p.at(c+' Finger2')-p.at(c+' Hand')).normalized();p.rot(c+' Hand',f.rotation_difference(Vector((-S*.05,-.25,1)).normalized()).to_matrix())
        w=p.at(c+' Finger4')-p.at(c+' Finger1');a=np.arctan2(w.y,w.x);tg=0 if S>0 else np.pi;p.rot(c+' Hand',ax(tg-a,'Z'))
def mouth(p):p.rot('MJaw',ax(.17,'X'))
def strain(p):
    for c,S in(('L',1),('R',-1)):
        p.mv(c+'EyeBlinkTop',(0,-.001,-.0085));p.mv(c+'EyeBlinkBottom',(0,0,.0022));p.mv(c+'InnerEyebrow',(-S*.003,-.001,-.0045));p.mv(c+'OuterEyebrow',(0,0,-.001));p.mv(c+'MouthCorner',(S*.006,0,-.0045));p.mv(c+'Cheek',(0,-.002,.004))
    p.mv('MMiddleEyebrow',(0,-.001,-.005));p.mv('MUpperLip',(0,0,.003));p.mv('MBottomLip',(0,0,-.001))
def grab(m):
    e=m.evaluated_get(bpy.context.evaluated_depsgraph_get());me=e.to_mesh();v=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',v);W=np.array(m.matrix_world);v=v.reshape(-1,3)@W[:3,:3].T+W[:3,3];e.to_mesh_clear();return np.stack([-v[:,0],v[:,2],v[:,1]],1)
def run(n,pose):
    d,a,m=load(n);p=P(a);me=m.data;G={g.index:g.name for g in m.vertex_groups};L=len(me.loops);vi=np.empty(L,int);me.loops.foreach_get('vertex_index',vi);uv=np.empty(L*2);me.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2)
    me.calc_loop_triangles();T=np.array([t.loops[:] for t in me.loop_triangles]);MI=np.array([t.material_index for t in me.loop_triangles]);kind=[x.name.split('.')[0].split('_')[-1] for x in me.materials];K=np.array([{'body':0,'head':1,'opacity':2}[kind[i]] for i in MI])
    bs=a.data.bones;wh=np.zeros(len(me.vertices));dom=np.zeros(len(me.vertices),int)
    for v in me.vertices:
        t=0;h=0;best=(0,'')
        for g in v.groups:
            b=G[g.group].replace('Bip01 ','');t+=g.weight;ishead=b=='Head' or any(b.startswith(x) for x in('M','LE','RE','LM','RM','LC','RC','LU','RU','LI','RI','LO','RO')) and not b.startswith(('L ','R '));h+=g.weight*(1 if ishead else .45 if b=='Neck' else 0);best=max(best,(g.weight,b))
        wh[v.index]=h/max(t,1e-6);b=best[1];dom[v.index]=0 if 'Hand' in b or 'Finger' in b or b in('Neck','Head') else 3 if 'Foot' in b or 'Toe' in b else 2 if any(x in b for x in('Thigh','Calf','Pelvis')) else 1
    lk=np.zeros(L,int);lk[T.ravel()]=np.repeat(K,3);key=np.stack([vi,np.round(uv[:,0]*8192),np.round(uv[:,1]*8192),lk],1).astype(int);uq,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();V=vi[ix]
    out=dict(uv=uv[ix],k=lk[ix],t=inv[T],tk=K,hw=wh[V],dom=dom[V])
    fl=lambda P_:P_-np.array([0,0,0])
    if pose=='push':
        for i,dp in enumerate((0,1)):
            p.reset();push(p,dp);q=grab(m);q[:,1]-=q[:,1].min();
            if i:q[:,2]+=toe-q[np.argmin(q[:,1]),2]*0-0
            else:toe=0
            out[f'p{i}']=q[V]
        h=p.at('Neck');out['neck']=np.array([-h.x,h.z,h.y])
    else:
        stand(p,pose);q0=grab(m);y=q0[:,1].min();q0[:,1]-=y;out['p0']=q0[V];h=p.at('Neck');out['neck']=np.array([-h.x,h.z-y,h.y])
        mouth(p);q=grab(m);q[:,1]-=y;out['open']=(q-q0)[V];p.reset();stand(p,pose);strain(p);q=grab(m);q[:,1]-=y;out['strain']=(q-q0)[V]
    np.savez(f'{O}/{n}.npz',**out)
    for k in('body','head','opacity'):
        f=glob.glob(f'{d}/Textures/*_{k}_color.tga')
        if f:Image.open(f[0]).convert('RGBA' if k=='opacity' else 'RGB').resize((1024,1024),Image.LANCZOS).save(f'{O}/{n}_{k}.png')
    print('@@',n,len(V),len(T),np.round(out['p0'].min(0),2),np.round(out['p0'].max(0),2))
if __name__=='__main__':
    for i,n in enumerate(sys.argv[3:]):
        n,_,k=n.partition(':');run(n,'push' if k=='push' else int(k or 0))
