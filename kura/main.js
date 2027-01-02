// 進行・操作・カメラ。形は world.js、音は audio.js。
import * as T from './three.module.min.js';
import{build,paint,rope,R,H,NAIL,ROPE_ANS,BELL_LV}from'./world.js';
import{build2,paint2,UY,KN}from'./world2.js';
import{drawKey,KEYS,KEY_ANS,PLAN,crayon}from'./papers.js';
import{buildOut}from'./out.js';
import*as snd from'./audio.js';
const TG=window.TG,TGL=window.TGL,L=s=>window.$L?window.$L(s):s,JA=!TGL||TGL.lang==='ja';
const $=i=>document.getElementById(i),Z=-R,lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=t=>t*t*(3-2*t);
const SPD=window.__speed||1,wait=ms=>new Promise(r=>setTimeout(r,ms/SPD));
const BOX_ANS=[0,3,1,2,1],BELL_ANS=[3,4,1,2,0],EYE={A:1.62,C:.98};
const SOLVE=['win','box','bell','key','oil','tree','num','door'],zero=()=>Object.fromEntries(SOLVE.map(k=>[k,0]));
// done は子どもが動かしたもの、known は大人の蔵に残ったもの。oil と acorn は、さした物と埋めた場所
const fresh=()=>({era:'A',open:false,done:zero(),known:zero(),stick:0,cyl:0,dust:1,seenCyl:0,looked:[],end:0,key:null,vin:null,oil:-1,koil:-1,acorn:-1,kacorn:-1,chest:0,note:0,noteRead:0,plank:0,plan:0,planRead:0,hint:{},crate:0,measured:0,pull:0,diary:0,t:0});
let S=fresh(),face=0,view=null,lock=true,running=false;
const v={win:0,box:0,lad:0,dust:1,gotStick:0,gotCyl:0,age:1,up:0,key:0,oil:-1,acorn:-1,tree:0,chest:0,gotNote:0,crate:0,plank:0,gotPlank:0,vin:-1,pull:0,door:0,jii:0};
const calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
let lap=null;
const save=()=>{try{localStorage.setItem('kura-save',JSON.stringify(S))}catch(e){}};
const restore=()=>{try{const d=JSON.parse(localStorage.getItem('kura-save'));if(d&&d.done&&d.done.door&&d.known){d.known.door=1;d.era='A'}return d&&d.done&&d.open&&!(d.end&&d.diary)?d:null}catch(e){return null}};

/* ---- 画面 ---- */
let rd;const g=$('g');try{rd=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance',...(window.__glCtx?{context:window.__glCtx.gl}:{})})}catch(e){$('st').textContent=L('3Dを表示できませんでした');throw e}snd.prefetch();
rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.15;
const scene=new T.Scene();scene.background=new T.Color('#050302');const cam=new T.PerspectiveCamera(80,1,.03,20);cam.rotation.order='YXZ';
let W,VW=390,VH=844;
function size(){VW=g.clientWidth||window.innerWidth;VH=g.clientHeight||window.innerHeight;rd.setPixelRatio(Math.min(window.devicePixelRatio||1,2));rd.setSize(VW,VH,false);cam.aspect=VW/VH;const up=58,dn=$('bot').hidden?58:VH<=620?132:172;cam.setViewOffset(VW,VH,0,(dn-up)/2,VW,VH);cam.updateProjectionMatrix()}
addEventListener('resize',size);

/* ---- カメラ ---- */
const loc=(f,p)=>{const a=-f*Math.PI/2,c=Math.cos(a),s=Math.sin(a);return[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c]};
const pose=(f,p,t,fov)=>{const P=loc(f,p),Q=loc(f,t),dx=Q[0]-P[0],dy=Q[1]-P[1],dz=Q[2]-P[2];return{p:P,yaw:Math.atan2(-dx,-dz),pit:Math.atan2(dy,Math.hypot(dx,dz)),fov}};
// hw と hv は「的のまわりを横と縦にどこまで入れるか」。画面の形がちがっても、せりふの上に同じものが入る
const VIEWS={
 window:{f:0,A:[[.97,1.6,-.2],[1,1.74,Z]],C:[[.97,1.02,-.16],[1,1.7,Z]],hw:.45,hv:0.74},
 plug:{f:0,A:[[-.52,1.27,-1.1],[-1.13,1.12,-1.34]],C:[[-.52,1.27,-1.1],[-1.13,1.12,-1.34]],hw:.28,hv:.28},
 pillar:{f:0,A:[[-.98,1.4,-.42],[-1.17,1.22,Z]],C:[[-.98,.95,-.42],[-1.17,1.02,Z]],hw:.45,hv:0.5},
 door:{T:[[.3,1.5,-.12],[-.2,1.15,Z]],f:0,A:[[-.2,1.5,.1],[-.2,1.15,Z]],C:[[-.2,.95,.1],[-.2,1.1,Z]],hw:.88,hv:0.95},
 box:{T:[[0,2.62,-.86],[0,1.72,-1.47]],f:1,A:[[0,2.62,-.86],[0,1.72,-1.47]],C:[[0,.84,-.95],[0,1.5,-1.44]],hw:.37,hv:0.34},
 bottles:{T:[[-.5,1.5,.55],[-.03,1.15,Z]],f:1,A:[[0,1.5,.65],[-.03,1.15,Z]],C:[[0,.95,.65],[-.03,1.12,Z]],hw:1.2,hv:0.5},
 low:{T:[[-.42,1.2,.0],[0,.5,Z]],f:1,A:[[0,1.2,.3],[0,.5,Z]],C:[[0,.8,.3],[0,.45,Z]],hw:1.0,hv:0.5},
 desk:{T:[[.32,1.45,-.42],[.32,.72,-1.4]],f:2,A:[[.32,1.45,-.25],[.32,.72,-1.4]],C:[[.32,1.05,-.3],[.32,.72,-1.4]],hw:.66,hv:0.5},
 gap:{f:2,A:[[.9,1.5,-.2],[.93,.85,Z]],C:[[.9,.95,-.2],[.93,.75,Z]],hw:.42,hv:0.72},
 mirror:{f:2,A:[[-.72,1.25,-.45],[-.84,.55,-1.5]],C:[[-.74,.9,-.5],[-.84,.5,-1.5]],hw:.38,hv:0.5},
 chest:{T:[[.52,1.5,-.3],[-.3,.45,-1.4]],f:3,A:[[-.25,1.5,-.1],[-.3,.45,-1.4]],C:[[-.25,.95,-.1],[-.3,.42,-1.4]],hw:.78,hv:0.5},
 bells:{T:[[.6,1.6,.5],[-.1,1.68,-1.2]],f:3,A:[[-.05,1.6,.82],[-.1,1.68,-1.2]],C:[[-.05,1.05,.9],[-.1,1.58,-1.2]],hw:.72,hv:0.66},
 hatch:{f:3,A:[[.55,1.55,.85],[.8,1.8,-1.1]],C:[[.5,1.0,.9],[.8,1.75,-1.1]],hw:.8,hv:0.8},
 board:{T:[[-.3,UY+1.4,-.45],[-.04,UY+1.2,Z+.14]],f:2,A:[[0,UY+1.4,-.3],[0,UY+1.2,Z+.14]],C:[[0,UY+.98,-.3],[0,UY+1.2,Z+.14]],hw:.69,hv:.46},
 basket:{f:2,A:[[-.62,UY+1.3,-.15],[-.98,UY+.1,-1.02]],C:[[-.7,UY+.92,-.25],[-.98,UY+.1,-1.02]],hw:.4,hv:.34},
 up:{f:2,A:[[-.1,UY+1.5,1.25],[0,UY+.98,Z]],C:[[-.1,UY+.98,1.25],[0,UY+1.0,Z]],T:[[-.52,UY+1.5,1.2],[.06,UY+.98,Z]],hw:1.3,hv:1.0},
 ubox:{f:2,A:[[.12,UY+1.2,.15],[.12,UY+.05,-.68]],C:[[.12,UY+.74,.03],[.12,UY+.15,-.62]],hw:.29,hv:.27},
 uback:{f:2,A:[[.12,UY+.4,-1.5],[.12,UY+.11,-.87]],C:[[.12,UY+.42,-1.52],[.12,UY+.11,-.87]],hw:.27,hv:.2},
 stone:{f:3,A:[[.1,1.5,.72],[-.1,.03,-.25]],C:[[.06,.98,.62],[-.1,.03,-.25]],hw:.52,hv:.42},
 tree:{f:3,A:[[.66,1.4,1.0],[-.05,.72,-.28]],C:[[.06,.98,.62],[-.1,.03,-.25]],hw:.7,hv:1.15},
 rbox:{f:3,A:[[.55,.86,.76],[.415,.15,.17]],C:[[.06,.98,.62],[-.1,.03,-.25]],hw:.31,hv:.3},
 rback:{f:3,A:[[.235,.5,-.62],[.37,.13,-.04]],C:[[.06,.98,.62],[-.1,.03,-.25]],hw:.28,hv:.22},
 ...Object.fromEntries([-.9,-.71,-.52,.57,.8].map((x,i)=>['vin'+i,{f:1,A:[[x*.9,1.28,Z+.82],[x,1.17,Z+.2]],C:[[x*.9,1.12,Z+.82],[x,1.17,Z+.2]],hw:.13,hv:.23}])),
 wide:{f:0,A:[[-.55,1.62,1.2],[.55,1.25,Z]],C:[[-.55,1,1.2],[.55,1.25,Z]],hw:1.3,hv:1.0}};
const fit=(w,h,d)=>cl(2*Math.atan(Math.max(w/d/(VW/VH),h/d*VH/Math.max(160,VH-(VH<=620?190:230))))*57.3,38,100);
const target=(e=S.era)=>{if(view){const q=VIEWS[view];const[a,b]=e==='A'&&(view==='door'&&S.known.door?[[-.66,1.5,-.02],[-.5,1.2,Z]]:S.known.tree&&q.T)||q[e];return pose(q.f,a,b,fit(q.hw,q.hv,Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])))}const big=e==='A'&&S.known.tree;
 // はしごが下りたあとの正面は、床の石が文字の箱に隠れないところまで下を向く
 if(face===3&&!big&&(e==='A'?S.known:S.done).bell){const z=1.12,f=fit(1.3,1.02,z-Z),t=Math.tan(f/114.6)*(1-2*(VH<=620?165:205)/VH),p=Math.max(.08,Math.atan((EYE[e]-.08)/(z-.02))-Math.atan(t));return pose(3,[0,EYE[e],z],[0,EYE[e]-Math.tan(p)*(z-Z),Z],f)}
 // 横長の画面では、大きな木の根もとの木箱が切れるので、そのぶん下を向く
 if(face===3&&big&&VW>VH*.8)return pose(3,[.6,EYE.A,1.12],[.3,EYE.A-Math.tan(.7)*(1.12-Z),Z],fit(1.3,1.02,2.6));
 const sd=big||!face&&(e==='A'?S.known:S.done).bell,x=sd?[.78,-.52,-.44,.6][face]:0;return pose(face,[x,EYE[e],sd?(face?1.05:.78):1.15],[face?x*.25:-x*.06,big?[1.1,1.3,1.3,.92][face]:e==='A'?1.3:1.38,Z],fit(sd&&!face?1.32:1.3,1.02,sd&&!face?2.45:2.85))};
let C={...target('A')},from=C,to=C,ct=1,cd=.7,look=[0,0],lookT=[0,0],nud=[0,0],nudT=[0,0];
function go(d=.7){const q=target();let dy=q.yaw-C.yaw;dy-=Math.round(dy/(2*Math.PI))*2*Math.PI;from={p:[...C.p],yaw:C.yaw+look[0],pit:C.pit+look[1],fov:C.fov};to={...q,yaw:C.yaw+dy};from.yaw=C.yaw+look[0];ct=0;cd=d/SPD;look=[0,0];lookT=[0,0]}
function stepCam(dt){if(lap&&lap.cam){let k=lap.k,[a,b]=lap.cam;if(lap.cam[2]){k=k<.5?k*2:(k-.5)*2;if(lap.k>=.5)[a,b]=lap.cam.slice(2)}const z=lap.arc?loc(face,[0,0,lap.arc*Math.sin(Math.PI*k)]):[0,0,0];C={p:a.p.map((x,i)=>lerp(x,b.p[i],k)+z[i]),yaw:lerp(a.yaw,b.yaw,k),pit:lerp(a.pit,b.pit,k),fov:lerp(a.fov,b.fov,k)};from=to=C;ct=1}
  else if(ct<1){ct=Math.min(1,ct+dt/cd);const k=sm(ct);C={p:from.p.map((a,i)=>lerp(a,to.p[i],k)),yaw:lerp(from.yaw,to.yaw,k),pit:lerp(from.pit,to.pit,k),fov:lerp(from.fov,to.fov,k)}}
  const e=1-Math.exp(-dt*12),e2=1-Math.exp(-dt*5);for(const i of[0,1]){look[i]+=(lookT[i]-look[i])*e;nud[i]+=(nudT[i]-nud[i])*e2}
  cam.position.set(...C.p);cam.rotation.set(C.pit+look[1]+nud[1],C.yaw+look[0]+nud[0],0);if(Math.abs(cam.fov-C.fov)>.01){cam.fov=C.fov;cam.updateProjectionMatrix()}cam.updateMatrixWorld()}

/* ---- せりふ ---- */
let sayT=0;const tx=$('tx'),sayB=$('say');let adv=null,typing=0;
async function say(lines,o={}){const id=++sayT,era=o.era||S.era;if(adv)adv();if(typeof lines==='string')lines=[lines];lines=lines.map(L);sayB.dataset.who=era==='J'?L('じいちゃん'):era==='M'?L('母さん'):'';
  for(let i=0;i<lines.length;i++){if(id!==sayT)return;if(o.on)o.on(i);const s=lines[i];sayB.className=era;let skip=false;adv=()=>skip=true;tx.textContent='';
    for(let k=1;k<=s.length;k++){if(id!==sayT)return;if(skip){tx.textContent=s;break}tx.textContent=s.slice(0,k);if(k%3===1&&!/[。、…「」　]/.test(s[k-1]))snd.se(era==='A'?'10a_moji_otona':'10b_moji_kodomo',.55);await wait(JA?/[。、…]/.test(s[k-1])?95:34:/[.,!?…]/.test(s[k-1])?80:TGL.lang==='ko'?28:17)}
    const last=i===lines.length-1;sayB.classList.toggle('more',!last||!!o.hold);if(last&&!o.hold){adv=null;break}
    await new Promise(r=>{adv=r;if(!o.hold)setTimeout(r,(1500+s.length*(JA?85:TGL.lang==='ko'?70:36))/SPD)});sayB.classList.remove('more')}
  if(id===sayT)adv=null}
sayB.onclick=()=>adv&&adv();
const line=(a,c)=>say(S.era==='A'?a:c);

/* ---- 持ち物 ---- */
const IC={cyl:'<svg viewBox="0 0 42 42"><g transform="rotate(-28 21 21)"><rect x="5" y="13" width="32" height="16" rx="2" fill="#c79a42"/><ellipse cx="37" cy="21" rx="3.4" ry="8" fill="#8a6425"/><path d="M5 16h32" stroke="#f1d48b" stroke-width="2"/><g fill="#5c3f12"><circle cx="11" cy="22" r="1.5"/><circle cx="17" cy="25" r="1.5"/><circle cx="22" cy="19" r="1.5"/><circle cx="27" cy="24" r="1.5"/><circle cx="32" cy="21" r="1.5"/></g></g></svg>',
 acorn:'<svg viewBox="0 0 42 42"><path d="M11 18c0 12 7 18 10 20 3-2 10-8 10-20z" fill="#b8742f"/><path d="M8 18c0-7 6-10 13-10s13 3 13 10z" fill="#6a4423"/><path d="M21 8V3" stroke="#6a4423" stroke-width="3" stroke-linecap="round"/><path d="M16 21c0 6 2 10 4 12" stroke="#e5ac63" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 stick:'<svg viewBox="0 0 42 42"><path d="M6 37 36 5" stroke="#6b4426" stroke-width="6.5" stroke-linecap="round"/><path d="M6 36 35 5" stroke="#d6a567" stroke-width="3.4" stroke-linecap="round"/></svg>'};
const keyIcon=i=>{const c=document.createElement('canvas');c.width=c.height=126;const x=c.getContext('2d');x.translate(63,63);x.rotate(.62);drawKey(x,0,-44,122,KEYS[i].h,KEYS[i].t,'#b9a27c','#20160d');c.style.cssText='width:42px;height:42px';return c};
IC.vin='<svg viewBox="0 0 42 42"><path d="M17 4h8v9c0 3 7 5 7 11v12c0 2-1 3-3 3H13c-2 0-3-1-3-3V24c0-6 7-8 7-11z" fill="GC" stroke="#2f3d2c" stroke-width="1.5"/><path d="M11 26h20v9c0 2-1 3-3 3H14c-2 0-3-1-3-3z" fill="VC"/><rect x="16" y="2" width="10" height="5" rx="1" fill="#6a4423"/></svg>';IC.plank='<svg viewBox="0 0 42 42"><path d="m4 27 26-17 8 5-26 17z" fill="#e0b981"/><path d="m4 27 8 5v4l-8-5z" fill="#8f6434"/><path d="m12 32 26-17v4L12 36z" fill="#b9854a"/></svg>';IC.note='<svg viewBox="0 0 42 42"><rect x="8" y="5" width="26" height="32" rx="2" fill="#456280"/><path d="M12 5v32" stroke="#22364a" stroke-width="2"/><rect x="17" y="11" width="12" height="9" fill="#efe4c8"/></svg>';IC.letter='<svg viewBox="0 0 42 42"><rect x="5" y="10" width="32" height="23" rx="1" fill="#efe4c8" stroke="#9a8456"/><path d="m5 11 16 12 16-12" fill="none" stroke="#9a8456" stroke-width="1.8"/></svg>';IC.plan='<svg viewBox="0 0 42 42"><path d="M7 6h28v30H7z" fill="#e6ddc6"/><path d="M12 11h10v20H12zM28 11v20M25 11h6M25 31h6" fill="none" stroke="#3a3f58" stroke-width="1.8"/></svg>';
const ITEM={key:['かぎ',()=>say(['あたまが まるい かぎ。','あたまが しかくい かぎ。','あたまが おはなみたいな かぎ。'][KEYS[S.key].h])],vin:['びん',()=>say(SMELL[S.vin])],plank:['いたきれ',()=>say('いたきれ。たいらで、まっすぐ。')],note:['じいちゃんの手帳',()=>paper('note')],letter:['じいちゃんの手紙',()=>paper('letter')],plan:['扉の図面',()=>paper('plan')],cyl:['オルゴールの筒',()=>openCyl()],acorn:['どんぐり',()=>say('これは、たからもの。')],stick:['長い棒',()=>say('ながい ぼう。')]};
function bag(nw){const a=S.era==='A'?[...(S.cyl&&!S.note?['cyl']:[]),...(S.note?['note']:[]),...(S.crate?['letter','plan']:[])]:[...(S.acorn<0?['acorn']:[]),...(S.stick?['stick']:[]),...(S.plank?['plank']:[]),...(S.key!==null?['key']:[]),...(S.vin!==null?['vin']:[])];$('bag').innerHTML='';for(const k of a){const b=document.createElement('button');if(k==='key')b.append(keyIcon(S.key));else b.innerHTML=IC[k].replace('VC',['#e8d9a0','#14110f','#8a3f1c','#e0b73c','#b9822e'][S.vin]).replace('GC',['#7fa586','#8a6844','#a8995a','#6f92a8','#8f8c5c'][S.vin]);b.id='it_'+k;b.setAttribute('aria-label',L(ITEM[k][0]));if(k===nw)b.className='new';b.onclick=()=>{if(lock)return;snd.se('09_mochimono');ITEM[k][1]()};$('bag').append(b)}}
/* 筒を回して見る。高さ1〜5の線に、突起が 2,4,1,5,3 の順で並ぶ */
let ca=.35,cdrag=null,ctick=0;const PIN=[2,4,1,5,3];
function openCyl(){$('cyl').hidden=false;ca=.5;drawCyl();$('ct').textContent=L('指で回せる');S.seenCyl=1;save();say(['音を出す所は、さびて折れている。もう鳴らない。','曲の形だけが、残っている。'])}
$('cx').onclick=()=>{$('cyl').hidden=true;snd.se('09_mochimono')};
function drawCyl(){const c=$('cc'),x=c.getContext('2d'),w=c.width,h=c.height,X=w/2,r=190,y0=150,y1=h-130,eh=44;x.clearRect(0,0,w,h);
  const q=x.createLinearGradient(X-r,0,X+r,0);[[0,'#3d2a10'],[.18,'#8f6a2c'],[.42,'#e6c170'],[.55,'#f6dd9c'],[.72,'#b08437'],[1,'#35240d']].forEach(a=>q.addColorStop(...a));
  x.fillStyle=q;x.beginPath();x.moveTo(X-r,y0);x.lineTo(X-r,y1);x.ellipse(X,y1,r,eh,0,Math.PI,0,true);x.lineTo(X+r,y0);x.fill();
  x.fillStyle='#6d5122';x.beginPath();x.ellipse(X,y0,r,eh,0,0,7);x.fill();x.fillStyle='#1b1208';x.beginPath();x.ellipse(X,y0,r*.3,eh*.3,0,0,7);x.fill();x.strokeStyle='#f0d493';x.lineWidth=3;x.beginPath();x.ellipse(X,y0,r,eh,0,0,7);x.stroke();
  const Y=l=>y1-70-(l-1)*((y1-y0-170)/4);
  for(let l=1;l<=5;l++){x.strokeStyle='rgba(60,36,8,.5)';x.lineWidth=3;x.beginPath();x.ellipse(X,Y(l),r,eh,0,0,Math.PI);x.stroke();x.strokeStyle='rgba(255,240,190,.35)';x.lineWidth=1.5;x.beginPath();x.ellipse(X,Y(l)+3,r,eh,0,0,Math.PI);x.stroke()}
  const at=(a,l,f)=>{const s=Math.sin(a),k=Math.cos(a);if(k>.03)f(X+r*s,Y(l)+eh*k,k)};
  for(let i=0;i<46;i++){const a=i*2.4+ca,l=.55+((i*7)%23)/4.6;at(a,l,(px,py,k)=>{x.globalAlpha=.16*k;x.fillStyle='#6b2f0e';x.beginPath();x.ellipse(px,py,16*k+1,10,0,0,7);x.fill();x.globalAlpha=1})}
  // はじまりの印：たての線と、向きの矢じり
  for(let l=.6;l<5.5;l+=.04)at(ca-.62,l,(px,py,k)=>{x.fillStyle=`rgba(52,26,4,${.75*k})`;x.fillRect(px-3,py,6*k+1,9)});
  at(ca-.44,.72,(px,py,k)=>{x.fillStyle=`rgba(52,26,4,${.85*k})`;x.beginPath();x.moveTo(px-14*k,py-15);x.lineTo(px+20*k,py);x.lineTo(px-14*k,py+15);x.fill()});
  PIN.forEach((l,i)=>at(ca+i*.92,l,(px,py,k)=>{const s=Math.sin(ca+i*.92);x.fillStyle='rgba(40,20,2,.5)';x.beginPath();x.ellipse(px+5,py+9,19*Math.max(.35,k),17,0,0,7);x.fill();const t=x.createRadialGradient(px+s*10-5,py-8,2,px+s*8,py,20);t.addColorStop(0,'#fff6d6');t.addColorStop(.4,'#e9bd5c');t.addColorStop(1,'#6e4613');x.fillStyle=t;x.beginPath();x.ellipse(px+s*12,py-3,17*Math.max(.5,k),16,0,0,7);x.fill()}))}
{const c=$('cc');c.onpointerdown=e=>{cdrag=e.clientX;try{c.setPointerCapture(e.pointerId)}catch(x){}};c.onpointermove=e=>{if(cdrag===null)return;const d=(e.clientX-cdrag)*.011;ca+=d;cdrag=e.clientX;ctick+=Math.abs(d);if(ctick>.5){ctick=0;snd.se('25_tsutsu',.9)}drawCyl()};c.onpointerup=c.onpointercancel=()=>cdrag=null}

/* ---- 大人と子どもの切り替え ---- */
function vals(e){const k=e==='A'?S.known:S.done;v.age=e==='A'?1:0;v.win=k.win;v.box=k.box;v.lo=e==='A'&&k.win&&!k.box?1:0;v.lad=k.bell;orb.fill(0);scaleA=0;v.dust=S.dust;v.gotStick=S.stick;v.gotCyl=S.cyl;v.key=k.key;v.oil=e==='A'?S.koil:S.oil;v.acorn=e==='A'?S.kacorn:S.acorn;v.tree=v.acorn===0?1:0;v.chest=e==='A'?S.chest:0;v.gotNote=S.note;v.crate=e==='A'?S.crate:0;v.gotPlank=S.plank;v.vin=e==='C'&&S.vin!==null?S.vin:-1;v.plank=S.measured&&e==='C'?1:0;v.pull=S.pull/3;v.door=k.door;v.jii=0;v.fell=0;if(path.length){path=[];}pull=0;setRope()}
const tint=(c,o,ms)=>{const t=$('tint');t.style.transition='none';t.style.background=c;t.style.opacity=o;void t.offsetWidth;t.style.transition=`opacity ${ms/SPD}ms`;t.style.opacity=0};
function ui(){const u=running&&!lock;$('al').hidden=$('ar').hidden=!u||!!view&&!ROT[view]&&!isVin(view);opt();$('back').hidden=!u||!view;$('hb').style.visibility=running&&!S.done.door?'visible':'hidden';$('sw').hidden=!S.open||!!S.known.door;$('sw').className=S.era==='C'?'C':''}
async function toEra(e){if(S.era===e||lock)return;lock=true;ui();$('bA').classList.remove('call');$('bC').classList.remove('call');say(['']);
  if(S.acorn<0)S.kacorn=-1;const q=e==='A'?SOLVE.filter(k=>k==='oil'?S.oil!==S.koil:k==='tree'?S.acorn!==S.kacorn:S.done[k]&&!S.known[k]):[];
  if(q.length){await years(q);return}
  snd.se(e==='A'?'07_otona_ni':'06_kodomo_ni');snd.setEra(e);
  await wait(150);S.era=e;tint(e==='A'?'#d7e2ea':'#ffc978',.95,620);if(/^r/.test(view||'')&&e==='C')view='stone';if(view==='tree'||e==='A'&&view==='stone'&&S.known.tree)view=e==='C'?'stone':'rbox';if(e==='C'&&S.vin!==null&&view==='vin'+S.vin)view=vinFrom;vals(e);bag();go(.75);ui();save();await wait(620);lock=false;ui()}
/* 昔が変わる。
   子どもが動かした所を見たまま、20年がすぎる。戸もふたも、はじめから開いたままで、一度も動かない。
   今に着くと、前に言ったはずの「動かない」が、「昔から」に書きかわる。 */
const SPOT={win:'wide',box:'box',bell:'hatch',key:'chest',oil:'chest',tree:'tree',num:'rbox',door:'door'},
 BAD=['このふたは、昔からさびだらけだ。','このふたは、昔からまっ黒だ。','このふたは、昔から赤茶色だ。','このふたは、昔からベタベタだ。','このふたは、昔から軽い。'],
 WORD={win:()=>['さびついて、動かない。','昔から、開いている。','……いま、何を言いかけたんだったかな。'],box:()=>['さびついて、開かない。','昔から、開いている。','中に、何か入っている。'],bell:()=>['ふたが、閉まっている。','昔から、下りている。','段が、ずいぶんすりへっている。'],
  key:()=>['かぎが、かかっている。','昔から、かかっていない。'],
  oil:()=>['ふたが、さびついている。',S.koil<0?'昔から、さびついている。':BAD[S.koil]],
  tree:()=>S.known.tree?['大きな石だ。動かない。','この木は、昔からここにある。']:['ただの、土のすきまだ。','昔から、枯れた芽がある。'],
  num:()=>['さびついて、押せない。','錠は、昔から外れている。']};
const solved=()=>SOLVE.slice(0,7).reduce((a,k)=>a+(S.known[k]?1:0),0);
async function years(q){const last=q[q.length-1],big=last==='tree'&&S.acorn===0,sec=big?9:last==='num'?6.4:S.seen?4.8:6.2;
  // まず、動かした所へ。まだ七つのまま
  const pv=last==='num'?'ubox':SPOT[last],far=view!==pv&&!(last==='tree'&&view==='stone')&&!(last==='num'&&view==='uback');
  if(far&&isUp(pv)!==isUp(view))await floor(pv);else if(far||view!==pv){view=pv;face=VIEWS[view].f;go(.9);if(far)snd.se('03_chikazuku',.8)}ui();await wait(far?1000:250);
  for(const k of q){if(k==='oil'){S.koil=S.oil;S.known.oil=S.oil===4?1:0;S.done.oil=S.known.oil}else if(k==='tree'){S.kacorn=S.acorn;S.known.tree=S.acorn===0?1:0;S.done.tree=S.known.tree}else S.known[k]=1}const st=solved();
  S.seen=1;bag();snd.load('1_otona_'+st);snd.setDuck(big?0:.3,big?1:sec*.6);snd.se('07_otona_ni',.8);
  let sg=null;if(big){snd.song('3_ki').then(x=>sg=x);snd.se('43_ki_ga_sodatsu',.8);setTimeout(()=>{shake=.9},1500/SPD);setTimeout(()=>{snd.se('44_ishi',.9);shake=1.2},5600/SPD)}
  const V=(n,e)=>{const o=view;view=n;const q=target(e);view=o;return q},near=(a,ref)=>{a.yaw+=Math.round((ref-a.yaw)/6.2832)*6.2832;return a};
  let cams;if(last==='num'){const a=near(V('ubox','C'),C.yaw),b={...a,p:[a.p[0],a.p[1]-.34,a.p[2]],pit:a.pit-.25},c2=near(V('rbox','A'),a.yaw),c1={...c2,p:[c2.p[0],c2.p[1]+.5,c2.p[2]],pit:c2.pit-.1};cams=[a,b,c1,c2]}else{const a=near(V(pv==='tree'?'stone':pv,'C'),C.yaw),b=near(V(pv,'A'),a.yaw);cams=[a,b]}
  v.lo=S.known.win&&!S.known.box?1:0;
  await lapse({sec,cam:cams,rev:0,bell:1,arc:last==='box'?.62:0,cross:last==='num'});
  // 着いた。絵も、楽器も、ことばも、ここでそろう
  S.era='A';view=SPOT[last];face=VIEWS[view].f;vals('A');snd.setEra('A');snd.setDuck(1,big?5:1);snd.grow(st);$('sw').className='';save();if(last==='door')return;
  for(const k of q){if(SPOT[k]!==view){const n=SPOT[k];view=n;face=VIEWS[n].f;go(.9);await wait(900)}if(k==='win')snd.se('tobi',.5,1,1.2);const w=WORD[k]();await rewrite(w[0],w[1]);await wait(1500);if(w[2]){await say(w[2]);await wait(1100)}}
  if(last==='win'){view=null;face=0;go(1);if(!S.known.box){await wait(900);face=1;snd.se('03_chikazuku',.8);go(1.5);await wait(1500);await say('あった。じいちゃんの箱だ。')}}else if(big){view='rbox';go(1.2)}lock=false;ui()}
function lapse(o){return new Promise(r=>{lap={t:0,k:0,n:-1,rang:0,...o,done:r};setSeason(0)})}
/* 前のことばが、一字ずつ書きかわる */
async function rewrite(a,b){a=L(a);b=L(b);const id=++sayT;if(adv)adv();adv=null;sayB.className='A';tx.textContent='';const n=Math.max(a.length,b.length),sp=[];for(let i=0;i<n;i++){const e=document.createElement('span');e.textContent=a[i]||'';tx.append(e);sp.push(e)}
  await wait(750);for(let i=0;i<n;i++){if(id!==sayT)return;if(a[i]!==b[i]){sp[i].className='rw';await wait(60);sp[i].textContent=b[i]||'';snd.se('10a_moji_otona',.5,.8)}else await wait(25)}await wait(500);if(id===sayT)tx.textContent=b}
/* 季節。秋の七つから、冬、春、夏、また秋 */
const SEA=[['#d9822c',.05,1],['#ffffff',.035,0],['#ffb9c9',.032,2],['#d8f59a',.03,0],['#d9822c',.05,1],['#b9ae98',.016,0]];let sea=null;
function setSeason(i){if(!sea){const n=80,p=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));sea=new T.Points(g,new T.PointsMaterial({size:.05,transparent:true,depthWrite:false,opacity:0,map:W.touch.material.map}));sea.frustumCulled=false;sea.userData=Array.from({length:n},()=>[Math.random(),Math.random(),Math.random(),Math.random()*9]);cam.add(sea)}sea.userData.i=i;const[c,z,f]=SEA[i];sea.material.color.set(c);sea.material.size=z;sea.material.map=f===2?W.petal:f?W.leaves[0].material.map:W.touch.material.map}
function stepLap(dt){const L=lap;L.t=Math.min(1,L.t+dt*SPD/L.sec);const t=L.t,e=.35*t+.65*sm(t),n=5,ph=t*n,i=Math.min(n-1,ph|0),f=ph-i;L.k=e;v.age=L.rev?1-e:e;if(L.cross){const q=1-Math.abs(e-.5)/.09,t0=$('tint');t0.style.transition='none';t0.style.background='#050302';t0.style.opacity=Math.max(0,Math.min(1,q));L.up=e<.5}
  const s=Math.sin(Math.PI*f),end=sm(cl((t-.84)/.16,0,1)),sta=1-sm(cl(t/.05,0,1)),hold=Math.max(end,sta);
  L.sun=calm?1:lerp(s,1,hold);L.amb=calm?1:lerp(.42+.62*s,1,hold);L.x=calm?0:lerp(.95-1.9*f,0,hold);L.z=calm?0:lerp(.25*s,0,hold);
  if(sea.userData.i!==i)setSeason(i);sea.material.opacity=L.rev?0:.95*Math.pow(s,.7)*(1-sta);const p=sea.geometry.attributes.position;sea.userData.forEach(([a,b,c,d],j)=>{const q=(b+t*L.sec*.16*(1+c))%1;p.setXYZ(j,(a-.5)*1.5+.25*Math.sin(t*9+d)-q*.3,.95-1.9*q,-.6-1.1*c)});p.needsUpdate=true;
  if(L.bell&&!L.rang&&(1-t)*L.sec<=.95){L.rang=1;snd.se('12_mukashi_ga_kawaru',1.1)}
  if(t>=1){lap=null;sea.material.opacity=0;L.done()}}
const anims=[];function anim(k,toV,ms,ez=sm){return new Promise(r=>anims.push({k,a:v[k],b:toV,t:0,d:ms/1000/SPD,r,ez}))}
$('bA').onclick=()=>toEra('A');$('bC').onclick=()=>toEra('C');

/* ---- 縄 ---- */
let path=[],pull=0,finger=null,ropeM=null,slip=0;
function setRope(){if(!W)return;if(ropeM){W.ropeHolder.remove(ropeM);ropeM.geometry.dispose();ropeM=null}const e=S.era;if(e==='A'&&!S.known.win)return;
  const top=[1.0,1.9,Z+.09],n=i=>[NAIL[i][0],NAIL[i][1]-.012,Z+.085],done=e==='A'?S.known.win:S.done.win;let p;
  if(done){p=[top,...ROPE_ANS.map(n)];const l=p[p.length-1];p.push([l[0]+.015,l[1]-.1,Z+.07],[l[0]+.02,l[1]-.2,Z+.07])}
  else if(path.length||finger){p=[top,...path.map(n)];if(finger)p.push([finger[0],finger[1],Z+.12])}
  else p=[top,[1.005,1.7,Z+.07],[.995,1.45,Z+.07],[1.005,1.24,Z+.075]];
  if(p.length<2)p.push([1,1.7,Z+.08]);ropeM=rope(p,W.ropeMat[e],e==='A'?.008:.011);W.ropeHolder.add(ropeM)}
const ray=new T.Raycaster(),nd=new T.Vector2();
function cast(x,y){const r=$('gl').getBoundingClientRect();const dn=$('bot').hidden?58:VH<=620?132:172;nd.set((x-r.left)/r.width*2-1,-((y-r.top)/r.height*2-1));ray.setFromCamera(nd,cam);return ray}
function onWall(x,y){const r=cast(x,y).ray,t=(Z+.1-r.origin.z)/r.direction.z;if(!(t>0))return null;return[r.origin.x+r.direction.x*t,r.origin.y+r.direction.y*t]}
function ropeMove(x,y){const p=onWall(x,y);if(!p)return;finger=[cl(p[0],.55,1.45),cl(p[1],.8,1.95)];NAIL.forEach((n,i)=>{if(!path.includes(i)&&Math.hypot(n[0]-p[0],n[1]-p[1])<.062){path.push(i);snd.se('19_nawa_kakeru',1,1+path.length*.04)}});
  const o=pull;pull=1;if(!o){snd.se('17_mado_hiraku');anim('win',.8,260)}setRope()}
async function ropeEnd(){const ok=path.length===4&&path.every((n,i)=>n===ROPE_ANS[i]);finger=null;
  if(ok){lock=true;path=[];S.done.win=1;save();setRope();await anim('win',1,250);ui();await say(['あ。とまった。','まどが、あいたまま。']);lock=false;ui();return}
  const had=path.length;path=[];pull=0;setRope();if(had)snd.se('20_nawa_hazureru');snd.se('18_mado_shimaru',1,1,.16);anim('win',0,190);say(had>1?'すべっちゃう。':['あれ。とまらない。','てを はなすと、しまっちゃう。'])}

/* ---- 箱の棒 ---- */
let pegs=[];const pegY=[0,0,0,0],pegT=[0,0,0,0];
async function peg(i){if(!S.stick)return say('て、とどかない。');pegs.push(i);pegT[i]+=.022;snd.se('22_bou_osu',1,1+pegs.length*.03);if(pegs.length<5)return;
  lock=true;ui();await wait(420);if(pegs.every((p,k)=>p===BOX_ANS[k])){S.done.box=1;save();snd.se('24_hako_hiraku');await anim('box',1,600);await say(['あいた！','でも、たかくて なかが みえない。'])}
  else{snd.se('23_modoru');say('カタンって、もどっちゃった。ちがうみたい。')}pegs=[];pegT.fill(0);lock=false;ui()}

/* ---- 鈴 ---- */
let hits=[],hitAt=0;const bellA=[0,0,0,0,0],orb=[0,0,0,0,0],NOTE=['27_suzu_do','28_suzu_re','29_suzu_mi','30_suzu_so','31_suzu_ra'];let scaleA=0;
async function bell(i){bellA[i]=1;if(S.era==='A'){snd.se('26_naranai_suzu');return say('コツ、としか言わない。さびついている。')}
  if(!S.stick){return say(['すずが、いつつ ある。','て、とどかない。'])}
  const l=BELL_LV[i];snd.se(NOTE[l-1],1);orb[i]=1;scaleA=1;W.orbs[i].userData.y=2;if(S.done.bell)return;const n=performance.now();if(n-hitAt>6000)hits=[];hitAt=n;if(hits.includes(i)&&hits.length<5)hits=[];hits.push(i);snd.setDuck(.25);clearTimeout(bell.t);bell.t=setTimeout(()=>snd.setDuck(1,2),5000/SPD);
  if(hits.length<5)return;lock=true;ui();await wait(700);
  if(hits.every((p,k)=>p===BELL_ANS[k])){hits=[];S.done.bell=1;save();await say('あ。じいちゃんの はなうただ！');view='hatch';go(.8);await wait(500);snd.se('33_omori');shake=.5;await wait(650);snd.se('34_hashigo');await anim('lad',1,1500,t=>1-(1-t)**2*(1-.0*t));shake=.25;snd.setDuck(1,2);await say('はしごが、おりてきた！')}
  else{hits=[];snd.se('32_suzu_issei');for(const k of[0,1,2,3,4])bellA[k]=.8;say('なんか、へんな うた。')}lock=false;ui()}
let shake=0,lunge=0,fallT=0;

/* 窓が開くまで、扉の面のほかは見えない。触ると、暗いことだけがわかる */
const isDark=id=>S.era==='A'&&!S.known.win&&!/^(door|window|nails|pillar|below|knot)/.test(id);
function dark(id){opt();const a=/^(box|vin|bottles|low|peg)/.test(id)?'棚に、何か並んでいる。':/^(chest|lock)/.test(id)?'大きな箱のようだ。':/^(desk|mirror|gap|hat$)/.test(id)?'机か、何かがある。':/^(bell|hatch)/.test(id)?'上のほうに、何かある。':/^(stone|hole)/.test(id)?'足もとに、石がある。':'';return say([...(a?[a]:[]),'暗くて、よく見えない。'])}
/* ---- 2階 ---- */
const UP=/^(up|board|basket|ubox|uback)$/,isUp=n=>UP.test(n||''),ROT={ubox:'uback',uback:'ubox',rbox:'rback',rback:'rbox'};
async function floor(n){const up=isUp(n),b=$('tint');const a={...C,p:[...C.p]};from=a;to={...a,p:[a.p[0],a.p[1]+(up?.9:-.7),a.p[2]],pit:up?.9:-.9};ct=0;cd=1.3/SPD;look=[0,0];lookT=[0,0];for(let i=0;i<2;i++)snd.se(S.era==='A'?'04_otona_ashioto':'05_kodomo_ashioto',.9,1,i*.6);b.style.transition=`opacity ${900/SPD}ms`;b.style.background='#050302';b.style.opacity=1;await wait(1050);view=n;face=n?VIEWS[n].f:3;v.up=up?1:0;const q=target();C=from=to=q;ct=1;tint('#050302',1,900);await wait(300)}
async function climb(n){if(lock)return;lock=true;ui();await floor(n);lock=false;ui();return true}
/* ふたつめの選択（もっていく、うめる など） */
let optF=null;function opt(t,f){const b=$('opt');optF=f||null;b.hidden=!f;if(f)b.textContent=L(t);b.className=S.era}
$('opt').onclick=()=>{if(lock||!optF)return;const f=optF;opt();f()};

/* ---- 調べる ---- */
const enter=(n,f)=>{opt();if(view===n)return false;if(f!==undefined)face=f;view=n;snd.se('03_chikazuku');go(.65);ui();return true};
const see=k=>{if(!S.looked.includes(k)){S.looked.push(k);save()}};
const ACT={
 door(){if(S.known.door){if(enter('door'))return say(S.diary?'外の風が、入ってくる。':'扉は、開いたままだ。');if(!S.diary)return say('先に、じいちゃんの箱だ。');return outside()}
   if(enter('door'))return line(S.done.win?'びくともしない。この扉は、昔から固い。':'びくともしない。',['おもたい。','だれかー！']);snd.se('16_tobira_osu',S.era==='A'?1:.6,S.era==='A'?1:1.25);shake=.3;line(S.planRead?'閉めると、かんぬきがかかる扉。じいちゃんの自信作だ。':'押しても、引いても、動かない。','あかない。だれか、いないの。')},
 window(){const n=enter('window');if(S.era==='A')return S.known.win?say('この窓は、昔から開いている。'):n?say(['板戸がさびついている。','下の壁に、くぎが6本。縄のあとだけ残っている。']):(snd.se('11_sabi'),say('さびついて、動かない。'));
   return S.done.win?say('ゆうやけ、まぶしい。'):n?say(['まどの とから、なわが さがってる。','くぎが 6ぽん。']):say('しまってる。')},
 nails(){const n=enter('window');if(S.era==='A')return S.known.win?say('古い縄が、くぎにかかっている。昔から、このままだ。'):say(['くぎの間に、こすれてできたみぞがある。','縄のあとだけ残っている。縄は、もうない。']);return S.done.win?say('なわ、ぴんと はってる。'):say(n?['まどの とから、なわが さがってる。','くぎが 6ぽん。']:'くぎが 6ぽん。')},
 pillar(){if(!S.open&&S.era==='A')return toPast();const n=enter('pillar');if(S.era==='A')return say(S.planRead?'この中の一つが、じいちゃんの栓だ。でも、木がふくらんで、どれも抜けない。':['背くらべの線だ。九つと、十。','その前のは、ない。']);
   if(S.measured){if(S.planRead&&!S.pull)wiggle();return say(S.planRead?['あたまの ところの ふし。','これだけ、ちょっと うごく。']:'いたの さきに、ふしが ひとつ。')}if(S.plank){say('きの ふし。いっぱい ある。');return opt('せを はかる',measure)}say('きの ふし。いっぱい ある。')},
 below(){if(S.era==='A'&&!S.open)return toPast();if(S.era==='A'&&!S.planRead){enter('pillar');return say('九つより前の線は、ない。')}ACT.pillar()},
 box(){const n=enter('box');if(S.era==='A'){if(S.known.box)return S.cyl?say('中は、もう空っぽだ。'):say('中に、何か入っている。');
     if(S.dust>.5){if(n)return say('上に、ほこりがつもっている。');S.dust=0;save();snd.se('21_hokori');anim('dust',0,700);return say(['四すみに、数字が彫ってある。'])}snd.se('11_sabi');return say('さびついて、動かない。底にも、手が入らない。')}
   if(S.done.box)return say('あいてる。でも、なかは みえない。');return n?say(['そこから、きの ぼうが 4つ でてる。','うえは、たかくて みえない。']):say(S.stick?'きの ぼうが 4つ。':'て、とどかない。')},
 cylinder(){if(S.era!=='A'||!S.known.box||S.cyl)return ACT.box();if(view!=='box')return ACT.box();S.cyl=1;v.gotCyl=1;save();snd.se('08_te_ni_ireru');bag('cyl');say('オルゴールの筒だ。')},
 bottles(){enter('bottles');line('酢、墨、柿渋、松やに、椿油。どれも空っぽだ。',['びんが 5ほん。','じが、よめない。'])},
 low(){const n=enter('low');if(S.era==='A')return say('ほこりだけだ。');if(S.plank)return say('もう なにも ない。');if(n)return say('いたきれが ある。');S.plank=1;v.gotPlank=1;save();snd.se('08_te_ni_ireru');bag('plank');say('いたきれ、もらっとこ。')},
 desk(){enter('desk');line('じいちゃんの机だ。何も残っていない。',['えんぴつと、きの くず。','じいちゃん、また なにか つくってたな。'])},
 gap(){const n=enter('gap');if(S.era==='A')return say('机と壁のすきまだ。せまくて、手が入らない。');if(S.stick)return say('もう なにも ない。');if(n)return say('せまい すきま。なにか ある。');S.stick=1;v.gotStick=1;save();snd.se('08_te_ni_ireru');bag('stick');say('ながい ぼう、みつけた！')},
 mirror(){if(enter('mirror'))return line('ばあちゃんの鏡台だ。中は空っぽ。','ばあちゃんの くしが ある。');line('中は、空っぽだ。',['くんくん。','……ばあちゃんの かみの におい。'])},
 chest(){const n=enter('chest');if(S.era==='A'){const k=S.known;
     if(S.chest)return say(S.note?'中は、もう空っぽだ。':'手帳が、入っている。');if(k.key&&k.oil){if(n)return say('ふたは軽い。かぎも、かかっていない。');return openChest()}
     if(n&&!k.key&&S.koil<0)return say(['長持（ながもち）だ。着物や布団をしまう、大きな箱。','かぎも、ふたのちょうつがいも、さびだらけだ。']);snd.se('11_sabi');
     if(k.oil)return say('ふたは軽い。でも、かぎがかかっている。');if(S.koil>=0)return say(BAD[S.koil]);return say(k.key?['かぎは、かかっていない。','でも、ちょうつがいがさびて、ふたが開かない。','昔、さび止めをさしておけばな……。']:['ふたのちょうつがいが、さびついている。','昔、さび止めをさしておけばな……。'])}
   if(S.vin!==null&&!n&&!(S.oil===4&&S.koil===4))return pour();
   if(S.oil>=0){say(S.koil===S.oil&&S.oil<4?'へんな いろに なってる。':'もう、ぬってある。');if(S.oil<4||S.koil!==S.oil)opt('ふきとる',wipe);return}
   if(S.key!==null&&!n)return ACT.lock();say(S.done.key?['かぎは、あいてる。','ふた、おもい。むり。']:['おおきな はこ。「ながもち」って いうんだって。','かぎが かかってる。','ふたの つなぎめは、きんいろ。'])},
 lock(){if(enter('chest')||S.era==='A')return ACT.chest();if(S.done.key)return ACT.chest();if(S.key===null)return say('まるい あな。');tryKey()},
 note(){S.note=1;S.noteRead=1;v.gotNote=1;save();snd.se('08_te_ni_ireru');bag('note');paper('note').then(()=>say('……じいちゃんの字だ。'))},
 board(){if(enter('board'))return line(['かぎの形だけ、白く残っている。','格子窓の光で、まわりが焼けたんだな。'],['あたらしい いた。','くぎが、むっつ。']);line('かぎは、1本も残っていない。','まだ、なにも かかってない。')},
 basket(){if(enter('basket'))return line('かごだ。中は空っぽ。','かぎが いっぱい。どれが どれだろ。');if(S.era==='A')return say('中は空っぽだ。');openKeys()},
 up(){},
 U(){const n=enter('ubox');if(S.era==='A')return;if(S.done.num)return say(['なかは、おとなに なってから。','やくそく。']);say(n?['きの はこ。','すうじの ボタンで、しまってる。']:['かみが はってある。','「あけるな。おとなに なるまで」。'])},
 R(){const n=enter('rbox');if(S.known.door)return diary();if(S.crate)return say('道具が、ひとそろい。どれにも「ちび」と彫ってある。');if(!S.known.num)return say(n?['木箱だ。数字の錠がかかっている。','三つだけ、字がすりへっている。']:'じいちゃんが、何度も押したんだな。');if(n)return say('錠は外れている。ふたは、閉まったままだ。');openCrate()},
 trunk(){if(enter('tree'))return say(['この木は、昔からここにある。','枝が、小窓の外までのびている。']);ACT.R()},
 hatch(){if((S.era==='A'?S.known:S.done).bell)return ACT.ladder();enter('bells');line('2階への口だ。ふたが閉まっている。','うえに いく ところ。しまってる。')},
ladder(){if(!S.done.bell)return;if(!S.known.bell)return say('まっくら。ひとりじゃ、こわい。');if(enter('hatch'))return line('はしごが、下りている。','はしご、ながい。');climb('up').then(()=>line(S.seenUp?'2階だ。':'2階だ。何年ぶりだろう。',S.seenUpC?'2かい。':'2かいだ。')).then(()=>{S[S.era==='A'?'seenUp':'seenUpC']=1;save()})},
 stone(){if(S.era==='A'){if(S.known.tree)return ACT.R();const n=enter('stone');return say(!n?'大人の力でも、びくともしない。':S.known.win?['大きな石だ。重くて動かない。','右の手前だけ、色があせている。']:'大きな石だ。重くて動かない。')}
   enter('stone');say(S.acorn>=0?'どんぐり、はやく でて こないかな。':['おおきな いし。びくとも しない。','まわりに、つちの すきまが よっつ。'])}};
for(let i=0;i<4;i++)ACT['peg'+i]=()=>{if(S.era==='A'||view!=='box'||S.done.box)return ACT.box();peg(i)};
for(let i=0;i<5;i++)ACT['bell'+i]=()=>{if(enter('bells'))return line(['鈴が5つ、ならんでいる。','どれも、さびている。'],S.stick?'すずが、いつつ。':['すずが、いつつ ある。','て、とどかない。']);bell(i)};
/* 謎4 かぎ */
const SMELL=['つーん！　すっぱい！','しゅうじの じかんの におい。','どんぐりを かじった ときみたい。',['あ。だれかの においだ。','だれだっけ。'],['まつの きの におい。','ベタベタする。']],POUR=[0,1,2,4,3];
let ks=-1;const KROT=KEYS.map((_,i)=>((i*73)%19-9)*.06+(i%2?3.1:0)),KORD=KEYS.map((_,i)=>(i*7+5)%24);
function drawKeys(){const c=$('kc'),x=c.getContext('2d'),w=c.width/4,h=c.height/6;x.clearRect(0,0,c.width,c.height);KORD.forEach((k,i)=>{const X=(i%4+.5)*w,Y=((i/4|0)+.5)*h;if(k===ks){const q=x.createRadialGradient(X,Y,8,X,Y,w*.55);q.addColorStop(0,'rgba(255,226,150,.6)');q.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=q;x.fillRect(X-w/2,Y-h/2,w,h)}x.save();x.translate(X,Y);x.rotate(KROT[i]);const g1=x.createLinearGradient(-30,-60,30,60);g1.addColorStop(0,'#c9b68e');g1.addColorStop(.5,'#7f6c49');g1.addColorStop(1,'#54462e');drawKey(x,0,-h*.3,h*.8,KEYS[k].h,KEYS[k].t,k===ks?'#f0dfb2':g1,'#1c130b');x.restore()})}
function openKeys(){$('keys').hidden=false;ks=-1;$('kt').disabled=true;drawKeys();snd.se('35_kagi_sawaru');say(S.done.key?'ながもちの かぎは、もう あけた。':['かぎが 24ほん。','ふだの じは、よめない。'])}
$('kc').onclick=e=>{const b=$('kc').getBoundingClientRect(),k=Math.min(b.width/720,b.height/1200)||1,X=(e.clientX-b.left-(b.width-720*k)/2)/k/180,Y=(e.clientY-b.top-(b.height-1200*k)/2)/k/200,i=cl(X|0,0,3)+4*cl(Y|0,0,5);ks=KORD[i];$('kt').disabled=!!S.done.key;drawKeys();snd.se('35_kagi_sawaru',.7)};
$('kx').onclick=()=>{$('keys').hidden=true;snd.se('03_chikazuku')};$('kt').onclick=()=>{if(ks<0||S.done.key)return;S.key=ks;save();$('keys').hidden=true;snd.se('08_te_ni_ireru');bag('key');say('これに してみよう。')};
async function tryKey(){const k=KEYS[S.key],ok=k.h===KEY_ANS.h&&k.t.every((q,i)=>q===KEY_ANS.t[i]);S.key=null;lock=true;ui();await wait(200);if(ok){S.done.key=1;v.key=1;save();bag();snd.se('37_jou_hazureru');await say(['まわった！','……でも、ふた、おもい。むり。'])}else{save();bag();snd.se('36_kagi_mawaranai');shake=.12;await say(['まわらない。これじゃない。','かごに かえしとこ。'])}lock=false;ui()}
/* 謎5 油 */
const isVin=n=>/^vin\d/.test(n||'');let vinFrom=null;
const vinSay=i=>{if(S.era==='A')return say(i===4?['「椿油」。じいちゃんの字で、書き足してある。','「刃物のさび止め。ばあさんは髪に使う」。']:`「${['酢','墨','柿渋','松やに'][i]}」。`);snd.se('38_bin');say(SMELL[i])};
for(let i=0;i<5;i++)ACT['vin'+i]=()=>{if(view!=='vin'+i){if(!isVin(view))vinFrom=view;enter('vin'+i,1);return vinSay(i)}if(S.era==='A')return say('中身は空っぽだ。');takeVin(i)};
/* 手に持てるのは1本。2本目を持つと、前の1本は棚のもとの場所へもどる */
function takeVin(i){if(S.vin!==null)snd.se('38_bin',.8,.9);S.vin=i;v.vin=i;save();snd.se('08_te_ni_ireru');bag('vin');say(['']);view=vinFrom;go(.6);ui()}
const vinTurn=d=>{let i=+view[3];do i=(i+d+5)%5;while(S.era==='C'&&S.vin===i);view='vin'+i;snd.se('03_chikazuku',.8);go(.55);ui();vinSay(i)};
async function pour(){const t=POUR[S.vin];if(S.oil>=0)snd.se('40_fuku');S.vin=null;v.vin=-1;S.oil=t;v.oil=t;save();bag();snd.se('39_abura');lock=true;ui();await say(['トロッ。……ポタッ。','つなぎめに、しみてった。']);lock=false;ui()}
function wipe(){S.oil=-1;v.oil=-1;save();snd.se('40_fuku');say('ふいといた。')}
async function openChest(){lock=true;ui();snd.se('41_futa_hiraku');await anim('chest',1,1100);S.chest=1;save();await say('中に、じいちゃんの手帳がある。');lock=false;ui()}
/* 謎6 どんぐり */
for(let i=0;i<4;i++)ACT['hole'+i]=()=>{if(S.era==='A')return say(S.kacorn===i?'昔から、枯れた芽がある。':i===0&&S.known.win?'土のすきまだ。ここは、日が当たる。':'土のすきまだ。');if(S.acorn===i){say('ここに、うめた。');return opt('ほりかえす',()=>{S.acorn=-1;v.acorn=-1;v.tree=0;save();snd.se('42_tsuchi');bag('acorn');say('どんぐり、かえってきた。')})}
  say('つちの すきま。');if(S.acorn<0){if(S.noteRead)opt('どんぐりを うめる',()=>plant(i))}};
async function plant(i){S.acorn=i;v.acorn=i;v.tree=i===0?1:0;save();bag();snd.se('42_tsuchi');lock=true;ui();await say(['おおきく なあれ。','……ばいばい、たからもの。']);lock=false;ui()}
/* 謎7 約束の箱 */
let num=[];for(let i=0;i<10;i++){ACT['Un'+i]=()=>{if(S.done.num)return ACT.U();if(view!=='ubox')return ACT.U();num.push(i);snd.se('45_suuji',1,1+num.length*.05);tx.textContent=num.join('　');if(num.length>2)tryNum()};ACT['Rn'+i]=()=>{if(view!=='rbox'||S.known.num)return ACT.R();snd.se('11_sabi');say([2,5,9].includes(i)?`「${i}」だ。すりへって、消えかけている。`:'さびついて、押せない。')}}
async function tryNum(){const ok=num.join()==='9,5,2';num=[];lock=true;ui();await wait(450);if(ok){S.done.num=1;save();snd.se('37_jou_hazureru');await say(['あいた！','……かぎだけ、あけとく。','なかは、おとなに なってから。やくそく。'])}else{snd.se('23_modoru');await say('ちがった。')}lock=false;ui()}
async function openCrate(){lock=true;ui();await say(['大人になるまで、開けない。昔からの約束だ。','……もう、いいよな。']);await wait(900);snd.se('41_futa_hiraku');await anim('crate',1,1200);S.crate=1;S.plan=1;save();await say(['じいちゃんの道具だ。','どの持ち手にも、「ちび」と彫ってある。']);await wait(900);lock=false;ui();bag('letter');
  snd.setDuck(0,1);const sg=await snd.song('4_tegami',{fade:1});await paper('letter');if(sg)sg.stop(2.5);snd.setDuck(1,3);await paper('plan');say('……じいちゃんらしいな。')}
/* 謎8 ちびの背 */
async function measure(){S.measured=1;lock=true;ui();await say('せなかを つけて、いたを あたまに のせて……。');snd.se('22_bou_osu');v.plank=1;save();await wait(300);await say(['できた。','いたの さきに、ふしが ひとつ。']);if(S.planRead){await wait(900);wiggle();await say('……あれ。この ふしだけ、ちょっと うごく。')}lock=false;ui()}
/* 当たりのふしだけ、かたかた動く */
async function wiggle(){for(const k of[.16,.03,.13,0]){snd.se('46a_fushi_1',.35,1.25);await anim('pull',k,110)}}
for(let i=0;i<12;i++)ACT['knot'+i]=()=>{if(view!=='pillar'||S.era==='A'||!S.planRead||!S.measured)return ACT.pillar();if(i!==KN){snd.se('46a_fushi_1',.6,.8);return say(['ぬけない。','ただの ふしだ。'])}pullKnot()};
async function pullKnot(){S.pull++;snd.setDuck(0,.5);snd.se(['46a_fushi_1','46b_fushi_2','46c_fushi_3'][S.pull-1]);shake=.1*S.pull;if(S.pull<3){anim('pull',S.pull/3,260);save();return say(S.pull===1?'かたい。':'……ちょっと、でてきた。')}finale()}
let fes=null;
async function finale(){lock=true;S.pull=3;ui();$('sw').hidden=true;say(['']);v.plank=0;view='plug';go(.7);await wait(900);await anim('pull',1,420);snd.se('47_fushi_oreru',1.15);shake=1.1;await wait(200);await say('わっ！　ながい ぼうだ！');await wait(700);v.fell=.001;anim('fell',1,420);await wait(380);snd.se('15_kugi_ochiru');shake=.6;await wait(450);view='door';face=0;go(.8);await wait(700);snd.se('48_tobira_katamuku');snd.song('6_matsuri',{loop:1,fade:2.5,gain:.5}).then(x=>fes=x);shake=.5;setSeason(5);fallT=1;await anim('door',1,1900);await wait(400);
  anim('jii',1,2200);await wait(1200);await talk('J','ちび！　ひとりで出たのか。');await talk('C','とびら、こわしちゃった。');await talk('J','いいさ。こういう時のために、わしが仕込んだ栓だ。……よく、あのふしだとわかったな。');
  W.touch.position.set(-.2,1.25,-.75);tg=1.5;snd.se('02_kodomo_sawaru');nudT=[0,.17];await wait(1000);await talk('C','……ないしょ。');nudT=[0,0];await anim('jii',0,1000);
  S.done.door=1;save();if(fes)fes.stop(4);fes=null;await years(['door']);await wait(500);await talk('A','さて。何をしに来たんだっけ。');await talk('A','ああ、そうだ。じいちゃんの箱を取りに来たんだ。');epilogue()}
/* 扉が開いたあとは、触らなくても最後まで流れる */
async function epilogue(){lock=true;ui();$('bag').style.visibility='hidden';if(!S.diary)await diary();view='door';face=0;go(1.5);for(let i=0;i<3;i++)snd.se('04_otona_ashioto',.9,1,.2+i*.55);await wait(1900);await outside()}
async function talk(w,t){await say(t,{era:w});await wait(1200+t.length*65)}
/* ---- ヒント。押した時だけ出る。いま詰まっている謎のぶんを、一つずつ、さいごは答え ---- */
const HINT={start:['はじまり',['扉の左にある柱を、よく見てみよう。','柱に触ると、先へ進む。']],
 now:['ここまでの続き',['こどもが動かした所は、おとなの蔵にも残る。上の「おとな」を押して、見てみよう。']],
 win:['小窓',['おとなで、小窓の下の壁を見てみよう。くぎの間に、縄のこすれたあとがある。','こどもで、窓の縄を指で持って、そのあとと同じ形になるように、くぎにかけていく。指は最後まで離さない。','くぎの順は、左下、右上、左上、右下。最後の右下まで行ったら、指を離す。']],
 box:['棚の上の箱',['箱は、おとなにはふたが見えて、こどもには底が見える。','おとなで、ふたのほこりをはらうと、四すみに数字がある。こどもは、机の右のすきまの長い棒を取って、底の木の棒を数字の順に押す。','押す順は、左の奥、右の手前、右の奥、左の手前、もう一度右の奥。']],
 bell:['天井の鈴',['おとなで、箱の中の筒を取って、持ち物から見てみよう。曲の形が残っている。','筒の突起は、高いほど高い音。こどもで鈴を鳴らすと、音の高さがわかる。筒の順に鳴らしてみよう。','鈴は、左から数えて、4番目、5番目、2番目、3番目、1番目。']],
 key:['長持のかぎ',['鈴で下りたはしごから、2階へ上がれる。おとなで、2階の壁の板を見てみよう。','「長持」の所に、かぎの形が白く残っている。こどもで、2階のかごから同じ形のかぎを探す。','頭が丸くて、歯が長い、短い、長いの順のかぎ。1階の長持のかぎ穴に使う。']],
 oil:['長持のふた',['おとなで、棚の瓶を1本ずつ見てみよう。さび止めになるものがある。','さび止めは椿油で、ばあちゃんが髪に使っていた。瓶の並びは、昔と今でちがう。こどもで、鏡台のにおいと同じ瓶を探す。','こどもで、左から4本目の瓶を持って、長持を2回触る。']],
 chest:['長持',['かぎもふたも、もう開く。おとなで、長持を触ってみよう。']],
 note:['じいちゃんの手帳',['おとなで、長持の中の手帳を取って読む。']],
 tree:['床の石',['手帳に、「木の根でも生えてくれんかぎり」とある。こどもの持ち物に、どんぐりがある。','こどもで、石のまわりの土のすきまに、どんぐりをうめる。よく日の当たる所でないと育たない。おとなで、石の色があせた所を見てみよう。','うめるのは、石の右の手前。ちがう所にうめた時は、もう一度触るとほりかえせる。']],
 num:['木箱の錠',['おとなで、木箱の数字を見てみよう。三つだけ、すりへっている。','順番は、こどもの2階にある木箱の、うしろに描いてある。かたつむりは、大きいほうから順。','こどもで、2階の木箱の数字を、9、5、2の順に押す。']],
 crate:['木箱',['錠は外れている。おとなで、木の根の間の木箱を触ってみよう。']],
 door:['蔵の扉',['図面の「頭の高さ」は、七つのときの背のこと。こどもの自分が、ちょうど七つ。','こどもで、棚のいちばん下の板きれを取って、扉の左の柱で背をはかる。','背をはかったら、板きれのすぐ下のふしを、3回引く。']]};
function hintKeys(){const k=S.known;if(!S.open)return['start'];if(SOLVE.some(q=>q==='oil'?S.oil!==S.koil:q==='tree'?S.acorn!==S.kacorn:S.done[q]&&!k[q]))return['now'];for(const q of['win','box','bell'])if(!k[q])return[q];if(!S.chest){const a=['key','oil'].filter(q=>!k[q]);return a.length?a:['chest']}if(!S.noteRead)return['note'];if(!k.tree)return['tree'];if(!k.num)return['num'];return[S.planRead?'door':'crate']}
let hk=null;function showHint(q){const ks=hintKeys();hk=ks.includes(q)?q:ks.includes(hk)?hk:ks[0];const[t,l]=HINT[hk],n=S.hint[hk]=cl(S.hint[hk]||1,1,l.length);save();
 $('ht').innerHTML=ks.length>1?ks.map(x=>`<button data-k="${x}" aria-pressed="${x===hk}">${L(HINT[x][0])}</button>`).join(''):`<b>${L(t)}</b>`;for(const b of $('ht').querySelectorAll('button'))b.onclick=()=>{snd.se('09_mochimono',.7);showHint(b.dataset.k)};
 $('hl').innerHTML=l.slice(0,n).map((x,i)=>`<li${i===l.length-1&&l.length>1?' class="an"':''}>${L(x)}</li>`).join('');$('hn').hidden=n>=l.length;$('hn').textContent=L(n===l.length-1?'答えを見る':'次のヒント');$('hint').hidden=false}
$('hb').onclick=()=>{if(lock||!running)return;snd.se('13_kami',.7);showHint()};$('hn').onclick=()=>{S.hint[hk]++;snd.se('09_mochimono',.7);showHint(hk)};$('hx').onclick=()=>{$('hint').hidden=true;snd.se('13_kami',.5)};
/* 紙を見る */
const br=a=>a.map(t=>`<p>${L(t)}</p>`).join(''),PAPER={note:['n',br(['だいじな木箱は、床の石の下にしまった。','わしの力では、もう持ち上がらん。','木の根でも生えてくれんかぎり、だれにも取れんだろう。'])],
 letter:['l',br(['大人になったな、ちび。','道具は、ぜんぶ おまえにやる。','おまえがいじった所は、なにも直さなかった。窓も、木も、そのままだ。','いちばんの自信作は、蔵の扉だ。図面を見てくれ。'])],
 plan:['p',PLAN+br(['どろぼうよけの扉。閉めると、かんぬきがかかって開かなくなる。','もしもの時のために、柱の<b>ふしを一つだけ、かんぬきの栓</b>にしておいた。抜けば、扉は外れて開く。','ちびの手が届くように、<b>七つの祝いの日の、頭の高さ</b>のふしだ。'])],
 diary:['d','',br(['くらに とじこめられた。','でも こわくなかった。','おおきい ゆびが ずっと いっしょに いて、','おしえて くれたから。'])],rope:['f',''],bell:['f',''],acorn:['f',''],knot:['f','']};
function paper(k,ms){return new Promise(r=>{const[c,t,u]=PAPER[k],p=$('pap'),b=$('pb');p.hidden=false;b.className=c;b.innerHTML=t;if(c==='d'||c==='f'){const i=crayon(k);b.append(i);if(u){const d=document.createElement('div');d.innerHTML=u;b.append(d)}}$('px').hidden=!!ms;snd.se('13_kami');let fin=0;const end=()=>{if(fin)return;fin=1;p.onclick=null;p.hidden=true;snd.se('13_kami',.6);if(k==='plan'){S.planRead=1;save()}r()};$('px').onclick=e=>{e.stopPropagation();end()};p.onclick=null;if(ms){setTimeout(end,ms/SPD);if(TIP[k])setTimeout(()=>{if(!fin)spot(k)},450/SPD)}})}
/* 絵日記の場面では、指の先が光る。子どもが見ていた「大きな指」 */
const TIP={rope:[.667,.41],bell:[.667,.28],acorn:[.81,.74],knot:[.715,.51]};
function spot(k){const c=$('pb').querySelector('canvas');if(!c)return;const d=document.createElement('i');d.className='spot';const b=g.getBoundingClientRect(),q=c.getBoundingClientRect();d.style.left=q.left-b.left+q.width*TIP[k][0]+'px';d.style.top=q.top-b.top+q.height*TIP[k][1]+'px';g.append(d);setTimeout(()=>d.remove(),900);snd.se('02_kodomo_sawaru')}
let yubi=null;
async function diary(){lock=true;view='rbox';face=3;go(1.5);snd.se('03_chikazuku',.8);ui();await wait(1500);await talk('A','……こんなもの、入ってたか。');snd.setDuck(0,1.5);yubi=await snd.song('5_yubi',{fade:1,loop:1});await paper('diary',7500);for(const k of['rope','bell','acorn','knot'])await paper(k,1900);S.diary=1;save();await wait(300);await talk('A','だれの指だろう。');await talk('A','……自分のじゃ、ないな。')}
// 近くで見ているあいだは、小さいものを先に拾う
const PRI={ubox:/^Un/,rbox:/^Rn/,chest:/^(note|lock)$/,pillar:/^knot/,stone:/^hole/,bottles:/^vin/};
function can(id){const A=S.era==='A',big=A&&S.known.tree;if(/^(board|basket|U)/.test(id)!==isUp(view))return false;if(id[0]==='U')return!A;if(/^R|^trunk/.test(id))return big;if(id==='stone'||/^hole/.test(id))return!big;if(id==='note')return A&&S.chest&&!S.note;if(/^knot/.test(id))return view==='pillar';if(/^vin/.test(id))return face===1&&!isUp(view)&&!isDark(id)&&!(S.era==='C'&&S.vin===+id[3]);if(id==='lock')return view==='chest';return true}
const pick=hs=>{if(isVin(view)){const q=hs.find(q=>{const d=q.object.userData.id;return d===view||isVin(d)&&can(d)});return q||{object:W.hot.find(h=>h.userData.id===view)}}hs=hs.filter(q=>can(q.object.userData.id));if(!view&&hs[0]&&hs[0].object.userData.id==='bottles')return hs.find(q=>isVin(q.object.userData.id))||hs[0];if(PRI[view]){const q=hs.find(q=>PRI[view].test(q.object.userData.id));if(q)return q}if(view==='box')return hs.find(q=>(S.era==='C'?/^peg/:S.known.box&&!S.cyl?/^cyl/:/^box/).test(q.object.userData.id))||hs.find(q=>q.object.userData.id==='box')||hs[0];if(view==='window'||view==='bells')return hs.find(q=>/^(window|nails|bell|ladder|hatch)/.test(q.object.userData.id))||hs[0];return hs[0]};
/* 長い棒は細いので、指の太さぶん外れても取れるようにする。近づいたあとは、どこを触ってもいい */
function nearStick(x,y){if(S.era!=='C'||S.stick||face!==2||view&&view!=='desk'&&view!=='gap')return null;const h=W.hot.find(h=>h.userData.id==='gap');if(view==='gap')return{object:h};const r=rd.domElement.getBoundingClientRect(),[a,b]=[.02,1.38].map(u=>{const p=new T.Vector3(0,u,0);W.stick.localToWorld(p).project(cam);return[(p.x+1)/2*r.width+r.left,(1-p.y)/2*r.height+r.top]}),dx=b[0]-a[0],dy=b[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)<44?{object:h}:null}
function touch(x,y){const hs=cast(x,y).intersectObjects(W.hot,false).filter(h=>!h.object.userData.off);
  const h=nearStick(x,y)||pick(hs);
  opt();const p=h?h.point:null;if((S.era==='C'||S.diary)&&running){const q=p||ray.ray.at(1.6,new T.Vector3());W.touch.position.copy(q).addScaledVector(ray.ray.direction,-.06);tg=1;const e=new T.Vector3().copy(q).applyMatrix4(cam.matrixWorldInverse);nudT=[cl(Math.atan2(-e.x,-e.z)*.16,-.09,.09),cl(Math.atan2(e.y,-e.z)*.16+.035,-.05,.11)];clearTimeout(touch.t);touch.t=setTimeout(()=>nudT=[0,0],650/SPD)}
  snd.se(S.era==='A'?'01_otona_sawaru':'02_kodomo_sawaru',.9);if(!h)return null;const id=h.object.userData.id;if(!S.open&&S.era==='A')see(id);isDark(id)?dark(id):ACT[id]();return id}
let tg=0,down=null;
const cvs=$('gl');
cvs.addEventListener('pointerdown',e=>{if(!running)return;down={x:e.clientX,y:e.clientY,lx:lookT[0],ly:lookT[1],mv:0,rope:false};try{cvs.setPointerCapture(e.pointerId)}catch(x){}
  if(!lock&&S.era==='C'&&view==='window'&&!S.done.win){const p=onWall(e.clientX,e.clientY);if(p&&Math.abs(p[0]-1)<.14&&p[1]>1.12&&p[1]<1.93){down.rope=true}}});
cvs.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;down.mv=Math.max(down.mv,Math.hypot(dx,dy));if(lock)return;if(down.rope){if(down.mv>6)ropeMove(e.clientX,e.clientY);return}
  if(down.mv>7){const k=view?.0022:.0034,L=view?.34:.8;lookT=[cl(down.lx+dx*k,-L,L),cl(down.ly+dy*k,-.5,.62)]}});
const upf=e=>{if(!down)return;const d=down;down=null;if(d.rope&&d.mv>6){if(!lock)ropeEnd();return}if(d.mv<=7&&!lock&&e.type==='pointerup')touch(e.clientX,e.clientY)};
cvs.addEventListener('pointerup',upf);cvs.addEventListener('pointercancel',upf);
const turn=d=>{if(lock)return;if(isVin(view)){opt();return vinTurn(d)}if(ROT[view]){view=ROT[view];snd.se('03_chikazuku',.8);go(.8);opt();ui();if(view==='uback')say(S.era==='A'?'何もない。':['はこの うしろに、らくがき。','かたつむりが 3びき。']);if(view==='rback')say('うしろは、土でまっ黒だ。');return}if(view)return;opt();face=(face+d+4)%4;snd.se(S.era==='A'?'04_otona_ashioto':'05_kodomo_ashioto');go(.75)};
$('al').onclick=()=>turn(-1);$('ar').onclick=()=>turn(1);$('back').onclick=()=>{if(lock||!view)return;if(path.length||finger){path=[];finger=null}opt();if(isUp(view)){if(view==='up'){climb(null);return}view='up'}else view=isVin(view)?vinFrom:null;snd.se('03_chikazuku',.8,.9);go(.6);ui()};
let muted=false;const mi=()=>$('mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/>${muted?'<path d="m16 9.500 5 5m0-5-5 5"/>':'<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'}</svg>`;mi();
$('mute').onclick=()=>{muted=!muted;snd.setMute(muted);$('mute').setAttribute('aria-label',L(muted?'音を出す':'音を消す'));mi()};

/* ---- はじまりと、つづく ---- */
async function black(lines,ms=1900){const b=$('blk');b.innerHTML='';b.classList.remove('off');await wait(900);for(const s of lines){const p=document.createElement('p');p.textContent=s;p.style.opacity=0;b.append(p);void p.offsetWidth;p.style.opacity=1;let r0;const t=new Promise(r=>{r0=r;setTimeout(r,ms/SPD)});b.onclick=()=>r0();await t}b.onclick=null}
const unblack=()=>$('blk').classList.add('off');
// 始まり。もう閉じこめられている。暗い中で扉を二度押して、開かない
async function opening(){const b=$('blk');b.innerHTML='';b.classList.remove('off');await wait(1100);$('ttl').hidden=true;view='door';C=from=to=target();ct=1;push(1);await wait(620);unblack();await wait(480);push(1.15);await wait(900)}
function push(k){lunge=1;shake=.55*k;snd.se('16_tobira_osu',k);setSeason(5);fallT=1}
async function start(cont){if(rec)rec.start();snd.unlock();$('st').disabled=$('ct2').disabled=true;for(const n of SE)snd.load(n);
  if(cont){S={...fresh(),...cont,end:0};view=null;face=0}else{S=fresh();face=0;view=null}
  S.done={...zero(),...S.done};S.known={...zero(),...S.known};const st=solved();snd.setEra(S.era);setTimeout(()=>{for(const n of SE2)snd.load(n)},S.known.win?200:60000);
  $('top').hidden=$('bot').hidden=false;size();vals(S.era);bag();ui();tx.textContent='';if(!cont)await opening();else $('ttl').style.opacity=0;
  running=true;lock=true;$('top').hidden=$('bot').hidden=false;size();vals(S.era);bag();if(cont){view=null;C=target();go(.01)}ui();setTimeout(()=>$('ttl').hidden=true,900);snd.music(st);
  if(!cont){await say(['だめだ。……この扉は、昔から固い。','あした、この蔵をこわす。その前に、じいちゃんの箱を取りに来ただけなのに。','スマホは母屋で充電中だ。母さんは、夕方まで帰らない。','暗くて、箱がどこにあるのかも見えない。','七つのときも、ここに閉じこめられた。朝まで泣いて、じいちゃんに開けてもらった。'],{on:i=>{if(i===3){view='wide';go(1.1)}if(i===4){view=null;face=0;go(1.1)}}});view=null;go(1)}else if(S.known.door){await wait(700);return epilogue()}lock=false;ui()}
/* 柱は1回さわれば、そのまま七つの自分へ */
async function toPast(){enter('pillar');lock=true;ui();await wait(450);await say(['背くらべの線だ。九つと、十。','その前のは、ない。'],{});await wait(1100);return toChild()}
async function toChild(){lock=true;ui();await say(['七つのときは、どのくらいだったかな。'],{hold:false});await wait(900);snd.se('06_kodomo_ni');snd.setEra('C');say(['']);const a={p:[...C.p],yaw:C.yaw+look[0],pit:C.pit+look[1],fov:C.fov};look=[0,0];lookT=[0,0];
  S.era='C';view=null;face=0;const b=target('C');b.yaw+=Math.round((a.yaw-b.yaw)/6.2832)*6.2832;setRope();await lapse({sec:4.4,cam:[a,b],rev:1});S.open=true;tint('#ffc978',.35,900);vals('C');bag();save();await wait(500);
  let again=0;try{again=localStorage.getItem('kura-cleared')}catch(e){}if(again)await say('あ。ゆびだ。また きてくれた。').then(()=>wait(1300));await say(['もういいかいって、きこえなくなった。','あかない。だれかー！','……みんな、おまつりに いっちゃったんだ。']);await wait(700);
  W.touch.position.set(0,1.5,-.6);tg=1.4;snd.se('02_kodomo_sawaru',1);nudT=[0,.16];await wait(900);await say('……いま、なにか ひかった？');nudT=[0,0];$('sw').hidden=false;$('sw').style.opacity=0;void $('sw').offsetWidth;$('sw').style.opacity=1;$('bA').classList.add('call');await wait(300);lock=false;ui()}
/* ---- 結果。何人目の脱出か、時間のランキング、シェア ---- */
const mmss=s=>{s=Math.floor(s);return window.$L?window.$L`${Math.floor(s/60)}分${s%60}秒`:Math.floor(s/60)+'分'+s%60+'秒'};
const rec=TG?TG.game('kura',{title:L('蔵からの脱出'),tags:TGL?TGL.tags('곳간에서탈출','EscapeTheOldStorehouse'):null,order:'low',rank:s=>Math.max(1,Math.round(s)),unrank:s=>s,format:mmss}):null;
let esc=null;const escNo=()=>esc&&esc.state==='ok'&&!esc.preview?esc.n:0;
function finish(){const secs=Math.max(1,Math.round(S.t));$('bot').hidden=true;$('et').textContent=mmss(secs);$('end').hidden=false;$('end').scrollTop=0;if(esc)window.TGEscape.paint($('escImg'),esc,{secs});else $('escImg').hidden=true;$('share').hidden=$('rank').hidden=!rec;if(rec)try{rec.finish(secs)}catch(e){}$('blk').classList.add('off')}
$('share').onclick=async()=>{const b=$('share');if(!rec)return;const n=escNo(),w=n?(window.$L?window.$L`蔵からの脱出：${n.toLocaleString('ja-JP')}人目の脱出！`:''):L('蔵から、脱出した。');const r=await rec.share(w,esc&&esc.state!=='wait'?{image:$('escImg')}:null);b.textContent=L({shared:'シェアした！',copied:'コピーした！',fail:'できなかった'}[r]||'Xにシェア')};
$('rank').onclick=()=>{if(rec&&TG.ui)TG.ui.ranking(rec)};
$('again').onclick=()=>{try{localStorage.removeItem('kura-save')}catch(x){}location.reload()};
/* 外へ。結末 */
let out=null;
async function outside(){lock=true;ui();say(['']);await black([],0);await wait(300);if(window.TGEscape)try{esc=TGEscape.start('kura')}catch(e){}out=buildOut();out.t=0;$('top').hidden=true;$('bag').style.visibility='hidden';snd.setDuck(0,.5);let tk=null;snd.song('D_mushi_taiko',{loop:1,fade:4,gain:.4}).then(x=>tk=x);unblack();await wait(2800);await talk('A','この蔵は、残そう。');await wait(700);await talk('M','扉、ちゃんと閉めてきてね。');if(yubi)yubi.stop(.25);if(tk)tk.stop(.25);out.look=1;await wait(1700);await talk('A','無理だよ。');await talk('A','この扉は、昔から壊れている。');await wait(900);
  S.end=1;save();try{localStorage.setItem('kura-cleared','1')}catch(e){}await black([],0);out=null;snd.song('5_yubi',{fade:.4,at:58,gain:.8});finish()}
const SE2=['35_kagi_sawaru','36_kagi_mawaranai','37_jou_hazureru','38_bin','39_abura','40_fuku','41_futa_hiraku','42_tsuchi','43_ki_ga_sodatsu','44_ishi','45_suuji','46a_fushi_1','46b_fushi_2','46c_fushi_3','47_fushi_oreru','48_tobira_katamuku','13_kami','15_kugi_ochiru'];
const SE=['01_otona_sawaru','02_kodomo_sawaru','03_chikazuku','04_otona_ashioto','05_kodomo_ashioto','06_kodomo_ni','07_otona_ni','08_te_ni_ireru','09_mochimono','10a_moji_otona','10b_moji_kodomo','11_sabi','12_mukashi_ga_kawaru','16_tobira_osu','17_mado_hiraku','18_mado_shimaru','19_nawa_kakeru','20_nawa_hazureru','21_hokori','22_bou_osu','23_modoru','24_hako_hiraku','25_tsutsu','26_naranai_suzu',...NOTE,'32_suzu_issei','33_omori','34_hashigo','tobi'];
window.__se=SE;

/* ---- まわす ---- */
let last=0,T0=0;
function frame(now,dry){const dt=Math.min(.05,(now-last)/1000||.016);last=now;T0+=dt;
  for(let i=anims.length;i--;){const a=anims[i];a.t=Math.min(1,a.t+dt/a.d);v[a.k]=lerp(a.a,a.b,a.ez(a.t));if(a.t>=1){anims.splice(i,1);a.r()}}
  stepCam(dt);
  // 扉を押した時の、体の重みと、落ちるほこり
  if(lunge>.01){cam.position.z-=.13*lunge*lunge;cam.position.y-=.03*lunge;lunge*=Math.exp(-dt*6.5);cam.updateMatrixWorld()}if(fallT>0&&!lap){fallT=Math.max(0,fallT-dt*.5*SPD);sea.material.opacity=.75*Math.min(1,fallT*2);const p=sea.geometry.attributes.position;sea.userData.forEach(([a,b,c,d],j)=>{const q=(1-fallT)*(.7+.9*b);p.setXYZ(j,(a-.5)*1.1+.02*Math.sin(d+q*9),.75-q*q*1.5+.1*c,-.75-.5*c)});p.needsUpdate=true}
  if(shake>.01){cam.position.x+=Math.sin(T0*61)*.012*shake;cam.position.y+=Math.cos(T0*73)*.012*shake;shake*=Math.exp(-dt*6);cam.updateMatrixWorld()}
  W.pegs.forEach((p,i)=>{pegY[i]+=(pegT[i]-pegY[i])*(1-Math.exp(-dt*22));p.position.y=pegY[i]});
  W.bells.forEach((b,i)=>{bellA[i]*=Math.exp(-dt*(S.era==='A'?7:1.5));b.rotation.x=Math.sin(T0*13+i)*bellA[i]*.32;const o=W.orbs[i],u=o.userData;orb[i]=Math.max(0,orb[i]-dt*.42);const y=W.orbY(BELL_LV[i]);u.y=u.y===undefined?y:lerp(u.y,y,1-Math.exp(-dt*7));o.position.y=u.y;o.material.opacity=Math.min(1,orb[i]*2.2)});
  scaleA=Math.max(0,scaleA-dt*.16);W.scale.forEach(s=>s.material.opacity=Math.min(.34,scaleA));
  tg=Math.max(0,tg-dt*1.5);W.touch.material.opacity=Math.min(1,tg)*.85;W.touch.scale.setScalar(.10+.26*(1-Math.min(1,tg)));
  if(lap)stepLap(dt);v.up=lap&&lap.cross?(lap.up?1:0):v.up;paint(W,v,T0,lap);paint2(W,v,T0,lap);if(running&&!S.end&&!document.hidden)S.t+=dt;if(out){out.update(dt*SPD,VW/VH);if(!dry)rd.render(out.S,out.cam)}else if(!dry)rd.render(scene,cam)}
function loop(n){if(!document.hidden)frame(n,false);requestAnimationFrame(loop)}
const fontsReady=document.fonts?Promise.race([Promise.all(['600 40px "Shippori Mincho"','500 16px "Kiwi Maru"'].map(f=>document.fonts.load(f,'一二三四五九十つ酢墨柿渋松椿油あ'+(JA?'':'Camellia')))),wait(3500)]):Promise.resolve();
fontsReady.catch(()=>{}).then(()=>{W=build(scene);build2(W,scene);W.addHot('trunk',.4,2.5,.4,-.1,1.3,-.28,W.F[3]);scene.add(cam);size();face=0;view='wide';C=target('A');view=null;const b=$('st');b.disabled=false;const r=restore();b.textContent=L(r?'つづきから':'はじめる');b.onclick=()=>start(r);if(r){$('ct2').hidden=false;$('ct2').onclick=()=>start()}if(window.__noloop)window.__k={crayon,KEYS,KORD,get out(){return out},get lap(){return lap},probe:(x,y)=>{const hs=cast(x,y).intersectObjects(W.hot,false).filter(h=>!h.object.userData.off);return(nearStick(x,y)||pick(hs))?.object.userData.id},unlock:()=>{lock=false;running=true},toChild,get S(){return S},get face(){return face},get view(){return view},get lock(){return lock},v,frame,touch,turn,cam,W,scene,ACT,toEra,peg,bell,snd,pj:(x,y,z,f)=>{const p=new T.Vector3(...loc(f,[x,y,z])).project(cam);return[(p.x+1)/2*VW,(1-p.y)/2*VH]},setView:n=>{view=n;if(n)face=VIEWS[n].f;C=target();look=[0,0];lookT=[0,0];from=to=C;ct=1},setFace:f=>{face=f;view=null;C=target();from=to=C;ct=1},floor,climb,paper,finale,outside,diary,drawKeys,anim,vals,dbg:o=>{Object.assign(S,o);vals(S.era)},hide:x=>{$('ttl').hidden=x;$('bot').hidden=!x;$('top').hidden=!x;size()}};if(!window.__noloop)requestAnimationFrame(loop)});
