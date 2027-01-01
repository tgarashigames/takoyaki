/* 絵。three.js で、中の人と客とガラスの扉を描く。見た目だけで、決まりは sim.js が持つ。なおしたら src/build.sh で ../gl.js を作り直す。
   店と街は、Blender で描いた1枚の絵（a/bg.webp、scene.py）。カメラの場所は動かさず、向きと画角だけを変えるので、絵と人がずれない。
   人は Microsoft Rocketbox（MIT）。向き: -z が店の外（画面の左）、+z が店の中（右）。ガラスは z=0、客は +z へ歩く */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,DirectionalLight,Mesh,Group,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,PlaneGeometry,BoxGeometry,CylinderGeometry,BufferGeometry,Float32BufferAttribute,
 CanvasTexture,TextureLoader,SRGBColorSpace,AgXToneMapping,PCFSoftShadowMap,Vector3,Quaternion,Matrix4,PMREMGenerator,DoubleSide,AdditiveBlending,Box3} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import ANIM from './anim.json';
import HDR from './env.hdr';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const X=new Vector3(1,0,0),Y=new Vector3(0,1,0),Z=new Vector3(0,0,1),v1=new Vector3(),v2=new Vector3(),v3=new Vector3(),v4=new Vector3(),q1=new Quaternion(),q2=new Quaternion(),q3=new Quaternion(),m1=new Matrix4(),m2=new Matrix4();
const WALK={f:'f_walk_neutral_01',m:'m_walk_neutral_01',slow:'m_walk_slow_01',fast:'m_walk_fast_01'},IDLE='m_idle_neutral_01';
const len=n=>{const p=ANIM[n].p;return p[p.length-1]-p[2]};   // ひと回りで進む長さ（m）
export function make(cv){
 const rd=new WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:false});rd.outputColorSpace=SRGBColorSpace;rd.toneMapping=AgXToneMapping;rd.toneMappingExposure=1.5;rd.shadowMap.enabled=true;rd.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene(),cam=new PerspectiveCamera(60,.5,.1,100);cam.position.set(-3,1.45,.75);sc.background=new Color('#1b1c22');
 {const t=new RGBELoader().parse(HDR.buffer);const g=new PMREMGenerator(rd);const D=dataTex(t);sc.environment=g.fromEquirectangular(D).texture;sc.environmentIntensity=1.15}
 const key=new DirectionalLight('#fff1de',2.7);key.position.set(-1.9,3.4,1.9);key.target.position.set(0,.9,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-1.8,right:1.8,top:1.8,bottom:-1.6,near:.5,far:8});key.shadow.bias=-.0006;key.shadow.normalBias=.012;key.shadow.radius=5;sc.add(key,key.target);
 const rim=new DirectionalLight('#ffb37a',.7);rim.position.set(2,2.6,-3);sc.add(rim);
 // 店と街の絵
 {const P=[],U=[],I=[],n=48,r=45;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n,a=(58-90*u)*Math.PI/180,b=(-52+98*v)*Math.PI/180;P.push(r*Math.cos(b)*Math.cos(a),r*Math.sin(b),-r*Math.cos(b)*Math.sin(a));U.push(u,v)}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;I.push(k,k+1,k+n+2,k,k+n+2,k+n+1)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('uv',new Float32BufferAttribute(U,2));g.setIndex(I);
  const t=new TextureLoader().load('a/bg.webp',()=>{api.ready.bg=1});t.colorSpace=SRGBColorSpace;t.anisotropy=4;const m=new Mesh(g,new MeshBasicMaterial({map:t,toneMapped:false,depthWrite:false,side:DoubleSide,fog:false}));m.position.copy(cam.position);m.renderOrder=-9;m.frustumCulled=false;sc.add(m)}
 {const m=new Mesh(new PlaneGeometry(6,6),new ShadowMaterial({opacity:.42}));m.rotation.x=-Math.PI/2;m.position.y=.013;m.receiveShadow=true;sc.add(m)}
 // はり紙。店の絵の中ではぼけて読めないので、同じ場所に重ねる
 {const t=new TextureLoader().load('a/poster.webp');t.colorSpace=SRGBColorSpace;t.anisotropy=8;const m=new Mesh(new PlaneGeometry(.7,.98),new MeshBasicMaterial({map:t,color:'#b9b2a6',toneMapped:false}));m.position.set(3.15,1.51,1.27);m.rotation.y=-Math.PI/2;sc.add(m)}
 // 動く扉2枚
 const cvt=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
 const alu=new MeshStandardMaterial({color:'#c4c6c8',metalness:1,roughness:.32}),sheen=cvt(256,512,g=>{g.fillStyle='#000';g.fillRect(0,0,256,512);for(const[x,w,a]of[[30,46,.5],[92,14,.34],[150,70,.28]]){const l=g.createLinearGradient(x,0,x+w,0);l.addColorStop(0,'#0000');l.addColorStop(.5,`rgba(225,236,255,${a})`);l.addColorStop(1,'#0000');g.fillStyle=l;g.save();g.transform(1,0,-.22,1,70,0);g.fillRect(x,0,w,512);g.restore()}});
 const stick=cvt(512,512,g=>{g.fillStyle='#0f7a52';g.beginPath();g.arc(256,256,250,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.arc(256,256,226,0,7);g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 196px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif';g.fillText('自動',256,262)});
 const W=.86,H=2.13,panel=s=>{const g=new Group(),b=(w,h,x,y,d=.03)=>{const m=new Mesh(new BoxGeometry(w,h,d),alu);m.position.set(x,y,0);g.add(m)};
  b(W,.07,s*W/2,.045);b(W,.06,s*W/2,H-.03);b(.016,H,s*.008,H/2,.026);b(.03,H,s*(W-.015),H/2);
  const a=new Mesh(new PlaneGeometry(W-.04,H-.13),new MeshBasicMaterial({color:'#cfe3e0',transparent:true,opacity:.055,depthWrite:false,side:DoubleSide})),r=new Mesh(new PlaneGeometry(W-.04,H-.13),new MeshBasicMaterial({map:sheen,transparent:true,opacity:.27,blending:AdditiveBlending,depthWrite:false,side:DoubleSide}));
  a.position.set(s*W/2,H/2,0);r.position.set(s*W/2,H/2,.002);a.renderOrder=3;r.renderOrder=4;g.add(a,r);
  const k=new Mesh(new PlaneGeometry(.2,.2),new MeshStandardMaterial({map:stick,transparent:true,roughness:.5,side:DoubleSide,depthWrite:false}));k.position.set(s*.52,1.36,.004);k.renderOrder=5;g.add(k);sc.add(g);return g};
 const dl=panel(-1),dr=panel(1);
 const fogT=cvt(128,128,g=>{const l=g.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,'rgba(235,242,246,.95)');l.addColorStop(.5,'rgba(235,242,246,.5)');l.addColorStop(1,'rgba(235,242,246,0)');g.fillStyle=l;g.fillRect(0,0,128,128)}),fog=new Mesh(new PlaneGeometry(.34,.24),new MeshBasicMaterial({map:fogT,transparent:true,opacity:0,depthWrite:false,side:DoubleSide}));fog.renderOrder=6;sc.add(fog);
 /* ---- 人 ---- */
 const gl=new GLTFLoader();gl.setMeshoptDecoder(MeshoptDecoder);gl.register(p=>{p.textureLoader=new TextureLoader(p.options.manager);return{name:'img'}});   // 絵は fetch でなく <img> で読む（blob: の fetch を断る場所でも動くように）
 const cast={};
 function load(id,o={}){if(cast[id])return cast[id].p;const c=cast[id]={id,ok:false};c.p=fetch('a/'+id+'.glb').then(r=>r.arrayBuffer()).then(b=>gl.parseAsync(b,'')).then(g=>{
   const root=new Group();root.add(g.scene);sc.add(root);root.visible=false;const B={};g.scene.traverse(n=>{if(!B[n.name])B[n.name]=n;if(n.isMesh){n.castShadow=n.receiveShadow=true;n.frustumCulled=false;const m=n.material,k=m.name;m.envMapIntensity=1;m.metalness=0;
     if(k==='head'){m.roughness=.52;m.normalScale.set(.8,.8);skin(m)}else if(k==='opacity'){m.transparent=true;m.depthWrite=false;m.side=DoubleSide;m.alphaTest=.02;m.roughness=.55;n.renderOrder=1;n.castShadow=false}else m.roughness=.82}});
   Object.assign(c,{root,B,x:0,z:-9,ph:Math.random(),t:Math.random()*9,walk:0,lip:0,yaw:0,lean:0,nod:0,bl:0,rest:{}});for(const k in B)if(B[k].isBone)c.rest[k]={q:B[k].quaternion.clone(),p:B[k].position.clone()};
   const b0=B.Bip01;c.base={q:b0.quaternion.clone(),p:b0.position.clone()};
   // 鼻の先を、もとの形から測る
   root.updateMatrixWorld(true);let nz=-9;const hp=B.Bip01_MNose.getWorldPosition(new Vector3());c.tip=new Vector3();g.scene.traverse(n=>{if(n.isSkinnedMesh){const p=n.geometry.attributes.position;for(let i=0;i<p.count;i++){n.getVertexPosition(i,v1);v1.applyMatrix4(n.matrixWorld);if(v1.distanceTo(hp)<.05&&v1.z>nz){nz=v1.z;c.tip.copy(v1)}}}});
   B.Bip01_MNose.worldToLocal(c.tip);c.h=new Box3().setFromObject(root).max.y;if(o.face)c.face=o.face;c.ok=true;return c});return c.p}
 function skin(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.014)*(1.-abs(dot(normal,normalize(vViewPosition))));\n#include <opaque_fragment>')}}
 /* 動きを読む。n=名前 u=0〜1 w=混ぜる強さ */
 function clip(c,n,u,w){const A=ANIM[n],N=A.n-1,f=((u%1)+1)%1*N,i=f|0,k=f-i,j=i+1;for(const b in A.q){const B=c.B[b];if(!B)continue;const a=A.q[b];q1.fromArray(a,i*4);q2.fromArray(a,j*4);q1.normalize();q2.normalize();q1.slerp(q2,k);if(w>=1)B.quaternion.copy(q1);else B.quaternion.slerp(q1,w)}
  q1.fromArray(A.r,i*4).normalize();q2.fromArray(A.r,j*4).normalize();q1.slerp(q2,k);const y=mix(A.p[i*3+1],A.p[j*3+1],k)-A.p[1],B=c.B.Bip01;if(w>=1){B.quaternion.copy(q1);c.dy=y}else{B.quaternion.slerp(q1,w);c.dy=mix(c.dy,y,w)}B.position.set(c.base.p.x,c.base.p.y+c.dy,c.base.p.z)}
 /* 骨を、世界の軸で回す・ずらす */
 function turn(b,ax,a){if(!a)return;b.parent.getWorldQuaternion(q3);q1.setFromAxisAngle(ax,a);q2.copy(q3).invert().multiply(q1).multiply(q3);b.quaternion.premultiply(q2)}
 function shift(c,n,x,y,z){const b=c.B[n];if(!b)return;v1.set(x,y,z).applyQuaternion(c.root.quaternion);b.parent.getWorldQuaternion(q3).invert();v1.applyQuaternion(q3);b.parent.getWorldScale(v2);b.position.copy(c.rest[n].p).addScaledVector(v1,1/v2.x)}
 const aim=(b,from,to)=>{q1.setFromUnitVectors(from.normalize(),to.normalize());b.parent.getWorldQuaternion(q3);q2.copy(q3).invert().multiply(q1).multiply(q3);b.quaternion.premultiply(q2);b.updateMatrixWorld(true)};
 /* 腕を、手首が T に来るように曲げる。w=強さ、f=指の向き、k=人さし指から小指への向き */
 function arm(c,s,T,pole,w,f,k){if(w<=0)return;const U=c.B[`Bip01_${s}_UpperArm`],F=c.B[`Bip01_${s}_Forearm`],Hn=c.B[`Bip01_${s}_Hand`],sv=[U,F,Hn].map(b=>b.quaternion.clone());
  const S=U.getWorldPosition(new Vector3()),E=F.getWorldPosition(new Vector3()),P=Hn.getWorldPosition(new Vector3()),a=S.distanceTo(E),b=E.distanceTo(P),d=Math.min(S.distanceTo(T),(a+b)*.998),D=T.clone().sub(S).normalize(),co=(a*a+d*d-b*b)/(2*a*d),h=a*Math.sqrt(Math.max(0,1-co*co)),pl=pole.clone().addScaledVector(D,-pole.dot(D)).normalize(),E2=S.clone().addScaledVector(D,a*co).addScaledVector(pl,h);
  aim(U,E.sub(S),E2.clone().sub(S));F.getWorldPosition(E);Hn.getWorldPosition(P);aim(F,P.sub(E),S.clone().addScaledVector(D,d).sub(E));
  Hn.getWorldPosition(P);const fa=c.B[`Bip01_${s}_Finger2`].getWorldPosition(new Vector3()).sub(P).normalize(),ka=c.B[`Bip01_${s}_Finger4`].getWorldPosition(new Vector3()).sub(c.B[`Bip01_${s}_Finger1`].getWorldPosition(v4)).normalize();
  const bas=(m,f,k)=>{const n=v1.crossVectors(f,k).normalize(),kk=v2.crossVectors(n,f).normalize();return m.makeBasis(f,kk,n)};bas(m1,fa,ka);bas(m2,f.clone().normalize(),k.clone().normalize());m1.transpose();m2.multiply(m1);q1.setFromRotationMatrix(m2);Hn.parent.getWorldQuaternion(q3);q2.copy(q3).invert().multiply(q1).multiply(q3);Hn.quaternion.premultiply(q2);
  if(w<1)[U,F,Hn].forEach((b,i)=>b.quaternion.copy(sv[i].slerp(b.quaternion,w)));U.updateMatrixWorld(true)}
 /* 顔。lip=口 0〜1、bl=まばたき、pain=目をつぶる、em=まゆと口の端（いやそう） */
 function face(c,lip,bl,em,rise=0){const s=.01;shift(c,'Bip01_LEyeBlinkTop',0,-bl*.0105,0);shift(c,'Bip01_REyeBlinkTop',0,-bl*.0105,0);
  const J=c.B.Bip01_MJaw;J.quaternion.copy(c.rest.Bip01_MJaw.q);if(lip>0)turn(J,v3.copy(X).applyQuaternion(c.root.quaternion),lip*.16);
  shift(c,'Bip01_LInnerEyebrow',0,(em*.35+rise*.5)*s,0);shift(c,'Bip01_RInnerEyebrow',0,(em*.35+rise*.5)*s,0);shift(c,'Bip01_LOuterEyebrow',0,(-em*.3+rise*.5)*s,0);shift(c,'Bip01_ROuterEyebrow',0,(-em*.3+rise*.5)*s,0);shift(c,'Bip01_MMiddleEyebrow',0,(em*.15+rise*.4)*s,0);
  shift(c,'Bip01_LMouthCorner',0,-em*.35*s,0);shift(c,'Bip01_RMouthCorner',0,-em*.35*s,0)}
 const nose=c=>{c.B.Bip01_MNose.updateWorldMatrix(true,false);return c.B.Bip01_MNose.localToWorld(v1.copy(c.tip))};
 let T=0,fov=70,yw=24,pt=-5,fogA=0,shk=0,first=true;
 const api={ready:{},cast,load,cam,rd,sc,
  size(w,h,d){rd.setPixelRatio(d);rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},
  hit(){shk=1},
  /* 1コマだけ別の大きさと向きで描いて、2dの絵 g に写す */
  snap(s,w,h,g){const a=[fov,yw,pt],pr=rd.getPixelRatio();api.size(w,h,1);first=true;api.draw(0,s);g.drawImage(cv,0,0,w,h);[fov,yw,pt]=a;rd.setPixelRatio(pr)},
  /* 画面の中の場所（0〜1） */
  at(x,y,z){v1.set(x,y,z).project(cam);return[(v1.x+1)/2,(1-v1.y)/2]},
  head(id){const c=cast[id];if(!c||!c.ok)return[.5,.3];c.B.Bip01_Head.getWorldPosition(v1);return api.at(v1.x,v1.y+.26,v1.z)},
  noseAt(id){const n=nose(cast[id]);return[n.x,n.y,n.z]},
  /* s: {door 0〜1, dx 中の人のよこ, hand 0〜1 手をガラスに, gap, view:{yaw,pitch,fov}, lips:{id:0〜1}, people:[{id,z,x,walk 0〜1,kind,lean,bl,look,push}]} */
  draw(dt,s){T+=dt;shk=Math.max(0,shk-dt*3.5);const jig=Math.sin(T*90)*shk*.006;
   const op=s.door,o=.79*op;dl.position.set(-o,0,jig);dr.position.set(o,0,jig);
   for(const id in cast)if(cast[id].ok)cast[id].root.visible=false;
   const n=cast.naka;if(n&&n.ok){const c=n;c.root.visible=true;c.t+=dt;clip(c,IDLE,c.t/3,1);const st=s.step||0;c.root.position.set(s.dx,-.035*Math.sin(st*3.14)-.012*s.hand,.37);c.root.rotation.y=Math.PI+(s.dyaw||0);c.root.updateMatrixWorld(true);
     if(st>0&&st<1)for(const[a,b]of[['L',0],['R',.5]]){const k=Math.max(0,Math.sin((st*2-b)*6.28))*.35;turn(c.B[`Bip01_${a}_Thigh`],v3.copy(X).applyQuaternion(c.root.quaternion),-k);turn(c.B[`Bip01_${a}_Calf`],v3,k*1.7)}
     const look=s.look||0;turn(c.B.Bip01_Neck,Y,look*.45);c.B.Bip01_Neck.updateMatrixWorld(true);turn(c.B.Bip01_Head,Y,look*.55+Math.sin(T*.7)*.02);turn(c.B.Bip01_Head,X,(s.tilt||0));c.root.updateMatrixWorld(true);
     const hy=1.27,w=s.hand;arm(c,'L',v3.set(-.15-o,hy,.055+jig).clone(),new Vector3(-.75,-1,.35),w*(1-ss(.3,.75,op)),new Vector3(-.12,1,0),new Vector3(-1,-.12,0));arm(c,'R',new Vector3(.15+o,hy,.055+jig),new Vector3(.75,-1,.35),w,new Vector3(.12,1,0),new Vector3(1,-.12,0));
     c.bl=blink(c,dt);face(c,s.lips.naka||0,Math.max(c.bl,s.wince||0),.9)}
   let big=null;for(const p of s.people){const c=cast[p.id];if(!c||!c.ok)continue;c.root.visible=true;c.t+=dt;const W0=WALK[p.kind]||WALK.m;c.ph+=(p.v||0)*dt/len(W0);
     clip(c,IDLE,c.t/3,1);clip(c,W0,c.ph,p.walk);c.root.position.set(p.x||0,0,p.z);c.root.rotation.y=p.turn||0;c.root.updateMatrixWorld(true);
     const ln=p.lean||0;if(ln){turn(c.B.Bip01_Spine1,X,ln*.5);c.B.Bip01_Spine1.updateMatrixWorld(true);turn(c.B.Bip01_Neck,X,ln*.45);c.B.Bip01_Neck.updateMatrixWorld(true);turn(c.B.Bip01_Head,X,-ln*.75)}
     if(p.nod)turn(c.B.Bip01_Neck,X,p.nod*.35);if(p.look)turn(c.B.Bip01_Head,Y,p.look);
     c.root.updateMatrixWorld(true);if(p.hold!=null){const k=nose(c).z;c.root.position.z+=p.hold-k;c.root.updateMatrixWorld(true)}   // hold＝鼻の先を、この z に置く
     c.bl=blink(c,dt);face(c,s.lips[p.id]||0,Math.max(c.bl,p.bl||0),.35,p.rise||0);c.nz=nose(c).z;c.ny=v1.y;if(!big&&p.z<.4)big=c}
   const g=big?-big.nz:9,fa=g<.2&&g>-.05&&op<.05?cl((.2-g)/.15)*(.55+.25*Math.sin(T*2.4)):0;fogA+=(fa-fogA)*Math.min(1,dt*(fa>fogA?5:1.1));fog.material.opacity=fogA*.75*(1-op);if(big&&g<.3&&op<.05)fog.position.set(-.02,big.ny-.05,-.006);
   const V=s.view,f=first?1:1-Math.exp(-dt*(V.k||4));first=false;fov+=(V.fov-fov)*f;yw+=(V.yaw-yw)*f;pt+=(V.pitch-pt)*f;cam.fov=fov;const a=(yw+jig*60)*Math.PI/180,b=pt*Math.PI/180;cam.lookAt(cam.position.x+Math.cos(b)*Math.cos(a),cam.position.y+Math.sin(b),cam.position.z-Math.cos(b)*Math.sin(a));cam.updateProjectionMatrix();cam.updateMatrixWorld();
   rd.render(sc,cam)}};
 function blink(c,dt){c.bt=(c.bt??2)-dt;if(c.bt<0)c.bt=2+Math.random()*3.5;return c.bt<.16?Math.sin(c.bt/.16*3.14):0}
 return api}
import {DataTexture,RGBAFormat,HalfFloatType,LinearFilter,EquirectangularReflectionMapping,LinearSRGBColorSpace} from 'three';
function dataTex(t){const D=new DataTexture(t.data,t.width,t.height,RGBAFormat,t.type||HalfFloatType);D.minFilter=D.magFilter=LinearFilter;D.mapping=EquirectangularReflectionMapping;D.colorSpace=LinearSRGBColorSpace;D.flipY=true;D.needsUpdate=true;return D}
