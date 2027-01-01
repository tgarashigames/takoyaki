# people.py が出した人を、../hito.bin（形。gzip）と ../img/<名前>.webp（絵。左が体、右上が頭、右下が髪）にまとめる
#   python pack.py <people.py の出力> <meshoptimizer を入れた場所>
import numpy as np,json,gzip,subprocess,sys,os
from PIL import Image
I,B=sys.argv[1],sys.argv[2];H=os.path.dirname(os.path.abspath(__file__))+'/../';os.makedirs(H+'img',exist_ok=True)
C=[('sara','Business_Male_02'),('hage','Business_Male_04'),('jii','Male_Adult_03'),('aka','Male_Adult_10'),('jak','Male_Adult_07'),('hishi','Male_Adult_13'),('ao','Male_Adult_17'),('suit','Business_Female_03'),('dan','Female_Adult_09'),('wan','Female_Adult_11'),('knit','Female_Adult_14'),('nag','Female_Adult_15'),('kakari','Pilot_Male_01')]
bin=b'';J=[]
def put(a):
    global bin;o=len(bin);bin+=a.tobytes();bin+=b'\0'*(-len(bin)%4);return [o,a.size]
def dl(a,q):a=np.round(a*q).astype(np.int32);d=np.diff(a,axis=0,prepend=0);return put(d.T.ravel().astype(np.int16))
T=0
for n,f in C:
    D=np.load(f'{I}/{f}.npz');t=D['t'].astype(np.uint32);P=D['p0'].astype(np.float32);open('/tmp/_p','wb').write(P.tobytes());open('/tmp/_t','wb').write(t.tobytes());open('/tmp/_u','wb').write(D['uv'].astype(np.float32).tobytes());open('/tmp/_k','wb').write(D['tk'].astype(np.uint32).tobytes())
    js='''const fs=require("fs"),{MeshoptSimplifier:S,MeshoptEncoder:E}=require("meshoptimizer"),rd=(f,A)=>{const b=fs.readFileSync(f);return new A(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
    (async()=>{await S.ready;await E.ready;const P=rd("/tmp/_p",Float32Array),T=rd("/tmp/_t",Uint32Array),U=rd("/tmp/_u",Float32Array),K=rd("/tmp/_k",Uint32Array),out=[];for(const[k,N]of[[0,2000],[1,1600],[2,330]]){const I=[];for(let i=0;i<K.length;i++)if(K[i]===k)I.push(T[i*3],T[i*3+1],T[i*3+2]);if(!I.length)continue;const[r]=S.simplifyWithAttributes(new Uint32Array(I),P,3,U,2,[.25,.25],null,Math.min(I.length,N*3),.03,k<2?["LockBorder"]:[]);out.push(...r)}
    const ix=new Uint32Array(out);const[rm,u]=E.reorderMesh(ix,true,true);fs.writeFileSync("/tmp/_o",Buffer.from(ix.buffer));const o=new Uint32Array(u);rm.forEach((a,i)=>{if(a!==0xffffffff)o[a]=i});fs.writeFileSync("/tmp/_m",Buffer.from(o.buffer))})()'''
    subprocess.run(['node','-e',js],cwd=B,check=True);ix=np.fromfile('/tmp/_o',np.uint32);m=np.fromfile('/tmp/_m',np.uint32)
    uv=D['uv'][m].copy();uv[:,1]=1-uv[:,1];uv=np.clip(uv,0.002,.998);k=D['k'][m]
    uv=np.where((k==0)[:,None],uv*[.5,1],np.where((k==1)[:,None],uv*[.5,.75]+[.5,0],uv*[.5,.25]+[.5,.75]))
    c=dict(n=n,f=f.startswith(('Female','Business_F')),nv=len(m),p=dl(P[m],4000),uv=dl(uv,8191),i=put(np.diff(ix.astype(np.int32),prepend=0).astype(np.int16)),neck=np.round(D['neck'],4).tolist(),hw=put((D['hw'][m]*255).astype(np.uint8)),z=put(np.where(k==0,D['dom'][m],np.where(k==1,4,5)).astype(np.uint8)))
    for e in('open','strain'):
        if e in D:
            x=D[e][m];q=np.where(np.abs(x).max(1)>2e-4)[0];c[e]=[put(q.astype(np.uint16)),put(np.round(x[q]*20000).astype(np.int16).ravel())]
    if 'p1' in D:c['p1']=dl(D['p1'][m],4000);c['hz']=[float(D['p0'][m][:,2].min()),float(D['p1'][m][:,2].min())]
    if 'p1' in D:q=D['hw'][m]>.9;c['nd']=np.round((D['p1'][m]-P[m])[q].mean(0),4).tolist()
    im=Image.new('RGBA',(1024,512),(0,0,0,255))
    def g(k,s):return Image.open(f'{I}/{f}_{k}.png').convert('RGBA').resize(s,Image.LANCZOS)
    b=g('body',(512,512))
    im.paste(b,(0,0));im.paste(g('head',(512,384)),(512,0))
    if os.path.exists(f'{I}/{f}_opacity.png'):
        o=np.array(g('opacity',(512,128)));a=o[:,:,3:]/255.;mc=(o[:,:,:3]*a).sum((0,1))/a.sum();o[:,:,:3]=o[:,:,:3]*a+mc*(1-a);im.paste(Image.fromarray(o),(512,384))
    A=np.array(im.convert('RGB'));z=D['dom'][m]
    c['rc']=[np.median(A[np.clip((uv[q,1]*512).astype(int),0,511),(uv[q,0]*1024).astype(int)],0).astype(int).tolist() for q in((k==0)&(z==1),(k==0)&(z==2))] # もとの服の色（上、下）
    c['top']=round(float(P[m][:,1].max()),3);J.append(c)
    im.save(H+f'img/{n}.webp',quality=58,alpha_quality=40,method=6);T+=os.path.getsize(H+f'img/{n}.webp');print(n,len(m),len(ix)//3,os.path.getsize(H+f'img/{n}.webp'))
h=json.dumps(J,separators=(',',':')).encode();h+=b' '*(-len(h)%4);z=gzip.compress(len(h).to_bytes(4,'little')+h+bin,9,mtime=0);open(H+'hito.bin','wb').write(z);print('bin',len(z),'tex',T)
