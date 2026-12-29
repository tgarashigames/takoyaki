/* Room two: real shadows, laid over one another, become one thing. Nothing is swapped for a picture:
   the joined shape is the very outline of the objects. K = helpers shared by index.html */
import WATCHMAN from './watchman.js';
export default function room2(K){
const lk=K.lk;
const {THREE,V,M,canvasTex,ink,limb,lathe,box,cyl,flat,cast,tone,bell,click,anim,ease,say,book,learn,T,L,LM,WALL,solidGH:GH,brass,stone,dark,wood,rnd}=K;
const S=new THREE.Scene();S.background=new THREE.Color('#070a12');S.fog=new THREE.Fog('#070a12',13,30);S.environment=K.env;S.environmentIntensity=.22;
const mk=(g,m,x=0,y=0,z=0,p=S,c=true)=>K.add(g,m,x,y,z,p,c);
/* the oboe starts bell-up, exactly where its shadow lies on the clock as a long hand at twelve */
/* met: 0 in the locker, 1 carried, 2 on its stand. cap: 0 in the clock, 1 carried, 2 worn. lamp: 0 on the floor, 1 carried, 2 in his hand. man: the bronze stands */
const TX_=-.45;
const NEW={v:7,box:0,met:0,clk:0,cap:0,lamp:0,man:0,done:0,aF:Math.PI};
let q={...NEW};const wait=t=>anim(t,()=>{});

/* ---------- room ---------- */
mk(new THREE.PlaneGeometry(30,16),lk.polished(lk.plain(lk.surf('board',[30/2.3,16/2.3]),.8,'#d8c2b4')),0,0,4,S,false).rotation.x=-Math.PI/2;S.userData.floor=S.children[S.children.length-1];
mk(new THREE.PlaneGeometry(30,16),lk.plain(lk.surf('damask',[30/2.9,16/2.9]),1.1,'#e6e6e0'),0,8,WALL,S,false);
mk(box(30,.9,.05),wood,0,.45,WALL+.025);mk(box(30,.07,.12),dark,0,.93,WALL+.06);mk(box(30,.2,.1),dark,0,.1,WALL+.05);
for(let x=-6;x<=6;x+=.95)mk(box(.74,.5,.03),dark,x,.52,WALL+.055,S,false);
mk(box(30,.14,.2),brass,0,8.35,WALL+.1);mk(box(30,.5,.4),dark,0,8.7,WALL+.2);
for(const s of[-1,1]){const g=new THREE.PlaneGeometry(1.7,8.4,90,1),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i);a.setZ(i,.13*Math.sin(x*21)+.05*Math.sin(x*47))}g.computeVertexNormals();mk(g,M('#6d1725',.85,0,{side:2}),s*3.55,4.2,WALL+.35);mk(new THREE.TorusGeometry(.2,.035,8,30),brass,s*3.0,2.6,WALL+.45)}
/* a clock with one hand left; its face is a small door */
const CK=V(-1.15,4.77,WALL),CR=1.3,clockG=new THREE.Group();clockG.position.copy(CK);S.add(clockG);
mk(new THREE.CircleGeometry(CR,64),M('#140d10',.9),0,0,.02,clockG);mk(new THREE.TorusGeometry(CR,.09,16,80),brass,0,0,.1,clockG);
const face=new THREE.Group();face.position.set(-CR,0,.13);clockG.add(face);
{const t=canvasTex(1024,1024,g=>{g.fillStyle='#e6dcc4';g.beginPath();g.arc(512,512,508,0,7);g.fill();g.fillStyle=g.strokeStyle='#231b20';g.lineCap='round';for(let i=0;i<60;i++){g.save();g.translate(512,512);g.rotate(i*Math.PI/30);const b=i%5===0;g.fillRect(b?-8:-3,-488,b?16:6,b?44:20);g.restore()}g.textAlign='center';g.textBaseline='middle';g.font='700 74px "Shippori Mincho",serif';'XII I II III IV V VI VII VIII IX X XI'.split(' ').forEach((n,i)=>{const a=i*Math.PI/6;g.fillText(n,512+Math.sin(a)*388,512-Math.cos(a)*388)});const a=(2+47/60)*Math.PI/6;g.lineWidth=26;g.beginPath();g.moveTo(512-Math.sin(a)*50,512+Math.cos(a)*50);g.lineTo(512+Math.sin(a)*240,512-Math.cos(a)*240);g.stroke();g.beginPath();g.arc(512,512,26,0,7);g.fill()});
 mk(new THREE.CircleGeometry(CR-.03,64),M('#ffffff',.6,0,{map:t}),CR,0,0,face);mk(cyl(.06,.06,.05,28),brass,CR,0,.03,face).rotation.x=Math.PI/2}
{const sh=(w,h,x,y,f)=>{const p=lk.shade(w,h,f);p.position.set(x,y,WALL+.007);S.add(p)};sh(30,2,0,1.9,(u,v)=>.5*Math.max(0,v)**2.2);sh(30,1.7,0,7.6,(u,v)=>.7*Math.max(0,-v)**2);for(const x of[-1,1])sh(2,9,x*3.3,4.4,(u,v)=>.6*(1-Math.min(1,Math.abs(u)))**1.5);const e=lk.shade(30,2.2,(u,v)=>.65*Math.max(0,-v)**2);e.rotation.x=-Math.PI/2;e.position.set(0,.0045,WALL+1.1);S.add(e)}
/* door */
const DX=1.85,beyond=mk(new THREE.PlaneGeometry(1.15,2.7),new THREE.MeshBasicMaterial({color:'#000',toneMapped:false}),DX,1.37,WALL+.128,S,false);
for(const s of[-1,1])mk(box(.16,2.85,.22),dark,DX+s*.66,1.42,WALL+.11);mk(box(1.6,.2,.28),dark,DX,2.9,WALL+.13);
const door=new THREE.Group();door.position.set(DX+.575,0,WALL+.13);S.add(door);
mk(box(1.15,2.72,.07),M('#1f4450',.5),-.575,1.38,0,door);for(const s of[.31,.84])for(const[y,h]of[[2.05,1],[.7,1]]){mk(box(.4,h,.025),dark,-s,y,.04,door);mk(box(.32,h-.1,.03),M('#2b5a68',.5),-s,y,.047,door)}

/* someone else's lamp */


/* a locker in the wall */
const BX=V(.8,4.4,WALL);
const cab=new THREE.Group();cab.position.set(BX.x,BX.y,WALL);S.add(cab);
mk(box(1.1,1.3,.04),dark,0,0,.03,cab);for(const s of[-1,1]){mk(box(.08,1.3,.28),wood,s*.51,0,.15,cab);mk(box(1.1,.08,.28),wood,0,s*.61,.15,cab)}
const lid=new THREE.Group();lid.position.set(-.5,0,.3);cab.add(lid);mk(box(1,1.2,.04),wood,.5,0,0,lid);mk(box(.8,1,.02),dark,.5,0,.022,lid);mk(cyl(.15,.15,.02,32),brass,.5,-.33,.035,lid).rotation.x=Math.PI/2;
{const t=canvasTex(128,128,g=>{g.fillStyle='#03060c';g.beginPath();g.arc(64,46,22,0,7);g.fill();g.beginPath();g.moveTo(55,52);g.lineTo(73,52);g.lineTo(84,110);g.lineTo(44,110);g.fill()});mk(new THREE.PlaneGeometry(.26,.26),new THREE.MeshBasicMaterial({map:t,transparent:true}),.5,-.33,.05,lid,false);
 const e=canvasTex(256,384,g=>{g.strokeStyle=g.fillStyle='#c99a52';g.lineWidth=5;g.lineJoin='round';g.beginPath();g.arc(118,62,38,0,7);g.stroke();g.beginPath();g.arc(118,62,7,0,7);g.fill();g.beginPath();g.moveTo(109,100);g.lineTo(109,346);g.lineTo(127,346);for(const[y,x]of[[318,158],[292,170],[266,184]]){g.lineTo(127,y+8);g.lineTo(x,y+8);g.lineTo(x,y-8);g.lineTo(127,y-8)}g.lineTo(127,100);g.stroke();g.globalCompositeOperation='destination-out';for(let i=0;i<500;i++){g.globalAlpha=.3+rnd()*.7;g.beginPath();g.arc(rnd()*256,rnd()*384,.5+rnd()*rnd()*4,0,7);g.fill()}});mk(new THREE.PlaneGeometry(.42,.63),new THREE.MeshStandardMaterial({map:e,transparent:true,roughness:.4,metalness:.6}),.5,.17,.034,lid,false)}

/* an empty plinth against the wall */
const plinthM=stone.clone();plinthM.color.set('#6f6b69');
const PZ=WALL+.5,PH=1.07,PX=TX_/1.033;{const g=new THREE.Group();g.position.set(PX,0,PZ);S.add(g);mk(box(1.0,.1,.78),plinthM,0,.05,0,g);mk(box(.84,.8,.62),plinthM,0,.5,0,g);mk(box(.92,.06,.7),plinthM,0,.92,0,g);mk(box(.98,.1,.76),plinthM,0,1.02,0,g);
 for(const x of[-.11,.12])mk(cyl(.018,.018,.05,12),dark,x,PH+.01,.02,g);const t=canvasTex(256,96,c=>{c.fillStyle='#8c6a3c';c.fillRect(0,0,256,96);c.strokeStyle='#2c1b10';c.lineWidth=4;c.strokeRect(6,6,244,84);c.fillStyle='rgba(30,18,10,.8)';for(let i=0;i<90;i++)c.fillRect(20+rnd()*216,26+rnd()*44,4+rnd()*26,1+rnd()*2)});mk(new THREE.PlaneGeometry(.46,.17),new THREE.MeshStandardMaterial({map:t,roughness:.45,metalness:.7}),0,.52,.316,g,false);S.add(lk.pool(1.8,1.5,PX,PZ,.8))}

/* ---------- three stands that never move: only the light and the oboe's neck do.
   placed so that one place of the lamp gives the clock its hand, another the key, a third the figure ---------- */
/* W = height on the wall where each one's shadow belongs in the finished shape, Y = height of the thing itself */
const Y={C:3.127,F:3.09,M:2.817},RZ={C:.24,F:-.02,M:1.1},XS={C:.093,F:.141,M:.302},MZ=.675,HOME=[1.4,1.451,2.4],it={},body={},QS=1.35,TX=-.45,PT=1.0;
const INK=new THREE.MeshBasicMaterial({color:'#07110f',fog:false,toneMapped:false,transparent:true,opacity:0});
for(const k in RZ){const g=new THREE.Group();g.position.set(XS[k],0,RZ[k]);S.add(g);it[k]=g;const b=new THREE.Group();b.position.y=Y[k];g.add(b);body[k]=b}

const base=(g,h,r=.012,n='',dx=0)=>{mk(box(.46,.07,.2),dark,dx,.035,0,g);mk(box(.40,.03,.16),dark,dx,.08,0,g);
 if(n){const t=canvasTex(128,80,c=>{c.fillStyle='#c79a52';c.fillRect(0,0,128,80);c.strokeStyle='#2c1b10';c.lineWidth=5;c.strokeRect(5,5,118,70);c.fillStyle='#24150c';c.font='700 60px "Shippori Mincho",serif';c.textAlign='center';c.textBaseline='middle';c.fillText(n,64,42)});mk(new THREE.PlaneGeometry(.24,.15),new THREE.MeshStandardMaterial({map:t,roughness:.4,metalness:.4}),0,h-.1,.03,g,false)}
mk(cyl(.05,.09,.05),brass,0,.1,0,g);mk(cyl(r,r,h-.1,10),brass,0,.1+(h-.1)/2,0,g)};
/* cymbal */
{const c=mk(lathe([[.0,.03],[.024,.028],[.034,.012],[.06,.005],[.088,0],[.088,-.005],[.06,0],[.03,.006],[0,.02]],48),M('#d8a544',.24,1,{envMapIntensity:3}),0,0,0,body.C);c.rotation.x=Math.PI/2;mk(new THREE.SphereGeometry(.011,12,10),dark,0,0,.033,body.C);base(it.C,Y.C-.085,.01,'',-.17)}
/* an oboe with a pear-shaped bell and three keys left. it swings about its upper end, and the loose keys go by weight:
   hanging straight they stand out sideways; tipped over, they fall shut along the bell */
{const b=body.F,m=M('#2b2229',.3,.1,{envMapIntensity:3}),sv=M('#d5d8de',.2,.95,{envMapIntensity:3});
 mk(lathe([[0,-.71],[.018,-.708],[.034,-.69],[.0415,-.655],[.039,-.615],[.029,-.588],[.0305,-.575],[.0365,-.565],[.0385,-.30],[.0405,0],[.030,.022],[0,.03]].map(p=>p),30),m,0,0,0,b);
 for(const[y,q]of[[-.02,.043],[-.29,.041],[-.555,.0395]])mk(cyl(q,q,.022,24),sv,0,y,0,b);mk(cyl(.021,.021,.008,18),brass,0,-.711,0,b);for(let i=0;i<4;i++){const h=mk(cyl(.014,.014,.014,12),sv,0,-.08-i*.055,.039,b,false);h.rotation.x=Math.PI/2}
 [[-.475,.185,-.30,.012],[-.545,.150,-.12,0],[-.615,.112,.06,-.012]].forEach(([y,l,rest,z])=>{const g=new THREE.Group();g.position.set(.031,y,z);g.userData.key=rest;b.add(g);mk(limb([[0,0,0],[l*.5,.004,0],[l,0,0]],.0125,.0105,8),sv,0,0,0,g);mk(new THREE.SphereGeometry(1,14,10),sv,l,0,0,g).scale.set(.017,.0145,.013);mk(new THREE.SphereGeometry(.016,12,10),brass,0,0,0,g)});
 const j=mk(cyl(.05,.05,.08,20),brass,0,0,-.03,b);j.rotation.x=Math.PI/2;base(it.F,Y.F,.009,'',.17);b.scale.setScalar(.85)}
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a)),foldOf=a=>{const t=Math.max(0,Math.min(1,(Math.abs(wrapA(a))-.42)/.22));return t*t*(3-2*t)},shut=(g,f)=>{for(const c of g.children)if(c.userData.key!==undefined)c.rotation.z=-f*(Math.PI/2-c.userData.key)};
/* an old metronome, shouldered like a coat, on two feet, with a knob on top */
{const b=body.M,k=QS/2.39,y0=(PT-1.93)/2.39,P=[[.28,.275],[.42,.262],[.62,.234],[.76,.242],[.90,.284],[1.0,.280],[1.12,.262],[1.22,.240],[1.31,.208],[1.38,.160],[1.43,.095],[1.46,.062]],pt=([y,x])=>[x*k,y0+y*k],m=wood;
 const sh=new THREE.Shape();P.forEach((p,i)=>{const[x,y]=pt(p);i?sh.lineTo(x,y):sh.moveTo(x,y)});[...P].reverse().forEach(p=>{const[x,y]=pt(p);sh.lineTo(-x,y)});sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:.17,bevelEnabled:true,bevelSize:.006,bevelThickness:.012,bevelSegments:3,curveSegments:8});const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*1.4,u.getY(i)*1.4);mk(g,m,0,0,-.085,b);
 for(const s of[-1,1])mk(cyl(.034,.026,.29*k,18),dark,s*.092*k*1.05,y0+.14*k,0,b);mk(cyl(.034,.034,.09*k,18),brass,0,y0+1.49*k,0,b);
 mk(box(.105,.52,.012),M('#e2d3ae',.7),0,y0+.80*k,.1,b,false);const p=mk(cyl(.006,.006,.56,8),brass,0,y0+.84*k,.125,b,false);mk(box(.06,.045,.026),brass,0,y0+1.08*k,.125,b,false);b.scale.setScalar(MZ);
 /* its stand waits empty: a small shelf with two holes, for something on two feet */
 const h=Y.M+y0*MZ,g2=it.M;base(g2,h-.012,.01,$L`三`);mk(box(.3,.03,.2),wood,0,h-.012,0,g2);mk(box(.31,.008,.21),brass,0,h-.028,0,g2);{const W=[...P.map(pt),...[...P].reverse().map(p=>{const[x,y]=pt(p);return[-x,y]})].map(([x,y])=>V(x*MZ*1.02,Y.M+y*MZ*1.01,-.085));W.unshift(V(W[0].x,h,-.085));W.push(V(-W[0].x,h,-.085));mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(W),120,.008,8),brass,0,0,0,g2)};for(const s of[-1,1]){const x=s*.092*k*1.05*MZ;mk(new THREE.TorusGeometry(.028,.006,8,24),brass,x,h+.007,0,g2).rotation.x=Math.PI/2;mk(cyl(.024,.024,.003,20),M('#050407',1),x,h+.006,0,g2,false)}}
const metIn=body.M.clone(true);metIn.scale.setScalar(.8);metIn.position.set(BX.x,BX.y+.02,WALL+.14);S.add(metIn);
const capM=lk.carved({color:'#3a4468'}),capGeo=lk.carve(WATCHMAN.cap),makeCap=()=>{const g=new THREE.Group();mk(capGeo,capM,0,0,0,g);return g};
const lampIn=K.lamp.clone(true);lampIn.traverse(o=>{if(o.isMesh){o.material=o.material.isMeshBasicMaterial?dark:M('#c39a63',.42,.8,{emissive:'#7a4a1c',emissiveIntensity:.5});o.castShadow=true}});lampIn.scale.setScalar(2.3);lampIn.position.set(CK.x-.05,CK.y-.1,WALL+.55);lampIn.rotation.set(0,.5,.1);S.add(lampIn);const capGlow=K.halo.clone();capGlow.material=K.halo.material.clone();capGlow.material.opacity=0;capGlow.scale.setScalar(2.6);capGlow.position.set(CK.x,CK.y,WALL+.2);S.add(capGlow);const capLight=new THREE.PointLight('#ffbf78',0,3,1.6);capLight.position.set(CK.x+.2,CK.y+.55,WALL+1.25);S.add(capLight);
/* the same outlines, flattened: used once shadows have joined and left their things */
const wall={};for(const k in body){const g=body[k].clone(true);g.traverse(o=>{if(o.isMesh){o.material=INK;o.castShadow=o.receiveShadow=false}});g.position.set(0,0,0);g.visible=false;S.add(g);wall[k]=g}
let dim=1;
const shadowOf=(g,on)=>g.traverse(o=>{if(o.isMesh&&o.material!==GH)o.castShadow=on});
let aF=0;
/* ---------- forms: a joined shadow gives back a real thing, as large as the shadow was ---------- */
const spark=(()=>{const n=110,p=new Float32Array(n*3),v=[],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:K.halo.material.map,color:'#ffc676',size:.075,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.frustumCulled=false;S.add(m);let life=0;
 return{at(x,y,z,w=.3,h=.6){life=1;for(let i=0;i<n;i++){p[i*3]=x+(Math.random()-.5)*2*w;p[i*3+1]=y+(Math.random()-.5)*2*h;p[i*3+2]=z+(Math.random()-.5)*.2;v[i]=[(Math.random()-.5)*.7,(Math.random()-.15)*.8,Math.random()*.9]}},step(dt){if(life<=0)return;life-=dt/1.7;for(let i=0;i<n;i++){for(let k=0;k<3;k++)p[i*3+k]+=v[i][k]*dt;v[i][1]-=.5*dt}g.attributes.position.needsUpdate=true;m.material.opacity=Math.max(0,life)}}})();
const bloomS=K.halo.clone();bloomS.material=K.halo.material.clone();bloomS.material.opacity=0;S.add(bloomS);
/* the key: disc, shaft and three teeth, the outline of a cymbal above an oboe */
const kM=brass.clone();kM.emissive=new THREE.Color('#ffb050');kM.emissiveIntensity=0;const keyG=new THREE.Group();keyG.visible=false;S.add(keyG);
{const a=(g,x=0,y=0,z=0)=>mk(g,kM,x,y,z,keyG),d=a(lathe([[.03,.03],[.055,.045],[.12,.03],[.155,.045],[.187,.028],[.187,-.028],[.155,-.045],[.12,-.03],[.055,-.045],[.03,-.03],[.03,.03]],56));d.rotation.x=Math.PI/2;a(cyl(.05,.056,1.3,24),0,-.82,0);a(new THREE.SphereGeometry(.07,22,16),0,-1.47,0);for(const[y,q]of[[-.21,.085],[-.28,.07],[-.72,.068],[-1.46,.075]]){a(new THREE.TorusGeometry(q*.8,.024,12,28),0,y,0).rotation.x=Math.PI/2}for(const[y,l]of[[-1.08,.34],[-1.205,.28],[-1.325,.215]])a(box(l,.085,.06),.03+l/2,y,0)}
/* the missing hand of the clock */
const hM=M('#2a2b31',.32,.9,{emissive:'#ffb050',emissiveIntensity:0}),handG=new THREE.Group();handG.position.set(CR,0,.05);handG.rotation.z=-47/60*6.2832;handG.visible=false;face.add(handG);{const a=(g,x,y)=>mk(g,hM,x,y,0,handG);a(box(.055,.78,.025),0,.3);const t=a(new THREE.ConeGeometry(.06,.26,4),0,.8);t.scale.z=.3;a(new THREE.TorusGeometry(.055,.016,10,28),0,-.16);a(cyl(.065,.065,.05,28),0,0).rotation.x=Math.PI/2}
/* the watchman */
const wM=lk.carved({color:'#a8733f',metalness:.82,emissive:'#ffb050',emissiveIntensity:0,transparent:true},true),manG=new THREE.Group();manG.visible=false;S.add(manG);const bronzeG=lk.carve(WATCHMAN.guard),bronze=mk(bronzeG,wM,0,0,0,manG);
/* he can walk: below the hips the metal swings with the step, and the coat goes with it */
const gait={value:new THREE.Vector3(0,0,0)};{const U='uniform vec3 gait;\n',B=`{float s=clamp(position.x/.07,-1.,1.),w=smoothstep(.86,.42,position.y),h=max(0.,.84-position.y),a=gait.y*sin(gait.x)*s*w;transformed.z+=sin(a)*h;transformed.y+=(1.-cos(a))*h+gait.y*.16*max(0.,cos(gait.x)*s)*smoothstep(.45,.05,position.y);if(gait.z>.5&&position.y>1.46)transformed=vec3(0.,1.46,0.);}`;
 const o=wM.onBeforeCompile;wM.onBeforeCompile=(sh,re)=>{o(sh,re);sh.uniforms.gait=gait;sh.vertexShader=U+sh.vertexShader.replace('vO=normal;','vO=normal;'+B)};wM.customProgramCacheKey=()=>'bronze-walk';
 const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});d.onBeforeCompile=sh=>{sh.uniforms.gait=gait;sh.vertexShader=U+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+B)};bronze.customDepthMaterial=d}
const manCap=makeCap();manG.add(manCap);
const manLamp=K.lamp.clone(true);manLamp.scale.setScalar(.82);manLamp.position.set(.587,.59,.046);manLamp.traverse(o=>{if(o.isMesh)o.castShadow=!o.material.isMeshBasicMaterial});manG.add(manLamp);const manLight=new THREE.PointLight('#ffb060',0,7,1.7);manLight.position.copy(manLamp.position);manLight.position.z+=.12;manG.add(manLight);const manHalo=K.halo.clone();manHalo.material=K.halo.material.clone();manHalo.material.opacity=0;manHalo.scale.setScalar(1.2);manHalo.position.copy(manLamp.position);manG.add(manHalo);
const view={p:V(0,0,0),l:V(0,0,0),k:0};
let obj=null,ms=1;

/* people of whom only shadows are seen */
const you=K.people('guard',true),player=K.people('guard',true);S.add(you,player);

/* ---------- light ---------- */
const lamp=K.lamp.clone(true);S.add(lamp);let flame;lamp.traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial)flame=o});
const halo=K.halo.clone();halo.material=K.halo.material.clone();S.add(halo);
const spot=new THREE.SpotLight('#ffc68a',25,26,1.16,.5,.95);spot.castShadow=true;spot.shadow.mapSize.copy(K.spot.shadow.mapSize);spot.shadow.camera.near=.25;spot.shadow.camera.far=20;spot.shadow.bias=-.0006;spot.shadow.normalBias=.012;spot.shadow.radius=2.2;S.add(spot,spot.target);
const fill=new THREE.PointLight('#ff9d4a',2,6,2);const hemi=new THREE.HemisphereLight('#5f8fa8','#1c100e',.32),bounce=new THREE.PointLight('#7fae9c',2,9,1.8);S.add(fill,hemi,bounce);S.environmentIntensity=.34;



/* ---------- the trace on the wall: the very outline the three shadows make with the lamp held high ---------- */
const TG={C:{x:TX,y:3.17,s:2.12,a:0},M:{x:TX,y:1.93,s:2.39,a:0},F:{x:TX-.06,y:2.93,s:1.97,a:.815}},TC=V(TX+.2,2.2,0),TW=3,LOOK=1.6;
const figureMask=(()=>{const c=document.createElement('canvas'),w=c.width=c.height=1024,g=c.getContext('2d'),a=bronzeG.attributes.position,ix=bronzeG.index,px=w/TW*QS,ox=w/2+(TX-TC.x)*w/TW,oy=w/2-(PT-TC.y)*w/TW;g.lineWidth=1.2;for(let i=0;i<ix.count;i+=3){const[A,B,C]=[0,1,2].map(k=>ix.getX(i+k)),x0=ox+a.getX(A)*px,y0=oy-a.getY(A)*px,x1=ox+a.getX(B)*px,y1=oy-a.getY(B)*px,x2=ox+a.getX(C)*px,y2=oy-a.getY(C)*px;if((x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)>=0)continue;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.lineTo(x2,y2);g.closePath();g.fill();g.stroke()}return c})();
const tint=(col,grow)=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');for(let i=0;i<(grow?20:1);i++)g.drawImage(figureMask,Math.cos(i*.314)*grow,Math.sin(i*.314)*grow);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,1024,1024);return c};
/* no outline of a man is left, only the scorch where someone held a light for years: his hand has to reach it */
const BURN=V(TX+.587*QS,PT+.59*QS,0),traceT=canvasTex(512,640,(g,w,h)=>{const cx=256,cy=330,gr=(x,y,r,a)=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,`rgba(20,10,5,${a})`);d.addColorStop(.58,`rgba(26,13,6,${a*.86})`);d.addColorStop(.8,`rgba(52,28,10,${a*.4})`);d.addColorStop(1,'rgba(60,36,14,0)');g.fillStyle=d;g.fillRect(0,0,512,640)};
 gr(cx,cy,250,.97);gr(cx,cy-70,180,.7);for(let i=0;i<7;i++)gr(cx+(rnd()-.5)*70,cy-150-i*18,90-i*8,.3);
 g.globalCompositeOperation='destination-out';g.lineWidth=9;g.lineJoin='round';g.strokeStyle=g.fillStyle='#000';g.beginPath();g.arc(cx,cy-140,27,0,7);g.stroke();g.beginPath();for(const[x,y]of[[-12,-112],[12,-112],[50,-78],[50,-66],[36,-66],[36,56],[56,86],[56,98],[-56,98],[-56,86],[-36,56],[-36,-66],[-50,-66],[-50,-78]])g.lineTo(cx+x,cy+y);g.closePath();g.fill();
 for(let i=0;i<2600;i++){g.globalAlpha=.15+rnd()*.5;g.beginPath();g.arc(rnd()*w,rnd()*h,.5+rnd()*rnd()*4,0,7);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'});
const castM=ink(new THREE.MeshBasicMaterial({map:canvasTex(1024,1024,g=>g.drawImage(tint('#07110f',1),0,0)),transparent:true,opacity:0,depthWrite:false,fog:false,toneMapped:false}),'#07110f'),castP=mk(new THREE.PlaneGeometry(TW,TW),castM,TC.x,TC.y,WALL+.03,S,false);castP.receiveShadow=false;castP.visible=false;
const trace=mk(new THREE.PlaneGeometry(1.36,1.7),ink(new THREE.MeshStandardMaterial({map:traceT,transparent:true,roughness:.95,depthWrite:false}),'#1c0e07'),BURN.x,BURN.y+.02,WALL+.0105,S,false);

/* ---------- examining: moods, not instructions ---------- */
const need=()=>q.met===1?'put':q.man?(q.lamp<2?'give':q.cap<2?'cap':'door'):!q.box&&(K.has('box2')||q.clk)?'box':q.box&&!q.met?'met':!q.clk?'clk':!q.box?'box':q.lamp<1?'lamp':'man';
const HINTS={box:[$L`箱には、鍵がかかっている。鍵は、どこにもない。まだ。`,$L`錠の上に、鍵の絵がある。丸い頭と、歯のついた細い軸。似た影を、もう見ている。`,$L`オーボエを真下へ垂らす。それから灯を左へ。丸い影と細い影が、箱の前でまっすぐ並ぶ所がある。`],
met:[$L`箱の中で、何かが待っている。`,$L`三番の台は、ずっと空いている。`,$L`箱の中の物を取っておいで。`],
put:[$L`三番の台は、ずっと空いている。`,$L`台の穴は、ふたつ。足も、ふたつ。`,$L`メトロノームを選んで、空いた台に載せて。`],
clk:[$L`時計の長い針は、影だけだ。`,$L`影には、持ち主がいる。この部屋の、細長いもの。`,$L`影の根元を時計の中心に落として、オーボエの本体を回す。彫刻の間の壁に浮かんだのは、2:47。`],
cap:[$L`この銅像、何かが足りない。`,$L`頭のあたりを、よく見てごらん。`,$L`もう一度、銅像に触れてごらん。`],
lamp:[$L`時計の中に、忘れ物がある。`,$L`文字盤の奥を見てごらん。`,$L`ランプを拾っておいて。それが無いと、何も始まらない。`],
door:[$L`扉は、夜警にしか開かない。……夜警の影なら、もうそこにいる。`,$L`影は、触れられる。銅像が提げたランプの影を、扉の横の取っ手へ。`,$L`ランプを左へ寄せて、手前に近づける。影のランプが取っ手の先に載ったら、灯をまっすぐ上げる。影が下がって、取っ手が下りる。`],
give:[$L`銅像の手が、空いている。`,$L`何かを提げる形だ。時計の中に、ちょうどいい物があった。`,$L`ランプを、銅像の手へ。銅像に触れるだけでいい。`],
man:[$L`空の台座に、誰かが立っていた。壁の焼け跡は、その誰かの灯だ。`,$L`頭と、体と、灯を提げる腕。影は、三つある。`,$L`ランプを高く上げると、影は低く下がる。台座の上で三つが重なる所を探して。腕になるのはオーボエ。壁の焼け跡へ伸ばす。`]};
Object.assign(K.clues,{list2:[$L`展示目録（二枚目）`,$L`楽器の間　全三点\n\n一　シンバル\n二　オーボエ\n三　メトロノーム`,''],
plaque2:[$L`壁に刻まれた言葉`,$L`「ひとつでは鳴らぬ。\n重なる影は、ひとつの物になる」`,''],
box2:[$L`壁の箱`,$L`鍵がかかっている。\n錠の上に、鍵の絵が彫られている。\n\n鍵は、この部屋のどこにもない。`,''],
door2:[$L`扉`,$L`ノブは空回りする。\n「夜警のほか、開けるべからず」と彫られている。`,''],
dead:[$L`時計の中のランプ`,$L`火の消えたランプ。傷の位置まで、自分の物と同じだ。`,''],
clock:[$L`止まった時計`,$L`短い針が、三の少し手前を差している。\n長い針はない。影だけが、文字盤に落ちている。`,''],
code:[$L`壁に浮かんだ数`,$L`彫刻の間の壁に、影が結んだ数。\n\n「2:47」\n\n何のことだろう。`,''],
trace:[$L`壁の焼け跡`,$L`壁紙が、ランプの形を残して焦げている。\n\n長いあいだ、同じ高さに\n灯が提げられていた。`,''],
man:[$L`箱の底の紙`,$L`夜警は、三つの影でできている。\n\n夜警には、灯がいる。\n灯は、あの時刻の中にしまった。\n\n……また、自分に似た字だ。`,'']});
const pos=k=>XS[k],wallOf=k=>cast(V(pos(k),Y[k],RZ[k]),L),kOf=k=>(L.z-WALL)/(L.z-RZ[k]),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* a stiff handle on the wall, rodded to the door. it hangs where the shadow of the bronze's lamp can come down on it */
const REST=.02,DROP=-.52,LV=(()=>{const p=[PX+.587*QS/1.033,PH+(.59-.17)*QS/1.033,PZ+.046*QS/1.033],l=[-1.05,1.75,1.75],k=(l[2]-WALL)/(l[2]-p[2]);return V(l[0]+(p[0]-l[0])*k,l[1]+(p[1]-l[1])*k,0)})(),hdl=new THREE.Group();
hdl.position.set(LV.x+.36,LV.y-.13,WALL+.14);S.add(hdl);mk(limb([[0,0,0],[-.2,.012,0],[-.38,.03,0]],.03,.024),brass,0,0,0,hdl);mk(new THREE.SphereGeometry(.045,18,12),brass,-.4,.034,0,hdl);mk(cyl(.075,.075,.1,28),brass,0,0,-.05,hdl).rotation.x=Math.PI/2;mk(box(.2,.36,.04),dark,LV.x+.36,LV.y-.13,WALL+.03);
mk(limb([[LV.x+.36,LV.y-.13,WALL+.09],[1.02,LV.y-.13,WALL+.09],[1.2,LV.y-.13,WALL+.12]],.02,.02),brass);let hold=false,hang2=0,own=1,through=false;const tmpB=new THREE.Box3();
function lampFoot(){manG.updateMatrixWorld(true);tmpB.setFromObject(manLamp);const x=(tmpB.min.x+tmpB.max.x)/2,y=tmpB.min.y,z=(tmpB.min.z+tmpB.max.z)/2,k=(L.z-WALL)/(L.z-z);return{x:L.x+(x-L.x)*k,y:L.y+(y-L.y)*k}}
const PROX={C:[()=>pos('C'),Y.C,RZ.C,.3,.3,.1],F:[()=>pos('F'),Y.F-.1,RZ.F,.3,.9,.1],M:[()=>pos('M'),2.76,RZ.M,.4,.74,.2],
 cab:[()=>BX.x,BX.y,WALL+.3,1.2,1.4,.2],door:[()=>DX,1.4,WALL+.2,1.4,2.8,.2],hdl:[()=>LV.x+.2,LV.y-.1,WALL+.2,.8,.5,.2],clock:[()=>CK.x,CK.y,WALL+.15,2.5,2.5,.1],pl:[()=>0,7.05,WALL+.1,3,1.1,.1],trace:[()=>BURN.x,BURN.y,WALL+.05,.7,.95,.1],plinth:[()=>PX,.55,PZ,1,1.1,.75],man:[()=>PX+.12,2.15,PZ,1.25,2.35,.5],grip:[()=>PX+.62*QS/1.033,PH+.78*QS/1.033,PZ+.05,.75,1.0,.5]},boxes={};
for(const k in PROX){const p=PROX[k];boxes[k]=new THREE.Mesh(box(p[3],p[4],p[5]),GH)}
/* words on the wall */
{const t=canvasTex(1024,400,g=>{g.fillStyle='#d9ab5c';g.textAlign='center';g.font='700 84px "Shippori Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';g.fillText($L`ひとつでは鳴らぬ。`,512,110);g.font='700 66px "Shippori Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';g.fillText($L`重なる影は、`,512,220);g.fillText($L`ひとつの物になる`,512,310)});S.userData.words=mk(new THREE.PlaneGeometry(3,1.17),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.8,depthWrite:false}),0,7.05,WALL+.012,S,false)}
const place=()=>{for(const k in PROX){const p=PROX[k];boxes[k].position.set(p[0](),p[1],p[2]);boxes[k].updateMatrixWorld()}};
function pick(ray,list){place();let n=null,b=1e9;for(const k of list){const h=ray.intersectObject(boxes[k])[0];if(!h)continue;const d=k in RZ?h.distance*.2+Math.abs(h.point.x-pos(k))*4:h.distance;if(d<b){b=d;n=k}}return n}
const things=()=>q.man?[]:['C','F','M'];
/* did the finger land on the oboe's own body, rather than its stand? */
const BL=.68;function onBody(ray){const t=(RZ.F-ray.ray.origin.z)/ray.ray.direction.z,p=ray.ray.at(t,V(0,0,0)),x=p.x-pos('F'),y=p.y-Y.F,ux=Math.sin(aF),uy=-Math.cos(aF),u=Math.max(0,Math.min(BL,x*ux+y*uy));return Math.hypot(x-ux*u,y-uy*u)<.24}
const CAPS='<path d="M8 14c6-6 18-6 24 0l-3 9H11zM10 23h20c2 4-1 6-10 6s-12-2-10-6z"/>',LAMPS='<path d="M14 14h12l3 18H11zM15 14l5-7 5 7M20 7a2.5 2.5 0 1 1 .1 0"/>';const METS='<path d="M15 8h10l5 22H10zM13 30v4M27 30v4M20 26l5-14"/>';let sel=null;
function bag(){const l=[];if(q.lamp===1)l.push(['lamp',$L`火の消えたランプ`,LAMPS]);if(q.met===1)l.push(['met',$L`メトロノーム`,METS]);if(q.cap===1)l.push(['cap',$L`自分の帽子`,CAPS]);if(!l.some(i=>i[0]===sel))sel=null;K.items(l.map(([id,name,p])=>({id,name,on:id===sel,svg:'<svg viewBox="0 0 40 40" fill="none" stroke="#e9b765" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'})),id=>{sel=sel===id?null:id;click();if(sel)say(id==='met'?$L`古いメトロノーム。底に、足がふたつある。`:id==='cap'?$L`自分の帽子。長くかぶって、頭の形になじんでいる。`:$L`火の消えたランプ。持ち手の傷に、指がぴたりと合う。`);bag()})}
let lit=0,probe=0,moved=false,glint=0,shake=0,busyOf=[],tickA=0;
let foldT=1,foldN=1;function bodyTurn(a){aF=a;body.F.rotation.z=a;const f=foldOf(a);if((f>.5)!==(foldT>.5)&&K.playing&&!K.busy)K.sfx('tick',{r:f>.5?.8:1,v:.8});foldT=f;if(!K.playing||K.busy){foldN=f;shut(body.F,f)}}
function sync(){obj=null;hold=false;hang2=0;own=1;through=false;hdl.rotation.z=-REST;gait.value.set(0,0,0);if(K.cam.fov!==40&&K.playing)fov(40);busyOf=[];probe=0;moved=false;view.k=0;INK.opacity=0;keyG.visible=manG.visible=false;handG.visible=!!q.clk;handG.scale.z=1;spark.step(9);bloomS.material.opacity=0;manLight.intensity=0;for(const k in it){it[k].visible=true;it[k].scale.setScalar(1);shadowOf(it[k],true);wall[k].visible=false}
 lid.rotation.y=q.box?-2:0;face.rotation.y=q.clk?-2.1:0;lampIn.visible=!!q.clk&&q.lamp===0;metIn.visible=!q.met;body.M.visible=q.met>1;bodyTurn(q.aF);dim=1;lit=0;lamp.rotation.z=0;door.rotation.y=0;beyond.material.color.set('#000');you.visible=player.visible=false;
 manCap.visible=q.cap>1;manLamp.visible=q.lamp>1;manCap.position.set(0,0,0);if(q.man){for(const k in it)it[k].visible=false;stand()}bag()}
const MS=QS/1.033;function stand(){ms=MS;manG.position.set(PX,PH,PZ);manG.rotation.set(0,0,0);manG.scale.setScalar(MS);manG.visible=true;wM.opacity=1;wM.transparent=false;wM.needsUpdate=true}
/* the shadows let go of their things just as they lie, and gather */
const from={};
function lift(ks){busyOf=ks;INK.opacity=.97;for(const n of ks){const w=wallOf(n);from[n]={x:w.x,y:w.y,s:kOf(n)*body[n].scale.x,a:n==='F'?wrap(aF):0};wall[n].visible=true;shadowOf(it[n],false);lay(n,from[n],from[n],0)}}
function lay(n,a,b,e){const o=wall[n],q0=a.s+(b.s-a.s)*e;o.position.set(a.x+(b.x-a.x)*e,a.y+(b.y-a.y)*e,WALL+.46);o.scale.set(q0*(b.m||1),q0,.004);o.rotation.z=a.a+wrap(b.a-a.a)*e;if(n==='F')shut(o,foldOf(o.rotation.z))}
const gather=(d,to)=>anim(d,k=>{for(const n of busyOf)lay(n,from[n],to[n],ease(k))});
function release(){for(const n of busyOf){wall[n].visible=false;shadowOf(it[n],true)}busyOf=[]}
const glowAt=(x,y,z,s,k)=>{bloomS.position.set(x,y,z);bloomS.scale.setScalar(s);bloomS.material.opacity=k};

/* a key, but only where there is a lock */
async function makeKey(){K.busy=true;obj='key';K.sfx('shadow');lift(['C','F']);const s=.92,D=V(BX.x-.05,BX.y+.66,0);await gather(1,{C:{x:D.x,y:D.y,s:2.12*s,a:0},F:{x:D.x,y:D.y-.26*s,s:2.04*s,a:0}});await wait(.35);say($L`影に、形が返っていく。`);
 keyG.visible=true;keyG.rotation.set(0,0,0);keyG.position.set(D.x,D.y,WALL+.5);spark.at(D.x,D.y-.8*s,WALL+.6,.3,.8);await anim(2,k=>{const e=ease(k);INK.opacity=.97*(1-e);keyG.scale.set(s,s,s*(.02+.98*e));kM.emissiveIntensity=.55*Math.sin(k*Math.PI);glowAt(D.x,D.y-.8*s,WALL+.7,3.2,.5*Math.sin(k*Math.PI))});for(const n of busyOf)wall[n].visible=false;kM.emissiveIntensity=0;await wait(.7);
 const e1=.2,p=V(BX.x,BX.y-.33,WALL+.36+1.5*e1);await anim(1.5,k=>{const e=ease(k),z=s+(e1-s)*e;keyG.scale.setScalar(z);keyG.rotation.x=1.5708*e;keyG.position.set(D.x+(p.x-D.x)*e,D.y+(p.y-D.y)*e,WALL+.5+(p.z+.35-WALL-.5)*e)});await anim(.45,k=>keyG.position.z=p.z+.35-(.35+.26*e1)*ease(k));K.sfx('tick',{r:1.2});await wait(.25);await anim(.6,k=>keyG.rotation.y=1.5*ease(k));K.sfx('unlock');say($L`錠が、外れた。`);K.sfx('open',{t:.5,r:1.35,v:.6});await wait(.5);
 await anim(1.3,k=>{lid.rotation.y=-2*ease(k);keyG.visible=k<.12});spark.at(p.x,p.y,WALL+.6,.12,.12);keyG.visible=false;release();obj=null;q.box=1;K.reset();K.save();K.busy=false;}
/* the long hand */
async function setClock(){K.busy=true;const a0=wrap(aF),tgt=-1.78;K.sfx('shadow');lift(['F']);await gather(.9,{F:{x:CK.x,y:CK.y,s:1.62,a:tgt}});await wait(.4);say($L`影に、形が返っていく。`);spark.at(CK.x-.5,CK.y+.1,WALL+.45,.55,.12);handG.visible=true;await anim(1.8,k=>{INK.opacity=.97*(1-k);handG.scale.z=.05+.95*ease(k);hM.emissiveIntensity=1.4*Math.sin(k*Math.PI)});hM.emissiveIntensity=0;wall.F.visible=false;
 say($L`時計が、二時四十七分を打つ。まだ、来ていない時刻を。`);K.sfx('chime');await wait(4.6);for(let i=0;i<4;i++)K.sfx(i%2?'tock':'tick',{t:i*.5});await wait(2);K.sfx('open',{r:1.15,v:.8});release();q.clk=1;lampIn.visible=q.lamp===0;await anim(1.5,k=>face.rotation.y=-2.1*ease(k));say($L`文字盤の奥に、火の消えたランプがある。`);K.reset();K.save();K.busy=false;}
/* the bronze */
async function makeMan(){K.busy=true;obj='man';lift(['C','M','F']);K.sfx('dread',{v:.8});K.sfx('shadow',{t:1.7});await gather(1.2,TG);await wait(.5);castP.visible=true;await anim(1.1,k=>{castM.opacity=ease(k);INK.opacity=.97*(1-ease(Math.max(0,k*1.6-.6)))});await wait(.5);say($L`影に、形が返っていく。`);stand();manCap.visible=manLamp.visible=false;wM.opacity=0;wM.transparent=true;wM.needsUpdate=true;spark.at(PX,2.2,PZ,.45,1.1);
 await anim(3,k=>{const e=ease(k);castM.opacity=1-e;wM.opacity=Math.max(.01,e);wM.emissiveIntensity=.9*Math.sin(k*Math.PI);manG.scale.z=MS*(.06+.94*e)});wM.emissiveIntensity=0;wM.opacity=1;wM.transparent=false;wM.needsUpdate=true;castP.visible=false;for(const n of busyOf)wall[n].visible=false;busyOf=[];q.man=1;K.reset();K.save();await wait(.8);
 say($L`影をなくした楽器が、塵になって崩れる。`);for(const n in it)spark.at(pos(n),1.4,RZ[n],.2,1);await anim(1.8,k=>{for(const n in it)it[n].scale.set(1+k*.15,1-k*.98,1+k*.15)});for(const n in it)it[n].visible=false;await wait(.8);say($L`顔のない銅像が、立っている。手が、空いている。`);obj=null;K.busy=false}
/* close to his face, as if on tiptoe. one's own brim shows along the top of the view */
const close=async(on,d=1.5)=>{if(K.calm){view.k=0;return}if(on){view.p.set(PX+.2,PH+1.74*MS,PZ+1.5);view.l.set(PX+.02,PH+1.56*MS,PZ);if(q.cap<2)K.brim(1)}await anim(d,k=>view.k=on?ease(k):1-ease(k));if(!on){view.k=0;K.brim(0)}};
/* the lamp goes to the hand; then one looks him in the face, and the rest happens by itself */
async function give(){K.busy=true;sel=null;obj='man';q.lamp=2;bag();manLamp.visible=true;const y=.59;await anim(1.2,k=>manLamp.position.y=y-.5*(1-ease(k)));manLamp.position.y=y;K.sfx('unlock',{r:1.2,v:.6});say($L`指が、ランプの輪をにぎった。灯は、ともらない。`);K.reset();K.save();await wait(2.2);await dress()}
async function dress(){K.busy=true;sel=null;obj='man';await close(true,1.8);await wait(.4);const x=PX+.06,y=PH+1.69*MS,z=PZ+.2;K.sfx('glint');await anim(.8,k=>glowAt(x,y,z,.05+.13*Math.sin(k*Math.PI),1.25*Math.sin(k*Math.PI)));glowAt(x,y,z,.3,0);say($L`よく見ると、頭がつるつるだ。`);await wait(2.8);
  say($L`なんとなく、自分の帽子をかぶせてみる。`);await wait(1.2);K.brim(0);K.music('cap');K.sfx('cloth');await wait(1);q.cap=2;manCap.visible=true;await anim(1.1,k=>{const e=ease(k);manCap.position.set(0,.4*(1-e),.25*(1-e));manCap.rotation.z=.22*Math.sin(k*Math.PI)});manCap.position.set(0,0,0);K.sfx('thud');K.sfx('cloth',{v:.6});
  await anim(.8,k=>manCap.rotation.z=.07*Math.sin(k*Math.PI*3)*(1-k));manCap.rotation.z=0;say($L`よし。これでかっこよくなった。`);K.sfx('ding',{v:.5});K.sfx('ding',{t:.16,r:1.5,v:.45});K.sfx('ding',{t:.34,r:2,v:.4});K.reset();K.save();await wait(3.4);awaken()}
async function awaken(){obj='man';K.sfx('dread');const x=PX,z=PZ;if(!K.calm){view.p.set(x+.16,PH+1.6*MS,z+1.55);view.l.set(x+.03,PH+1.55*MS,z);const k0=view.k;await anim(k0>.9?.5:2,k=>view.k=k0+(1-k0)*ease(k))}say($L`夜警の姿が、そろった。顔だけが、ない。`);await wait(3.2);say($L`この立ち方を、知っている気がする。`);await wait(2.8);if(!K.calm)await anim(1.4,k=>view.k=1-ease(k));view.k=0;K.reset();K.busy=false}
/* the door opens to a watchman: here, to the shadow of one */
async function unlock(){through=true;K.busy=true;K.chrome(false);K.sfx('bolt');K.sfx('unlock',{t:.35});say($L`固かった取っ手が、下りきった。`);await wait(1.6);beyond.material.color.set('#33494f');K.sfx('open');await anim(2.2,k=>door.rotation.y=1.75*ease(k));say($L`扉が確かめていたのは、顔ではなく、影だった。`);await wait(3.2);
 K.sfx('puff');K.hush(1.6);say($L`手の中の灯が、消える。`);await anim(1.6,k=>own=1-ease(k));await wait(.8);lit=1;manLight.intensity=.01;spark.at(PX+.74,PH+.85,PZ+.2,.1,.12);K.sfx('ignite',{v:1.2});say($L`代わりに、銅像のランプがともった。`);await wait(3.4);say($L`渡したのではなく、返したような気がした。`);await wait(3.2);
 if(!K.calm){view.p.set(DX,1.62,WALL+.75);view.l.set(DX,1.5,WALL-1);let c=0;await anim(4,k=>{const e=ease(k);view.k=e;view.p.y=1.62+.03*Math.sin(k*24);fov(40+20*e);dim=1-.98*Math.max(0,(k-.65)/.35);beyond.material.color.set('#33494f').multiplyScalar(dim*dim);if(k*7>c){c++;K.step()}})}else await anim(1.5,k=>dim=1-.98*k);
 await wait(.8);q.done=1;K.busy=false;K.finish()}
const fov=v=>{K.cam.fov=v;K.cam.updateProjectionMatrix()};
/* looked at only after a finger lifts, so nothing ever happens by brushing past */
function judge(){const c=wallOf('C'),f=wallOf('F'),m=wallOf('M'),a=wrap(aF),hang=Math.abs(a)<.5;
 if(!q.box&&hang&&Math.abs(c.x-f.x)<.24&&c.y>f.y){const x=(c.x+f.x)/2-BX.x,y=f.y-BX.y;if(Math.abs(x)<.55&&y>-.35&&y<1.1){makeKey();return}if(Math.abs(x)<1.1&&K.has('box2')&&glint<=0){glint=1.6;K.sfx('unlock',{v:.35,r:1.3});say($L`箱の錠が、かすかに鳴った。`)}}
 if(!q.clk&&Math.hypot(f.x-CK.x,f.y-CK.y)<.85&&Math.abs(wrap(aF+1.78))<.24){setClock();return}
 if(q.met>1&&q.box){const near=(p,n,x,y)=>Math.abs(p.x-TG[n].x)<x&&Math.abs(p.y-TG[n].y)<y,H=near(c,'C',.58,.7),B=near(m,'M',.68,.85),A=near(f,'F',.68,.75),arm=Math.abs(wrap(aF-TG.F.a))<.62;if(H&&B&&A&&arm){if(q.clk&&q.lamp){makeMan();return}K.sfx('boom',{v:.5});say(q.clk?$L`影が人の形に近づいて、ほどけた。何かを、忘れている。`:$L`影が人の形に近づいて、ほどけた。まだ、その時刻ではない。`)}else if(H&&B&&A)say($L`台座の上に、誰かの影が立った。手が、焼け跡に届いていない。`);}}




/* ---------- hooks for the page ---------- */
const VOICE={C:()=>K.sfx('gong'),F:()=>{K.sfx('open',{at:.25,d:.5,r:1.5,v:.5})},M:()=>[0,.6].forEach((t,i)=>K.sfx(i?'tock':'tick',{t,r:1.15,v:1.3}))};
let what=null;
return{view,man:manG,gait,wM,manCap,manLamp,manLight,manHalo,scene:S,it,boxes,place,q:()=>q,get form(){return obj||''},carry:()=>sel,setA:bodyTurn,
 /* the room as it was on the round, earlier tonight */
 film(on){q={...NEW,met:on?2:0};sync();if(on)lk.onTex(()=>{lk.surround(S);S.environmentIntensity=.34})},
 start(o){q={...NEW,...(o&&o.v>=4&&o.v<6?{box:o.box,met:o.met?2:0,clk:o.clk,aF:o.clk?0:Math.PI}:{}),...(o&&o.v>5?{...o,v:7,met:o.v===6&&o.met?2:o.met}:{})};if(q.done||o&&o.done)q={...NEW};T.set(...HOME);L.copy(T);LM.copy(T);learn('list2');learn('code');sync();sel=null;K.pocket(true);bag();lk.onTex(()=>{lk.surround(S);S.environmentIntensity=.34});say(q.box||q.clk?$L`楽器の間。影は、まだそこにいる。`:$L`楽器の間へ戻ってきた。さっきまで、異状のなかった部屋だ。`)},
 data:()=>({...q,aF}),
 grab(r){what=!q.man&&onBody(r)?'turn':null;return what},
 drag(k,dx,scale,dy=0,e){moved=true;if(k==='turn'){const v=V(pos('F'),Y.F,RZ.F).project(K.cam),b=K.canvas.getBoundingClientRect(),cx=(v.x+1)/2*b.width+b.left,cy=(1-v.y)/2*b.height+b.top,A=(x,y)=>Math.atan2(x-cx,y-cy);bodyTurn(aF+wrap(A(e.clientX,e.clientY)-A(e.clientX-dx,e.clientY-dy)));const n=Math.round(aF/(Math.PI/6)),f=wallOf('F');if(n!==tickA){tickA=n;if(!q.clk&&Math.hypot(f.x-CK.x,f.y-CK.y)<.85)K.sfx('tick',{r:1.1,gap:.05})}}},
 key(d){moved=true;bodyTurn(aF+d*.08);probe=1.4},
 hint:()=>HINTS[need()],
 tap(r){const n=q.man&&manG.visible&&pick(r,['man','grip'])||(!q.man&&(pick(r,['M'])||(onBody(r)?'F':pick(r,things()))))||pick(r,Object.keys(PROX).filter(k=>!(k in RZ)&&k!=='man'&&k!=='grip'));if(!n)return;
  if(n==='man'||n==='grip'){if(q.lamp<2)give();else if(q.cap<2)dress();else{click();say($L`自分の帽子なのに、よく似合っている。`)}return}
  if(sel){sel=null;bag()}
  if(n==='M'&&q.met<2){if(q.met===1){q.met=2;sel=null;bag();body.M.visible=true;shadowOf(it.M,true);K.sfx('bolt',{r:1.3,v:.5});VOICE.M();say($L`足が、穴にぴたりと収まった。`);K.reset();K.save();probe=1.4;moved=true}else{click();say($L`何も載っていない台。針金の枠が、いない誰かの肩の形をしている。`)}return}
  if(n in RZ){VOICE[n]();say({C:$L`シンバル。まん丸な影が落ちている。`,F:$L`壊れたオーボエ。根元の留め具がゆるみ、本体が首を振る。`,M:$L`古いメトロノーム。振り子は、止まっている。`}[n]);return}
  click();
  if(n==='cab'){if(!q.box){learn('box2');shake=.5;K.sfx('rattle',{r:1.2,v:.8});say($L`鍵がかかっている。鍵は、この部屋のどこにもない。`)}else if(!q.met){q.met=1;metIn.visible=false;bag();K.sfx('tick');say($L`古いメトロノームを取り出した。底に、足がふたつある。`);K.reset();learn('man');K.save();K.busy=true;anim(2.8,()=>{}).then(()=>{K.busy=false;K.sfx('cloth',{v:.5,r:1.6});say($L`箱の底に、紙が一枚残っていた。`);book('man')})}else say($L`空の箱。底に、名札をはがした跡がある。`)}
  else if(n==='door'){learn('door2');K.sfx('rattle');say($L`「夜警のほか、開けるべからず」。あなたは夜警だ。それなのに、扉は動かない。`)}
  else if(n==='hdl')say($L`扉につながった取っ手。固くて、手では下りない。`)
  else if(n==='pl'){learn('plaque2');say($L`「ひとつでは鳴らぬ。重なる影は、ひとつの物になる」`)}
  else if(n==='plinth'){say(q.man?$L`台座の銘板は、削られて読めない。`:$L`空の台座。足もとに、何かを留めていた金具が残っている。銘板は、削られて読めない。`)}
  else if(n==='trace'){learn('trace');say($L`壁紙が、ランプの形を残して焦げている。長いあいだ、誰かがここで灯を提げていた。`)}
  else if(n==='clock'){if(q.clk&&q.lamp===0){learn('dead');q.lamp=1;lampIn.visible=false;bag();K.save();say($L`火の消えたランプだ。傷の位置まで、自分の物と同じだ。`);}else if(q.clk)say($L`開いた文字盤の奥は、からっぽの闇だ。`);else{learn('clock');const f=wallOf('F');say(Math.hypot(f.x-CK.x,f.y-CK.y)<.85&&Math.abs(wrap(aF-Math.PI))<.3?$L`長い針が、ない。影だけが、十二時を指している。`:$L`長い針が、ない。短い針は、三の少し手前を差している。`)}}},
 notice(){probe=1.4;if(what==='turn'&&Math.abs(wrap(aF))<.4)bodyTurn(0);if(moved!==false)moved=true},
 update(dt,t){if(T.z<1.7&&K.playing&&!K.busy){T.z=1.7;K.slide()}LM.lerp(T,1-Math.exp(-dt*18));L.lerp(T,1-Math.exp(-dt*6));
  if(probe>0&&!K.drag){probe-=dt;if(!K.busy&&K.playing&&!obj&&moved&&L.distanceTo(T)<.03){probe=0;judge()}}
  glint=Math.max(0,glint-dt);shake=Math.max(0,shake-dt);if(!q.box&&!K.busy)lid.rotation.y=shake>0?-.03*Math.abs(Math.sin(shake*42)):0;if(!obj)glint>0?glowAt(BX.x,BX.y-.33,WALL+.5,.8,.55*Math.sin(glint/1.6*Math.PI)):bloomS.material.opacity=0;
  {const on=lampIn.visible&&q.clk&&face.rotation.y<-1?1:0;capLight.intensity+=(3.2*on*dim-capLight.intensity)*Math.min(1,dt*3);capGlow.material.opacity=.05*capLight.intensity*(1+.25*Math.sin(t*2.1))}
  if(Math.abs(foldT-foldN)>.001){foldN+=(foldT-foldN)*Math.min(1,dt*14);shut(body.F,foldN)}
  /* the shadow lamp comes to rest on the handle, and takes it down with it */
  if(q.man&&q.cap>1&&q.lamp>1&&K.playing&&!K.busy&&!through){const p=lampFoot(),dx=p.x-LV.x,top=hdl.position.y+.05;if(!hold){if(Math.abs(dx)<.25&&Math.abs(p.y-top)<.17&&hang2<.05){hold=true;K.sfx('bolt',{r:1.4,v:.4});say($L`影のランプが、取っ手に載った。`)}}else if(Math.abs(dx)>.42||p.y>top+.2)hold=false;
   const want=hold?Math.max(0,Math.min(1,(top-p.y)/.16)):0;if(hold&&want>hang2+.06&&Math.floor(want*8)>Math.floor(hang2*8))K.scrape();hang2+=(want-hang2)*Math.min(1,dt*(hold?14:5));hdl.rotation.z=-REST+.5*hang2;if(hang2>.93)unlock()}
  spark.step(dt);if(lit&&manG.visible)manLight.intensity=2.6*ms*dim*(.94+.06*Math.sin(t*9.7));manHalo.material.opacity=manLight.intensity>0&&manLamp.visible?.55*dim:0;
  hemi.intensity=.32*dim;S.userData.words.material.opacity=.7*dim;S.environmentIntensity=.34*dim;bounce.intensity=2*dim;bounce.position.set(L.x*.5,L.y*.4+2.2,WALL+.9);
  const fl=K.calm?1:1+.03*Math.sin(t*11)+.025*Math.sin(t*17.3);lamp.position.copy(LM);halo.position.copy(LM);lamp.visible=halo.visible=view.k<.35&&own>.05;if(flame)flame.scale.y=.06*fl;spot.position.copy(L);halo.material.opacity=.6*dim*own;if(flame)flame.visible=dim>.1&&own>.3;fill.intensity=.5*dim;spot.intensity=31*fl*dim*(.22+.78*own)*(1-.05*(q.box+q.clk+lit*2));spot.target.position.set(L.x*.55,L.y*.35+2.35,WALL);fill.position.set(L.x,L.y,L.z+.35)}}}
