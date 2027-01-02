# MakeHuman の人体データ(CC0)から、体型・表情・ポーズ・服を組んだメッシュを作る
import numpy as np,json,gzip,struct,re,functools
from scipy.spatial.transform import Rotation as Ro
D='/tmp/dl/mh/usr/share/makehuman/data/';A='/tmp/dl/npm/ara3d-data-1.4.0/package/assets/'
B=np.load(D+'3dobjs/base.npz');T=np.load(D+'targets.npz',allow_pickle=True)
COORD=B['coord'].astype(float)
_s=b''.join(B['fgstr']).decode();_i=list(B['fgidx'])+[len(_s)];GN=[_s[a:b] for a,b in zip(_i,_i[1:])]
SK=json.load(open(D+'rigs/default.mhskel'));J=SK['joints'];BN=SK['bones']
W=json.load(open(D+'rigs/default_weights.mhw'))['weights']
ORDER=[]
def _o(n):
    if n in ORDER:return
    if BN[n]['parent']:_o(BN[n]['parent'])
    ORDER.append(n)
for n in BN:_o(n)
WM=np.zeros((len(COORD),len(ORDER)))
for n,l in W.items():
    if n in ORDER:
        for i,w in l:WM[int(i),ORDER.index(n)]+=w
_z=WM.sum(1)==0;WM[_z,ORDER.index('root')]=1;WM/=WM.sum(1,keepdims=True)
def tg(v,name,w):
    k='targets/'+name
    if k+'.index' not in T.files:raise KeyError(name)
    i=T[k+'.index'];d=T[k+'.vector'];np.add.at(v,i,d*1e-3*w)
def shape(o):
    v=COORD.copy();g=o['sex'];a=o['age'] # 0 young .. 1 old
    ages=[('young',1-a),('old',a)];m=o.get('weight',.5);mw=[('averageweight',1-abs(m-.5)*2),('maxweight' if m>.5 else 'minweight',abs(m-.5)*2)]
    for an,aw in ages:
        if aw<=0:continue
        for r,rw in(('asian',o.get('asian',.85)),('caucasian',1-o.get('asian',.85))):tg(v,f'macrodetails/{r}-{g}-{an}',aw*rw)
        for wn,ww in mw:
            if ww>0:
                try:tg(v,f'macrodetails/universal-{g}-{an}-averagemuscle-{wn}',aw*ww)
                except KeyError as e:print('skip',e)
    for k,w in o.get('t',{}).items():
        for q in([k.replace('*','l'),k.replace('*','r')] if '*' in k else [k]):tg(v,q,w)
    return v
# 表情: BVH の各コマが1つの動き。骨ごとの回転（世界の向き）にする
def _bvh():
    L=open(D+'poseunits/face-poseunits.bvh').read().split('\n');js=[];i=0
    for i,l in enumerate(L):
        l=l.strip()
        if l.startswith(('ROOT','JOINT')):js.append([l.split()[1],None])
        elif l.startswith('CHANNELS') :js[-1][1]=l.split()[2:]
        elif l.startswith('Frame Time'):break
    F=[list(map(float,l.split())) for l in L[i+1:] if l.strip()];names=json.load(open(D+'poseunits/face-poseunits.json'))['framemapping'];U={}
    C=np.array([[1,0,0],[0,0,1],[0,-1,0]],float)
    for n,f in zip(names,F):
        p=0;d={}
        for j,ch in js:
            vals=f[p:p+len(ch)];p+=len(ch);ax=''.join(c[0] for c in ch if 'rot' in c);r=Ro.from_euler(ax.upper(),[v for v,c in zip(vals,ch) if 'rot' in c],degrees=True).as_matrix()
            r=C@r@C.T;rv=Ro.from_matrix(r).as_rotvec()
            if np.abs(rv).max()>1e-4:d[j]=rv
        U[n]=d
    return U
FU=_bvh()
def expr(mix):
    R={}
    for n,w in mix.items():
        for j,rv in FU[n].items():R[j]=R.get(j,0)+rv*w
    return{j:Ro.from_rotvec(r).as_matrix() for j,r in R.items()}
def preset(n):return json.load(open(D+f'expressions/{n}.mhpose'))['unit_poses']
def nrm(a):a=np.asarray(a,float);return a/np.linalg.norm(a)
def rotto(a,b):
    a,b=nrm(a),nrm(b);c=np.cross(a,b);s=np.linalg.norm(c);return np.eye(3) if s<1e-8 else Ro.from_rotvec(c/s*np.arctan2(s,a@b)).as_matrix()
def ax(x,y,z):return Ro.from_euler('xyz',[x,y,z],degrees=True).as_matrix()
def fk(v,pose):
    """pose: loc={骨:親に対する回転}, aim={骨:世界で向けたい方向}, twist={骨:度}, palm={'L':てのひらの向き}"""
    jp=lambda n:v[J[n]].mean(0);H={n:jp(BN[n]['head']) for n in ORDER};Tl={n:jp(BN[n]['tail']) for n in ORDER}
    loc,aim,tw=pose.get('loc',{}),pose.get('aim',{}),pose.get('twist',{});G={};P={}
    for n in ORDER:
        p=BN[n]['parent'];Rp,Pp=(G[p],P[p]) if p else(np.eye(3),H[n])
        pos=Pp+Rp@(H[n]-(H[p] if p else H[n]));R=Rp@loc[n] if n in loc else Rp
        if n in aim:
            end={'upperarm01':'lowerarm01','lowerarm01':'wrist','upperleg01':'lowerleg01','lowerleg01':'foot'}.get(n[:-2]);d=(H[end+n[-2:]] if end else Tl[n])-H[n]
            R=rotto(R@d,aim[n])@R
        if n in tw:
            d=nrm(R@(Tl[n]-H[n]));R=Ro.from_rotvec(d*np.radians(tw[n])).as_matrix()@R
        if n.startswith('finger') and 'curl' in pose:
            sd=n[-1];c=pose['curl']['LR'.index(sd)];c=pose.get('fc',{}).get(n[:-2],c);f=int(n[6]);j=int(n[8])
            a,b_=(H['finger5-1.'+sd],H['finger2-1.'+sd]);axis=nrm(b_-a);ang=c*(1 if j>1 else .8)
            if f==1:axis=nrm(H['finger3-2.'+sd]-H['wrist.'+sd]);ang=c*.35 if j>1 else 0
            k=pose.get('csign',-1)*(1 if sd=='L' else -1)*(1 if f>1 else -1)
            R=R@Ro.from_rotvec(axis*np.radians(ang*k)).as_matrix()
        G[n],P[n]=R,pos
    M=np.zeros((len(ORDER),3,4))
    for i,n in enumerate(ORDER):M[i,:,:3]=G[n];M[i,:,3]=P[n]-G[n]@H[n]
    return M,P,G
def skin(v,w,M):
    X=np.einsum('vb,bij->vij',w,M);return np.einsum('vij,vj->vi',X[:,:,:3],v)+X[:,:,3]
@functools.lru_cache(None)
def pack(n):
    b=gzip.decompress(open(A+'proxies/'+n+'.pack','rb').read());l=struct.unpack('<I',b[4:8])[0];h=json.loads(b[8:8+l].decode().rstrip('\0 '));o=8+l;r={'meta':h['meta']};tot=max(a['offset'] for a in h['arrays'])
    dt={'Uint32Array':'<u4','Float32Array':'<f4','Uint8Array':'u1','Uint16Array':'<u2'}
    for a in h['arrays']:r[a['name']]=np.frombuffer(b,dt[a['type']],a['length'],o+a['offset'])
    return r
def fit(v,n):
    p=pack(n);ref=p['refs'].reshape(-1,3).astype(int);w=p['weights'].reshape(-1,3).astype(float);of=p['offsets'].reshape(-1,3).astype(float)
    sc=np.ones(3)
    for i,s in enumerate(p['meta']['scale']):
        if s:sc[i]=abs(v[s[0]][i]-v[s[1]][i])/s[2]
    q=(v[ref]*w[:,:,None]).sum(1)+of*sc;wm=(WM[ref]*np.clip(w,0,None)[:,:,None]).sum(1);s=wm.sum(1,keepdims=True);wm=np.where(s>1e-6,wm/np.maximum(s,1e-6),WM[ref[:,0]])
    fs=p['faceSizes'];fv=p['faceVerts'].reshape(-1,4);fu=p['faceUVs'].reshape(-1,4);uv=p['uvs'].reshape(-1,2)
    F=[tuple(f[:k]) if f[3]!=f[0] else tuple(f[:3]) for f,k in zip(fv,fs)];U=[u[:len(f)] for u,f in zip(fu,F)]
    return q,wm,F,U,uv,p
LAST={}
def build(o,pose,face):
    """→ {名前:(頂点[m], 面, 面ごとのuv番号, uv, meta)}"""
    v=shape(o);loc=dict(pose.get('loc',{}));loc.update(expr(face));pp=dict(pose,loc=loc);out={};dele=set()
    if 'ik' in pp: # 手首を、頭の骨から見た位置（m、身長1.7あたり）へ持っていく
        _,P0,_=fk(v,pp);aim=dict(pp.get('aim',{}));H_=lambda n:v[J[BN[n]['head']]].mean(0)
        for s,(tgt,pole) in pp['ik'].items():
            S=P0['upperarm01.'+s];l1=np.linalg.norm(H_('lowerarm01.'+s)-H_('upperarm01.'+s));l2=np.linalg.norm(H_('wrist.'+s)-H_('lowerarm01.'+s))
            d=P0['head']+np.array(tgt)*10*(v[:13380,1].max()-v[:13380,1].min())/17-S;L=min(np.linalg.norm(d),(l1+l2)*.995);u=nrm(d);a=(l1*l1-l2*l2+L*L)/(2*L);h_=np.sqrt(max(l1*l1-a*a,0));p_=np.array(pole,float);p_=nrm(p_-u*(p_@u))
            aim['upperarm01.'+s]=u*a+p_*h_;aim['lowerarm01.'+s]=u*L-aim['upperarm01.'+s]
        pp['aim']=aim
    M,P,G=fk(v,pp)
    for n in o['wear']:
        q,wm,F,U,uv,p=fit(v,n);q=skin(q,wm,M)
        if 'outfit' in n or 'shoes' in n:dele|=set(p['deleteVerts'].tolist())
        out[n]=(q*.1,F,U,uv,p['meta'])
    gi=[i for i,g in enumerate(GN) if g=='body'];F=[];U=[]
    for f,u,g in zip(B['fvert'],B['fuvs'],B['group']):
        if g in gi:
            k=3 if f[3]==f[0] else 4
            if not all(int(x) in dele for x in f[:k]):F.append(tuple(f[:k]));U.append(u[:k])
    out['body']=(skin(v,WM,M)*.1,F,U,B['texco'],{});h=o.get('h',1.7);b=v[:13380]; s=h/((b[:,1].max()-b[:,1].min())*.1)
    for k,(q,*r) in out.items():out[k]=(q*s,*r)
    bq=out['body'][0][:13380];LAST['chin']=bq[5225];LAST['sole']=np.array([0,bq[:,1].min(),0])
    return out,{n:p*.1*s for n,p in P.items()},G
