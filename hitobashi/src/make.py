from hito import *
import sys
K='clothes/';H='hair/'
ALL={
 'sara':dict(g='m',age=.45,fat=.15,cl=[(K+'male_elegantsuit01',None),(K+'shoes03',None)],hair=H+'short01',skin='middleage_lightskinned_male_diffuse2',brow='eyebrow001',yaw=.12),
 'bob':dict(g='f',age=.05,fat=-.1,cl=[(K+'female_casualsuit01',None),(K+'shoes05',None)],hair=H+'bob01',skin='young_lightskinned_female_diffuse2',brow='eyebrow009',yaw=-.1),
 'oji':dict(g='m',age=.9,fat=.1,cl=[(K+'male_worksuit01',None),(K+'shoes01',None)],hair=H+'short04',skin='old_lightskinned_male_diffuse2',brow='eyebrow003',yaw=.2),
 'ol':dict(g='f',age=.4,fat=0,cl=[(K+'female_elegantsuit01',None),(K+'shoes03',None)],hair=H+'ponytail01',skin='middleage_lightskinned_female_diffuse2',brow='eyebrow009',yaw=.05),
 'jak':dict(g='m',age=.1,fat=-.2,cl=[(K+'male_casualsuit05',None),(K+'shoes06',None)],hair=H+'short03',skin='young_lightskinned_male_diffuse2',brow='eyebrow002',yaw=-.18),
 'oba':dict(g='f',age=.9,fat=.35,cl=[(K+'female_elegantsuit01',None),(K+'shoes01',None)],hair=H+'bob02',skin='old_lightskinned_female_diffuse2',brow='eyebrow009',yaw=.1),
 'deb':dict(g='m',age=.4,fat=.85,cl=[(K+'male_casualsuit01',None),(K+'shoes02',None)],hair=H+'short02',skin='middleage_lightskinned_male_diffuse2',brow='eyebrow005',yaw=0),
 'lon':dict(g='f',age=.15,fat=-.05,cl=[(K+'female_casualsuit01',None),(K+'shoes02',None)],hair=H+'long01',skin='young_lightskinned_female_diffuse2',brow='eyebrow009',yaw=.15),
}
def diff(d):
    f=[x for x in os.listdir(D+d) if x.endswith('.mhmat')][0]
    for l in open(D+d+'/'+f):
        if l.startswith('diffuseTexture'):return D+d+'/'+l.split(None,1)[1].strip()
def build(n,o,pose='lie',shoes=True):
    h=Hito(o);h.aruku(pose) if isinstance(pose,int) else getattr(h,pose)();dele=[]
    for i,(c,_) in enumerate(o['cl']):
        nm=None
        if 'shoes' in c and not shoes:continue
        m=h.proxy(c,nm);dele+=m['dele'];h.add('sh' if 'shoes' in c else 'cl',m)['tex']=diff(c)
    b=h.body(dele,lambda c:np.ones(len(c),bool));h.add('skin',b,True)['tex']=D+'skins/textures/'+o['skin']+'.png'
    for nm,d,mo in(('hair',o['hair'],False),('brow','eyebrows/'+o['brow'],True),('lash','eyelashes/eyelashes01',True),('eye','eyes/low-poly',False),('teeth','teeth/teeth_base',True)):
        m=h.proxy(d);h.add(nm,m,mo)['tex']=D+'eyes/materials/brown_eye.png' if nm=='eye' else D+'teeth/materials/'+[x for x in os.listdir(D+'teeth/materials') if x.endswith('.png')][0] if nm=='teeth' else diff(d)
    for p in h.parts:
        if pose=='lie':p['p']=lying(p['p']);p['n']=lying(p['n']);p['ex']={k:lying(v) for k,v in p['ex'].items()}
    return h

W_='/tmp/w/out/';os.makedirs(W_,exist_ok=True)
from PIL import ImageFilter,ImageChops
def save(im,n,q=64):im.save(W_+n+'.webp',quality=q,method=6);return os.path.getsize(W_+n+'.webp')
def hsv(a):
    mx=a.max(2);mn=a.min(2);d=mx-mn+1e-6;r,g,b=a[:,:,0],a[:,:,1],a[:,:,2];h=np.where(mx==r,(g-b)/d%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))/6;return h,d/np.maximum(mx,1e-6),mx
def recolor(a,mask,col): # 明るさの模様を残して色だけ変える
    L=a.mean(2);m=L[mask].mean();a=a.copy();a[mask]=np.clip(np.array(col)*(L[mask]/m)[:,None],0,1);return a
def cloth(n,d):
    im=Image.open(diff(d)).convert('RGB');a=np.asarray(im)/255.;f=D+d+'/'+d.split('/')[-1]+'_ao.png'
    H=a.shape[0]
    if 'female_casualsuit01' in d: # 胸の丸い印を消す
        x0,x1,y0,y1=[int(v*H) for v in(.70,.88,.145,.315)];src=a[y0:y1,int(.15*H):int(.15*H)+x1-x0];a=a.copy();k=np.zeros((H,H));k[y0+12:y1-12,x0+12:x1-12]=1;k=np.asarray(Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.GaussianBlur(8)))/255.
        b=a.copy();b[y0:y1,x0:x1]=src;a=a*(1-k[:,:,None])+b*k[:,:,None]
        h,s_,v=hsv(a);top=np.zeros((H,H),bool);top[:int(.43*H)]=1;top[int(.56*H):,int(.72*H):]=1;c=top&(s_>.25);a=recolor(a,c,{'bob':(.83,.80,.74),'lon':(.72,.50,.16)}[n])
    if n=='oba':h,s_,v=hsv(a);c=(s_>.25);a=recolor(a,c,(.45,.36,.50));L=a.mean(2);a=np.clip(a*1.35+.03,0,1)
    if n=='sara':a=np.clip(a*np.array([1.0,1.12,1.5])+[0,.005,.03],0,1)
    if os.path.exists(f):ao=np.asarray(Image.open(f).convert('L').resize((H,H)))/255.;a=a*(.35+.65*ao)[:,:,None]
    return Image.fromarray((a*255).astype('uint8')).resize((1024,1024),3)
HX=(.63,1.,.175,.88) # 顔まわり（画像の上からの割合）
def skinatlas(f):
    im=Image.open(f).convert('RGB');S=im.size[0];o=Image.new('RGB',(1024,1024),(214,170,140));o.paste(im.crop([int(v*S) for v in(HX[0],HX[2],HX[1],HX[3])]).resize((548,1024),3),(0,0));o.paste(im.resize((476,476),3),(548,0));return o
def skinuv(p):
    uv=p['uv'];u,v=uv[:,0],1-uv[:,1];hd=(u>HX[0])&(v>HX[2])&(v<HX[3]);t=p['i'];ok=hd[t].all(1)
    # 頭の三角形と、ほかの三角形で頂点を分ける
    A=np.unique(t[ok]);Bk=np.unique(t[~ok]);mp1=np.zeros(len(uv),int);mp2=np.zeros(len(uv),int);mp1[A]=np.arange(len(A));mp2[Bk]=np.arange(len(Bk))+len(A);ix=np.r_[A,Bk]
    U=np.r_[(u[A]-HX[0])/(HX[1]-HX[0])*548/1024,(u[Bk]*476+548)/1024];V=np.r_[(v[A]-HX[2])/(HX[3]-HX[2]),v[Bk]*476/1024]
    p['uv']=np.c_[U,V];p['p']=p['p'][ix];p['n']=p['n'][ix];p['ex']={k:x[ix] for k,x in p['ex'].items()};p['i']=np.r_[mp1[t[ok]],mp2[t[~ok]]]
def finish(h):
    for p in h.parts:
        if p['name']=='skin':skinuv(p)
        else:p['uv']=np.c_[p['uv'][:,0],1-p['uv'][:,1]]
def sock(h): # 足の形から靴下を作る。指のあいだをうめてなめらかにする
    import bpy,bmesh
    c=h.co;y0=h.jo['foot.L'][1]
    b=h.body([],lambda q:(q[:,1]<y0+1.5)&(q[:,0]>0));vs,t=np.unique(b['t'],return_inverse=True);t=t.reshape(-1,3);P=c[vs]*.1
    me=bpy.data.meshes.new('s');me.from_pydata(P.tolist(),[],t.tolist());bm=bmesh.new();bm.from_mesh(me);bmesh.ops.holes_fill(bm,edges=[e for e in bm.edges if e.is_boundary],sides=0);bmesh.ops.triangulate(bm,faces=bm.faces);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me)
    bpy.ops.wm.read_factory_settings(use_empty=True);me=bpy.data.meshes.new('s');bm.to_mesh(me);o=bpy.data.objects.new('s',me);bpy.context.scene.collection.objects.link(o);bpy.context.view_layer.objects.active=o
    def md(t,**k):
        m=o.modifiers.new('m',t)
        for a,v in k.items():setattr(m,a,v)
        bpy.ops.object.modifier_apply(modifier=m.name)
    md('REMESH',mode='VOXEL',voxel_size=.003);md('DISPLACE',strength=.006,mid_level=0);md('REMESH',mode='VOXEL',voxel_size=.003);md('SMOOTH',factor=.5,iterations=14);md('DISPLACE',strength=-.0035,mid_level=0);md('SMOOTH',factor=.5,iterations=6);md('DECIMATE',ratio=1600/max(1,len(o.data.polygons)));md('TRIANGULATE')
    V=np.array([v.co for v in o.data.vertices]);Nn=np.array([v.normal for v in o.data.vertices]);F=np.array([list(f.vertices) for f in o.data.polygons]);return V,Nn,F
if __name__=='__main__':
    import pickle
    R=[]
    for n,o in ALL.items():
        h=build(n,o);finish(h);R.append((n,h.parts))
    # 渡る人（最後に自分を踏む人）と、遊ぶ人の足
    X=[build('sara',{**ALL['sara'],'skin':'young_lightskinned_male_diffuse2','hair':'hair/short04','fat':0,'age':.3},n,False) for n in range(4)];x=X[0]
    for a,p in enumerate(x.parts): # 歩く形を、0番からの差として持たせる
        p['ex']={};p['en']={}
        if p['name'] in('cl','skin'):
            for n in(1,2,3):q=X[n].parts[a];p['ex'][f'a{n}']=q['p']-p['p'];p['ex_n']=1;p['en'][f'a{n}']=q['n']-p['n']
    sk_=next(p for p in x.parts if p['name']=='skin');E=dict(sk_['ex']);N_=sk_['en'];sk_['ex']={**E,**{'n'+k:v for k,v in N_.items()}};finish(x);sk_['en']={k:sk_['ex'].pop('n'+k) for k in E}
    me=Hito(dict(g='m',age=.2));V,Nn,F=sock(me);J={k:(me.jo[b+'.L']*.1).tolist() for k,b in(('hip','upperleg01'),('knee','lowerleg01'),('ankle','foot'))}
    sk=dict(name='sock',p=V-np.array(J['ankle']),n=Nn,uv=np.zeros((len(V),2)),i=F,ex={})
    jn=me.proxy('clothes/male_casualsuit05');c=jn['co'];hp=me.jo['upperleg01.L'];ok=((c[jn['t']][:,:,0]>-.02)&(c[jn['t']][:,:,1]<hp[1]+.6)&(c[jn['t']][:,:,1]>me.jo['foot.L'][1]+.75)).all(1)
    jt={k:jn[k] for k in('co','w','ex','uv')};jt['t']=jn['t'][ok];jt['u']=jn['u'][ok]
    # 上着のすそを外す: ズボンの絵の範囲だけ
    uv=jn['uv'][jt['u']];q=((1-uv[:,:,1]>.555)&(uv[:,:,0]<.6)).all(1);jt['t'],jt['u']=jt['t'][q],jt['u'][q]
    p=me.add('leg',jt);p['uv']=np.c_[p['uv'][:,0],1-p['uv'][:,1]];g=lambda f:sum(p['w'][:,BI[b]] for b in BN if f(b));sh=g(lambda b:b.startswith('lowerleg'));ft=g(lambda b:b.startswith(('foot','toe')));p['c']=np.c_[1-sh-ft,sh,ft]
    an=[{s:(h_.at('foot.'+s)*.1).tolist() for s in 'LR'} for h_ in X];dL=[{s:h_.M['foot.'+s][:3,:3].tolist() for s in 'LR'} for h_ in X]
    json.dump(dict(J=J,cross=an,rot=dL,head={n:float(np.round(p_[2]['p'][:,0].max(),3)) for n,p_ in R}),open(W_+'info.json','w'))
    hard=('cl','skin','teeth')
    write(W_+'a.glb',[(n,[q for q in ps if q['name'] in hard]) for n,ps in R])
    write(W_+'b.glb',[(n,[q for q in ps if q['name'] not in hard]) for n,ps in R]+[('me',[p,sk])])
    write(W_+'c.glb',[('x',x.parts)])
    pickle.dump(R,open('/tmp/w/h/all2.pkl','wb'));T=0
    for n,o in ALL.items():
        T+=save(cloth(n,o['cl'][0][0]),'cl_'+n,70)
    for f in {o['skin'] for o in ALL.values()}|{'young_lightskinned_male_diffuse2'}:T+=save(skinatlas(D+'skins/textures/'+f+'.png'),'sk_'+f.split('_')[0]+'_'+f.split('_')[2],74)
    for s in {o['cl'][1][0] for o in ALL.values()}:T+=save(Image.open(diff(s)).convert('RGB').resize((256,256),3),'sh_'+s[-2:],60)
    for s in {o['hair'] for o in ALL.values()}:
        im=Image.open(diff(s)).convert('RGBA');T+=save(im.resize((512,512),3),'ha_'+s[5:],55)
    for s in {o['brow'] for o in ALL.values()}:T+=save(Image.open(diff('eyebrows/'+s)).convert('RGBA').resize((256,256),3),'br_'+s[-1],60)
    T+=save(Image.open(diff('eyelashes/eyelashes01')).convert('RGBA').resize((256,256),3),'lash',60);T+=save(Image.open(D+'eyes/materials/brown_eye.png').convert('RGB').resize((256,256),3),'eye',80);T+=save(Image.open(D+'teeth/materials/teeth.png').convert('RGB').resize((256,256),3),'teeth',60)
    print('textures',T)
