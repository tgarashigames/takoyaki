/* たまに起きる演出。1回遊ぶごとに、段の合計で 1/4、1/100、1/1000、1/10000。画面では、めずらしいとは言わない。
   2段目からは、シェアの絵を、その瞬間の写真とせりふ（q）に替える。
   どの演出も、押すのは1人に1回、鼻先の近さが記録、という決まりは変えない。せりふは rarev.js（src/rare.py が作る）
   D の中身:
     who … その番に来る人 / whole … 1回まるごとつづく（ないものは、3〜5人目のだれか1人だけ） / at … 何人目か（0から） / cast … ほかに読む人
     guest(g,x) … 歩き方を変える / base(s,x) … 中の人と扉（wholeなら、ずっと） / pose(s,p,x) … 客の形。p は gl.draw の people の1人
     view(V,x) … 向き / open(s,x) … 開いたあとを全部自分で動かす。終わったら true / shot(x) … 写真をとる瞬間 / tap(x) … true なら、押しても開かない
   x … index.html が渡す今の様子（T, pt, n, phase, g, door, pos, z0, say, later, SND, gl, v：その演出だけのメモ） */
(function(){
'use strict';
const PI=Math.PI,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},D=180/PI;
const TIER=[[.25,['back','mini','oyako','futago','sumaho','wasure','knock','miru','dougyou','shinobi','dash','hako','kata','shudou','nemuri','dairi']],[.01,['teiden','honto','dantai','koutai']],[.001,['robo','mujuu','doakuru','nashi']],[.0001,['kyaku','mugen','koushin']]];
/* 速さだけを決めて歩かせる。f(g,dt) が今の速さを返す（0 なら止まる） */
function walk(g,f){g.step=dt=>{if(g.done)return 0;g.slow=f.slow===0?1:g.gap<JID.SLOW?cl(.4+.6*Math.max(0,(g.gap-JID.SLOW+.12)/.12)):1;const r=dt;dt*=g.slow;g.t+=dt;const v=f(g,dt,r);g.speed+=(v-g.speed)*Math.min(1,dt*14);g.gap-=g.speed*dt;if(g.gap<=0){g.gap=0;g.done='hit'}return dt}}
/* at まで来たら len 秒だけ止まる。止まったときに f を呼ぶ */
function pause(g,at,len,f,v2=1.1){let w=0;const v=g.v;g.stop=0;walk(g,(g,dt,r)=>{if(g.gap<=at&&w<len){if(!w&&f)f();w+=r;g.stop=w;g.slow=1;return v*.02}return w?v*v2:v})}
const two=(s,p,o)=>{const q=Object.assign({},p,o);s.people.push(q);return q},arr=(s,x,ang)=>{s.view.pitch=ang;return s.view};
const wide=(V,a,b,pitch,vf,min=0)=>{const l=Math.atan((.75-a)/3)*D,r=Math.atan((.75-b)/3)*D;V.yaw=(l+r)/2;V.fov=cl(vf(l-r),Math.max(20,min),74);V.pitch=pitch;V.k=4};
const DEF={
back:{who:'musubi',pose(s,p){p.turn=PI;p.tip='back';p.v=-(p.v||0);p.nod=0;p.lean=0}},
mini:{who:'bucho',up:1,guest(g){g.v=.75},pose(s,p){p.s=.42;p.v=(p.v||0)/.42},base(s,x){if(x.phase==='come'||x.phase==='hit'||x.pt<1)s.tilt=-.75},view(V,x){const k=1-ss(.3,2,x.g.gap);V.fov=Math.max(V.fov,mix(V.fov,36,k));V.pitch=mix(V.pitch,-7.5,k)}},
oyako:{who:'hishi',cast:['hishi#1'],pose(s,p){two(s,p,{id:'hishi#1',s:.55,x:(p.x||0)-.42,hold:p.hold-.1,v:(p.v||0)/.55,lean:0,nod:0})},base(s,x){s.tilt=-.3},view(V,x){const k=1-ss(.3,2,x.g.gap);V.fov=Math.max(V.fov,mix(V.fov,32,k));V.pitch=mix(V.pitch,-5.5,k)}},
futago:{who:'nitto',cast:['nitto#1'],pose(s,p){const q=two(s,p,{id:'nitto#1',lip:'nitto',x:(p.x||0)-.34,hold:p.hold-.26});p.x=(p.x||0)+.16}},
sumaho:{who:'parka',pose(s,p,x){p.pose='phone';p.nod=x.phase==='hit'?p.nod:1.15;p.lean=0}},
wasure:{who:'kaisha',guest(g,x){let m=0,w=0;const f=(g,dt,r)=>{if(m===0){if(g.gap<=.34){m=1;x.say('x1')}return g.v}if(m===1){w+=r;g.turn=ss(.5,1.1,w);g.slow=1;if(w>1.2)m=2;return 0}if(m===2){g.slow=1;if(g.gap>1.25){m=3;w=0;x.say('x2')}return-1.25}if(m===3){w+=r;g.turn=1-ss(.4,1,w);if(w>1)m=4;return 0}return g.v*1.45};walk(g,f)},pose(s,p,x){if(x.phase==='come'){p.turn=PI*(x.g.turn||0);p.v=Math.abs(p.v||0);if(x.g.turn)p.lean=0;p.walk=Math.max(.05,cl(Math.abs(x.g.speed)))}else if(x.g.turn>.5&&x.phase==='open')p.turn=PI*(1-ss(0,.5,x.pt))}},
knock:{who:'mensetsu',guest(g,x){pause(g,.24,2.6,()=>{for(const d of[.5,.95,1.4])x.later(d,()=>x.SND.knock());x.later(1.5,()=>x.say('x1'))},1.15)},pose(s,p,x){const w=x.g.stop||0;if(x.phase==='come'&&w){p.pose='knock';p.pw=ss(0,.35,w)*(1-ss(2,2.5,w));p.kn=w>.38&&w<1.5?Math.max(0,Math.cos((w-.5)/.45*2*PI)):0;p.walk=Math.min(p.walk,.1);p.lean=0}}},
miru:{who:'murasaki',guest(g,x){pause(g,.13,2.8,()=>x.later(.9,()=>x.say('x1')),1.1)},pose(s,p,x){const w=x.g.stop||0;if(x.phase==='come'&&w){p.look=.12*Math.sin(w*1.7);p.rise=1.4;p.lean=.16;p.walk=.05}},base(s,x){if(x.phase==='come'&&x.g.stop>.2)s.look=.5*ss(.2,.8,x.g.stop)}},
dougyou:{who:'jii',guest(g,x){pause(g,.2,3.4,null,1.2)},pose(s,p,x){const w=x.g.stop||0;if(x.phase==='come'&&w){p.pose='palm';p.pw=ss(0,.6,w)*(1-ss(2.9,3.4,w)*.0);p.walk=.05}else if(x.phase==='open'&&w){p.pose='palm';p.pw=1-ss(0,.35,x.pt)}}},
shinobi:{who:'beige',guest(g,x){let w=0;walk(g,(g,dt,r)=>{w+=r;const c=w%1.25;g.still=c>.62;if(g.still)g.slow=1;return g.still?0:g.v*(g.gap<.6?.95:1.35)})},pose(s,p,x){if(x.phase==='come'){p.walk=1;p.lean=.5;p.nod=.2;p.rise=1.2}}},
dash:{who:'jersey',guest(g){g.gap=5.4;const v=3.1;walk(g,()=>v)},pose(s,p,x){p.kind='fast';p.lean=.55;if(x.phase==='come')p.walk=1}},
hako:{who:'momo',guest(g){g.v=.95},pose(s,p){p.tip='box';p.pose='box';p.lean=0},view(V,x){if(x.phase==='come'&&x.g.gap<.9)wide(V,-x.g.gap-.95,.62,-1,x.vf)}},
kata:{who:'kaisha',whole:1,base(s,x){s.one=1;s.dx=s.dx*.8},pose(s,p,x){if(x.phase!=='come'&&x.phase!=='hit')p.x=-.42*ss(-.3,-.02,x.pos)},all:1},
shudou:{who:'musubi',whole:1,base(s){s.sign=1}},
nemuri:{who:'parka',base(s,x){const a=x.phase==='open'||x.phase==='shut'||x.phase==='hit'?ss(.5,.8,x.pt+(x.phase==='shut'?2:0)):0;s.eyes=1-a;s.tilt=-(.55+.1*Math.sin(x.T*1.6))*(1-a)}},
dairi:{whole:1,inner:'bucho',cast:['bucho'],base(s){s.inner='bucho'}},
/* ---- 100回に1回 */
teiden:{who:'murasaki',q:['x2',0],guest(g,x){pause(g,1.25,1.1,()=>{x.v.d=x.T;x.SND.power(0);x.later(.5,()=>{x.say('x1');x.say('x2')})},1)},base(s,x){if(x.v.d!=null){let k=x.T-x.v.d<.14?1:x.T-x.v.d<.24?.3:.9;if(x.phase==='shut'&&x.n===x.slot&&x.pt>.55&&!x.v.up){x.v.up=x.T;x.SND.power(1)}if(x.v.up)k=Math.max(0,.9-(x.T-x.v.up)*6);s.dark=k}},shot:x=>x.v.d!=null&&!x.v.up&&(x.g.gap<.5||x.phase==='open')},
honto:{who:'hishi',q:['i',0],base(s,x){s.hand=0;s.dx=s.dx;if(x.phase==='open'&&x.pt>.2)s.tilt=-.3*ss(.3,.8,x.pt)*(1-ss(1.6,2.2,x.pt))},shot:x=>x.phase==='open'&&x.pt>.28&&x.pt<.6},
dantai:{who:'kaisha',cast:[1,2,3,4,5,6].map(i=>'kaisha#'+i),q:['g',1],tail:3.3,pose(s,p){for(let i=1;i<7;i++){const h=p.hold-i*.56;if(h<2.4)two(s,p,{id:'kaisha#'+i,lip:'kaisha',hold:h,lean:0,nod:0,walk:Math.max(.05,p.walk)})}},view(V,x){if(x.phase==='come'&&x.g.gap<.6)return;if(x.phase==='open')wide(V,-2.6,.9,-3,x.vf)},shot:x=>x.phase==='open'&&x.pos>-.02&&x.pt>1.2},
koutai:{who:'naka#1',cast:['naka#1'],q:['a',1],pose(s,p,x){p.lip='naka';if(x.phase==='come'||x.phase==='hit'){p.pose='palm';p.pw=1-ss(.14,.42,x.g.gap)}else if(x.phase==='open'){p.pose='palm';p.pw=1-ss(0,.4,x.pt)}},shot:x=>x.g.gap<.13||x.phase==='open'},
/* ---- 1000回に1回 */
robo:{who:'mensetsu#robo',cast:['mensetsu#robo'],q:['g',0],guest(g){const v=.9;walk(g,()=>v)},pose(s,p){p.lip='robo';p.stiff=1;p.lean=0;p.nod=0;p.rise=0;p.bl=0},shot:x=>x.g.gap<.16||x.phase==='open'},
mujuu:{who:'kaisha',q:['i',0],guest(g){g.v=.8},base(s,x){const k=x.phase==='gap'?ss(0,1.2,x.pt):x.phase==='shut'?1-ss(.1,.7,x.pt):1;s.iny=k*(.13+.05*Math.sin(x.T*1.3));s.boxes=[[-.9,mix(-.4,.75+.08*Math.sin(x.T),k),-1.5,x.T*.3,x.T*.2,.4],[.9,mix(-.4,1.9+.07*Math.sin(x.T*.8),k),-.8,1+x.T*.2,.4,x.T*.25]]},pose(s,p,x){p.rx=1.28;p.ny=1.5+.05*Math.sin(x.T*1.5);p.walk=0;p.lean=0;p.nod=0},view(V,x){if(x.phase!=='gap'){const g=x.phase==='come'?x.g.gap:.2;if(x.phase==='come')wide(V,-g-1.5,.62,-1,x.vf,40)}},shot:x=>x.g.gap<.3||x.phase==='open'},
doakuru:{who:'jii',q:['i',0],guest(g){g.gap=2.35;g.v=.8},base(s,x){const v=x.v;if(x.phase==='come'){s.dz=-(2.35-x.g.gap);s.inwalk=cl(x.g.speed*1.5);s.inv=x.g.speed*x.g.slow}else if(x.phase==='hit')s.dz=-2.35;v.dz=s.dz;v.walk=1},
 pose(s,p,x){if(x.phase==='come'){p.hold=-2.35;p.walk=.03;p.v=0;p.lean=0}else if(x.phase==='hit')p.hold=-2.35-.1*ss(.12,.5,x.pt)},
 view(V,x){if(x.phase==='come'||x.phase==='hit')wide(V,-2.95,x.phase==='hit'?-1.75:s0(x)+.75,mix(-3.5,1,1-ss(.2,1.6,x.g.gap)),x.vf,24)},
 open(s,x){const t=x.pt,d0=-(2.35-x.z0),a=ss(0,.5,t),b=ss(.6,1.8,t),c=ss(3,6,t);s.door=a;s.dx=.63*a*(1-ss(5.9,6.4,t));s.step=(t-.1)/.5;s.dz=mix(mix(d0,-3.35,b),0,c);s.inwalk=Math.max(b*(1-b),c*(1-c))*4;s.inv=b<1?1:-1;if(t>5.9)s.door=1-ss(5.9,6.4,t);const h=-2.35+Math.max(0,t-2)*.92,w=ss(2,2.3,t);if(h<2.6)s.people.push({id:x.g.id,z:h,hold:h,walk:w,v:.92*w,kind:'slow',x:-.16*w});wide(s.view,Math.min(h-.5,s.dz-.1),Math.max(h+.3,s.dz+.6),-1,x.vf,26);s.view.k=3;return t>6.5},shot:x=>x.phase==='come'?x.g.gap<.9:x.phase==='open'},
nashi:{who:'nitto',whole:1,q:['a',1],base(s){s.noglass=1},shot:x=>x.n===x.slot&&(x.g.gap<.12||x.phase==='open')},
/* ---- 10000回に1回 */
kyaku:{who:'parka',at:5,q:['x1',0],pose(s,p,x){if(x.phase==='come'){p.pose='palm';p.pw=1-ss(.18,.5,x.g.gap)}},base(s,x){if(x.v.in){s.inner='parka';s.people.push({id:'naka',z:-.3,hold:-.1,walk:.05,kind:'m',rise:.8})}else if(x.phase==='come'||x.phase==='hit')s.hand=ss(.2,.7,x.g.gap)},
 open(s,x){const t=x.pt,v=x.v,z0=x.z0;s.hand=0;s.noinner=1;s.door=ss(0,.55,t)*(1-ss(6.3,6.9,t));s.dx=0;const on=(k,f)=>{if(!v[k]){v[k]=1;f()}};
  /* 客が開けて、中の人が出ていく。入れかわって、外から見る */
  if(t<5.6){const a=ss(.7,1.4,t),b=ss(3.6,4.8,t);s.people.push({id:'parka',z:-.3,hold:mix(mix(-z0,-.3,a),.5,b),x:.6*a,walk:Math.max(a*(1-a),b*(1-b))*4,v:.9,kind:'f',pose:'palm',pull:1,pw:1-ss(.5,.8,t)})}
  else{s.noinner=0;s.inner='parka';s.dx=.6*(1-ss(5.7,6.4,t));s.hand=ss(6.1,6.7,t);s.step=(t-5.7)/.7}
  const q=ss(1.5,4.2,t),r=ss(8,10.4,t),z=mix(mix(.25,-2,q),-.1,r);s.people.push({id:'naka',z,hold:z,turn:PI*(1-ss(6.8,7.8,t)),walk:Math.max(.05,q*(1-q)*4,r*(1-r)*4),v:r>0?.95:.9,kind:'m',rise:r});
  if(t>4.4)on('a',()=>{x.say('x1')});if(t>7.6)on('b',()=>x.say('x2'));if(t>10.2)on('c',()=>x.say('x3'));if(t>6.3)on('d',()=>x.SND.close());
  wide(s.view,Math.min(-.6,z-.45),t>9.6?.62:.75,-1.5,x.vf,t>9.6?20:28);s.view.k=2.5;if(t>12&&!x.busy){v.in=1;return true}return false},shot:x=>x.v.a&&x.pt>4.9},
mugen:{who:'beige',q:['a',0],cast:['naka#1','naka#2','naka#3'],guest(g,x){g.gap=4.3;const v=g.v;walk(g,(g)=>v*(g.gap>.8?1.1:1))},base(s,x){const z=x.phase==='come'?-x.g.gap:x.phase==='hit'?0:x.phase==='gap'?-9:x.pos,v=x.v;v.o=v.o||[0,0,0];s.doors=[0,1,2].map(i=>{const dz=-1.05*(i+1),on=z>dz-.34&&z<dz+.5;const k='p'+i;if(on&&!v[k]){v[k]=1;x.SND.open();x.say('x'+(3-i));if(i===0)x.say('a')}v.o[i]=cl(v.o[i]+(on?1:-1)*x.dt*3.2);const a=ss(0,1,v.o[i]);return{id:'naka#'+(i+1),z:dz,op:a,dx:.63*a,step:v.o[i],lip:x.lip('naka',3-i)}})},
 view(V,x){if(x.phase==='come'&&x.g.gap>.9)wide(V,Math.min(-3.3,-x.g.gap-.3),.6,-3.5,x.vf);else if(x.phase==='gap')wide(V,-3.4,.6,-3.5,x.vf)},shot:x=>x.g.gap<2.6||x.phase==='open'},
koushin:{who:'hishi',q:['x2',0],guest(g,x){const v=g.v;let w=0;walk(g,(g,dt,r)=>{if(w===0&&g.gap>1)return v;if(w===0){x.say('x1');x.SND.power(0);x.later(4.6,()=>x.say('x2'))}w+=r;g.slow=1;x.v.p=cl(w/8.2);if(w>=8.2){if(!x.v.ok){x.v.ok=1;x.SND.chime();x.say('x3')}g.slow=.5;return v*.8}return g.gap>.3?v*.7:0})},base(s,x){const p=x.v.p;if(p>0&&!x.v.ok&&x.phase==='come'){s.freeze=1;s.lips.naka=0;x.bar(p<.3?p*1.9:p<.8?.57+(p-.3)*.3:.72+(p-.8)*1.4)}else x.bar(-1)},tap:x=>x.v.p>0&&!x.v.ok,shot:x=>x.v.p>.45}
};
const s0=x=>-(2.35-x.g.gap);
function roll(force){let t=-1;if(!force){let u=Math.random();for(let i=3;i>=0;i--){if(u<TIER[i][0]){t=i;break}u-=TIER[i][0]}if(t<0)return null}
 else return make(force);
 /* まだ見ていないものから出す */
 let h=[];try{h=JSON.parse(localStorage.getItem('jidoudoor-odd'))||[]}catch(e){}const a=TIER[t][1],un=a.filter(i=>!h.includes(i)),p=un.length?un:a;return make(p[Math.random()*p.length|0])}
function make(id){const d=DEF[id];return{id,d,tier:TIER.findIndex(t=>t[1].includes(id)),slot:d.at!=null?d.at:2+(Math.random()*3|0),ok:false,v:{}}}
function seen(r){let h=[];try{h=JSON.parse(localStorage.getItem('jidoudoor-odd'))||[]}catch(e){}const a=TIER[r.tier][1];h=h.filter(i=>i!==r.id);if(a.every(i=>i===r.id||h.includes(i)))h=h.filter(i=>!a.includes(i));h.push(r.id);try{localStorage.setItem('jidoudoor-odd',JSON.stringify(h))}catch(e){}}
window.RARE={TIER,DEF,roll,make,seen};
})();
