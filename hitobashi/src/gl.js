/* 絵。three.js で、人の橋・自分の足・谷を描く。見た目だけで、決まりは sim.js が持つ。
   人は src/make.py（MakeHuman の CC0 素材）、谷は src/tani.py（Blender）で作ったもの。なおしたら src/build.sh で ../gl.js を作り直す。
   向き: 橋は -z へ渡る。人は x 方向に寝る。y が上 */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,DirectionalLight,HemisphereLight,Mesh,SkinnedMesh,Skeleton,Bone,Group,MeshStandardMaterial,ShaderMaterial,BoxGeometry,SphereGeometry,CylinderGeometry,TubeGeometry,CatmullRomCurve3,
 BufferGeometry,BufferAttribute,Float32BufferAttribute,Uint16BufferAttribute,CanvasTexture,TextureLoader,SRGBColorSpace,ACESFilmicToneMapping,PCFSoftShadowMap,RepeatWrapping,LinearFilter,Vector3,Matrix4,Quaternion,PMREMGenerator,EquirectangularReflectionMapping,BackSide,DoubleSide,FrontSide,Fog,InstancedMesh,MeshBasicMaterial,PointLight} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const WHO={ // 服 くつ 髪 まゆ 肌
 sara:['sara','03','short01','1','middleage_male'],bob:['bob','05','bob01','9','young_female'],oji:['oji','01','short04','3','old_male'],ol:['ol','03','ponytail01','9','middleage_female'],
 jak:['jak','06','short03','2','young_male'],oba:['oba','01','bob02','9','old_female'],deb:['deb','02','short02','5','middleage_male'],lon:['lon','02','long01','9','young_female'],x:['sara','03','short04','1','young_male']};
const BX=.215,PITCH=.465,HOHABA=.62; // BX: 体の中心からおなかまで
export function slotZ(i,n){return(n*PITCH)/2-(i+.5)*PITCH}
export async function make(cv,base,onp){
 const R=new WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene(),cam=new PerspectiveCamera(70,.5,.02,400),TL=new TextureLoader(),GL_=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);let done=0,all=0;
 const wait=p=>{all++;return p.then(v=>{done++;onp&&onp(done/all);return v})};
 /* 読みこみ。1つ失敗しても、返事が来なくても、4回まで取り直す。通信が遅いだけのとき（どれかが少しずつ届いている間）は待つ */
 let ugoki=performance.now();const get=async u=>{for(let n=1;;n++){const ac=new AbortController();let mine=performance.now();const t=setInterval(()=>{const q=performance.now();if(q-mine>30000||q-Math.max(mine,ugoki)>8000)ac.abort()},1000);
  try{const r=await fetch(u,{signal:ac.signal,cache:n>1?'reload':'default'});if(!r.ok)throw Error(r.status+' '+u);const rd=r.body.getReader(),a=[];for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);mine=ugoki=performance.now()}return new Blob(a,{type:r.headers.get('content-type')||''})}
  catch(e){if(n>=4)throw e;await new Promise(f=>setTimeout(f,400*n))}finally{clearInterval(t)}}},
  img=async n=>{const u=URL.createObjectURL(await get(base+n+'.webp'));try{return await TL.loadAsync(u)}finally{URL.revokeObjectURL(u)}},json=async n=>JSON.parse(await(await get(base+n+'.json')).text());
 const tx={},T=(n,srgb=1)=>tx[n]||(tx[n]=wait(img(n)).then(t=>{t.flipY=false;if(srgb)t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t}));
 const pano=wait(img('tani')).then(t=>{t.colorSpace=SRGBColorSpace;t.generateMipmaps=false;t.minFilter=LinearFilter;t.wrapS=RepeatWrapping;return t});
 const J=wait(json('info')),KT=wait(json('katachi')),bin=k=>KT.then(o=>{const t=atob(o[k]),a=new Uint8Array(t.length);for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i);return a.buffer}),land=bin('tani'); // 形は、どこに置いても配れるように文字にして1つにまとめてある
 const g1=wait(bin('a1').then(b=>GL_.parseAsync(b,''))),g2=wait(bin('b1').then(b=>GL_.parseAsync(b,''))),g3=wait(bin('c1').then(b=>GL_.parseAsync(b,'')));
 const names=new Set();for(const k in WHO){const w=WHO[k];names.add('cl_'+w[0]).add('sh_'+w[1]).add('ha_'+w[2]).add('br_'+w[3]).add('sk_'+w[4])}for(const n of['lash','eye','teeth'])names.add(n);
 const tex={};await Promise.all([...names].map(async n=>{tex[n]=await T(n)}));
 const PT=await pano,info=await J,[A,B,C]=[await g1,await g2,await g3];
 /* 圧縮された形を、そのままのメートルの数に戻す */
 const geo={};for(const g of[A,B,C]){g.scene.updateMatrixWorld(true);g.scene.traverse(m=>{if(!m.isMesh)return;const s=m.geometry,o=new BufferGeometry(),M=m.matrixWorld,L=new Matrix4().copy(M).setPosition(0,0,0),v=new Vector3(),n=s.attributes.position.count;
  const cp=(a,X,nm)=>{const r=new Float32Array(n*3);for(let i=0;i<n;i++){v.fromBufferAttribute(a,i).applyMatrix4(X);if(nm)v.normalize();r[i*3]=v.x;r[i*3+1]=v.y;r[i*3+2]=v.z}return new BufferAttribute(r,3)};
  o.setAttribute('position',cp(s.attributes.position,M));o.setAttribute('normal',cp(s.attributes.normal,new Matrix4(),1));
  if(s.attributes.uv){const t=m.material.map&&m.material.map.matrix,u=new Float32Array(n*2);for(let i=0;i<n;i++){u[i*2]=s.attributes.uv.getX(i);u[i*2+1]=s.attributes.uv.getY(i)}o.setAttribute('uv',new BufferAttribute(u,2))}
  if(s.attributes.color)o.setAttribute('color',s.attributes.color);o.setIndex(s.index);
  if(s.morphAttributes.position){o.morphAttributes.position=s.morphAttributes.position.map(a=>cp(a,L));o.morphTargetsRelative=true;if(s.morphAttributes.normal)o.morphAttributes.normal=s.morphAttributes.normal.map(a=>cp(a,new Matrix4()))}
  geo[m.material.name]=o})}
 /* 光 */
 const pm=new PMREMGenerator(R);PT.mapping=EquirectangularReflectionMapping;const env=pm.fromEquirectangular(PT).texture;sc.environment=env;sc.environmentRotation.set(0,Math.PI/2,0);sc.environmentIntensity=.95;PT.mapping=300;
 const sun=new DirectionalLight('#fff0d8',3.3);const SD=new Vector3(-.45,.84,.30).normalize();sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-1.7,right:1.7,top:2.2,bottom:-2.2,near:.5,far:12});sun.shadow.bias=-.0006;sun.shadow.normalBias=.008;sun.shadow.radius=3;sc.add(sun,sun.target);
 /* 谷: 橋の真ん中から見た絵を、同じ形の粗い地形に貼る。歩くと奥行きが出る */
 const U={uT:{value:0},uP:{value:PT},uR:{value:0},uC:{value:new Vector3(1,1,1)},uM:{value:0},uF:{value:new Vector3()},uN:{value:0},uE:{value:0},uH:{value:0}},panoM=(sky)=>new ShaderMaterial({uniforms:U,side:sky?BackSide:DoubleSide,depthWrite:!sky,vertexShader:`varying vec3 vW,vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vP=position;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform sampler2D uP;uniform float uT,uR,uM,uN,uE,uH;uniform vec3 uC,uF;varying vec3 vW,vP;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 p=vP;${sky?'p=vW-cameraPosition;if(uR>.5)p=vec3(-p.z,p.y,p.x);':`float w=smoothstep(-12.35,-12.7,p.y);vec2 q=p.xz*vec2(1.1,2.4);float a=n(q+vec2(uT*2.2,0.))+.5*n(q*2.3+vec2(uT*3.4,uT*.3));float b=n(q+vec2(uT*2.2+40.,9.));p.xz+=w*(vec2(a,b)-.7)*.55;p-=vec3(0.,1.3,0.);`}
  vec3 d=normalize(p);${sky?'float dy=d.y;if(uH>0.){float e=mix(asin(clamp(d.y,-1.,1.)),.98+.45*max(d.y,0.),smoothstep(0.,.6,uH));vec2 hz=normalize(d.xz)*cos(e);d=vec3(hz.x,sin(e),hz.y);}':''}vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec3 c=texture2D(uP,u).rgb;${sky?'':'c+=w*smoothstep(1.16,1.34,a)*vec3(.16,.2,.19);'}c*=1.12;float l=dot(c,vec3(.3,.6,.1)),up=clamp(d.y,0.,1.);
  /* 絵の中の空のところだけ、空の色を変える。木と崖は、谷の色と霧 */
  float k=smoothstep(.10,.26,l)*smoothstep(.0,.05,d.y);
  vec3 so=mix(c,mix(vec3(1.25,.52,.2),vec3(.42,.36,.62),smoothstep(0.,.55,up))*(.45+.8*l),uE);
  so=mix(so,vec3(.010,.018,.05)+l*vec3(.018,.026,.05)+step(.9975,h(floor(d.xy/abs(d.z+.001*sign(d.z))*90.)))*vec3(.7)*smoothstep(.08,.4,up)*(1.-smoothstep(.35,.6,l)),uN);
  vec3 e=vW-cameraPosition;float ds=${sky?'70.':'length(e)'},hy=${sky?'70.*d.y':'vW.y'};
  vec3 gr=mix(c*uC,uF,uM*smoothstep(7.,75.,ds)*(1.-smoothstep(-6.,7.,hy)*.72));
  c=mix(gr,so,k);${sky?'if(uH>0.){vec2 cq=e.xz/max(.04,-dy)*.02+vec2(uT*.02,0.);float cb=n(cq*3.)*.6+n(cq*7.)*.4;c=mix(c,mix(uF*.72,uF*1.25,cb),smoothstep(.02,-.10,dy)*smoothstep(.3,.9,uH));}':''}c=mix(c,uF,uM*.4*k*(1.-smoothstep(0.,.10,up)));gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`});
 {const b=await land,h=new Uint32Array(b,0,2),g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(b,8,h[0]*3),3));g.setIndex(new BufferAttribute(new Uint16Array(b,8+h[0]*12,h[1]),1));const m=new Mesh(g,panoM(0));m.frustumCulled=false;sc.add(m);sc.userData.tani=m;const s=new Mesh(new SphereGeometry(300,32,20),panoM(1));s.frustumCulled=false;s.renderOrder=-1;sc.add(s);s.onBeforeRender=()=>{};sc.userData.sky=s}
 /* 木と綱 */
 const cvx=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 let sd=7;const rn=()=>{sd=sd*16807%2147483647;return sd/2147483647};
 const woodT=cvx(512,128,(g,w,h)=>{g.fillStyle='#77695a';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const y=rn()*h,l=60+rn()*420,x=rn()*w-100;g.strokeStyle=`rgba(${rn()<.5?'38,30,24':'168,152,132'},${.05+rn()*.16})`;g.lineWidth=.5+rn()*1.6;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+rn()*4-2,x+l*.6,y+rn()*4-2,x+l,y+rn()*3-1.5);g.stroke()}for(let i=0;i<16;i++){g.strokeStyle='rgba(20,15,11,.6)';g.lineWidth=.8+rn();const y=rn()*h,x=rn()*w;g.beginPath();g.moveTo(x,y);g.lineTo(x+40+rn()*130,y+rn()*3-1.5);g.stroke()}for(let i=0;i<3;i++){const x=rn()*w,y=20+rn()*(h-40);for(let k=6;k>0;k--){g.fillStyle=k%2?'rgba(45,33,24,.35)':'rgba(125,104,82,.35)';g.beginPath();g.ellipse(x,y,k*3.4,k*2,0,0,7);g.fill()}}});
 const ropeT=(rx)=>cvx(64,64,(g)=>{g.fillStyle='#8d7753';g.fillRect(0,0,64,64);for(let i=-2;i<6;i++){const x=i*21.33;g.lineWidth=5;g.strokeStyle='rgba(45,33,18,.75)';g.beginPath();g.moveTo(x,0);g.lineTo(x+42.66,64);g.stroke();for(let k=0;k<7;k++){g.lineWidth=1;g.strokeStyle=`rgba(${k%2?'190,165,120':'85,66,40'},.55)`;g.beginPath();g.moveTo(x+4+k*2.2,0);g.lineTo(x+46.66+k*2.2,64);g.stroke()}}},rx,1);
 const wood=new MeshStandardMaterial({map:woodT,bumpMap:woodT,bumpScale:1.4,roughness:.88}),bri=new Group(),kishi=new Group(),naga=new Group();sc.add(bri,kishi,naga);naga.visible=false;
 const ad=(g,m,x,y,z,rx=0,ry=0,rz=0,p=bri)=>{const o=new Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const HL=3.0,sagY=z=>-.10*(1-(z/3.9)**2)+.02; // 橋のたるみ
 const rope=(pts,r,len,p=bri)=>{const m=new MeshStandardMaterial({map:ropeT(len/(r*7)),roughness:.95});m.bumpMap=m.map;m.bumpScale=2;const o=new Mesh(new TubeGeometry(new CatmullRomCurve3(pts),Math.max(6,len*14|0),r,7),m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const sags=(x,y0,d,n=14)=>{const a=[];for(let i=0;i<=n;i++){const z=mix(4.05,-4.05,i/n);a.push(new Vector3(x,y0-d*(1-(z/4.05)**2)+sagY(z)*.0,z))}return a};
 for(const s of[-1,1]){rope(sags(s*1.0,1.16,.26),.017,8.1);rope(sags(s*1.0,.62,.2),.011,8.1);rope(sags(s*.5,-.045-.0,.1),.026,8.1);rope(sags(s*.92,-.05,.1),.022,8.1);
  for(let i=0;i<=12;i++){const z=3-i*.5,y=1.16-.26*(1-(z/4.05)**2),b=-.05-.1*(1-(z/4.05)**2);rope([new Vector3(s*1.0,y,z),new Vector3(s*(1.0+.004*(i%3)),(y+b)/2,z+.006),new Vector3(s*.92,b,z)],.0075,1.2)}
  for(const e of[-1,1]){const g=new CylinderGeometry(.085,.1,2.1,14);const pg=e>0?kishi:bri;ad(g,wood,s*1.04,.45,e*4.02,0,s*.4,0,pg);for(const y of[1.16,1.11,.62])ad(new CylinderGeometry(.1,.1,.045,14),new MeshStandardMaterial({map:ropeT(8),roughness:.95}),s*1.04,y,e*4.02,0,0,0,pg)}}
 for(const e of[-1,1])for(let i=0;i<(e<0?26:9);i++){const z=e*(3.14+i*.165);ad(new BoxGeometry(1.95+rn()*.1,.042,.15),wood,rn()*.03-.015,.02+sagY(z)*.3+rn()*.008,z,rn()*.02,rn()*.02-.01,0,e>0?kishi:bri)}
 /* 終わらない橋の綱。岸の近くだけ上がっていて、あとは同じ高さ。.5m ごとに同じ形なので、ずらしても分からない */
 const LAN=new MeshBasicMaterial({color:'#8a8272'}),LZ=-9.5,low=z=>1-(Math.max(0,z)/4.05)**2;
 {const st=(x,y0,d,rr,per)=>{const a=[];for(let z=4;z>=LZ;z-=.5)a.push(new Vector3(x,y0-d*low(z),z));const o=rope(a,rr,13.5,naga);o.material.map.repeat.x=13.5/per};
  for(const s of[-1,1]){st(s,1.16,.26,.017,.125);st(s,.62,.2,.011,.0833);st(s*.5,-.045,.1,.026,.1667);st(s*.92,-.05,.1,.022,.1667)}
  const n=26,hg=new InstancedMesh(new CylinderGeometry(.0075,.0075,1,6),new MeshStandardMaterial({color:'#7d6a4b',roughness:.95}),n*2),la=new InstancedMesh(new SphereGeometry(.045,12,10),LAN,n),M=new Matrix4(),Q=new Quaternion(),a=new Vector3(),b=new Vector3(),Y=new Vector3(0,1,0);let c=0,l=0;
  for(let i=0;i<n;i++)for(const s of[-1,1]){const z=3-i*.5;a.set(s,1.16-.26*low(z),z);b.set(s*.92,-.05-.1*low(z),z);const d=a.clone().sub(b),L=d.length();Q.setFromUnitVectors(Y,d.normalize());hg.setMatrixAt(c++,M.compose(a.clone().add(b).multiplyScalar(.5),Q,new Vector3(1,L,1)));if(i%2===(s>0?1:0)&&l<n){Q.identity();la.setMatrixAt(l++,M.compose(a.setY(a.y-.07),Q,new Vector3(1,1.25,1)))}}
  hg.castShadow=true;hg.frustumCulled=la.frustumCulled=false;naga.add(hg,la)}
 /* 渡った先の看板 */
 {const t=cvx(640,800,(g,w,h)=>{g.fillStyle='#ece7d8';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(90,80,60,${rn()*.06})`;g.fillRect(rn()*w,rn()*h,rn()*60,rn()*3)}g.strokeStyle='#1f5a3c';g.lineWidth=14;g.strokeRect(24,24,w-48,h-48);g.fillStyle='#1f5a3c';g.textAlign='center';const F='"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif';g.font='800 200px '+F;g.fillText('橋',w/2,255);g.font='800 118px '+F;g.fillText('募集中',w/2,410);g.fillStyle='#3a3a35';g.font='700 50px '+F;g.fillText('未経験の方、歓迎',w/2,535);g.fillText('寝られる方',w/2,615);g.fillText('空が見えます',w/2,695)});t.repeat.set(1,1);
  const f=new MeshStandardMaterial({map:t,roughness:.8}),b=new BoxGeometry(.72,.9,.03),o=new Mesh(b,[wood,wood,wood,wood,f,wood]);o.scale.set(1.25,1.25,1);o.position.set(.12,1.12,-6.1);o.rotation.set(-.05,-.06,0);o.castShadow=o.receiveShadow=true;bri.add(o);for(const x of[-.28,.28])ad(new BoxGeometry(.06,1.6,.06),wood,.12+x,.75,-6.24)}
 const hemi=new HemisphereLight('#dfe9f5','#8f9c7c',.35),tou=new PointLight('#ffb562',0,6,1.6);sc.add(hemi,tou);sc.fog=new Fog('#dfe8ee',1e4,2e4);
 /* 人 */
 const fx=(m,u,kind)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
uniform vec4 uD;uniform float uB,uV;varying vec3 vO;`).replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
{vec2 q=position.xz-vec2(${BX.toFixed(3)}+uD.z,uD.x);float w=exp(-(q.x*q.x/.0070+q.y*q.y/.0095))*step(0.,position.y+.02);vec2 g=uD.y*w*2.*vec2(q.x/.0070,q.y/.0095);g=clamp(g,vec2(-.75),vec2(.75));objectNormal-=vec3(g.x,0.,g.y)*max(objectNormal.y,0.);}`).replace('#include <morphtarget_vertex>',`#include <morphtarget_vertex>
vO=position;{vec2 q=position.xz-vec2(${BX.toFixed(3)}+uD.z,uD.x);float up=smoothstep(-.06,.06,position.y),r=q.x*q.x/.0070+q.y*q.y/.0095,w=exp(-r);transformed.y-=uD.y*w*up;transformed.y+=uD.y*.22*exp(-abs(r-3.2)*.7)*up;
 float ch=exp(-pow((position.x-.27)/.17,2.));transformed.y+=uB*ch*up;transformed.z*=1.+uB*.8*ch;
 float a=abs(q.x);transformed.y+=uV*pow(max(a-.12,0.),1.5)*1.6;transformed.x-=sign(q.x)*uV*a*a*.18;}`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vO;${kind==='cl'?`uniform vec4 uS;
float ashi(vec2 q,float k){q/=k;float a=length((q-vec2(.004,.052))*vec2(1.,.80))-.043,b=length(q-vec2(0.,-.082))-.031,m=length(vec2(q.x+.004,max(abs(q.y+.02)-.05,0.)))-.026;float h=clamp(.5+.5*(m-a)/.03,0.,1.);float d=mix(m,a,h)-.03*h*(1.-h);h=clamp(.5+.5*(d-b)/.02,0.,1.);return(mix(d,b,h)-.02*h*(1.-h))*k;}`:''}`).replace('#include <color_fragment>',`#include <color_fragment>
${kind==='cl'?`/* おなかの足あと。uS: 横位置, 足の向き, 1=白 2=緑（白い服）, 影(0=遠い 1=足あとの上) */
if(uS.z>.5&&vO.y>.02){vec2 q=vec2((vO.x-${BX.toFixed(3)}-uS.x)*uS.y,-vO.z*uS.y);float e=max(fwidth(q.x)+fwidth(q.y),.0008),d=max(ashi(q,1.12),.0075-abs(q.y+.052+.25*q.x*q.x/.04));vec3 w=uS.z>1.5?vec3(.02,.16,.07):vec3(.86,.85,.80);
 if(uS.z<1.5)diffuseColor.rgb*=1.-.45*(1.-smoothstep(.004,.012,d));diffuseColor.rgb=mix(diffuseColor.rgb,w,(1.-smoothstep(-e,e,d))*.96);}
if(uS.w>0.&&vO.y>-.02){float f=1.-uS.w;vec2 q=vec2((vO.x-${BX.toFixed(3)}-uS.x)*uS.y,-vO.z*uS.y)-vec2(.05,-.42)*f;float bl=.004+.02*abs(f);diffuseColor.rgb*=1.-.86*(1.-smoothstep(-bl,bl,ashi(q,1.2+.15*abs(f))));}`:''}`).replace('#include <opaque_fragment>',`{float side=smoothstep(.13,.25,abs(vO.z)),low=smoothstep(.07,-.08,vO.y);outgoingLight*=1.-.62*low-.22*side*low;${kind==='sk'?'float f=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.5);outgoingLight+=diffuseColor.rgb*vec3(.34,.1,.06)*f;':kind==='cl'?'float f=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*.22*f;':''}}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'p'+kind;return m};
 const P=(o)=>new MeshStandardMaterial({envMapIntensity:1,...o});
 function person(k){const w=WHO[k],g=new Group(),u={uD:{value:{x:0,y:0,z:0,w:0,isVector4:true}},uB:{value:0},uV:{value:0},uS:{value:{x:0,y:1,z:0,w:0,isVector4:true}}},ms=[];
  const ad=(n,mt,kind,cast=true)=>{const G=geo[k+'_'+n];if(!G)return;const m=new Mesh(G,fx(mt,u,kind));m.castShadow=cast;m.receiveShadow=true;if(G.morphAttributes.position){m.updateMorphTargets();ms.push(m)}m.frustumCulled=false;g.add(m)};
  ad('cl',P({map:tex['cl_'+w[0]],bumpMap:tex['cl_'+w[0]],bumpScale:1.1,roughness:.86,side:DoubleSide}),'cl');ad('sh',P({map:tex['sh_'+w[1]],roughness:.5}),'sh');ad('skin',P({map:tex['sk_'+w[4]],bumpMap:tex['sk_'+w[4]],bumpScale:.5,roughness:.55,color:'#e6d8cf'}),'sk');
  ad('hair',P({map:tex['ha_'+w[2]],alphaTest:.42,side:DoubleSide,roughness:.48}),'ha');ad('brow',P({map:tex['br_'+w[3]],transparent:true,roughness:.8,depthWrite:false}),'ha',false);ad('lash',P({map:tex.lash,transparent:true,roughness:.8,side:DoubleSide,depthWrite:false}),'ha',false);ad('eye',P({map:tex.eye,roughness:.12}),'ey',false);ad('teeth',P({map:tex.teeth,roughness:.3}),'te',false);
  return{k,g,u,ms,far(v){if(v!==this.fv){this.fv=v;g.children.forEach((c,i)=>{if(i>3)c.visible=!v;c.castShadow=!v&&i<4})}},ex:{blink:0,iya:0,kuru:0,open:0},set(){const e=[this.ex.blink,this.ex.iya,this.ex.kuru,this.ex.open];for(const m of ms)for(let i=0;i<4;i++)m.morphTargetInfluences[i]=e[i]}}}
 const top={};for(const k in WHO){const a=geo[k+'_cl'].attributes.position;let h=0,c=0;if(k!=='x'){for(let i=0;i<a.count;i++)if(Math.abs(a.getX(i)-BX)<.05&&Math.abs(a.getZ(i))<.05&&a.getY(i)>0){h+=a.getY(i);c++}top[k]=c?h/c:.12}}
 /* 自分の足 */
 const jm=P({map:tex.cl_jak,bumpMap:tex.cl_jak,bumpScale:1.2,roughness:.9,side:DoubleSide});
 const sockM=(hole)=>{const m=P({color:'#8d9096',roughness:.97});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <color_fragment>',`#include <color_fragment>
{float rib=sin(vO.x*900.)*.5+.5,row=sin((vO.z+vO.y)*700.)*.5+.5,ft=1.-smoothstep(.0015,.006,fwidth(vO.x)+fwidth(vO.z));diffuseColor.rgb*=.86+.2*mix(.5,rib*row,ft);float toe=smoothstep(.128,.132,vO.z),heel=smoothstep(-.028,-.034,vO.z)*smoothstep(.0,-.02,vO.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.17,.2)*(.8+.3*rib),max(toe,heel));
${hole?'float d=length((vO-vec3(.026,-.045,.176))*vec3(1.,1.,.85))+.0016*sin(atan(vO.y+.045,vO.x-.026)*9.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05),smoothstep(.0205,.018,d));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.50,.38),smoothstep(.0172,.0158,d));float nl=length((vO-vec3(.026,-.034,.187))*vec3(1.,1.3,.9));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.66,.56),smoothstep(.0070,.0072,nl));':''}}`)};m.customProgramCacheKey=()=>'s'+hole;return m};
 const V3=a=>new Vector3(...a),JH=V3(info.J.hip),JK=V3(info.J.knee),JA=V3(info.J.ankle),l1=JH.distanceTo(JK),l2=JK.distanceTo(JA);
 const mirror=g=>{const o=g.clone();for(const n of['position','normal']){const a=o.attributes[n];for(let i=0;i<a.count;i++)a.setX(i,-a.getX(i))}const ix=Array.from(o.index.array);for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}o.setIndex(ix);return o};
 const SG=geo.me_sock,SGm=mirror(SG);
 const hara=new Mesh(new SphereGeometry(1,28,18),P({map:tex.cl_jak,bumpMap:tex.cl_jak,bumpScale:1.2,roughness:.9,color:'#c4cad4'}));hara.scale.set(.18,.085,.13);{const a=hara.geometry.attributes,p=a.position;for(let i=0;i<p.count;i++)a.uv.setXY(i,.075+.14*(p.getX(i)+1)/2,.66+.2*(p.getZ(i)+1)/2)}sc.add(hara);
 const CUT=.02; // 腰の切れ端は、上から見えるので使わない
 function leg(s){const o_=-s,G=(o_>0?geo.me_leg:mirror(geo.me_leg)).clone(),c=G.attributes.color,n=c.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){si.set([0,1,2,0],i*4);const a=c.getX(i),b=c.getY(i),d=c.getZ(i),t=a+b+d||1;sw.set([a/t,b/t,d/t,0],i*4)}G.deleteAttribute('color');G.setAttribute('skinIndex',new BufferAttribute(si,4));G.setAttribute('skinWeight',new BufferAttribute(sw,4));
  {const ps=G.attributes.position,ix=G.index.array,o=[];for(let i=0;i<ix.length;i+=3)if(Math.max(ps.getY(ix[i]),ps.getY(ix[i+1]),ps.getY(ix[i+2]))<JH.y-CUT)o.push(ix[i],ix[i+1],ix[i+2]);G.setIndex(o)}
  const m=new SkinnedMesh(G,jm),b=[0,1,2].map(()=>new Bone()),f=v=>new Vector3(v.x*o_,v.y,v.z),j=[f(JH),f(JK),f(JA)];b.forEach((x,i)=>{x.position.copy(j[i]);sc.add(x);x.updateMatrixWorld(true)});m.bind(new Skeleton(b),new Matrix4());m.frustumCulled=false;m.receiveShadow=true;sc.add(m);
  const k=new Mesh(o_>0?SG:SGm,sockM(s>0?1:0));k.receiveShadow=true;sc.add(k);
  /* ズボンの切り口から中が見えないように、ももを詰める */
  const mo=new Mesh(hara.geometry,hara.material);mo.scale.set(.088,.15,.088);sc.add(mo);
  const d1=j[1].clone().sub(j[0]).normalize(),d2=j[2].clone().sub(j[1]).normalize(),Y=new Vector3(0,1,0),tv=new Vector3(),turn=new Quaternion().setFromAxisAngle(Y,Math.PI),q=new Quaternion();
  return{s,m,k,show(v){m.visible=k.visible=mo.visible=v},put(H,An,pitch){ // ひざは前（-z）へ曲がる
    const D=An.clone().sub(H),L=Math.min(D.length(),l1+l2-.002),u=D.normalize(),A0=H.clone().addScaledVector(u,L),ca=(l1*l1+L*L-l2*l2)/(2*l1*L),sa=Math.sqrt(Math.max(0,1-ca*ca)),fw=new Vector3(s*.10,0,-1);fw.addScaledVector(u,-fw.dot(u)).normalize();const K=H.clone().addScaledVector(u,l1*ca).addScaledVector(fw,l1*sa);
    const set=(b,p,d0,dir)=>{b.position.copy(p);const dd=d0.clone().applyQuaternion(turn);b.quaternion.setFromUnitVectors(dd,dir).multiply(turn);b.updateMatrixWorld(true)};
    set(b[0],H,d1,K.clone().sub(H).normalize());set(b[1],K,d2,A0.clone().sub(K).normalize());mo.position.copy(H).addScaledVector(tv.copy(K).sub(H).normalize(),.07);mo.quaternion.setFromUnitVectors(Y,tv);b[2].position.copy(A0);q.setFromAxisAngle(new Vector3(1,0,0),pitch);b[2].quaternion.copy(q).multiply(turn);b[2].updateMatrixWorld(true);k.position.copy(A0);k.quaternion.copy(b[2].quaternion)}}}
 /* turn で前後を裏返すと左右も入れかわるので、左足には右の形を使う */
 const legs={L:leg(-1),R:leg(1)};
 let SB=9;{const a=SG.attributes.position;for(let i=0;i<a.count;i++)SB=Math.min(SB,a.getY(i))} // 足首から足の裏まで
 /* 最後に自分を踏む人 */
 const aruku=()=>{const cross=new Group();const k='x',w=WHO.x,a=(n,m)=>{const o=new Mesh(geo['x_'+n],m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;cross.add(o);return o};a('cl',P({map:tex.cl_sara,roughness:.85,side:DoubleSide}));a('skin',P({map:tex['sk_'+w[4]],roughness:.55}));a('hair',P({map:tex['ha_'+w[2]],alphaTest:.42,side:DoubleSide,roughness:.5}));a('brow',P({map:tex.br_1,transparent:true,depthWrite:false}));a('lash',P({map:tex.lash,transparent:true,side:DoubleSide,depthWrite:false}));a('eye',P({map:tex.eye,roughness:.12}));
  /* 歩く形は4つ（src/hito.py の aruku）。0=右足を運ぶ 1=右足が着いた 2=左足を運ぶ 3=左足が着いた */
  const hoso=G=>{const o=G.clone(),a=o.attributes.position;for(let i=0;i<a.count;i++){const k=1-.6*ss(.0,.06,a.getY(i));a.setX(i,a.getX(i)*k);if(a.getZ(i)<.05)a.setZ(i,a.getZ(i)*k);if(a.getY(i)>.05)a.setY(i,.05)}return o}; // すそから出ないように、足首を細く
  const ft=['L','R'].map((s,i)=>{const o=new Mesh(hoso(i?SGm:SG),sockM(0));o.castShadow=true;cross.add(o);return{o,p:info.cross.map(c=>new Vector3(...c[s])),q:info.rot.map(c=>{const r=c[s];return new Quaternion().setFromRotationMatrix(new Matrix4().set(r[0][0],r[0][1],r[0][2],0,r[1][0],r[1][1],r[1][2],0,r[2][0],r[2][1],r[2][2],0,0,0,0,1))})}});
  const mm=cross.children.filter(o=>o.geometry.morphAttributes.position);mm.forEach(o=>o.updateMorphTargets());
  /* w: 半歩を1とした歩み。返すのは、腰から足の裏までの高さ */
  cross.walk=w=>{const a=((Math.floor(w)%4)+4)%4,b=(a+1)%4,t=w-Math.floor(w);for(const o of mm)for(let k=1;k<4;k++)o.morphTargetInfluences[k-1]=(k===a?1-t:0)+(k===b?t:0);let lo=0;for(const f of ft){f.o.position.lerpVectors(f.p[a],f.p[b],t);f.o.quaternion.slerpQuaternions(f.q[a],f.q[b],t);lo=Math.min(lo,f.o.position.y)}return-lo-SB};
  cross.rotation.y=Math.PI;cross.visible=false;sc.add(cross);return cross},cross=aruku();
 const SDn=SD.clone(),TOD=[ // c:谷の色 f:霧の色 m:霧の濃さ n:夜 e:夕焼け s,i:日の色と強さ v,h:まわりの明るさ l:ちょうちん
  {c:[1.08,1,.92],f:[.80,.83,.82],m:.95,n:0,e:.12,s:[1,.86,.68],i:3.1,v:.9,h:.35,l:0},
  {c:[1,1,1],f:[.62,.76,.86],m:.7,n:0,e:0,s:[1,.94,.85],i:3.3,v:.95,h:.35,l:0},
  {c:[1.05,.62,.42],f:[.78,.42,.26],m:.8,n:0,e:1,s:[1,.52,.25],i:3,v:.55,h:.3,l:.35},
  {c:[.10,.15,.27],f:[.030,.048,.092],m:.85,n:1,e:0,s:[.5,.65,1],i:.75,v:.13,h:.16,l:1}];
 const itaG=new BoxGeometry(1.75,.11,.36);itaG.translate(.2,.065,0);
 const hs=new Mesh(new BufferGeometry(),new MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,fog:false,depthWrite:false,vertexColors:true,side:DoubleSide,blending:2}));hs.geometry.setAttribute('position',new Float32BufferAttribute([0,.16,0,0,-.16,0,-9,0,0],3));hs.geometry.setAttribute('color',new Float32BufferAttribute([1,1,1,1,1,1,0,0,0],3));hs.frustumCulled=false;hs.visible=false;sc.add(hs);
 const api={R,sc,cam,legs,hara,top,people:[],cross,info,SB,BX,sagY,sun,bri,
  /* flat: 先のほうも同じ高さにして、いくらでも続けられるようにする */
  set(list,flat){for(const p of api.people)if(p)sc.remove(p.g);api.people=list.map((k,i)=>{const p=person(k),f=i%2?-1:1;p.side=f;p.z=flat?slotZ(0,12)-i*HOHABA:slotZ(i,12);p.i=i;p.amp=1;p.was='';p.y=sagY(flat?Math.max(0,p.z):p.z)+.085;p.g.position.set(-f*BX,p.y,p.z);p.g.rotation.y=f>0?0:Math.PI;p.ph=Math.random()*6.28;p.per=3.3+Math.random()*1.1;p.fall=0;p.top=top[k];p.dent=p.dv=p.v=p.vv=0;p.want={};p.talk=0;sc.add(p.g);return p})},
  /* めずらしいこと */
  ita(p){const m=new Mesh(itaG,fx(P({map:woodT,bumpMap:woodT,bumpScale:1.4,roughness:.85}),p.u,'cl'));m.castShadow=m.receiveShadow=true;p.g.children.forEach(c=>c.visible=false);p.g.add(m);p.itam=m;p.far=()=>{};p.top=.12},
  swap(p,k){const q=person(k);q.g.position.copy(p.g.position);q.g.rotation.copy(p.g.rotation);sc.remove(p.g);sc.add(q.g);if(!p.k0)p.k0=p.k;p.k=k;p.g=q.g;p.u=q.u;p.ms=q.ms;p.far=q.far;p.fv=undefined;p.set=q.set;p.top=top[k]},
  /* 下の橋。大きい人が、上の橋と同じように、かわりばんこの向きで寝ている。通りすぎたら先へ回す */
  shita(z,hajime){const n=8,w=3.1;if(!api.ne)api.ne=Array.from({length:n},(_,i)=>{const p=person('oji'),f=i%2?-1:1;p.g.scale.setScalar(5.5);p.g.rotation.y=f>0?0:Math.PI;p.g.position.set(-f*.85,-4.7,0);p.g.traverse(o=>{if(o.material){o.material.fog=false;o.castShadow=o.receiveShadow=false}});p.g.visible=false;sc.add(p.g);return p.g});
   api.ne.forEach((g,i)=>{g.visible=z!=null;if(hajime)g.position.z=z-1-i*w;while(z!=null&&g.position.z>z+2)g.position.z-=n*w})},
  /* はじめに全部を1回ずつ描いて、遊んでいる途中で止まらないようにする */
  warm(){const p=person('bob'),tmp=[];api.ita(p);sc.add(p.g);api.shita(0,1);api.kami(.1);api.hoshi(.5);cross.visible=true;const all=[];sc.traverse(o=>{all.push([o,o.visible,o.frustumCulled]);o.visible=true;o.frustumCulled=false});
   for(const k in legs)if(legs[k].show)legs[k].show(true);R.render(sc,cam);for(const[o,v,f]of all){o.visible=v;o.frustumCulled=f}for(const k in legs)if(legs[k].show)legs[k].show(true);hara.visible=true;cross.position.set(0,0,2);R.render(sc,cam);cross.position.z=-3;R.render(sc,cam);sc.remove(p.g);api.shita(null);api.kami(-1);api.hoshi(-1);cross.visible=false},
  noboru(h){U.uH.value=h;const m=sc.userData.tani;m.position.y=-70*h*h;m.visible=h<.98},
  kami(t){if(!api.ka){const n=260,m=new InstancedMesh(new BoxGeometry(.022,.001,.03),new MeshBasicMaterial({color:'#fff'}),n),C=new Color();for(let i=0;i<n;i++)m.setColorAt(i,C.set(['#e8463a','#f4c430','#2f9e5b','#3b7dd8','#f7f4ea'][i%5]));m.frustumCulled=false;sc.add(m);api.ka=m;api.kr=Array.from({length:n},()=>[Math.random()*2.4-1.2,Math.random(),Math.random()*3.6,Math.random()*6])}
   const m=api.ka;m.visible=t>=0&&t<7;if(!m.visible)return;const M=new Matrix4(),Q=new Quaternion(),E=new Vector3(),S=new Vector3(1,1,1),A=new Vector3();api.kr.forEach((k,i)=>{const y=2.6+k[1]*2.5-t*(.55+.3*k[1]);A.set(Math.sin(k[3]),Math.cos(k[3]),.4).normalize();Q.setFromAxisAngle(A,t*5+k[3]);E.set(k[0]+.12*Math.sin(t*3+k[3]),y,cam.position.z-.3-k[2]);m.setMatrixAt(i,M.compose(E,Q,S))});m.instanceMatrix.needsUpdate=true},
  hoshi(t){hs.visible=t>=0&&t<1;if(hs.visible){hs.scale.setScalar(2.2);hs.position.set(cam.position.x-16+34*t,cam.position.y+10-5*t,cam.position.z-45);hs.rotation.z=-.12;hs.material.opacity=Math.sin(t*3.14)**.5}},
  /* 渡り終えた人を、いちばん先へ回す */
  roll(p){p.was=p.fall?'f':'o';if(p.itam)p.k0=p.k0||p.k;if(p.k0){const k=p.k0;p.itam=null;p.neru=0;api.swap(p,k);p.k0='';p.was=''}p.say='';p.neru=0;p.st=0;const n=api.people.length;p.i+=n;p.z-=n*HOHABA;p.y=sagY(0)+.085;p.g.position.set(-p.side*BX,p.y,p.z);p.g.rotation.x=0;p.fall=0;p.dent=p.dv=p.v=p.vv=p.fx=0;p.bump=0;p.faceT=0},
  /* 見え方。1=谷にそって、どこまでも続く橋（遊ぶとき） 0=対岸へ渡す橋（自分が橋になったあと） */
  view(v){U.uR.value=v;const t=sc.userData.tani;t.rotation.y=v*Math.PI/2;t.position.z=0;bri.visible=!v;naga.visible=!!v;naga.position.z=0;sc.environmentRotation.y=Math.PI/2*(1+v);SDn.set(...(v?[.30,.84,.45]:[-.45,.84,.30])).normalize();if(!v){api.time(12);sc.fog.near=1e4;sc.fog.far=2e4;U.uM.value=0}},
  follow(z){const k=Math.min(0,z-.2);naga.position.z=-Math.floor(-k/1)*1;const d=3.5-z;sc.userData.tani.position.z=z-(3.5-9*(1-Math.exp(-Math.max(0,d)/16)))},
  /* 歩くほど、朝、昼、夕方、夜と変わる。48歩で1日 */
  time(i){const K=TOD,x=(i%48)/12,a=K[x|0],b=K[((x|0)+1)%4],t=x%1,f=t*t*(3-2*t),m=(p,q)=>p+(q-p)*f,c=k=>a[k].map((p,n)=>m(p,b[k][n]));
   U.uC.value.set(...c('c'));U.uF.value.set(...c('f'));sc.fog.color.setRGB(...c('f'));U.uM.value=m(a.m,b.m);U.uN.value=m(a.n,b.n);U.uE.value=m(a.e,b.e);sun.color.setRGB(...c('s'));sun.intensity=m(a.i,b.i);sc.environmentIntensity=m(a.v,b.v);hemi.intensity=m(a.h,b.h);const n=Math.max(m(a.l,b.l),0);tou.intensity=n*3.2;LAN.color.setRGB(.25+n*1.7,.23+n*.72,.19+n*.12);sc.fog.near=3.2;sc.fog.far=8.6},
  head(p){return new Vector3((info.head[p.k]-.12)*p.side-p.side*BX,p.g.position.y+.1,p.z)},
  screen(v){const q=v.clone().project(cam);return[(q.x+1)/2,(1-q.y)/2,q.z<1]},
  size(w,h,d){R.setPixelRatio(d);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},
  render(T){U.uT.value=T;sun.position.copy(sun.target.position).addScaledVector(SDn,6);tou.position.set(cam.position.x,cam.position.y-.1,cam.position.z-1);sc.userData.sky.position.copy(cam.position);R.render(sc,cam)}};
 return api}
