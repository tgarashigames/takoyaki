/* 絵と音と進行。決まりは sim.js、人は people.js、絵の寸法は dims.js（src/pack.py が作る）
   絵の中の長さは m。取り口のまん中が (0,0)、上が正 */
(()=>{const J=TGL.t,$=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d'),box=$('box'),{make,judge,cl,slow,OK}=SIM,AP=PEOPLE,D=DIM,N=11,TI=AP[0];TI.obj=1;
/* 記録とランキング。点数は整数で、高いほど上。0点は載せない */
const rec=TG.game('tissue',{title:J`ティッシュは1人ずつお取りください`,tags:TGL.tags('티슈는한명씩','TissuesOnePersonAtATime'),rank:s=>s>0?Math.round(s):null});TG.ui.next(rec,$('acts'));
const rnd=Math.random,store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'{}');localStorage.setItem(k,JSON.stringify(v))}catch(e){}return{}},SEEN=store('tg_tissue_seen');
const ss=(a,b,t)=>{t=cl((t-a)/(b-a),0,1);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.random()*a.length|0];

for(const k in D)if(D[k].chin!==undefined)D[k].chin-=.065; /* 手前のフィルムに隠れるぶん */
/* 箱に入る人にする。絵の変えかた（q）に合わせて、寸法 d を決める */
const SC={small:[.55,.55],big:[1.35,1.35],long:[.82,1.36]},mk=(P,x)=>{P={...P,...x};const a=D[P.id],s=SC[P.q];P.d=a;if(s)P.d={chin:(a.chin+.065)*s[1]-.065,foot:a.foot*s[1],grip:a.grip*s[1],ank:a.ank*s[1],img:a.img};if(P.q==='flip'){const h=a.img.s[3];P.d={chin:h-.335,foot:0,grip:h-.075,ank:.04,img:a.img}}return P};
const shuf=a=>{a=[...a];for(let k=a.length;k-->1;){const j=rnd()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}return a};
/* 1箱ぶんの中身。pp=出てくる順 ev=レア演出 aud=出た人が見ているか you=最後に自分の番が来るなら何になるか（来ないときは null） rain=舞うもの
   変なものは0〜3つ。まだ見ていないものほど出やすい */
const deck=(F={})=>{let ev=F.ev||'';if(!ev&&!F.none){let u=rnd();for(const[q,l]of EVENTS){if(u<q){ev=pick(l);break}u-=q}}
 const u=rnd();let n=F.odd?F.odd.length:u<.2?0:u<.6?1:u<.88?2:3,all=[...ODD,...ODD2],odd=[];const key=o=>o.v||o.id;
 if(F.odd)odd=F.odd.map(k=>all.find(o=>key(o)===k));else while(odd.length<n){const w=all.map(o=>odd.includes(o)?0:1/(1+4*(SEEN[key(o)]||0)));let t=rnd()*w.reduce((a,b)=>a+b,0);odd.push(all[Math.max(0,w.findIndex(v=>(t-=v)<0))])}
 const again=odd.find(o=>o.again),ppl=shuf(AP.slice(1)).filter(a=>!odd.some(o=>o.id===a.id&&!o.again));if(again){ppl.splice(ppl.findIndex(a=>a.id==='kacho'),1);ppl.unshift(AP[1])}
 odd=odd.filter(o=>o!==again);if(ev==='hako')odd.push(HAKO);ppl.length=10-odd.length-(again?1:0);for(const o of odd)ppl.splice(1+(rnd()*ppl.length|0),0,o);if(again)ppl.push(again);
 let pp=ppl.map(P=>{const v=rnd(),w=rnd();return mk(P,{...(!P.tint&&v<.03?{tint:pick(['gold','mono','plaster'])}:{}),...(P.obj&&w<.08?{q:w<.04?'big':'small'}:{})})});
 if(ev==='kacho')pp=pp.map((P,k)=>mk(AP[1],k%2?{v:'kacho2'}:{}));if(ev==='futsu')pp=pp.map(()=>mk(TI));
 const yo=F.you!==undefined?F.you:ev==='te'?'te':ev==='futsu'?'kacho':rnd()<.45?null:pick(['tissue','tissue',pick(ODD).id,pick(ODD).id,'kacho']);
 return{pp:[mk(TI),...pp],ev,aud:F.aud!==undefined?F.aud:['mikans','kachos','near','iwai','uchu'].includes(ev)||rnd()<.7,you:yo&&mk([...AP,...ODD].find(o=>o.id===yo),{you:1}),rain:ev==='mikanrain'?pick(ODD).id:''}};

/* 絵は、読んだらすぐ開いておく（はじめてかくときに開くと、動きが止まるため） */
const IM={},open=(n,i)=>{i.onerror=()=>i.bad=1;i.onload=()=>{const k=()=>i.fin=1;if(window.createImageBitmap)createImageBitmap(i).then(b=>{b.complete=true;b.naturalWidth=b.width;b.naturalHeight=b.height;b.fin=1;IM[n]=b},k);else i.decode?i.decode().then(k,k):k()}};
const load=n=>IM[n]||(IM[n]=(()=>{const i=new Image();i.decoding='async';open(n,i);i.src=(window.PICS||{})[n]||'img/'+n+'.webp';return i})()),has=n=>IM[n]&&(IM[n].fin||IM[n].bad);
const KS=['u','uc','uo','ug','m','k1','k2','c','o','w','y','b','sy','s'],FEW=['u','s','sy','y','c'],names=P=>(P.obj?['u']:P.few?FEW:KS).map(k=>P.id+'_'+k),loadP=P=>names(P).forEach(load),hasP=P=>!P||names(P).every(has);
let NX=deck(),PP=NX.pp,E='',AUD=false;/* 1箱ぶんの絵を読み、色を変えた絵や遠くの絵も、始まる前に1つずつ作っておく（prep）。できたら d.ok=1。
   レア演出のある箱が間に合わないときは、次の箱に回す（begin） */
const loadD=d=>{const A=AP.slice(1),n=[],L=d.list=[],add=(P,f,lo)=>L.push([P,f,lo]),ps=[...d.pp,...(d.you?[d.you]:[])];ps.forEach(P=>n.push(...names(P)));
 for(const P of ps){if(d.ev==='kin'||P.tint)names(P).forEach(k=>add(P,k.slice(P.id.length+1)));if(d.aud&&P.id!=='tissue'||d.ev==='futsu'){add(P,'c',150);add(P,'w',150)}}
 if(['yoru','umi','uchu'].includes(d.ev))n.push('w_'+d.ev);if(d.rain){n.push(d.rain+'_u');add(ODD.find(o=>o.id===d.rain),'u',300)}if(d.ev==='mikans'){n.push('mikan_u');add(ODD[0],'u',150)}
 if(d.ev==='kazoku')for(const P of A){n.push(...names(P));add(P,'s',90);add(P,'sy',90)}if(d.ev==='pass')for(const P of d.pp.slice(1))add(P,'s',170);if(d.ev==='kachos'||d.ev==='kyojin'){n.push(...names(AP[1]));for(const f of['c','w','o'])add(AP[1],f,d.ev==='kachos'?150:260)}if(d.ev==='kin')L.push([0]);
 d.need=[...new Set(n)];d.need.forEach(load)};
const PG=document.createElement('canvas').getContext('2d');PG.canvas.width=PG.canvas.height=1;let PE=null,LATE=0,LATER=null;
const prep=()=>{const d=NX2||NX;if(!d.list||d.ok||!d.need.every(has)||!has('hand'))return;const t=d.list.shift();if(t){PE=d.ev;t[0]?put(PG,...t):tinted('gold','hand',IM.hand);PE=null;return}if(d.ev&&!vb[1]&&!vb.bad)return;d.ok=1};
for(const k of['bg','near','lip','hand','tissue_u'])load(k);loadP(PP[1]);loadP(PP[2]);
addEventListener('load',()=>setTimeout(()=>{loadD(NX);sndload(1)},300));
/* 色を変えた絵。金、白黒、石膏 */
const TN={gold:l=>{const t=Math.min(1,Math.pow(l,1.35)*1.55);return[Math.min(255,60+250*t),Math.min(255,26+215*Math.pow(t,1.25)),Math.min(255,4+150*Math.pow(t,2.4))]},mono:l=>{const v=18+225*l;return[v*1.02,v*.985,v*.92]},plaster:l=>{const v=130+118*Math.pow(l,.62);return[v,v*.985,v*.955]}},TC={};
const tinted=(t,n,m)=>TC[t+n]||(TC[t+n]=(()=>{if(PE===null&&mode!=='top')LATE++;const c=document.createElement('canvas');c.width=m.naturalWidth;c.height=m.naturalHeight;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(m,0,0);const d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4)if(a[i+3]){const q=TN[t]((a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255);a[i]=q[0];a[i+1]=q[1];a[i+2]=q[2]}g.putImageData(d,0,0);return c})());
/* P の絵 f を、人の原点を (0,0) にして g にかく。lo=遠くの人（1mあたりの点の数。ぼける） */
const small={},put=(g,P,f,lo)=>{const go=n=>{const m=load(P.id+'_'+n);return m.complete&&m.naturalWidth?m:null};let n=P.obj?'u':P.q==='flip'?'s':P.few&&!FEW.includes(f)?'c':f,m=go(n);if(!m&&!P.obj){n=n==='sy'||n==='s'?'s':n==='u'?'u':'c';m=go(n)}if(!m)return false;
 const r=D[P.id].img[n],t=(PE===null?E:PE)==='kin'?'gold':P.tint,k=(t||'')+P.id+n;if(t)m=tinted(t,P.id+'_'+n,m);
 if(lo){const q=k+lo;if(!small[q]){if(PE===null&&mode!=='top')LATE++;const c=document.createElement('canvas');c.width=Math.max(8,r[2]*lo|0);c.height=Math.max(8,r[3]*lo|0);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(m,0,0,c.width,c.height);small[q]=c}m=small[q]}
 g.save();const s=SC[P.q];if(s)g.scale(s[0],s[1]);if(P.q==='flip'){g.translate(0,-(r[1]+r[3]));g.scale(1,-1)}for(const a of P.q==='twin'?[.115,-.115]:[0])g.drawImage(m,r[0]+a,-(r[1]+r[3]),r[2],r[3]);g.restore();return true};
let W=0,H=0,R=1;const size=()=>{W=box.clientWidth;H=box.clientHeight;R=Math.min(devicePixelRatio||1,2.5);cv.width=W*R;cv.height=H*R};addEventListener('resize',size);size();

/* ---- 音 ---- */
let ac=null,out=null,vb=[null,null],muted=false,now=null,wait=null;
/* 押す前に読みこんでおく。間に合わないときは、届きしだい途中からでなく頭から流す */
const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,sndload=i=>fetch(i?'voice2.mp3':'voice.mp3').then(r=>r.arrayBuffer()).then(b=>new OC(1,1,24000).decodeAudioData(b,v=>vb[i]=v,()=>{vb.bad=1})).catch(()=>{vb.bad=1});sndload(0);const sound=()=>{if(ac){ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=muted?0:1;const cp=ac.createDynamicsCompressor();out.connect(cp);cp.connect(ac.destination);rub()}catch(e){ac=null}};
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
const last={};const choose=(who,k)=>{const a=Object.keys(VOICE).filter(n=>n.startsWith(who+'_'+k)&&/\d$/.test(n)&&n.slice((who+'_'+k).length).length===1);let p=a.filter(n=>!last[n]);if(!p.length){a.forEach(n=>last[n]=0);p=a}if(!p.length)return;const n=pick(p);last[n]=1;return n};
/* 名前をきめて言わせる。keep は、あとから来たせりふに消されない */
const sayN=(who,n,late=6,keep)=>{const it={who,n,till:T+late,keep};if(now){if(!(wait&&wait.keep&&wait.till>T))wait=it}else speak(it)};
const say=(who,k,late=2.5)=>{const n=choose(who,k);if(n)sayN(who,n,late)};
const speak=it=>{const[s,d,t0,f]=VOICE[it.n],t=J(t0),q=E==='kokoro'&&it.who!=='ann'&&it.who!=='ev';now={who:it.who,t:0,d,s,f:f||0,w:0,mute:q};$('cap').innerHTML='';const e=document.createElement('span');e.textContent=q?J`（${t}）`:t;if(it.who==='ann'||it.who==='ev')e.className='a';$('cap').append(e);play()};
const play=()=>{if(!ac||!vb[now.f]||now.on||now.mute)return;now.on=1;now.t=0;const b=ac.createBufferSource();b.buffer=vb[now.f];b.connect(out);b.start(0,now.s,now.d)};
const voiceStep=dt=>{if(!now)return;if(!now.on)play();if(ac&&!now.on&&!now.mute&&now.w<3){now.w+=dt;return}now.t+=dt;if(now.t>now.d+.12){now=null;if(wait&&wait.till>T){const w=wait;wait=null;speak(w)}else{wait=null;$('cap').innerHTML=''}}};
const talking=id=>now&&!now.mute&&now.who===id&&now.t<now.d-.08&&Math.sin(now.t*23)+.5*Math.sin(now.t*37)>-.25;

/* ---- 進行 ---- */
/* i=いま引く人（0はティッシュ） res[k]=k番の人の写真の結果 Q=はなしたあとの流れ cards=飛んでいく写真 bits=舞うティッシュ */
let T=0,mode='top',i=0,S=null,ph='idle',pt=0,base=0,res=[],PH=[],cards=[],bits=[],Q=null,combo=0,best=0,flash=0,kick=0,glow=9,flip=0,gone=null,cam={z:0,y:0},fx=0,lean=0,sx=0,sy=0,pid=null,raise=0,handIn=0,said=false,rest=0,fit=false,wasOver=false;
const id=k=>PP[k].id,vo=k=>PP[k].v||PP[k].id,dm=k=>PP[k].d,good=j=>j==='just'||j==='good',count=()=>res.slice(0,N).filter(good).length,ox=k=>PP[k].odd||PP[k].obj,full=k=>k+1<N?dm(k+1).grip+.07-dm(k).ank-dm(k+1).chin+dm(k).chin-base:dm(k).chin-dm(k).foot+.12-base;
/* 得点: 正確さ（1人100点まで）＋速さ（100÷秒。上限なし）。速さは、つかんでからはなすまで。引く長さが人でちがうので、1.5mぶんの秒数にそろえる。きれいに取れた人のぶんだけ入る */
let pts=[],spd=[],took=0,crew=[],yt=0,seen=false;
const point=(j,e)=>{const a=Math.abs(e);return j==='just'?100:j==='good'?Math.round(mix(90,60,ss(.012,OK,a))):j==='over'||j==='under'?Math.round(mix(50,10,cl((a-OK)/.09,0,1))):0},sum=a=>a.reduce((p,b)=>p+(b||0),0),total=()=>sum(pts)+sum(spd),fast=()=>S&&S.nx?Math.round(100/Math.max(.1,took/S.full*1.5)):0;
const board=()=>{$('pt').textContent=total()},besttext=()=>rec.best?J`自己ベスト ${rec.best}点`:'';
const set=p=>{ph=p;pt=0},buzz=a=>{try{if(!muted)navigator.vibrate&&navigator.vibrate(a)}catch(e){}};
const INTRO=['yoru','umi','kokoro','uchu','kin','kacho','futsu'];let TE=null,NX2=null,party=0,gy=0,kyo=0,DONE=false;
const begin=()=>{if(NX2){NX=NX2;NX2=null}if(NX.ev&&!NX.ok){LATER=NX;NX=deck({none:1})}$('cap').style.marginBottom='';PP=NX.pp;E=NX.ev;AUD=NX.aud;party=0;gy=0;kyo=0;DONE=false;if(!NX.need)loadD(NX);pts=[];spd=[];took=0;crew=[];i=0;res=[];PH=[];cards=[];bits=[];Q=null;combo=best=0;flip=Math.random()<.5?0:1;gone=null;base=0;mode='play';rec.start();SHOT=null;SP=0;$('top').classList.add('hide');$('end').classList.add('hide');$('acts').classList.add('hide');$('mute').className='in';$('hud').classList.remove('hide');board();S=make(full(0),PP[0],PP[1],slow(0),true);raise=0;handIn=0;set('idle');say('ann','start');if(INTRO.includes(E))sayN('ev','ev_'+E+'0',9,1)};
let hinted='';const hint=t=>{if(t===hinted)return;hinted=t;$('hint').classList.toggle('hide',!t);if(t)$('hint').firstChild.textContent=J(t)};
const jd=(a,b,ok)=>{const e=$('jd');e.className=ok?'ok':'';e.innerHTML='';e.append(J(a));const s=document.createElement('small');s.innerHTML=J(b);e.append(s);e.getAnimations().forEach(a=>a.cancel());e.animate(ok?[{opacity:0,transform:'scale(1.9)'},{opacity:1,transform:'scale(.94)',offset:.1},{opacity:1,transform:'scale(1)',offset:.16},{opacity:1,offset:.82},{opacity:0}]:[{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'none',offset:.12},{opacity:1,offset:.82},{opacity:0}],{duration:1500})};
const ready=()=>hasP(PP[i])&&hasP(PP[i+1])&&(!Q||Q.t>1.15)&&!(S&&S.low&&rest<S.low+.4);
const grab=()=>{if(mode!=='play'||ph!=='idle'||!S||!ready())return false;set('pull');S.hold=true;S.q=S.s;S.fresh=false;said=false;fit=wasOver=false;puff(3000,.12,.15)};
const release=()=>{if(ph!=='pull')return;S.hold=false;if(!S.nx){if(S.s>S.full)away();else set('idle');return}
  if(judge(S.e)==='hold'){set('idle');return}if(Math.abs(S.e)<OK){kick=.6;tone(1760,0,.09,.2)}set('settle')};
const away=two=>{for(const a of two?[i,i+1]:[i])if(a)crew.push({k:a,t:-.9});gone={k:i,t:0,y:S.s,b0:base,st:S.st,two};puff(900,.16,.5);puff(2600,.34,.4)};
/* はなした。引いた人はすぐ連れていかれ、次の人があわてて整えて、0.5秒後に撮る */
const settle=()=>{const e=S.e,j=judge(e),k=i+1;away(j==='two');Q={t:0,k,j,e,shot:false,v:fast()};took=0;
  if(j==='two'){say(vo(k),'o');sayN('ann',choose('ann','two'));i+=2;base=0}else{i++;base=j==='sink'?0:cl(e,-.2,.25);if(j==='sink')say(vo(k),'s')}
  raise=j==='two'?0:1;handIn=0;rest=0;set('idle');if(i>=N){S=null;return}
  S=make(full(i),PP[i],PP[i+1],slow(i));S.fresh=true;S.low=j==='two'||j==='sink'?1.7:0;S.from=j==='sink'?e:-.34}; /* 戻った人や、2人取られたあとの人は、少し待って顔を出す */
const snap=()=>{const{k,j,e}=Q,ok=good(j);Q.shot=true;flash=1;shutter();res[k]=j;pts[k]=point(j,e);spd[k]=ok?Q.v:0;PH[k]=photo(k,j,e);board();if(AUD)for(let a=0;a<crew.length;a++)if(good(j))for(let b=0;b<5;b++)setTimeout(()=>puff(1100+Math.random()*900,.05,.1,1.2),180+b*150+Math.random()*120);cards.push({k,t:0,ok});
  if(j==='two'&&k+1<N){res[k+1]='none';PH[k+1]=photo(k+1,'none',0);cards.push({k:k+1,t:-.35,ok:false})}
  if(ok){combo++;best=Math.max(best,combo);chime(combo,j==='just');buzz(j==='just'?[25,40,60]:40);kick=1;glow=0;puff(1300,.35,.3);burst(j==='just'?16:9);say(vo(k),'g')}else{combo=0;thud();if(j==='over'||j==='under')say(vo(k),'b')}
  const M={just:['ぴったり！','顔が、わくのまんなか'],good:['きれい！','顔が、わくに入った'],over:['出しすぎ','首まで出た'],under:['足りない','顔が出きっていない'],sink:['戻ってしまった','はなすのが早い'],two:['2人取った','はなすのがおそい']}[j];jd(M[0],ok?J`+${pts[k]}点　速さ +${spd[k]}`+(combo>1?'<br>'+J`${combo}人つづけて`:''):J(M[1])+(pts[k]?J`　+${pts[k]}点`:''),ok)};
const burst=n=>{for(let a=0;a<n;a++)bits.push({x:(Math.random()-.5)*.3,y:.05,vx:(Math.random()-.5)*1.9,vy:1.7+Math.random()*1.7,r:Math.random()*6,w:(Math.random()-.5)*7,s:.09+Math.random()*.07,t:0})};
const rise=()=>S.fresh&&S.low&&rest<S.low+.5?mix(rest<S.low-.5?mix(S.from,-.34,ss(0,.35,rest)):-.34,0,ss(S.low,S.low+.5,rest)):0;
const hop=()=>Q&&Q.shot&&good(Q.j)&&ph==='idle'?.2*Math.sin(Math.PI*cl((Q.t-.5)/.62,0,1)):0;
/* 10人が終わると、自分の番が来る。箱の中から見上げていると、手が入ってくる */
const YT=()=>E==='te'?1.9:3,you=()=>{$('hud').classList.add('hide');if(!NX.you){finish();return}mode='you';set('you');S=null;yt=0;hint('');$('jd').getAnimations().forEach(a=>a.cancel());PP.push(NX.you);if(E!=='te')say('ann','next',9)};
const youStep=dt=>{const a=yt;yt+=dt;const at=t=>a<t&&yt>=t;const te=E==='te',YOU=YT();if(te){if(at(.05)||at(.35))thud();if(at(.8)){puff(900,.5,.7);puff(2600,.5,.5)}}else if(at(1.25))puff(1200,.5,.25);if(!te&&at(2.15)){puff(3000,.15,.5);thud()}if(!te&&at(2.3)){puff(700,.7,.7);puff(2400,.7,.4)}
 if(at(YOU)){flash=1;shutter();PH[N]=photo(N,'just',0);res[N]='just';cards.push({k:N,t:-.02,ok:true,slow:1});chime(8,true);kick=1;glow=0;burst(16);jd('ぴったり！',te?'あなたの手':'あなたの写真',true);te?sayN('ev','ev_te0'):say('ann','fin',4);if(AUD)for(const c of crew)for(let b=0;b<6;b++)setTimeout(()=>puff(1100+Math.random()*900,.05,.1,1.2),180+b*150+Math.random()*120)}
 if(yt>YOU+2.5){seen=true;finish()}};
/* レア: 終わりに、出た人の名前が流れる */
const roll=()=>{const e=$('roll'),q=PP.slice(1,N).map(p=>[J(p.name),J`本人`]);if(NX.you)q.push([J`あなた`,J(NX.you.name)]);e.firstChild.innerHTML='<b>'+J`ティッシュは<br>1人ずつ<br>お取りください`+'</b>'+[...q,['箱','本人'],['撮影','手'],['照明','窓'],['みかん（机の上）','本人']].map(a=>`<p><i>${J(a[0])}</i><i>${J(a[1])}</i></p>`).join('')+'<u>'+J`この作品は<br>実在のティッシュとは<br>関係ありません`+'</u><b>'+J`おわり`+'</b>';e.classList.remove('hide');const h=e.firstChild.offsetHeight,a=e.firstChild.animate([{transform:`translateY(${H}px)`},{transform:`translateY(${H*.45-h}px)`}],{duration:17000,fill:'forwards'});const z=()=>{if(DONE)return;DONE=true;e.classList.add('hide');a.cancel();finish()};a.onfinish=()=>setTimeout(z,1200);setTimeout(()=>e.onclick=z,900);[0,4,7,12,11,7,4,0,-5,0,4,7,12].forEach((n,k)=>tone(262*Math.pow(2,n/12),k*1.25,2.2,.09,'triangle'));sayN('ev','ev_roll0');rollShot(q)};
const finish=()=>{if(E==='roll'&&!DONE){if(mode!=='roll'){mode='roll';set('end');hint('');$('mute').classList.add('hide');$('hud').classList.add('hide');roll()}return}if(PP[N]&&!PH[N]){PH[N]=photo(N,'just',0);res[N]='just'}for(const p of PP)if(!p.you&&(p.odd||p.obj&&p.id!=='tissue')){const k=p.v||p.id;SEEN[k]=(SEEN[k]||0)+1}store('tg_tissue_seen',SEEN);NX2=LATER||deck();LATER=null;if(!NX2.need)loadD(NX2);mode='end';cards=[];$('mute').className='';$('jd').getAnimations().forEach(a=>a.cancel());set('end');hint('');$('hud').classList.add('hide');const n=count(),M=N-1,w=res.filter(j=>j==='two').length,Z=rec.finish(total()),nw=total()>0&&Z.isNew;
  const c=n===M?'全員の写真が、使える':w>1?J`1人ずつなのに、${w}回も2人取った`:w?'1人ずつなのに、2人取った':n>=8?'残りの人は、目をつぶっていただけ':n>=5?'半分の人は、今の写真で我慢する':n>=1?'ほとんどの人が、撮り直しを希望':'だれの写真も、使えない';
  const e=$('end');e.innerHTML=`<div><b>${total()}<small>${J`点`}</small>${nw?'<em>'+J`新記録`+'</em>':''}</b><i>${J`正確さ ${sum(pts)} ＋ 速さ ${sum(spd)}`}<br>${J`${M}人中${n}人、きれいに取れた`}</i><i>${J(c)}</i>${nw?'':`<u>${besttext()}</u>`}</div>`;e.classList.remove('hide');e.firstChild.animate([{transform:'scale(.7)',opacity:0},{transform:'scale(1.05)',opacity:1,offset:.7},{transform:'none'}],{duration:380});if(n>4||nw){chime(Math.max(n,3),nw);burst(n*2)}
  $('acts').className='wait';$('cap').style.marginBottom=$('acts').offsetHeight-8+'px';setTimeout(()=>$('acts').className='',700);E==='kazoku'?sayN('ev','ev_kazoku0'):E==='futsu'?sayN('ev','ev_futsu1'):say('ann',n===M?'all':'end',6)};

const pos=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{if(mode==='you'&&seen&&yt>.4){seen=true;finish();return}if(pid!==null||mode!=='play')return;if(ph==='idle'){pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}[sx,sy]=pos(e);fx=0;grab()}});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid||ph!=='pull')return;const[a,b]=pos(e);const d=sy-b;sy=b;fx=cl((a-sx)/W,-.5,.5);/* 引く: 画面の半分で1人ぶん。戻すと、ゆるむ */S.q=Math.max(S.s,S.q+d*1.8/(H*.52))});
const up=e=>{if(e.pointerId===pid){pid=null;release()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
/* ---- シェアの絵 ---- */
/* 左に、いちばん見せたい瞬間の画面。右に、点数と、撮れた証明写真。SP はその絵の強さ（1=ぴったりの瞬間 2=めずらしいことが起きた瞬間）。
   100分の1より出にくいことが起きた回は、かならずその瞬間になる */
let SHOT=null,SP=0;const BIG=EVENTS.slice(0,3).flatMap(a=>a[1]),FONT='"Hiragino Sans","Hiragino Kaku Gothic ProN","Apple SD Gothic Neo","Noto Sans JP","Noto Sans KR","Noto Sans CJK JP","Yu Gothic",sans-serif',SW=520,SH=675;
const fitText=(g,t,X,Y,px,w,max,col)=>{let q=px;do g.font=`${w} ${q}px ${FONT}`;while(g.measureText(t).width>max&&--q>14);g.fillStyle=col;g.fillText(t,X,Y)};
const grabShot=p=>{if(p<SP)return;SP=p;const c=SHOT||document.createElement('canvas'),g=c.getContext('2d');c.width=SW;c.height=SH;const top=mode==='end'||mode==='you'?0:(SAFE+slot(1)[3]+14)*R,w=cv.width,h=cv.height-top,k=Math.max(SW/w,SH/h),sw=SW/k,sh=SH/k,y0=top+(h-sh)*(mode==='end'?.55:E==='kyojin'?0:.4);g.drawImage(cv,(w-sw)/2,y0,sw,sh,0,0,SW,SH);
 const q=$('cap').textContent;if(q){g.textAlign='center';g.textBaseline='middle';g.font=`700 30px ${FONT}`;const m=Math.min(SW-30,g.measureText(q).width+36);g.fillStyle='#14110ed9';g.fillRect((SW-m)/2,SH-86,m,58);fitText(g,q,SW/2,SH-56,30,700,SW-56,'#fff')}SHOT=c};
const rollShot=q=>{const c=document.createElement('canvas'),g=c.getContext('2d');c.width=SW;c.height=SH;g.fillStyle='#0b0908';g.fillRect(0,0,SW,SH);g.textBaseline='middle';q.forEach((a,k)=>{const y=54+k*54;g.textAlign='right';fitText(g,a[0],SW*.56,y,24,500,SW*.52,'#cfc9c0');g.textAlign='left';fitText(g,a[1],SW*.61,y,24,700,SW*.36,'#fff')});SHOT=c;SP=3};
/* 毎コマ、かいたあとに見る */
const watch=()=>{if(SP>2)return;if(mode==='end'){if(E==='kazoku'&&pt>2.6)grabShot(3);return}const ok=Q&&Q.shot&&good(Q.j)&&ph==='idle',t=ok?Q.t-.5:0;if(mode==='you'){if(E==='te'&&yt>YT()+.3)grabShot(3);return}
 if(mode==='play'&&E==='iwai'&&party>0&&party<4.1){if(now&&now.who==='ev')return grabShot(3);if(SP<2)return grabShot(2)}
 if(mode!=='play'||!ok||t<.5||t>.62||Q.seen)return;Q.seen=1;const big=BIG.includes(E);if(E==='hako')return grabShot(PP[Q.k].id==='hakoko'?3:1);if(E==='kyojin')return grabShot(gy>.85?2:1);if(E==='kokoro'&&!$('cap').textContent)return grabShot(1);
 if(big&&!['te','roll','kazoku','iwai'].includes(E))return grabShot(Q.k>=3?2:1);grabShot(PP[Q.k].obj||PP[Q.k].odd?1.5:Q.j==='just'?1.2:1)};
const shareCard=()=>{const c=document.createElement('canvas'),g=c.getContext('2d');c.width=1200;c.height=675;g.fillStyle='#fff';g.fillRect(0,0,1200,675);if(SHOT)g.drawImage(SHOT,0,0);else{const k=Math.max(SW/cv.width,SH/cv.height);g.drawImage(cv,(cv.width-SW/k)/2,(cv.height-SH/k)/2,SW/k,SH/k,0,0,SW,SH)}
 const X=560,w=600;g.textBaseline='alphabetic';g.textAlign='left';const n=count(),s=total();fitText(g,rec.title,X,68,34,800,w,'#0c5a47');fitText(g,J`${s}点`,X,182,104,800,w,'#0c5a47');fitText(g,J`${N-1}人中${n}人、きれいに取れた`,X,232,28,700,w,'#1d2b27');
 const a=PP.map((p,k)=>k).slice(1),m=Math.ceil(a.length/2),gp=10,pw=Math.min(112,(w-gp*(m-1))/m),phh=pw*1.26;a.forEach((k,o)=>{const px=X+(o%m)*(pw+gp),py=268+(o/m|0)*(phh+gp);g.fillStyle=good(res[k])?'#0d8a5f':'#b9b4ac';g.fillRect(px-3,py-3,pw+6,phh+6);if(PH[k])g.drawImage(PH[k],px,py,pw,phh);if(!good(res[k])){g.fillStyle='#ffffff73';g.fillRect(px,py,pw,phh)}});
 g.fillStyle='#0c5a47';g.fillRect(SW,611,1200-SW,64);g.textBaseline='middle';fitText(g,'とうがらしGAMES',X,644,24,800,260,'#fff');g.textAlign='right';fitText(g,'tgarashigames.com/tissue',1172,644,22,700,330,'#fff');return c};
const SAID={futsu:'全員、ふつうのティッシュでした。',te:'最後に、私の手が入りました。',roll:'最後に、全員の名前が流れました。',uchu:'窓の外は、宇宙でした。',kazoku:'ご家族も、写りました。',kin:'全員、少しいい紙でした。',kacho:'全員、課長でした。',kyojin:'うしろに、大きい課長がいました。',hako:'箱から、箱が出ました。',kokoro:'全員、心の声でした。',iwai:'私が、ちょうど10万人目でした。'};
$('share').onclick=()=>rec.share(J`ティッシュを、${N-1}人中${count()}人、きれいに取りました。${total()}点。`+(SAID[E]?' '+J(SAID[E]):''),{image:shareCard()});$('rank').onclick=()=>TG.ui.ranking(rec);
$('go').onclick=()=>{sound();begin()};$('again').onclick=()=>{sound();begin()};
$('mute').onclick=()=>{muted=!muted;if(out)out.gain.value=muted?0:1;$('mute').textContent=muted?J`音を出す`:J`音を消す`};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});

const step=dt=>{T+=dt;pt+=dt;voiceStep(dt);if(gone&&(gone.t+=dt)>1.1)gone=null;lean+=((ph==='pull'?fx*.5:0)-lean)*Math.min(1,dt*10);flash=Math.max(0,flash-dt/.28);kick=Math.max(0,kick-dt/.3);glow+=dt;
 for(const c of cards){const a=c.t;c.t+=dt;if(a<1.35&&c.t>=1.35&&!c.slow)c.ok?tone(1568,0,.12,.13):tone(300,0,.08,.1)}cards=cards.filter(c=>c.t<(c.slow?9:1.35));
 for(const b of bits){b.t+=dt;b.vx*=1-1.6*dt;b.vy+=(E==='uchu'?(.12-b.vy)*1.6:-2.6-b.vy*1.5)*dt;b.x+=(b.vx+.35*Math.sin(b.t*5+b.r))*dt;b.y+=b.vy*dt;b.r+=b.w*dt*(1-Math.min(.8,b.t*.5))}bits=bits.filter(b=>b.t<2.6&&b.y>-1.3);
 if(rubG)rubG.gain.value=S?Math.min(.22,S.v*.12):0;if(rubF&&S)rubF.frequency.value=1500+Math.min(2600,S.v*1300);
 for(const c of crew)c.t+=dt;if(mode==='you'){youStep(dt);return}if(mode!=='play')return;if(ph==='pull')took+=dt;if(party>0)party-=dt;
 if(E==='iwai'&&!DONE&&Q&&Q.shot&&Q.k>=5&&Q.t>.95){DONE=true;party=5;sayN('ev','ev_iwai0',8,1);burst(70);glow=-1.4;chime(6,true);chime(10,true);jd('おめでとう！','ちょうど、10万人目',true);for(let b=0;b<70;b++)setTimeout(()=>puff(1100+Math.random()*900,.05,.14,1.2),b*55)}
 if(E==='kyojin'){gy+=((i>=6?1:i>=4?.42:i>=3?.16:0)-gy)*Math.min(1,dt*.9);if(ph==='idle'&&!now&&Q&&Q.t>1.2&&(i===7&&kyo<1||i===10&&kyo<2)){sayN('kyo','kyo_r'+kyo);kyo++}}
 $('tm').textContent=S&&S.nx&&(ph!=='idle'||Q&&Q.t<1.15)?J`速さ +${ph==='idle'&&Q&&Q.t<1.15?(spd[Q.k]||0):fast()}`:'';if(Q){Q.t+=dt;if(!Q.shot&&Q.t>=.5)snap()}if(i>=N){if(!gone&&!cards.length&&(!Q||Q.shot)&&!now)you();return}if(!S)return;
 const learn=i<2;
 if(ph==='pull'){raise=Math.min(1,raise+dt/.16);handIn=Math.min(1,handIn+dt/.16);const e=S.e;if(raise>=1&&handIn>=1){S.step(dt);if(E==='te'&&!S.nx&&S.s>.5){TE={t:-dm(i).chin+base+S.s,k:i};pid=null;i=N;ph='idle';now=null;you();return}
   if(S.nx&&S.e>-.5&&!S.ear){S.ear=1;pop();if(i===0||ox(i+1)||(i+flip)%2&&!ox(i))say(vo(i+1),'r',1.2)}
   if(!said&&i&&S.s>.25){said=true;if(!S.nx||ox(i)||(i+flip)%2===0&&!ox(i+1))say(vo(i),'p',.1)}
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
const body=(P,t,st,f,sh)=>{const d=P.d,w=P.v||P.id,ky=1+st*.42,kx=1-st*.16;x.save();x.transform(1,0,-sh,1,0,0);x.scale(kx,ky);x.translate(0,-t);
 if(P.obj&&P.id!=='tissue'||P.q==='flip'){const a=f==='k1'?.15:f==='k2'?-.15:0,q=talking(w)?.045:0,c=d.chin+.2;x.translate(0,-c);x.rotate(a);x.scale(1+q,1-q);x.translate(0,c);put(x,P,f)}
 else if(f==='u'){put(x,P,'u');if(!P.obj&&!P.few)put(x,P,talking(w)?'uo':st>.085?'ug':'uc')}
 else{if(f==='y')put(x,P,'sy');put(x,P,f)}x.restore()},person=(k,...a)=>body(PP[k],...a);
/* 次の人の顔。はなした直後に急いで整え、撮る瞬間だけ変わり、撮りおわると真顔にもどる */
const face=k=>{const p=id(k);if(raise>.66)return'u';if(raise>.02)return'm';if(S.fresh&&Q&&Q.k===k&&!S.low){const t=Q.t;if(!Q.shot)return Math.sin(t*26)>0?'k1':'k2';if(good(Q.j)){if(t<1.12)return'y';if(t<1.5||now&&now.who===vo(k))return'w'}else if(t<1.7)return'b'}return talking(vo(k))?'o':'c'};
/* 証明写真。わくからずれたぶんだけ、写真でもずれる */
const photo=(k,j,e)=>{const c=document.createElement('canvas'),w=184,h=232,P=PP[k],d=P.d;c.width=w;c.height=h;const g=c.getContext('2d'),b=g.createLinearGradient(0,0,0,h);b.addColorStop(0,'#8fb4cf');b.addColorStop(1,'#c9dbe6');g.fillStyle=b;g.fillRect(0,0,w,h);if(j==='none')return c;
 const ok=good(j),t=P.id==='tissue',z=t?300:400,y=(t?-.72:.16-(d.chin+.065))+(ok?0:j==='sink'?-.3:cl(e*1.5,-.24,.3)),go=(f,dy)=>{g.save();g.translate(w/2-(t?r0(P)*z:0),h-(y+dy)*z);g.scale(z,z);put(g,P,f);g.restore()};
 if(j==='two')for(let a=0;a<9;a++){g.globalAlpha=.24;go('s',-.2+a*.03);if(!P.obj)go('b',-.2+a*.03)}else{go('s',0);if(!P.obj&&P.q!=='flip')go(ok?'w':'b',0)}return c},r0=P=>{const r=D[P.id].img.u;return r[0]+r[2]/2};
/* 画面の上の、写真を並べる場所。W,H は画面の大きさ */
const TALL=()=>H>=730,slot=k=>{const n=PP.length-1,g=4,w=Math.min(44,(W-20-g*(n-1))/n),h=w*1.26;return[(W-(w*n+g*(n-1)))/2+(k-1)*(w+g),SAFE+(mode==='end'?60:10),w,h]};
const card=(k,X,Y,w,r,ok)=>{const h=w*1.26,b=w*.045;x.save();x.translate(X,Y);x.rotate(r);x.fillStyle=ok?'#fff':'#dcd9d4';x.fillRect(-w/2,-h/2,w,h);if(PH[k])x.drawImage(PH[k],-w/2+b,-h/2+b,w-b*2,h-b*2);x.restore()};
const SAFE=parseFloat(getComputedStyle($('safe')).height)||0;
/* 画面の座標でかくもの: わく、写真、光 */
const over=()=>{if(window.CLEAN)return;x.setTransform(R,0,0,R,0,0);
 if(mode==='play'&&S&&S.nx&&(ph==='pull'||ph==='settle')){const a=i===0?ss(.05,.3,S.s):ss(-.62,-.42,S.e);if(a>0)frame(a)}
 if(mode==='play'&&i===0&&ph==='idle'&&S&&S.s<.05){const t=(T%1.5)/1.5,u=ss(.1,.8,t),px=X(0)+46,y0=Y(.38),y1=Y(1.0),yy=mix(y0,y1,u);x.globalAlpha=Math.min(1,t*8,(1-t)*5);x.strokeStyle='#fff';x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(px,y0);x.lineTo(px,yy);x.stroke();x.fillStyle='#fff';x.strokeStyle='#0c5a47';x.lineWidth=4;x.beginPath();x.arc(px,yy,19,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(px-7,yy+3);x.lineTo(px,yy-5);x.lineTo(px+7,yy+3);x.stroke();x.globalAlpha=1}
 if(mode!=='top'&&(mode!=='end'||TALL())){for(let k=1;k<PP.length;k++){const[a,b,w,h]=slot(k),busy=cards.some(c=>c.k===k);if(PH[k]&&!busy){const c=good(res[k]);card(k,a+w/2,b+h/2,w,0,c);if(c){x.fillStyle='#0d8a5f';x.beginPath();x.arc(a+w-3,b+h-3,w*.24,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2.2;x.beginPath();x.moveTo(a+w-3-w*.11,b+h-3);x.lineTo(a+w-3-w*.02,b+h-3+w*.09);x.lineTo(a+w-3+w*.12,b+h-3-w*.09);x.stroke()}else{x.fillStyle='#14110e66';x.fillRect(a,b,w,h)}}else{x.fillStyle='#14110e59';x.fillRect(a,b,w,h);x.strokeStyle='#ffffffb0';x.lineWidth=1.5;x.strokeRect(a+.75,b+.75,w-1.5,h-1.5)}}
  for(const c of cards){if(c.t<0)continue;if(c.slow){const s=c.t<.16?mix(1.7,1,c.t/.16):1,q=Math.min(W*.42,H*.26);card(c.k,W*.5,H*.52,q*s,-.04,true);continue}const[a,b,w,h]=slot(c.k),big=Math.min(W*.33,H*.2),px=W-big*.5-12,py=H*.42,u=ss(.95,1.35,c.t),s=c.t<.14?mix(1.5,1,c.t/.14):1;card(c.k,mix(px,a+w/2,u),mix(py,b+h/2,u),mix(big,w,u)*s,mix(c.ok?.07:-.1,0,u),c.ok)}}
 if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*flash*.9})`;x.fillRect(0,0,W,H)}};
/* 次の人の顔を入れる「わく」。合うと緑になり、はなす合図が出る */
const frame=a=>{const e=S.e,f=Math.abs(e)<OK,o=e>OK,c=f?'#1fd08a':o?'#ff6a4d':'#fff',z=V.z,cx=X(0),top=Y(.40),bot=Y(.0),hw=.245*z,l=.085*z,p=f?1+.02*Math.sin(T*24):1;
 x.save();x.globalAlpha=a;x.translate(cx,(top+bot)/2);x.scale(p,p);const hh=(bot-top)/2;x.lineCap='round';x.lineJoin='round';
 const path=()=>{x.beginPath();for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){x.moveTo(sx*hw,sy*(hh-l));x.lineTo(sx*hw,sy*hh);x.lineTo(sx*(hw-l),sy*hh)}};
 path();x.strokeStyle='#14110e99';x.lineWidth=f?12:9;x.stroke();path();x.strokeStyle=c;x.lineWidth=f?8:5;x.stroke();
 const cy=(top+bot)/2,oy=Y(.19)-cy;x.beginPath();x.ellipse(0,oy,.112*z,.142*z,0,0,7);x.setLineDash(f?[]:[9,8]);x.strokeStyle='#14110e88';x.lineWidth=f?8:6;x.stroke();x.strokeStyle=c;x.lineWidth=f?5:3;x.stroke();x.setLineDash([]);
 const t=J(f?'はなす！':o?'出しすぎ':e>-.34?'もう少し':'');if(t){const s=f?34:21;x.font=`800 ${s}px ${FONT}`;const w=x.measureText(t).width+s*1.1,y=-hh-s*1.05-8;x.fillStyle=f?'#0d8a5f':o?'#c93a1f':'#14110ecc';x.beginPath();x.roundRect?x.roundRect(-w/2,y-s*.8,w,s*1.6,s*.35):x.rect(-w/2,y-s*.8,w,s*1.6);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,y+s*.04)}x.restore()};
const rays=()=>{if(glow>1.1)return;const a=(1-glow/1.1);x.save();x.beginPath();x.rect(-3,-6,6,6);x.clip();x.translate(0,-.2);const g=x.createRadialGradient(0,0,.05,0,0,1.5);g.addColorStop(0,`rgba(255,250,225,${.95*a})`);g.addColorStop(1,'rgba(255,250,225,0)');x.fillStyle=g;x.rotate(glow*.35);x.beginPath();for(let k=0;k<16;k++){const q=k*Math.PI/8;x.moveTo(0,0);x.arc(0,0,1.5,q,q+.17)}x.fill();x.beginPath();x.arc(0,0,.5,0,7);x.fill();x.restore()};
const bit=()=>{const P=NX.rain&&ODD.find(o=>o.id===NX.rain);if(P){x.scale(2,2);x.translate(0,D[P.id].chin+.18);put(x,P,'u',300)}else{x.translate(0,.68);put(x,PP[0],'u')}},scraps=front=>{for(const b of bits){if(b.t>.72!==front)continue;x.save();x.globalAlpha=Math.min(1,(2.6-b.t)*2);x.translate(b.x,-b.y);x.rotate(b.r);x.scale(b.s*Math.cos(b.t*4+b.w),b.s);bit();x.restore()}};
const shade=()=>{const g=x.createLinearGradient(0,-.13,0,.045);g.addColorStop(0,'rgba(30,26,30,0)');g.addColorStop(1,'rgba(30,26,30,.5)');x.fillStyle=g;x.save();x.beginPath();x.ellipse(0,-.015,.3,.1,0,0,7);x.clip();x.fillRect(-.3,-.13,.6,.2);x.restore()};
/* 引き出された人は、テーブルの向こうから、だまって見ている。撮る瞬間だけ笑う */
const EDGE=.40,WP=[-.46,.46,-.64,.64,-.82,.82,-1.0,1.0,-.34,.34,.55];let MK=null,KA=null;
const wall=fn=>{x.save();x.beginPath();x.rect(-3,-5,6,5-EDGE);x.clip();fn();x.restore()},joyful=()=>party>0||(mode==='you'?yt>YT()&&yt<YT()+1.5:Q&&Q.shot&&good(Q.j)&&Q.t<1.45);
const audience=()=>{const joy=joyful(),sp=E==='uchu';MK=MK||mk(ODD[0]);KA=KA||mk(AP[1]);crew.forEach((c,n)=>{if(c.t<0)return;const P=E==='mikans'?MK:E==='kachos'?KA:PP[c.k],s=(P.obj?.5:.56)*(E==='near'?1+.13*crew.length:1),u=ss(0,.5,c.t),hi=P.obj?-.005-(P.d.chin>.15?(P.d.chin-.03)*s:0):-.045,y=EDGE+hi-(1-u)*.4*s/.5+(joy?.035*Math.abs(Math.sin(T*13+n)):0)+(sp?.13+.05*Math.sin(T*.7+n*2):0);x.save();x.translate(WP[n%WP.length]*(E==='near'?1.12:1),-y);if(sp)x.rotate(.35*Math.sin(T*.4+n*1.7));x.scale(s,s);x.translate(0,P.obj?0:P.d.chin);put(x,P,joy?'w':'c',150);x.restore()})};
/* レア演出で、窓の外や、うしろを通る人 */
const behind=()=>{const w=IM['w_'+E];if(w&&w.naturalWidth){x.drawImage(w,-1.1,-2.28,2.2,1.9);x.drawImage(w,0,0,w.naturalWidth,2,-1.1,-3.3,2.2,1.03)}
 if(E==='kyojin'&&gy>.01)wall(()=>{KA=KA||mk(AP[1]);x.save();x.translate(.03,-(EDGE-.02-1.0*(1-gy)));x.scale(3.1,3.1);x.translate(0,KA.d.chin);put(x,KA,talking('kyo')?'o':joyful()?'w':'c',260);x.restore();x.fillStyle='rgba(190,180,170,.13)';x.fillRect(-3,-5,6,5)});
 if(E==='pass'&&mode!=='end')wall(()=>{const n=T/8|0,u=T/8-n,P=PP[1+n*7%10],d=n%2?-1:1;x.save();x.translate(d*(u*3.4-1.7),-(EDGE+.28));x.scale(.74,.74);x.translate(0,P.d.chin);put(x,P,'s',170);x.restore()});
 if(E==='kazoku'&&mode==='end')wall(()=>{for(let r=9;r>=0;r--){const s=.34*Math.pow(.95,r),n=15;for(let k=0;k<n;k++){const P=AP[1+(r*7+k*3)%10],u=ss(r*.12,r*.12+.4,pt-.3);if(u<=0)continue;const j=Math.abs(Math.sin(T*4.5-r*.55+k*.25))*.05;x.save();x.translate((k-7+(r%2)*.5)*.165,-(EDGE-.12+r*.155+j-(1-u)*.6));x.scale(s,s);put(x,P.d?P:(P.d=D[P.id],P),(r+k)%3?'sy':'s',90);x.restore()}}})};
const snow=()=>{x.fillStyle='#fff';for(let k=0;k<70;k++){const a=(k*.618)%1,v=.22+.2*((k*.37)%1),y=2.6-((T*v+k*.31)%3.6),s=.006+.010*((k*.77)%1);x.globalAlpha=.9;x.beginPath();x.arc((a-.5)*2.2+.06*Math.sin(T*.9+k),-y,s,0,7);x.fill()}x.globalAlpha=1};
/* 箱の中から見上げたところ */
const inside=()=>{x.setTransform(R,0,0,R,0,0);const t=yt,g=Math.exp(ss(2.3,YT(),t)*2.6)*(1+.012*Math.sin(t*2)),sx0=W/2,sy0=mix(H*.3,H*.5,ss(2.3,YT(),t)),rx=W*.36*g,ry=H*.085*g,bg=x.createRadialGradient(sx0,sy0,rx*.5,sx0,sy0,H*.95);bg.addColorStop(0,'#8f8478');bg.addColorStop(.35,'#51473e');bg.addColorStop(1,'#17120f');x.fillStyle=bg;x.fillRect(0,0,W,H);
 /* 箱の角 */x.lineWidth=2;x.strokeStyle='#0000004d';x.fillStyle='#ffffff0d';x.beginPath();x.moveTo(0,0);x.lineTo(sx0-rx*1.25,sy0-ry*1.6);x.lineTo(sx0+rx*1.25,sy0-ry*1.6);x.lineTo(W,0);x.fill();x.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){x.moveTo(sx0+a*rx*1.25,sy0+b*ry*1.6);x.lineTo(sx0+a*W*.9,sy0+b*H*(b<0?.5:.95))}x.moveTo(sx0-rx*1.25,sy0-ry*1.6);x.rect(sx0-rx*1.25,sy0-ry*1.6,rx*2.5,ry*3.2);x.stroke();
 x.save();x.beginPath();x.ellipse(sx0,sy0,rx,ry,0,0,7);x.fillStyle='#e9e5dc';x.fill();x.clip();const b=IM.bg;if(b&&b.naturalWidth){x.globalAlpha=.75;x.drawImage(b,0,0,b.naturalWidth,b.naturalHeight*.3,sx0-rx*1.1,sy0-ry*1.2,rx*2.2,ry*2.4);x.globalAlpha=1}x.restore();
 /* フィルムのふち */for(let k=0;k<3;k++){x.beginPath();x.ellipse(sx0,sy0,rx*(1+k*.045),ry*(1+k*.10),0,0,7);x.strokeStyle=['#ffffffd9','#ffffff66','#ffffff2e'][k];x.lineWidth=[5,8,14][k]*Math.min(3,g);x.stroke()}
 const u=ss(1.15,2.05,t),m=IM.hand,r=D.hand;if(u>0&&m&&m.naturalWidth){const z=W*mix(.55,.84,u)*(t>2.3?1+.5*(g-1)*.1:1),tip=mix(sy0-ry,H*.62,u)-ss(2.3,YT(),t)*H*.1;x.save();x.beginPath();x.ellipse(sx0,sy0,rx,ry,0,0,7);x.rect(sx0-rx,sy0,rx*2,H);x.clip();x.filter='none';x.drawImage(m,sx0+(r[0]+.29)*z,tip-r[3]*z,r[2]*z,r[3]*z);x.restore()}
 if(t>.5){const a=ss(.5,.9,t),f=t>2.15,e=f?0:-.1;x.save();x.globalAlpha=a;const l=W*.13,c=f?'#1fd08a':'#fff',m=W*.06,y0=H*.205,y1=H*.83;x.lineCap='round';x.lineJoin='round';for(const[q,s]of[[f?14:10,'#14110e99'],[f?9:6,c]]){x.lineWidth=q;x.strokeStyle=s;x.beginPath();for(const[a,b,p,o]of[[m,y0,1,1],[W-m,y0,-1,1],[W-m,y1,-1,-1],[m,y1,1,-1]]){x.moveTo(a+p*l,b);x.lineTo(a,b);x.lineTo(a,b+o*l)}x.stroke()}x.restore()}
 if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*flash*.9})`;x.fillRect(0,0,W,H)}
 const w=ss(2.7,YT(),t);if(w>0){x.fillStyle=`rgba(255,255,255,${w})`;x.fillRect(0,0,W,H)}};
const draw=()=>{if(mode==='you'&&yt<YT()&&E!=='te'){inside();return}const zw=W/2.02,zn=Math.min(W/1.12,H/1.75);let z=zn,y=.30;
 if(mode==='top'){z=Math.min(W/1.5,H/2.4);y=.34}
 else if(mode==='end'){const e=$('end').firstChild,a=e?e.getBoundingClientRect().bottom-box.getBoundingClientRect().top+6:0,b=H-$('acts').offsetHeight-10;z=Math.max(W/2.2,H/4.4,Math.min(W/2.02,(b-a)/1.42));y=.5-(H/2-(a+b)/2)/z}
 else if(S&&i===0&&ph==='idle'&&S.s<.05){z=Math.min(W/1.35,H/2.1);y=.4}
 else if(S&&ph!=='idle'||S&&S.s>.05){const e=S.nx?S.e:S.s-1.6,near=ss(-.42,-.2,e),far=ss(0,.5,S.s);z=mix(zn,mix(Math.min(zw,H/2.75),Math.min(W/1.25,H/2.1),near),far);y=mix(.3,mix(.72,.44,near),far)}
 if(!cam.z){cam.z=z;cam.y=y}const k=.09;cam.z+=(z-cam.z)*k;cam.y+=(y-cam.y)*k;
 V.z=Math.max(cam.z*(1+.07*kick),W/2.2,H/4.4);V.cy=cl(cam.y+(window.CLEAN||0),-1.15+H/2/V.z,3.25-H/2/V.z);V.cx=0;
 x.setTransform(V.z*R,0,0,V.z*R,(W/2)*R,(H*.5+V.cy*V.z)*R);x.imageSmoothingQuality='high';
 img('bg',[-1.1,-1.15,2.2,4.4]);img('near',D.near);if(mode!=='top'){behind();if(mode!=='end'&&mode!=='roll'&&AUD)wall(audience)}if(mode==='play'||mode==='you'){rays();scraps(false)}
 const lip=()=>{shade();img('lip',D.lip)},veil=()=>{const c={yoru:'rgba(8,12,44,.36)',uchu:'rgba(6,8,30,.14)'}[E];if(c){x.fillStyle=c;x.fillRect(-3,-5,6,9)}if(E==='yuki')snow()};
 if(mode==='roll'){lip();return}
 if(mode==='end'){lip();scraps(false);crowd();scraps(true);veil();over();return}
 const hand=(tx,ty,sh)=>{x.save();x.transform(1,0,-sh,1,0,0);const h=IM.hand;if(E==='kin'&&h&&h.naturalWidth){const r=D.hand;x.drawImage(tinted('gold','hand',h),r[0],-(r[1]+r[3]+ty),r[2],r[3])}else img('hand',D.hand,ty);x.restore()};
 if(mode==='you'){if(E==='te'&&yt<YT()&&TE){const k=Math.sin(Math.min(yt,.75)*34)*.018*(yt<.75?1:0),u=ss(.7,1.5,yt)*3,t=TE.t-u+k;x.save();clip();body(PP[TE.k],t,0,'u',0);x.translate(.3*ss(.75,1.15,yt),0);hand(0,t+dm(TE.k).grip+.13,0);x.restore()}lip();scraps(true);veil();over();return}
 if(mode==='top'){x.save();clip();body(PP[0],-D.tissue.chin,Math.max(0,Math.sin(T*2.2))*.02,'u',Math.sin(T*1.3)*.012);x.restore();lip();return}
 if(S&&i<N){const st=ph==='pull'||ph==='settle'?S.st:0,d=dm(i),t=-d.chin+base+S.s+rise()+hop(),f=face(i),n=S.nx&&f==='u'&&S.s>.02;
  x.save();clip(lean);if(n){const q=dm(i+1);person(i,t,st,f,lean);person(i+1,t+d.ank-q.grip-.07,st,'u',lean)}else person(i,t,st,f,lean);x.restore();
  lip();if(handIn>0){const g=(t+d.grip+.13)*(1+st*.42);hand(0,g+(1-ss(0,1,handIn))*1.6,lean)}}
 else lip();
 if(gone){const a=gone.t,u=a*a*5.5+a*.8,d=dm(gone.k),t=-d.chin+gone.y+gone.b0+u;x.save();x.beginPath();x.rect(-2,-6,4,6.02);x.clip();person(gone.k,t,gone.st*Math.max(0,1-a*9),'u',a*.06);if(gone.two){const q=dm(gone.k+1);person(gone.k+1,t+d.ank-q.grip-.07,0,'u',a*.06)}x.restore();hand(0,(t+d.grip+.13),a*.06)}scraps(true);veil();over()};
/* 取り口より下は見せない。手前のふちは lip の絵がかぶさる */
const clip=()=>{x.beginPath();x.rect(-3,-8,6,8);x.ellipse(0,0,.262,.055,0,0,7);x.clip()};
const crowd=()=>{const o=PP.map((p,k)=>k).slice(1),y=PP[N]?[o.pop()]:[],a=[...o.filter(k=>!PP[k].obj),...o.filter(k=>PP[k].obj),...y],nf=a.length-5; /* 背の低いものは前の列 */
 for(let n=0;n<a.length;n++){const k=a[n],P=PP[k],r=n<5?0:1,c=n-r*5,d=P.d,s=(r?.58:.53)*(P.id==='tissue'?.72:1),px=r?(c-(nf-1)/2)*(nf>5?.325:.36):(c-2)*.36,py=r?-.13:.27;if(pt<.07*k)continue;const b=Math.max(0,1-(pt-.07*k)*6),ok=good(res[k]),u=(pt*1.5+n*.37)%1,up=ok&&pt>.9,j=up?Math.abs(Math.sin(u*Math.PI))*.09:0;x.save();x.translate(px,-py-b*.25);x.globalAlpha=1-b;x.fillStyle='rgba(25,18,14,.33)';x.beginPath();x.ellipse(.01,0,.15,.03,0,0,7);x.fill();x.translate(0,-j);x.scale(s,s);x.translate(0,d.foot+.02);put(x,P,up?'sy':'s');x.restore()}};
$('rec').textContent=besttext();
let pv=0;const loop=t=>{const dt=Math.min(.05,(t-pv)/1000||0);pv=t;if(!window.HOLD){step(dt);draw();watch();if(ph!=='pull')prep()}requestAnimationFrame(loop)};requestAnimationFrame(loop);
if(/^(localhost|127\.)/.test(location.hostname))window.G={prep,has,get nx2(){return NX2},get late(){return LATE},get ok(){return(NX2||NX).ok},watch,shareCard,get shot(){return[SP,SHOT]},step,draw,get s(){return{pts,spd,yt,rec,mode,i,ph,S,res,base,raise,now,Q,n:count(),ready:ready()}},press(){pid=1;grab()},pull(v){S.q=Math.max(S.s,S.q+v)},up(){pid=null;release()},begin,id,force(F){NX=deck(F);NX2=null;PP=NX.pp;loadD(NX)},deck,get nx(){return NX}};
})();
