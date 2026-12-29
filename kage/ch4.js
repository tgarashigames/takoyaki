/* Room four: a thing whose shadow is swallowed whole is gone, for as long as the dark covers it.
   One light behind the viewer, never seen; one big picture on a trolley to cover things with. What is gone turns up, painted, in the one empty frame.
   K = helpers shared by index.html */
import GOD from './goddess.js';
import WATCHMAN from './watchman.js';
export default function room4(K){
const lk=K.lk;
const {THREE,V,M,canvasTex,limb,lathe,box,cyl,cast,tone,bell,click,anim,ease,book,learn,T,L,LM,WALL,solidGH:GH,brass,stone,dark,wood,rnd}=K;
const S=new THREE.Scene();S.background=new THREE.Color('#0a0709');S.fog=new THREE.Fog('#0a0709',13,30);S.environment=K.env;S.environmentIntensity=.34;
const mk=(g,m,x=0,y=0,z=0,p=S,c=true)=>K.add(g,m,x,y,z,p,c),wait=t=>anim(t,()=>{});
/* gate: the bars have let the frame go. fall: the weight is down, the curtain open. hung: the frame is in its place. px pz up: the picture */
const NEW={v:2,gate:0,fall:0,hung:0,done:0,px:.35,pz:.2,up:0};let q={...NEW};
const L0=V(0,1.2,3),kz=z=>(L0.z-WALL)/(L0.z-z),shx=(x,z)=>L0.x+(x-L0.x)*kz(z),shy=(y,z)=>L0.y+(y-L0.y)*kz(z);
const say=K.say;

/* ---------- room ---------- */
mk(new THREE.PlaneGeometry(30,16),lk.polished(lk.plain(lk.surf('board',[30/2.3,16/2.3]),.8,'#a9928a')),0,0,4,S,false).rotation.x=-Math.PI/2;S.userData.floor=S.children[S.children.length-1];
mk(new THREE.PlaneGeometry(30,16),lk.plain(lk.surf('wall',[30/3.1,16/3.1]),1.1,'#a85f5c'),0,8,WALL,S,false);
mk(box(30,.6,.05),dark,0,.3,WALL+.025);mk(box(30,.07,.12),wood,0,.63,WALL+.06);mk(box(30,.18,.1),dark,0,.09,WALL+.05);
mk(box(30,.1,.14),brass,0,8.0,WALL+.07);mk(box(30,.5,.4),dark,0,8.6,WALL+.2);
for(const s of[-1,1]){mk(box(.34,8.4,.3),dark,s*3.0,4.2,WALL+.15);mk(box(.12,8,.06),brass,s*3.0,4.2,WALL+.33)}
{const sh=(w,h,x,y,f)=>{const p=lk.shade(w,h,f);p.position.set(x,y,WALL+.007);S.add(p)};sh(30,2,0,1.6,(u,v)=>.5*Math.max(0,v)**2.2);sh(30,1.7,0,7.5,(u,v)=>.7*Math.max(0,-v)**2);for(const x of[-1,1])sh(2,9,x*2.9,4.4,(u,v)=>.6*(1-Math.min(1,Math.abs(u)))**1.5);const e=lk.shade(30,2.2,(u,v)=>.65*Math.max(0,-v)**2);e.rotation.x=-Math.PI/2;e.position.set(0,.0045,WALL+1.1);S.add(e)}
/* door without a knob */
const DX=1.9,beyond=mk(new THREE.PlaneGeometry(1.1,2.3),new THREE.MeshBasicMaterial({color:'#000',toneMapped:false}),DX,1.17,WALL+.13,S,false);
for(const s of[-1,1])mk(box(.15,2.45,.24),dark,DX+s*.63,1.22,WALL+.12);mk(box(1.5,.18,.28),dark,DX,2.48,WALL+.14);
const door=new THREE.Group();door.position.set(DX+.55,0,WALL+.18);S.add(door);mk(box(1.1,2.34,.06),wood,-.55,1.18,0,door);for(const y of[.62,1.7])mk(box(.8,.86,.03),dark,-.55,y,.03,door);
{const t=canvasTex(512,160,g=>{g.fillStyle='#b98d4a';g.fillRect(0,0,512,160);g.strokeStyle='#2c1b10';g.lineWidth=8;g.strokeRect(8,8,496,144);g.fillStyle='#24150c';g.font='700 62px "Shippori Mincho",serif';g.textAlign='center';g.textBaseline='middle';g.fillText($L`開かずの扉`,256,84)});mk(new THREE.PlaneGeometry(.62,.19),new THREE.MeshStandardMaterial({map:t,roughness:.4,metalness:.4}),-.55,1.32,.055,door,false)}

/* ---------- one face, painted every day ---------- */
const faceTX=(()=>{const P=new THREE.Scene();P.background=new THREE.Color('#0d0806');const m=lk.carved({color:'#e2c4aa'}),g=new THREE.Group(),hd=new THREE.Group();g.add(hd);hd.position.set(0,-.098,.012);hd.scale.setScalar(1.05);hd.add(new THREE.Mesh(lk.carve(GOD.head),m));
 {const cg=lk.carve(WATCHMAN.guard).clone(),a=cg.attributes.position=cg.attributes.position.clone();for(let i=0;i<a.count;i++)if(a.getY(i)>1.46)a.setXYZ(i,0,1.46,0);const coat=new THREE.Mesh(cg,lk.carved({color:'#3b4568'}));g.add(coat)}
 const cap=new THREE.Mesh(lk.carve(WATCHMAN.cap),lk.carved({color:'#46527e'}));cap.position.set(0,.03,.004);g.add(cap);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M('#0c0a0d',.2));e.position.set(s*.0325,1.612,.0812);e.scale.set(.0145,.0078,.0096);hd.add(e)}
 g.rotation.y=.3;P.add(g);const a=new THREE.SpotLight('#ffe0bd',15,9,.6,.8,1.6);a.position.set(-1.3,2.1,2.4);a.target.position.set(0,1.55,0);const b=new THREE.PointLight('#5a6bb0',.7,6);b.position.set(1.4,1.4,1);P.add(a,a.target,b,new THREE.AmbientLight('#4a2c20',.5));
 const c=new THREE.PerspectiveCamera(24,.8,.1,10);c.position.set(0,1.56,1.62);c.lookAt(0,1.545,0);const rt=new THREE.WebGLRenderTarget(410,512,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,samples:4});
 return{tex:rt.texture,paint(){const R=K.R,o=R.getRenderTarget();R.setRenderTarget(rt);R.render(P,c);R.setRenderTarget(o)}}})();
const frameOf=(w,h,d,t,m,to,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);to.add(g);for(const s of[-1,1]){mk(box(t,h+t*2,d),m,s*(w/2+t/2),0,0,g);mk(box(w,t,d),m,0,s*(h/2+t/2),0,g);mk(box(t*.35,h+t*.7,d*1.35),m,s*(w/2+t*.2),0,0,g);mk(box(w+t*.4,t*.35,d*1.35),m,0,s*(h/2+t*.2),0,g)}return g};
/* the wall of them, behind a curtain; the last place is bare */
const wallG=new THREE.Group();S.add(wallG);let bare=null;for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=(c-1.5)*.95,y=6.95-r*1.08;if(r===2&&c===3){const m=mk(new THREE.PlaneGeometry(.78,.94),M('#7a3f3c',.95,0,{transparent:true,opacity:.55}),x,y,WALL+.012,wallG,false);bare=V(x,y,WALL+.05);mk(cyl(.018,.018,.07,10),brass,x,y+.36,WALL+.04,wallG).rotation.x=Math.PI/2;continue}
 const g=frameOf(.6,.75,.06,.07,brass,wallG,x,y,WALL+.05);g.rotation.z=(rnd()-.5)*.03;const age=.45+.5*(r*4+c)/11;mk(new THREE.PlaneGeometry(.6,.75),new THREE.MeshLambertMaterial({color:new THREE.Color(age,age*.93,age*.82),map:faceTX.tex}),0,0,0,g,false)}
const cloth=(()=>{const g=new THREE.PlaneGeometry(2.15,3.75,130,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,.07*Math.sin(x*23)+.035*Math.sin(x*51+1))}g.computeVertexNormals();return g})(),clothM=M('#5e1119',.82,0,{side:2});
const drape=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*2.16,5.95,WALL+.24);S.add(g);mk(cloth,clothM,-s*1.08,0,0,g);return g});mk(cyl(.035,.035,4.6,16),brass,0,7.86,WALL+.24).rotation.z=Math.PI/2;for(const s of[-1,1])mk(new THREE.SphereGeometry(.08,16,12),brass,s*2.34,7.86,WALL+.24);

/* ---------- what can vanish ---------- */
const HK=V(-.18,2.88,WALL+.14),WX=.5,W1=2.4,W0=.27,PY=3.86;
const vanish={};function fades(name,g,r){const ms=new Map();g.traverse(o=>{if(o.isMesh){if(!ms.has(o.material)){const c=o.material.clone();c.onBeforeCompile=o.material.onBeforeCompile;c.transparent=true;ms.set(o.material,c)}o.material=ms.get(o.material)}});vanish[name]={g,r,a:1,off:false,ms:[...ms.values()]}}
fades('door',door,()=>[DX-.56,DX+.56,2.36,WALL+.21]);
/* iron bars, and behind them the frame */
const GX=-1.25,GZ=-1.5,GW=.95,GH_=1.15,iron=M('#2c2a30',.5,.75,{envMapIntensity:2}),gate=new THREE.Group();gate.position.set(GX,0,GZ);S.add(gate);
for(let i=0;i<=6;i++){const x=-GW/2+i*GW/6;mk(cyl(.018,.018,GH_-.06,10),iron,x,GH_/2,0,gate);mk(new THREE.ConeGeometry(.03,.09,10),iron,x,GH_-.03,0,gate)}for(const y of[.12,.92])mk(box(GW+.04,.045,.045),iron,0,y,0,gate);{const l=mk(box(.13,.16,.07),brass,.02,.56,.04,gate);mk(new THREE.TorusGeometry(.045,.012,8,24),iron,.02,.66,.04,gate)}
fades('gate',gate,()=>[GX-GW/2-.03,GX+GW/2+.03,GH_+.03,GZ]);
/* the hook that keeps the rope */
const hook=new THREE.Group();hook.position.copy(HK);S.add(hook);mk(box(.16,.26,.04),iron,0,0,-.1,hook);mk(limb([[0,.06,-.08],[0,.05,.03],[0,-.06,.05],[0,-.08,-.01]],.024,.016),iron,0,0,0,hook);mk(new THREE.TorusGeometry(.05,.016,10,28),brass,0,-.02,.05,hook);fades('hook',hook,()=>[HK.x-.09,HK.x+.09,HK.y+.14,HK.z,HK.y-.14]);
const weight=new THREE.Group();S.add(weight);mk(lathe([[0,-.24],[.17,-.24],[.2,-.2],[.2,.12],[.17,.17],[.06,.2],[.05,.25],[0,.25]],40),iron,0,0,0,weight);mk(new THREE.TorusGeometry(.055,.014,10,28),brass,0,.3,0,weight);fades('weight',weight,()=>[WX-.21,WX+.21,weight.position.y+.3,WALL+.3,weight.position.y-.24]);
const ropeM=M('#a08660',.9);for(const x of[HK.x,WX]){mk(cyl(.075,.075,.05,24),brass,x,PY,WALL+.2).rotation.x=Math.PI/2;mk(box(.05,.05,.2),dark,x,PY,WALL+.1)}
mk(cyl(.011,.011,WX-HK.x,8),ropeM,(WX+HK.x)/2,PY+.075,WALL+.2).rotation.z=Math.PI/2;const ropeA=mk(cyl(.011,.011,1,8),ropeM,HK.x-.07,0,WALL+.2),ropeB=mk(cyl(.011,.011,1,8),ropeM,WX+.07,0,WALL+.26);
const span=(m,a,b)=>{m.scale.y=Math.max(.01,Math.abs(b-a));m.position.y=(a+b)/2};const hang=y=>{weight.position.set(WX,y,WALL+.3);span(ropeB,y+.33,PY)};

/* ---------- the picture on its trolley ---------- */
const pic=new THREE.Group();S.add(pic);const PW=.95,PH=.5,PB=.9,wheel=(g,w,d)=>{for(const x of[-1,1])for(const z of[-1,1])mk(cyl(.055,.055,.035,18),iron,x*w,.055,z*d,g).rotation.x=Math.PI/2};
mk(box(PW,.7,.26),dark,0,.47,0,pic);mk(box(PW+.05,.05,.32),wood,0,.845,0,pic);mk(box(PW+.05,.06,.32),wood,0,.13,0,pic);mk(box(PW-.16,.46,.02),wood,0,.48,.135,pic);wheel(pic,PW/2-.09,.1);
const turnG=new THREE.Group(),picM=new THREE.MeshLambertMaterial({color:'#ffffff'});pic.add(turnG);
{const t=canvasTex(1024,540,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#1a130f');l.addColorStop(1,'#39241a');g.fillStyle=l;g.fillRect(0,0,w,h);
  /* a round corridor of five doors, seen from above and from inside at once: the first opens on the last */
  g.translate(w/2,h/2);g.scale(1,.5);g.lineWidth=90;g.strokeStyle='#6e4a2e';g.beginPath();g.arc(0,0,300,0,7);g.stroke();g.lineWidth=4;g.strokeStyle='#c79a5a';for(const r of[255,345]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
  for(let i=0;i<5;i++){const a=-1.57+i*1.2566,x=Math.cos(a)*300,y=Math.sin(a)*300;g.save();g.translate(x,y);g.scale(1,2);g.fillStyle=['#4b4f86','#35603f','#6b4b2c','#7a2f30','#c98d3a'][i];g.fillRect(-26,-62,52,84);g.strokeStyle='#d8b070';g.lineWidth=3;g.strokeRect(-26,-62,52,84);g.fillStyle='#e9c98a';g.beginPath();g.arc(17,-18,3,0,7);g.fill();g.restore()}
  g.fillStyle='#0c0807';g.beginPath();g.ellipse(120,-275,11,26,0,0,7);g.fill();g.fillStyle='#ffce7a';g.beginPath();g.arc(140,-262,7,0,7);g.fill();g.setTransform(1,0,0,1,0,0);for(let i=0;i<5000;i++){g.globalAlpha=.05+rnd()*.08;g.fillStyle=rnd()>.5?'#000':'#caa070';g.fillRect(rnd()*w,rnd()*h,8+rnd()*22,1.6)}g.globalAlpha=1});
 picM.map=t;mk(new THREE.PlaneGeometry(PW-.12,PH-.12),picM,0,0,.012,turnG,false);mk(box(PW-.1,PH-.1,.02),dark,0,0,-.012,turnG);frameOf(PW-.12,PH-.12,.05,.06,brass,turnG,0,0,0)}
const picPool=lk.pool(1.35,.75,0,0,.75);S.add(picPool);
let ang=0;const poseP=()=>{pic.position.set(q.px,0,q.pz);const c=Math.abs(Math.cos(ang)),s=Math.abs(Math.sin(ang));turnG.rotation.z=ang;turnG.position.y=PB-.03+(PH/2)*c+(PW/2)*s;picPool.position.x=q.px;picPool.position.z=q.pz};
const dark4=()=>{const w=q.up?PH:PW,h=q.up?PW:PH;return[shx(q.px-w/2,q.pz),shx(q.px+w/2,q.pz),shy(PB-.03+h,q.pz)]};
const rectOf=r=>[shx(r[0],r[3]),shx(r[1],r[3]),shy(r[2],r[3])],inside=r=>{const a=rectOf(r),b=dark4();return a[0]>b[0]-.035&&a[1]<b[1]+.035&&a[2]<b[2]+.03};

/* ---------- the empty frame: whatever is swallowed shows here ---------- */
const FW=.6,FH=.75,FC=1.62,fr=new THREE.Group();S.add(fr);frameOf(FW,FH,.06,.07,brass,fr,0,0,0);
const easel=new THREE.Group();S.add(easel);for(const x of[-1,1]){mk(limb([[x*.05,2.0,-.08],[x*.17,1.0,-.03],[x*.3,.05,.05]],.02,.022,12),wood,0,0,0,easel);mk(cyl(.045,.045,.03,16),dark,x*.3,.045,.05,easel).rotation.x=Math.PI/2}mk(limb([[0,1.95,-.1],[0,1.0,-.25],[0,.05,-.4]],.018,.02,12),wood,0,0,0,easel);mk(box(.6,.04,.1),wood,0,FC-FH/2-.09,.02,easel);mk(box(.36,.03,.03),wood,0,.7,.0,easel);
const pane=op=>{const m=mk(new THREE.PlaneGeometry(FW,FH),new THREE.MeshLambertMaterial({transparent:true,opacity:op,depthWrite:false}),0,0,0,fr,false);return m},backing=pane(0),painted=pane(0),selfie=pane(0);backing.material.color.set('#0b0706');painted.position.z=.004;selfie.position.z=.008;selfie.material.map=faceTX.tex;const frPool=lk.pool(.95,.5,0,0,.6);S.add(frPool);
fades('frame',fr,()=>[fr.position.x-FW/2-.07,fr.position.x+FW/2+.07,fr.position.y+FH/2+.07,fr.position.z]);backing.material=vanish.frame.ms.find(m=>m===backing.material);
/* small paintings of the things that can go, made from the things themselves */
const shots={};function paintAll(){faceTX.paint();const R=K.R,o=R.getRenderTarget();for(const k of['door','gate','hook','weight']){if(shots[k])continue;const g=vanish[k].g.clone(true);g.visible=true;g.rotation.set(0,0,0);g.position.set(0,0,0);const P=new THREE.Scene();P.background=new THREE.Color('#1a100b');P.environment=K.env;P.environmentIntensity=.5;P.add(g);g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.opacity=1;m.material.transparent=false}});const b=new THREE.Box3().setFromObject(g),c=b.getCenter(V()),z=b.getSize(V()),h=Math.max(z.y,z.x*1.25)*.62+.02;const cam=new THREE.OrthographicCamera(-h*.8,h*.8,h,-h,.1,20);cam.position.set(c.x,c.y,c.z+6);const l=new THREE.DirectionalLight('#ffd2a0',3.2);l.position.set(c.x-3,c.y+3,c.z+4);l.target.position.copy(c);P.add(l,l.target);const rt=new THREE.WebGLRenderTarget(320,400,{type:THREE.HalfFloatType,samples:4});R.setRenderTarget(rt);R.render(P,cam);shots[k]=rt.texture}R.setRenderTarget(o)}

/* ---------- light: held by nobody you can see ---------- */
const spot=new THREE.SpotLight('#ffc68a',28,26,1.2,.5,.95);spot.castShadow=true;spot.shadow.mapSize.copy(K.spot.shadow.mapSize);spot.shadow.camera.near=.25;spot.shadow.camera.far=20;spot.shadow.bias=-.0006;spot.shadow.normalBias=.012;spot.shadow.radius=2.2;S.add(spot,spot.target);
const fill=new THREE.PointLight('#ffb070',1.5,9,1.6);fill.position.set(0,2.6,4);const hemi=new THREE.HemisphereLight('#a8898a','#1a0d0c',.4),bounce=new THREE.PointLight('#c9805c',2,9,1.8);bounce.position.set(0,3.2,WALL+1);S.add(fill,hemi,bounce);let dim=1;
const spark=(()=>{const n=70,p=new Float32Array(n*3),v=[],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:K.halo.material.map,color:'#ffc676',size:.075,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.frustumCulled=false;S.add(m);let life=0;
 return{at(x,y,z,w,h){life=1;for(let i=0;i<n;i++){p[i*3]=x+(Math.random()-.5)*2*w;p[i*3+1]=y+(Math.random()-.5)*2*h;p[i*3+2]=z;v[i]=[(Math.random()-.5)*.7,(Math.random()-.15)*.8,Math.random()*.9]}},step(dt){if(life<=0)return;life-=dt/1.7;for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]+=v[i][k]*dt;g.attributes.position.needsUpdate=true;m.material.opacity=Math.max(0,life)}}})();


const view={p:V(),l:V(),k:0};let probe=0,heard={},inFrame='',going=false;const once=(k,t)=>{if(!heard[k]&&K.playing){heard[k]=1;say(t)}};

/* ---------- examining ---------- */
const need=()=>!q.gate?'gate':!q.fall?'fall':!q.hung?'hang':'self';
const HINTS={gate:[$L`この部屋では、影に呑まれた物が消える。どければ、戻ってくる。`,$L`鉄格子の影は、横に広くて低い。`,$L`絵を横向きにして左へ。格子の影を、絵の影ですっぽり隠す。`],
fall:[$L`幕を開ける重りは、壁の高い鉤に止められている。`,$L`絵に触れると、縦になる。手前へ引けば、影は高く伸びる。`,$L`縦の絵を手前へ引いて、左寄りに。鉤だけを影に入れて、重りは影から出しておく。`],
hang:[$L`肖像は、右下の一枚だけが欠けている。`,$L`画架の上に、空の額がある。`,$L`空の額に触れてごらん。あるべき場所に掛かる。`],
self:[$L`消えた物は、なくなったのではない。空の額の中に、移っている。`,$L`扉が開かないなら、扉ごと消してしまえばいい。`,$L`絵を縦にして右へ。扉を影ですっぽり隠して、消えたところへ触れる。……その影の中へ、入っておいで。`]};
Object.assign(K.clues,{list4:[$L`展示目録（四枚目）`,$L`肖像の間　全三点\n\n一　回廊の絵\n二　空の額\n三　歴代の夜警（一枚欠け）`,''],
rule4:[$L`額の裏の走り書き`,$L`影に呑まれた物は、消える。\n\n消えた物は、額の中にいる。`,''],
faces:[$L`歴代の夜警`,$L`日付は、一日ずつ違う。\n顔は、どれも同じだ。\n\nどれも、自分の顔だ。`,''],
door4:[$L`扉`,$L`「開かずの扉」\n\n鍵穴も、取っ手もない。\n開かないなら、どうする。`,'']});
let gateN=false,gateR=0;const boxes={},PROX={pic:[()=>q.px,()=>.85+(q.up?.2:0),()=>q.pz,1.05,1.5,.4],frame:[()=>fr.position.x,()=>fr.position.y,()=>fr.position.z,.85,1.05,.3],gate:[()=>GX,()=>.6,()=>GZ,1,1.2,.2],hook:[()=>HK.x,()=>HK.y,()=>HK.z,.5,.6,.2],weight:[()=>WX,()=>weight.position.y,()=>WALL+.3,.55,.75,.3],door:[()=>DX,()=>1.25,()=>WALL+.2,1.4,2.4,.3],faces:[()=>0,()=>5.9,()=>WALL+.3,4.2,3.6,.1]};
for(const k in PROX){const p=PROX[k];boxes[k]=new THREE.Mesh(box(p[3],p[4],p[5]),GH)}
const place=()=>{for(const k in PROX){const p=PROX[k];boxes[k].position.set(p[0](),p[1](),p[2]());boxes[k].updateMatrixWorld()}};
function pick(ray,list){place();let n=null,b=1e9;for(const k of list){const h=ray.intersectObject(boxes[k])[0];if(h&&h.distance<b){b=h.distance;n=k}}return n}
const open=k=>{for(const[i,s]of[-1,1].entries())drape[i].scale.x=1-.86*k};
const fov=v=>{if(K.cam.fov!==v){K.cam.fov=v;K.cam.updateProjectionMatrix()}};
const FLOOR=V(.1,FC,-1.05);
function sync(){ang=q.up?Math.PI/2:0;poseP();fr.rotation.set(0,0,0);if(q.hung)fr.position.copy(bare);else fr.position.copy(q.gate?FLOOR:V(GX,FC,-1.95));easel.position.set(q.gate?FLOOR.x:GX,0,q.gate?FLOOR.z:-1.95);hang(q.fall?W0:W1);ropeA.visible=!q.fall;span(ropeA,HK.y-.02,PY);open(q.fall?1:0);painted.material.opacity=selfie.material.opacity=0;backing.material.opacity=q.hung?1:0;inFrame='';view.k=0;dim=1;door.rotation.y=0;beyond.material.color.set('#150d0a');heard={};probe=0;going=false;fov(40);for(const k in vanish){vanish[k].a=1;vanish[k].off=false}}

/* ---------- events ---------- */
async function roll(){K.busy=true;say($L`鉄格子が、消えた。`);await wait(.9);K.sfx('drag');const a=fr.position.clone(),b=V(GX+.1,FC,-1.15);const mv=()=>easel.position.set(fr.position.x,0,fr.position.z);await anim(1,k=>{fr.position.lerpVectors(a,b,ease(k));mv()});await anim(1.3,k=>{fr.position.lerpVectors(b,FLOOR,ease(k));mv()});q.gate=1;K.sfx('step2',{r:.6,v:.9});learn('rule4');K.reset();K.save();say($L`奥の画架が、空の額を載せて滑り出てきた。`);await wait(1);K.busy=false}
async function hangUp(){K.busy=true;const a=fr.position.clone(),r0=fr.rotation.x;say($L`空の額を持ち上げる。手を離れて、上がっていく。`);await anim(2.6,k=>{const e=ease(k);fr.position.lerpVectors(a,bare,e);fr.position.z+=.6*Math.sin(e*Math.PI);fr.rotation.x=r0*(1-e);backing.material.opacity=e});K.sfx('bolt',{r:1.15});q.hung=1;K.reset();K.save();say($L`右下の、最後の場所に収まった。中は、まだ空だ。`);await wait(1);K.busy=false}
async function drop(){K.busy=true;say($L`鉤が消えた。綱が、走る。`);ropeA.visible=false;K.sfx('cage',{r:1.2});await anim(.55,k=>hang(W1+(W0-W1)*k*k));K.sfx('close');K.sfx('bolt',{v:.7,r:.8});spark.at(WX,.1,WALL+.4,.4,.04);await wait(.3);K.sfx('cage',{v:.7});K.sfx('drag',{v:.5,r:1.3,t:.2});await anim(2.4,k=>open(ease(k)));q.fall=1;learn('faces');K.reset();K.save();say($L`幕の奥に、夜警の肖像が並んでいる。`);await wait(1.4);if(!K.calm){view.p.set(-.2,5.9,WALL+4.6);view.l.set(-.2,5.85,WALL);await anim(2,k=>view.k=ease(k))}say($L`どれも、自分の顔だ。`);await wait(3.4);say($L`日付だけが、一日ずつ違う。右下の一枚が、まだない。`);await wait(3.4);if(!K.calm)await anim(1.4,k=>view.k=1-ease(k));view.k=0;K.busy=false}
async function through(){going=true;K.busy=true;K.reset();K.chrome(false);K.hush(2.5);say($L`影の中へ、足を踏み入れる。`);let c=0;view.p.set(DX,1.6,WALL+.7);view.l.set(DX,1.5,WALL-1);if(!K.calm)await anim(3.4,k=>{const e=ease(k);view.k=e;view.p.y=1.6+.03*Math.sin(k*22);fov(40+20*e);dim=1-.985*Math.max(0,(k-.55)/.45);if(k*6>c){c++;K.step()}});else await anim(1.2,k=>dim=1-.985*k);
 say($L`影に呑まれた物は、消える。`);await wait(3);say($L`……物だけでは、なかった。`);await wait(2.8);const b=bare;if(!K.calm){view.p.set(b.x-.1,b.y+.05,WALL+2.3);view.l.set(b.x,b.y,WALL);view.k=1;fov(40)}else view.k=0;await anim(2,k=>dim=.015+.985*ease(k));say($L`消えた物は、額の中にいる。`);await wait(2.4);K.sfx('dread');await anim(3.6,k=>{selfie.material.opacity=ease(k)});await wait(1);say($L`最後の一枚は、自分だった。`);await wait(3.6);if(!K.calm)await anim(3,k=>{const e=ease(k);view.p.set(b.x-.1+(-.2-b.x+.1)*e,b.y+.05+(5.9-b.y-.05)*e,WALL+2.3+5.2*e);view.l.set(b.x+(-.2-b.x)*e,b.y+(5.85-b.y)*e,WALL)});say($L`夜警の肖像が、すべてそろった。`);await wait(3.4);await anim(1.8,k=>dim=1-.985*k);await wait(.8);q.done=1;K.busy=false;K.finish()}
function judge(){if(!q.gate){const g=vanish.gate.off,f=vanish.frame.off;if(g&&!f)roll();else if(g&&f)say($L`格子が消えた。奥の額まで、一緒に消えた。`);return}
 if(!q.fall){const h=vanish.hook.off,w=vanish.weight.off;if(h&&!w)drop();else if(h&&w)say($L`鉤が消えた。重りも消えた。綱は、張ったまま動かない。`);return}
 if(vanish.door.off)say(q.hung?$L`扉が、消えた。額の中に、扉の絵がある。`:$L`扉が消えた。奥に、暗い廊下が見える。`)}

/* the room as it was on the round: the curtain down, the big picture standing by the wall */
let filming=false;function film(on){filming=on;q={...NEW,px:on?.15:NEW.px,pz:on?-.5:NEW.pz};sync();if(on){paintAll();lk.onTex(()=>{lk.surround(S);S.environmentIntensity=.34})}}
/* ---------- hooks for the page ---------- */
return{scene:S,boxes,place,view,q:()=>q,get form(){return Object.keys(vanish).filter(k=>vanish[k].off).join('+')+(q.gate?' G':'')+(q.fall?' F':'')+(q.hung?' H':'')+' ['+inFrame+']'},set(o){Object.assign(q,o);ang=q.up?Math.PI/2:0},judge:()=>probe=.5,
 film,
 start(o){if(filming)film(false);q={...NEW,...(o&&o.v===2?o:{})};if(q.done)q={...NEW};T.copy(L0);L.copy(L0);LM.set(0,-60,0);learn('list4');K.bag(null);K.pocket(false);document.getElementById('tools').style.visibility='hidden';sync();paintAll();lk.onTex(()=>{faceTX.paint();lk.surround(S);S.environmentIntensity=.34});say($L`いつ椅子を立ったのか、覚えていない。影は、先に行ったままだ。`)},
 data:()=>({...q}),
 grab(r){return pick(r,['pic'])||'none'},
 drag(k,dx,scale,dy){if(k==='pic'){q.px=Math.max(-1.45,Math.min(1.45,q.px+dx*scale(q.pz)));q.pz=Math.max(-.85,Math.min(1.75,q.pz+dy*scale(q.pz)*2.4))}else return;if(Math.random()<.1)K.scrape()},
 key(d){q.px=Math.max(-1.45,Math.min(1.45,q.px+d*.06));probe=.5},
 hint:()=>HINTS[need()],
 tap(r){const n=pick(r,Object.keys(PROX));if(!n)return;click();
  if(n==='pic'){q.up=1-q.up;K.sfx('step4',{r:1.3,v:.6});say(q.up?$L`絵を、縦に立てた。`:$L`絵を、横に寝かせた。`);probe=.9}
  else if(n==='frame'){if(!q.gate)say($L`格子の奥に、空の額がある。この格子が無くなれば、動かせそうだ。`);else if(q.hung)say(inFrame?$L`消えたはずの物が、描かれている。`:$L`まだ空の、最後の額。`);else if(!q.fall)say($L`空の額。どこかの壁から、外されたものらしい。`);else hangUp()}
  else if(n==='gate'){K.sfx('rattle');gateR=1;say((gateN=!gateN)?$L`押しても、鉄格子はびくともしない。この格子が無くなれば、奥の額を動かせそうだ。`:$L`鍵穴は潰されている。開けるのは無理だ。……無くなってしまえば、いいのだけれど。`)}
  else if(n==='hook')say(q.fall?$L`綱は、もうない。`:$L`高い所の鉤。綱を留めている。手は届かない。`);
  else if(n==='weight')say(q.fall?$L`落ちた重り。床板が、へこんでいる。`:$L`幕の綱につながった重り。落ちたがっている。`);
  else if(n==='door'){if(vanish.door.off){if(q.hung)through();else say($L`扉のあった所に、暗い廊下が見える。……額が、ひとつ空いたままだ。`)}else{learn('door4');say($L`「開かずの扉」。鍵穴も、取っ手もない。`)}}
  else if(n==='faces'){if(q.fall){learn('faces');say(q.hung?$L`どれも、自分の顔だ。`:$L`どれも、自分の顔だ。右下だけが、空いている。`)}else say($L`重い幕が下りている。奥に、額縁の角がのぞいている。`)}},
 notice(){probe=.35;K.save()},
 update(dt,t){gateR=Math.max(0,gateR-dt*2.2);vanish.gate.g.position.x=GX+(q.gate?0:.022*Math.sin(gateR*38)*gateR);if(filming)L.copy(T);else{T.copy(L0);LM.set(0,-60,0);L.set(L0.x+(K.calm?0:.012*Math.sin(t*.7)),L0.y+(K.calm?0:.008*Math.sin(t*1.13)),L0.z)}spark.step(dt);
  const to=q.up?Math.PI/2:0;ang+=(to-ang)*(1-Math.exp(-dt*11));poseP();frPool.position.x=easel.position.x;frPool.position.z=easel.position.z;picM.color.setScalar(filming?.3:Math.min(.9,((L0.z-q.pz)/3.1)**1.35));
  const settled=Math.abs(to-ang)<.1;for(const k in vanish){const v=vanish[k],gone=settled&&!going&&inside(v.r())&&!(k==='frame'&&q.hung)&&!(k==='hook'&&q.fall)||going&&k==='door';if(gone!==v.off){v.off=gone;if(K.playing&&!K.busy){K.sfx('shadow',gone?{at:2.55,v:.55,d:1.6,r:1.1}:{at:1.9,v:.35,d:.7,r:1.2});if(gone)once('v'+k,{gate:$L`鉄格子が、影に呑まれて消えた。`,hook:$L`鉤が、影に呑まれて消えた。`,weight:$L`重りが、影に呑まれて消えた。`,door:$L`扉が、影に呑まれて消えた。`,frame:$L`額が消えた。影に、呑まれた。`}[k])}}
   v.a+=((v.off?0:1)-v.a)*Math.min(1,dt*9);if(v.off&&v.a<.02)v.a=0;v.g.visible=v.a>.01;for(const m of v.ms)if(!m.isMeshLambertMaterial)m.opacity=v.a}
  /* what is missing from the room is in the frame */
  if(q.hung){const k=['door','weight','hook','gate'].find(k=>vanish[k].off)||'';if(k!==inFrame){if(k){painted.material.map=shots[k];painted.material.needsUpdate=true}inFrame=k}painted.material.opacity+=((inFrame?1:0)-painted.material.opacity)*Math.min(1,dt*7)}
  if(probe>0&&!K.drag){probe-=dt;if(probe<=0&&!K.busy&&K.playing)judge()}
  const fl=K.calm?1:1+.025*Math.sin(t*11)+.02*Math.sin(t*17.3);spot.position.copy(L);spot.target.position.set(filming?L.x*.8:0,filming?2.6:3.7,WALL);spot.intensity=(filming?22:36)*fl*dim;fill.intensity=1.2*dim;hemi.intensity=.4*dim;bounce.intensity=2*dim;S.environmentIntensity=.34*dim}}}
