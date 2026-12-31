/* Room five: whoever holds the lamp has no shadow to be seen, and is always behind you. Here one can turn round.
   Two walls, and two lights once a shutter is open: the lamp behind the viewer, and the moon through the window of the wall they have their back to.
   One thing then has two shadows. Whoever holds the lamp has only the moon's. K = helpers shared by index.html */
export default function room5(K){
const lk=K.lk;
const {THREE,V,M,canvasTex,shaft,limb,lathe,box,cyl,tone,bell,click,anim,ease,say,book,learn,T,L,LM,WALL,solidGH:GH,brass,stone,dark,wood,rnd}=K;
const S=new THREE.Scene();S.background=new THREE.Color('#06070b');S.fog=new THREE.Fog('#06070b',13,30);S.environment=K.env;S.environmentIntensity=.34;
const mk=(g,m,x=0,y=0,z=0,p=S,c=true)=>K.add(g,m,x,y,z,p,c),wait=t=>anim(t,()=>{});
/* a b: how far the left and right shutters are pushed back. two: both catches are in. met: the other shadow has been noticed. side: 0 the way in, 1 the wall behind */
const NEW={v:2,a:0,b:0,two:0,met:0,done:0,side:1,x:.1,z:.1};let q={...NEW};
const L0=V(0,1.2,3),kz=z=>(L0.z-WALL)/(L0.z-z),shx=(x,z)=>L0.x+(x-L0.x)*kz(z),shy=(y,z)=>L0.y+(y-L0.y)*kz(z);

/* ---------- both walls ---------- */
mk(new THREE.PlaneGeometry(30,16),lk.polished(lk.plain(lk.surf('floor',[30/2.1,16/2.1]),.7,'#b9b4b4')),0,0,4,S,false).rotation.x=-Math.PI/2;S.userData.floor=S.children[S.children.length-1];
mk(new THREE.PlaneGeometry(30,16),lk.plain(lk.surf('wall',[30/3.1,16/3.1]),1.1,'#7f8c97'),0,8,WALL,S,false);
mk(box(30,.32,.12),stone,0,.16,WALL+.06);mk(box(30,.06,.18),stone,0,.35,WALL+.08);mk(box(30,.12,.18),stone,0,8.35,WALL+.09);mk(box(30,.5,.4),stone,0,8.7,WALL+.2);
for(const s of[-1,1]){mk(box(.4,8.4,.34),stone,s*2.95,4.2,WALL+.17);mk(box(.24,7.6,.08),stone,s*2.95,4.3,WALL+.37)}
{const sh=(w,h,x,y,f)=>{const p=lk.shade(w,h,f);p.position.set(x,y,WALL+.007);S.add(p)};sh(30,2,0,1,(u,v)=>.55*Math.max(0,v)**2.2);sh(30,1.7,0,7.5,(u,v)=>.7*Math.max(0,-v)**2);for(const x of[-1,1])sh(2,9,x*2.9,4.4,(u,v)=>.6*(1-Math.min(1,Math.abs(u)))**1.5);const e=lk.shade(30,2.2,(u,v)=>.6*Math.max(0,-v)**2);e.rotation.x=-Math.PI/2;e.position.set(0,.0045,WALL+1.1);S.add(e)}
const front=new THREE.Group(),back=new THREE.Group();S.add(front,back);

/* the way in: a double door, a long bolt across it, higher than a hand can go */
const DX=.62,DW=.95,DH=3.0,beyond=new THREE.Group();beyond.visible=false;beyond.material={emissiveIntensity:0};front.add(beyond);
/* outside: drawn after the wall, over a patch where the depth has been set back to the horizon */
{const g=beyond,hole=new THREE.Mesh(new THREE.PlaneGeometry(DW*2,DH),new THREE.ShaderMaterial({colorWrite:false,depthFunc:THREE.AlwaysDepth,vertexShader:'void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=vec4(p.xy,p.w*.99999,p.w);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'}));hole.position.set(DX,DH/2,WALL+.178);hole.renderOrder=-2;g.add(hole);
 const sky=mk(new THREE.PlaneGeometry(26,15),new THREE.MeshBasicMaterial({toneMapped:false,fog:false,map:canvasTex(1024,600,(c,w,h)=>{const s=c.createLinearGradient(0,0,0,h);s.addColorStop(0,'#0a1230');s.addColorStop(.75,'#2c4178');s.addColorStop(1,'#5a6f9e');c.fillStyle=s;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<170;i++){c.globalAlpha=.25+.75*rnd();const r=1+rnd()*1.4;c.fillRect(rnd()*w,rnd()*h*.7,r,r)}c.globalAlpha=1})}),DX,6,-19,g,false);
 const pave=stone.clone();pave.color.setRGB(.62,.6,.6);const lawn=M('#2c3a2c',1);mk(new THREE.PlaneGeometry(26,17),lawn,DX,.004,-11,g,false).rotation.x=-Math.PI/2;mk(new THREE.PlaneGeometry(2.6,5.6),pave,DX,.012,WALL+.1-2.8,g,false).rotation.x=-Math.PI/2;for(let i=1;i<5;i++)mk(box(2.6,.012,.03),dark,DX,.014,WALL-i*1.15,g,false);
 const old=lk.wall.clone();old.color.setRGB(.95,1.0,1.08);{const G=new THREE.PlaneGeometry(16,1.75),u=G.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*16/14,u.getY(i)*1.75/9);mk(G,old,DX,.875,-8,g,false)}const cope=stone.clone();cope.color.setRGB(.5,.5,.52);mk(box(16,.1,.34),cope,DX,1.78,-8.05,g,false);for(const X of[-2.15,2.15]){mk(box(.46,2.15,.46),cope,DX+X,1.07,-7.95,g,false);mk(box(.6,.1,.6),cope,DX+X,2.17,-7.95,g,false);mk(new THREE.SphereGeometry(.2,24,18),cope,DX+X,2.4,-7.95,g,false)}
 const tree=M('#0c1420',1);for(const[X,Z,h]of[[-2.6,-13.2,4.6],[-1.2,-14.2,3.7],[2.7,-13.4,5.1],[4.2,-14.4,4.0],[1.2,-15.4,3.1]])mk(lathe([[0,0],[.5,.5],[.62,1.4],[.45,h*.62],[.18,h*.88],[0,h]],20),tree,DX+X,.2,Z,g,false);
 g.traverse(o=>{if(o.isMesh&&o!==hole)o.renderOrder=-1});sky.renderOrder=-1.5;
 for(const[w,h,X,y]of[[9,9,DX-DW-4.5,4.5],[9,9,DX+DW+4.5,4.5],[DW*2+.1,7,DX,DH+3.5]])mk(box(w,h,.04),GH,X,y,WALL-.1,g)}
const behindDoor=()=>{const o=new THREE.Box3(),d=new THREE.Box3(V(DX-DW,.02,WALL-1),V(DX+DW,DH-.02,WALL+.177));S.updateMatrixWorld(true);S.traverse(m=>{if(!m.isMesh||m.material===GH)return;for(let p=m;p;p=p.parent)if(p===beyond||p===back||leaf.includes(p))return;o.setFromObject(m);if(o.intersectsBox(d)&&o.max.z<WALL+.2)m.renderOrder=-3})};
for(const s of[-1,1])mk(box(.24,DH+.1,.3),stone,DX+s*(DW+.12),DH/2,WALL+.15,front);mk(box(DW*2+.7,.26,.36),stone,DX,DH+.13,WALL+.18,front);mk(box(DW*2+.9,.08,.44),stone,DX,DH+.3,WALL+.2,front);
const leaf=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(DX+s*DW,0,WALL+.24);front.add(g);mk(box(DW-.01,DH,.08),wood,-s*DW/2,DH/2,0,g);for(const[y,h]of[[.75,1.1],[2.05,1.2]]){mk(box(DW-.26,h,.03),dark,-s*DW/2,y,.04,g);mk(box(DW-.4,h-.14,.03),wood,-s*DW/2,y,.05,g)}return g});
/* an upright bolt: it wants pushing up */
const BY=1.30,UP=.42,BX=DX-.14,bolt=new THREE.Group();bolt.position.set(BX,BY,WALL+.38);front.add(bolt);mk(cyl(.034,.034,.95,20),brass,0,.42,0,bolt);{const h=mk(new THREE.TorusGeometry(.1,.024,12,36),brass,0,0,.03,bolt)}mk(new THREE.SphereGeometry(.045,16,12),brass,0,.9,0,bolt);
for(const y of[.32,.95,1.4]){const g=leaf[0];mk(box(.16,.08,.12),brass,BX-g.position.x,BY+y,.1,g)}
/* two rings to pull down, one high, one low. each is chained to a bar that runs through the upright bolt */
const CA=V(-1.62,3.0,WALL),CB=V(-1.5,1.56,WALL),PULL=.3,ringM=()=>{const m=brass.clone();m.emissive=new THREE.Color('#ffb050');m.emissiveIntensity=0;return m};
const JX=DX-DW,catches=[[CA,BY+.62],[CB,BY+.2]].map(([c,by],i)=>{mk(box(.3,.86,.05),dark,c.x,c.y-.04,WALL+.03,front);for(const s of[-1,1])mk(box(.02,.74,.03),brass,c.x+s*.1,c.y-.06,WALL+.065,front);
 const g=new THREE.Group();g.position.set(c.x,c.y,WALL+.13);front.add(g);const m=ringM();mk(new THREE.TorusGeometry(.17,.03,16,52),m,0,0,.02,g);mk(box(.09,.09,.06),m,0,.19,0,g);
 /* over a wheel at the top, along the wall, to the jamb */
 const W=V(c.x+.07,c.y+.46,WALL+.1);mk(cyl(.07,.07,.05,28),brass,W.x,W.y,W.z,front).rotation.x=Math.PI/2;const rope=mk(cyl(.011,.011,1,10),brass,c.x,0,WALL+.12,front);
 const top=W.y+.07,pts=i?[[W.x,top,WALL+.1],[JX-.5,top,WALL+.1],[JX-.34,by+.02,WALL+.12],[JX-.2,by,WALL+.3]]:[[W.x,top,WALL+.1],[JX-.42,top-.02,WALL+.1],[JX-.26,by+.3,WALL+.12],[JX-.2,by,WALL+.3]];mk(limb(pts,.011,.011,40),brass,0,0,0,front);
 /* the bar and its housing on the jamb */
 mk(box(.26,.17,.16),dark,JX-.12,by,WALL+.36,front);const bar=new THREE.Group();bar.position.set(JX,by,WALL+.38);front.add(bar);const LN=BX-JX+.1;const bm=ringM();mk(cyl(.03,.03,LN,18),bm,LN/2,0,.0,bar).rotation.z=Math.PI/2;mk(new THREE.SphereGeometry(.042,16,12),bm,LN,0,0,bar);
 return{c,g,m,bm,W,rope,bar,LN,k:0,on:false,near:0}});
const rings=dt=>{for(const c of catches){const y=c.c.y-PULL*c.k+.02*c.near*Math.sin(perf*17),x=c.c.x+.02*c.near*Math.sin(perf*13);c.g.position.set(x,y,WALL+.13);c.g.rotation.z=.12*c.near*Math.sin(perf*11);const a=y+.2,b=c.W.y;c.rope.scale.y=Math.max(.02,b-a);c.rope.position.y=(a+b)/2;c.m.emissiveIntensity=.38*c.k;c.bm.emissiveIntensity=.22*c.k;c.bar.children[0].scale.y=1-.86*c.k;c.bar.children[0].position.x=c.LN/2*(1-.86*c.k);c.bar.children[1].position.x=c.LN*(1-.86*c.k)}};let perf=0;
/* the hat stand: no hat on it any more */
const st=new THREE.Group();S.add(st);const HX=.27,HY=1.86;
mk(lathe([[0,0],[.05,.0],[.05,.05],[.03,.1],[.026,1.7],[.04,1.74],[.02,1.8],[.03,1.84],[0,1.9]],24),wood,0,.05,0,st);for(let i=0;i<3;i++){const a=i*2.094+.5;mk(limb([[0,.22,0],[Math.cos(a)*.14,.16,Math.sin(a)*.14],[Math.cos(a)*.25,.02,Math.sin(a)*.25]],.024,.02),wood,0,0,0,st)}
/* one arm is bent over like a finger */
mk(limb([[0,1.62,0],[.12,1.78,0],[.2,1.9,0],[.27,1.93,0],[.32,1.88,0],[.315,1.79,0]],.02,.013,30),wood,0,0,0,st);mk(new THREE.SphereGeometry(.024,14,10),brass,.315,1.78,0,st);mk(limb([[0,1.62,0],[-.1,1.7,.02],[-.17,1.78,.02]],.018,.013),wood,0,0,0,st);const stPool=lk.pool(.7,.7,0,0,.7);S.add(stPool);

/* behind: a window, shut */
const WY=3.55,WW=2.6,win=mk(new THREE.PlaneGeometry(2.6,2.3),new THREE.MeshBasicMaterial({toneMapped:false,fog:false,map:canvasTex(512,768,(c,w,h)=>{const s=c.createLinearGradient(0,0,0,h);s.addColorStop(0,'#16265c');s.addColorStop(1,'#7f9ce0');c.fillStyle=s;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<90;i++){c.globalAlpha=rnd();c.fillRect(rnd()*w,rnd()*h,2,2)}c.globalAlpha=1;const m=c.createRadialGradient(330,250,20,330,250,170);m.addColorStop(0,'rgba(240,246,255,.9)');m.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=m;c.fillRect(0,0,w,h);c.fillStyle='#fbfaf0';c.beginPath();c.arc(330,250,58,0,7);c.fill()})}),0,WY,WALL+.02,back,false);
for(const s of[-1,1])mk(box(.18,2.6,.24),stone,s*1.4,WY,WALL+.12,back);for(const s of[-1,1])mk(box(3.1,.18,.3),stone,0,WY+s*1.24,WALL+.15,back);for(const x of[-.65,0,.65])mk(box(.04,2.3,.05),dark,x,WY,WALL+.05,back,false);for(const y of[-.4,.4])mk(box(2.6,.04,.05),dark,0,WY+y,WALL+.05,back,false);
for(const s of[-1,1])mk(box(5.4,.05,.06),brass,0,WY+s*1.12,WALL+.3,back);
const shut=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.66,WY,WALL+.32);back.add(g);mk(box(1.3,2.3,.05),wood,0,0,0,g);for(let i=0;i<12;i++){const b=mk(box(1.1,.13,.03),dark,0,-1.0+i*.182,.035,g);b.rotation.x=.35}mk(new THREE.TorusGeometry(.07,.016,10,30),brass,-s*.52,-.2,.07,g);return g});
/* marks scratched by everybody who got this far */
mk(new THREE.PlaneGeometry(3.6,1.5),new THREE.MeshStandardMaterial({map:canvasTex(1024,426,(g,w,h)=>{g.strokeStyle='rgba(225,215,200,.75)';g.lineCap='round';for(let r=0;r<4;r++)for(let i=0;i<13;i++){const x=50+i*74+rnd()*6,y=45+r*98;if(r===3&&i>8)break;for(let k=0;k<4;k++){g.lineWidth=2+rnd()*2;g.beginPath();g.moveTo(x+k*12,y+rnd()*8);g.lineTo(x+k*12+rnd()*6-3,y+58+rnd()*8);g.stroke()}if(!(r===3&&i===8)){g.beginPath();g.moveTo(x-8,y+50);g.lineTo(x+46,y+12);g.stroke()}}}),transparent:true,roughness:.9,depthWrite:false}),0,1.35,WALL+.012,back,false);
const beam=mk(new THREE.PlaneGeometry(2.2,5.5),new THREE.MeshBasicMaterial({map:shaft(12,52,.55,0,.55),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),0,2.1,WALL+.9,back,false);beam.rotation.x=-.25;

/* ---------- the one behind you: cap, lamp, and a hand that does what your finger does ---------- */
const he=K.people('guard',true);he.children[0].children[1].visible=false;S.add(he);const HZ=-.6,HS=1.0,SH=1.31*HS,ARM=.62*HS;he.scale.setScalar(HS);
const MO=V(0,2.6,10),mk_=z=>(MO.z-WALL)/(MO.z-z),mhx=(x,z)=>MO.x+(x-MO.x)*mk_(z),mhy=(y,z)=>MO.y+(y-MO.y)*mk_(z);
const lan=K.lamp.clone(true);lan.traverse(o=>{if(o.isMesh){o.material=GH;o.castShadow=true}});S.add(lan);
/* the lamp cannot throw the shadow of the one who carries it: in its own shadow map he is left out */
{const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});d.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec3 c=-(transpose(mat3(viewMatrix))*viewMatrix[3].xyz);if(c.z<6.)gl_Position=vec4(2.,2.,2.,1.);}')};for(const g of[he,lan])g.traverse(o=>{if(o.isMesh)o.customDepthMaterial=d})}
let meN=false,puppet=null,barsOut=false;const hand=V(1.25,1.0,0),aim=V(1.25,1.0,0);let grip=false,slid=0,moves=0,stuckUp=false;

/* ---------- light ---------- */
const spot=new THREE.SpotLight('#ffc68a',28,26,1.2,.5,.95);spot.castShadow=true;spot.shadow.mapSize.copy(K.spot.shadow.mapSize);spot.shadow.camera.near=.25;spot.shadow.camera.far=20;spot.shadow.bias=-.0006;spot.shadow.normalBias=.012;spot.shadow.radius=2.2;S.add(spot,spot.target);
const fill=new THREE.PointLight('#ffb070',1.2,9,1.6);fill.position.set(0,2.6,4);const hemi=new THREE.HemisphereLight('#8a94b8','#12121a',.42),bounce=new THREE.PointLight('#a8937c',1.8,9,1.8),moon=new THREE.SpotLight('#a9bcff',0,0,.42,.35,0);bounce.position.set(0,3.2,WALL+1);moon.castShadow=true;moon.shadow.mapSize.copy(K.spot.shadow.mapSize);moon.shadow.camera.near=6;moon.shadow.camera.far=22;moon.shadow.bias=-.0008;moon.shadow.normalBias=.012;moon.shadow.radius=1.6;S.add(fill,hemi,bounce,moon,moon.target);let dim=1;
const spark=(()=>{const n=70,p=new Float32Array(n*3),v=[],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:K.halo.material.map,color:'#ffc676',size:.075,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.frustumCulled=false;S.add(m);let life=0;
 return{at(x,y,z,w,h){life=1;for(let i=0;i<n;i++){p[i*3]=x+(Math.random()-.5)*2*w;p[i*3+1]=y+(Math.random()-.5)*2*h;p[i*3+2]=z;v[i]=[(Math.random()-.5)*.7,(Math.random()-.15)*.8,Math.random()*.9]}},step(dt){if(life<=0)return;life-=dt/1.7;for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]+=v[i][k]*dt;g.attributes.position.needsUpdate=true;m.material.opacity=Math.max(0,life)}}})();


/* ---------- turning round ---------- */
const view={p:V(),l:V(),k:0};let swipe=0,spun=false,turning=false,heard={},turned=0,intro=0,both=0;const gap=()=>q.a+q.b,opn=()=>Math.min(1,gap()/.5);const once=(k,t)=>{if(!heard[k]&&K.playing){heard[k]=1;say(t);return true}};
const show=()=>{front.visible=!q.side;back.visible=!!q.side;st.visible=stPool.visible=!q.side;he.visible=lan.visible=!q.side&&opn()>.2};
async function turn(d){if(turning)return;turning=true;K.busy=true;K.reset();K.step(.8);const c=K.cam;view.p.copy(c.position);const y=view.p.y;view.l.set(0,y,WALL);view.k=1;const W=13;
 await anim(K.calm?.05:.55,k=>{view.l.x=d*W*k*k;dim=1-.75*k});q.side=1-q.side;show();K.step(.8);await anim(K.calm?.05:.7,k=>{const e=1-(1-k)**2;view.l.x=-d*W*(1-e);dim=.25+.75*k});view.k=0;dim=1;turned++;K.save();turning=false;K.busy=false;after()}
function after(){if(q.side){if(gap()<.05)once('b0',$L`後ろの壁。鎧戸の隙間から、青い光がもれている。`)}
 else if(opn()>.2){if(!heard.two){heard.two=1;K.sfx('dread',{v:.7});say($L`月明かりが差して、帽子掛けの影が、ふたつになった。`);if(!q.met){q.met=1;K.save();learn('him');setTimeout(()=>{if(K.playing&&!q.side&&!K.busy)say($L`……影が、もうひとつ多い。月を背にした、自分の影だ。`)},4200)}}}}

/* ---------- examining ---------- */
const need=()=>q.two?'hand':opn()<.2?'shut':'two';
const HINTS={shut:[$L`輪は、ふたつ。同時に引かないと、横棒は戻ってしまう。`,$L`帽子掛けの影は、ひとつしかない。灯が、もうひとつあれば。`,$L`何もない所を横になぞると、振り返る。後ろの窓の鎧戸を、横へ引いて開ける。`],
two:[$L`灯がふたつあると、影もふたつできる。`,$L`帽子掛けを手前へ引くと、灯の影は高く伸びる。月の影は、窓の開いた場所で横に動く。`,$L`灯の影の先を、上の輪へ。月の影の先を、下の輪へ。月の影が右へずれるなら、鎧戸は左の一枚だけを開ける。`],
hand:[$L`扉には、まっすぐ上げるかんぬきが、ひとつ残っている。`,$L`あなたの手は、扉をすり抜ける。……影の手なら、触れられる。`,$L`影の手を、かんぬきの輪へ。掛かったら、頭の上まで上げる。`]};
Object.assign(K.clues,{list5:[$L`展示目録（五枚目）`,$L`灯の間　全一点\n\n一　灯\n\n（夜警はここから入り、一周して、ここへ戻る）`,''],
marks5:[$L`後ろの壁の傷`,$L`五本ずつ、線が引いてある。\n見回りの数だ。\n\n最後の一本は、まだ新しい。\n引いた覚えが、指に残っている。`,''],
him:[$L`自分の影`,$L`後ろの窓から差す月が、映している。\n\n帽子はない。灯を提げている。\n自分が動くと、同じように動く。`,'']});
const boxes={},PROX={me:[()=>mhx(he.position.x,HZ),()=>.95,()=>WALL+.06,.8,1.7,.05,0],stand:[()=>q.x+.08,()=>1.05,()=>q.z,.75,2.0,.4,0],ca:[()=>CA.x,()=>CA.y,()=>WALL+.15,.7,.7,.2,0],cb:[()=>CB.x,()=>CB.y,()=>WALL+.15,.7,.7,.2,0],door:[()=>DX,()=>1.4,()=>WALL+.25,2.0,2.6,.2,0],bolt:[()=>BX,()=>BY+.2,()=>WALL+.4,.5,1.2,.2,0],marks:[()=>0,()=>1.35,()=>WALL+.1,3.6,1.3,.1,1],sl:[()=>shut[0].position.x,()=>WY,()=>WALL+.4,1.3,2.4,.1,1],sr:[()=>shut[1].position.x,()=>WY,()=>WALL+.4,1.3,2.4,.1,1],window:[()=>0,()=>WY,()=>WALL+.1,2.6,2.4,.05,1]};
for(const k in PROX){const p=PROX[k];boxes[k]=new THREE.Mesh(box(p[3],p[4],p[5]),GH)}
const place=()=>{for(const k in PROX){const p=PROX[k];boxes[k].position.set(p[0](),p[1](),p[2]());boxes[k].updateMatrixWorld()}};
function pick(ray,list){place();let n=null,b=1e9;for(const k of list){if(PROX[k][6]!==q.side)continue;const h=ray.intersectObject(boxes[k])[0];if(h&&h.distance<b){b=h.distance;n=k}}return n}
const fov=v=>{if(K.cam.fov!==v){K.cam.fov=v;K.cam.updateProjectionMatrix()}};
function sync(){for(const[i]of[0,1].entries())leaf[i].rotation.y=0;front.add(bolt);bolt.rotation.set(0,0,0);bolt.visible=true;bolt.position.set(BX,BY,WALL+.38);beyond.visible=false;beyond.material.emissiveIntensity=.05;view.k=0;dim=1;heard={};swipe=0;grip=false;slid=0;moves=0;stuckUp=false;puppet=null;both=0;hand.set(1.25,1.0,0);aim.copy(hand);turning=false;for(const c of catches){c.k=q.two?1:0;c.on=!!q.two}fov(40);show()}

/* ---------- events ---------- */
async function held(){K.busy=true;q.two=1;K.sfx('unlock');K.sfx('bolt',{t:.15,r:.9});K.reset();K.save();say($L`輪がふたつ、同時に下りた。横棒が、二本とも抜けた。`);await wait(3);say($L`あとは、かんぬきを上げるだけだ。影の手なら、届く。`);await wait(1);K.busy=false}
async function out(){K.busy=true;stuckUp=true;K.chrome(false);K.hush(2.5);K.sfx('bolt');say($L`かんぬきが、外れた。`);{const x0=he.position.x,a0=-he.arms[1].rotation.z;puppet={x:x0,a:a0};await anim(1.2,k=>puppet.a=a0+(.12-a0)*ease(k))}await wait(.5);beyond.visible=true;leaf[0].attach(bolt);K.sfx('open',{r:.8});await anim(2.6,k=>{leaf[0].rotation.y=-1.75*ease(k);leaf[1].rotation.y=1.75*ease(k)});say($L`扉が開いた。外だ。`);await wait(3);
 say($L`月が、自分の影を外へ伸ばしている。`);const px=puppet.x;if(!K.calm){view.p.set(DX,1.7,1.5);view.l.set(DX-.05,1.05,-8);let c=0;await anim(4.2,k=>{const e=ease(k);view.k=e;view.p.z=2.1-.9*e;puppet.x=px+(DX-px)*e;if(e*5>c+.5){c++;K.step()}})}else puppet.x=DX;await wait(1.6);
 say($L`これで、帰れる。`);await wait(2.6);say($L`……足が、動かない。`);await wait(3);K.sfx('dread');say($L`影が、ひとりでに手を上げた。`);await anim(3,k=>puppet.a=.12+3.0*ease(k));await wait(2.2);
 say($L`つられて、自分の手も上がっていく。`);await wait(3.4);say($L`下ろせない。……この形に、見覚えがある。`);await wait(3.8);await anim(1.8,k=>{dim=1-.985*k;beyond.material.emissiveIntensity=.05*dim});q.done=1;K.save();K.ending()}

/* the round begins here: he has just come in, and shuts the door behind him. k: how far it still stands open */
behindDoor();let filming=false;function film(on){filming=on;barsOut=false;q={...NEW,side:on?0:1,x:on?-1.15:NEW.x,z:on?-.7:NEW.z};sync();if(on)lk.onTex(()=>{lk.surround(S);S.environmentIntensity=.34})}
function ajar(k,b){barsOut=k>0||b>.03;leaf[0].rotation.y=-1.5*k;leaf[1].rotation.y=1.5*k;beyond.visible=k>0;bolt.visible=k<=0;bolt.position.y=BY+UP*b}
/* ---------- hooks for the page ---------- */
return{scene:S,boxes,place,view,q:()=>q,get form(){return'side'+q.side+' gap'+q.a.toFixed(2)+'/'+q.b.toFixed(2)+' c'+catches.map(c=>c.on?1:0).join('')+(q.two?' TWO':'')+(q.met?' M':'')+(grip?' grip'+slid.toFixed(2):'')},turn,set(o){Object.assign(q,o)},aim,man:he,
 film,ajar,
 start(o){if(filming)film(false);q={...NEW,...(o&&o.v===2?o:{})};if(q.done)q={...NEW};T.copy(L0);L.copy(L0);LM.set(0,-60,0);learn('list5');K.bag(null);K.pocket(false);document.getElementById('tools').style.visibility='hidden';sync();lk.onTex(()=>{lk.surround(S);S.environmentIntensity=.34});intro=q.side&&gap()<.05&&!q.two?3.4:0;say(q.side?$L`灯の間。見回りを始めた、最初の部屋だ。`:$L`灯の間。正面は、入ってきた扉。`)},
 data:()=>({...q}),
 grab(r){swipe=0;spun=false;return pick(r,q.side?['sl','sr']:q.two?[]:['stand'])||'none'},
 drag(k,dx,scale,dy){if(k==='stand'){const nx=Math.max(-1.35,Math.min(1.3,q.x+dx*scale(q.z))),nz=Math.max(-.9,Math.min(1.75,q.z+dy*scale(q.z)*2.4));q.x=nx;q.z=nz;if(Math.random()<.1)K.scrape()}else if(k==='sl'||k==='sr'){const d=dx*scale(WALL),o=k==='sl'?'a':'b',s=k==='sl'?-1:1,was=q[o];q[o]=Math.max(0,Math.min(1.25,was+d*s));if(Math.floor(q[o]*9)!==Math.floor(was*9))K.scrape();if(gap()>.1)once('sh',$L`鎧戸の向こうに、月がある。`)}else if(!spun&&!q.two){swipe+=dx;if(Math.abs(swipe)>75){spun=true;turn(swipe<0?1:-1)}}
  if(he.visible&&!stuckUp&&!turning&&k!=='stand'){aim.x=Math.max(-1.6,Math.min(2.2,aim.x+dx*scale(WALL)));aim.y=Math.max(.7,Math.min(1.78,aim.y-dy*scale(WALL)));moves+=Math.abs(dx)+Math.abs(dy);if(moves>30&&moves<400)q.two&&once('m1',$L`影の手が、動いた。`);if(moves>420)q.two&&once('m2',$L`あなたの指と、同じに動いている。`)}},
 key(d){swipe=0;turn(d>0?1:-1)},
 hint:()=>HINTS[need()],
 tap(r){const n=pick(r,Object.keys(PROX).filter(k=>k!=='me'||he.visible));if(!n)return;click();
  if(n==='me'){learn('him');say((meN=!meN)?$L`後ろの窓から月が差して、自分の影を映している。`:$L`灯は手に持っているから、影をつくらない。これは、月がつくった影だ。`);return}
  if(n==='stand')say($L`帽子掛け。腕の一本が、指のように曲がっている。何かを、引っ掛けられそうだ。`);
  else if(n==='ca'||n==='cb')say(q.two?$L`輪は、下りたままだ。`:n==='ca'?$L`鎖のついた輪。引けば、上の横棒が抜けそうだ。……手は、すり抜けてしまう。影の指なら。`:$L`鎖のついた輪。引けば、下の横棒が抜けそうだ。……手は、すり抜けてしまう。影の指なら。`);
  else if(n==='bolt')say(q.two?$L`まっすぐ上げるかんぬき。触れようとした手が、すり抜けた。`:$L`かんぬき。横棒が二本、刺さっていて上がらない。それぞれ、壁の輪につながっている。`);
  else if(n==='door')say($L`入ってきた扉。触れようとした手が、すり抜けた。あなたには、もう形がない。`);
  else if(n==='marks'){learn('marks5');say($L`引っかいた線が、五本ずつ。最後の一本は、まだ新しい。`)}
  else if(n==='sl'||n==='sr')say($L`横へ滑る鎧戸。`);
  else if(n==='window')say($L`低い窓。月が、正面にある。`)},
 notice(){K.save()},
 update(dt,t){if(filming)L.copy(T);else{T.copy(L0);LM.set(0,-60,0);L.set(L0.x+(K.calm?0:.012*Math.sin(t*.7)),L0.y+(K.calm?0:.008*Math.sin(t*1.13)),L0.z)}spark.step(dt);
  st.position.set(q.x,0,q.z);stPool.position.x=q.x;stPool.position.z=q.z;
  /* the moon stands behind whoever faces the door, on the side where the shutter is open; left and right change places when one turns */
  const g=gap();shut[0].position.x+=(-.66-q.a-shut[0].position.x)*Math.min(1,dt*14);shut[1].position.x+=(.66+q.b-shut[1].position.x)*Math.min(1,dt*14);const mid=g>.02?(q.b-q.a)/2:0,mx=-mid*2.95;MO.x+=(mx-MO.x)*Math.min(1,dt*5);beam.position.x=mid;beam.scale.x=Math.max(.05,g/2.2);beam.material.opacity=.4*opn()*dim;
  if(intro>0&&K.playing&&!K.busy){intro-=dt;if(intro<=0&&q.side){turn(1);setTimeout(()=>{if(!K.busy&&K.playing&&!q.side)say($L`入ってきた扉だ。かんぬきに、横棒が二本刺さっている。`)},1500)}}
  /* where the bent finger of the stand falls: once by the lamp, once by the moon */
  if(!q.side){const tx=q.x+.31,ty=1.86,pts=[[shx(tx,q.z),shy(ty,q.z)]];if(opn()>.2)pts.push([mhx(tx,q.z),mhy(ty,q.z)]);let n=0;for(const c of catches){const dd=Math.min(...pts.map(p=>Math.max(Math.abs(p[0]-c.c.x),Math.abs(p[1]-c.c.y)))),on=!!q.two||barsOut||dd<.27;const nr=on?0:Math.max(0,1-(dd-.27)/.45);if(nr>.35&&c.near<=.35&&K.playing&&!K.busy)K.sfx('cage',{v:.3,r:1.35,gap:1.2});c.near+=(nr-c.near)*Math.min(1,dt*8);if(on!==c.on&&K.playing&&!K.busy){K.sfx('cage',{r:on?1:1.25,v:on?.7:.45});K.sfx('bolt',{t:on?.18:.05,r:on?1:1.3,v:on?.7:.45});if(on){if(!once('c1',$L`影の指が、輪に掛かった。引かれて、横棒が一本抜けた。`))once('c2',$L`また、一本抜けた。片方だけでは、かんぬきは上がらない。`)}else if(!once('c0',$L`影が外れると、輪は戻り、横棒もはまった。`))once('c3',$L`ふたつの輪を、同時に引かなければ。影の指は、一本しかないのに。`)}c.on=on;c.k+=((on?1:0)-c.k)*Math.min(1,dt*(on?7:11));if(on)n++}perf+=dt;rings(dt);
   if(n===2&&!q.two&&K.playing&&!K.busy){both+=dt;if(both>.75)held()}else both=0}
  /* he follows the finger; only the moon shows him */
  if(he.visible){hand.x+=(aim.x-hand.x)*Math.min(1,dt*9);hand.y+=(aim.y-hand.y)*Math.min(1,dt*9);if(!K.busy&&q.two){const near=Math.hypot(hand.x-BX,hand.y-(BY+slid));if(!grip&&near<.17){grip=true;K.sfx('bolt',{r:1.4,v:.4});once('gr',$L`影の手が、輪を握った。`)}if(grip){if(near>.6)grip=false;else{const s=Math.max(0,Math.min(UP,hand.y-BY));if(s>slid+.01){if(Math.floor(s*22)>Math.floor(slid*22))K.scrape();slid=s}bolt.position.y=BY+slid;if(slid>UP-.03)out()}}}
   const kk=mk_(HZ),px=MO.x+(hand.x-MO.x)/kk,py=MO.y+(hand.y-MO.y)/kk,dy=Math.max(-ARM*.97,Math.min(ARM*.985,py-SH)),off=Math.sqrt(Math.max(.0,ARM*ARM-dy*dy))*.92+.02;he.position.set(px+off,0,HZ);he.rotation.y=0;const a=Math.atan2(off,-dy);he.arms[1].rotation.z=-a;he.arms[0].rotation.z=.42;if(puppet){he.position.x=puppet.x;he.arms[1].rotation.z=-puppet.a}
   lan.position.set(he.position.x+Math.sin(.42)*ARM,SH-Math.cos(.42)*ARM-.27,HZ+.1);lan.scale.setScalar(.95)}
  const fl=K.calm?1:1+.025*Math.sin(t*11)+.02*Math.sin(t*17.3),mo=opn();moon.intensity+=((q.side?0:2.5)*mo*dim-moon.intensity)*Math.min(1,dt*4);moon.position.copy(MO);moon.target.position.set(MO.x*.15,2.3,WALL);spot.position.copy(L);spot.target.position.set(filming?L.x*.8:0,filming?2.6:3.7,WALL);spot.intensity=((filming?22:36)-24*mo)*fl*dim;fill.intensity=(1-.7*mo)*dim;hemi.intensity=(.42-.2*mo)*dim;bounce.intensity=(1.8-1.3*mo)*dim;S.environmentIntensity=(.34-.14*mo)*dim}}}
