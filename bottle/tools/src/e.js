
/* ---------- picture ---------- */
const DPR=Math.min(devicePixelRatio||1,2),fit=n=>Math.min(DPR,Math.sqrt(n/(innerWidth*innerHeight)));
let ratio=fit(matchMedia('(pointer:coarse)').matches?1.0e6:2.2e6),w=1,h=1,expo=6,adapt=1,hk=0,sized='';
/* where on the page each picture goes: the cabin, and the hands with the bottle ([x, y from the top, width, height]) */
const box_=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));let seeUp=1.3;let rD=[0,0,1,1],rA=[0,0,1,1];
function layout(){w=innerWidth;h=innerHeight;const key=[w,h,ratio].join();if(key!==sized){sized=key;R.setPixelRatio(ratio);R.setSize(w,h,false)}VH.value=h*ratio/2;
 const full=[0,0,w,h],tall=w/h<1,k=ease(hk),a=tall?[0,0,w,h*.88]:[w*.06,0,w*.88,h-10],b=tall?[0,0,w,h*.555-44*(1-outK())]:[0,0,w*.60,h-10];
 rD=box_(box_(a,b,k),full,ease(fk));rA=tall?[0,h*.555,w,h*.445]:[w*.58,h*.10,w*.42,h*.86];
 cD.aspect=rD[2]/rD[3];const bar=(tall?50:30)/rD[3],see0=Math.max(3.02/(1-bar),3.72/cD.aspect),see=see0*mix(1,1.95,outK());seeUp=mix(1.30+see0*bar/2,3.05,outK());cD.fov=mix(2*Math.atan(see/2/9.4)/RAD,38,ease(fk));cD.near=mix(4,.05,Math.min(1,fk*4));cD.updateProjectionMatrix();
 cA.aspect=rA[2]/rA[3];cA.fov=clamp(2*Math.atan(Math.max(.172,.208/cA.aspect)/.49)/RAD,20,70);cA.updateProjectionMatrix()}
const port=(r,on=true)=>{R.setViewport(r[0],h-r[1]-r[3],r[2],r[3])};
const ndc=(x,y,r)=>new THREE.Vector2((x-r[0])/r[2]*2-1,1-(y-r[1])/r[3]*2),spot=(p,c,r)=>{const n=p.clone().project(c);return{x:r[0]+(n.x+1)/2*r[2],y:r[1]+(1-n.y)/2*r[3],b:n.z>1}};
function aim(){layout();/* the hands: from your own eyes, always at the bottle */
 const j=calm?0:S.shake,jit=s=>V((Math.random()-.5)*j*s,(Math.random()-.5)*j*s,(Math.random()-.5)*j*s);
 cA.position.copy(eyeP).add(jit(.010));cA.up.set(0,1,0).applyQuaternion(body.quaternion);cA.lookAt(wq(0,.055,0).add(V(-.022*outK(),mix(.026,.085,outK()),0).applyQuaternion(body.quaternion)));
 cA.updateMatrixWorld(true);
 /* the cabin: from outside, one side open. it leans the way the bottle leans */
 const a=S.vw*Math.PI/2,out=V(-Math.sin(a),0,Math.cos(a)),lx=S.roll*Math.cos(a)+S.pitch*Math.sin(a),lz=-S.roll*Math.sin(a)+S.pitch*Math.cos(a),el=.17+lz*.30;
 cD.position.copy(out).multiplyScalar(11.2*Math.cos(el)).add(V(0,seeUp+11.2*Math.sin(el),0)).add(jit(.05));cD.up.set(0,1,0);cD.lookAt(0,seeUp,0);cD.quaternion.multiply(q0.setFromAxisAngle(V(0,0,1),lx*.55));/* make room for the hand beside the mouth */cD.position.add(V(.55*outK(),0,0).applyQuaternion(cD.quaternion));focusCam();cD.updateMatrixWorld(true)}
const cutNow=()=>{const a=((S.vw+2)%4+4)%4,n=Math.floor(a+.12)%4,m=Math.ceil(a-.12)%4;return n===m?[n]:[n,m]};
let tick=0,shOnce=false,shKey='',flashV=0;
const fpHead=v=>A.head.value=v?1:0;
function render(){if(!HD){layout();return}tick++;R.info.reset();aim();
 if(S.lit>0||!shOnce){if(!shOnce){cutWalls(A,[]);castShadows(shS,n=>n==='static');shOnce=true}const key=[S.shelf.x,S.trunk.z,S.chair.x,S.door,S.ins,S.key?.y,S.key?.z,S.found,S.x,S.z,S.yaw,stride,S.lift,btP.y,S.jug,S.roll,S.pitch,RH.k,RH.x,RH.y,RH.ok,focus?1:0].map(v=>typeof v==='number'?Math.round(v*300):v).join();
  if(key!==shKey){shKey=key;A.head.value=0;cutWalls(A,[]);castShadows(shD,n=>n!=='static'&&n!=='lamp'&&n!=='pane')}}
 const f=S.flash||0;if(f!==flashV){flashV=f;$('flash').style.opacity=f}U.ex.value=(S.end?.ex??expo*1.35)*mix(4.2,1,clamp(adapt,0,1));
 R.setRenderTarget(null);R.setViewport(0,0,w,h);R.setClearColor('#07090d',1);R.clear();
 
 for(const[b,g]of[[bA,glassMid],[bB,glassLow]])for(const m of b.glass)m.geometry=S.end?glassGeo:g;
 {const cut=cutNow(),end=S.end;C2.g.visible=bB.visible=!!end;gG.visible=big.visible=false;bB.visible=true;coarse(B,!end);
  if(end)drawLoop(cut);
  else{/* the cabin */B.g.visible=false;coarse(A,fk<.02);fpHead(false);const door=focus?.id==='door';cutWalls(A,fk>.3?WD.map((f,i)=>f(cD.position.toArray())<.03?i:-1):cut);const me=!focus||fk<.25||door;A.o.me.visible=me;const bv=[bA.visible,items.visible];bA.visible=items.visible=me;{/* as you come up, the bottle you are in, and whose hands hold it, come out of the dark */const k=sstep(2.3,3.4,S.level);big.visible=gG.visible=k>.01;outer(mB);big.dist.value=mix(.9,cD.position.distanceTo(btP)*SC,k);gG.glass.forEach(m=>m.material.uniforms.k.value=k)}if(leaving()&&me){putMe(false,A,true);bA.visible=false;big.drops.visible=true;items.drops.visible=false}U.roof.value=2.74;port(rD);R.render(scene,cD);if(leaving())homeB();big.drops.visible=false;U.roof.value=99;big.visible=gG.visible=false;gG.glass.forEach(m=>m.material.uniforms.k.value=1);bA.visible=bv[0];items.visible=bv[1];A.o.me.visible=true}
  if(hk>.02&&fk<.02){/* what you see yourself: first the cabin round you, a little darker, then your hands */
   R.clearDepth();port(rA);coarse(A,true);cutWalls(A,[]);A.o.me.visible=bA.visible=items.visible=B.g.visible=C2.g.visible=false;{/* through the hole it is dark; then you look down from the mouth of the larger bottle, and from the palm beside it */const up=sstep(3.3,LIP,S.level),dark=sstep(2.25,2.55,S.level)*(1-up);veilK.value=dark;if(S.level>2.7){pt2m(!!end);const o=outer(X);place(A,o.multiply(mB));big.dist.value=0;big.visible=gG.visible=true}if(dark<.99)R.render(scene,cA);big.visible=gG.visible=false;if(S.level>2.7)place(A,m4.identity())}R.render(veilS,veilC);R.clearDepth();
   A.o.me.visible=bA.visible=items.visible=B.g.visible=true;/* your own hands are out of the water by then */const lv=U.lv.value;if(S.level>2.25)U.lv.value=A.w.lv.value=S.level>2.6?-9:S.level-1.3*sstep(2.25,2.6,S.level);if(leaving())putMe(!!end,B);items.drops.visible=leaving()&&!(end&&end.n);fpHead(true);cutWalls(B,cut);const kids=A.g.children,vis=kids.map(o=>o.visible);kids.forEach(o=>o.visible=o===A.o.me);R.render(scene,cA);kids.forEach((o,i)=>o.visible=vis[i]);homeB();U.lv.value=A.w.lv.value=lv;items.drops.visible=false;B.o.me.visible=true}}
 R.setViewport(0,0,w,h)}

/* laid over the cabin behind the hands, so that the bottle stands out from it */
const veilK={value:0},veilS=new THREE.Scene(),veilC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);veilS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{k:veilK},transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float k;varying vec2 v;void main(){float r=length(v*vec2(.75,1.));gl_FragColor=vec4(.012,.016,.022,mix(mix(.30,.62,smoothstep(.2,1.3,r))+.38*smoothstep(.93,1.,v.y),1.,k));}'})));

/* ---------- words: none in play, only behind the hint button and in the diary ---------- */
const HINTS=[[$L`光っているひもに触れる。`],
 [$L`瓶の上で指を動かしてみる。`,$L`奥に本棚が見える向きで、指を上へ。トランクの下に何かある。`],
 [$L`家具は、床のレールに沿って動く。`,$L`奥に本棚が見える向きで、指を右へ。`],
 [$L`小さな鍵と、大きな鍵穴。`,$L`瓶の口は、この部屋の天井の穴。`,$L`まず栓を抜く。それから、右手の鍵を瓶の口へ。`],
 [$L`巨大な鍵も、レールの上なら滑る。`],
 [$L`扉の向こうに、まだ何か残っている。`],
 [$L`水差しの中身を、瓶の口へ。`],
 [$L`水差しは空になった。でも、水なら足元にある。`,$L`瓶を下へ動かして、この部屋の水に沈めてみる。`],
 [$L`瓶の口から、だれか顔を出している。`,$L`右手は、もう受けとめる形をしている。`,$L`下の画面で、右手を瓶の口のそばへ動かす。`]];
const step=()=>S.level>=CEIL?8:S.jug==='empty'?7:S.jug==='hand'?6:S.ins>=1?5:!S.lamp1?0:!S.found?1:S.shelf.x<.95?2:!S.key?3:4;
let hs=-1,hl=0;const hintUI=()=>{const s=step();if(s!==hs){hs=s;hl=0}$('ht').textContent=HINTS[s][hl];$('hmore').hidden=hl>=HINTS[s].length-1;$('hint').hidden=false};
$('bhint').onclick=hintUI;$('hmore').onclick=()=>{hl++;hintUI()};$('hclose').onclick=()=>$('hint').hidden=true;
$('bmute').onclick=()=>{sound=!sound;$('bmute').textContent=sound?$L`音を消す`:$L`音を出す`;$('bmute').setAttribute('aria-pressed',!sound);if(out)out.gain.value=sound?.7:0};
function restart(){S=fresh();corkP=1;hs=-1;anims.length=0;busy=0;focus=null;fk=hk=0;corkBusy=picking=false;aimAt=null;corkOff=0;Object.assign(Wz,ALL);wet.d?.forEach(d=>d.l=0);A.dist.value=B.dist.value=0;dip=dipT=armDn=0;corkW=0;Object.assign(RH,{k:0,want:0,tuck:0,tip:0,ok:0,over:null,mode:'key'});walkTo=null;drag.clear();shKey='';forget();$('end').hidden=$('hint').hidden=$('page').hidden=true;$('bar').classList.add('on');$('pad').classList.add('on')}
$('bre').onclick=restart;$('again').onclick=()=>{audio();restart()};
function buttons(){const s=(i,v)=>{if($(i).hidden!==!v)$(i).hidden=!v},go=!focus&&!S.fin&&S.level<CEIL;const rd=!!focus&&focus.id!=='door'&&!focus.out;s('hold',rd);s('page',rd&&fk>.75);s('tl',go);s('tr',go)}

/* ---------- things that take time ---------- */
const anims=[];const tween=(d,f)=>new Promise(r=>anims.push({t:0,d,f,r}));function tweens(d,f){return tween(d,f)}
let corkP=1,corkBusy=false,picking=false,corkW=0;
$('hold').onclick=()=>{sfx.click();if(focus)unlook()};
const mouthP=()=>V(0,.155,0).applyMatrix4(btl);
/* right and up as your eyes have them when they look at the bottle */const side=()=>V(-1,0,0).applyQuaternion(body.quaternion),upA=()=>V(0,1,0).applyQuaternion(body.quaternion),neck0=()=>btP.clone().add(V(0,.155,0).applyQuaternion(body.quaternion)),off=(o,x,y)=>o.clone().addScaledVector(side(),x).addScaledVector(upA(),y);
const perM=()=>{const o=neck0();return Math.abs(scrA(off(o,.1,0)).x-scrA(o).x)*10};
const wiggle=()=>{sfx.click();hit(420,.35,.09,'triangle',.9);tween(.6,k=>corkW=1-k)};
/* what the right hand carries. you move the hand; it is the same hand up in the cabin, and the same one coming down over the cabin's roof */
const having=()=>S.found&&!S.key?'key':S.jug==='hand'?'jug':full()?'palm':null,REST={key:[.096,.022],jug:[.114,-.004],palm:[.122,-.062]},BESIDE=[.058,-.020],KG=.040,POUR=[.079,.059];
const full=()=>S.level>=LIP-.01&&S.jug==='empty';let aimAt=null,knocked=false;
function handTick(dt){if(S.fin||S.end||corkBusy||picking)return;const k=having();if(!k){RH.want=0;return}
 if(RH.k<.02){RH.x=REST[k][0];RH.y=REST[k][1]}RH.mode=k;RH.want=1;if(k==='palm'){/* open. until you try it, it comes a little nearer by itself; beside the mouth it is taken */const s=aimAt?0:.35*Math.max(0,Math.sin(T*1.5))**3,x=aimAt?Math.max(BESIDE[0],aimAt[0]):mix(REST.palm[0],BESIDE[0],s),y=aimAt?clamp(aimAt[1],-.16,.07):mix(REST.palm[1],BESIDE[1],s),e=1-Math.exp(-dt*(aimAt?18:5));RH.x+=(x-RH.x)*e;RH.y+=(y-RH.y)*e;if(aimAt&&RH.x<BESIDE[0]+.022&&RH.k>.9)finale();return}
 let[x,y]=aimAt||REST[k],tip=0;const len=k==='key'?.0745:0,inX=Math.abs(RH.x)<.006,deep=RH.y<len+.004&&Math.abs(RH.x)<.02;
 if(k==='jug'){if(aimAt&&x<POUR[0]+.018&&y>-.05&&y<.17){x=POUR[0];y=POUR[1];if(Math.hypot(RH.x-x,RH.y-y)<.02)tip=1}}
 else{const over=Math.abs(x)<.042;if(over||deep){if(S.cork){if(y<len+.010&&Math.abs(RH.x)<.03&&!knocked){knocked=true;wiggle()}y=Math.max(y,len+.008)}else if(over){x=0;y=inX?Math.max(y,k==='key'?.045:0):Math.max(y,len+.012)}else{/* out the way it went in */x=0;y=len+.02}}else if(Math.abs(x-RH.x)>.03&&Math.abs(RH.x)<.03)y=Math.max(y,len+.012)}
 if(!aimAt||y>len+.03)knocked=false;
 const e=1-Math.exp(-dt*(k==='jug'&&tip?9:aimAt?22:7));RH.x+=(x-RH.x)*e;RH.y+=(y-RH.y)*e;RH.tip+=clamp(tip-RH.tip,-dt*2.2,dt*1.5);
 if(k==='key'&&!S.cork){if(Math.abs(RH.x)<.03&&aimAt&&!stepped){const l=Math.hypot(S.x,S.z);if(l<.95){stepped=true;const s=S.x>=0?1:-1;walkTo={x:.62*s,z:Math.max(.72,S.z),t:3,path:[[.62*s,Math.max(.72,S.z)]]}}}if(inX&&RH.y<.064)letFall()}}
let stepped=false;
/* let go: what falls into the bottle is, that same instant, what falls into the cabin */
function letFall(){sfx.ting(.5);aimAt=null;drag.clear();S.key={y:(.155+RH.y-KG)*K26,z:0,v:-5.2,lie:0,n:0,vz:0};puff(500,.35,.5)}
function letGo(){if(RH.mode==='key'&&!S.cork&&Math.abs(RH.x)<.012&&RH.y<.082&&having()==='key')letFall();aimAt=null}
/* down to the floor for something, and up again with it */
async function pick(kind,at,got){if(picking||corkBusy)return;picking=true;Object.assign(RH,{mode:kind,want:1,over:V(...at),ok:1,x:REST[kind][0],y:REST[kind][1],tip:0,tuck:0});await tween(.55,k=>S.duck=.46*ease(k));got();await tween(.6,k=>{S.duck=.46*(1-ease(k));RH.ok=1-ease(k)});RH.over=null;S.duck=0;picking=false}
/* the cork, from the neck (1) to the shoulder of the glass (0), where its string lets it lie */
function corkAt(q){const a=off(neck0(),-.036,-.021),b=wq(0,.105,0),k=ease(q),o=a.lerp(b,k).addScaledVector(upA(),Math.sin(k*3.14)*.062),lie=body.quaternion.clone().multiply(q0.setFromAxisAngle(V(0,0,1),-1.72)),Q=lie.slerp(q0.setFromRotationMatrix(btl),sstep(.05,.8,q)).multiply(q1.setFromAxisAngle(V(0,0,1),corkW*Math.sin(T*52)*.16));return{o,Q,top:V(0,.042,0).applyQuaternion(Q).add(o)}}
/* the key goes into the palm, under the two last fingers, so that finger and thumb are free for the cork */
async function pullCork(){if(corkBusy||picking||S.fin||S.end||having()==='jug')return;if(!S.cork){sfx.click();return}corkBusy=true;aimAt=null;const key=having()==='key';if(RH.k<.02){RH.x=.10;RH.y=.05}RH.mode='cork';RH.want=1;const t0=key?1:0;
 RH.over=corkAt(1).top;await tween(.55,k=>{RH.tuck=Math.max(RH.tuck,t0*ease(clamp(k*1.6,0,1)));RH.over=corkAt(1).top;RH.ok=ease(k)});
 await tween(.34,k=>{corkW=.55*k;corkP=1-.018*k;RH.over=corkAt(corkP).top});corkW=0;S.cork=0;sfx.pop();sfx.lid();S.shake=.35;
 await tween(1.0,k=>{corkP=.98*(1-ease(k));RH.over=corkAt(corkP).top});corkP=0;sfx.click();
 RH.x=REST.key[0];RH.y=REST.key[1];RH.mode='key';RH.want=key?1:0;await tween(.5,k=>{RH.ok=1-ease(k);RH.tuck=t0*(1-ease(clamp(k*1.5-.5,0,1)))});RH.over=null;corkBusy=false}
async function emptied(){picking=true;S.jug='done';aimAt=null;await tween(.35,k=>RH.tip=1-k);const y=RH.y;await tween(.5,k=>RH.y=mix(y,-.34,k*k));S.jug='empty';RH.want=0;picking=false}
/* the open hand beside the mouth: you come up out of the water, over the rim, onto it */
function finale(){if(S.fin)return;S.fin=1;drag.clear();aimAt=tilting=null;S.tr=S.tp=0;$('bar').classList.remove('on');$('pad').classList.remove('on');forget();const x=RH.x,y=RH.y;S.wall=S.vw=((S.wall%4)+4)%4;S.yaw=Math.PI-S.wall*Math.PI/2;lookT=null;
 tween(.45,k=>{RH.x=mix(x,BESIDE[0],ease(k));RH.y=mix(y,BESIDE[1],ease(k))});tween(1.4,k=>corkOff=clamp(k*1.3,0,1))}
let corkOff=0;

/* the door: first only lines of light round it, then it opens, very slowly, and the light comes in. what is behind it shows when the light goes */
/* never stand between the eye and the jug */
const aside=()=>{walkTo={x:.66,z:-.30,t:2,path:null}};
async function opening(){S.wall=Math.round(S.wall/4)*4;look('door');focus.show=1;busy++;S.push=0;walkTo={x:.34,z:-.05,t:2,look:V(.1,1.2,-1.8),path:null,go:()=>{}};tween(9,k=>S.push=k);await tween(.7,()=>{});swell(7.6);await tween(1.9,k=>S.glow=.55*ease(k));sfx.thud(1);puff(300,1.6,.5);
 await tween(4.6,k=>{const q=k*k*(3-2*k);S.door=Math.max(.001,q);S.glow=mix(.55,1,q)});await tween(1.1,()=>{});sfx.ting(.6);await tween(2.4,k=>S.glow=1-ease(k));S.glow=0;S.door=1;aside();sfx.click();hit(1500,.9,.12,'sine',.99);await tween(1.3,()=>{});busy--;if(focus?.id==='door')unlook()}

/* ---------- hands and feet of the player ---------- */
const drag=new Map();let walkTo=null,lookT=null;const keys={};
const scr=p=>spot(p,cD,rD),scrA=p=>spot(p,cA,rA),wq=(x,y,z)=>V(x,y,z).applyMatrix4(btl);
const near=(p,x,y,r)=>{const q=scrA(p);return Math.hypot(q.x-x,q.y-y)<r};
const onCork=(x,y)=>near(corkAt(corkP).o.lerp(corkAt(corkP).top,.6),x,y,Math.max(32,perM()*.030)),onHand=(x,y)=>{if(corkBusy||picking||S.fin||RH.k<.5||!having())return false;const m=perM(),p=RH.mode==='jug'?off(RH.at,-.045,.0):off(RH.at,0,-.02);return near(p,x,y,Math.max(46,m*(RH.mode==='jug'?.062:.048)))||near(off(RH.at,.045,.02),x,y,m*.045)};
const onBottle=(x,y)=>{if(hk<.5)return false;const c=scrA(wq(0,.055,0)),r=perM()*.115;return Math.abs(x-c.x)<r*1.5&&Math.abs(y-c.y)<r*1.15};
const ray=new THREE.Raycaster();
const hitBox=(lo,hi)=>{const t=ray.ray.intersectBox(new THREE.Box3(V(...lo),V(...hi)),V());return t?t.distanceTo(ray.ray.origin):1e9};
/* what can be touched: a box, how near you must stand, what happens */
const THINGS=()=>{const L=[],add=(n,lo,hi,at,go)=>L.push({n,lo,hi,at,go});if(S.float>.3)return L;
 add('cord',S.lit?[.76,1.20,-.60]:[.62,1.55,-.75],S.lit?[.87,2.02,-.49]:[1.0,2.15,-.38],[.66,.02],pull);
 const z=S.trunk.z,sx=S.shelf.x;add('trunk',[-1.0,0,z-.24],[-.24,.62,z+.24],[-.55,z-.62],()=>shove(S.trunk));
 if(!S.found&&z<1.02)add('key',[-.80,0,1.22],[-.44,.16,1.58],[-.45,.98],()=>pick('key',[-.62,.05,1.36],()=>{S.found=1;sfx.ting(1)}));
 add('chair',[S.chair.x-.22,0,.18],[S.chair.x+.22,.95,.64],[S.chair.x-.45,-.15],()=>shove(S.chair));
 add('diary',[1.12,.70,.0],[1.74,.86,.70],[.72,-.05],()=>{puff(1600,.25,.25);look('diary')});
 add('shelf',[sx-.5,0,-1.78],[sx+.5,2.1,-1.38],[sx,-.75],()=>{puff(1600,.25,.25);look('shelf')});
 if(sx>.9){if(S.jug==='room'&&S.door>=1&&!S.glow)add('jug',[-.10,0,-2.1],[.34,.52,-1.70],[.1,-1.15],()=>pick('jug',[.14,.08,-1.85],()=>{S.jug='hand';sfx.ting(.7)}));else if(!S.door)add('door',[-.42,0,-1.86],[.42,2,-1.74],[0,-1.0],()=>{sfx.click();hit(160,.12,.5);later(()=>{sfx.click();hit(150,.12,.45)},170);S.shake=.12})}
 /* what hangs on the side you look through cannot be touched */return((S.wall%4)+4)%4===2?L.filter(o=>o.n!=='shelf'&&o.n!=='door'):L};
/* too heavy to push: it only stirs on its rails */
const shove=o=>{o.v+=.22;sfx.thud(.35);S.shake=Math.max(S.shake,.1)};
function pull(){sfx.click();S.lvr+=1.2;if(S.lit){if(S.lit<1)return;act(.12,k=>S.lit=1-k).then(()=>S.lit=0);return}S.lamp1=1;S.lit=.01;tween(.6,k=>S.lit=k<.25?k*3:k<.45?.2:ease(k));if(!S.seen.turn){S.seen.turn=1;later(nudge,1400)}}
/* the bottle rocks by itself, and the cabin with it, until you have tried it */
function nudge(){if(S.seen.tilt||S.fin)return;if(focus||RH.k>.3){later(nudge,6000);return}tween(1.9,k=>{if(!tilting)S.tr=Math.sin(k*9.42)*9*RAD*(1-k)}).then(()=>{if(!tilting)S.tr=0;later(nudge,9000)})}
let tilting=null;
const SMALL=['key','cord','jug'];
/* the thing meant by a touch at x, y */
function meant(x,y){ray.setFromCamera(ndc(x,y,rD),cD);const all=THINGS(),pick=pad=>{const L=[];for(const o of all){const p=SMALL.includes(o.n)?pad:0,d=hitBox(o.lo.map(v=>v-p),o.hi.map(v=>v+p));if(d<1e8)L.push([d,o])}return L.sort((a,b)=>a[0]-b[0])};let L=pick(.03);
 if(!L.some(q=>SMALL.includes(q[1].n))){const M=pick(.13).filter(q=>SMALL.includes(q[1].n));if(M.length)L=[M[0],...L]}
 /* a small thing wins over the big one it lies on */
 let best=L[0]?.[1];const sm=L.find(q=>SMALL.includes(q[1].n)&&q[0]-L[0][0]<.8);return sm?sm[1]:best}
function tap(x,y){lookT=null;if(picking||S.float>.3)return;const best=meant(x,y);if(!best){/* the floor: go there */const p=ray.ray.intersectPlane(new THREE.Plane(V(0,1,0),0),V());if(p&&Math.abs(p.x)<1.75&&Math.abs(p.z)<1.75)walkTo={x:p.x,z:p.z,t:0};return}const c=V((best.lo[0]+best.hi[0])/2,(best.lo[1]+best.hi[1])/2,(best.lo[2]+best.hi[2])/2);if(Math.hypot(best.at[0]-S.x,best.at[1]-S.z)<.12&&best.n!=='key'&&best.n!=='jug'){best.go();return}walkTo={x:best.at[0],z:best.at[1],go:best.go,look:c,t:0}}
/* the arrows turn the cabin round */
const turnBy=d=>{if($('tl').hidden)return;S.wall+=d;puff(420,.18,.12)};
$('tl').onclick=()=>turnBy(-1);$('tr').onclick=()=>turnBy(1);
const planeAt=(x,y)=>{const o=scrA(neck0()),m=perM();return[(x-o.x)/m,-(y-o.y)/m]};
cv.addEventListener('pointerdown',e=>{if(!playing||S.done||S.fin)return;audio();try{cv.setPointerCapture(e.pointerId)}catch(_){}const x=e.clientX,y=e.clientY,d={x,y,sx:x,sy:y,mv:0,what:'look'};drag.set(e.pointerId,d);
 if(focus){d.what='focus';return}
 if(hk>.5){if(S.cork&&onCork(x,y)&&having()!=='jug')d.what='cork';else if(onHand(x,y)||full()&&x>rA[0]&&y>rA[1]){d.what='item';const p=planeAt(x,y);d.o=[RH.x-p[0],RH.y-p[1]];sfx.click()}else if(!S.cork&&onCork(x,y))d.what='rest';else if(onBottle(x,y))d.what='bottle'}});
cv.addEventListener('pointermove',e=>{const d=drag.get(e.pointerId);if(!d)return;d.x=e.clientX;d.y=e.clientY;const dx=d.x-d.sx,dy=d.y-d.sy;d.mv=Math.max(d.mv,Math.hypot(dx,dy));if(d.what==='item'){if(d.mv>5&&!picking){const p=planeAt(d.x,d.y);aimAt=[p[0]+d.o[0],p[1]+d.o[1]]}return}
 /* a cork can be pulled as well as touched */if(d.what==='cork'&&d.mv>16){if(-dy>Math.abs(dx)){d.what='done';pullCork()}else d.what='bottle'}
 if(d.what==='bottle'){const u=Math.min(w,460)*.28;tilting=d;if(d.mv>u*.5)S.seen.tilt=1;const a=S.wall*Math.PI/2,g=18*RAD,sx=clamp(dx/u,-1,1)*g,sy=clamp(dy/u,-1,1)*g;S.tr=sx*Math.cos(a)-sy*Math.sin(a);S.tp=sx*Math.sin(a)+sy*Math.cos(a);
  /* down, and further down: into the water you stand in */if(S.jug==='empty'&&S.level<CEIL){dipT=dy>u*.45&&dy>Math.abs(dx)*.8?clamp((dy-u*.45)/(u*.55),0,1):0;S.tr*=1-dipT;S.tp*=1-Math.min(1,dipT*1.6)}}});
const up_=e=>{const d=drag.get(e.pointerId);if(!d)return;drag.delete(e.pointerId);if(d.what==='focus'){if(focus&&focus.id!=='door'&&d.mv<14&&fk>.6)unlook();return}if(d.what==='look'&&d.mv>=36&&Math.abs(d.x-d.sx)>Math.abs(d.y-d.sy)*1.3){turnBy(d.x<d.sx?1:-1);return}if(d===tilting){tilting=null;dipT=0}if(d.what==='item'&&full()&&d.mv<10){/* touched, not moved: it goes there by itself */aimAt=[...BESIDE];return}if(d.what==='item'){letGo();return}if(d.what==='done')return;
 if(d.what==='bottle'){S.tr=S.tp=0;if(d.mv<8){hit(1500,.5,.12,'sine',.99);later(()=>{hit(95,.9,.5);S.shake=Math.max(S.shake,.3)},130)}return}
 if(d.mv>=12)return;if(d.what==='cork'||d.what==='rest')pullCork();else tap(d.x,d.y)};
cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&/Enter|Space/.test(e.code))return;keys[e.code]=1;if(e.code==='ArrowLeft'||e.code==='KeyQ'||e.code==='ArrowRight'){if(!e.repeat&&playing&&!$('tl').hidden)turnBy(e.code==='ArrowRight'?1:-1);return}if(e.code==='KeyE'&&!$('hold').hidden)$('hold').click()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});

/* ---------- the world's rules ---------- */
const slide=(o,k,a,lo,hi,dt,hitV)=>{const g=Math.abs(a)>5*RAD?Math.sin(a)*9:0;o.v+=g*dt;if(!g)o.v*=Math.exp(-dt*7);o.v*=Math.exp(-dt*.9);o[k]+=o.v*dt;let b=0;if(o[k]<lo){b=-o.v;o[k]=lo;o.v*=-.18}if(o[k]>hi){b=o.v;o[k]=hi;o.v*=-.18}if(b>.35){sfx.thud(Math.min(1,b*.45)*hitV);S.shake=Math.max(S.shake,Math.min(.5,b*.2)*hitV)}return Math.abs(o.v)};
const blocks=()=>{const z=S.trunk.z,x=S.shelf.x,c=S.chair.x;return[[-1.8,-.93,-1.8,.35],[1.11,1.8,-.35,1.05],[x-.5,x+.5,-1.8,-1.37],[-1.0,-.24,z-.23,z+.23],[c-.22,c+.22,.2,.62],...(S.door>.3?[[-.52,-.36,-1.8,-1.0]]:[]),]};
/* find a way round the furniture on a 12 cm grid; ends at the free spot nearest the goal */
function route(gx,gz){const N=27,D=.12,bs=blocks(),at=i=>(i-(N-1)/2)*D,ix=v=>clamp(Math.round(v/D+(N-1)/2),0,N-1),free=(i,j)=>{const x=at(i),z=at(j);return bs.every(([a,b,c,d])=>Math.hypot(x-clamp(x,a,b),z-clamp(z,c,d))>=.215)};
 const s=ix(S.x)*N+ix(S.z),from=new Int16Array(N*N).fill(-1),q=[s];from[s]=s;let best=s,bd=1e9;for(let k=0;k<q.length;k++){const c=q[k],i=c/N|0,j=c%N,d=Math.hypot(at(i)-gx,at(j)-gz);if(d<bd){bd=d;best=c}if(d<.07)break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=i+a,v=j+b;if(u<0||v<0||u>=N||v>=N)continue;const e=u*N+v;if(from[e]<0&&free(u,v)&&(!a||!b||free(i+a,j)&&free(i,j+b))){from[e]=c;q.push(e)}}}
 const path=[];for(let c=best;c!==s;c=from[c])path.unshift([at(c/N|0),at(c%N)]);if(bd<.2&&path.length)path[path.length-1]=[mix(gx,path.at(-1)[0],bd<.08?0:1),mix(gz,path.at(-1)[1],bd<.08?0:1)];return path}
function move(dt){let mx=0,mz=0;mx+=(keys.KeyD?1:0)-(keys.KeyA?1:0);mz+=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(S.fin||S.float>.3||!playing||picking||focus||dip>.05)mx=mz=0;if(dip>.05){walkTo=null;if(S.float<.3)lookT={y:Math.PI-S.wall*Math.PI/2+.7,p:-.4,k:0}}
 let vx=0,vz=0;const v=1.65;if(S.float>.3)walkTo=null;if(mx||mz){walkTo=null;const c=Math.cos(S.yaw),s=Math.sin(S.yaw);vx=(mx*c+mz*s)*v;vz=(mz*c-mx*s)*v}
 else if(walkTo){const q=walkTo;q.path??=route(q.x,q.z);while(q.path.length>1&&Math.hypot(q.path[0][0]-S.x,q.path[0][1]-S.z)<.10)q.path.shift();const g=q.path[0]||[S.x,S.z],dx=g[0]-S.x,dz=g[1]-S.z,l=Math.hypot(dx,dz);q.t+=dt;if(q.path.length<2&&l<.06||q.t>6||S.fin){walkTo=null;if(q.go&&!S.fin){if(q.look){const e=q.look.clone().sub(eyeP);lookT={y:Math.atan2(-e.x,-e.z),p:clamp(Math.atan2(e.y,Math.hypot(e.x,e.z)),-1,.9),k:0}}if(Math.hypot(q.x-S.x,q.z-S.z)<.85)q.go()}}else{const k=Math.min(v,l/dt*.5);vx=dx/l*k;vz=dz/l*k;const ty=q.turn!==undefined?q.turn:q.look?Math.atan2(-(q.look.x-S.x),-(q.look.z-S.z)):Math.atan2(-dx,-dz);let dy=ty-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;S.yaw+=dy*(1-Math.exp(-dt*3.5))}}
 if(focus){fk=clamp(fk+(focus.out?-dt*1.8:dt*1.4),0,1);if(focus.out&&fk<=0)focus=null}
 if(lookT){lookT.k+=dt;let dy=lookT.y-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;const e=1-Math.exp(-dt*5);S.yaw+=dy*e;S.look+=(lookT.p-S.look)*e;if(lookT.k>1.2)lookT=null}
 const ox=S.x,oz=S.z;S.x=clamp(S.x+vx*dt,-1.52,1.52);S.z=clamp(S.z+vz*dt,-1.50,1.52);
 /* afloat you drift to the middle, under the hole */if(S.float>.02){const e=Math.exp(-dt*.9*S.float);S.x*=e;S.z=S.z*e+.04*(1-e)}
 for(const[a,b,c,d]of S.float>.02||S.fin?[]:blocks()){const r=.21,px=clamp(S.x,a,b),pz=clamp(S.z,c,d);let dx=S.x-px,dz=S.z-pz,l=Math.hypot(dx,dz);if(l>=r)continue;if(l>1e-4){S.x=px+dx/l*r;S.z=pz+dz/l*r}else{const e=[[S.x-a+r,-1,0],[b-S.x+r,1,0],[S.z-c+r,0,-1],[d-S.z+r,0,1]].sort((p,q)=>p[0]-q[0])[0];S.x+=e[1]*e[0];S.z+=e[2]*e[0]}}
 S.x=clamp(S.x,-1.58,1.58);S.z=clamp(S.z,-1.56,1.58);const sp=Math.hypot(S.x-ox,S.z-oz)/Math.max(dt,1e-4);const s0=Math.floor(stride/Math.PI+.5);S.spd=Math.min(sp,1.6);return[s0,S.spd]}
function update(dt,end=true){T+=dt;if(playing&&!S.done)S.secs+=dt;
 for(const a of[...anims]){a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1){const i=anims.indexOf(a);if(i>=0)anims.splice(i,1);a.r()}}
 const sp=(x,v,to,k,c)=>v+((to-x)*k-v*c)*dt;S.vr=sp(S.roll,S.vr,S.tr,90,16);S.roll+=S.vr*dt;const tp=S.tp;S.vp=sp(S.pitch,S.vp,tp,90,16);S.pitch+=S.vp*dt;
 const r=S.roll,p=S.pitch;
 S.lvr=sp(S.lampR,S.lvr,r,22,1.3);S.lampR+=S.lvr*dt;S.lvp=sp(S.lampP,S.lvp,-p,22,1.3);S.lampP+=S.lvp*dt;
 if(S.lidHit>0&&(S.lidHit-=dt)<=0)sfx.lid();
 if(!S.end){if(S.level<=.45){slide(S.trunk,'z',p,.20,1.38,dt,1);slide(S.chair,'x',r,.40,.80,dt,.6)}if(S.shelf.x<1){slide(S.shelf,'x',r,0,1,dt,1);if(S.shelf.x>=1){sfx.click();S.shelf.x=1;S.shake=.5}}else S.shelf.v=0}
 {const v=Math.abs(S.shelf.v)*(S.shelf.x<1?1:0)+Math.abs(S.trunk.v)+Math.abs(S.chair.v)*.4;if(v>.3&&Math.random()<dt*22)puff(130+v*60,.12,Math.min(.5,v*.16),2)}
 const K=S.key;if(K){const LY=.140;if(K.y>LY+.01||K.lie<1){K.v-=11*dt;K.y+=K.v*dt;const fl=mix(.90,LY,K.lie);if(K.y<fl){K.y=fl;if(K.v<-1&&K.n<3){if(!K.n){sfx.boom();sfx.ting(1);S.shake=1.5;}else sfx.thud(.5);K.n++;K.v*=-.18}else K.v=0}if(K.n)K.lie=Math.min(1,K.lie+dt*1.7);if(K.lie>=1&&K.y<LY+.01)K.y=LY}
  if(K.lie>=1&&S.ins===0){const o={z:K.z,v:K.vz};slide(o,'z',p,S.shelf.x>=1?-.62:-.35,.60,dt,.8);K.z=o.z;K.vz=o.v;if(K.z<=-.60&&S.shelf.x>=1){S.ins=.001;sfx.ting(.6);S.tr=S.tp=0;drag.clear();tilting=null;opening()}}
  if(S.ins>0&&S.ins<2){const was=S.ins;S.ins=Math.min(2,S.ins+dt*.85);if(was<1&&S.ins>=1)sfx.click();if(was<1.9&&S.ins>=1.9)sfx.thud(1)}}
 handTick(dt);
 /* water: as long as you pour here, it falls there */
 {const run=S.jug==='hand'&&RH.tip>.93&&!S.cork;pouring=run;if(run){if(!pourT&&!(S.x>.45&&S.z>.4))walkTo={x:.66,z:.80,t:1.5,path:null};pourT+=dt;if(pourT>.35)S.level=Math.min(JUGFUL,S.level+dt*.17);if(S.level>=JUGFUL)emptied()}else pourT=0;
  /* the bottle held under the water of its own cabin: what runs in at its mouth runs in at the hole in the ceiling, and so there is always more */
  const can=S.jug==='empty'&&S.level<CEIL,want=can?dipT:0;dip+=clamp(want-dip,-1.5*dt,1.1*dt);const was=drink;drink=can&&dip>.93;if(drink!==was){sfx.plop();puff(drink?420:900,.7,.5)}
  if(drink){if((bubT-=dt)<0){bubT=.10+Math.random()*.22;hit(260+Math.random()*420,.09,.16,'sine',1.7)}S.level=Math.min(CEIL,S.level+dt*mix(.16,.34,sstep(.5,1.5,S.level)));if(S.level>=CEIL){dipT=0;drag.clear();tilting=null;S.tr=S.tp=0;sfx.plop()}}
  /* full to the ceiling: there is only one way left for it, and it takes you along */if(S.level>=CEIL&&S.level<LIP){const was=S.level;S.level=Math.min(LIP,was+dt*(.24+.42*sstep(CEIL,3,was)));lookT={y:Math.PI-S.wall*Math.PI/2,p:-.2,k:0};if((bubT-=dt)<0){bubT=.09+Math.random()*.16;hit(300+Math.random()*380,.09,.14,'sine',1.7)}if(was<3.45&&S.level>=3.45){sfx.plop();puff(700,.5,.4);splash(34,.26)}}
  if(!picking){const lift=liftOf(),drop=Math.max(0,lift+EYE.y-.240-(S.level-.185))*ease(dip);S.duck=Math.min(.62,drop*.66);armDn=drop-S.duck}
  const fl=run||drink?.75+S.level*.12:0;S.flow+=(fl-S.flow)*(1-Math.exp(-dt*(run||drink?6:9)));
  S.wvr=sp(S.wr,S.wvr,r,30,2.2);S.wr+=S.wvr*dt;S.wvp=sp(S.wp,S.wvp,p,30,2.2);S.wp+=S.wvp*dt;const fk=1-.75*(S.float||0);
  U.n.value.set(-Math.sin(clamp(S.wr,-.4,.4)*fk),1,-Math.sin(clamp(S.wp,-.4,.4)*fk)).normalize();U.lv.value=S.level>.003?S.level:-9;U.t.value=T%600;U.flow.value=S.flow;for(const r of[A,B,C2])r.w.lv.value=U.lv.value;
  if(pourG&&AC)pourG.gain.setTargetAtTime(S.flow*.34,AC.currentTime,.15);if(S.flow>.4)S.shake=Math.max(S.shake,.04*S.flow)}
 S.float=sstep(1.1,1.5,S.level);S.lift=liftOf()+(S.float?Math.sin(T*1.3)*.012*S.float*(S.fin?0:1):0);
 if(S.jug==='room'&&S.door>=1&&!S.glow&&!focus&&!walkTo&&!picking&&((S.wall%4)+4)%4===0&&Math.abs(S.x-.10)<.42){if((asideT+=dt)>1){asideT=0;aside()}}else asideT=0;
 hk=clamp(hk+dt*1.1,0,1);{const d=S.wall-S.vw;S.vw+=d*(1-Math.exp(-dt*7));if(Math.abs(d)<.002)S.vw=S.wall}
 S.lid=1-corkP;adapt+=(Math.min(1,S.lit*1.2)-adapt)*(1-Math.exp(-dt*(S.lit>.5?2.2:4)));S.shake*=Math.exp(-dt*5);U.lit.value=S.lit;U.can.value=(S.level>1.05?Math.max(0,1-(S.level-1.0)*8):1)*(1+(calm?0:.07*Math.sin(T*11)+.05*Math.sin(T*17.3)*Math.sin(T*3)));U.hole.value=S.lid*(.3+.7*S.lit);
 const[s0,spd]=move(dt);if(S.end)ending(dt);posture(dt,spd);if(leaving()&&!S.end){settleB();outTick(dt);if(Wz.land&&Wz.pt-Wz.lt>1.7)startLoop()}if(Math.floor(stride/Math.PI+.5)!==s0&&spd>.2&&!S.end){if(S.level>.1)puff(700+Math.random()*300,.25,.2);else{hit(95+Math.random()*20,.09,.22);puff(1400,.04,.05)}}
 if(end){buttons();settle(dt)}}
let dip=0,dipT=0,drink=false,bubT=0;const JUGFUL=.46;let pouring=false,pourT=0,asideT=0;
const mid4=new THREE.Matrix4(),s26=new THREE.Matrix4().makeScale(SC,SC,SC);
/* your head never goes through the hole in this picture: from there on the one in the bottle goes instead */const liftOf=()=>Math.max(0,Math.min(S.level,2.35)-1.40),settleB=()=>mB.copy(btl).multiply(s26);
function settle(){if(!A)return;pose(A);pose(B);place(A,m4.identity());settleB();place(B,mB);if(S.end){pose(C2);place(C2,mid4.copy(mB).multiply(mB))}
 const set=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.updateMatrixWorld(true)};set(bA,btl);set(bB,mid4.copy(mB).multiply(btl));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(mB).invert());
 cork.visible=twine.visible=corkOff<.9;{const c=corkAt(corkP);cork.matrixAutoUpdate=false;c.o.y-=corkOff*corkOff*1.3;cork.matrix.compose(c.o,c.Q,V(1,1,1));cork.updateMatrixWorld(true);const k=Math.round(corkP*200)+corkW+corkOff*9;if(k!==twK){twK=k;tie(c)}set(twine,btl)}
 /* what the hand holds follows the fingers; out of their way, it lies in the palm */
 const kind=S.end?null:having()==='key'?'key':S.jug==='hand'||S.jug==='done'?'jug':null;iKey.visible=kind==='key'&&(!picking||S.found);iJug.visible=kind==='jug';stream.visible=false;const e=body.quaternion.clone().multiply(q0.setFromAxisAngle(V(0,1,0),Math.PI));
 if(iKey.visible){const c=arm.R.curl.clone().applyQuaternion(RH.q),n=arm.R.p.clone().applyQuaternion(RH.q),f=arm.R.f.clone().applyQuaternion(RH.q),pinP=RH.at.clone().addScaledVector(upA(),-KG),pal=V().setFromMatrixPosition(sk.by['finger4-1.R'].matrixWorld).addScaledVector(n,.021).addScaledVector(f,.004).addScaledVector(c,-.004),qp=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V().crossVectors(c,n),c,n)),k=RH.tuck,q=e.clone().slerp(q0.setFromRotationMatrix(btl),Math.abs(RH.x)<.02?1-sstep(.02,.08,RH.y):0);
  if(Math.abs(RH.x)<.02&&RH.y<.03&&!RH.ok){const m=neck0(),a=1-sstep(.012,.03,RH.y);pinP.lerp(off(m,0,RH.y-KG),a)}iKey.matrixAutoUpdate=false;iKey.matrix.compose(pinP.lerp(pal,k),q.slerp(qp,k),V(1,1,1));iKey.updateMatrixWorld(true)}
 if(iJug.visible){const q=e.multiply(q1.setFromAxisAngle(V(0,0,1),RH.tip*1.0));iJug.matrixAutoUpdate=false;iJug.matrix.compose(RH.at.clone().sub(V(.098,.125,0).multiplyScalar(JS).applyQuaternion(q)),q,V(JS,JS,JS));iJug.updateMatrixWorld(true);
  if(pouring){stream.visible=true;const tip=V(-.066,.226,0).applyMatrix4(iJug.matrix),m=wq(0,.10,0),L=Math.max(.02,tip.y-m.y);stream.matrixAutoUpdate=false;stream.matrix.compose(V(mix(tip.x,m.x,.6),tip.y,mix(tip.z,m.z,.6)),q1.identity(),V(1,L*Math.min(1,pourT*5+.2),1));stream.updateMatrixWorld(true)}}}
/* the world outside the bottle you are in is this one, 26 times as large. x: where in this one your place in it is */
function outer(x){const o=x.clone().invert();put_(big,o);big.inv.value.copy(x);put_(gG,mid4.copy(o).multiply(btl));gG.glass.forEach(m=>m.material.uniforms.inv.value.copy(x));return o}
let twK=-1;
/* a string from the neck to the cork */
function tie(c){const I=btl.clone().invert(),e=V(0,.028,0).applyQuaternion(c.Q).add(c.o).applyMatrix4(I),a=V(e.x,0,e.z);if(a.length()<.004)a.set(0,0,1);a.normalize().multiplyScalar(.0172);a.y=.1335;const m=a.clone().lerp(e,.5);m.y-=.010*(1-corkP);m.addScaledVector(V(a.x,0,a.z).normalize(),.010);twine.children[0].geometry.dispose();twine.children[0].geometry=dress(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a,m,e]),14,.0009,5),[.75,.62,.42])}
