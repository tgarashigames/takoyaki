/* 絵。three.js で、夜の廊下と、非常口の看板の中の人、点検の人、トイレの看板の2人を描く。決まりは sim.js が持つ。
   なおしたら src/build.sh で ../gl.js を作り直す。人の形と服は body.py（MakeHuman の CC0 素材）、ほかの形と模様はここで作る。
   向き: カメラは +z から -z を見る。点検の人は奥（-z）から歩いてくる。看板の人は左（-x）へ逃げている */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,HemisphereLight,PointLight,SpotLight,Mesh,Group,Object3D,MeshStandardMaterial,MeshBasicMaterial,ShaderMaterial,
 PlaneGeometry,BoxGeometry,SphereGeometry,CylinderGeometry,TorusGeometry,BufferGeometry,BufferAttribute,CanvasTexture,Texture,Bone,Skeleton,SkinnedMesh,Plane,DoubleSide,AdditiveBlending,
 SRGBColorSpace,ACESFilmicToneMapping,PCFSoftShadowMap,RepeatWrapping,Vector2,Vector3,Matrix4,Quaternion,WebGLRenderTarget,PMREMGenerator,HalfFloatType} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const X=new Vector3(1,0,0),Y=new Vector3(0,1,0),Q=()=>new Quaternion(),V=(x,y,z)=>new Vector3(x,y,z);
export const SY=2.03,SZ=1,CY=1.2,CZ=1.55,MS=.5,STOP=-1.75;   // 看板の高さ、大きさ、カメラ、人のちぢみ、点検の人が止まる所

/* ---- 人 ---- */
let BODY,TEX={};
async function loadBody(base){
 const r=await fetch(base+'body.bin');let b=await r.arrayBuffer();const u=new Uint8Array(b);
 if(u[0]===31&&u[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n;
 const A=(T,[p,c])=>new T(b,o+p,c),und=(a,k,n)=>{const r=new Float32Array(n*k);for(let j=0;j<k;j++){let s=0;for(let i=0;i<n;i++){s+=a[j*n+i];r[i*k+j]=s}}return r};
 BODY={B:h.B,P:h.P,c:{}};
 for(const c of h.c){const n=c.n,p=und(A(Int16Array,c.p),3,n).map(v=>v/12000),uv=und(A(Int16Array,c.uv),2,n).map(v=>v/4095),di=A(Uint16Array,c.i),I=new Uint16Array(di.length);let s=0;for(let i=0;i<I.length;i++){s=(s+di[i])&65535;I[i]=s}
  const si=A(Uint8Array,c.si),sw=A(Uint8Array,c.sw),S=new Uint8Array(n*4),W=new Uint8Array(n*4);for(let j=0;j<4;j++)for(let i=0;i<n;i++){S[i*4+j]=si[j*n+i];W[i*4+j]=sw[j*n+i]}
  const mo=([k,d])=>{k=A(Uint16Array,k);d=A(Int16Array,d);const r=new Float32Array(n*3);for(let i=0;i<k.length;i++)for(let j=0;j<3;j++)r[k[i]*3+j]=d[i*3+j]/3e4;return r};
  // なめらかな向き: 同じ場所の点は、まとめて1つの向きにする
  const N=new Float32Array(n*3),id=new Int32Array(n),mp=new Map();for(let i=0;i<n;i++){const k=Math.round(p[i*3]*12000)+'_'+Math.round(p[i*3+1]*12000)+'_'+Math.round(p[i*3+2]*12000);let g=mp.get(k);if(g===undefined)mp.set(k,g=i);id[i]=g}
  for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const v of[a,b,c]){const g=id[v/3]*3;N[g]+=x;N[g+1]+=y;N[g+2]+=z}}
  for(let i=0;i<n;i++){const g=id[i]*3,l=Math.hypot(N[g],N[g+1],N[g+2])||1;if(id[i]===i){N[g]/=l;N[g+1]/=l;N[g+2]/=l}else{N[i*3]=N[g];N[i*3+1]=N[g+1];N[i*3+2]=N[g+2]}}
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(p,3));g.setAttribute('normal',new BufferAttribute(N,3));g.setAttribute('uv',new BufferAttribute(uv,2));g.setAttribute('skinIndex',new BufferAttribute(S,4));g.setAttribute('skinWeight',new BufferAttribute(W,4,true));g.setIndex(new BufferAttribute(I,1));
  g.morphAttributes.position=[new BufferAttribute(mo(c.open),3),new BufferAttribute(mo(c.shut),3)];g.morphTargetsRelative=true;c.parts.forEach(([m,s,k],i)=>g.addGroup(s,k,i));
  BODY.c[c.name]={g,J:c.J.map(j=>V(...j)),tip:c.tip,parts:c.parts.map(x=>x[0]),eye:c.eye}}
 const tex=n=>new Promise(ok=>{const i=new Image();i.onload=()=>{const t=new Texture(i);t.colorSpace=SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;TEX[n]=t;ok()};i.onerror=ok;i.src=base+'tex/'+n+'.webp'});
 await Promise.all(['suit','fsuit','shoe','skin_guard','skin_man','skin_woman','hair_guard','hair_woman','brow_man','brow_guard','eye'].map(tex))}

/* 布のしわと、塗った色。tint があるときは、もとの絵の明るさだけ使って、その色に塗りつぶす */
const NOISE=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
function bodyMat(part,o){
 const cloth=part==='suit'||part==='fsuit',hair=part==='hair'||part==='brow',tx=part==='skin'?'skin_'+o.skin:part==='hair'?'hair_'+o.hair:part==='brow'?'brow_'+(o.skin==='guard'?'guard':'man'):part;
 const m=new MeshStandardMaterial({map:TEX[tx],roughness:cloth?.82:part==='eye'?.12:part==='shoe'?.35:hair?.6:.52,envMapIntensity:part==='eye'?1.6:.7});
 if(hair){m.alphaTest=part==='hair'?.45:.3;m.side=DoubleSide}if(part==='brow'){m.transparent=true;m.alphaTest=.05;m.depthWrite=false}
 if(cloth)m.side=DoubleSide;if(o.clip)m.clippingPlanes=o.clip;
 const tint=part!=='eye'&&o.tint?new Color(o.tint):null,cc=new Color(o.cloth||'#fff');
 m.onBeforeCompile=s=>{s.uniforms.uT={value:tint||cc};s.uniforms.uRim={value:new Color(o.rim||'#000')};s.uniforms.uNeck={value:new Vector2(...(o.neck||[9,9]))};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');
  const k={skin:'1.5,.55',suit:'6.,1.',fsuit:'3.2,1.',shoe:'7.,1.',hair:'3.,1.',brow:'1.,1.'}[part];
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vO;uniform vec3 uT,uRim;uniform vec2 uNeck;float gH;\n${NOISE}`)
   .replace('#include <map_fragment>',`#include <map_fragment>
gH=0.;${tint?`{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));${part==='brow'?'diffuseColor.rgb=uT*.25;':part==='skin'?'l=mix(.62,l*1.35,.75);diffuseColor.rgb=uT*l;':`${part==='shoe'?'l=max(l,.045);':''}vec2 kk=vec2(${k});l=min(pow(l*kk.x,.55),1.05);diffuseColor.rgb=uT*mix(.55,l,.85);`}
 ${part==='skin'?'float nk=smoothstep(uNeck.y+.003,uNeck.y-.003,vO.y+1.3*max(0.,vO.z-uNeck.x))*step(abs(vO.x),.14)*step(1.,vO.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.88,.84)*(.9+.14*n3(vO*90.)),nk);diffuseColor.rgb*=.93+.1*n3(vO*55.);':''}}`:part==='suit'&&o.cloth?`{float l=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=l<.12?uT*(.35+l*20.):diffuseColor.rgb*.92;}`:part==='hair'?'diffuseColor.rgb=mix(diffuseColor.rgb*.7,vec3(.42),.38*n3(vO*vec3(260.,40.,260.)));':''}
${cloth?'{vec3 q=vO;float d=n3(q*vec3(17.,6.,17.)+3.)+.45*n3(q*vec3(38.,15.,38.));float b=n3(vec3(q.x*9.,q.y*34.,q.z*9.)+7.)*(smoothstep(.16,.02,abs(q.y-.5))+smoothstep(.16,.0,q.y-.06)+.6*smoothstep(.1,.0,abs(q.y-1.12))*step(.2,abs(q.x)));gH=d*.013+b*.011;diffuseColor.rgb*=.78+.22*d+.1*b;}':''}`)
   .replace('#include <normal_fragment_maps>',`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 dh=clamp(vec2(dFdx(gH),dFdy(gH)),-.01,.01)*${(o.scale||1).toFixed(2)};vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dh.x*r1+dh.y*r2);vec3 nn=abs(dt)*normal-gr;float nl=length(nn);if(nl>1e-12)normal=nn/nl;vec3 vd=normalize(vViewPosition);float dv=dot(normal,vd);if(dv<.3)normal=normalize(normal+vd*(.3-dv));}`)
   .replace('#include <opaque_fragment>',`{${o.clip&&part!=='eye'?'outgoingLight=min(outgoingLight,diffuseColor.rgb*2.3+.02);':''}float rim=pow(1.-clamp(dot(nonPerturbedNormal,normalize(vViewPosition)),.22,1.),3.2)*.42;outgoingLight+=uRim*rim*(.06+diffuseColor.rgb*.8);${part==='skin'&&!tint?'outgoingLight+=diffuseColor.rgb*vec3(.35,.08,.04)*rim*.25;':''}}\n#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>part+(tint?'t':'')+(o.cloth||'')+(o.scale||1)+(o.clip?'c':'');return m}
class Hito{
 constructor(name,o){const c=BODY.c[name];if(o.neck){const h=c.J[BODY.B.indexOf('head')];o.neck=[h.z,h.y+o.neck]}this.c=c;this.o=o;this.J=c.J;const I=this.I=Object.fromEntries(BODY.B.map((b,i)=>[b,i]));
  this.b=BODY.B.map((n,i)=>{const b=new Bone();b.name=n;const p=I[BODY.P[i]];this.root??=b;b.position.copy(c.J[i]);if(p!==undefined)b.position.sub(c.J[p]);return b});BODY.B.forEach((n,i)=>{const p=I[BODY.P[i]];if(p!==undefined)this.b[p].add(this.b[i])});
  this.g=new Group();this.g.add(this.b[0]);this.g.scale.setScalar(o.scale||1);this.g.updateMatrixWorld(true);
  this.m=new SkinnedMesh(c.g,c.parts.map(p=>bodyMat(p,o)));this.m.frustumCulled=false;this.g.add(this.m);
  const inv=c.J.map(j=>new Matrix4().makeTranslation(-j.x,-j.y,-j.z));this.sk=new Skeleton(this.b,inv);this.m.bind(this.sk,new Matrix4());this.m.castShadow=!!o.shadow;this.m.receiveShadow=!!o.shadow;
  this.q=BODY.B.map(()=>Q());this.rd={};const d=(a,b)=>this.rd[a]=(Array.isArray(b)?V(...b):c.J[I[b]]).clone().sub(c.J[I[a]]).normalize();
  this.L={};for(const s of['_l','_r']){d('upperarm'+s,'lowerarm'+s);d('lowerarm'+s,'hand'+s);d('hand'+s,c.tip['hand'+s]);d('thigh'+s,'calf'+s);d('calf'+s,'foot'+s);for(const[a,b]of[['thigh','calf'],['calf','foot'],['upperarm','lowerarm'],['lowerarm','hand']])this.L[a]=c.J[I[a+s]].distanceTo(c.J[I[b+s]])}
  this.off=V(0,0,0)}
 set(n,q){this.q[this.I[n]].copy(q)}
 aim(n,x,y,z,pre){const q=this.q[this.I[n]];q.setFromUnitVectors(this.rd[n],V(x,y,z).normalize());if(pre)q.multiply(pre)}
 done(){BODY.B.forEach((n,i)=>{const p=this.I[BODY.P[i]];const q=this.b[i].quaternion;if(p===undefined)q.copy(this.q[i]);else q.copy(this.q[p]).invert().multiply(this.q[i])});this.b[0].position.copy(this.J[0]).add(this.off)}
 spine(lean,side=0,tw=0){const q=Q().setFromAxisAngle(X,lean*.35);this.set('pelvis',q);const a=Q().setFromAxisAngle(X,lean),z=Q().setFromAxisAngle(V(0,0,1),side),y=Q().setFromAxisAngle(Y,tw);const f=Q().copy(y).multiply(z).multiply(a);this.set('spine_01',Q().copy(q).slerp(f,.4));this.set('spine_02',Q().copy(q).slerp(f,.7));this.set('spine_03',f);this.set('clavicle_l',f);this.set('clavicle_r',f);return f}
 head(p,y,r=0){const q=Q().setFromAxisAngle(Y,y).multiply(Q().setFromAxisAngle(X,p)).multiply(Q().setFromAxisAngle(V(0,0,1),r));this.set('head',q);this.set('neck_01',Q().copy(this.q[this.I.spine_03]).slerp(q,.5))}
 leg(s,a,b,f,out=.03){const k=s==='_l'?1:-1;this.aim('thigh'+s,k*out,-Math.cos(a),Math.sin(a));this.aim('calf'+s,k*out*.5,-Math.cos(b),Math.sin(b));this.set('foot'+s,Q().setFromAxisAngle(X,f));this.set('ball'+s,Q().setFromAxisAngle(X,Math.min(f,f*.5)))}
 arm(s,a,b,o1=.14,o2=.06,h=0){const k=s==='_l'?1:-1;this.aim('upperarm'+s,k*o1,-Math.cos(a),Math.sin(a));this.aim('lowerarm'+s,k*o2,-Math.cos(b),Math.sin(b));this.aim('hand'+s,k*o2*.3,-Math.cos(b+h),Math.sin(b+h))}
 foot(s){const v=(a,b)=>this.J[this.I[a+s]].clone().sub(this.J[this.I[b+s]]),J=this.J,h=J[this.I['thigh'+s]].clone().sub(J[0]).applyQuaternion(this.q[0]).add(J[0]);h.add(v('calf','thigh').applyQuaternion(this.q[this.I['thigh'+s]])).add(v('foot','calf').applyQuaternion(this.q[this.I['calf'+s]]));return h}
 face(o,s){this.m.morphTargetInfluences[0]=o;this.m.morphTargetInfluences[1]=s}
 at(n,x=0,y=0,z=0){return V(x,y,z).applyMatrix4(this.b[this.I[n]].matrixWorld)}}

/* ---- 看板の人の姿勢。a: 足と手の上がり具合（0 おろす、1 正しい） ---- */
const D=Math.PI/180;
export const RANGE={leg:62,armF:70,armB:58};
function poseMan(h,s){const a=s.a,w=cl(a.leg,0,1.3),L=Math.min(w,1);
 const br=Math.sin(s.t*1.5)*.012,tr=k=>s.tr?Math.sin(s.t*47+k)*s.tr*.03:0;
 h.spine(mix(.05,.3,L)+br+(s.slump||0)*.12,0,(1-L)*.12);h.head(mix(.02,-.02,L)+s.nod,s.look*1.05,(1-L)*.05);
 h.leg('_l',mix(3,34,L)*D,mix(-2,-24,L)*D,0);                    // 立っている足
 const t=mix(-2,-50,w)*D+tr(0),c=mix(-5,-88,w)*D+tr(1)*1.4;h.leg('_r',t,c,-c*.72+(1-L)*0);
 const f=a.armF,b=a.armB;h.arm('_r',mix(4,66,f)*D+tr(2),mix(14,122,f)*D+tr(3),.13,.1);h.arm('_l',mix(-3,-62,b)*D+tr(4),mix(9,-4,b)*D+mix(0,.35,b)+tr(5),.15,.05);
 const p=h.foot('_l'),z=h.J[h.I.foot_l];h.off.set(0,h.off.y+z.y-p.y-h.off.y,z.z-p.z+mix(0,.05,L));h.done()}

/* ---- 模様 ---- */
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
const grime=(g,w,h,n,a,c='40,36,26')=>{for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h,r=rnd()*w*.12+4,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a*rnd()})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}};
const speck=(g,w,h,a)=>{const d=g.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const k=(rnd()-.5)*a;d.data[i]+=k;d.data[i+1]+=k;d.data[i+2]+=k}g.putImageData(d,0,0)};

export async function make(canvas,base=''){
 await loadBody(base);
 const R=new WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=SRGBColorSpace;R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=PCFSoftShadowMap;R.localClippingEnabled=true;
 const S=new Scene();S.background=new Color('#05070a');S.fog=new Fog('#070b0d',5,17);const pm=new PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.13;
 const C=new PerspectiveCamera(50,1,.1,40);C.position.set(0,CY,CZ);
 const std=(o)=>new MeshStandardMaterial({roughness:.8,...o}),add=(g,m,x,y,z,ry=0,p=S)=>{const o=new Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;p.add(o);return o},box=(w,h,d)=>new BoxGeometry(w,h,d);
 /* 廊下 */
 const WX=1.3,CH=2.78,ZE=-13;
 const wallT=cv(1024,1024,(g,w,h)=>{g.fillStyle='#d9d4c4';g.fillRect(0,0,w,h);g.fillStyle='#8fa096';g.fillRect(0,h*.66,w,h*.34);g.fillStyle='#6f7f76';g.fillRect(0,h*.655,w,6);g.fillStyle='#3b3f3c';g.fillRect(0,h*.965,w,h*.04);grime(g,w,h,60,.1);g.strokeStyle='rgba(60,50,40,.16)';for(let i=0;i<26;i++){g.lineWidth=rnd()*3+1;g.beginPath();const x=rnd()*w,y=h*(.7+rnd()*.25);g.moveTo(x,y);g.lineTo(x+rnd()*160,y+rnd()*8);g.stroke()}const ao=(y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,`rgba(10,14,12,${a})`);q.addColorStop(1,`rgba(10,14,12,${b})`);g.fillStyle=q;g.fillRect(0,Math.min(y0,y1),w,Math.abs(y1-y0))};ao(0,h*.16,.5,0);ao(h*.82,h,0,.5);speck(g,w,h,12)});wallT.wrapS=RepeatWrapping;wallT.repeat.set(6,1);
 const wallM=std({map:wallT,roughness:.62});for(const s of[-1,1])add(new PlaneGeometry(18,CH),wallM,s*WX,CH/2,-5,-s*Math.PI/2).receiveShadow=true;
 add(new PlaneGeometry(WX*2,CH),wallM,0,CH/2,ZE).receiveShadow=true;
 const ceT=cv(512,512,(g,w,h)=>{g.fillStyle='#c9c8c0';g.fillRect(0,0,w,h);g.fillStyle='rgba(50,48,40,.5)';for(let i=0;i<900;i++)g.fillRect(rnd()*w,rnd()*h,rnd()*9+2,rnd()*3+1);g.strokeStyle='#77766f';g.lineWidth=4;g.strokeRect(0,0,w,h);grime(g,w,h,12,.14)});ceT.wrapS=ceT.wrapT=RepeatWrapping;ceT.repeat.set(3,19);
 const ce=add(new PlaneGeometry(WX*2,18),std({map:ceT,roughness:.95}),0,CH,-5);ce.rotation.x=Math.PI/2;
 const flT=cv(1024,1024,(g,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const k=(rnd()-.5)*9;g.fillStyle=`rgb(${150+k},${152+k},${140+k})`;g.fillRect(i*w/4,j*h/4,w/4,h/4)}for(let i=0;i<9000;i++){g.fillStyle=rnd()<.5?'rgba(70,74,66,.35)':'rgba(215,214,200,.35)';g.fillRect(rnd()*w,rnd()*h,rnd()*5+1,rnd()*4+1)}g.strokeStyle='rgba(50,50,44,.6)';g.lineWidth=2;for(let i=0;i<4;i++){g.strokeRect(i*w/4,-9,w/4,h+18);g.strokeRect(-9,i*h/4,w+18,h/4)}grime(g,w,h,40,.13)});flT.wrapS=flT.wrapT=RepeatWrapping;flT.repeat.set(1.4,9.5);
 const RT=new WebGLRenderTarget(384,512,{type:HalfFloatType}),RC=new PerspectiveCamera(92,.75,.1,40);RC.position.set(0,-CY,CZ);RC.up.set(0,-1,0);RC.lookAt(0,-CY-.35,-10);RC.updateMatrixWorld();RC.updateProjectionMatrix();const TM=new Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(RC.projectionMatrix).multiply(RC.matrixWorldInverse);
 const flM=std({map:flT,roughness:.34,envMapIntensity:.6});flM.onBeforeCompile=s=>{s.uniforms.tR={value:RT.texture};s.uniforms.uTM={value:TM};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform mat4 uTM;varying vec4 vR;varying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vR=uTM*vec4(vWp,1.);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tR;varying vec4 vR;varying vec3 vWp;'+NOISE).replace('#include <opaque_fragment>',`{vec2 u=vR.xy/vR.w;float wb=(n3(vec3(vWp.xz*3.,1.))-.5)*.012;vec3 r=vec3(0.);float ws=0.;for(int i=-3;i<=3;i++){float k=float(i),w=exp(-k*k*.16);r+=texture2D(tR,u+vec2(wb+k*.0016*mod(k*k,3.),k*.0075)).rgb*w;ws+=w;}float f=.1+.55*pow(1.-saturate(normalize(vViewPosition).y*1.),4.)*.6;float smg=.65+.5*n3(vec3(vWp.xz*1.6,4.));outgoingLight+=min(r/ws,vec3(1.1))*f*smg;}\n#include <opaque_fragment>`)};
 const fl=add(new PlaneGeometry(WX*2,18),flM,0,0,-5);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
 /* 手すり、ドア、掲示板、消火器の箱 */
 const rail=std({color:'#7c5a3c',roughness:.45}),met=std({color:'#aab0b2',roughness:.35,metalness:.8}),dark=std({color:'#1b1f22',roughness:.5});
 for(const s of[-1,1]){const r=add(new CylinderGeometry(.021,.021,11,12),rail,s*(WX-.07),.86,-6.4);r.rotation.x=Math.PI/2;for(let i=0;i<6;i++)add(box(.06,.03,.03),met,s*(WX-.035),.84,-1.4-i*2)}
 const doorT=cv(256,512,(g,w,h)=>{g.fillStyle='#a9a594';g.fillRect(0,0,w,h);grime(g,w,h,20,.14);g.fillStyle='#1c2426';g.fillRect(w*.58,h*.16,w*.2,h*.3);g.strokeStyle='#6a675b';g.lineWidth=5;g.strokeRect(w*.58,h*.16,w*.2,h*.3);speck(g,w,h,10)}),doorM=std({map:doorT,roughness:.55}),fr=std({color:'#5e625c',roughness:.5});
 const doors=[],dOpen=[0,0],holeM=new MeshBasicMaterial({color:'#020304'});for(const[s,z]of[[-1,-3.4],[1,-4.6],[-1,-6.6],[1,-8],[-1,-9.8]]){add(box(.05,2.1,1),fr,s*WX,1.05,z);const dp=add(new PlaneGeometry(.9,2.02),doorM,s*(WX-.028),1.02,z,-s*Math.PI/2);if(doors.length<2){const h=add(new PlaneGeometry(.9,2.02),holeM,s*(WX-.0265),1.02,z,-s*Math.PI/2);h.visible=false;doors.push({h,p:dp,s,z})}add(new SphereGeometry(.03,10,8),met,s*(WX-.07),1,z+s*.36)}
 const paper=cv(512,384,(g,w,h)=>{g.fillStyle='#4d6b53';g.fillRect(0,0,w,h);const P=(x,y,a,b,c)=>{g.save();g.translate(x,y);g.rotate((rnd()-.5)*.05);g.fillStyle=c;g.fillRect(0,0,a,b);g.fillStyle='rgba(30,30,40,.7)';for(let i=0;i<8;i++)g.fillRect(a*.12,b*(.24+i*.09),a*(.4+rnd()*.36),3);g.fillRect(a*.12,b*.08,a*.6,9);g.restore()};P(24,22,130,180,'#f1eee2');P(180,30,150,110,'#f7e9a9');P(350,24,130,178,'#eef0f2');P(178,166,150,196,'#f4f2ea');P(30,222,128,130,'#e9d3d0');P(350,222,128,132,'#f1eee2')});
 add(box(.03,.66,.92),fr,-WX,1.5,-1.9);add(new PlaneGeometry(.86,.6),std({map:paper}),-WX+.018,1.5,-1.9,Math.PI/2);
 add(box(.12,.62,.36),std({color:'#b3201c',roughness:.4}),WX-.05,.7,-2.9);const lampR=add(new SphereGeometry(.045,14,10),new MeshBasicMaterial({color:'#ff2a1a'}),WX-.12,1.12,-2.9);lampR.scale.x=.6;
 /* 奥の窓と、奥の蛍光灯 */
 const winT=cv(256,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0a1430');q.addColorStop(1,'#1d2c50');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<34;i++){g.fillStyle=rnd()<.6?'rgba(255,214,140,.8)':'rgba(190,210,255,.6)';g.fillRect(rnd()*w,h*(.55+rnd()*.42),4,5)}});
 const winM=new MeshBasicMaterial({map:winT});add(box(1.24,1.14,.06),fr,0,1.5,ZE+.01);add(new PlaneGeometry(1.12,1.02),winM,0,1.5,ZE+.05);add(box(.04,1.04,.05),fr,0,1.5,ZE+.06);
 const tube=new MeshBasicMaterial({color:new Color(1.9,2.1,2.1)}),tubeOff=std({color:'#c9ccca',roughness:.4});for(const z of[-3.2,-6.2,-9.2])for(const s of[-1,1]){add(box(.3,.05,1.25),std({color:'#e4e4dd'}),s*.0,CH-.03,z);add(box(.05,.03,1.16),z<-9?tube:tubeOff,s*.07,CH-.065,z)}
 const far=new PointLight('#dff2ee',15,11,1.7);far.position.set(0,CH-.35,-9.2);S.add(far);
 S.add(new HemisphereLight('#7f9ab0','#2b2e28',.2));
 /* 看板 */
 const G=new Group();G.position.set(0,SY,0);S.add(G);const H=SZ/2,fm=std({color:'#c6cac8',roughness:.3,metalness:.75});
 for(const[w,h,x,y]of[[SZ+.05,.035,0,H+.008],[SZ+.05,.035,0,-H-.008],[.035,SZ+.05,-H-.008,0],[.035,SZ+.05,H+.008,0]])add(box(w,h,.25),fm,x,y,-.03,0,G);
 for(const s of[-1,1]){const r=add(new CylinderGeometry(.011,.011,.3,10),met,s*.33,H+.15,-.02,0,G);add(new CylinderGeometry(.03,.03,.012,14),met,s*.33,CH-SY-.006,-.02,0,G)}
 const FLY=-.415,pnT=cv(1024,1024,(g,w,h)=>{const px=x=>(x+.5)*w,py=y=>(.5-y)*h;g.fillStyle='#008a4a';g.fillRect(0,0,w,h);g.fillStyle='#fbfff8';g.beginPath();g.moveTo(px(-.43),py(.425));g.lineTo(px(.3),py(.425));g.lineTo(px(.3),py(FLY+.055));g.lineTo(px(.5),py(FLY+.055));g.lineTo(px(.5),py(FLY+.012));g.lineTo(px(-.43),py(FLY+.012));g.closePath();g.fill();
   g.globalCompositeOperation='multiply';const q=g.createRadialGradient(w/2,h/2,h*.25,w/2,h/2,h*.75);q.addColorStop(0,'#fff');q.addColorStop(1,'#a9b8a8');g.fillStyle=q;g.fillRect(0,0,w,h);grime(g,w,h,26,.07,'120,100,50');g.globalCompositeOperation='source-over';g.fillStyle='rgba(30,25,15,.55)';for(const[x,y]of[[.1,.97],[.13,.975],[.62,.968],[.83,.974],[.85,.97]]){g.beginPath();g.ellipse(w*x,h*y,5,3,x*9,0,7);g.fill()}});
 const GT=new WebGLRenderTarget(512,512),GC=new PerspectiveCamera(38,1,.1,9);GC.position.copy(C.position);GC.lookAt(0,SY,0);GC.updateMatrixWorld();GC.updateProjectionMatrix();
 const pnM=new ShaderMaterial({uniforms:{t:{value:pnT},g:{value:GT.texture},vp:{value:new Matrix4().multiplyMatrices(GC.projectionMatrix,GC.matrixWorldInverse)},k:{value:1},gk:{value:.45},sh:{value:V(0,0,0)},torch:{value:0}},vertexShader:'varying vec2 u;varying vec4 q;uniform mat4 vp;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);q=vp*w;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`varying vec2 u;varying vec4 q;uniform sampler2D t,g;uniform float k,gk,torch;uniform vec3 sh;void main(){vec3 c=texture2D(t,u).rgb;vec2 s=q.xy/q.w*.5+.5;float a=0.;for(int i=0;i<12;i++){float n=float(i)*2.4;a+=texture2D(g,s+vec2(cos(n),sin(n))*.0026*sqrt(float(i))).a;}a/=12.;
   c*=mix(vec3(1.),vec3(.80,.84,.62),a*gk*3.);float d=length((u-sh.xy)*vec2(1.,2.6));c*=1.-.28*exp(-d*d*60.)*sh.z;c*=.93+.07*cos((u.y-.5)*25.);c*=mix(k,k*1.25,torch);gl_FragColor=vec4(c*vec3(1.85,1.95,1.85),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`});
 add(new PlaneGeometry(SZ,SZ),pnM,0,0,-.13,0,G);const ledge=add(box(SZ,.02,.23),std({color:'#cfe9dc',roughness:.35,emissive:'#3f8f6a',emissiveIntensity:.35}),0,FLY-.012,-.025,0,G);add(box(SZ,H+FLY-.015,.23),std({color:'#0b8a50',emissive:'#008548',emissiveIntensity:.8}),0,(-H+FLY-.02)/2,-.027,0,G);
 const clip=[new Plane(V(1,0,0),H-.006),new Plane(V(-1,0,0),H-.006)],mk=()=>{const h=new Hito('man',{skin:'man',tint:'#0a9a57',rim:'#bff5d8',neck:-.012,scale:MS,clip});h.g.rotation.y=-Math.PI/2;G.add(h.g);return h};
 const man0=mk(),man2=mk();let man=man0;man2.g.visible=false;const MX=-.035;
 const inL=new PointLight('#f2fff6',1.5,2.4,1.5);inL.position.set(-.34,.3,.62);G.add(inL);const sgL=new PointLight('#8dffc4',1.5,7,1.7);sgL.position.set(0,-.25,-.55);G.add(sgL);const sgF=new PointLight('#b9ffd9',.45,5,1.7);sgF.position.set(0,-.2,.55);G.add(sgF);
 /* 看板のまわりのにじみ */
 const halo=cv(256,256,(g,w)=>{const q=g.createRadialGradient(w/2,w/2,w*.16,w/2,w/2,w/2);q.addColorStop(0,'rgba(120,255,190,.5)');q.addColorStop(.45,'rgba(70,200,140,.13)');q.addColorStop(1,'rgba(0,60,40,0)');g.fillStyle=q;g.fillRect(0,0,w,w)});const haM=new MeshBasicMaterial({map:halo,transparent:true,blending:AdditiveBlending,depthWrite:false,fog:false});add(new PlaneGeometry(2.5,2.5),haM,0,0,-.17,0,G);
 /* トイレの看板 */
 const TG=new Group();TG.position.set(.9,1.5,-1.5);S.add(TG);const TH=.44;add(box(TH+.03,TH+.03,.05),fm,0,0,-.03,0,TG);add(box(.2,.03,.03),met,.25,.12,-.03,0,TG);
 add(new PlaneGeometry(TH,TH),new MeshBasicMaterial({map:cv(256,256,(g,w,h)=>{g.fillStyle='#f4f6f2';g.fillRect(0,0,w,h);g.fillStyle='#b9bdb8';g.fillRect(w/2-2,h*.1,4,h*.8);grime(g,w,h,14,.1,'110,100,70')})}),0,0,.0,0,TG);
 const tm=new Hito('man',{skin:'man',tint:'#1c55b8',rim:'#9fc0ff',neck:-.012,scale:.235}),tw=new Hito('woman',{skin:'woman',hair:'woman',tint:'#c9202c',rim:'#ffb0a8',neck:-.012,scale:.25});tm.g.position.set(-.1,-TH/2+.02,.05);tw.g.position.set(.1,-TH/2+.02,.05);TG.add(tm.g,tw.g);const tL=new PointLight('#fff8f0',.5,1.2,1.5);tL.position.set(-.05,.12,.5);TG.add(tL);
 /* 点検の人 */
 const gd0=new Hito('guard',{skin:'guard',hair:'guard',cloth:'#1c2740',shadow:1,scale:1.05});let gd=gd0,cap;S.add(gd.g);gd.m.receiveShadow=true;
 const hb=gd.b[gd.I.head],hj=gd.J[gd.I.head],navy=std({color:'#1a2338',roughness:.75}),gold=std({color:'#d9b65a',roughness:.3,metalness:.9});
 {const c=cap=new Group();const top=gd.c.tip.head[1]-hj.y;c.position.set(0,top-.055,.012);hb.add(c);const a=new Mesh(new CylinderGeometry(.088,.083,.055,28),navy);a.scale.z=1.2;c.add(a);const b=new Mesh(new SphereGeometry(.118,28,16),navy);b.scale.set(1,.34,1.16);b.position.set(0,.026,.006);b.rotation.x=-.1;c.add(b);const e=new Mesh(new TorusGeometry(.0865,.005,8,30),gold);e.rotation.x=Math.PI/2;e.scale.y=1.2;e.position.y=-.02;c.add(e);
  const v=new SphereGeometry(.1,24,8,Math.PI*.0,Math.PI,1.25,.34);const vs=new Mesh(v,std({color:'#0b0d12',roughness:.16,side:DoubleSide}));vs.scale.set(.95,.62,1.38);vs.position.set(0,-.038,.022);vs.rotation.x=.2;c.add(vs);const bd=new Mesh(new SphereGeometry(.016,12,8),gold);bd.scale.set(1,1.25,.4);bd.position.set(0,.022,.112);c.add(bd);c.traverse(o=>o.castShadow=true)}
 const ch=gd.b[gd.I.spine_03],cj=gd.J[gd.I.spine_03];{const P=(g,m,x,y,z,r=0)=>{const o=new Mesh(g,m);o.position.set(x,y-cj.y,z);o.rotation.x=r;ch.add(o)};P(box(.05,.016,.006),std({color:'#e9e9e4'}),-.085,1.16,.118,-.12)}
 const torch=new Group();{const r=new Mesh(new CylinderGeometry(.015,.015,.15,14),dark);r.rotation.x=Math.PI/2;torch.add(r);const h=new Mesh(new CylinderGeometry(.027,.017,.05,16),dark);h.rotation.x=Math.PI/2;h.position.z=.095;torch.add(h)}const lens=new Mesh(new CylinderGeometry(.024,.024,.004,16),new MeshBasicMaterial({color:new Color(4,3.8,3.2)}));lens.rotation.x=Math.PI/2;lens.position.z=.122;torch.add(lens);S.add(torch);
 const fleT=cv(128,128,(g,w)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,250,230,1)');q.addColorStop(.12,'rgba(255,240,200,.7)');q.addColorStop(.4,'rgba(255,230,180,.13)');q.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=q;g.fillRect(0,0,w,w)});const shT=cv(64,64,(g)=>{const q=g.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(0,0,0,.85)');q.addColorStop(.5,'rgba(0,0,0,.4)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),shM=new MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}),feet=[0,1,2].map(i=>{const o=add(new PlaneGeometry(i<2?.34:1,i<2?.5:.8),shM,0,.004+i*.001,0);o.rotation.x=-Math.PI/2;return o}),flare=add(new PlaneGeometry(1,1),new MeshBasicMaterial({map:fleT,transparent:true,blending:AdditiveBlending,depthWrite:false,fog:false}),0,0,0);
 const board=new Group();{const b=new Mesh(box(.2,.28,.006),std({color:'#6b4a2e',roughness:.6}));board.add(b);const p=new Mesh(new PlaneGeometry(.18,.25),std({map:cv(128,180,(g,w,h)=>{g.fillStyle='#f3f2ea';g.fillRect(0,0,w,h);g.fillStyle='#555';for(let i=0;i<12;i++)g.fillRect(10,24+i*12,70+rnd()*30,2);g.fillStyle='#c33';for(let i=0;i<6;i++)g.fillRect(108,20+i*12,8,8)})}));p.position.z=.004;board.add(p);const c=new Mesh(box(.07,.02,.012),met);c.position.set(0,.13,.008);board.add(c)}S.add(board);
 const sp=new SpotLight('#fff1d2',30,14,.3,.55,1.5);sp.castShadow=true;sp.shadow.mapSize.set(512,512);sp.shadow.camera.near=.2;sp.shadow.bias=-.002;S.add(sp,sp.target);
 /* ---- まれに起きること。api.rare(名前) で切りかえる。使うときに初めて作る ---- */
 let ra='';const made={},use=(k,f)=>made[k]??=f();
 const gold2=()=>{const h=new Hito('man',{skin:'man',tint:'#e0a11c',rim:'#fff2b8',neck:-.012,scale:MS,clip});h.m.material.forEach((m,i)=>{if(BODY.c.man.parts[i]!=='eye'){m.metalness=.7;m.roughness=.3;m.envMapIntensity=5}});h.g.rotation.y=-Math.PI/2;G.add(h.g);return h};
 const inSign=()=>{const h=new Hito('guard',{skin:'guard',hair:'guard',cloth:'#1c2740',scale:MS,clip});h.g.rotation.y=-Math.PI/2;G.add(h.g);const c=cap.clone();h.b[h.I.head].add(c);return h};   // 看板の中に立つ、点検の人
 const walker=()=>{const h=new Hito('man',{skin:'man',tint:'#0a9a57',rim:'#bff5d8',neck:-.012,shadow:1,scale:1.05});S.add(h.g);return h};   // 廊下に出てきた、緑の人
 /* 同じ骨で動く写し。at は置く場所（世界の行列） */
 const copy=(h,mat)=>{const m=new SkinnedMesh(h.m.geometry,h.m.material);m.bindMode='detached';m.bind(h.sk,new Matrix4());m.morphTargetInfluences=h.m.morphTargetInfluences;m.frustumCulled=false;m.matrixAutoUpdate=false;m.matrix.copy(mat);S.add(m);return m};
 const CREW=[[-.62,-.75],[.56,-.7],[-.02,-1.25],[-.66,-1.9],[.6,-1.8],[0,-2.5],[-.6,-3.1],[.6,-3],[.02,-3.8]];
 const crew=()=>CREW.map(([x,z])=>{const t=new Matrix4().makeTranslation(x,0,z),b=copy(gd0,t),k=[cap,torch,board].map(o=>{const c=o.clone();c.traverse(q=>q.castShadow=false);c.matrixAutoUpdate=false;S.add(c);return[o,c]});const f=new Mesh(flare.geometry,flare.material);S.add(f);return{t,b,k,f}});
 const KIN=[[.24,.78,-.045],[-.2,.5,.055],[.1,.36,.085],[-.33,.66,-.05]];
 const fam=()=>KIN.map(([x,k,z])=>{const y=SY+FLY;return copy(man0,new Matrix4().makeTranslation(MX+x,y,.035+z).multiply(new Matrix4().makeScale(k,k,k)).multiply(new Matrix4().makeTranslation(-MX,-y,-.035)))});
 /* 廊下の突きあたりの、開いたドア。外は昼で、暗い廊下に目が慣れているので白くとんで見える。遠くの景色は、小さい絵を引きのばしてぼかす */
 const EZ=-7.2,DW=.72,DH=2.12;
 const exit=()=>{const g=new Group(),B=(c,o={})=>new MeshBasicMaterial({color:c,fog:false,...o});
  const t=cv(96,96,(g,w,h)=>{const H=h*.5;let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#cfdbe2');q.addColorStop(1,'#f6f5ee');g.fillStyle=q;g.fillRect(0,0,w,H);
   g.fillStyle='rgba(150,168,172,.55)';g.beginPath();g.moveTo(0,H);for(const[x,y]of[[0,.4],[.14,.37],[.3,.43],[.44,.475],[.5,.5]])g.lineTo(x*w,y*h);g.fill();
   q=g.createLinearGradient(0,H,0,h*.66);q.addColorStop(0,'#b9c8cb');q.addColorStop(1,'#8fa6aa');g.fillStyle=q;g.fillRect(0,H,w,h*.16);g.fillStyle='#b5b3a6';g.fillRect(0,h*.64,w,h);g.fillStyle='#8b9479';for(let i=0;i<40;i++)g.fillRect(rnd()*w,h*(.625+rnd()*.03),2+rnd()*4,2)});
  const view=new Mesh(new PlaneGeometry(4.4,4.4),B(new Color(1.22,1.2,1.15),{map:t}));view.position.set(0,1.28,-12.2);g.add(view);
  const gr=cv(256,512,(g,w,h)=>{g.fillStyle='#bdbab0';g.fillRect(0,0,w,h);grime(g,w,h,40,.16);speck(g,w,h,26);g.fillStyle='rgba(60,60,55,.5)';for(const y of[.3,.68])g.fillRect(0,h*y,w,3)});
  const out=new Mesh(new PlaneGeometry(2.56,5),B(new Color(1.15,1.13,1.07),{map:gr}));out.rotation.x=-Math.PI/2;out.position.set(0,.006,EZ-2.5);g.add(out);
  const W2=(w,h,x,y)=>{const m=new Mesh(box(w,h,.14),wl);m.position.set(x,y,EZ);g.add(m)},wl=std({color:'#8d968c',roughness:.75});W2(WX-DW,CH,-(WX+DW)/2,CH/2);W2(WX-DW,CH,(WX+DW)/2,CH/2);W2(DW*2,CH-DH,0,(CH+DH)/2);
  const F=(w,h,x,y)=>{const m=new Mesh(box(w,h,.2),fr);m.position.set(x,y,EZ);g.add(m)};F(.05,DH,-DW,DH/2);F(.05,DH,DW,DH/2);F(DW*2+.05,.05,0,DH);F(DW*2,.025,0,.012);
  for(const s of[-1,1]){const d=new Mesh(box(.045,DH-.05,.68),std({map:doorT,roughness:.5}));d.position.set(s*(DW-.02),DH/2,EZ+.42);d.rotation.y=-s*.2;g.add(d);const b=new Mesh(box(.03,.04,.5),met);b.position.set(s*(DW-.09),1,EZ+.42);b.rotation.y=-s*.2;g.add(b)}
  /* 床にのびる光と、ドアのまわりのにじみ */
  const lt=cv(128,256,(g,w,h)=>{for(let y=0;y<h;y+=2){const k=y/h,a=Math.pow(1-k,1.7)*.95,m=w*(.27+.2*k),e=w*(.02+.14*k),q=g.createLinearGradient(w/2-m-e,0,w/2+m+e,0),z=e/(m+e)/2;q.addColorStop(0,'rgba(255,250,236,0)');q.addColorStop(z,`rgba(255,250,236,${a})`);q.addColorStop(1-z,`rgba(255,250,236,${a})`);q.addColorStop(1,'rgba(255,250,236,0)');g.fillStyle=q;g.fillRect(0,y,w,2)}});
  const ad=(tx,c,o)=>B(c,{map:tx,transparent:true,opacity:o,blending:AdditiveBlending,depthWrite:false});const sl=new Mesh(new PlaneGeometry(2.56,5),ad(lt,'#fff6e4',.62));sl.rotation.x=-Math.PI/2;sl.position.set(0,.009,EZ+2.55);g.add(sl);
  const gl=new Mesh(new PlaneGeometry(3.6,4.4),ad(fleT,'#f4f1e6',.2));gl.position.set(0,1.2,EZ+.95);g.add(gl);S.add(g);return g};
 function setRare(id){ra=id||'';man=ra==='kin'?use('kin',gold2):ra==='gyaku'?use('sg',inSign):man0;gd=ra==='gyaku'||ra==='honki'?use('gg',walker):gd0;for(const h of[man0,made.kin,made.sg])if(h)h.g.visible=h===man;for(const h of[gd0,made.gg])if(h)h.g.visible=h===gd;
  if(ra==='kenshu')use('crew',crew);if(ra==='kazoku')use('fam',fam);if(ra==='soto')use('exit',exit);made.crew?.forEach(c=>{const v=ra==='kenshu';c.b.visible=c.f.visible=v;c.k.forEach(([,o])=>o.visible=v)});made.fam?.forEach(m=>m.visible=ra==='kazoku');if(made.exit)made.exit.visible=ra==='soto';farL(ra==='soto');
  tm.g.visible=ra!=='kyukei';for(const h of[tm,tw])h.g.rotation.y=ra==='hashiru'?-Math.PI/2:0;gd0.g.scale.setScalar(ra==='ookii'?1.72:1.05);torch.scale.setScalar(ra==='ookii'?1.4:1);board.scale.setScalar(ra==='ookii'?1.4:1)}
 /* 出口の明かりは、奥の蛍光灯の光を借りる（光の数が変わると、全部の絵の作り直しで止まるため） */
 const farL=on=>{far.color.set(on?'#fff4e2':'#dff2ee');far.intensity=on?7:15;far.distance=11;far.decay=on?1.5:1.7;far.position.set(0,on?1.25:CH-.35,on?EZ+.75:-9.2)};
 const FLIP=Q().setFromAxisAngle(V(0,0,1),Math.PI);
 let gphi=0,gyaw=0,aimT=0,tpos=V(0,0,-6);const aw={},alt=V(0,0,0);
 function poseGuard(s,dt){const g=s.g,v=g.v,run=ss(2.6,4,Math.abs(v));const k9=1-Math.exp(-dt*9),act=n=>aw[n]=(aw[n]||0)+((g.act===n||g.sty===n?1:0)-(aw[n]||0))*k9;for(const n of['read','look','toilet','floor','ceil','watch','nobi','tap','tie','tel','haa','sneeze','nod','tip','skip','sway'])act(n);const a=aw,tt=s.t;
  gphi+=dt*v/mix(mix(1.42,2.3,run),1.0,a.tip)*6.283;{let d=(g.yaw-gyaw)%6.2832;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;gyaw+=cl(d,-dt*7.5,dt*7.5)}aimT+=((g.aim?1:0)-aimT)*(1-Math.exp(-dt*(g.aim&&g.raise?4.6/g.raise:11)));const w=ss(0,.8,Math.abs(v)),A=mix(.42,.78,run)*w;
  const sz=a.sneeze*Math.max(0,Math.sin(cl(g.at/.95,0,1)*Math.PI));const q1=1-aimT,rd=(g.read&&!g.act?1:0)*.42+a.read*.5;gd.spine(mix(.03,.16,run)*w-aimT*.06+.05*a.read+a.tie*.95-a.nobi*.24-a.haa*.16+sz*.55+a.tip*.3+a.ceil*-.06,Math.sin(gphi*.5)*.13*a.sway,Math.sin(gphi)*.06*w);
  gd.head(mix(rd+a.watch*.45+a.tap*.5+a.tie*.9-a.nobi*.45-a.haa*.45+sz*.7+a.nod*(.6+.16*Math.sin(tt*2.4))+a.floor*.55-a.ceil*.6+a.tip*.1,-.3,aimT)+(w*.02*Math.sin(gphi*2)),(a.look*.8*Math.sin(tt*2.2)+a.toilet*.55)*q1,(a.tel*.14+a.sway*.1*Math.sin(gphi*.5))*q1);
  for(const[S,p]of[['_l',gphi],['_r',gphi+Math.PI]]){const t=A*Math.sin(p)+.03,k=(.07+mix(.85,1.5,run)*Math.max(0,Math.cos(p))*w)*mix(.5,1,w);const tk=a.tie*1.15+a.tip*.42+a.skip*w*.12;gd.leg(S,t+k*.25+tk,t-k*.75-tk*(a.tie>.1?1.05:1),cl(-Math.max(0,-t)*.2+(Math.cos(p)>0?.5*w*Math.max(0,-Math.sin(p)):-.2*Math.max(0,Math.sin(p))*w),-1,1),.02)}
  gd.arm('_l',.25+Math.sin(gphi)*.05*w+a.tel*.75+a.watch*.45+a.nobi*2.7+a.tie*.6,1.42+a.tel*1.35+a.watch*.45+a.nobi*1.75-a.tie*.5,mix(.1,.45,Math.max(a.tel,a.nobi)),mix(mix(-.42,-.1,a.tel),.15,a.nobi),.1);const sw=Math.sin(gphi)*.22*w;
  const up=Math.max(a.toilet,a.ceil),shk=a.tap*Math.sin(tt*26)*.16,a1=mix(.18+sw+up*.7+a.nobi*2.75+a.tie*.9+a.tap*.25+a.skip*sw,1.0,aimT),a2=mix(.95+sw*.7+up*.75+a.nobi*2-a.tie*.3+a.tap*.75+shk+a.sway*-.6,2.05,aimT);gd.arm('_r',a1,a2,.16,mix(.02,-.1,aimT),0);
  const y=Math.min(gd.foot('_l').y,gd.foot('_r').y);gd.off.set(0,gd.J[gd.I.foot_l].y-y+(run*w*.03*Math.abs(Math.sin(gphi))+a.skip*w*.11*Math.abs(Math.sin(gphi))),0);gd.done();gd.g.position.set((g.x??-.2)+a.sway*.16*Math.sin(gphi*.5),0,g.z);gd.g.rotation.y=gyaw;const up2=ra==='tenjo';gd.g.rotation.z=up2?Math.PI:0;if(up2)gd.g.position.y=CH;gd.face(g.mouth,s.gb);
  gd.g.updateMatrixWorld(true);[['foot_l',0],['foot_r',1]].forEach(([n,i])=>{const p=gd.at(n);feet[i].position.x=p.x;feet[i].position.z=p.z+.06;const k=1-ss(.08,.4,p.y);feet[i].scale.setScalar(.01+k)});feet[2].position.x=gd.g.position.x;feet[2].position.z=gd.g.position.z;feet.forEach(f=>f.visible=g.z>-12.8&&!up2);const tip=V(...gd.c.tip.hand_r).sub(gd.J[gd.I.hand_r]),hp=gd.at('hand_r',tip.x*1.6,tip.y*1.6,tip.z*1.6);torch.position.copy(hp);
  const fwd=V(Math.sin(gyaw),0,Math.cos(gyaw)),fl=gd.g.position.clone().addScaledVector(fwd,2.2+.15*Math.sin(gphi));fl.y=.05;fl.x+=.25*Math.sin(gphi*.5);{const p=gd.g.position,al=Math.max(a.toilet,a.ceil,a.floor);if(a.toilet>=a.ceil&&a.toilet>=a.floor)alt.set(.9,1.5,-1.5);else if(a.ceil>a.floor)alt.set(p.x+.5*Math.sin(tt*2),CH,p.z+1.1);else alt.set(p.x+.5*Math.sin(tt*2.4),0,p.z+.9);fl.lerp(alt,al)}const tg=fl.lerp(V(0,SY,.02),aimT);tpos.lerp(tg,1-Math.exp(-dt*14));if(Math.cos(gyaw)<.3)tpos.copy(tg);torch.lookAt(tpos);sp.position.copy(torch.position).addScaledVector(V(0,0,1).applyQuaternion(torch.quaternion),.14);sp.target.position.copy(tpos);sp.target.updateMatrixWorld();const on=!g.off&&g.z>-12.6&&Math.abs(g.x??0)<1.25;sp.intensity=on?26:0;lens.visible=on;
  const toC=C.position.clone().sub(sp.position).normalize(),f=Math.max(0,V(0,0,1).applyQuaternion(torch.quaternion).dot(toC));flare.position.copy(sp.position).addScaledVector(toC,.03);flare.quaternion.copy(C.quaternion);flare.scale.setScalar(.14+1.15*Math.pow(f,5)*(1+.05*Math.sin(s.t*40)));flare.visible=on&&f>.05;
  const hl=gd.at('hand_l');board.position.copy(hl).addScaledVector(fwd,.07);board.position.y+=.045;board.rotation.set(0,0,0);board.rotation.order='YXZ';board.rotation.y=gyaw+Math.PI;board.rotation.x=-1.02+aimT*.1;if(up2){board.position.y-=.09;board.quaternion.premultiply(FLIP)}gd.g.visible=g.z>-12.8;torch.visible=gd.g.visible&&!g.bare;board.visible=torch.visible&&Math.max(a.tel,a.nobi,a.watch,a.tie)<.25;if(ra==='kenshu'){torch.updateMatrixWorld(true);board.updateMatrixWorld(true);for(const c of made.crew){const v=g.z-.9>-12.8;c.b.visible=v;c.k.forEach(([o,k])=>{k.visible=v&&o.visible;k.matrix.multiplyMatrices(c.t,o.matrixWorld)});c.f.visible=flare.visible&&aimT>.5;c.f.position.copy(flare.position).applyMatrix4(c.t);c.f.quaternion.copy(C.quaternion);c.f.scale.copy(flare.scale).multiplyScalar(.7)}}
  for(const i of[0,1]){const o=g.door===i+1;dOpen[i]+=((o?1:0)-dOpen[i])*(1-Math.exp(-dt*7));const d=doors[i];d.h.visible=dOpen[i]>.02;d.p.scale.x=Math.max(.04,1-dOpen[i]);d.p.position.z=d.z+(d.s<0?1:-1)*.45*dOpen[i]*1}}
 const st0={t:0,a:{leg:1,armF:1,armB:1},tr:0,look:0,nod:0};
 function ghost(){man.g.position.set(MX,FLY,.035);poseMan(man,st0);G.updateMatrixWorld(true);const vis=[];S.traverse(o=>{if((o.isMesh||o.isLight)&&o!==man.m){vis.push([o,o.visible]);o.visible=false}});const bg=S.background,fo=S.fog;S.background=null;S.fog=null;R.setClearColor(0,0);R.setRenderTarget(GT);R.clear();R.render(S,GC);R.setRenderTarget(null);S.background=bg;S.fog=fo;vis.forEach(([o,v])=>o.visible=v)}
 ghost();
 /* トイレの2人は、ほとんど動かない */
 function still(h,t,look,f){h.spine(.01+Math.sin(t*1.3)*.006);h.head(0,look);for(const s of['_l','_r']){h.leg(s,0,0,0,.05);h.arm(s,.02,.05,.3,.22)}h.off.set(0,0,0);h.done();h.face(f,0)}
 let W=1,Hh=1;const pv=V(0,0,0);
 const api={cap:2,
  resize(w,h,dpr){W=w;Hh=h;R.setPixelRatio(Math.min(dpr,api.cap));R.setSize(w,h,false);const D0=CZ-.1,hw=(SZ/2+.026)/D0/.955,tp=(SY+SZ/2-CY)/D0,full=2*hw*h/w,top=tp+full*(58/h),n=C.near;C.aspect=w/h;C.left=-hw*n;
   C.projectionMatrix.makePerspective(-hw*n,hw*n,top*n,(top-full)*n,n,C.far);C.projectionMatrixInverse.copy(C.projectionMatrix).invert();C.updateMatrixWorld();api.low=api.proj(V(0,SY-.53,.1))[1];api.toilet=api.proj(V(.9,1.5-TH/2-.02,-1.5))[1]},
  proj(v){pv.copy(v).project(C);return[(pv.x+1)/2*W,(1-pv.y)/2*Hh]},
  /* 足先・手先の画面での場所。a を変えたらどこへ行くか（引っぱるときに使う） */
  tip(l,a){const s={...last,tr:0,a:{...last.a,[l]:a}};poseMan(man,s);man.g.updateMatrixWorld(true);const p=api.proj(l==='leg'?man.at('foot_r',0,-.03,.05):man.at(l==='armF'?'hand_r':'hand_l'));return p},
  heads(){return{M:api.proj((man2.g.visible&&last.who===2?man2:man).at('head',0,.2,0)),G:api.proj(gd.at('head',0,.28,0)),T:api.proj(tm.at('head',0,.2,0)),W:api.proj(tw.at('head',0,.2,0))}},
  frame(s,dt){last=s;
   man.g.visible=s.man.x>-1.1;man.g.position.set(MX+s.man.x,FLY,.035);if(s.man.walk){const p=s.man.walk,h=man;walkMan(h,p,s)}else poseMan(man,s);man.face(s.mouth,s.blink);
   man2.g.visible=s.n.x<1.1&&s.n.on;if(man2.g.visible){man2.g.position.set(MX+s.n.x,FLY,.035);if(s.n.walk)walkMan(man2,s.n.walk,s);else poseMan(man2,{...s,a:s.n.a,look:s.n.look,nod:0,tr:0});man2.face(s.n.mouth,s.blink)}
   if(ra==='hashiru'){const q=(h,l,o,t)=>{poseMan(h,{t:s.t+t,a:{leg:.97+.05*Math.sin(s.t*3+t),armF:1,armB:1},tr:.5,look:-l*1.2,nod:0});h.face(o,0)};q(tm,s.tl,s.tmouth,0);q(tw,s.wl,s.wmouth,2)}else{still(tm,s.t,s.tl,s.tmouth);still(tw,s.t+1,s.wl,s.wmouth)}poseGuard(s,dt);
   const fk=(s.flick?(Math.sin(s.t*61)*Math.sin(s.t*23)>.2?.72:1):1)*(1-(s.dark||0));pnM.uniforms.k.value=fk*(1+.015*Math.sin(s.t*31));inL.intensity=1.9*fk+aimT*.9;sgL.intensity=1.5*fk;sgF.intensity=.45*fk;haM.opacity=.8*fk;pnM.uniforms.torch.value=aimT;pnM.uniforms.sh.value.set(.5+MX+s.man.x-.03,.5+FLY+.02,man.g.visible?1:0);pnM.uniforms.gk.value=.45;
   lampR.material.color.setRGB(2.2,.25,.12);winM.color.setRGB(1+s.dawn*5,1+s.dawn*3.4,1+s.dawn*2);
   fl.visible=false;const sm=R.shadowMap.autoUpdate;G.visible=TG.visible=false;R.setRenderTarget(RT);R.render(S,RC);R.shadowMap.autoUpdate=false;fl.visible=G.visible=TG.visible=true;R.setRenderTarget(null);R.render(S,C);R.shadowMap.autoUpdate=sm},
  rare:setRare,
  /* 晩が始まる前に、形と絵を全部作って1度描いておく。途中で作ると、動きが止まる */
  prep(id){if(!id)return;setRare(id);gd.g.visible=man.g.visible=true;const z=gd.g.position.z;gd.g.position.z=-5;R.render(S,C);const sm=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;G.visible=TG.visible=false;R.setRenderTarget(RT);R.render(S,RC);R.setRenderTarget(null);G.visible=TG.visible=true;R.shadowMap.autoUpdate=sm;gd.g.position.z=z;setRare('')},R,C,S};
 function walkMan(h,p,s){const A=.4;h.spine(.06);h.head(.05,s.look*.6);for(const[S2,q]of[['_l',p],['_r',p+Math.PI]]){const t=A*Math.sin(q),k=.07+.85*Math.max(0,Math.cos(q));h.leg(S2,t+k*.25,t-k*.75,0);h.arm(S2,-t*.6,-t*.6+.2)}const y=Math.min(h.foot('_l').y,h.foot('_r').y);h.off.set(0,h.J[h.I.foot_l].y-y,0);h.done()}
 let last={...st0,man:{x:0}};return api}
