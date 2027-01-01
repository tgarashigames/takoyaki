/* 絵と音と進行。決まりは sim.js、人は people.js、絵の寸法は dims.js（src/pack.py が作る）
   絵の中の長さは m。取り口のまん中が (0,0)、上が正 */
(()=>{const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d'),box=$('box'),{make,judge,cl,PEN}=SIM,PP=PEOPLE,D=DIM,N=PP.length;
const ss=(a,b,t)=>{t=cl((t-a)/(b-a),0,1);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.random()*a.length|0];
for(const k in D)if(D[k].chin!==undefined)D[k].chin-=.065; /* 手前のフィルムに隠れるぶん */
const IM={},load=(n)=>IM[n]||(IM[n]=(()=>{const i=new Image();i.decoding='async';i.src=(window.PICS||{})[n]||'img/'+n+'.webp';return i})());
const KS=['u','uc','uo','ug','m','k1','k2','c','o'],loadP=i=>{if(PP[i])for(const k of KS)load(PP[i].id+'_'+k)};
for(const k of['bg','near','lip','hand'])load(k);loadP(0);loadP(1);
addEventListener('load',()=>setTimeout(()=>{for(let i=2;i<N;i++)loadP(i);for(const p of PP)load(p.id+'_s')},300));
let W=0,H=0,R=1;const size=()=>{W=box.clientWidth;H=box.clientHeight;R=Math.min(devicePixelRatio||1,2.5);cv.width=W*R;cv.height=H*R};addEventListener('resize',size);size();

/* ---- 音 ---- */
let ac=null,out=null,vbuf=null,muted=false,now=null,wait=null;
/* 押す前に読みこんでおく。間に合わないときは、届きしだい途中からでなく頭から流す */
const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;fetch('voice.mp3').then(r=>r.arrayBuffer()).then(b=>new OC(1,1,24000).decodeAudioData(b,v=>vbuf=v,()=>{})).catch(()=>{});
const sound=()=>{if(ac){ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=muted?0:1;const cp=ac.createDynamicsCompressor();out.connect(cp);cp.connect(ac.destination);rub()}catch(e){ac=null}};
let rubG=null,rubF=null;const noise=s=>{const b=ac.createBuffer(1,ac.sampleRate*s,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
const rub=()=>{const n=ac.createBufferSource();n.buffer=noise(2);n.loop=true;rubF=ac.createBiquadFilter();rubF.type='bandpass';rubF.frequency.value=2400;rubF.Q.value=.6;rubG=ac.createGain();rubG.gain.value=0;n.connect(rubF);rubF.connect(rubG);rubG.connect(out);n.start()};
const puff=(f,t,g,q=1)=>{if(!ac)return;const n=ac.createBufferSource();n.buffer=noise(t);const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(f,ac.currentTime);b.frequency.exponentialRampToValueAtTime(f*.45,ac.currentTime+t);b.Q.value=q;const k=ac.createGain();k.gain.setValueAtTime(g,ac.currentTime);k.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);n.connect(b);b.connect(k);k.connect(out);n.start()};
const pop=()=>{if(!ac)return;const o=ac.createOscillator(),k=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(260,t);o.frequency.exponentialRampToValueAtTime(620,t+.05);k.gain.setValueAtTime(.35,t);k.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(k);k.connect(out);o.start(t);o.stop(t+.1);puff(1500,.09,.35)};
/* せりふは最後まで流す。話している間に次が来たら1つだけ待たせ、古くなったら捨てる */
const last={};const choose=(who,k)=>{const a=Object.keys(VOICE).filter(n=>n.startsWith(who+'_'+k)&&/\d$/.test(n)&&n.slice((who+'_'+k).length).length===1);let p=a.filter(n=>!last[n]);if(!p.length){a.forEach(n=>last[n]=0);p=a}const n=pick(p);last[n]=1;return n};
const say=(who,k,late=2.5)=>{const it={who,n:choose(who,k),till:T+late};if(now)wait=it;else speak(it)};
const speak=it=>{const[s,d,t]=VOICE[it.n];now={who:it.who,t:0,d,s};$('cap').innerHTML='';const e=document.createElement('span');e.textContent=t;if(it.who==='ann')e.className='a';$('cap').append(e);play()};
const play=()=>{if(!ac||!vbuf||now.on)return;now.on=1;now.t=0;const b=ac.createBufferSource();b.buffer=vbuf;b.connect(out);b.start(0,now.s,now.d)};
const voiceStep=dt=>{if(!now)return;if(!now.on)play();now.t+=dt;if(now.t>now.d+.12){now=null;if(wait&&wait.till>T){const w=wait;wait=null;speak(w)}else{wait=null;$('cap').innerHTML=''}}};
const talking=id=>now&&now.who===id&&now.t<now.d-.08&&Math.sin(now.t*23)+.5*Math.sin(now.t*37)>-.25;

/* ---- 進行 ---- */
let T=0,mode='top',i=0,S=null,ph='idle',pt=0,base=0,sum=0,log=[],gone=null,cam={z:0,y:0},fx=0,lean=0,sx=0,sy=0,pid=null,raise=0,handIn=0,said=false,pops=0,pulls=0,rest=0;
const id=k=>PP[k].id,full=k=>k+1<N?D[id(k+1)].grip+.07-D[id(k)].ank-D[id(k+1)].chin+D[id(k)].chin-base:D[id(k)].chin-D[id(k)].foot+.12-base;
const set=p=>{ph=p;pt=0};
const begin=()=>{i=0;sum=0;log=[];gone=null;base=0;pulls=0;mode='play';$('top').classList.add('hide');$('end').classList.add('hide');$('acts').classList.add('hide');$('hud').classList.remove('hide');$('mute').classList.remove('hide');S=make(full(0),PP[0],PP[1]);raise=0;handIn=0;set('idle');hud();say('ann','start');hint('上へ引っぱる。次の人の頭だけ出たら、はなす')};
const hud=()=>{$('left').innerHTML=(N-i)+'<small>人</small>';$('sum').innerHTML=sum.toFixed(1)+'<small>cm</small>'};
const hint=t=>{$('hint').classList.toggle('hide',!t);if(t)$('hint').firstChild.textContent=t};
const jd=(a,b)=>{const e=$('jd');e.innerHTML='';e.append(a);const s=document.createElement('small');s.textContent=b;e.append(s);e.style.top=H*.2+'px';e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none',offset:.12},{opacity:1,offset:.8},{opacity:0}],{duration:1700})};
const grab=()=>{if(mode!=='play'||ph!=='idle'||!S||S.fresh&&rest<S.low+.4)return false;set('pull');S.hold=true;S.q=S.s;said=false;pops=0;puff(3000,.12,.15)};
const release=()=>{if(ph!=='pull')return;S.hold=false;if(i===N-1){if(S.s>S.full)away();else set('idle');return}
  const e=S.e;if(judge(e)==='hold'){set('idle');if(S.s>.4)hint('まだ足が出きっていない。もう一度引く');return}set('settle')};
const away=(two)=>{gone={k:i,t:0,y:S.s,b0:base,st:S.st,two};puff(1800,.3,.3)};
const settle=()=>{const e=S.e,j=judge(e),cm=e*100,nx=id(i+1),p=j==='sink'||j==='two'?PEN:Math.abs(cm);hint('');sum+=p;pulls++;
  const M={just:'ちょうど',good:'ほぼ頭だけ',over:'出しすぎ',under:'足りない',sink:'戻ってしまった',two:'2人取った'};jd(M[j],j==='sink'||j==='two'?'+'+PEN+'cm':(cm<0?'−':'+')+Math.abs(cm).toFixed(1)+'cm');log.push({j,cm});
  const out=id(i);away(j==='two');
  if(j==='two'){say(nx,'o');wait={who:'ann',n:choose('ann','two'),till:T+6};i+=2;base=0;if(i>=N){hud();S=null;set('idle');return}}
  else{i++;base=j==='sink'?0:cl(e,-.2,.25);if(j==='sink')say(nx,'s');else if(Math.random()<.4)say(out,'l');}
  hud();raise=j==='two'?0:1;handIn=0;S=make(full(i),PP[i],PP[i+1]);S.s=0;set('idle');S.fresh=true;rest=0;S.r=.75;S.low=j==='two'||j==='sink'?1.7:0;S.from=j==='sink'?e:-.34; /* 戻った人や、2人取られたあとの人は、少し待って顔を出す */
  if(i===N-1)S.lastOne=true};
const rise=()=>S.fresh&&S.low&&rest<S.low+.5?mix(rest<S.low-.5?mix(S.from,-.34,ss(0,.35,rest)):-.34,0,ss(S.low,S.low+.5,rest)):0;
const finish=()=>{mode='end';set('end');S=null;hint('');$('hud').classList.add('hide');$('mute').classList.add('hide');$('jd').getAnimations().forEach(a=>a.cancel());const n=log.filter(l=>l.j==='just').length,w=log.filter(l=>l.j==='two').length,a=sum/Math.max(1,log.length);
  const c=w?(w>1?`お一人ずつ、と書いてあるのに、${w}回も2人取った`:'お一人ずつ、と書いてあるのに、2人取った'):a<1.5?'全員、身だしなみが間に合った':a<4?'だいたい頭だけで済んだ':a<9?'肩まで見られた人がいる':'箱の中が、ざわついている';
  setTimeout(()=>{const e=$('end');e.innerHTML=`<div>10人を出すまでのずれ<b>${sum.toFixed(1)}<small>cm</small></b><i>ちょうど ${n}人　2人取った ${w}回</i><i>${c}</i></div>`;e.classList.remove('hide');$('acts').classList.remove('hide')},900);say('ann','end')};

const pos=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{if(pid!==null||mode!=='play')return;if(ph==='idle'){pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}[sx,sy]=pos(e);fx=0;grab()}});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid||ph!=='pull')return;const[a,b]=pos(e);const d=sy-b;sy=b;fx=cl((a-sx)/W,-.5,.5);/* 引く: 画面の半分で1人ぶん。戻すと、ゆるむ */S.q=Math.max(S.s,S.q+d*1.8/(H*.52))});
const up=e=>{if(e.pointerId===pid){pid=null;release()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
$('go').onclick=()=>{sound();begin()};$('again').onclick=()=>{sound();begin()};
$('mute').onclick=()=>{muted=!muted;if(out)out.gain.value=muted?0:1;$('mute').textContent=muted?'音を出す':'音を消す'};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});

const step=dt=>{T+=dt;pt+=dt;voiceStep(dt);if(gone&&(gone.t+=dt)>1.1)gone=null;lean+=((ph==='pull'?fx*.5:0)-lean)*Math.min(1,dt*10);
 if(rubG)rubG.gain.value=S?Math.min(.22,S.v*.12):0;if(rubF&&S)rubF.frequency.value=1500+Math.min(2600,S.v*1300);
 if(mode!=='play')return;if(i>=N){if(!gone)finish();return}if(!S)return;
 if(ph==='pull'){raise=Math.min(1,raise+dt/.16);handIn=Math.min(1,handIn+dt/.16);if(raise>=1&&handIn>=1){const v=S.v;S.step(dt);if(S.nx&&S.e>-.1&&!S.ear){S.ear=1;pop()}
   if(!said&&S.s>.25){said=true;if(!now&&(i<3||Math.random()<.75))say(id(i),'p',.1)}
   if(S.nx&&S.e>.27)release();if(!S.nx&&S.s>S.full+.05){pid=null;release();if(gone)i=N}}}
 else if(ph==='settle'){S.step(dt);if(S.v===0&&pt>.12||pt>.6)settle()}
 else if(ph==='idle'){handIn=Math.max(0,handIn-dt/.2);if(S.fresh){rest+=dt;raise=Math.max(0,raise-dt/.3);if(!S.r1&&rest>.45+S.low){S.r1=1;if(S.lastOne){say('ann','last');wait={who:id(i),n:choose(id(i),'r'),till:T+5}}else say(id(i),'r',3)}}else if(S.s<.02)raise=Math.max(0,raise-dt/.3)}};

/* ---- 絵 ---- */
const V={z:1,cx:0,cy:0},X=a=>W/2+(a-V.cx)*V.z,Y=b=>H*.5-(b-V.cy)*V.z;
const img=(n,r,dy=0)=>{const m=IM[n];if(!m||!m.complete||!m.naturalWidth)return false;x.drawImage(m,r[0],-(r[1]+r[3]+dy),r[2],r[3]);return true};
/* 人を1人かく。t=絵の原点の高さ st=のび f=どの絵 */
const person=(k,t,st,f,sh)=>{const p=id(k),d=D[p],ky=1+st*.42,kx=1-st*.16;x.save();x.transform(1,0,-sh,1,0,0);x.scale(kx,ky);
 if(f==='u'){img(p+'_u',d.img.u,t);const e=talking(p)?'uo':st>.085?'ug':'uc';if(!img(p+'_'+e,d.img[e],t))img(p+'_uc',d.img.uc,t)}
 else img(p+'_'+f,d.img[f],t);x.restore()};
const face=(k)=>{if(raise>.66)return'u';if(raise>.02)return'm';const p=id(k);if(S.fresh&&rest>.3+S.low&&!S.groomed){const g=rest-.3-S.low;if(g>S.r+.4)S.groomed=1;return Math.sin(g*9)>0?'k1':'k2'}return talking(p)?'o':'c'};
const shade=()=>{const g=x.createLinearGradient(0,-.13,0,.045);g.addColorStop(0,'rgba(30,26,30,0)');g.addColorStop(1,'rgba(30,26,30,.5)');x.fillStyle=g;x.save();x.beginPath();x.ellipse(0,-.015,.3,.1,0,0,7);x.clip();x.fillRect(-.3,-.13,.6,.2);x.restore()};
const draw=()=>{const tall=H/W,zw=W/2.02,zn=Math.min(W/1.12,H/1.75);let z=zn,y=.30;
 if(mode==='top'){z=Math.min(W/1.5,H/2.4);y=.28}
 else if(mode==='end'){z=Math.min(W/2.1,H/3.1);y=.5}
 else if(S&&ph!=='idle'||S&&S.s>.05){const e=S.nx?S.e:S.s-1.6,near=ss(-.42,-.2,e),far=ss(0,.5,S.s);z=mix(zn,mix(Math.min(zw,H/2.75),Math.min(W/1.25,H/2.1),near),far);y=mix(.3,mix(.72,.44,near),far)}
 if(!cam.z){cam.z=z;cam.y=y}const k=.09;cam.z+=(z-cam.z)*k;cam.y+=(y-cam.y)*k;
 V.z=Math.max(cam.z,W/2.2,H/4.4);V.cy=cl(cam.y,-1.15+H/2/V.z,3.25-H/2/V.z);V.cx=0;
 x.setTransform(V.z*R,0,0,V.z*R,(W/2)*R,(H*.5+V.cy*V.z)*R);x.imageSmoothingQuality='high';
 img('bg',[-1.1,-1.15,2.2,4.4]);img('near',D.near);
 const lip=()=>{shade();img('lip',D.lip)};
 if(mode==='end'){lip();crowd();return}
 const hand=(tx,ty,sh)=>{x.save();x.transform(1,0,-sh,1,0,0);img('hand',D.hand,ty);x.restore()};
 if(mode==='top'){x.save();clip();img(id(0)+'_'+(talking(id(0))?'o':Math.sin(T*.7)>.9?'k1':'c'),D[id(0)].img.c,-D[id(0)].chin);x.restore();lip();return}
 const list=[];
 if(S&&i<N){const st=ph==='pull'||ph==='settle'?S.st:0,d=D[id(i)],t=-d.chin+base+S.s+rise(),f=face(i),n=S.nx&&f==='u'&&S.s>.02;
  x.save();clip(lean);if(n){const q=D[id(i+1)];person(i,t,st,f,lean);person(i+1,t+d.ank-q.grip-.07,st,'u',lean)}else person(i,t,st,f,lean);x.restore();
  lip();if(handIn>0){const g=(t+d.grip+.13)*(1+st*.42);hand(0,g+(1-ss(0,1,handIn))*1.6,lean)}}
 else lip();
 if(gone){const a=gone.t,u=a*a*5.5+a*.8,d=D[id(gone.k)],t=-d.chin+gone.y+gone.b0+u;x.save();x.beginPath();x.rect(-2,-6,4,6.02);x.clip();person(gone.k,t,gone.st*Math.max(0,1-a*9),'u',a*.06);if(gone.two){const q=D[id(gone.k+1)];person(gone.k+1,t+d.ank-q.grip-.07,0,'u',a*.06)}x.restore();hand(0,(t+d.grip+.13),a*.06)}};
/* 取り口より下は見せない。手前のふちは lip の絵がかぶさる */
const clip=()=>{x.beginPath();x.rect(-3,-8,6,8);x.ellipse(0,0,.262,.055,0,0,7);x.clip()};
const crowd=()=>{const a=ss(0,.5,pt),q=[...Array(N).keys()];for(const k of q){const r=k<5?0:1,c=k%5,d=D[id(k)],s=r?.56:.6,px=(c-2)*.39+(r?-.0:0)*1,py=r?-1.02:-.085;if(pt<.12*(k+1))continue;const b=Math.max(0,1-(pt-.12*(k+1))*6);x.save();x.translate(px,-(py)-b*.25);x.globalAlpha=1-b;x.fillStyle='rgba(25,18,14,.33)';x.beginPath();x.ellipse(.01,0,.15,.03,0,0,7);x.fill();x.scale(s,s);img(id(k)+'_s',d.img.s,-d.foot-.02);x.restore()}};
let pv=0;const loop=t=>{const dt=Math.min(.05,(t-pv)/1000||0);pv=t;if(!window.HOLD){step(dt);draw()}requestAnimationFrame(loop)};requestAnimationFrame(loop);
window.G={step,draw,get s(){return{mode,i,ph,S,sum,log,base,raise,now}},press(){pid=1;grab()},pull(v){S.q=Math.max(S.s,S.q+v)},up(){pid=null;release()},begin};
})();
