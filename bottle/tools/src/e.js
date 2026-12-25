
/* ---------- picture ---------- */
const DPR=Math.min(devicePixelRatio||1,2),fit=n=>Math.min(DPR,Math.sqrt(n/(innerWidth*innerHeight)));
let ratio=fit(matchMedia('(pointer:coarse)').matches?1.0e6:2.2e6),w=1,h=1,expo=6,adapt=1,hk=0,pk=0,pz=0,sized='';
/* where on the page each picture goes: the cabin, and the hands with the bottle ([x, y from the top, width, height]) */
const box_=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));let rD=[0,0,1,1],rA=[0,0,1,1];
function layout(){w=innerWidth;h=innerHeight;const key=[w,h,ratio].join();if(key!==sized){sized=key;R.setPixelRatio(ratio);R.setSize(w,h,false)}VH.value=h*ratio/2;
 const full=[0,0,w,h],tall=w/h<1,k=ease(hk),a=tall?[0,56,w,h*.88-56]:[w*.06,30,w*.88,h-40],b=tall?[0,50,w,h*.555-94]:[0,30,w*.60,h-40];
 rD=box_(box_(a,b,k),full,ease(fk));rA=box_(tall?[0,h*.555,w,h*.445]:[w*.58,h*.10,w*.42,h*.86],full,ease(pk));
 cD.aspect=rD[2]/rD[3];const see=Math.max(3.02,3.72/cD.aspect);cD.fov=mix(2*Math.atan(see/2/9.4)/RAD,38,ease(fk));cD.near=mix(3,.05,Math.min(1,fk*4));cD.updateProjectionMatrix();
 cA.aspect=rA[2]/rA[3];cA.fov=mix(clamp(2*Math.atan(Math.max(.150,.176/cA.aspect)/.49)/RAD,20,70),46,ease(pk));cA.updateProjectionMatrix()}
const port=(r,on=true)=>{R.setViewport(r[0],h-r[1]-r[3],r[2],r[3])};
const ndc=(x,y,r)=>new THREE.Vector2((x-r[0])/r[2]*2-1,1-(y-r[1])/r[3]*2),spot=(p,c,r)=>{const n=p.clone().project(c);return{x:r[0]+(n.x+1)/2*r[2],y:r[1]+(1-n.y)/2*r[3],b:n.z>1}};
function aim(){layout();/* the hands: from your own eyes, always at the bottle */
 const j=calm?0:S.shake,jit=s=>V((Math.random()-.5)*j*s,(Math.random()-.5)*j*s,(Math.random()-.5)*j*s);
 cA.position.copy(eyeP).add(jit(.010));cA.up.set(0,1,0).applyQuaternion(body.quaternion);cA.lookAt(wq(0,.055,0).add(V(0,.011,0).applyQuaternion(body.quaternion)));bA.glass.forEach(m=>m.visible=pk<.5);
 if(pk>0){const k=ease(pk),z=ease(pz),sx=S.shelf.x*SC,e=wq(mix(sx*.45,sx,z),mix(.285,.182,z),mix(-.085,-.056,z)),at=wq(mix(sx*.45,sx,z),mix(.035,.081,z),mix(-.010,-.0595,z)),up=V(0,0,-1).applyQuaternion(btQ),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(e,at,up));cA.position.lerp(e,k);cA.quaternion.slerp(q,k)}cA.updateMatrixWorld(true);
 /* the cabin: from outside, one side open. it leans the way the bottle leans */
 const a=S.vw*Math.PI/2,out=V(-Math.sin(a),0,Math.cos(a)),lx=S.roll*Math.cos(a)+S.pitch*Math.sin(a),lz=-S.roll*Math.sin(a)+S.pitch*Math.cos(a),el=.17+lz*.30;
 cD.position.copy(out).multiplyScalar(11.2*Math.cos(el)).add(V(0,1.30+11.2*Math.sin(el),0)).add(jit(.05));cD.up.set(0,1,0);cD.lookAt(0,1.30,0);cD.quaternion.multiply(q0.setFromAxisAngle(V(0,0,1),lx*.55+Math.PI*S.flip));focusCam();cD.updateMatrixWorld(true)}
const cutNow=()=>{const a=((S.vw+2)%4+4)%4,n=Math.floor(a+.12)%4,m=Math.ceil(a-.12)%4;return n===m?[n]:[n,m]};
let tick=0,shOnce=false,shKey='',flashV=0;
const fpHead=v=>A.head.value=v?1:0;
function render(){if(!HD){layout();return}tick++;R.info.reset();DAY.value=0;aim();
 if(S.lit>0||!shOnce){if(!shOnce){cutWalls(A,[]);castShadows(shS,n=>n==='static');shOnce=true}const key=[S.shelf.x,S.trunk.z,S.chair.x,S.ball.x,S.door,S.lidO,S.ins,S.key?.y,S.key?.z,S.bt,S.found,S.x,S.z,S.yaw,stride,S.lift,btP.y,S.jug,S.dr.desk,S.dr.bed,S.cab,S.pp?.y,S.roll,S.pitch,focus?1:0].map(v=>typeof v==='number'?Math.round(v*300):v).join();
  if(key!==shKey){shKey=key;A.head.value=0;cutWalls(A,[]);castShadows(shD,n=>n!=='static'&&n!=='lamp'&&n!=='pane'&&n!=='lid')}}
 const f=S.flash||0;if(f!==flashV){flashV=f;$('flash').style.opacity=f}U.ex.value=(S.end?.ex??expo*1.35)*mix(4.2,1,clamp(adapt,0,1))*(focus?.id==='me'?mix(1,.4,ease(fk)*S.lit):1);
 R.setRenderTarget(null);R.setViewport(0,0,w,h);R.setClearColor('#07090d',1);R.clear();
 const kids=A.g.children,vis=kids.map(o=>o.visible);
 for(const[b,g]of[[bA,glassMid],[bB,glassLow]])for(const m of b.glass)m.geometry=S.end?glassGeo:g;
 if(S.end){coarse(B,false);C2.g.visible=B.g.visible=bA.visible=true;fpHead(false);cutWalls(A,[0,3]);cutWalls(B,[0,3]);cutWalls(C2,[0,3]);drawEnd()}
 else{const cut=cutNow();C2.g.visible=false;bB.visible=true;coarse(B,true);
  if(pk<.99){/* the cabin */B.g.visible=false;coarse(A,fk<.02);fpHead(false);cutWalls(A,fk>.3?WD.map((f,i)=>f(cD.position.toArray())<.03?i:-1):cut);const me=!focus||fk<.25||focus.id==='me';A.o.me.visible=me;const bv=[bA.visible,cork.visible];bA.visible=me&&!(focus&&fk>.25)&&(S.have||S.lidO>0);if(focus&&fk>.25)cork.visible=false;port(rD);R.render(scene,cD);bA.visible=bv[0];cork.visible=bv[1];A.o.me.visible=true}
  if(S.have&&hk>.02&&fk<.02){/* the hands */if(pk>.01)R.clear();else R.clearDepth();B.g.visible=true;bA.visible=true;fpHead(true);cutWalls(B,pk>.3?[]:cut);kids.forEach(o=>o.visible=o===A.o.me);port(rA);R.render(scene,cA);kids.forEach((o,i)=>o.visible=vis[i])}}
 R.setViewport(0,0,w,h)}

/* ---------- words ---------- */
let sayT=0;function say(s,d=3.4){$('say').textContent=s;$('say').classList.add('on');sayT=d}
const HINTS=[['暗い部屋で、何かが光って揺れている。','ランプのひもだ。近づいて触れてみよう。'],
 ['トランクに、錨のしるしの錠がかかっている。同じしるしが、どこかにないだろうか。','トランクの上の壁に、紙が貼ってある。描いてある物を、部屋の四方の壁で数えよう。','丸窓は3つ、小さな丸い計器は2つ、車輪つきの本棚は4段。324に合わせる。'],
 ['瓶の中に、この部屋と自分がいる。手には、取れた上着のボタン。','「ボタンを入れる」を押してみよう。瓶の口は、この部屋の天井の穴だ。'],
 ['トランクの留め金が外れた。もう、床に固定されていない。','瓶を傾けると、この部屋の物も滑る。','瓶の上で指を上へ動かす。トランクが奥へ滑って、下から赤い蝋のかたまりが出てくる。触れて拾う。'],
 ['出口らしい扉は、板でふさがれている。ほかに扉はないだろうか。','本棚には車輪がついている。','奥に本棚が見える向きで、瓶の上の指を右へ動かす。本棚が滑って、裏の扉が出てくる。'],
 ['本棚の裏の扉は、鍵穴が大きすぎる。でも形は、小さな鍵と同じだ。','小さな鍵は、赤い蝋に埋まっている。蝋は熱に弱い。','机のろうそくに触れる。'],
 ['蝋は溶けた。鍵が使える。','瓶に入れたボタンは、この部屋でどうなった?','「小さな鍵を入れる」を押す。'],
 ['巨大な鍵は、重くて持てない。','滑らせればいい。鍵穴は扉の足もとにある。','奥に扉が見える向きで、瓶の上の指を上へ動かす。'],
 ['扉とガラスのすきまに、何か置いてある。','木箱の上に、豆粒のような紙がある。触れて拾う。'],
 ['紙の字は、小さすぎて読めない。','小さな鍵は、瓶に入れたらどうなった?','「小さな紙を入れる」を押す。落ちてきた巨大な紙に触れると読める。'],
 ['しるしと数字の表だ。しるしが3つ並んだ物が、どこかにあるはず。','自分では見えない場所に、書いてある。でも、いまは自分を外から見ている。','部屋の自分に触れると、額に月、魚、星のしるしがある。','表で数字に直すと269。机の左上の引き出しの錠に合わせる。'],
 ['引き出しの絵は、本棚を真上から見ろと言っている。','この部屋を上から見られる物を、手に持っている。','「上からのぞく」を押すと、本棚の上に、しるしと矢印がある。絵の順に、その矢印の向きへ瓶を傾ける。','錨は右、波は上、月は下、星は左。奥に本棚が見える向きで、1回ごとに指を離して、右、上、下、左の順に傾ける。'],
 ['壁の戸棚の中に、レバーがある。','机と同じ壁にある戸棚だ。触れるとレバーが動く。'],
 ['寝台の引き出しから、錠が出てきた。数字は、戸棚の絵が教えてくれる。','ランプを消すと、見えるものがある。','ランプのひもに触れて消し、部屋を回して4面の壁を見る。点の数が、読む順番。','5183に合わせる。'],
 ['寝台の引き出しが開いた。','水差しに触れて、手に取る。'],
 ['出口は、天井の穴しかない。でも高すぎる。','体を浮かせるものがあればいい。','「水差しを注ぐ」を押す。'],
 ['水が足りない。天井から、ときどき1滴落ちてくるのはなぜだろう。','瓶に入った水は、この部屋に落ちてくる。この部屋の水を、瓶に入れたらどうなるだろう。','栓を抜いたまま、部屋の水に触れる。'],
 ['水は増え続ける。','瓶を水から引き上げれば、滝は止まる。','瓶に触れて、引き上げる。'],
 ['天井の穴までは、あと少し届かない。','水ごと、外へ流れ出られないだろうか。瓶の水を出すときは、どうする?','栓に触れて閉めておく。それから、瓶の上で指を大きく上へ動かして、逆さにする。'],
 ['部屋がさかさまになった。水は天井の側にたまっている。','水をせき止めているのは、丸い板だけだ。','瓶に触れて、栓を抜く。']];
const step=()=>S.flip>.5?19:S.top?18:S.dunk>.5?17:!S.lamp1?0:S.btn==='hand'?2:!S.ul.trunk?1:!S.found?3:S.jug==='gone'?16:S.jug==='hand'?15:S.shelf.x<.95&&S.ins<1?4:!S.key?(S.wax>0?5:6):S.ins<1?7:S.paper==='room'?8:S.paper==='hand'?9:!S.ul.desk?10:!S.cab?11:!S.lever?12:!S.ul.bed?13:14;
let hs=-1,hl=0;const hintUI=()=>{const s=step();if(s!==hs){hs=s;hl=0}$('ht').textContent=HINTS[s][hl];$('hmore').hidden=hl>=HINTS[s].length-1;$('hint').hidden=false};
$('bhint').onclick=hintUI;$('hmore').onclick=()=>{hl++;hintUI()};$('hclose').onclick=()=>$('hint').hidden=true;
$('bmute').onclick=()=>{sound=!sound;$('bmute').textContent=sound?'音を消す':'音を出す';$('bmute').setAttribute('aria-pressed',!sound);if(out)out.gain.value=sound?.7:0};
function restart(){S=fresh();corkP=1;hs=-1;anims.length=0;busy=0;focus=null;fk=pk=pz=hk=0;dialsAt();corkBusy=false;hand=null;itemA=null;walkTo=null;drag.clear();shKey='';forget();$('end').hidden=true;$('hint').hidden=true;$('bar').classList.add('on');$('pad').classList.add('on')}
$('bre').onclick=restart;$('again').onclick=()=>{audio();restart()};
function buttons(){const s=(i,v)=>{if($(i).hidden!==!v)$(i).hidden=!v},free=!S.fin&&!S.dunk&&S.flip<.1&&!itemA&&!focus&&!S.melt,tx=(i,v)=>{if($(i).textContent!==v)$(i).textContent=v};s('hold',!!focus||!!S.peer);tx('hold','戻る');
 s('peer',S.have&&free&&S.hold>.6&&!S.top&&!S.peer);const it=free&&!S.peer,go=!focus&&!S.fin&&S.flip<.1&&!S.dunk&&!S.melt&&!S.peer&&!itemA;s('tl',go);s('tr',go);s('useBtn',S.btn==='hand'&&S.lit>.5&&it);s('useKey',S.found&&!S.key&&it);s('usePaper',S.paper==='hand'&&it);s('useJug',S.jug==='hand'&&it)}

/* ---------- things that take time ---------- */
const anims=[];const tween=(d,f)=>new Promise(r=>anims.push({t:0,d,f,r}));function tweens(d,f){return tween(d,f)}
let corkP=1,corkBusy=false,itemA=null;
const raise=()=>{S.hTo=1;S.peer=0};
async function toggleCork(){if(corkBusy||S.dunk||S.melt)return;const open=S.cork===1;if(open&&S.flip>.9){finale();return}corkBusy=true;const at=()=>V(0,.18,0).applyMatrix4(btl);
 hand={p:at(),k:0,c:.7};await tween(.28,k=>{hand.p=at();hand.k=k});if(open){S.cork=0;sfx.pop();S.lidHit=.09}else S.cork=1;await tween(.55,k=>{S.lid=open?ease(k):1-ease(k);hand.p=at().add(V(0,.05*Math.sin(k*3.14),0));hand.k=1-k*k});hand=null;if(!open){sfx.click();sfx.thud(.7);S.shake=.3}corkBusy=false}
$('hold').onclick=()=>{sfx.click();if(focus)unlook();else S.peer=0};$('peer').onclick=()=>{S.peer=1;S.wall=0;S.vw=Math.round(S.vw/4)*4;if(S.peer&&!S.seen.peer){S.seen.peer=1;say('天井のない部屋を、上から見下ろす。触れると近づく。',4)}};
/* the lump of wax over the candle on the desk */
async function melt(){if(S.melt)return;if(!S.found||!S.wax){zoom('candle',S.wax?'ろうそくが燃えている。蝋が、ゆっくり溶けていく。':'ろうそくが燃えている。');return}
 S.melt=1;zoom('candle');say('蝋のかたまりを、火にかざす。',3);const a=FLAME.clone().add(V(-.17,.02,.06)),b=FLAME.clone().add(V(0,.078,0));itemA={kind:'key',p:a.clone(),k:0,tip:0};
 await act(1.3,k=>itemA.p.lerpVectors(a,b,ease(k)));await act(2.8,k=>{S.wax=1-k;itemA.p.copy(b).add(V(Math.sin(T*2)*.002,0,0));if(Math.random()<.04)sfx.drip(.4)});S.wax=0;sfx.ting(.8);say('蝋が溶けて、小さな鍵が出てきた。',4);await act(1.5,k=>{const q=ease(clamp(k*2-1,0,1));itemA.p.lerpVectors(b,a,q)});itemA=null;S.melt=0;unlook()}
const mouthP=()=>V(0,.155,0).applyMatrix4(btl);
async function carry(kind){if(itemA||corkBusy)return;if(kind==='key'&&S.wax>0){sfx.click();say('鍵は、赤い蝋のかたまりに埋まっている。先に蝋を取りたい。',4);return}if(S.cork){await toggleCork();if(S.cork||itemA)return}
 const pap=kind==='paper',btn=kind==='btn',key=kind==='key'||pap||btn;itemA={kind,p:V(),k:0,tip:0};const from=()=>bodyToRoom(V(-.30,EYE.y-.42-(S.duck||0),.34)),to=()=>mouthP().add(key?V(0,.075,0):V(.13,.035,0).applyQuaternion(btQ));hand={p:V(),k:0,c:.9};
 await tween(1.15,k=>{const q=ease(k);itemA.p.lerpVectors(from(),to(),q);itemA.p.y+=Math.sin(q*3.14)*.06;itemA.k=q;hand.k=Math.min(1,k*4);hand.p.copy(itemA.p)});
 if(key){await tween(.3,()=>{itemA.p.copy(to());hand.p.copy(itemA.p)});if(btn){sfx.ting(.3);S.btn='gone';S.bt=.001;act(3.6,k=>S.bt=Math.max(.001,k)).then(()=>{say('瓶に入れたボタンが、巨大になって、この部屋に落ちてきた。',5);nudge()});later(()=>{sfx.boom();sfx.thud(.8);S.shake=1},840)}else if(pap){S.paper='gone';const g=S.x*S.x+S.z*S.z<.7&&S.z<.2;S.pp={x:0,z:0,y:MOUTH-.3,v:.3,t:0,gx:.05,gz:g?.55:-.45,a:0,b:0,r:0}}else{sfx.ting(.5);S.key={y:MOUTH,z:0,v:0,lie:0,n:0,vz:0}}itemA=null;tween(.6,k=>{if(hand)hand.k=1-k}).then(()=>hand=null);
  /* look up from the bottle: it is coming down here too */const l=Math.hypot(S.x,S.z);if(btn)walkTo={x:-.15,z:-.95,t:3,path:null};else if(l<.95)walkTo={x:S.x/(l||1)*1.0,z:(S.z||.1)/(l||1)*1.0,t:4.6,path:null};lookT={y:Math.atan2(S.x,S.z),p:.28,k:-.9,z:1};later(()=>lookT={y:Math.atan2(S.x,S.z),p:-.55,k:0},900)}
 else{S.jug='pour';await tween(.5,k=>{itemA.tip=k;itemA.p.copy(to());hand.p.copy(itemA.p)});S.goal=.5;await tween(4.2,()=>{itemA.p.copy(to());hand.p.copy(itemA.p)});S.jug='gone';S.dropIn=1.6;await tween(.6,k=>{itemA.tip=1-k;itemA.p.lerpVectors(to(),from(),k);hand.p.copy(itemA.p);hand.k=1-k*k});itemA=null;hand=null;say('水は、ひざまで。',3)}}
$('useBtn').onclick=()=>carry('btn');$('useKey').onclick=()=>carry('key');$('usePaper').onclick=()=>carry('paper');$('useJug').onclick=()=>carry('jug');
/* the bottle under the water of its own room: what runs in runs down from the ceiling, and runs in again */
function dunk(){if(S.dunk||S.top)return;if(S.cork){raise(true);say('瓶を沈めても、栓がしまっていて水が入らない。');return}S.sunk=1;S.hTo=1;lookT={y:S.yaw,p:-.62,k:0};S.dunk=.001;tween(1.3,k=>S.dunk=ease(k)).then(()=>{sfx.plop();S.rise=1;S.goal=TOP;S.full=0})}
const TOP=2.42;
function liftUp(){if(S.up)return;S.up=1;sfx.plop();S.goal=S.level;tween(1.0,k=>S.dunk=1-ease(k)).then(()=>{S.dunk=0;S.sunk=0;S.up=0;if(S.level>TOP-.1){S.top=1;S.hTo=1;say('水が止まった。天井の穴には、あと少し届かない。',4)}else say('水が止まった。まだ低い。')})}
async function flipOver(){if(S.over)return;S.over=1;if(!S.cork){sfx.plop();puff(500,1.4,.7);tween(1.6,k=>{S.pitchX=Math.sin(k*3.14)*1.3;S.level=mix(TOP,1.2,ease(k));S.goal=S.level;S.flow=Math.sin(k*3.14)}).then(()=>{S.over=0;S.top=0;S.pitchX=0;say('栓が開いていて、口から水がこぼれてしまった。水はまた増やせる。',5)});return}
 raise(true);sfx.boom();say('部屋が、ひっくり返る。',3);await tween(3.2,k=>{const q=ease(k);S.flip=q;S.shake=Math.max(S.shake,.5*Math.sin(k*3.14));S.flash=.0;S.x=mix(S.x,0,.03);S.z=mix(S.z,.10,.03)});S.shake=.8;sfx.thud(1);later(()=>{if(S.flip>.9&&!S.fin)say('水が、足もとの丸い板を押している。',4)},900)}
function finale(){S.fin=1;S.cork=0;sfx.pop();sfx.boom();S.shake=1.6;$('bar').classList.remove('on');$('pad').classList.remove('on');forget();
 tween(1.9,k=>{S.lid=ease(clamp(k*2,0,1));S.shake=1;S.gulp=ease(k);S.flash=ease(clamp((k-.45)/.5,0,1))}).then(()=>{S.gulp=0;Object.assign(S,{level:0,goal:0,flow:0,rise:0,top:0,flip:0,over:0,lid:1,x:0,z:.45,yaw:0,look:-.10,hold:1,hTo:1,pitch:0,roll:0,tr:0,tp:0,shake:0,lift:0,duck:0});S.trunk.z=Math.min(S.trunk.z,1.38);S.end={u:.0,t:0,n:0,beach:0,hold:0,ex:expo};tween(1.6,k=>S.flash=1-ease(k))})}

/* ---------- hands and feet of the player ---------- */
const drag=new Map();let walkTo=null,lookT=null;const keys={};
const scr=p=>spot(p,cD,rD),scrA=p=>spot(p,cA,rA),wq=(x,y,z)=>V(x,y,z).applyMatrix4(btl);
const onBottle=(x,y)=>{if(!S.have||hk<.5)return null;const c=scrA(wq(0,.055,0)),e=scrA(wq(0,.055,0).add(V(.115,0,0).applyQuaternion(cA.quaternion))),r=Math.abs(e.x-c.x),k=scrA(wq(0,.158,0));if(Math.hypot(k.x-x,k.y-y)<Math.max(30,r*.36))return'cork';return Math.abs(x-c.x)<r*1.5&&Math.abs(y-c.y)<r*1.15?'bottle':null};
const ray=new THREE.Raycaster();
const hitBox=(lo,hi)=>{const t=ray.ray.intersectBox(new THREE.Box3(V(...lo),V(...hi)),V());return t?t.distanceTo(ray.ray.origin):1e9};
/* what can be touched: a box, how near you must stand, what happens */
const THINGS=()=>{const f=U.lv.value,L=[];const add=(n,lo,hi,at,go)=>L.push({n,lo,hi,at,go});
 add('cord',S.lit?[.76,1.20,-.60]:[.62,1.55,-.75],S.lit?[.87,2.02,-.49]:[1.0,2.15,-.38],[.66,.02],pull);
 const z=S.trunk.z;add('trunk',[-1.0,0,z-.24],[-.24,.62,z+.24],[-.55,z-.62],()=>{if(!S.ul.trunk)useLock('trunk');else zoom('trunk','空のトランクだ。底に、瓶の形のくぼみがある。')});
 if(z>.95)add('count',[-.76,1.03,1.74],[-.48,1.30,1.8],[-.45,.92],()=>look('count'));
 if(!S.found&&z<1.02)add('key',[-.80,0,1.22],[-.44,.16,1.58],[-.5,.95],()=>{S.found=1;sfx.ting(1);say('赤い蝋のかたまりを拾った。小さな鍵が埋まっている。',4);S.seen.key=1});
 if(S.bt>=1)add('btn',[BTN[0]-.2,0,BTN[1]-.2],[BTN[0]+.2,.08,BTN[1]+.2],[.62,1.2],()=>zoom('btn','瓶に入れたボタンだ。小さかったのに、鍋のふたほどある。'));
 add('bed_',[-1.8,0,-1.75],[-.93,.75,.30],[-.45,-.6],()=>zoom('bed_',S.shut>=1?'寝台だ。引き出しに、月のしるしの錠がある。':'寝台だ。下に引き出しがある。'));
 add('chair',[S.chair.x-.22,0,.18],[S.chair.x+.22,.95,.64],[S.chair.x-.3,-.15],()=>zoom('chair','木の椅子だ。瓶を傾けると、床を滑る。'));
 add('ball',[S.ball.x-.14,0,-1.24],[S.ball.x+.14,.28,-.96],[S.ball.x-.1,-.7],()=>zoom('ball','ガラスの浮き玉だ。瓶を傾けると転がる。'));
 if(S.lit)add('lamp',[.52,1.86,-.73],[.76,2.30,-.37],[.5,.1],()=>zoom('lamp','つり下げたランプ。瓶を傾けると揺れる。'));
 const sx=S.shelf.x;add('shelf',[sx-.5,0,-1.78],[sx+.5,2.1,-1.38],[sx,-.75],()=>zoom('shelf',sx<.9?'車輪のついた本棚。手で押しても動かない。':'本棚は、壁の端で止まっている。'));
 if(sx>.9){if(S.paper==='room'&&S.door>.8)add('tiny',[.0,0,-2.15],[.32,.32,-1.85],[.1,-1.15],()=>{S.paper='hand';puff(900,.1,.2);say('豆粒のような紙を拾った。字が小さすぎて、読めない。',4)});
  add('door',[-.42,0,S.door>.8?-2.6:-1.86],[.42,2,S.door>.8?-2.4:-1.74],[0,-1.0],()=>zoom('door',S.door>.8?'外じゃない。ガラスの壁だ。向こうに、巨大な部屋がある。':S.found?'鍵穴が、人の頭ほどある。小さな鍵では、まるで合わない。':'扉だ。鍵穴が、人の頭ほどある。'))}
 if(S.dr.desk<1)add('ldesk',[1.09,.55,-.29],[1.2,.75,.09],[.66,-.1],()=>useLock('desk'));else add('card',[.86,.5,-.29],[1.2,.75,.09],[.60,-.1],()=>look('card'));
 if(S.dr.bed<1)add('lbed',[-.99,.12,-1.06],[-.87,.39,-.39],[-.38,-.725],()=>{if(S.shut>=1)useLock('bed');else zoom('bed','引き出しは開かない。月のしるしの金具が、何かを隠している。')});else if(S.jug==='room')add('jug',[-.95,.1,-1.06],[-.55,.42,-.39],[-.30,-.725],()=>{S.jug='hand';sfx.ting(.7);say('水差しだ。水が少し残っている。')});
 add('cab',[1.58,1.2,1.18],[1.8,1.72,1.62],[.70,1.40],()=>{if(!S.cab){zoom('cab','壁の戸棚。取っ手がない。瓶と、4つの矢印のしるしがある。',4);return}if(S.cab<1)return;if(!S.lever){S.lever=.001;look('cab');later(()=>act(.6,k=>S.lever=Math.max(.001,k)).then(()=>{sfx.thud(.6);later(()=>{sfx.click();act(.7,k=>S.shut=k).then(()=>say('どこかで、金具の外れる音がした。寝台のほうだ。',5))},700)}),700);return}look('cab')});
 add('candle',[1.49,.80,-.21],[1.70,1.10,.07],[1.0,-.58],melt);
 if(S.pp&&S.pp.y<.1&&S.level<.3)add('paper',[S.pp.x-.36,0,S.pp.z-.47],[S.pp.x+.36,Math.max(.03,f+.03),S.pp.z+.47],[S.pp.x,S.pp.z+.72],()=>look('paper'));
 if(S.key&&S.ins===0&&S.key.lie>=1)add('bigkey',[-.36,0,S.key.z-.75],[.36,.2,S.key.z+.75],[.0,S.key.z+1.0],()=>zoom('bigkey','巨大な鍵だ。重くて、びくともしない。'));
 if(f>.1)add('water',[-1.8,f-.04,-1.8],[1.8,f+.01,1.8],null,()=>{if(S.have)dunk()});
 for(const[n,a,b,c]of[['winS',[-.30,1.25,1.72],[.22,1.8,1.9],[-.04,1.15]],['winE',[1.7,1.3,.13],[1.9,1.75,.57],[.95,.35]],['winW',[-1.9,1.3,-.97],[-1.7,1.75,-.53],[-.75,-.75]]])add(n,a,b,c,()=>zoom(n,'丸窓の外は、まっ暗だ。'));
 add('nail',[.35,0,1.68],[1.25,2.05,1.85],[.8,1.1],()=>zoom('nail','板でふさがれた扉。びくともしない。'));
 add('desk',[1.1,.0,-.36],[1.8,.80,1.06],[.72,-.05],()=>zoom('desk','航海日誌がある。「瓶にしたことは、この部屋にも起きる」'));
 add('sketch',[-1.85,1.38,.15],[-1.72,1.86,.55],[-.75,.35],()=>zoom('sketch','瓶の中に部屋がある絵。その部屋の人も、瓶を持っている。'));
 add('hole',[-.42,2.68,-.42],[.42,2.9,.42],[0,.5],()=>zoom('hole',S.lid>.5?'穴の向こうで、巨大な何かが動いた。':'天井に、丸い板がはまっている。瓶の栓に似ている。'));
 if(S.lit||S.have){const y=S.lift||0;add('me',[S.x-.24,y+.05,S.z-.24],[S.x+.24,y+1.68,S.z+.24],null,()=>{if(!S.lit){say('自分だ。暗くて、よく見えない。');return}look('me');lookT={y:Math.atan2(-(BULB.x-S.x),-(BULB.z-S.z)),p:.12,k:0};say(S.pp?'自分だ。額に、しるしが3つある。':'自分だ。額に、見覚えのないしるしがある。',4)})}
 /* what hangs on the side you look through cannot be touched */const gone=focus?[]:[['shelf','door','tiny'],['cab','winE'],['count','nail','winS'],['sketch','winW']][((S.wall+2)%4+4)%4];return L.filter(o=>!gone.includes(o.n))};
function pull(){sfx.click();if(S.lit){if(S.lit<1)return;S.lvr+=1;act(.12,k=>S.lit=1-k).then(()=>{S.lit=0;say('暗闇で、壁の数字が光りだした。',4)});hand={p:V(.8,1.40,-.55),k:0,c:.9};tween(.3,k=>hand&&(hand.k=k)).then(()=>tween(.35,k=>hand&&(hand.k=1-k))).then(()=>hand=null);return}S.lamp1=1;S.lit=.01;hand={p:V(.8,1.80,-.55),k:0,c:.9};tween(.35,k=>hand&&(hand.k=k)).then(()=>tween(.4,k=>hand&&(hand.k=1-k))).then(()=>hand=null);tween(.6,k=>S.lit=k<.25?k*3:k<.45?.2:ease(k));if(!S.seen.turn){S.seen.turn=1;later(()=>say('◀ ▶ で部屋を回す。気になる物に触れる。',5),1500)}S.lvr+=1.2}
function nudge(){tween(1.7,k=>{if(!tilting)S.tr=Math.sin(k*9.42)*7*RAD*(1-k)}).then(()=>{if(!tilting){S.tr=0;say('瓶の上で指を動かすと、瓶が傾く。',4)}})}
let tilting=null;
const SMALL=['count','key','cord','candle','tiny','ldesk','lbed','jug','cab','paper','card','btn'],BIG=['bed_','lamp','desk','shelf','door','nail','sketch','water','winS','winE','winW','hole'];
/* while looking closely: what else is under the finger */
function pickAt(x,y,not){ray.setFromCamera(ndc(x,y,rD),cD);const L=[];for(const o of THINGS()){if(o.n===not||o.n==='me'||o.n==='water'||not==='trunk'&&o.n!=='key'||not==='card'&&SMALL.includes(o.n)===false)continue;const p=SMALL.includes(o.n)?.02:0,d=hitBox(o.lo.map(v=>v-p),o.hi.map(v=>v+p));if(d<1e8)L.push([d-(SMALL.includes(o.n)?.15:0),o])}L.sort((a,b)=>a[0]-b[0]);const o=L[0]?.[1];return o&&(SMALL.includes(o.n)||!BIG.includes(not))?o:null}
/* the thing meant by a touch at x, y */
function meant(x,y){ray.setFromCamera(ndc(x,y,rD),cD);const all=THINGS(),pick=pad=>{const L=[];for(const o of all){const p=SMALL.includes(o.n)?pad:0,d=hitBox(o.lo.map(v=>v-p),o.hi.map(v=>v+p));if(d<1e8)L.push([d,o])}return L.sort((a,b)=>a[0]-b[0])};let L=pick(.03);
 /* water: anywhere in it */if(S.jug==='gone'&&S.level>.1&&!S.top&&hitBox([-1.8,0,-1.8],[1.8,S.level+.05,1.8])<1e8&&!(L[0]&&L[0][1].n==='me'&&L[0][1].hi[1]-.4>S.level&&ray.ray.at(L[0][0],V()).y>S.level))return all.find(o=>o.n==='water');
 if(!L.some(q=>SMALL.includes(q[1].n))){const M=pick(.13).filter(q=>SMALL.includes(q[1].n));if(M.length)L=[M[0],...L]}
 /* a small thing wins over the big one it lies on; you may also be standing in front of what is meant */
 let best=L[0]?.[1];const sm=L.find(q=>SMALL.includes(q[1].n)&&q[0]-L[0][0]<(best.n==='me'?3:.8));if(sm)best=sm[1];else if(best?.n==='me'){const q=L.find(q=>q[1].n!=='me'&&!BIG.includes(q[1].n));if(q)best=q[1]}
 return best}
function tap(x,y){lookT=null;const best=meant(x,y);if(!best)return;const c=V((best.lo[0]+best.hi[0])/2,(best.lo[1]+best.hi[1])/2,(best.lo[2]+best.hi[2])/2);if(!best.at||S.float>.3||Math.hypot(best.at[0]-S.x,best.at[1]-S.z)<.12){best.go();return}walkTo={x:best.at[0],z:best.at[1],go:best.go,look:c,t:0}}
/* the arrows turn the cabin round */
const turnBy=d=>{if($('tl').hidden)return;S.wall+=d;puff(420,.18,.12)};
$('tl').onclick=()=>turnBy(-1);$('tr').onclick=()=>turnBy(1);
cv.addEventListener('pointerdown',e=>{if(!playing||S.done||S.fin||S.melt)return;audio();try{cv.setPointerCapture(e.pointerId)}catch(_){}const x=e.clientX,y=e.clientY,d={x,y,sx:x,sy:y,px:x,py:y,mv:0,what:'look',type:e.pointerType};
 if(focus){d.what='focus';drag.set(e.pointerId,d);return}
 const b=S.peer?'bottle':onBottle(x,y);if(S.flip>.9||S.dunk>=1)d.what='tapB';else if(b==='cork')d.what='cork';else if(b&&!S.dunk)d.what='bottle';drag.set(e.pointerId,d)});
cv.addEventListener('pointermove',e=>{const d=drag.get(e.pointerId);if(!d)return;d.x=e.clientX;d.y=e.clientY;const dx=d.x-d.sx,dy=d.y-d.sy;d.mv=Math.max(d.mv,Math.hypot(dx,dy));if(d.what==='cork'&&d.mv>12)d.what='bottle';if(d.what==='low'&&d.mv>12)d.what='look';
 if(d.what==='bottle'){const u=Math.min(w,460)*.28;tilting=d;{const a=S.peer?0:S.wall*Math.PI/2,sx=clamp(dx/u,-1,1)*18*RAD,sy=clamp(dy/u,-1,1)*18*RAD;S.tr=sx*Math.cos(a)-sy*Math.sin(a);S.tp=sx*Math.sin(a)+sy*Math.cos(a)}if(S.top&&-dy>h*.16)flipOver()}
 d.px=d.x;d.py=d.y});
const up_=e=>{const d=drag.get(e.pointerId);if(!d)return;drag.delete(e.pointerId);if(d.what==='focus'){if(focus&&!focus.out&&d.mv<14&&fk>.6)focusTap(d.x,d.y);return}if(d.what==='look'&&d.mv>=36&&Math.abs(d.x-d.sx)>Math.abs(d.y-d.sy)*1.3){turnBy(d.x<d.sx?1:-1);return}if(d===tilting){tilting=null}if(d.what==='bottle'){S.tr=S.tp=0;if(d.mv<8&&S.peer)S.peer=S.peer>1?1:2;else if(d.mv<8){hit(1500,.5,.12,'sine',.99);later(()=>{hit(95,.9,.5);S.shake=Math.max(S.shake,.3)},130)}return}
 if(d.what==='tapB'){if(d.mv<14){if(S.flip>.9)toggleCork();else if(S.dunk>=1)liftUp()}return}if(d.mv>=12)return;if(d.what==='cork')toggleCork();else tap(d.x,d.y)};
cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&/Enter|Space/.test(e.code))return;keys[e.code]=1;if(e.code==='ArrowLeft'||e.code==='KeyQ'||e.code==='ArrowRight'){if(!e.repeat&&playing&&!$('tl').hidden)turnBy(e.code==='ArrowRight'?1:-1);return}if(e.code==='KeyE'&&S.have&&!$('hold').hidden)$('hold').click()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});

/* ---------- the world's rules ---------- */
const slide=(o,k,a,lo,hi,dt,hitV)=>{const g=Math.abs(a)>5*RAD?Math.sin(a)*9:0;o.v+=g*dt;if(!g)o.v*=Math.exp(-dt*7);o.v*=Math.exp(-dt*.9);o[k]+=o.v*dt;let b=0;if(o[k]<lo){b=-o.v;o[k]=lo;o.v*=-.18}if(o[k]>hi){b=o.v;o[k]=hi;o.v*=-.18}if(b>.35){sfx.thud(Math.min(1,b*.45)*hitV);S.shake=Math.max(S.shake,Math.min(.5,b*.2)*hitV)}return Math.abs(o.v)};
const blocks=()=>{const z=S.trunk.z,x=S.shelf.x,c=S.chair.x;return[[-1.8,-.93,-1.8,.35],[1.11,1.8,-.35,1.05],[x-.5,x+.5,-1.8,-1.37],[-1.0,-.24,z-.23,z+.23],[c-.22,c+.22,.2,.62],...(S.door>.3?[[-.52,-.36,-1.8,-1.0]]:[]),...(S.bt?[[BTN[0]-.16,BTN[0]+.16,BTN[1]-.16,BTN[1]+.16]]:[]),...(S.dr.bed>.3?[[-.93,-.58,-1.05,-.40]]:[]),...(S.dr.desk>.3?[[.95,1.11,-.27,.07]]:[])]};
/* find a way round the furniture on a 12 cm grid; ends at the free spot nearest the goal */
function route(gx,gz){if(S.float>.3)return[[gx,gz]];const N=27,D=.12,bs=blocks(),at=i=>(i-(N-1)/2)*D,ix=v=>clamp(Math.round(v/D+(N-1)/2),0,N-1),free=(i,j)=>{const x=at(i),z=at(j);return bs.every(([a,b,c,d])=>Math.hypot(x-clamp(x,a,b),z-clamp(z,c,d))>=.215)};
 const s=ix(S.x)*N+ix(S.z),from=new Int16Array(N*N).fill(-1),q=[s];from[s]=s;let best=s,bd=1e9;for(let k=0;k<q.length;k++){const c=q[k],i=c/N|0,j=c%N,d=Math.hypot(at(i)-gx,at(j)-gz);if(d<bd){bd=d;best=c}if(d<.07)break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=i+a,v=j+b;if(u<0||v<0||u>=N||v>=N)continue;const e=u*N+v;if(from[e]<0&&free(u,v)&&(!a||!b||free(i+a,j)&&free(i,j+b))){from[e]=c;q.push(e)}}}
 const path=[];for(let c=best;c!==s;c=from[c])path.unshift([at(c/N|0),at(c%N)]);if(bd<.2&&path.length)path[path.length-1]=[mix(gx,path.at(-1)[0],bd<.08?0:1),mix(gz,path.at(-1)[1],bd<.08?0:1)];return path}
function move(dt){let mx=0,mz=0;mx+=(keys.KeyD?1:0)-(keys.KeyA?1:0);mz+=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(S.fin||S.dunk||S.flip||!playing||itemA||focus||S.melt)mx=mz=0;
 let vx=0,vz=0;const v=S.float>.3?.8:S.hold>.5?.95:1.45;if(mx||mz){walkTo=null;const c=Math.cos(S.yaw),s=Math.sin(S.yaw);vx=(mx*c+mz*s)*v;vz=(mz*c-mx*s)*v}
 else if(walkTo){const q=walkTo;q.path??=route(q.x,q.z);while(q.path.length>1&&Math.hypot(q.path[0][0]-S.x,q.path[0][1]-S.z)<.10)q.path.shift();const g=q.path[0]||[S.x,S.z],dx=g[0]-S.x,dz=g[1]-S.z,l=Math.hypot(dx,dz);q.t+=dt;if(q.path.length<2&&l<.06||q.t>6||S.fin){walkTo=null;if(q.go&&!S.fin){if(q.look){const e=q.look.clone().sub(eyeP);lookT={y:Math.atan2(-e.x,-e.z),p:clamp(Math.atan2(e.y,Math.hypot(e.x,e.z)),-1,.9),k:0}}if(Math.hypot(q.x-S.x,q.z-S.z)<.85)q.go()}}else{const k=Math.min(v,l/dt*.5);vx=dx/l*k;vz=dz/l*k;const ty=q.turn!==undefined?q.turn:q.look?Math.atan2(-(q.look.x-S.x),-(q.look.z-S.z)):Math.atan2(-dx,-dz);let dy=ty-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;S.yaw+=dy*(1-Math.exp(-dt*3.5))}}
 pk=clamp(pk+(S.peer?dt:-dt)*1.6,0,1);pz=clamp(pz+(S.peer>1?dt:-dt)*1.8,0,1);if(focus){focus.b=Math.min(1,focus.b+dt*1.7);fk=clamp(fk+(focus.out?-dt*2.4:dt*1.7),0,1);if(focus.out&&fk<=0)focus=null}
 if(lookT){lookT.k+=dt;let dy=lookT.y-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;const e=1-Math.exp(-dt*5);S.yaw+=dy*e;S.look+=(lookT.p-S.look)*e;if(lookT.k>1.2)lookT=null}
 const ox=S.x,oz=S.z;S.x=clamp(S.x+vx*dt,-1.52,1.52);S.z=clamp(S.z+vz*dt,-1.50,1.52);
 for(const[a,b,c,d]of S.float>.3?[blocks()[3],blocks()[4]]:blocks()){const r=.21,px=clamp(S.x,a,b),pz=clamp(S.z,c,d);let dx=S.x-px,dz=S.z-pz,l=Math.hypot(dx,dz);if(l>=r)continue;if(l>1e-4){S.x=px+dx/l*r;S.z=pz+dz/l*r}else{const e=[[S.x-a+r,-1,0],[b-S.x+r,1,0],[S.z-c+r,0,-1],[d-S.z+r,0,1]].sort((p,q)=>p[0]-q[0])[0];S.x+=e[1]*e[0];S.z+=e[2]*e[0]}}
 S.x=clamp(S.x,-1.58,1.58);S.z=clamp(S.z,-1.56,1.58);const sp=Math.hypot(S.x-ox,S.z-oz)/Math.max(dt,1e-4);const s0=Math.floor(stride/Math.PI+.5);S.spd=Math.min(sp,1.6);return[s0,S.spd]}
function update(dt,end=true){T+=dt;if(playing&&!S.done)S.secs+=dt;
 for(const a of[...anims]){a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1){const i=anims.indexOf(a);if(i>=0)anims.splice(i,1);a.r()}}
 if(sayT>0&&(sayT-=dt)<=0)$('say').classList.remove('on');
 const sp=(x,v,to,k,c)=>v+((to-x)*k-v*c)*dt;S.vr=sp(S.roll,S.vr,S.tr,90,16);S.roll+=S.vr*dt;const tp=S.tp+(S.pitchX?-S.pitchX:0);S.vp=sp(S.pitch,S.vp,tp,90,16);S.pitch+=S.vp*dt;
 const r=S.roll,p=S.pitch;
 S.lvr=sp(S.lampR,S.lvr,r,22,1.3);S.lampR+=S.lvr*dt;S.lvp=sp(S.lampP,S.lvp,-p,22,1.3);S.lampP+=S.lvp*dt;
 if(S.lidHit>0&&(S.lidHit-=dt)<=0)sfx.lid();
 if(S.have&&!S.end){const wtr=S.level>.45;if(!wtr&&S.lidO>=1)slide(S.trunk,'z',p,.20,1.38,dt,1);if(S.shelf.x<1&&!S.flip){slide(S.shelf,'x',r,0,1,dt,1);if(S.shelf.x>=1){sfx.click();S.shelf.x=1;S.shake=.5;if(!S.key)say('本棚の裏に、扉がある。',4)}}slide(S.chair,'x',r,.22,.80,dt,.6);slide(S.ball,'x',r,S.shelf.x>.3?S.shelf.x+.2:-.6,1.62,dt,.3);S.ball.x=Math.max(S.ball.x,-.75)}
 {const v=Math.abs(S.shelf.v)*(S.shelf.x<1?1:0)+Math.abs(S.trunk.v)+Math.abs(S.chair.v)*.4;if(v>.3&&Math.random()<dt*22)puff(130+v*60,.12,Math.min(.5,v*.16),2)}
 const K=S.key;if(K){if(K.y>.11||K.lie<1){K.v-=9.8*dt;K.y+=K.v*dt;const fl=mix(.95,.10,K.lie);if(K.y<fl){K.y=fl;if(K.v<-1&&K.n<3){if(!K.n){sfx.boom();sfx.ting(1);S.shake=1.5;later(()=>say('天井から、巨大な鍵が落ちてきた。',4),500)}else sfx.thud(.5);K.n++;K.v*=-.18}else K.v=0}if(K.n)K.lie=Math.min(1,K.lie+dt*2.1);if(K.lie>=1&&K.y<.11)K.y=.10}
  if(K.lie>=1&&S.ins===0){const o={z:K.z,v:K.vz};slide(o,'z',p,S.shelf.x>=1?-.62:-.35,.75,dt,.8);K.z=o.z;K.vz=o.v;if(K.z<=-.60&&S.shelf.x>=1){S.ins=.001;sfx.ting(.6)}}
  if(S.ins>0&&S.ins<2){const was=S.ins;S.ins=Math.min(2,S.ins+dt*.85);if(was<1&&S.ins>=1)sfx.click();if(was<1.9&&S.ins>=1.9){sfx.thud(1);tween(2,k=>S.door=Math.max(.001,k)).then(()=>{say('扉の向こうは外じゃない。ガラスの壁だ。',4)})}}}
 propsTick(dt);
 /* water */
 {const pouring=S.jug==='pour',under=S.sunk&&S.dunk>=1&&!S.up;let rate=0;if(S.level<S.goal){if(under)rate=mix(.12,.34,clamp(S.level/1.6,0,1));else if(pouring)rate=.13}S.level=Math.min(S.goal,S.level+rate*dt);const fl=S.over&&!S.cork?S.flow:under?(S.level<S.goal?1+S.level*.15:.5):pouring&&S.level<S.goal?.7:0;S.flow+=(fl-S.flow)*(1-Math.exp(-dt*3));
  if(under&&S.level>=TOP-.02&&!S.full){S.full=1;say('水が天井のすぐ下まで来た。瓶に触れて、引き上げよう。',5)}
  S.wvr=sp(S.wr,S.wvr,r,30,2.2);S.wr+=S.wvr*dt;S.wvp=sp(S.wp,S.wvp,p,30,2.2);S.wp+=S.wvp*dt;const fk=1-.75*(S.float||0);
  U.n.value.set(-Math.sin(clamp(S.wr,-.4,.4)*fk),1,-Math.sin(clamp(S.wp,-.4,.4)*fk)).normalize();U.lv.value=S.flip>.35?.30:S.level>.003?S.level:-9;U.up.value=S.flip>.35?-1:1;U.t.value=T%600;U.flow.value=S.flow;
  if(pourG&&AC)pourG.gain.setTargetAtTime(S.flow*.34,AC.currentTime,.15);if(S.flow>.4)S.shake=Math.max(S.shake,.04*S.flow)}
 S.float=sstep(1.1,1.5,S.level);S.lift=S.flip?mix(Math.max(0,S.level-1.42),2.55+(S.gulp||0)*1.2,S.flip):Math.max(0,S.level-1.42)+(S.float?Math.sin(T*1.3)*.012*S.float:0);
 S.duck=(S.dunk||0)*(1-sstep(.7,1.25,S.level))*.62;
 S.hold=clamp(S.hold+((S.hTo||S.top?1:0)-S.hold>0?1.9:-1.9)*dt,0,1);if(!S.have)S.hold=0;else if(!S.end)S.hTo=1;hk=clamp(hk+(S.have&&!S.end?dt:-dt)*1.1,0,1);{const d=S.wall-S.vw;S.vw+=d*(1-Math.exp(-dt*7));if(Math.abs(d)<.002)S.vw=S.wall}
 if(S.jug==='gone'&&!S.sunk&&!S.top&&!S.cork){S.dropIn-=dt;if(S.dropIn<=0&&S.drop===null){S.drop=0;sfx.drip(.3)}if(S.drop!==null){S.drop+=dt;if(MOUTH-4.9*S.drop*S.drop<U.lv.value){S.drop=null;S.dropIn=4.5;sfx.drip(1);S.flow=.25}}}else S.drop=null;
 adapt+=(Math.min(1,S.lit*1.2)-adapt)*(1-Math.exp(-dt*(S.lit>.5?2.2:4)));S.shake*=Math.exp(-dt*5);U.lit.value=S.lit*(1+0);U.can.value=(S.level>1.05?Math.max(0,1-(S.level-1.0)*8):1)*(1+(calm?0:.07*Math.sin(T*11)+.05*Math.sin(T*17.3)*Math.sin(T*3)));U.hole.value=S.lid*(.3+.7*S.lit);
 const[s0,spd]=move(dt);if(S.end)ending(dt);posture(dt,spd);if(Math.floor(stride/Math.PI+.5)!==s0&&spd>.2&&!S.end){if(S.level>.1)puff(700+Math.random()*300,.25,.2);else{hit(95+Math.random()*20,.09,.22);puff(1400,.04,.05)}}
 corkP+=(S.cork-corkP)*(1-Math.exp(-dt*11));if(end){buttons();settle(dt)}}
const mid4=new THREE.Matrix4(),s26=new THREE.Matrix4().makeScale(SC,SC,SC);
function settle(){if(!A)return;pose(A);pose(B);place(A,m4.identity());mB.copy(btl).multiply(s26);place(B,mB);pose(C2);place(C2,mid4.copy(mB).multiply(mB));
 const set=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.updateMatrixWorld(true)};set(bA,btl);set(bB,mid4.copy(mB).multiply(btl));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(mB).invert());
 {const q=ease(corkP),t=V(0,.105,0).lerp(V(.155,.02,-.02),1-q);t.y+=Math.sin(q*3.14)*.08;cork.visible=S.have||S.lidO>0;cork.matrixAutoUpdate=false;const loose=V(.0,EYE.y-.70,.12);const cm=new THREE.Matrix4().makeTranslation(t.x,t.y,t.z);if(q<.02)cork.visible=false;cork.matrix.copy(btl).multiply(cm);cork.updateMatrixWorld(true)}
 iKey.visible=itemA?.kind==='key';iPaper.visible=itemA?.kind==='paper';iBtn.visible=itemA?.kind==='btn';iKey.lump.visible=S.wax>0;iKey.lump.scale.setScalar(Math.max(.01,S.wax**.5));iJug.visible=itemA?.kind==='jug';stream.visible=false;if(itemA){const o=itemA.kind==='key'?iKey:itemA.kind==='paper'?iPaper:itemA.kind==='btn'?iBtn:iJug;o.matrixAutoUpdate=false;const e=new THREE.Quaternion();if(o===iJug){e.copy(btQ).multiply(q1.setFromAxisAngle(V(0,0,1),itemA.tip*1.75));o.matrix.compose(itemA.p.clone().add(V(0,-.05,0)),e,V(.55,.55,.55))}else o.matrix.compose(itemA.p.clone().add(V(0,-.035,0)),btQ,V(1,1,1));o.updateMatrixWorld(true);
  if(o===iJug&&itemA.tip>=1&&S.level<S.goal){stream.visible=true;const tip=V(-.05,.225,0).applyMatrix4(o.matrix),m=wq(0,.10,0);stream.matrixAutoUpdate=false;const L=Math.max(.02,tip.y-m.y);stream.matrix.compose(V((tip.x+m.x)/2,tip.y,(tip.z+m.z)/2),q1.identity(),V(1,L,1));stream.updateMatrixWorld(true)}}
 bead.visible=S.dropIn<.32&&S.drop===null&&S.jug==='gone'&&!S.cork&&!S.sunk&&!S.top;if(bead.visible){const m=mouthP();bead.position.set(m.x,m.y+.30*S.dropIn/.32,m.z);bead.updateMatrixWorld(true)}}
