/* 絵。three.js で、肩車の塔と、電球と、逃げる天井を描く。見た目だけで、決まりは sim.js が持つ。なおしたら src/build.sh で ../gl.js を作り直す。
   壁・床・天井は Blender で描いた絵（a/s0〜s6.webp、scene.py）を板に貼ったもの。人と光と動きは jidoudoor のもの（Microsoft Rocketbox、MIT）を使う。
   向き: 人は +z（カメラの側）を向く。x が左右、電球のひもは x=0。1 は 1m */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,DirectionalLight,Mesh,Group,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,PlaneGeometry,BoxGeometry,CylinderGeometry,SphereGeometry,LatheGeometry,Vector2,PointLight,AdditiveBlending,
 CanvasTexture,TextureLoader,SRGBColorSpace,AgXToneMapping,PCFSoftShadowMap,Vector3,Quaternion,Matrix4,PMREMGenerator,DoubleSide,RepeatWrapping,MirroredRepeatWrapping,Box3,Euler,DataTexture,RGBAFormat,HalfFloatType,LinearFilter,EquirectangularReflectionMapping,LinearSRGBColorSpace} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {clone as skClone} from 'three/examples/jsm/utils/SkeletonUtils.js';
import ANIM from '../../jidoudoor/src/anim.json';
import HDR from '../../jidoudoor/src/env.hdr';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const V=(x,y,z)=>new Vector3(x,y,z),X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1),v1=V(),v2=V(),v3=V(),v4=V(),q1=new Quaternion(),q2=new Quaternion(),q3=new Quaternion(),m1=new Matrix4(),m2=new Matrix4();
const FLOOR=3.2,WZ=-1.05,RW=1.8,IDLE='m_idle_neutral_01',WALK='m_walk_neutral_01';
function dataTex(t){const D=new DataTexture(t.data,t.width,t.height,RGBAFormat,t.type||HalfFloatType);D.minFilter=D.magFilter=LinearFilter;D.mapping=EquirectangularReflectionMapping;D.colorSpace=LinearSRGBColorSpace;D.flipY=true;D.needsUpdate=true;return D}
export function make(cv,CAST='../jidoudoor/a/'){
 const rd=new WebGLRenderer({canvas:cv,antialias:true});rd.outputColorSpace=SRGBColorSpace;rd.toneMapping=AgXToneMapping;rd.toneMappingExposure=1.35;rd.shadowMap.enabled=true;rd.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene(),cam=new PerspectiveCamera(38,.5,.1,300);sc.background=new Color('#b9b2a4');
 {const g=new PMREMGenerator(rd);sc.environment=g.fromEquirectangular(dataTex(new RGBELoader().parse(HDR.buffer))).texture;sc.environmentIntensity=1.05}
 const key=new DirectionalLight('#fff0dc',2.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-2.2,right:2.2,top:2.6,bottom:-2.6,near:.5,far:12});key.shadow.bias=-.0006;key.shadow.normalBias=.014;key.shadow.radius=5;sc.add(key,key.target);
 const fill=new DirectionalLight('#cfe0ff',.5);fill.position.set(3,1,3);sc.add(fill);
 /* ---- 部屋 ---- */
 const TL=new TextureLoader(),tex=(n,f)=>{const t=TL.load('a/'+n+'.webp',f);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t},flat=(t,o)=>new MeshBasicMaterial(Object.assign({map:t,toneMapped:false},o));
 const walls=[],WT={},wt=i=>{const k=i===0?0:1+(i-1)%6;if(!WT[k]){const m=WT[k]=flat(tex('s'+k,()=>{m.visible=true}));m.visible=false}return WT[k]},wallG=new PlaneGeometry(RW*2,FLOOR);
 /* 左右の壁は、2階の絵の何もない所をくり返す */
 const side=new MeshBasicMaterial({color:'#b9ae9a',toneMapped:false,side:DoubleSide});
 {const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=256;c.height=512;c.getContext('2d').drawImage(im,im.width*.34,0,im.width*.2,im.height,0,0,256,512);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=RepeatWrapping;side.map=t;side.color.set('#cfc9c0');side.needsUpdate=true};im.src='a/s2.webp'}
 const SD=34,sideG=new PlaneGeometry(SD,FLOOR);{const u=sideG.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*SD/1.2)}
 function wall(i){while(walls.length<=i){const k=walls.length,g=new Group(),m=new Mesh(wallG,wt(k));m.position.set(0,FLOOR*(k+.5),WZ);g.add(m);for(const s of[-1,1]){const w=new Mesh(sideG,side);w.position.set(s*RW,FLOOR*(k+.5),WZ+SD/2);w.rotation.y=-s*Math.PI/2;g.add(w)}sc.add(g);walls.push(g)}}
 const shw=new Mesh(new PlaneGeometry(RW*2,9),new ShadowMaterial({opacity:.3}));shw.receiveShadow=true;sc.add(shw);
 {const t=tex('yuka');t.wrapS=RepeatWrapping;t.wrapT=MirroredRepeatWrapping;t.repeat.set(1,4);const f=new Mesh(new PlaneGeometry(RW*2,RW*8),flat(t));f.rotation.x=-Math.PI/2;f.position.set(0,0,WZ+RW*4);sc.add(f);const s=new Mesh(new PlaneGeometry(RW*2,6),new ShadowMaterial({opacity:.34}));s.rotation.x=-Math.PI/2;s.position.set(0,.003,1.9);s.receiveShadow=true;sc.add(s)}
 /* 体操のマット */
 const cvt=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
 const MT=.1;{const t=cvt(512,512,g=>{g.fillStyle='#e6e1d2';g.fillRect(0,0,512,512);g.strokeStyle='#0002';g.lineWidth=2;for(let i=-512;i<512;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+512,512);g.moveTo(i+512,0);g.lineTo(i,512);g.stroke()}for(let i=0;i<5000;i++){g.fillStyle=Math.random()<.5?'#0000000b':'#ffffff12';g.fillRect(Math.random()*512,Math.random()*512,3,2)}g.fillStyle='#2c6a4b';g.fillRect(0,0,512,20);g.fillRect(0,492,512,20);g.fillRect(0,0,14,512);g.fillRect(498,0,14,512)});
  const m=new MeshStandardMaterial({map:t,roughness:.9}),e=new MeshStandardMaterial({color:'#245a40',roughness:.85});for(const[x,z,r]of[[-.84,.15,.01],[.84,.2,-.015],[0,1.55,.02]]){const b=new Mesh(new BoxGeometry(r===.02?2.6:1.62,MT,r===.02?1.05:1.75),[e,e,m,e,e,e]);b.position.set(x,MT/2,z);b.rotation.y=r;b.receiveShadow=b.castShadow=true;sc.add(b)}}
 /* 天井と電球 */
 const ceil=new Group();sc.add(ceil);{const t=tex('tenjo');t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(1,2);const m=new Mesh(new PlaneGeometry(RW*2,RW*4),flat(t,{color:'#d9d4ca'}));m.rotation.x=Math.PI/2;m.position.z=WZ+RW*2;ceil.add(m);
  const fr=new Mesh(new BoxGeometry(RW*2,.09,.05),new MeshStandardMaterial({color:'#5a3a20',roughness:.5}));fr.position.set(0,-.045,WZ+.03);ceil.add(fr)}
 const std=(c,r=.5,m=0,o)=>new MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m},o)),add=(p,g,m,x=0,y=0,z=0)=>{const o=new Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
 const LZ=.2,lamp=new Group();lamp.position.z=LZ;ceil.add(lamp);add(lamp,new CylinderGeometry(.05,.055,.035,32),std('#ece8dd'),0,-.018);add(lamp,new CylinderGeometry(.005,.005,.2,8),std('#2a2622'),0,-.13);add(lamp,new CylinderGeometry(.021,.024,.07,24),std('#1d1a18',.35),0,-.26);
 add(lamp,new LatheGeometry([[.022,-.245],[.04,-.25],[.09,-.275],[.165,-.325],[.17,-.332],[.16,-.326],[.088,-.28],[.04,-.257]].map(p=>new Vector2(...p)),48),std('#dfe6df',.28,0,{side:DoubleSide}));
 const bulbG=new LatheGeometry([[0,0],[.018,.002],[.033,.012],[.039,.028],[.037,.046],[.025,.064],[.016,.078],[.0135,.092]].map(p=>new Vector2(...p)),32);
 const mkBulb=(c,o)=>{const g=new Group();const a=new Mesh(bulbG,new MeshStandardMaterial({color:c,roughness:.12,transparent:true,opacity:o}));g.add(a);const b=new Mesh(new CylinderGeometry(.0135,.0125,.03,20),std('#b9a06a',.3,1));b.position.y=.104;g.add(b);g.traverse(m=>m.castShadow=true);return g};
 const dead=mkBulb('#6d675c',.93);dead.position.y=-.405;lamp.add(dead);dead.children[0].material.emissive.set('#ffdf9a');dead.children[0].material.emissiveIntensity=0;
 const HANG=.405,cord=add(lamp,new CylinderGeometry(.0042,.0042,1,8),std('#7a1f16',.7)),knob=add(lamp,new LatheGeometry([[0,0],[.011,.002],[.015,.012],[.012,.03],[.005,.045],[0,.046]].map(p=>new Vector2(...p)),20),std('#c8281c',.3));
 const fresh=mkBulb('#fff6df',.96);fresh.children[0].material.emissive.set('#ffe9b8');fresh.children[0].material.emissiveIntensity=.12;sc.add(fresh);
 const mkPhone=()=>{const phone=new Group();add(phone,new BoxGeometry(.072,.15,.009),std('#15161a',.25));add(phone,new BoxGeometry(.066,.143,.002),std('#0a0b10',.08),0,0,.005);sc.add(phone);return phone},phones=[mkPhone(),mkPhone()];
 /* 長い脚立（レア）。原点はいちばん上 */
 const tall=new Group();{const al=std('#c9ccd0',.3,.85);for(const x of[-.2,.2])add(tall,new CylinderGeometry(.019,.019,60,12),al,x,-30,0);const r=new CylinderGeometry(.014,.014,.4,10);for(let i=0;i<50;i++)add(tall,r,al,0,-i*.3,0).rotation.z=Math.PI/2}sc.add(tall);const fresh2=mkBulb('#fff6df',.96);sc.add(fresh2);
 /* 脚立（レア）。原点は下の人の肩、高さ LAD */
 const LAD=.9,lad=new Group();{const al=std('#c9ccd0',.3,.85),rod=(a,b,r)=>{const d=b.clone().sub(a),m=add(lad,new CylinderGeometry(r,r,d.length(),12),al);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(Y,d.normalize())};for(const z of[-1,1]){for(const x of[-1,1])rod(V(x*.2,0,z*.2),V(x*.14,LAD,z*.05),.016);for(const k of[.42,.68])rod(V(-.2+.06*k,LAD*k,z*(.2-.15*k)),V(.2-.06*k,LAD*k,z*(.2-.15*k)),.013)}add(lad,new BoxGeometry(.34,.03,.16),al,0,LAD)}sc.add(lad);
 /* 電球がつく（レア） */
 const glow=new Mesh(new PlaneGeometry(1.5,1.5),new MeshBasicMaterial({map:cvt(128,128,g=>{const l=g.createRadialGradient(64,64,2,64,64,62);l.addColorStop(0,'rgba(255,240,200,1)');l.addColorStop(.25,'rgba(255,214,130,.45)');l.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=l;g.fillRect(0,0,128,128)}),transparent:true,opacity:0,depthWrite:false,toneMapped:false,blending:AdditiveBlending}));glow.position.set(0,-.37,.1);lamp.add(glow);const pl=new PointLight('#ffd99a',0,9,1.6);pl.position.set(0,-.42,.15);lamp.add(pl);
 /* 壁の高さの印 */
 const marks={};function mark(m){if(marks[m])return;const t=cvt(160,64,g=>{g.fillStyle='#3a2c1e';g.fillRect(0,30,52,5);g.font='700 44px "Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif';g.textBaseline='middle';g.fillText(m+'m',60,34)}),o=new Mesh(new PlaneGeometry(.25,.1),new MeshBasicMaterial({map:t,transparent:true,toneMapped:false,opacity:.8}));o.position.set(-.52,m,WZ+.004);sc.add(o);marks[m]=o}
 /* ---- 人 ---- */
 const gl=new GLTFLoader();gl.setMeshoptDecoder(MeshoptDecoder);gl.register(p=>{p.textureLoader=new TextureLoader(p.options.manager);return{name:'img'}});   // 絵は fetch でなく <img> で読む（blob: の fetch を断る場所でも動くように）
 const cast={};
 function load(id){if(cast[id])return cast[id].p;const c=cast[id]={id,ok:false,pool:[]};c.p=fetch(CAST+id+'.glb').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>gl.parseAsync(b,'')).then(g=>{g.scene.traverse(n=>{if(n.isMesh){n.castShadow=n.receiveShadow=true;n.frustumCulled=false;const m=n.material,k=m.name;m.metalness=0;
     if(k==='head'){m.roughness=.52;m.normalScale.set(.8,.8);skin(m)}else if(k==='opacity'){m.transparent=true;m.depthWrite=false;m.side=DoubleSide;m.alphaTest=.02;m.roughness=.55;n.renderOrder=1;n.castShadow=false}else m.roughness=.82}});c.src=g.scene;c.ok=true;return c});return c.p}
 function skin(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.014)*(1.-abs(dot(normal,normalize(vViewPosition))));\n#include <opaque_fragment>')}}
 /* 同じ人が何人も出るので、形を分け合って写しを作る */
 function inst(id,k){const c=cast[id];if(!c||!c.ok)return null;if(c.pool[k])return c.pool[k];const s=skClone(c.src),root=new Group();root.add(s);sc.add(root);const B={},rest={};s.traverse(n=>{if(!B[n.name])B[n.name]=n});for(const b in B)if(B[b].isBone)rest[b]={q:B[b].quaternion.clone(),p:B[b].position.clone()};
   return c.pool[k]={id,root,B,rest,base:{p:B.Bip01.position.clone()},t:Math.random()*9,bt:2,look:0,lt:0}}
 function clip(c,n,u,w){const A=ANIM[n],N=A.n-1,f=((u%1)+1)%1*N,i=f|0,k=f-i,j=i+1;for(const b in A.q){const B=c.B[b];if(!B)continue;const a=A.q[b];q1.fromArray(a,i*4);q2.fromArray(a,j*4);q1.normalize();q2.normalize();q1.slerp(q2,k);if(w>=1)B.quaternion.copy(q1);else B.quaternion.slerp(q1,w)}
  q1.fromArray(A.r,i*4).normalize();q2.fromArray(A.r,j*4).normalize();q1.slerp(q2,k);c.B.Bip01.quaternion.copy(q1);c.B.Bip01.position.copy(c.base.p)}
 function turn(b,ax,a){if(!a)return;b.parent.getWorldQuaternion(q3);q1.setFromAxisAngle(ax,a);q2.copy(q3).invert().multiply(q1).multiply(q3);b.quaternion.premultiply(q2);b.updateMatrixWorld(true)}
 function shift(c,n,x,y,z){const b=c.B[n];if(!b)return;v1.set(x,y,z).applyQuaternion(c.root.quaternion);b.parent.getWorldQuaternion(q3).invert();v1.applyQuaternion(q3);b.parent.getWorldScale(v2);b.position.copy(c.rest[n].p).addScaledVector(v1,1/v2.x)}
 const aim=(b,from,to)=>{q1.setFromUnitVectors(from.normalize(),to.normalize());b.parent.getWorldQuaternion(q3);q2.copy(q3).invert().multiply(q1).multiply(q3);b.quaternion.premultiply(q2);b.updateMatrixWorld(true)};
 const wp=b=>b.getWorldPosition(V());
 const dirTo=(b,ch,d)=>aim(b,wp(ch).sub(wp(b)),d.clone());
 /* 腕を、手首が T に来るように曲げる。f=指の向き、k=人さし指から小指への向き */
 function arm(c,s,T,pole,w,f,k){if(w<=0)return;const U=c.B[`Bip01_${s}_UpperArm`],F=c.B[`Bip01_${s}_Forearm`],Hn=c.B[`Bip01_${s}_Hand`],sv=[U,F,Hn].map(b=>b.quaternion.clone());
  const S=wp(U),E=wp(F),P=wp(Hn),a=S.distanceTo(E),b=E.distanceTo(P),d=Math.min(S.distanceTo(T),(a+b)*.995),D=T.clone().sub(S).normalize(),co=cl((a*a+d*d-b*b)/(2*a*d),-1,1),h=a*Math.sqrt(Math.max(0,1-co*co)),pl=pole.clone().addScaledVector(D,-pole.dot(D)).normalize(),E2=S.clone().addScaledVector(D,a*co).addScaledVector(pl,h);
  aim(U,E.sub(S),E2.clone().sub(S));F.getWorldPosition(E);Hn.getWorldPosition(P);aim(F,P.sub(E),S.clone().addScaledVector(D,d).sub(E));
  if(f){Hn.getWorldPosition(P);const fa=wp(c.B[`Bip01_${s}_Finger2`]).sub(P).normalize(),ka=wp(c.B[`Bip01_${s}_Finger4`]).sub(wp(c.B[`Bip01_${s}_Finger1`])).normalize();
  const bas=(m,f,k)=>{const n=v1.crossVectors(f,k).normalize(),kk=v2.crossVectors(n,f).normalize();return m.makeBasis(f,kk,n)};bas(m1,fa,ka);bas(m2,f.clone().normalize(),k.clone().normalize());m1.transpose();m2.multiply(m1);q1.setFromRotationMatrix(m2);Hn.parent.getWorldQuaternion(q3);q2.copy(q3).invert().multiply(q1).multiply(q3);Hn.quaternion.premultiply(q2)}
  if(w<1)[U,F,Hn].forEach((b,i)=>b.quaternion.copy(sv[i].slerp(b.quaternion,w)));U.updateMatrixWorld(true)}
 function curl(c,s,a){for(const f of[1,2,3,4])for(const j of['','1','2']){const b=c.B[`Bip01_${s}_Finger${f}${j}`];if(b){b.quaternion.copy(c.rest[b.name].q);b.quaternion.multiply(q1.setFromAxisAngle(Z,-a*(j?1:.7)))}}}
 function face(c,lip,bl,em,rise=0){const s=.01;shift(c,'Bip01_LEyeBlinkTop',0,-bl*.0105,0);shift(c,'Bip01_REyeBlinkTop',0,-bl*.0105,0);
  const J=c.B.Bip01_MJaw;J.quaternion.copy(c.rest.Bip01_MJaw.q);if(lip>0)turn(J,v3.copy(X).applyQuaternion(c.root.quaternion),lip*.16);
  for(const[n,y]of[['LInnerEyebrow',em*.35+rise*.5],['RInnerEyebrow',em*.35+rise*.5],['LOuterEyebrow',-em*.3+rise*.5],['ROuterEyebrow',-em*.3+rise*.5],['MMiddleEyebrow',em*.15+rise*.4],['LMouthCorner',-em*.35],['RMouthCorner',-em*.35]])shift(c,'Bip01_'+n,0,y*s,0)}
 function blink(c,dt){c.bt-=dt;if(c.bt<0)c.bt=2+Math.random()*3.5;return c.bt<.16?Math.sin(c.bt/.16*3.14):0}
 /* 体を置く。pel=おしりの場所、tilt=左右の傾き、q=からだごとの向き */
 function place(c,dt,pel,tilt,q,z=1,wk){c.root.scale.setScalar(z);c.root.visible=true;c.t+=dt;c.root.position.set(0,0,0);c.root.quaternion.identity();if(q)c.root.quaternion.copy(q);else c.root.quaternion.setFromAxisAngle(Z,-tilt);clip(c,wk!=null?WALK:IDLE,wk!=null?wk:c.t/3,1);c.root.updateMatrixWorld(true);c.B.Bip01_Pelvis.getWorldPosition(v1);c.root.position.copy(pel).sub(v1);c.root.updateMatrixWorld(true)}
 const loc=(c,x,y,z)=>V(x,y,z).multiplyScalar(c.root.scale.x).applyQuaternion(c.root.quaternion);
 function legs(c,th,ca,w=1){for(const s of['L','R']){const k=s==='L'?1:-1,T=c.B[`Bip01_${s}_Thigh`],C=c.B[`Bip01_${s}_Calf`],F=c.B[`Bip01_${s}_Foot`],a=T.quaternion.clone(),b=C.quaternion.clone();dirTo(T,C,loc(c,th[0]*k,th[1],th[2]));dirTo(C,F,loc(c,ca[0]*k,ca[1],ca[2]));if(w<1){T.quaternion.copy(a.slerp(T.quaternion,w));C.quaternion.copy(b.slerp(C.quaternion,w));T.updateMatrixWorld(true)}}}
 const SIT=[[.4,-.2,.88],[-.14,-1,-.12]],CLIMB=[[.1,-.85,.5],[0,-.9,-.35]];
 function head(c,yaw,pitch){turn(c.B.Bip01_Neck,X,pitch*.4);turn(c.B.Bip01_Neck,Y,yaw*.4);turn(c.B.Bip01_Head,X,pitch*.6);turn(c.B.Bip01_Head,Y,yaw*.6)}
 const calf=(c,s,k)=>{const a=wp(c.B[`Bip01_${s}_Calf`]),b=wp(c.B[`Bip01_${s}_Foot`]);return a.lerp(b,k)};
 const PZ=-.05;let T=0,first=true,cy=1.2,cz=5,cf=38,cx=0,lk=1.4,ceilY=2.74;
 const api={warm(){for(let i=0;i<7;i++)wt(i)},cast,load,cam,rd,sc,wall,ready:0,
  size(w,h,d){rd.setPixelRatio(d);rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},
  snap(s,w,h,g){const sk=api.skip;api.skip=false;const pr=rd.getPixelRatio(),a=[cx,cy,cz,cf,lk];api.size(w,h,1);first=true;api.draw(0,s);g.drawImage(cv,0,0,w,h);[cx,cy,cz,cf,lk]=a;rd.setPixelRatio(pr);first=false;api.skip=sk},
  at(x,y,z){v1.set(x,y,z).project(cam);return[(v1.x+1)/2,(1-v1.y)/2]},
  /* 寸法を測る（sim.js の BODY に書き写す） */
  measure(id){const c=inst(id,0);place(c,0,V(0,0,0),0);legs(c,...SIT);const o={nk:+wp(c.B.Bip01_Neck).y.toFixed(3),nz:+wp(c.B.Bip01_Neck).z.toFixed(3)};let top=0;c.root.traverse(n=>{if(n.isSkinnedMesh&&n.material.name!=='body'){const p=n.geometry.attributes.position;for(let i=0;i<p.count;i++){n.getVertexPosition(i,v1);v1.applyMatrix4(n.matrixWorld);top=Math.max(top,v1.y)}}});o.hd=+top.toFixed(3);let lo=9;place(c,0,V(0,0,0),0);c.root.traverse(n=>{if(n.isSkinnedMesh){const p=n.geometry.attributes.position;for(let i=0;i<p.count;i+=3){n.getVertexPosition(i,v1);v1.applyMatrix4(n.matrixWorld);lo=Math.min(lo,v1.y)}}});o.lo=+lo.toFixed(3);return o},
  /* s: {tower:[{id,k,x,y(おしり),tilt,pitch}], climb:{id,k,x,y,side,sit 0〜1,from}, fly:[{id,k,p:Vector3,q,land}], lips, top:頭の高さ, ceil, cam:{x,y,look,z,fov,k}, reach} */
  draw(dt,s){T+=dt;for(const id in cast)for(const c of cast[id].pool)if(c)c.root.visible=false;const ht=s.hat||0;lamp.position.z=mix(LZ,.035,ht);cord.visible=knob.visible=ht<.25;
   const V0=s.cam,f=first?1:1-Math.exp(-dt*(V0.k||4));first=false;cx+=(V0.x-cx)*f;cy+=(V0.y-cy)*f;cz+=(V0.z-cz)*f;cf+=(V0.fov-cf)*f;lk+=(V0.look-lk)*f;cam.fov=cf;cam.position.set(cx,cy,cz);cam.lookAt(cx,lk,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
   const half=(cz+1)*Math.tan(cf/2*Math.PI/180)+.9,mid=(cy+lk)/2+(lk-cy)*.5,vis=y=>y>mid-half-1&&y<mid+half+.6;
   if(api.skip)return;
   wall(Math.min(60,Math.ceil((Math.max(mid+half,s.ceil)+1)/FLOOR)));walls.forEach((w,i)=>w.visible=Math.abs(FLOOR*(i+.5)-mid)<half+FLOOR);for(let m=Math.max(1,Math.floor(mid-half));m<mid+half&&m<s.ceil;m++)mark(m);for(const m in marks)marks[m].visible=+m<s.ceil-.1;
   const lt=s.lit||0;glow.material.opacity=lt;pl.intensity=lt*9;dead.children[0].material.emissiveIntensity=lt*3;rd.toneMappingExposure=1.35+.25*lt;for(const k in WT)WT[k].color.setRGB(1+.35*lt,1+.24*lt,1+.02*lt);
   const sy=Math.max(1.2,lk-.2);key.target.position.set(0,sy,0);key.position.set(-2.4,sy+3.2,4);const big=cl(cz/6,1,3);if(key.shadow.camera.top!==2.6*big){Object.assign(key.shadow.camera,{left:-2.2*big,right:2.2*big,top:2.6*big,bottom:-2.6*big,far:12*big});key.shadow.camera.updateProjectionMatrix()}shw.position.set(0,sy,WZ+.003);
   ceilY=s.ceil;ceil.position.y=ceilY;const L=ceilY-HANG-s.string;cord.scale.y=L;cord.position.set(.0,-HANG-L/2+.14,.06);knob.position.set(0,-HANG-L+.1,.06);
   // からだ
   const A=[],tw=s.tower;tw.forEach((p,i)=>{if(p.hide||!vis(p.y))return;const c=inst(p.id,p.k);if(!c)return;A[i]=c;const top=i===tw.length-1;
     place(c,dt,V(p.x,p.y,i?(p.sc>1?-.16:PZ):0),i?p.tilt:0,p.walk!=null?q3.setFromAxisAngle(Y,-Math.PI/2*ss(0,.25,p.turn)).clone():null,p.sc,p.turn>.1?p.walk:null);
     if(i){legs(c,...SIT);turn(c.B.Bip01_Spine,X,.05+(p.pitch||0))}else{turn(c.B.Bip01_Spine,Z,-(p.tilt||0));if(p.pitch){turn(c.B.Bip01_Spine,X,p.pitch);turn(c.B.Bip01_Neck,X,p.pitch*.8)}}
     c.lt-=dt;if(c.lt<0){c.lt=1.2+Math.random()*3;c.lw=(Math.random()-.5)*.9;c.lp=Math.random()<.3?-.25:.04}const yw=top&&s.reach>0?0:c.lw||0;c.look+=(yw-c.look)*Math.min(1,dt*3);c.pi=(c.pi||0)+((top&&s.reach>0?-.42*s.reach:c.lp||0)-(c.pi||0))*Math.min(1,dt*4);head(c,i?c.look:c.look*.3,i?c.pi:.05)});
   let cm=null;const C=s.climb;if(C){cm=inst(C.id,C.k);if(cm){const t=tw[tw.length-1],k=C.sit,e=ss(0,1,k),bx=C.x+C.side*.25,by=C.y,px=mix(bx,C.tx,e),py=mix(by,C.ty,e)+Math.sin(e*3.14)*.14,pz=mix(-.34,PZ,ss(.35,1,k));
     place(cm,dt,V(px,py,C.sc>1?mix(-.55,-.16,ss(.35,1,k)):pz),mix(-C.side*.16,C.tilt,e),null,C.sc);legs(cm,...CLIMB);if(k>0)legs(cm,...SIT,ss(.3,.95,k));head(cm,mix(-C.side*.2,0,e),mix(-.05,-.1,e))}}
   // 手（上の人のすねを持つ。いちばん上は電球をかざす）
   fresh.visible=false;let ph=0;phones.forEach(p=>p.visible=false);lad.visible=false;const isP=p=>p.key===0||p.ph;
   const call=c=>{const H=c.B.Bip01_Head,h=wp(H).add(loc(c,-.155,-.055,.1)),phone=phones[ph]||(phones[ph]=mkPhone());ph++;arm(c,'R',h,loc(c,-.8,-.8,.1),1,loc(c,.12,.8,-.1),loc(c,.5,-.1,.9));curl(c,'R',.55);if(!phone)return;phone.visible=true;phone.position.copy(wp(H)).add(loc(c,-.108,.035,.085));phone.quaternion.copy(c.root.quaternion).multiply(q1.setFromEuler(new Euler(-.5,-.95,-.1)))},hung=i=>tw[i+1]?tw[i+1].lad:cm&&C.lad&&C.sit>.6;
   {const li=tw.findIndex(p=>p.lad),b=li>0?A[li-1]:C&&C.lad&&cm?A[tw.length-1]:null;if(b){const at=wp(b.B.Bip01_Neck).add(loc(b,0,.03,-.02)),e=li>0?1:ss(0,1,C.sit);lad.visible=true;lad.position.copy(at);lad.quaternion.copy(b.root.quaternion);if(e<1){const q=cm.B.Bip01_Pelvis.getWorldPosition(v1);lad.position.lerp(v3.set(q.x+.3,q.y-.1,q.z+.1),1-e)}}}
   const up=i=>A[i+1]||(i===tw.length-1&&cm&&C.sit>.6?cm:null);
   tw.forEach((p,i)=>{const c=A[i];if(!c)return;const u=up(i),top=i===tw.length-1;
     if(isP(p))call(c);
     if(u&&p.walk==null){for(const sd of isP(p)?['L']:['L','R']){const k=sd==='L'?1:-1;arm(c,sd,hung(i)?wp(c.B.Bip01_Neck).add(loc(c,k*.2,.14,.2)):calf(u,sd,.42).add(loc(c,k*.055,0,.055)),loc(c,k,-.7,-.1),1,loc(c,-k*.75,.25,.1),loc(c,-k*.1,-.9,-.1));curl(c,sd,.5)}}
     else if(top&&i>0){const r=s.reach||0,h=wp(c.B.Bip01_Head);if(!p.ph){arm(c,'R',h.clone().add(loc(c,-.1+.02*Math.sin(T*3),.36+.05*Math.sin(T*2.3),.16)),loc(c,-1,0,.2),r,loc(c,.1,1,.1),loc(c,.2,0,1));curl(c,'R',.5*r);
       if(r>.3){fresh.visible=true;const a=wp(c.B.Bip01_R_Finger2),b=wp(c.B.Bip01_R_Hand),d=a.clone().sub(b).normalize();fresh.position.copy(a).addScaledVector(d,.02).add(V(0,-.02,.03));fresh.quaternion.setFromUnitVectors(Y,d)}}
       const kn=wp(c.B.Bip01_L_Calf).add(loc(c,-.01,.085,-.05));arm(c,'L',kn,loc(c,1,-.1,-.5),1,loc(c,-.15,-.35,1),loc(c,1,0,.15))}});
   if(cm){const c=A[tw.length-1],k=C.sit;if(c&&k<1){for(const sd of['L','R']){const q=sd==='L'?1:-1,sh=wp(c.B[`Bip01_${sd}_UpperArm`]).add(V(-q*.03,.075+(C.hand||0)*Math.max(0,Math.sin(T*9+q*1.57)),.02));arm(cm,sd,sh,loc(cm,q,-.5,-.3),1-ss(.3,.9,k),V(-q*.1,-.2,1),V(q,0,0))}}}
   if(cm&&C.ph&&C.sit<1)call(cm);
   // 落ちる人、寝ている人
   for(const p of s.fly||[]){if(p.lad){lad.visible=true;lad.position.copy(p.p);lad.quaternion.copy(p.q);continue}const c=inst(p.id,p.k);if(!c||!vis(p.p.y))continue;place(c,dt,p.p,0,p.q,p.sc);const w=p.land||0;legs(c,[mix(.35,.22,w),-.6-.35*w,mix(.5,.12+p.r*.3,w)],[.05,-1,mix(-.7,-.12-p.r*.5,w)]);
     for(const sd of['L','R']){const k=sd==='L'?1:-1,a=wp(c.B[`Bip01_${sd}_UpperArm`]);arm(c,sd,a.add(loc(c,k*mix(.28,.36,w),mix(.38+.1*Math.sin(T*11+k+p.r*9),-.2+.3*p.r,w),mix(.15,.1,w))),loc(c,k,0,-.4),1)}c.bl=blink(c,dt);face(c,s.lips[p.key]||0,Math.max(c.bl,p.shut||0),.5,1-w)}
   // 逆さの塔（レア）。天井から、頭を下にして下りてくる
   fresh2.visible=false;if(s.inv){const I=s.inv.map(p=>{const c=vis(p.y)&&inst(p.id,p.k);if(!c)return null;place(c,dt,V(p.x,p.y,PZ),0,new Quaternion().setFromAxisAngle(Z,Math.PI));legs(c,...SIT);return c});I.forEach((c,i)=>{if(!c)return;const u=I[i+1];if(u)for(const sd of['L','R']){const k=sd==='L'?1:-1;if(i===0&&sd==='R')continue;arm(c,sd,calf(u,sd,.42).add(loc(c,k*.055,0,.055)),loc(c,k,-.7,-.1),1,loc(c,-k*.75,.25,.1),loc(c,-k*.1,-.9,-.1));curl(c,sd,.5)}
     if(i===0){arm(c,'R',wp(c.B.Bip01_Head).add(loc(c,-.16,.34+.03*Math.sin(T*2.5),.18)),loc(c,-1,0,.2),1,loc(c,.1,1,.1),loc(c,.2,0,1));curl(c,'R',.5);const a=wp(c.B.Bip01_R_Finger2),d=a.clone().sub(wp(c.B.Bip01_R_Hand)).normalize();fresh2.visible=true;fresh2.position.copy(a).addScaledVector(d,.02).add(V(0,0,.03));fresh2.quaternion.setFromUnitVectors(Y,d)}c.bl=blink(c,dt);face(c,s.lips[s.inv[i].key]||0,c.bl,.2,.3)})}
   // 替えてくれた人（レア）。長い脚立に立っている
   tall.visible=!!s.side;if(s.side){const p=s.side;tall.position.set(p.x,p.y-.92,-.42);if(vis(p.y)){const c=inst(p.id,p.k);if(c){place(c,dt,V(p.x,p.y,-.34),0);head(c,-.35,.02);arm(c,'R',wp(c.B.Bip01_Head).add(loc(c,-.3,mix(-.3,.3,p.up),.25)),loc(c,-1,-.3,0),p.up,loc(c,-.3,1,.1),loc(c,.2,0,1));c.bl=blink(c,dt);face(c,s.lips[p.key]||0,c.bl,.1,.2)}}}
   A.forEach((c,i)=>{const p=tw[i];c.bl=blink(c,dt);face(c,s.lips[p.key]||0,Math.max(c.bl,p.bl||0),p.em??.3,p.rise||0)});if(cm){cm.bl=blink(cm,dt);face(cm,s.lips[C.key]||0,cm.bl,.1,.3)}
   rd.render(sc,cam)}};
 return api}
