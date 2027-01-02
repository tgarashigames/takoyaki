# 人の形を作る。MakeHuman の CC0 の素材（体、服、肌、髪）から3人を組み立て、../body.bin（形）と ../tex/*.webp（絵）にする
#   python body.py <MakeHumanのdata> <mpfb2のsrc/mpfb/data> <targets.npz>
import json,gzip,sys,re,os
import numpy as np
from PIL import Image
D,R,T=sys.argv[1]+'/',sys.argv[2]+'/rigs/standard/',sys.argv[3]
TG=np.load(T,allow_pickle=True);BS=np.load(D+'3dobjs/base.npz',allow_pickle=True)
gn=BS['fgstr'].tobytes().decode('latin1');gi=list(BS['fgidx'])+[len(BS['fgstr'])];GN=[gn[gi[i]:gi[i+1]].strip('\0') for i in range(len(gi)-1)]
vg=lambda n:np.unique(BS['fvert'][BS['group']==GN.index(n)])
V0=BS['coord'].astype(float)*.1;NV=len(V0)
def tg(co,n,k=1.):
    i=TG['targets/'+n+'.index'];v=TG['targets/'+n+'.vector'];co[i]+=v.astype(float)*(1e-3 if v.dtype.kind=='i' else 1)*k*.1
rig=json.load(open(R+'rig.game_engine.json'));W0=json.load(open(R+'weights.game_engine.json'))['weights']
B=['pelvis','spine_01','spine_02','spine_03','neck_01','head']+[b+s for s in('_l','_r') for b in('clavicle','upperarm','lowerarm','hand','thigh','calf','foot','ball')]
PAR=[rig[b]['parent'] for b in B];FING=[f'{f}_0{i}' for f in('thumb','index','middle','ring','pinky') for i in(1,2,3)]
W=np.zeros((NV,len(B)))
for b,v in W0.items():
    t=b if b in B else 'hand'+b[-2:] if b[:-2] in FING else None
    if t:
        for i,w in v: W[i,B.index(t)]+=w
W/=np.maximum(W.sum(1,keepdims=True),1e-9)
def joint(X,b,e='head'):
    n=rig[b][e];return X[vg(n['cube_name'])].mean(0) if n['strategy']=='CUBE' else X[n.get('vertex_indices',[n.get('vertex_index')])].mean(0)
def rot(ax,a):
    x,y,z=ax/np.linalg.norm(ax);K=np.array([[0,-z,y],[z,0,-x],[-y,x,0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def curl(X,side,amt):
    k=joint(X,'index_01'+side)-joint(X,'pinky_01'+side);sg=-1 if side=='_l' else 1;Y=X.copy()
    for fi,f in enumerate(('thumb','index','middle','ring','pinky')):
        M=np.eye(3);Tr=np.zeros(3);acc=np.zeros((NV,3));tw=np.zeros(NV)
        for j in(1,2,3):
            n=f'{f}_0{j}';p=joint(X,n+side);ax=k*sg if f!='thumb' else (joint(X,'middle_01'+side)-joint(X,'hand'+side))*sg
            q=M@p+Tr;M=M@rot(ax,amt[fi][j-1]);Tr=q-M@p;w=np.zeros(NV)
            for i,a in W0[n+side]: w[i]=a
            acc+=w[:,None]*(X@M.T+Tr);tw+=w
        Y=Y*(1-tw[:,None])+acc
    return Y
def quads(f,u):
    f=f.astype(int);u=u.astype(int);t=np.concatenate([f[:,[0,1,2]],f[:,[0,2,3]]]);v=np.concatenate([u[:,[0,1,2]],u[:,[0,2,3]]]);ok=(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2]);return t[ok],v[ok]
def mhclo(path):
    sc={};vs=[];de=[];mode=''
    for l in open(path,errors='ignore'):
        p=l.split()
        if not p or p[0][0]=='#': continue
        if p[0] in('x_scale','y_scale','z_scale'): sc[p[0][0]]=(int(p[1]),int(p[2]),float(p[3]))
        elif p[0]=='verts': mode='v'
        elif p[0]=='delete_verts': mode='d'
        elif p[0]=='weights': mode=''
        elif re.match(r'^-?\d',p[0]):
            if mode=='v': vs.append([int(p[0])]*3+[1,0,0,0,0,0] if len(p)==1 else [float(x) for x in p[:9]])
            elif mode=='d':
                for x in ' '.join(p).replace(' - ','-').split():
                    if '-' in x: a,b=x.split('-');de+=range(int(a),int(b)+1)
                    else: de.append(int(x))
    v=np.array(vs);return sc,v[:,:3].astype(int),v[:,3:6],v[:,6:9],de
EX={'open':{'mouth-open':.8},'shut':{'eye-left-closure':1,'eye-right-closure':1}}
OUT=[];blob=b''
def put(a):
    global blob;o=len(blob);b=a.tobytes();blob+=b+b'\0'*(-len(b)%4);return [o,len(a.ravel())]
def person(name,g,age,fat,mod,cl,grip_r=0,grip_l=0):
    X=V0.copy()
    for a,k in(('young',1-age),('old',age)):
        if k:
            tg(X,f'macrodetails/asian-{g}-{a}',k)
            for w,kw in(('averageweight',1-abs(fat)),('maxweight' if fat>0 else 'minweight',abs(fat))):
                if kw: tg(X,f'macrodetails/universal-{g}-{a}-averagemuscle-{w}',k*kw)
    for n,k in mod: tg(X,n,k)
    rel=[[.05,.1,.15],[.25,.35,.25],[.3,.4,.3],[.35,.45,.3],[.4,.45,.3]];gr=[[.2,.4,.5],[1.0,1.3,.7],[1.05,1.35,.75],[1.1,1.35,.75],[1.15,1.35,.75]]
    X=curl(X,'_r',gr if grip_r else rel);X=curl(X,'_l',gr if grip_l else rel)
    E={}
    for e,d in EX.items():
        x=np.zeros_like(X)
        for n,k in d.items(): tg(x,'expression/units/asian/'+n,k)
        E[e]=x
    J=np.array([joint(X,b) for b in B]);tip={b:joint(X,b,'tail') for b in('head','hand_l','hand_r','ball_l','ball_r')}
    raw=[];dele=[]
    for mat,d in cl:
        fn=[x for x in os.listdir(D+d) if x.endswith('.mhclo')][0];sc,ix,bw,of,de=mhclo(D+d+'/'+fn);z=np.load(D+d+'/'+fn[:-6]+'.npz',allow_pickle=True);k=np.ones(3)
        for i,a in enumerate('xyz'):
            if a in sc: k[i]=abs(X[sc[a][0],i]-X[sc[a][1],i])/sc[a][2]
        co=(X[ix]*bw[:,:,None]).sum(1)+of*k;w=(W[ix]*bw[:,:,None]).sum(1);w/=np.maximum(w.sum(1,keepdims=True),1e-6);dele+=[] if mat=='shoe' and g=='female' else de;t,u=quads(z['fvert'],z['fuvs']);raw.append((mat,co,w,{e:(x[ix]*bw[:,:,None]).sum(1) for e,x in E.items()},t,u,z['texco']))
    t,u=quads(BS['fvert'],BS['fuvs']);ok=np.zeros(NV,bool);ok[vg('body')]=1;ok[dele]=0;yn=J[B.index('neck_01')][1];hw=W[:,[B.index('hand_l'),B.index('hand_r')]].sum(1);ok&=(hw>.03)|((X[:,1]>yn-.07)&(np.abs(X[:,0])<.13))|((g=='female')&(X[:,1]<J[B.index('calf_l')][1]+.1));k=ok[t].all(1);raw.insert(0,('skin',X,W,E,t[k],u[k],BS['texco']))
    gy=min(r[1][np.unique(r[4])][:,1].min() for r in raw);P=[];Ws=[];U=[];I=[];O={e:[] for e in EX};parts=[];n=0;fi=0
    for mat,co,w,ex,t,u,uv in raw:
        q,inv=np.unique(np.stack([t.ravel(),u.ravel()],1),axis=0,return_inverse=True);vi,ui=q[:,0],q[:,1];P.append(co[vi]);Ws.append(w[vi]);U.append(uv[ui])
        for e in EX: O[e].append(ex[e][vi])
        i=inv.ravel()+n;I.append(i);parts.append([mat,fi,len(i)]);fi+=len(i);n+=len(vi)
    P=np.vstack(P)-[0,gy,0];J=J-[0,gy,0];Wt=np.vstack(Ws);I=np.concatenate(I);idx=np.argsort(-Wt,1)[:,:4];wv=np.take_along_axis(Wt,idx,1);wv/=wv.sum(1,keepdims=True);q=np.round(wv*255).astype(int);q[:,0]+=255-q.sum(1);assert n<65536
    dl=lambda a:np.diff(a,axis=0,prepend=0)
    o=dict(name=name,n=n,parts=parts,p=put(dl(np.round(P*12000).astype(int)).astype('<i2').T.copy()),uv=put(dl(np.round(np.clip(np.vstack(U),0,1)*4095).astype(int)).astype('<i2').T.copy()),i=put((dl(I)&0xffff).astype('<u2')),si=put(idx.astype('u1').T.copy()),sw=put(q.astype('u1').T.copy()),J=J.round(5).tolist(),tip={k:(v-[0,gy,0]).round(4).tolist() for k,v in tip.items()},eye=(X[vg('helper-l-eye')].mean(0)-[0,gy,0]).round(4).tolist())
    for e in EX: a=np.vstack(O[e]);k=np.where(np.abs(a).max(1)>3e-4)[0];o[e]=[put(k.astype('<u2')),put(np.round(a[k]*3e4).astype('<i2'))]
    OUT.append(o);print(name,n,len(I)//3,'身長',P[:,1].max().round(2),[(p[0],p[2]//3) for p in parts])
C='clothes/'
person('man','male',.15,-.1,[('head/head-round',.8)],[('suit',C+'male_elegantsuit01'),('shoe',C+'shoes03'),('brow','eyebrows/eyebrow002'),('eye','eyes/low-poly')])
person('guard','male',.72,.25,[],[('suit',C+'male_elegantsuit01'),('shoe',C+'shoes03'),('hair','hair/short04'),('brow','eyebrows/eyebrow003'),('eye','eyes/low-poly')],1,1)
person('woman','female',.1,0,[('head/head-round',.4)],[('fsuit',C+'female_elegantsuit01'),('shoe',C+'shoes03'),('hair','hair/bob01'),('brow','eyebrows/eyebrow009'),('eye','eyes/low-poly')])
h=json.dumps(dict(B=B,P=PAR,c=OUT),separators=(',',':')).encode();h+=b' '*(-len(h)%4);z=gzip.compress(np.array([len(h)],'<u4').tobytes()+h+blob,9);open('../body.bin','wb').write(z);print('body.bin',len(z)//1024,'KB')
os.makedirs('../tex',exist_ok=True)
def tex(n,src,s,q,al=False,f=None):
    i=Image.open(D+src).convert('RGBA' if al else 'RGB').resize((s,s),Image.LANCZOS);i=f(i) if f else i;i.save(f'../tex/{n}.webp',quality=q,method=6);print(n,os.path.getsize(f'../tex/{n}.webp')//1024,'KB')
S='skins/textures/';dif=lambda d:d+'/'+[x for x in os.listdir(D+d) if x.endswith('diffuse.png') or x.endswith('.png')][0]
tex('suit',C+'male_elegantsuit01/male_elegantsuit01_diffuse.png',1024,72);tex('fsuit',C+'female_elegantsuit01/female_elegantsuit01_diffuse.png',512,70);tex('shoe',C+'shoes03/shoes03_diffuse.png',256,65)
tex('skin_guard',S+'old_lightskinned_male_diffuse2.png',1024,78);tex('skin_man',S+'middleage_lightskinned_male_diffuse2.png',1024,74);tex('skin_woman',S+'young_lightskinned_female_diffuse2.png',512,70)
for n,d in(('hair_guard','hair/short04'),('hair_woman','hair/bob01'),('brow_man','eyebrows/eyebrow002'),('brow_guard','eyebrows/eyebrow003')): print(os.listdir(D+d));tex(n,dif(d),256,65,True)
print([x for x in os.listdir(D+'eyes/materials')]);tex('eye','eyes/materials/brown_eye.png',256,70)
