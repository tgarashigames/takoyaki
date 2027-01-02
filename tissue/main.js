/* 絵と音と進行。決まりは sim.js、人は people.js、絵の寸法は dims.js（src/pack.py が作る）
   絵の中の長さは m。取り口のまん中が (0,0)、上が正 */
(()=>{const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d'),box=$('box'),{make,judge,cl,slow,OK}=SIM,AP=PEOPLE,D=DIM,N=11,TI=AP[0],MI=AP[11],K2=AP[12];
/* 1箱ぶんの順番。最初はティッシュ、次の1人は課長、みかんは4〜7人目、最後はまた課長 */
const deck=()=>{const a=AP.slice(2,11);for(let k=a.length;k-->1;){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}a.length=7;a.splice(2+(Math.random()*4|0),0,MI);return[TI,AP[1],...a,K2]};let PP=deck();
const ss=(a,b,t)=>{t=cl((t-a)/(b-a),0,1);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.random()*a.length|0];
for(const k in D)if(D[k].chin!==undefined)D[k].chin-=.065; /* 手前のフィルムに隠れるぶん */
const IM={},load=(n)=>IM[n]||(IM[n]=(()=>{const i=new Image();i.decoding='async';i.src=(window.PICS||{})[n]||'img/'+n+'.webp';return i})());
const KS=['u','uc','uo','ug','m','k1','k2','c','o','w','y','b','sy'],loadP=i=>{const p=PP[i];if(i&&p!==MI)for(const k of KS)load(p.id+'_'+k)};
for(const k of['bg','near','lip','hand','tissue_u','mikan_u'])load(k);loadP(1);loadP(2);
addEventListener('load',()=>setTimeout(()=>{for(let i=3;i<N;i++)loadP(i);for(const p of AP.slice(1,11)){load(p.id+'_s');for(const k of KS)load(p.id+'_'+k)}},300));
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
const tone=(f,at,dur,g,type='sine')=>{if(!ac)return;const o=ac.createOscillator(),k=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.value=f;k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.008);k.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(k);k.connect(out);o.start(t);o.stop(t+dur+.02)};
const shutter=()=>{puff(5200,.035,.9,.8);setTimeout(()=>puff(2600,.07,.7,.8),70)};
/* 続けてうまくいくほど、高くなる */
const chime=(c,top)=>{const r=523*Math.pow(2,[0,2,4,5,7,9,11,12,14,16][Math.min(9,c-1)]/12);[1,1.26,1.5,2].concat(top?[2.52,3,4]:[]).forEach((m,i)=>{tone(r*m,i*.065,.75,.17,'triangle');tone(r*m*2,i*.065,.5,.07)});tone(r/2,0,.5,.2)};
const thud=()=>{tone(196,0,.22,.3,'triangle');tone(147,.13,.4,.3,'triangle')};
/* せりふは最後まで流す。話している間に次が来たら1つだけ待たせ、古くなったら捨てる */
const last={};const choose=(who,k)=>{const a=Object.keys(VOICE).filter(n=>n.startsWith(who+'_'+k)&&/\d$/.test(n)&&n.slice((who+'_'+k).length).length===1);let p=a.filter(n=>!last[n]);if(!p.length){a.forEach(n=>last[n]=0);p=a}const n=pick(p);last[n]=1;return n};
const say=(who,k,late=2.5)=>{const it={who,n:choose(who,k),till:T+late};if(now)wait=it;else speak(it)};
const speak=it=>{const[s,d,t]=VOICE[it.n];now={who:it.who,t:0,d,s};$('cap').innerHTML='';const e=document.createElement('span');e.textContent=t;if(it.who==='ann')e.className='a';$('cap').append(e);play()};
const play=()=>{if(!ac||!vbuf||now.on)return;now.on=1;now.t=0;const b=ac.createBufferSource();b.buffer=vbuf;b.connect(out);b.start(0,now.s,now.d)};
const voiceStep=dt=>{if(!now)return;if(!now.on)play();now.t+=dt;if(now.t>now.d+.12){now=null;if(wait&&wait.till>T){const w=wait;wait=null;speak(w)}else{wait=null;$('cap').innerHTML=''}}};
const talking=id=>now&&now.who===id&&now.t<now.d-.08&&Math.sin(now.t*23)+.5*Math.sin(now.t*37)>-.25;

/* ---- 進行 ---- */
/* i=いま引く人（0はティッシュ） res[k]=k番の人の写真の結果 Q=はなしたあとの流れ cards=飛んでいく写真 bits=舞うティッシュ */
let T=0,mode='top',i=0,S=null,ph='idle',pt=0,base=0,res=[],PH=[],cards=[],bits=[],Q=null,combo=0,best=0,flash=0,kick=0,glow=9,flip=0,gone=null,cam={z:0,y:0},fx=0,lean=0,sx=0,sy=0,pid=null,raise=0,handIn=0,said=false,rest=0,fit=false,wasOver=false;
const id=k=>PP[k].id,vo=k=>PP[k].v||PP[k].id,good=j=>j==='just'||j==='good',count=()=>res.slice(0,N).filter(good).length,full=k=>k+1<N?D[id(k+1)].grip+.07-D[id(k)].ank-D[id(k+1)].chin+D[id(k)].chin-base:D[id(k)].chin-D[id(k)].foot+.12-base;
/* 得点: ぴったり100点、きれい60〜90点、少しのずれは10〜50点。10人で1000点満点。時間は、全員きれいに取れた回だけ残す */
let pts=[],clock=0,run=false,crew=[],yt=0,seen=false,REC={s:0,t:0};try{REC=Object.assign(REC,JSON.parse(localStorage.getItem('tg_tissue')||'{}'))}catch(e){}
const point=(j,e)=>{const a=Math.abs(e);return j==='just'?100:j==='good'?Math.round(mix(90,60,ss(.012,OK,a))):j==='over'||j==='under'?Math.round(mix(50,10,cl((a-OK)/.09,0,1))):0},total=()=>pts.reduce((a,b)=>a+(b||0),0),sec=t=>t.toFixed(1);
const keep=()=>{const s=total(),all=count()===N-1,r={ns:s>REC.s,nt:all&&(!REC.t||clock<REC.t),all};if(r.ns)REC.s=s;if(r.nt)REC.t=+clock.toFixed(2);try{localStorage.setItem('tg_tissue',JSON.stringify(REC))}catch(e){}return r};
const board=()=>{$('pt').textContent=total();$('tm').textContent=sec(clock)},besttext=()=>REC.s?`自己ベスト ${REC.s}点`+(REC.t?`　全員きれい ${sec(REC.t)}秒`:''):'';
const set=p=>{ph=p;pt=0},buzz=a=>{try{if(!muted)navigator.vibrate&&navigator.vibrate(a)}catch(e){}};
const begin=()=>{$('cap').style.marginBottom='';PP=deck();pts=[];clock=0;run=false;crew=[];i=0;res=[];PH=[];cards=[];bits=[];Q=null;combo=best=0;flip=Math.random()<.5?0:1;gone=null;base=0;mode='play';$('top').classList.add('hide');$('end').classList.add('hide');$('acts').classList.add('hide');$('mute').classList.remove('hide');$('hud').classList.remove('hide');board();S=make(full(0),PP[0],PP[1],slow(0),true);raise=0;handIn=0;set('idle');say('ann','start')};
let hinted='';const hint=t=>{if(t===hinted)return;hinted=t;$('hint').classList.toggle('hide',!t);if(t)$('hint').firstChild.textContent=t};
const jd=(a,b,ok)=>{const e=$('jd');e.className=ok?'ok':'';e.innerHTML='';e.append(a);const s=document.createElement('small');s.textContent=b;e.append(s);e.getAnimations().forEach(a=>a.cancel());e.animate(ok?[{opacity:0,transform:'scale(1.9)'},{opacity:1,transform:'scale(.94)',offset:.1},{opacity:1,transform:'scale(1)',offset:.16},{opacity:1,offset:.82},{opacity:0}]:[{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'none',offset:.12},{opacity:1,offset:.82},{opacity:0}],{duration:1500})};
const ready=()=>(!Q||Q.t>1.15)&&!(S&&S.low&&rest<S.low+.4);
const grab=()=>{if(mode!=='play'||ph!=='idle'||!S||!ready())return false;set('pull');run=true;S.hold=true;S.q=S.s;S.fresh=false;said=false;fit=wasOver=false;puff(3000,.12,.15)};
const release=()=>{if(ph!=='pull')return;S.hold=false;if(!S.nx){if(S.s>S.full)away();else set('idle');return}
  if(judge(S.e)==='hold'){set('idle');return}if(Math.abs(S.e)<OK){kick=.6;tone(1760,0,.09,.2)}set('settle')};
const away=two=>{for(const a of two?[i,i+1]:[i])if(a)crew.push({k:a,t:-.9});gone={k:i,t:0,y:S.s,b0:base,st:S.st,two};puff(900,.16,.5);puff(2600,.34,.4)};
/* はなした。引いた人はすぐ連れていかれ、次の人があわてて整えて、0.5秒後に撮る */
const settle=()=>{const e=S.e,j=judge(e),k=i+1;away(j==='two');Q={t:0,k,j,e,shot:false};
  if(j==='two'){say(vo(k),'o');wait={who:'ann',n:choose('ann','two'),till:T+6};i+=2;base=0}else{i++;base=j==='sink'?0:cl(e,-.2,.25);if(j==='sink')say(vo(k),'s')}
  raise=j==='two'?0:1;handIn=0;rest=0;set('idle');if(i>=N){S=null;return}
  S=make(full(i),PP[i],PP[i+1],slow(i));S.fresh=true;S.low=j==='two'||j==='sink'?1.7:0;S.from=j==='sink'?e:-.34}; /* 戻った人や、2人取られたあとの人は、少し待って顔を出す */
const snap=()=>{const{k,j,e}=Q,ok=good(j);Q.shot=true;flash=1;shutter();res[k]=j;pts[k]=point(j,e);PH[k]=photo(k,j,e);if(k+(j==='two')>=N-1)run=false;board();for(let a=0;a<crew.length;a++)if(good(j))for(let b=0;b<5;b++)setTimeout(()=>puff(1100+Math.random()*900,.05,.1,1.2),180+b*150+Math.random()*120);cards.push({k,t:0,ok});
  if(j==='two'&&k+1<N){res[k+1]='none';PH[k+1]=photo(k+1,'none',0);cards.push({k:k+1,t:-.35,ok:false})}
  if(ok){combo++;best=Math.max(best,combo);chime(combo,j==='just');buzz(j==='just'?[25,40,60]:40);kick=1;glow=0;puff(1300,.35,.3);burst(j==='just'?16:9);say(vo(k),'g')}else{combo=0;thud();if(j==='over'||j==='under')say(vo(k),'b')}
  const M={just:['ぴったり！','顔が、わくのまんなか'],good:['きれい！','顔が、わくに入った'],over:['出しすぎ','首まで出た'],under:['足りない','顔が出きっていない'],sink:['戻ってしまった','はなすのが早い'],two:['2人取った','はなすのがおそい']}[j];jd(M[0],ok?`+${pts[k]}点`+(combo>1?`　${combo}人つづけて`:''):M[1]+(pts[k]?`　+${pts[k]}点`:''),ok)};
const burst=n=>{for(let a=0;a<n;a++)bits.push({x:(Math.random()-.5)*.3,y:.05,vx:(Math.random()-.5)*1.9,vy:1.7+Math.random()*1.7,r:Math.random()*6,w:(Math.random()-.5)*7,s:.09+Math.random()*.07,t:0})};
const rise=()=>S.fresh&&S.low&&rest<S.low+.5?mix(rest<S.low-.5?mix(S.from,-.34,ss(0,.35,rest)):-.34,0,ss(S.low,S.low+.5,rest)):0;
const hop=()=>Q&&Q.shot&&good(Q.j)&&ph==='idle'?.2*Math.sin(Math.PI*cl((Q.t-.5)/.62,0,1)):0;
/* 10人が終わると、自分の番が来る。箱の中から見上げていると、手が入ってくる */
const YOU=3,you=()=>{mode='you';set('you');S=null;yt=0;hint('');$('jd').getAnimations().forEach(a=>a.cancel());$('hud').classList.add('hide');PP.push({...TI,you:1});say('ann','next',9)};
const youStep=dt=>{const a=yt;yt+=dt;const at=t=>a<t&&yt>=t;if(at(1.25))puff(1200,.5,.25);if(at(2.15)){puff(3000,.15,.5);thud()}if(at(2.3)){puff(700,.7,.7);puff(2400,.7,.4)}
 if(at(YOU)){flash=1;shutter();PH[N]=photo(N,'just',0);res[N]='just';cards.push({k:N,t:-.02,ok:true,slow:1});chime(8,true);kick=1;glow=0;burst(16);jd('ぴったり！','あなたの写真',true);say('ann','fin',4);for(const c of crew)for(let b=0;b<6;b++)setTimeout(()=>puff(1100+Math.random()*900,.05,.1,1.2),180+b*150+Math.random()*120)}
 if(yt>YOU+2.5){seen=true;finish()}};
const finish=()=>{if(!PH[N]){PH[N]=photo(N,'just',0);res[N]='just'}mode='end';cards=[];$('cap').style.marginBottom='72px';$('jd').getAnimations().forEach(a=>a.cancel());set('end');hint('');$('mute').classList.add('hide');$('hud').classList.add('hide');const n=count(),M=N-1,w=res.filter(j=>j==='two').length,k=keep();
  const c=n===M?'全員の写真が、使える':w>1?`1人ずつなのに、${w}回も2人取った`:w?'1人ずつなのに、2人取った':n>=8?'残りの人は、目をつぶっていただけ':n>=5?'半分の人は、今の写真で我慢する':n>=1?'ほとんどの人が、撮り直しを希望':'だれの写真も、使えない';
  const nw='<em>新記録</em>',e=$('end');e.innerHTML=`<div><b>${total()}<small>点</small>${k.ns?nw:''}</b><i>${M}人中${n}人、きれいに取れた<br>${k.all?`タイム ${sec(clock)}秒 ${k.nt?nw:''}`:c}</i><u>${besttext()}${REC.t?'':'<br>全員きれいに取ると、タイムが残る'}</u></div>`;e.classList.remove('hide');e.firstChild.animate([{transform:'scale(.7)',opacity:0},{transform:'scale(1.05)',opacity:1,offset:.7},{transform:'none'}],{duration:380});if(n>4||k.ns){chime(Math.max(n,3),k.ns);burst(n*2)}
  setTimeout(()=>$('acts').classList.remove('hide'),700);say('ann',n===M?'all':'end',6)};

const pos=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{if(mode==='you'&&seen&&yt>.4){seen=true;finish();return}if(pid!==null||mode!=='play')return;if(ph==='idle'){pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}[sx,sy]=pos(e);fx=0;grab()}});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid||ph!=='pull')return;const[a,b]=pos(e);const d=sy-b;sy=b;fx=cl((a-sx)/W,-.5,.5);/* 引く: 画面の半分で1人ぶん。戻すと、ゆるむ */S.q=Math.max(S.s,S.q+d*1.8/(H*.52))});
const up=e=>{if(e.pointerId===pid){pid=null;release()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
$('go').onclick=()=>{sound();begin()};$('again').onclick=()=>{sound();begin()};
$('mute').onclick=()=>{muted=!muted;if(out)out.gain.value=muted?0:1;$('mute').textContent=muted?'音を出す':'音を消す'};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});

const step=dt=>{T+=dt;pt+=dt;voiceStep(dt);if(gone&&(gone.t+=dt)>1.1)gone=null;lean+=((ph==='pull'?fx*.5:0)-lean)*Math.min(1,dt*10);flash=Math.max(0,flash-dt/.28);kick=Math.max(0,kick-dt/.3);glow+=dt;
 for(const c of cards){const a=c.t;c.t+=dt;if(a<1.35&&c.t>=1.35&&!c.slow)c.ok?tone(1568,0,.12,.13):tone(300,0,.08,.1)}cards=cards.filter(c=>c.t<(c.slow?9:1.35));
 for(const b of bits){b.t+=dt;b.vx*=1-1.6*dt;b.vy+=(-2.6-b.vy*1.5)*dt;b.x+=(b.vx+.35*Math.sin(b.t*5+b.r))*dt;b.y+=b.vy*dt;b.r+=b.w*dt*(1-Math.min(.8,b.t*.5))}bits=bits.filter(b=>b.t<2.6&&b.y>-1.3);
 if(rubG)rubG.gain.value=S?Math.min(.22,S.v*.12):0;if(rubF&&S)rubF.frequency.value=1500+Math.min(2600,S.v*1300);
 for(const c of crew)c.t+=dt;if(mode==='you'){youStep(dt);return}if(mode!=='play')return;if(run){clock+=dt;$('tm').textContent=sec(clock)}if(Q){Q.t+=dt;if(!Q.shot&&Q.t>=.5)snap()}if(i>=N){if(!gone&&!cards.length&&(!Q||Q.shot)&&!now)you();return}if(!S)return;
 const learn=i<2;
 if(ph==='pull'){raise=Math.min(1,raise+dt/.16);handIn=Math.min(1,handIn+dt/.16);const e=S.e;if(raise>=1&&handIn>=1){S.step(dt);
   if(S.nx&&S.e>-.5&&!S.ear){S.ear=1;pop();if(i===0||(i+flip)%2)say(vo(i+1),'r',1.2)}
   if(!said&&i&&S.s>.25){said=true;if(!S.nx||(i+flip)%2===0)say(vo(i),'p',.1)}
   const f=S.nx&&Math.abs(S.e)<OK;if(f&&!fit){tone(2093,0,.07,.16);tone(2093,.09,.1,.16);buzz(12)}fit=f;
   hint(!S.nx?'':S.e>OK?'':f?'':S.e>-.34?(learn?'顔を、わくに合わせる':''):learn?'そのまま、上へ引っぱる':'');
   if(S.nx&&S.e>.27)release();if(!S.nx&&S.s>S.full+.05){pid=null;release();if(gone)i=N}}}
 else if(ph==='settle'){hint('');S.step(dt);if(S.v===0&&pt>.06||pt>.5)settle()}
 else if(ph==='idle'){handIn=Math.max(0,handIn-dt/.2);hint(!ready()?'':S.s>.3&&!S.fresh?'まだ、はなさない。次の人の顔が出るまで引く':learn||pt>5?(i?'次の人も、上へ引っぱる':'指で、上へ引っぱる'):'');
   if(S.fresh){rest+=dt;raise=Math.max(0,raise-dt/.14);if(!S.nx&&!S.r1&&rest>1.6+S.low){S.r1=1;say('ann','last',4)}}else if(S.s<.02)raise=Math.max(0,raise-dt/.3)}};

/* ---- 絵 ---- */
const V={z:1,cx:0,cy:0},X=a=>W/2+(a-V.cx)*V.z,Y=b=>H*.5-(b-V.cy)*V.z;
const img=(n,r,dy=0)=>{const m=IM[n];if(!m||!m.complete||!m.naturalWidth)return false;x.drawImage(m,r[0],-(r[1]+r[3]+dy),r[2],r[3]);return true};
/* 人を1人かく。t=絵の原点の高さ st=のび f=どの絵 */
const person=(k,t,st,f,sh)=>{const p=id(k),d=D[p],ky=1+st*.42,kx=1-st*.16;x.save();x.transform(1,0,-sh,1,0,0);x.scale(kx,ky);
 if(p==='tissue')img('tissue_u',d.img.u,t);
 else if(p==='mikan'){const a=f==='k1'?.16:f==='k2'?-.16:0,q=talking(p)?.05:0;x.translate(0,-t-.15);x.rotate(a);x.scale(1+q,1-q);img('mikan_u',d.img.u,-.15)}
 else if(f==='u'){img(p+'_u',d.img.u,t);const e=talking(vo(k))?'uo':st>.085?'ug':'uc';if(!img(p+'_'+e,d.img[e],t))img(p+'_uc',d.img.uc,t)}
 else{if(f==='y')img(p+'_sy',d.img.sy,t);img(p+'_'+f,d.img[f],t)||img(p+'_c',d.img.c,t)}x.restore()};
/* 次の人の顔。はなした直後に急いで整え、撮る瞬間だけ変わり、撮りおわると真顔にもどる */
const face=k=>{const p=id(k);if(raise>.66)return'u';if(raise>.02)return'm';if(S.fresh&&Q&&Q.k===k&&!S.low){const t=Q.t;if(!Q.shot)return Math.sin(t*26)>0?'k1':'k2';if(good(Q.j)){if(t<1.12)return'y';if(t<1.5||now&&now.who===vo(k))return'w'}else if(t<1.7)return'b'}return talking(vo(k))?'o':'c'};
/* 証明写真。わくからずれたぶんだけ、写真でもずれる */
const photo=(k,j,e)=>{const c=document.createElement('canvas'),w=184,h=232,p=id(k),d=D[p];c.width=w;c.height=h;const g=c.getContext('2d'),b=g.createLinearGradient(0,0,0,h);b.addColorStop(0,'#8fb4cf');b.addColorStop(1,'#c9dbe6');g.fillStyle=b;g.fillRect(0,0,w,h);if(j==='none')return c;
 if(p==='tissue'||p==='mikan'){const t=p==='tissue',m=IM[p+'_u'],r=d.img.u,z=t?300:400,y=t?-.72:good(j)?.1:j==='sink'?-.2:.1+cl(e*1.5,-.24,.36);if(j==='two')g.globalAlpha=.3;for(let a=0;a<(j==='two'?6:1);a++)if(m&&m.naturalWidth)g.drawImage(m,w/2-r[2]*z/2,h-(r[1]+r[3]+y+a*.05)*z,r[2]*z,r[3]*z);return c}
 const ok=good(j),y=.16-(d.chin+.065)+(ok?0:j==='sink'?-.3:cl(e*1.5,-.24,.3)),put=(f,dy)=>{const m=IM[p+'_'+f],r=d.img[f];if(m&&m.complete&&m.naturalWidth)g.drawImage(m,w/2+r[0]*400,h-(r[1]+r[3]+y+dy)*400,r[2]*400,r[3]*400)};
 if(j==='two')for(let a=0;a<9;a++){g.globalAlpha=.24;put('s',-.2+a*.03);put('b',-.2+a*.03)}else{put('s',0);put(ok?'w':'b',0)}return c};
/* 画面の上の、写真を並べる場所。W,H は画面の大きさ */
const slot=k=>{const n=PP.length-1,g=4,w=Math.min(44,(W-20-g*(n-1))/n),h=w*1.26;return[(W-(w*n+g*(n-1)))/2+(k-1)*(w+g),SAFE+10,w,h]};
const card=(k,X,Y,w,r,ok)=>{const h=w*1.26,b=w*.045;x.save();x.translate(X,Y);x.rotate(r);x.fillStyle=ok?'#fff':'#dcd9d4';x.fillRect(-w/2,-h/2,w,h);if(PH[k])x.drawImage(PH[k],-w/2+b,-h/2+b,w-b*2,h-b*2);x.restore()};
const SAFE=parseFloat(getComputedStyle($('safe')).height)||0;
/* 画面の座標でかくもの: わく、写真、光 */
const over=()=>{x.setTransform(R,0,0,R,0,0);
 if(mode==='play'&&S&&S.nx&&(ph==='pull'||ph==='settle')){const a=i===0?ss(.05,.3,S.s):ss(-.62,-.42,S.e);if(a>0)frame(a)}
 if(mode==='play'&&i===0&&ph==='idle'&&S&&S.s<.05){const t=(T%1.5)/1.5,u=ss(.1,.8,t),px=X(0)+46,y0=Y(.38),y1=Y(1.0),yy=mix(y0,y1,u);x.globalAlpha=Math.min(1,t*8,(1-t)*5);x.strokeStyle='#fff';x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(px,y0);x.lineTo(px,yy);x.stroke();x.fillStyle='#fff';x.strokeStyle='#0c5a47';x.lineWidth=4;x.beginPath();x.arc(px,yy,19,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(px-7,yy+3);x.lineTo(px,yy-5);x.lineTo(px+7,yy+3);x.stroke();x.globalAlpha=1}
 if(mode!=='top'){for(let k=1;k<PP.length;k++){const[a,b,w,h]=slot(k),busy=cards.some(c=>c.k===k);if(PH[k]&&!busy){const c=good(res[k]);card(k,a+w/2,b+h/2,w,0,c);if(c){x.fillStyle='#0d8a5f';x.beginPath();x.arc(a+w-3,b+h-3,w*.24,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2.2;x.beginPath();x.moveTo(a+w-3-w*.11,b+h-3);x.lineTo(a+w-3-w*.02,b+h-3+w*.09);x.lineTo(a+w-3+w*.12,b+h-3-w*.09);x.stroke()}else{x.fillStyle='#14110e66';x.fillRect(a,b,w,h)}}else{x.fillStyle='#14110e59';x.fillRect(a,b,w,h);x.strokeStyle='#ffffffb0';x.lineWidth=1.5;x.strokeRect(a+.75,b+.75,w-1.5,h-1.5)}}
  for(const c of cards){if(c.t<0)continue;if(c.slow){const s=c.t<.16?mix(1.7,1,c.t/.16):1,q=Math.min(W*.42,H*.26);card(c.k,W*.5,H*.52,q*s,-.04,true);continue}const[a,b,w,h]=slot(c.k),big=Math.min(W*.33,H*.2),px=W-big*.5-12,py=H*.42,u=ss(.95,1.35,c.t),s=c.t<.14?mix(1.5,1,c.t/.14):1;card(c.k,mix(px,a+w/2,u),mix(py,b+h/2,u),mix(big,w,u)*s,mix(c.ok?.07:-.1,0,u),c.ok)}}
 if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*flash*.9})`;x.fillRect(0,0,W,H)}};
/* 次の人の顔を入れる「わく」。合うと緑になり、はなす合図が出る */
const frame=a=>{const e=S.e,f=Math.abs(e)<OK,o=e>OK,c=f?'#1fd08a':o?'#ff6a4d':'#fff',z=V.z,cx=X(0),top=Y(.40),bot=Y(.0),hw=.245*z,l=.085*z,p=f?1+.02*Math.sin(T*24):1;
 x.save();x.globalAlpha=a;x.translate(cx,(top+bot)/2);x.scale(p,p);const hh=(bot-top)/2;x.lineCap='round';x.lineJoin='round';
 const path=()=>{x.beginPath();for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){x.moveTo(sx*hw,sy*(hh-l));x.lineTo(sx*hw,sy*hh);x.lineTo(sx*(hw-l),sy*hh)}};
 path();x.strokeStyle='#14110e99';x.lineWidth=f?12:9;x.stroke();path();x.strokeStyle=c;x.lineWidth=f?8:5;x.stroke();
 const cy=(top+bot)/2,oy=Y(.19)-cy;x.beginPath();x.ellipse(0,oy,.112*z,.142*z,0,0,7);x.setLineDash(f?[]:[9,8]);x.strokeStyle='#14110e88';x.lineWidth=f?8:6;x.stroke();x.strokeStyle=c;x.lineWidth=f?5:3;x.stroke();x.setLineDash([]);
 const t=f?'はなす！':o?'出しすぎ':e>-.34?'もう少し':'';if(t){const s=f?34:21;x.font=`800 ${s}px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP",sans-serif`;const w=x.measureText(t).width+s*1.1,y=-hh-s*1.05-8;x.fillStyle=f?'#0d8a5f':o?'#c93a1f':'#14110ecc';x.beginPath();x.roundRect?x.roundRect(-w/2,y-s*.8,w,s*1.6,s*.35):x.rect(-w/2,y-s*.8,w,s*1.6);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,y+s*.04)}x.restore()};
const rays=()=>{if(glow>1.1)return;const a=(1-glow/1.1);x.save();x.beginPath();x.rect(-3,-6,6,6);x.clip();x.translate(0,-.2);const g=x.createRadialGradient(0,0,.05,0,0,1.5);g.addColorStop(0,`rgba(255,250,225,${.95*a})`);g.addColorStop(1,'rgba(255,250,225,0)');x.fillStyle=g;x.rotate(glow*.35);x.beginPath();for(let k=0;k<16;k++){const q=k*Math.PI/8;x.moveTo(0,0);x.arc(0,0,1.5,q,q+.17)}x.fill();x.beginPath();x.arc(0,0,.5,0,7);x.fill();x.restore()};
const scraps=front=>{for(const b of bits){if(b.t>.72!==front)continue;x.save();x.globalAlpha=Math.min(1,(2.6-b.t)*2);x.translate(b.x,-b.y);x.rotate(b.r);x.scale(b.s*Math.cos(b.t*4+b.w),b.s);img('tissue_u',[-.47,-.68,.94,1.36]);x.restore()}};
const shade=()=>{const g=x.createLinearGradient(0,-.13,0,.045);g.addColorStop(0,'rgba(30,26,30,0)');g.addColorStop(1,'rgba(30,26,30,.5)');x.fillStyle=g;x.save();x.beginPath();x.ellipse(0,-.015,.3,.1,0,0,7);x.clip();x.fillRect(-.3,-.13,.6,.2);x.restore()};
/* 引き出された人は、テーブルの向こうから、だまって見ている。撮る瞬間だけ笑う */
const EDGE=.40,WP=[-.46,.46,-.64,.64,-.82,.82,-1.0,1.0,-.34,.34,.55],small={},tiny=(n,r)=>small[n]||(()=>{const m=IM[n];if(!m||!m.complete||!m.naturalWidth)return null;const c=document.createElement('canvas');c.width=Math.max(8,r[2]*150|0);c.height=Math.max(8,r[3]*150|0);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(m,0,0,c.width,c.height);return small[n]=c})();
const audience=()=>{const joy=mode==='you'?yt>YOU&&yt<YOU+1.5:Q&&Q.shot&&good(Q.j)&&Q.t<1.45;x.save();x.beginPath();x.rect(-3,-5,6,5-EDGE);x.clip();crew.forEach((c,n)=>{if(c.t<0)return;const p=id(c.k),d=D[p],mk=p==='mikan',f=mk?'u':joy?'w':'c',r=d.img[f],q=tiny(p+'_'+f,r)||tiny(p+'_c',r),s=mk?.5:.56,u=ss(0,.5,c.t),y=EDGE+(mk?-.005:-.045)-(1-u)*.3+(joy?.035*Math.abs(Math.sin(T*13+n)):0);if(!q)return;x.save();x.translate(WP[n%WP.length],-y);x.scale(s,s);x.drawImage(q,r[0],-(r[1]+r[3]-(mk?0:d.chin)),r[2],r[3]);x.restore()});x.restore()};
/* 箱の中から見上げたところ */
const inside=()=>{x.setTransform(R,0,0,R,0,0);const t=yt,g=Math.exp(ss(2.3,YOU,t)*2.6)*(1+.012*Math.sin(t*2)),sx0=W/2,sy0=mix(H*.3,H*.5,ss(2.3,YOU,t)),rx=W*.36*g,ry=H*.085*g,bg=x.createRadialGradient(sx0,sy0,rx*.5,sx0,sy0,H*.95);bg.addColorStop(0,'#8f8478');bg.addColorStop(.35,'#51473e');bg.addColorStop(1,'#17120f');x.fillStyle=bg;x.fillRect(0,0,W,H);
 /* 箱の角 */x.lineWidth=2;x.strokeStyle='#0000004d';x.fillStyle='#ffffff0d';x.beginPath();x.moveTo(0,0);x.lineTo(sx0-rx*1.25,sy0-ry*1.6);x.lineTo(sx0+rx*1.25,sy0-ry*1.6);x.lineTo(W,0);x.fill();x.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){x.moveTo(sx0+a*rx*1.25,sy0+b*ry*1.6);x.lineTo(sx0+a*W*.9,sy0+b*H*(b<0?.5:.95))}x.moveTo(sx0-rx*1.25,sy0-ry*1.6);x.rect(sx0-rx*1.25,sy0-ry*1.6,rx*2.5,ry*3.2);x.stroke();
 x.save();x.beginPath();x.ellipse(sx0,sy0,rx,ry,0,0,7);x.fillStyle='#e9e5dc';x.fill();x.clip();const b=IM.bg;if(b&&b.naturalWidth){x.globalAlpha=.75;x.drawImage(b,0,0,b.naturalWidth,b.naturalHeight*.3,sx0-rx*1.1,sy0-ry*1.2,rx*2.2,ry*2.4);x.globalAlpha=1}x.restore();
 /* フィルムのふち */for(let k=0;k<3;k++){x.beginPath();x.ellipse(sx0,sy0,rx*(1+k*.045),ry*(1+k*.10),0,0,7);x.strokeStyle=['#ffffffd9','#ffffff66','#ffffff2e'][k];x.lineWidth=[5,8,14][k]*Math.min(3,g);x.stroke()}
 const u=ss(1.15,2.05,t),m=IM.hand,r=D.hand;if(u>0&&m&&m.naturalWidth){const z=W*mix(.55,.84,u)*(t>2.3?1+.5*(g-1)*.1:1),tip=mix(sy0-ry,H*.62,u)-ss(2.3,YOU,t)*H*.1;x.save();x.beginPath();x.ellipse(sx0,sy0,rx,ry,0,0,7);x.rect(sx0-rx,sy0,rx*2,H);x.clip();x.filter='none';x.drawImage(m,sx0+(r[0]+.29)*z,tip-r[3]*z,r[2]*z,r[3]*z);x.restore()}
 if(t>.5){const a=ss(.5,.9,t),f=t>2.15,e=f?0:-.1;x.save();x.globalAlpha=a;const l=W*.13,c=f?'#1fd08a':'#fff',m=W*.06,y0=H*.205,y1=H*.83;x.lineCap='round';x.lineJoin='round';for(const[q,s]of[[f?14:10,'#14110e99'],[f?9:6,c]]){x.lineWidth=q;x.strokeStyle=s;x.beginPath();for(const[a,b,p,o]of[[m,y0,1,1],[W-m,y0,-1,1],[W-m,y1,-1,-1],[m,y1,1,-1]]){x.moveTo(a+p*l,b);x.lineTo(a,b);x.lineTo(a,b+o*l)}x.stroke()}x.restore()}
 if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*flash*.9})`;x.fillRect(0,0,W,H)}
 const w=ss(2.7,YOU,t);if(w>0){x.fillStyle=`rgba(255,255,255,${w})`;x.fillRect(0,0,W,H)}};
const draw=()=>{if(mode==='you'&&yt<YOU){inside();return}const zw=W/2.02,zn=Math.min(W/1.12,H/1.75);let z=zn,y=.30;
 if(mode==='top'){z=Math.min(W/1.5,H/2.4);y=.34}
 else if(mode==='end'){z=Math.min(W/2.1,H/3.1);y=.92}
 else if(S&&i===0&&ph==='idle'&&S.s<.05){z=Math.min(W/1.35,H/2.1);y=.4}
 else if(S&&ph!=='idle'||S&&S.s>.05){const e=S.nx?S.e:S.s-1.6,near=ss(-.42,-.2,e),far=ss(0,.5,S.s);z=mix(zn,mix(Math.min(zw,H/2.75),Math.min(W/1.25,H/2.1),near),far);y=mix(.3,mix(.72,.44,near),far)}
 if(!cam.z){cam.z=z;cam.y=y}const k=.09;cam.z+=(z-cam.z)*k;cam.y+=(y-cam.y)*k;
 V.z=Math.max(cam.z*(1+.07*kick),W/2.2,H/4.4);V.cy=cl(cam.y,-1.15+H/2/V.z,3.25-H/2/V.z);V.cx=0;
 x.setTransform(V.z*R,0,0,V.z*R,(W/2)*R,(H*.5+V.cy*V.z)*R);x.imageSmoothingQuality='high';
 img('bg',[-1.1,-1.15,2.2,4.4]);img('near',D.near);if(mode==='play'||mode==='you')audience();if(mode==='play'||mode==='you'){rays();scraps(false)}
 const lip=()=>{shade();img('lip',D.lip)};
 if(mode==='end'){lip();scraps(false);crowd();scraps(true);over();return}
 if(mode==='you'){lip();scraps(true);over();return}
 const hand=(tx,ty,sh)=>{x.save();x.transform(1,0,-sh,1,0,0);img('hand',D.hand,ty);x.restore()};
 if(mode==='top'){x.save();clip();person(0,-D.tissue.chin,Math.max(0,Math.sin(T*2.2))*.02,'u',Math.sin(T*1.3)*.012);x.restore();lip();return}
 if(S&&i<N){const st=ph==='pull'||ph==='settle'?S.st:0,d=D[id(i)],t=-d.chin+base+S.s+rise()+hop(),f=face(i),n=S.nx&&f==='u'&&S.s>.02;
  x.save();clip(lean);if(n){const q=D[id(i+1)];person(i,t,st,f,lean);person(i+1,t+d.ank-q.grip-.07,st,'u',lean)}else person(i,t,st,f,lean);x.restore();
  lip();if(handIn>0){const g=(t+d.grip+.13)*(1+st*.42);hand(0,g+(1-ss(0,1,handIn))*1.6,lean)}}
 else lip();
 if(gone){const a=gone.t,u=a*a*5.5+a*.8,d=D[id(gone.k)],t=-d.chin+gone.y+gone.b0+u;x.save();x.beginPath();x.rect(-2,-6,4,6.02);x.clip();person(gone.k,t,gone.st*Math.max(0,1-a*9),'u',a*.06);if(gone.two){const q=D[id(gone.k+1)];person(gone.k+1,t+d.ank-q.grip-.07,0,'u',a*.06)}x.restore();hand(0,(t+d.grip+.13),a*.06)}scraps(true);over()};
/* 取り口より下は見せない。手前のふちは lip の絵がかぶさる */
const clip=()=>{x.beginPath();x.rect(-3,-8,6,8);x.ellipse(0,0,.262,.055,0,0,7);x.clip()};
const crowd=()=>{const o=PP.map((p,k)=>k).slice(1),a=o.findIndex(k=>PP[k]===MI);o.splice(7,0,o.splice(a,1)[0]); /* みかんは、かならず前の列 */
 for(let n=0;n<N;n++){const k=o[n],r=n<5?0:1,c=n-r*5,d=D[id(k)],ob=!d.img.s,s=(r?.58:.53)*(id(k)==='tissue'?.72:1),px=r?(c-2.5)*.325:(c-2)*.36,py=r?-.13:.27;if(pt<.07*k)continue;const b=Math.max(0,1-(pt-.07*k)*6),ok=good(res[k]),u=(pt*1.5+n*.37)%1,up=ok&&pt>.9,j=up?Math.abs(Math.sin(u*Math.PI))*.09:0,f=ob?'u':up?'sy':'s';x.save();x.translate(px,-py-b*.25);x.globalAlpha=1-b;x.fillStyle='rgba(25,18,14,.33)';x.beginPath();x.ellipse(.01,0,.15,.03,0,0,7);x.fill();x.translate(0,-j);x.scale(s,s);img(id(k)+'_'+f,d.img[f],-d.foot-.02);x.restore()}};
$('rec').textContent=besttext();
let pv=0;const loop=t=>{const dt=Math.min(.05,(t-pv)/1000||0);pv=t;if(!window.HOLD){step(dt);draw()}requestAnimationFrame(loop)};requestAnimationFrame(loop);
window.G={step,draw,get s(){return{pts,clock,yt,REC,mode,i,ph,S,res,base,raise,now,Q,n:count(),ready:ready()}},press(){pid=1;grab()},pull(v){S.q=Math.max(S.s,S.q+v)},up(){pid=null;release()},begin,id};
})();
