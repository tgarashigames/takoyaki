/* 絵。three.js で、店員・のぞきこむ客・レシートを描く。決まりは sim.js が持つ。なおしたら src/build.sh で ../gl.js を作り直す。
   店と帳場と印刷機は、Blender で描いた1枚の絵（a/bg.webp、scene.py）。カメラの場所は動かさない。
   絵の中の帳場や印刷機で人や紙が隠れるように、見えない箱（occ）を同じ場所に置いてある。
   人は Microsoft Rocketbox（MIT）で、自動ドア（../jidoudoor/a）と同じもの。+z が客（あなた）の側。長さの単位は m、紙の長さだけ cm */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,DirectionalLight,Mesh,Group,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,PlaneGeometry,BoxGeometry,BufferGeometry,Float32BufferAttribute,
 CanvasTexture,TextureLoader,SRGBColorSpace,AgXToneMapping,PCFSoftShadowMap,Vector3,Quaternion,Matrix4,PMREMGenerator,DoubleSide,FrontSide,BackSide,RepeatWrapping} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import ANIM from '../../jidoudoor/src/anim.json';
import HDR from './env.hdr';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const X=new Vector3(1,0,0),Y=new Vector3(0,1,0),v1=new Vector3(),v2=new Vector3(),v3=new Vector3(),v4=new Vector3(),q1=new Quaternion(),q2=new Quaternion(),q3=new Quaternion(),m1=new Matrix4(),m2=new Matrix4();
const WALK='m_walk_neutral_01',IDLE='m_idle_neutral_01';
export const PW=.125,CH=10,TW=440,TH=352;   // 紙の幅(m)、1枚の区切り(cm)と、その絵の大きさ
const FOV=64,PITCH=11,SLOT=[0,1.243,-.645],HAND=[0,1.10,.05];
/* のぞきこむ客の立つ場所 [x, z, 向き] */
const SPOT=[[-.43,-1.78,.24],[.44,-1.85,-.24],[-.23,-2.3,.1],[.27,-2.35,-.12],[-.72,-2.45,.3]];
export function make(cv){
 const rd=new WebGLRenderer({canvas:cv,antialias:true});rd.outputColorSpace=SRGBColorSpace;rd.toneMapping=AgXToneMapping;rd.toneMappingExposure=1.5;rd.shadowMap.enabled=true;rd.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene(),cam=new PerspectiveCamera(FOV,.5,.05,60);cam.position.set(0,1.56,.4);sc.background=new Color('#20231f');
 {const t=new RGBELoader().parse(HDR.buffer),g=new PMREMGenerator(rd);sc.environment=g.fromEquirectangular(dataTex(t)).texture;sc.environmentIntensity=1.1}
 const key=new DirectionalLight('#fff6e8',2.2);key.position.set(-.5,3.2,.5);key.target.position.set(0,1,-1);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-1.2,right:1.2,top:1.6,bottom:-1.4,near:.5,far:6});key.shadow.bias=-.0006;key.shadow.normalBias=.01;key.shadow.radius=6;sc.add(key,key.target);
 const P=Math.PI,pit=PITCH*P/180,api={cast:{},bg:0};
 {const t=new TextureLoader().load('a/bg.webp',()=>{api.bg=1});t.colorSpace=SRGBColorSpace;const h=2*Math.tan(34*P/180)*40,m=new Mesh(new PlaneGeometry(h*.72,h),new MeshBasicMaterial({map:t,toneMapped:false,depthWrite:false}));m.rotation.x=-pit;m.position.set(0,1.56-Math.sin(pit)*40,.4-Math.cos(pit)*40);m.renderOrder=-9;sc.add(m)}
 {const occ=new MeshBasicMaterial({colorWrite:false}),b=(x0,x1,y0,y1,z0,z1)=>{const m=new Mesh(new BoxGeometry(x1-x0,y1-y0,z1-z0),occ);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.renderOrder=-5;sc.add(m)};
  b(-3,3,0,.919,-.98,-.16);b(-.105,.105,.9,1.105,-.8,-.6);b(-.095,.095,1.1,1.235,-.79,-.59);b(-.66,-.3,.9,1.03,-.86,-.5);b(-.63,-.33,1.1,1.3,-.7,-.675);b(-.5,-.46,1,1.2,-.72,-.68)}
 {const m=new Mesh(new PlaneGeometry(3,.84),new ShadowMaterial({opacity:.38}));m.rotation.x=-P/2;m.position.set(0,.9215,-.57);m.receiveShadow=true;sc.add(m)}
 /* ---- レシート ----
    c は「紙のはじめからの長さ（cm）」。印刷機の口に c=out、手もとに古い方がある。10cm ごとに1枚の絵を持ち、使い終わった絵は次に回す */
 const NS=10,NX=4,pool=[],live=new Map();let paint=()=>{};
 const back=new MeshStandardMaterial({color:'#dcdad2',roughness:.75,side:BackSide,envMapIntensity:.8});
 function sheet(){const c=document.createElement('canvas');c.width=TW;c.height=TH;const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;
  const g=new BufferGeometry(),n=(NS+1)*(NX+1),I=[];g.setAttribute('position',new Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new Float32BufferAttribute(new Float32Array(n*2),2));
  for(let j=0;j<NS;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+NX+1;I.push(a,a+1,b,b,a+1,b+1)}g.setIndex(I);
  const m=new Mesh(g,new MeshStandardMaterial({map:t,roughness:.5,side:FrontSide,alphaTest:.5,envMapIntensity:.8}));m.add(new Mesh(g,back));m.children[0].frustumCulled=m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.children[0].castShadow=true;sc.add(m);return{c,t,m,g}}
 const CP=[0,1,2,3].map(()=>new Vector3()),pts=Array.from({length:61},()=>new Vector3()),acc=new Float32Array(61);
 const bez=(u,o)=>{const k=1-u,a=k*k*k,b=3*k*k*u,c=3*k*u*u,d=u*u*u;return o.set(0,0,0).addScaledVector(CP[0],a).addScaledVector(CP[1],b).addScaledVector(CP[2],c).addScaledVector(CP[3],d)};
 const lenOf=h=>{shape(h);let L=0;for(let i=0;i<=60;i++){bez(i/60,pts[i]);if(i)L+=pts[i].distanceTo(pts[i-1]);acc[i]=L}return L};
 let P0=new Vector3(...SLOT),sway=0,drop=0;
 function shape(h){CP[0].copy(P0);CP[3].set(...HAND);CP[1].set(P0.x+sway*.3,P0.y+h*(1-drop)+.01,P0.z+.16-Math.min(.12,h*.2));CP[2].set(sway,HAND[1]+.03+h*.75,HAND[2]-.2-h*.12)}
 const L0=(shape(0),lenOf(0));api.L0=L0*100;
 function curve(L){let a=0,b=2;for(let i=0;i<18;i++){const m=(a+b)/2;if(lenOf(m)<L)a=m;else b=m}return lenOf(b)}
 const at=(u,o,tg)=>{let i=1;while(i<60&&acc[i]<u)i++;const k=cl((u-acc[i-1])/(acc[i]-acc[i-1]||1),0,1.5);o.copy(pts[i-1]).lerp(pts[i],k);tg.copy(pts[i]).sub(pts[i-1]).normalize();return o};
 /* 紙の形を決める。s: {out, slack, ten, fall 0〜1（切れて落ちる）} */
 function ribbon(T,s){const sh=s.ten>.3?(s.ten-.3)*.006:0;sway=Math.sin(T*1.9)*.006*(1+s.slack/12)+Math.sin(T*70)*sh;drop=s.fall||0;
  P0.set(SLOT[0]+drop*.05,mix(SLOT[1],.945,drop*drop),mix(SLOT[2],-.42,Math.sqrt(drop)));const L=curve(L0+s.slack/100+.0005),hi=s.out,lo=hi-L*100;
  const k0=Math.floor(lo/CH),k1=Math.floor((hi-.001)/CH);for(const[k,o]of live)if(k<k0||k>k1){live.delete(k);o.m.visible=false;pool.push(o)}
  for(let k=k0;k<=k1;k++){let o=live.get(k);if(!o){o=pool.pop()||sheet();o.m.visible=true;live.set(k,o);paint(o.c.getContext('2d'),k);o.t.needsUpdate=true}
   const pa=o.g.attributes.position.array,na=o.g.attributes.normal.array,ua=o.g.attributes.uv.array;
   for(let j=0;j<=NS;j++){const c=Math.min(hi,k*CH+j*CH/NS),u=(hi-c)/100;at(u,v1,v2);v3.set(0,-v2.z,v2.y);if(v3.y<0&&0)v3.negate();   // 紙の表（字のある面）
    const fl=Math.min(1,u/.05);for(let i=0;i<=NX;i++){const q=(j*(NX+1)+i),e=i/NX-.5,cu=(e*e*4-.35)*.0055*fl;
     pa[q*3]=v1.x+e*PW;pa[q*3+1]=v1.y-v3.y*cu*-1;pa[q*3+2]=v1.z+v3.z*cu;const nx=-e*.5*fl;v4.set(nx,-v3.y*-1,-v3.z*-1);na[q*3]=v4.x;na[q*3+1]=v2.z;na[q*3+2]=-v2.y;ua[q*2]=i/NX;ua[q*2+1]=(c-k*CH)/CH}}
   for(const a of['position','normal','uv'])o.g.attributes[a].needsUpdate=true}}
 /* 切れ目。絵のふちを、ぎざぎざに消す */
 api.rip=out=>{const k=Math.floor((out-.001)/CH),o=live.get(k);if(!o)return;const g=o.c.getContext('2d'),y=TH-(out-k*CH)/CH*TH;g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(0,-9);let q=18;for(let x=0;x<=TW;x+=13){q=cl(q+(Math.random()-.5)*26,4,46);g.lineTo(x,y+q)}g.lineTo(TW,-9);g.fill();g.restore();o.t.needsUpdate=true};
 api.repaint=()=>{for(const[k,o]of live){o.m.visible=false;pool.push(o)}live.clear()};
 /* 切れこみ。張ると、口の両はしに出る */
 const nick=[-1,1].map(d=>{const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute([0,-.004,0,-d*1,.002,0,0,.008,0],3));const m=new Mesh(g,new MeshBasicMaterial({color:'#16171a',side:DoubleSide}));m.position.set(d*(PW/2+.001),SLOT[1]+.006,SLOT[2]+.014);m.renderOrder=3;sc.add(m);return m});
 /* ---- 手前にたまっていくレシート ---- */
 const heap=new Group();sc.add(heap);let heapT=null,rs=1;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
 api.heapTex=c=>{heapT=new CanvasTexture(c);heapT.colorSpace=SRGBColorSpace;heapT.wrapT=RepeatWrapping;heapT.anisotropy=4};
 function coil(n){rs=n*7919+13;const side=n%2?1:-1,r=Math.floor(n/2),x0=side*(.155+.1*rnd()+.02*Math.min(r,5)),z0=-.34+.16*(rnd()-.5)-.01*r,y0=.924+Math.min(.16,r*.016),yaw=(rnd()-.5)*2.4,g=new BufferGeometry(),p=[],u=[],I=[],N=90;let x=0,y=.004,a=0,L=0;
  const folds=5+rnd()*3,w=.13+rnd()*.07;for(let i=0;i<=N;i++){const t=i/N,f=t*folds,k=Math.floor(f),e=f-k,d=k%2?1:-1,px=d*(w/2-w*(.5-.5*Math.cos(e*P))),py=.004+f*.006+Math.sin(e*P)*(.012+.02*((k*37%10)/10))*(1-.3*t)+t*.012;const dx=px-x,dy=py-y;if(i)L+=Math.hypot(dx,dy);x=px;y=py;const c=Math.cos(yaw+t*.5),s=Math.sin(yaw+t*.5);for(const q of[-.5,.5]){const z=q*PW;p.push(x0+px*c-z*s,y0+py,z0+px*s+z*c);u.push(q+.5,L/.4)}if(i<N)I.push(i*2,i*2+1,i*2+2,i*2+2,i*2+1,i*2+3)}
  g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('uv',new Float32BufferAttribute(u,2));g.setIndex(I);g.computeVertexNormals();const m=new Mesh(g,new MeshStandardMaterial({map:heapT,color:'#f4f2ec',roughness:.6,side:DoubleSide,envMapIntensity:.7}));m.castShadow=m.receiveShadow=true;heap.add(m)}
 api.pile=m=>{const n=Math.min(26,Math.floor(m/.8));while(heap.children.length>n){const c=heap.children.pop();c.geometry.dispose();c.material.dispose()}while(heap.children.length<n)coil(heap.children.length)};
 /* ---- 人 ---- */
 const gl=new GLTFLoader();gl.setMeshoptDecoder(MeshoptDecoder);gl.register(p=>{p.textureLoader=new TextureLoader(p.options.manager);return{name:'img'}});
 const cast=api.cast;
 api.load=(id,o={})=>{if(cast[id])return cast[id].p;const c=cast[id]={id,ok:false};c.p=fetch('a/'+id+'.glb').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>gl.parseAsync(b,'')).then(g=>{
   const root=new Group();root.add(g.scene);sc.add(root);root.visible=false;const B={},ap=[];g.scene.traverse(n=>{if(!B[n.name])B[n.name]=n;if(n.isMesh){n.castShadow=n.receiveShadow=true;n.frustumCulled=false;const m=n.material,k=m.name;m.metalness=0;
     if(k==='head'){m.roughness=.52;m.normalScale.set(.8,.8);skin(m)}else if(k==='opacity'){m.transparent=true;m.depthWrite=false;m.side=DoubleSide;m.alphaTest=.02;m.roughness=.55;n.renderOrder=1;n.castShadow=false}else{m.roughness=.82;if(o.apron)ap.push(n)}}});
   root.updateMatrixWorld(true);for(const n of ap){n.skeleton.update();apron(n,B)}
   Object.assign(c,{root,B,ph:Math.random(),t:Math.random()*9,rest:{},x:null,in:0,nodT:9});for(const k in B)if(B[k].isBone)c.rest[k]={q:B[k].quaternion.clone(),p:B[k].position.clone()};
   const b0=B.Bip01;c.base={q:b0.quaternion.clone(),p:b0.position.clone()};c.ok=true;return c});return c.p};
 /* 前かけ。服のいちばん前の面をなぞった、なめらかな1枚の布を作って、胸の骨に付ける。形の外は捨てる */
 function apron(n,B){const q=new Vector3(),p=n.geometry.attributes.position,V=[];for(let i=0;i<p.count;i++){n.getVertexPosition(i,q);q.applyMatrix4(n.matrixWorld);if(Math.abs(q.x)<.26&&q.y>.84&&q.y<1.58&&q.z>-.04)V.push([q.x,q.y,q.z])}
  const U=26,R=40,x0=-.21,y0=.88,dx=.42/U,dy=.66/R;let H=[];for(let j=0;j<=R;j++)for(let i=0;i<=U;i++){const x=x0+i*dx,y=y0+j*dy;let z=-1;for(const v of V)if(Math.abs(v[0]-x)<.032&&Math.abs(v[1]-y)<.032&&v[2]>z)z=v[2];H.push(z<-.5?0:z)}
  for(let k=0;k<4;k++)H=H.map((h,e)=>{const i=e%(U+1),j=e/(U+1)|0;let a=0,c=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)if(i+x>=0&&i+x<=U&&j+y>=0&&j+y<=R){a+=H[e+x+y*(U+1)];c++}return a/c});
  const g=new BufferGeometry(),P=[],I=[];H.forEach((h,e)=>P.push(x0+e%(U+1)*dx,y0+(e/(U+1)|0)*dy,h+.006));for(let j=0;j<R;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+U+1;I.push(a,a+1,b,b,a+1,b+1)}g.setAttribute('position',new Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  const m=new MeshStandardMaterial({color:'#0e5a35',roughness:.88,side:DoubleSide});m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
   s.fragmentShader='varying vec3 vW;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   float ax=abs(vW.x),by=vW.y,w=by>1.08?mix(.17,.10,smoothstep(1.08,1.33,by)):.2;
   bool strap=by>=1.33&&abs(ax-mix(.088,.078,smoothstep(1.33,1.5,by)))<.013;
   if(!((by<1.345&&ax<w)||strap))discard;
   float ed=by<1.345?min(w-ax,1.345-by):1.;if(ed>.008&&ed<.0105)diffuseColor.rgb*=1.5;
   diffuseColor.rgb*=.94+.06*sin(vW.x*1800.)*sin(vW.y*1800.);
   vec2 b=vec2(vW.x-.052,by-1.285);if(abs(b.x)<.034&&abs(b.y)<.013){diffuseColor.rgb=vec3(.9);if(abs(b.y-.003)<.0035&&abs(b.x)<.024&&fract(b.x*140.)>.22)diffuseColor.rgb=vec3(.06);if(abs(b.y+.007)<.0015&&abs(b.x)<.028)diffuseColor.rgb=vec3(.03,.35,.18);}`)};
  const a=new Mesh(g,m);a.frustumCulled=false;a.castShadow=a.receiveShadow=true;sc.add(a);a.updateMatrixWorld(true);B.Bip01_Spine1.attach(a)}
 function skin(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.014)*(1.-abs(dot(normal,normalize(vViewPosition))));\n#include <opaque_fragment>')}}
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
 function face(c,lip,bl,em,rise=0){const s=.01;shift(c,'Bip01_LEyeBlinkTop',0,-bl*.0105,0);shift(c,'Bip01_REyeBlinkTop',0,-bl*.0105,0);
  const J=c.B.Bip01_MJaw;J.quaternion.copy(c.rest.Bip01_MJaw.q);if(lip>0)turn(J,v3.copy(X).applyQuaternion(c.root.quaternion),lip*.11);
  shift(c,'Bip01_LInnerEyebrow',0,(em*.35+rise*.5)*s,0);shift(c,'Bip01_RInnerEyebrow',0,(em*.35+rise*.5)*s,0);shift(c,'Bip01_LOuterEyebrow',0,(-em*.3+rise*.5)*s,0);shift(c,'Bip01_ROuterEyebrow',0,(-em*.3+rise*.5)*s,0);shift(c,'Bip01_MMiddleEyebrow',0,(em*.15+rise*.4)*s,0);
  shift(c,'Bip01_LMouthCorner',0,-em*.35*s,0);shift(c,'Bip01_RMouthCorner',0,-em*.35*s,0)}

 const nod=(c,a)=>turn(c.B.Bip01_Neck,X,a);
 let T=0,zoom=0,tiltNow=.3,turnNow=0;
 /* s: {out,slack,ten,fall, lips:{id}, look 店員の目線 0=紙 1=あなた, guests:[{id,t 入ってからの秒}], sad 0〜1, zoom 0〜1, top:題名の画面か} */
 api.draw=(dt,s)=>{T+=dt;ribbon(T,s);nick.forEach((m,i)=>{const k=cl((s.ten-.35)/.65)*(s.fall?0:1);m.visible=k>0;m.scale.set(.004+k*.04,1,1)});
  for(const id in cast)if(cast[id].ok)cast[id].root.visible=false;
  const c=cast.beige;if(c&&c.ok){c.root.visible=true;c.t+=dt;clip(c,IDLE,c.t/3,1);c.root.position.set(.0,0,-1.25);c.root.updateMatrixWorld(true);
   tiltNow+=(mix(.36,.06,s.look)-tiltNow)*Math.min(1,dt*6);turn(c.B.Bip01_Spine1,X,.07);c.B.Bip01_Spine1.updateMatrixWorld(true);turn(c.B.Bip01_Neck,X,tiltNow*.5);c.B.Bip01_Neck.updateMatrixWorld(true);turn(c.B.Bip01_Head,X,tiltNow*.5+Math.sin(T*.9)*.015+(s.lips.beige||0)*.03);turn(c.B.Bip01_Head,Y,Math.sin(T*.43)*.05*(1-s.look));c.root.updateMatrixWorld(true);
   arm(c,'R',new Vector3(-.155,.975,-.86),new Vector3(-.8,-.5,-.5),1,new Vector3(.35,-.12,1),new Vector3(-1,0,.35));arm(c,'L',new Vector3(.155,.975,-.86),new Vector3(.8,-.5,-.5),1,new Vector3(-.35,-.12,1),new Vector3(1,0,.35));
   c.bl=blink(c,dt);face(c,s.lips.beige||0,Math.max(c.bl,(1-s.look)*.28),.1,s.look*.7)}
  s.guests.forEach((g,i)=>{const c=cast[g.id],S=SPOT[i];if(!c||!c.ok||!S)return;c.root.visible=true;c.t+=dt;const from=S[0]+Math.sign(S[0])*1.5,D=1.5/.85,u=cl(g.t/D),x=mix(from,S[0],u),w=u<1?1:Math.max(0,1-(g.t-D)*3);if(u<1)c.ph+=.85*dt/1.25;
   clip(c,IDLE,c.t/3,1);if(w>0)clip(c,WALK,c.ph,w);c.root.position.set(x,0,S[1]);c.root.rotation.y=mix(S[2],-Math.sign(S[0])*1.45,w);c.root.updateMatrixWorld(true);
   const k=1-w,tk=(s.lips[g.id]||0);c.nodT-=dt;if(c.nodT<0)c.nodT=3+Math.random()*5;const nd=c.nodT<1?Math.max(0,Math.sin(c.nodT*12.6))*.14:0;
   turn(c.B.Bip01_Spine1,X,k*.14);c.B.Bip01_Spine1.updateMatrixWorld(true);turn(c.B.Bip01_Neck,X,k*.1+nd+(s.sad||0)*.25);c.B.Bip01_Neck.updateMatrixWorld(true);turn(c.B.Bip01_Head,X,k*.1+(s.sad||0)*.2);turn(c.B.Bip01_Head,Y,k*.1*Math.sin(c.t*.5+i));
   c.bl=blink(c,dt);face(c,tk,c.bl,.15+(s.sad||0)*.6,.3+(s.sad||0)*.5)});
  zoom+=((s.zoom||0)-zoom)*Math.min(1,dt*3);cam.fov=FOV-zoom*6;cam.rotation.x=-pit+zoom*.02+Math.sin(T*.6)*.0016;cam.rotation.y=Math.sin(T*.47)*.0016;cam.updateProjectionMatrix();rd.render(sc,cam)};
 api.size=(w,h,d)=>{rd.setPixelRatio(d);rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();api.cmpx=2*Math.tan(FOV*P/360)*.54/h*100};
 api.painter=f=>paint=f;
 function blink(c,dt){c.bt=(c.bt??2)-dt;if(c.bt<0)c.bt=2+Math.random()*3.5;return c.bt<.16?Math.sin(c.bt/.16*3.14):0}
 return api}
import {DataTexture,RGBAFormat,HalfFloatType,LinearFilter,EquirectangularReflectionMapping,LinearSRGBColorSpace} from 'three';
function dataTex(t){const D=new DataTexture(t.data,t.width,t.height,RGBAFormat,t.type||HalfFloatType);D.minFilter=D.magFilter=LinearFilter;D.mapping=EquirectangularReflectionMapping;D.colorSpace=LinearSRGBColorSpace;D.flipY=true;D.needsUpdate=true;return D}
