# 人をつくる。MakeHuman の同梱素材（CC0）から、体つき・服・髪・表情を組み立て、寝た姿勢や立った姿勢にして glTF に書き出す
import numpy as np,json,re,os,struct,sys
from PIL import Image
D='/tmp/w/deb/usr/share/makehuman/data/';RIG='/tmp/w/mpfb/src/mpfb/data/rigs/standard/'
TG=np.load('/tmp/w/mh/makehuman/data/targets.npz',allow_pickle=True)
B=np.load(D+'3dobjs/base.npz',allow_pickle=True)
gn=B['fgstr'].tobytes().decode('latin1');gi=list(B['fgidx'])+[len(B['fgstr'])];GN=[gn[gi[i]:gi[i+1]].strip('\0') for i in range(len(gi)-1)]
bones=json.load(open(RIG+'rig.default.json'));bones=bones.get('bones',bones);W=json.load(open(RIG+'weights.default.json'))['weights'];BN=list(bones);BI={b:i for i,b in enumerate(BN)}
NV=len(B['coord']);BW=np.zeros((NV,len(BN)),np.float32)
for b,l in W.items():
    if b in BI and l: a=np.array(l);BW[a[:,0].astype(int),BI[b]]=a[:,1]
s=BW.sum(1);BW[s>0]/=s[s>0][:,None];BW[s==0,BI['root']]=1
def tgt(co,n,k=1.):
    i=TG['targets/'+n+'.index'];v=TG['targets/'+n+'.vector'];co[i]+=v.astype(np.float32)*(1e-3 if v.dtype.kind=='i' else 1)*k
def quads(f,uv):
    f=f.astype(int);uv=uv.astype(int);t=np.concatenate([f[:,[0,1,2]],f[:,[0,2,3]]]);u=np.concatenate([uv[:,[0,1,2]],uv[:,[0,2,3]]])
    ok=(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2]);return t[ok],u[ok]
def vg(name): # グループの頂点
    g=GN.index(name);return np.unique(B['fvert'][B['group']==g])
def mhclo(path):
    sc={};vs=[];dele=[];mode=''
    for l in open(path,errors='ignore'):
        p=l.split()
        if not p or p[0][0]=='#':continue
        if p[0] in('x_scale','y_scale','z_scale'):sc[p[0][0]]=(int(p[1]),int(p[2]),float(p[3]));continue
        if p[0]=='verts':mode='v';continue
        if p[0]=='delete_verts':mode='d';continue
        if re.match(r'^-?\d',p[0]):
            if mode=='v':
                if len(p)==1:vs.append([int(p[0])]*3+[1,0,0,0,0,0])
                else:vs.append([float(x) for x in p[:9]])
            elif mode=='d':
                q=' '.join(p).replace(' - ','-').split()
                for x in q:
                    if '-' in x:a,b=x.split('-');dele+=range(int(a),int(b)+1)
                    else:dele.append(int(x))
        elif p[0]=='weights':mode=''
    vs=np.array(vs);return sc,vs[:,:3].astype(int),vs[:,3:6],vs[:,6:9],dele
def rot(axis,a):
    axis=np.array(axis,float);axis/=np.linalg.norm(axis);K=np.array([[0,-axis[2],axis[1]],[axis[2],0,-axis[0]],[-axis[1],axis[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def between(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);c=np.cross(a,b);n=np.linalg.norm(c);return np.eye(3) if n<1e-6 else rot(c,np.arctan2(n,a@b))
EX={ # 表情。MakeHuman の顔の部品の足し算
 'blink':{'eye-left-closure':1,'eye-right-closure':1},
 'iya':{'eyebrows-left-down':.55,'eyebrows-right-down':.35,'eye-left-slit':.8,'eye-right-slit':.8,'mouth-compression':.6,'mouth-depression':.8,'nose-compression':.3},
 'kuru':{'eyebrows-left-down':1,'eyebrows-right-down':1,'eyebrows-left-inner-up':.7,'eyebrows-right-inner-up':.7,'eye-left-closure':.93,'eye-right-closure':.93,'mouth-retraction':.35,'mouth-depression-retraction':.9,'mouth-open':.12,'nose-compression':.9,'neck-platysma':.9},
 'open':{'mouth-open':.62},
}
class Hito:
    def __init__(s,o):
        s.o=o;co=B['coord'].astype(np.float32).copy();g='male' if o['g']=='m' else 'female';age=o.get('age',0) # 0若い 1年より
        fat=o.get('fat',0);mus=o.get('mus',.5)
        for a,k in(('young',1-age),('old',age)):
            if k<=0:continue
            tgt(co,f'macrodetails/asian-{g}-{a}',k*.92);tgt(co,f'macrodetails/caucasian-{g}-{a}',k*.08)
            for m,km in(('averagemuscle',1-abs(mus-.5)*2),('maxmuscle' if mus>.5 else 'minmuscle',abs(mus-.5)*2)):
                for w,kw in(('averageweight',1-abs(fat)),('maxweight' if fat>0 else 'minweight',abs(fat))):
                    if km*kw>0:tgt(co,f'macrodetails/universal-{g}-{a}-{m}-{w}',k*km*kw)
        for n,k in o.get('mod',{}).items():tgt(co,n,k)
        s.co=co;s.g=g;s.parts=[];s.expr={}
        for e,d in EX.items():
            x=np.zeros_like(co)
            for n,k in d.items():tgt(x,f'expression/units/asian/{n}',k)
            s.expr[e]=x
        s.jo={b:(co[vg(bones[b]['head']['cube_name'])].mean(0) if bones[b]['head']['strategy']=='CUBE' else co[bones[b]['head'].get('vertex_indices',[bones[b]['head'].get('vertex_index',0)])].mean(0)) for b in BN}
        s.M={b:np.eye(4) for b in BN}
    def turn(s,b,R): # 骨 b から先を、いまの関節の位置を中心に回す
        M=s.M[b];j=(M@np.append(s.jo[b],1))[:3];T=np.eye(4);T[:3,:3]=R;T[:3,3]=j-R@j
        ch=[b]
        for x in BN: # 子孫
            p=x
            while p and p!=b:p=bones[p].get('parent')
            if p==b and x!=b:ch.append(x)
        for c in ch:s.M[c]=T@s.M[c]
    def at(s,b):return (s.M[b]@np.append(s.jo[b],1))[:3]
    def lie(s):
        for k,S in((1,'L'),(-1,'R')):
            r=rot([0,0,1],-k*.16);s.turn('shoulder01.'+S,r)
            a=s.at('upperarm01.'+S);w=s.at('lowerarm01.'+S);s.turn('upperarm01.'+S,between(w-a,np.array([k*.13,-1,-.03])))
            a=s.at('lowerarm01.'+S);w=s.at('wrist.'+S);s.turn('lowerarm01.'+S,between(w-a,np.array([k*.05,-1,.02])))
            s.turn('lowerarm02.'+S,rot([0,1,0],-k*.7));s.turn('wrist.'+S,rot([0,1,0],-k*.5))
            for f in range(1,6):
                for q in(1,2,3):
                    b=f'finger{f}-{q}.{S}'
                    if b in BI and f>1:s.turn(b,rot([1,0,0],-.16))
            a=s.at('upperleg01.'+S);w=s.at('foot.'+S);s.turn('upperleg01.'+S,between(w-a,np.array([(k*.62-a[0]),w[1]-a[1],w[2]-a[2]])))
            s.turn('foot.'+S,rot([1,0,0],.5)@rot([0,1,0],k*.22))
        s.turn('head',rot([0,1,0],s.o.get('yaw',0))@rot([1,0,0],s.o.get('nod',.06)))
    def fumu(s): # 片足を上げて、いま踏もうとしている人
        for k,S in((1,'L'),(-1,'R')):
            a=s.at('upperarm01.'+S);w=s.at('lowerarm01.'+S);s.turn('upperarm01.'+S,between(w-a,np.array([k*.5,-1,.25*k])))
            a=s.at('lowerarm01.'+S);w=s.at('wrist.'+S);s.turn('lowerarm01.'+S,between(w-a,np.array([k*.25,-.8,.6])))
        a=s.at('upperleg01.R');w=s.at('lowerleg01.R');s.turn('upperleg01.R',between(w-a,np.array([-.02,-.62,1.])))
        a=s.at('lowerleg01.R');w=s.at('foot.R');s.turn('lowerleg01.R',between(w-a,np.array([.03,-1,.12])))
        s.turn('neck01',rot([1,0,0],.3));s.turn('head',rot([1,0,0],.35))
    def ashi(s,S,z,y,x=None,foot=0): # 片足の足首を (x,y,z) に置く。ひざは前へ曲がる
        k=1 if S=='L' else -1;a=s.at('upperleg01.'+S);kn=s.at('lowerleg01.'+S);f=s.at('foot.'+S);l1=np.linalg.norm(kn-a);l2=np.linalg.norm(f-kn)
        g=np.array([k*1.15 if x is None else x,y,z]);d=g-a;L=min(np.linalg.norm(d),l1+l2-.02);u=d/np.linalg.norm(d);c=(l1*l1+L*L-l2*l2)/(2*l1*L);fw=np.array([k*.08,0,1.]);fw-=u*(fw@u);fw/=np.linalg.norm(fw)
        K=a+u*l1*c+fw*l1*np.sqrt(max(0,1-c*c));s.turn('upperleg01.'+S,between(kn-a,K-a));kn=s.at('lowerleg01.'+S);f=s.at('foot.'+S);s.turn('lowerleg01.'+S,between(f-kn,a+u*L-kn))
        R=s.M['foot.'+S][:3,:3];s.turn('foot.'+S,rot([1,0,0],foot)@R.T)
    def aruku(s,n): # 歩く4つの形。0=右足を前へ運ぶ 1=右足が着いた 2=左足を前へ運ぶ 3=左足が着いた
        F,O=('R','L') if n<2 else ('L','R');y=s.at('foot.L')[1];h=2.325;sw=.45 if n%2 else 0
        for k,S in((1,'L'),(-1,'R')):
            g=sw*(-1 if S==F else 1);a=s.at('upperarm01.'+S);w=s.at('lowerarm01.'+S);s.turn('upperarm01.'+S,between(w-a,np.array([k*.28,-1,g-.02])))
            a=s.at('lowerarm01.'+S);w=s.at('wrist.'+S);s.turn('lowerarm01.'+S,between(w-a,np.array([k*.1,-1,.28+g])))
        if n%2:s.ashi(F,h,y+.37);s.ashi(O,-h,y+.62,foot=.35)
        else:s.ashi(O,0,y+.03);s.ashi(F,1.7,y+1.75,foot=-.12)
        s.turn('neck01',rot([1,0,0],.22));s.turn('head',rot([1,0,0],.25))
    def skin(s,co,w):
        A=np.stack([s.M[b] for b in BN]);M=np.einsum('vb,bij->vij',w,A);return np.einsum('vij,vj->vi',M,np.c_[co,np.ones(len(co))])[:,:3],M[:,:3,:3]
    def proxy(s,d,name=None):
        f=[x for x in os.listdir(D+d) if x.endswith('.mhclo')];f=(name+'.mhclo') if name else f[0]
        sc,ix,bw,of,dele=mhclo(D+d+'/'+f);z=np.load(D+d+'/'+f[:-6]+'.npz',allow_pickle=True)
        k=np.ones(3)
        for i,a in enumerate('xyz'):
            if a in sc:k[i]=abs(s.co[sc[a][0],i]-s.co[sc[a][1],i])/sc[a][2]
        co=(s.co[ix]*bw[:,:,None]).sum(1)+of*k;w=(BW[ix]*bw[:,:,None]).sum(1);w/=np.maximum(w.sum(1,keepdims=True),1e-6)
        ex={e:(x[ix]*bw[:,:,None]).sum(1) for e,x in s.expr.items()}
        t,u=quads(z['fvert'],z['fuvs']);return dict(co=co,w=w,ex=ex,t=t,u=u,uv=z['texco'],dele=dele)
    def body(s,dele,keep):
        t,u=quads(B['fvert'],B['fuvs']);g=np.concatenate([B['group']]*2) if len(t)==2*len(B['group']) else None
        bodyv=np.zeros(NV,bool);bodyv[vg('body')]=1;dl=np.zeros(NV,bool);dl[dele]=1;ok=bodyv[t].all(1)&~dl[t].all(1)&keep(s.co)[t].all(1)
        return dict(co=s.co,w=BW,ex=s.expr,t=t[ok],u=u[ok],uv=B['texco'])
    def add(s,name,m,morph=False,grow=0):
        # 頂点を「位置+UV」ごとにまとめ直す
        key=np.stack([m['t'].ravel(),m['u'].ravel()],1);uq,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel()
        vi,ui=uq[:,0],uq[:,1];P,R=s.skin(m['co'],m['w']);t=m['t']
        n=np.zeros_like(P);fn=np.cross(P[t[:,1]]-P[t[:,0]],P[t[:,2]]-P[t[:,0]])
        for i in range(3):np.add.at(n,t[:,i],fn)
        n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);P=P+n*grow
        ex={e:np.einsum('vij,vj->vi',R,x) for e,x in m['ex'].items()} if morph else {}
        s.parts.append(dict(name=name,p=P[vi]*.1,n=n[vi],uv=m['uv'][ui].copy(),i=inv.reshape(-1,3),ex={e:x[vi]*.1 for e,x in ex.items()},w=m['w'][vi]))
        return s.parts[-1]
def lying(P): # 立った姿勢 → あおむけ。頭が +x、上が +y、体の左右が z
    return np.stack([P[:,1],P[:,2],P[:,0]],1)
def write(path,nodes):
    bin=b'';bv=[];ac=[];me=[];no=[];mats=[]
    def acc(a,ct,ty,tg,mm=False):
        nonlocal bin;b=a.tobytes();bv.append(dict(buffer=0,byteOffset=len(bin),byteLength=len(b),target=tg));bin+=b+b'\0'*(-len(b)%4)
        d=dict(bufferView=len(bv)-1,componentType=ct,count=len(a),type=ty)
        if mm:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
        ac.append(d);return len(ac)-1
    for n,parts in nodes:
        for p in parts:
            at=dict(POSITION=acc(p['p'].astype('<f4'),5126,'VEC3',34962,1),NORMAL=acc(p['n'].astype('<f4'),5126,'VEC3',34962),TEXCOORD_0=acc(p['uv'].astype('<f4'),5126,'VEC2',34962))
            if 'c' in p:at['COLOR_0']=acc(p['c'].astype('<f4'),5126,'VEC3',34962)
            pr=dict(attributes=at,indices=acc(p['i'].ravel().astype('<u4'),5125,'SCALAR',34963),material=len(mats))
            if p['ex']:pr['targets']=[dict(POSITION=acc(x.astype('<f4'),5126,'VEC3',34962,1),**({'NORMAL':acc(p['en'][k].astype('<f4'),5126,'VEC3',34962)} if 'en' in p else {})) for k,x in p['ex'].items()]
            mats.append(dict(name=n+'_'+p['name'],doubleSided=True));m=dict(primitives=[pr],name=n+'_'+p['name'])
            if p['ex']:m['weights']=[0]*len(p['ex']);m['extras']=dict(targetNames=list(p['ex']))
            me.append(m);no.append(dict(mesh=len(me)-1,name=n+'_'+p['name']))
    j=json.dumps(dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=list(range(len(no))))],nodes=no,meshes=me,materials=mats,accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(bin))])).encode();j+=b' '*(-len(j)%4)
    open(path,'wb').write(struct.pack('<III',0x46546C67,2,12+8+len(j)+8+len(bin))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(bin),0x004E4942)+bin)
