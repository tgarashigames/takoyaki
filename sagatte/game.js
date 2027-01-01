(()=>{'use strict';
const $=i=>document.getElementById(i),box=$('box'),show=(i,v)=>$(i).classList.toggle('hide',!v),cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const gl=GL.make($('c'));if(!gl){$('top').querySelector('p').textContent='この端末では、3Dの絵を出せませんでした。';return}
/* 撮る組。rows は手前の列から。背の高い人ほど後ろ。top=はじめのカメラの高さ、low=さいごの高さ（全員のときは脚立） */
const SET=[{t:'金婚式',rows:[['tsuma','otto']],top:1.25,low:.78},{t:'証明写真',rows:[['shunin']],top:1.25,low:.78},{t:'同窓会',rows:[['oneesan','furo','tshirt']],top:1.25,low:.78},{t:'社員旅行',rows:[['keiri','bucho'],['shunin','shinjin']],top:1.45,low:1.1},
 {t:'全員',rows:[['tsuma','furo','keiri'],['oneesan','otto','bucho','tshirt'],['shunin','shinjin','tencho']],top:2.3,low:1.85}];
const CREF=1.42,GAP=.47,ROW=.95,ZF=-4.3;   // CREF: 全員のあごがそろう高さ。足の高さは、深くなるほど、ここに合うよう寄せる
let mode='top',T=0,no=0,men=[],z=0,vz=0,hold=false,A=.03,shotT=0,c={x:0,y:1.25,z:ZF,D:5,fw:2,cy:1},flash=0,freeze=null,stepN=0,prints=[],near=0;
/* ---- せりふ。まだ聞いていないものから出す。聞いた順は端末に覚える ---- */
let heard={};try{heard=JSON.parse(localStorage.getItem('sagatte-heard'))||{}}catch(e){}
const K={};for(const k in VOICE)if(k!=='hai'){const q=k.replace(/\d+$/,'');(K[q]=K[q]||[]).push(k)}
const pick=qs=>{const a=[].concat(...qs.map(q=>K[q]||[]));if(!a.length)return null;const m=Math.min(...a.map(k=>heard[k]||0)),b=a.filter(k=>(heard[k]||0)===m);return b[Math.random()*b.length|0]};
const mark=k=>{heard[k]=(heard[k]||0)+1;try{localStorage.setItem('sagatte-heard',JSON.stringify(heard))}catch(e){}};
/* 1人が言い終わるまで、次の人は待つ。途中で切らない */
let line=[],now=null,busy=0,turn=0,lastWho='',used=new Set;
const put=(k,f)=>k&&line.push([k,f]);
function speak(k,f){mark(k);used.add(k);SND.say(k);const d=SND.dur(k),who=k.split('_')[0];now={k,t:T,end:T+d,who,m:men.find(m=>m.n===who)};busy=T+d+.22;lastWho=who;
 if(mode==='print'||mode==='end'){$(mode==='end'?'ep':'pg').textContent=who==='cam'||mode==='end'?SND.text(k):'「'+SND.text(k)+'」'}
 else if(who==='cam'||who==='hai')$('gs').textContent=who==='cam'?SND.text(k):'';
 if(now.m&&mode!=='print'&&mode!=='end'){const e=document.createElement('div');e.className='bub';e.textContent=SND.text(k);$('pb').appendChild(e);const w=box.clientWidth-16;if(e.offsetWidth>w)e.style.fontSize=Math.floor(17*(w-30)/(e.offsetWidth-28))+'px';now.e=e;now.w=e.offsetWidth;now.h=e.offsetHeight}
 if(f)f()}
const hush=()=>{if(now){if(now.e)now.e.remove();if(now.who==='cam'&&mode!=='print'&&mode!=='end')$('gs').textContent='';now=null}};
const gapOf=m=>m.y+(m.f===3||m.f===4?m.M.chin2:m.M.chin)-waveAt(m.x,m.z-.1,T,A);   // あごから水面まで（m）。マイナスは水の中
const meanGap=()=>men.reduce((s,m)=>s+gapOf(m),0)/men.length;
function chatter(){ // お客さん → カメラマン → お客さん …
 const g=meanGap();
 if(turn++%3===2&&hold){const k=pick([g<.2?'cam_n':'cam_g']);if(k&&!used.has(k)){speak(k);return}}
 const wetMouth=men.filter(m=>gapOf(m)<-.05);
 const cand=[];for(const m of men){const u=gapOf(m),dep=CREF-u,q=u<-.05?'u':u<.16?'n':dep>.85?'c':dep>.2?'k':'d';for(const k of K[m.n+'_'+q]||[])if(!used.has(k))cand.push(k)}
 let b=cand.filter(k=>k.split('_')[0]!==lastWho);if(!b.length)b=men.length===1||wetMouth.length?cand:[];if(!b.length){busy=T+.5;return}
 const m=Math.min(...b.map(k=>heard[k]||0));b=b.filter(k=>(heard[k]||0)===m);speak(b[Math.random()*b.length|0]);if(!hold)busy+=.9}
/* ---- 組を並べる ---- */
function setup(i){no=i;const S=SET[i];men=[];let sd=i*37+5;const r=()=>(sd=sd*16807%2147483647)/2147483647-.5;r();
 S.rows.forEach((row,a)=>row.forEach((n,b)=>{const M=MEN[n];men.push({n,M,i:M.i,H:M.H,z0:M.z0,chin:M.chin,ox:(b-(row.length-1)/2)*GAP*(row.length===1?0:1)+(row.length>1?r()*.03:0)+(S.rows.length===2?(a?.09:-.09):0),oz:a*ROW+r()*.06,ph:r()*6,jit:r()*.022,x:0,z:0,y:0,roll:0,f:0,wet:-.1,lift:0,mo:0,bl:2+r()*3,hop:0})}));
 z=-.55;vz=0;A=.026+i*.007;shotT=0;used.clear();near=0;place(0);cam(1)}
const width=()=>Math.max(...men.map(m=>Math.abs(m.ox)))*2+.56;
function place(dt){const walk=vz>.01;for(const m of men){const d=bedAt(z+m.oz),fa=ss(.15,.75,z*SLOPE),sw=Math.sin(stepN*Math.PI+m.ph*.25);
  m.z=z+m.oz;m.x=m.ox;const ex=CREF-m.M.chin+m.jit+SLOPE*m.oz;m.y=-d+ex*fa+(walk?Math.abs(Math.sin(stepN*Math.PI+m.ph*.25))*.012:0);
  m.roll+=(((walk?sw*.016:0)+Math.sin(T*.7+m.ph)*.004)-m.roll)*Math.min(1,dt*9+(dt?0:1));m.lift+=((walk&&fa<1?sw*.07:0)-m.lift)*Math.min(1,dt*12+(dt?0:1));
  m.mo+=((walk?1:0)-m.mo)*Math.min(1,dt*2);const w=waveAt(m.x,m.z,T,A)-m.y;m.wet=Math.max(m.wet,w+.015)}}
function cam(dt){const S=SET[no],as=box.clientHeight/box.clientWidth,low=(118/box.clientHeight),p=ss(.1,1.15,z*SLOPE),w=width(),f0=Math.max(w+.35,3.15/as),f1=Math.max(w*1.0+.12,.95),fw=mode==='top'?Math.max(w+.2,1.5):mix(f0,f1,p),D=z+(SET[no].rows.length-1)*ROW/2-ZF;
 // 画面のどこに人を置くか。はじめは全身、さいごは顔と水面
 const H=fw*as,mid=mix(.86-z*SLOPE+(S.rows.length-1)*.05,.08+(S.low-.78)*.1,p),cy=Math.max(mid-H*(low/2)*.9+mix(0,.02,p),Math.max(...men.map(m=>m.y+m.H))-H*.25),q=1-Math.exp(-dt*5);const go=(k,v)=>c[k]+=(v-c[k])*(dt>=1?1:q);go('fw',fw);go('cy',cy);go('y',mix(S.top,S.low,p));c.D=D}
/* ---- 進み ---- */
function begin(){prints=[];next(0)}
function next(i){hush();setup(i);mode='play';show('top',0);show('pr',0);show('end',0);show('bot',1);show('no',1);$('bot').classList.remove('off');$('no').textContent=`${i+1}/${SET.length}枚目　${SET[i].t}`;if(!i){const e=document.createElement('div');e.textContent='全員、あごまで浸かったら、撮る。';$('no').appendChild(e)}$('gs').textContent='';line=[];put('cam_s'+i);if(i!==1)put('hai')}
function shoot(){if(mode!=='play'||shotT<.5)return;hold=false;$('back').classList.remove('on');$('bot').classList.add('off');SND.shutter();
 for(const m of men)m.f=m.f>2&&m.f<5?3:m.f===5&&gapOf(m)<-.13?5:0;   // 写る瞬間は、全員いい笑顔
 const res=men.map(m=>{const g=gapOf(m)*100,s=g>=0?100-Math.max(0,g-.5)*3.2:100+g*13;return{m,g,s:Math.round(cl(s,0,100)),p:gl.at(c,m.x+m.roll*(m.H-.1),m.y+m.H+.03,m.z),q:gl.at(c,m.x,m.y+m.M.chin,m.z)}});
 mode='shot';freeze={t:T,res};flash=1;snap=true;later(.75,()=>develop(res))}
let jobs=[];const later=(d,f)=>jobs.push([T+d,f]);let snap=false;const raw=document.createElement('canvas');
let crop={x:0,y:0,s:1};
function grab(){const g=$('c');raw.width=g.width;raw.height=g.height;raw.getContext('2d').drawImage(g,0,0)}
function develop(res){const g=raw,W=g.width,Hh=g.height,usable=Hh*(1-118/box.clientHeight),xs=res.map(r=>r.p[0]*W),s=Math.min(W,usable,Math.max(...xs)-Math.min(...xs)+W*(res.length>4?.34:.42)*(z*SLOPE>.7?1:9));const ym=res.reduce((a,r)=>a+r.q[1],0)/res.length*Hh;const y=cl(ym-s*.56,0,usable-s),x=cl((Math.max(...xs)+Math.min(...xs)-s)/2,0,W-s);const p=$('pc').getContext('2d');p.imageSmoothingQuality='high';p.drawImage(g,x,y,s,s,0,0,720,720);
 p.font='700 30px "Courier New",monospace';p.fillStyle='#ff9a3c';p.shadowColor='#ff5a1e';p.shadowBlur=8;const d=new Date;p.textAlign='right';p.fillText(`'${String(d.getFullYear()).slice(2)} ${d.getMonth()+1} ${d.getDate()}`,696,694);p.shadowBlur=0;
 const sc=Math.round(res.reduce((a,r)=>a+r.s,0)/res.length),cp=document.createElement('canvas');cp.width=cp.height=360;cp.getContext('2d').drawImage($('pc'),0,0,360,360);prints.push({sc,cp,res});
 hush();mode='print';$('gs').textContent='';show('bot',0);show('no',0);show('pr',1);$('pt').textContent=SET[no].t;$('ps').textContent=sc+'点';$('pg').textContent='';$('nx').textContent=no<SET.length-1?'次の方':'仕上がりを見る';
 const tg=$('tags');tg.textContent='';for(const r of res){const e=document.createElement('div'),cm=r.g;e.className='tag'+(cm<-4?' x':r.s>=90?' g':'');const ok=Math.abs(cm)<.95;e.textContent=cm<-20?'いません':cm<-4?(res.length>4?'水中':'口が水の中'):ok?(res.length>4?'○':'ちょうど'):cm>=60?'陸です':res.length>4?cm.toFixed(0).replace('-','−')+'cm':cm>0?`あと${cm.toFixed(0)}cm`:`${(-cm).toFixed(0)}cm沈みすぎ`;if(res.length>4)e.classList.add('s');e.style.left=cl((r.p[0]*W-x)/s*100,8,92)+'%';e.style.top=cl((r.q[1]*Hh-y)/s*100+(res.length>4?1:2.5),1,92)+'%';tg.appendChild(e)}
 line=[];const un=res.filter(r=>r.g<-4).length;put(pick([un*2>=res.length||sc<30&&un?'cam_o':sc>=75?'cam_r':un?'cam_o':'cam_m']));const a=pick(res.map(r=>r.m.n+'_a'));put(a)}
function finish(){hush();mode='end';show('pr',0);show('end',1);const sh=$('sheet');sh.textContent='';let t=0;for(const p of prints){const d=document.createElement('div');d.appendChild(p.cp);d.append(p.sc+'点');sh.appendChild(d);t+=p.sc}
 $('es').innerHTML=t+'<small>点 / 500点</small>';$('ep').textContent='';line=[];put('cam_e0');put('cam_e1')}
function tick(dt){T+=dt;for(const j of jobs.slice())if(T>=j[0]){jobs.splice(jobs.indexOf(j),1);j[1]()}
 if(mode==='play'){shotT+=dt;A=Math.min(.085,A+dt*.0011);const g=meanGap(),v=hold?(g>.3?.62:g>.12?.36:.2):0;vz+=(v-vz)*Math.min(1,dt*(hold?5:11));const pulse=.55+.9*Math.sin((stepN%1)*Math.PI)**2;const s0=Math.floor(stepN);stepN+=vz>.02?dt*(vz>.5?1.75:1.35):0;z+=vz*pulse*dt;if(Math.floor(stepN)>s0)SND.step(Math.max(0,bedAt(z)));
  if(z*SLOPE>2.15){z=2.15/SLOPE;if(meanGap()<-.3&&!near){near=1;later(1.2,shoot)}}place(dt)}
 else if(mode==='top'){z=1.37/SLOPE;place(dt)}
 if(mode!=='shot'&&mode!=='print'&&mode!=='end')cam(dt);
 if(now&&T>now.end)hush();
 if(T>=busy&&!now&&mode!=='shot'){if(line.length){const[k,f]=line.shift();speak(k,f)}else if(mode==='play')chatter()}
 // 顔
 if(mode==='play'||mode==='top')for(const m of men){const g=gapOf(m),up=g<.13;m.bl-=dt;if(m.bl<-.12)m.bl=2+Math.random()*4;let f=up?3:0;const talk=now&&(now.m===m||now.who==='hai');if(g<-.13||m.bl<0)f=5;if(talk){const l=SND.level(now.k,T-now.t);f=up?(l>.25?4:3):l>.5?2:l>.16?1:0}m.f=f}
 SND.under(mode==='play'&&now&&now.m?gapOf(now.m)<-.035:mode==='play'&&men.some(m=>gapOf(m)<-.035),!!(now&&now.m));if(mode==='play')SND.swell(.5+waveAt(0,z,T,A)/A*.5);
 flash=Math.max(0,flash-dt*3.2);
 if(mode!=='print'&&mode!=='end'){if(snap||!window.__g.skip)gl.draw({c,men,t:freeze&&mode==='shot'?freeze.t:T,A,flash:snap?0:flash});if(snap){snap=false;grab()}}
 // ふきだし
 if(now&&now.e){const m=now.m,W=box.clientWidth,H=box.clientHeight,[x,y]=gl.at(c,m.x,m.y+m.H+.06,m.z),px=x*W,bx=cl(px-now.w/2,8,W-now.w-8),by=cl(y*H-now.h-12,62,H-250);now.e.style.transform=`translate(${bx}px,${by}px)`;now.e.style.setProperty('--tip',cl(px-bx,16,now.w-16)+'px');now.e.classList.toggle('wet',gapOf(m)<-.035)}
 focus()}
/* カメラの顔の枠。口が水に入ると、顔とみなされなくなって消える */
const af=$('af'),ax=af.getContext('2d');
function focus(){const W=box.clientWidth,H=box.clientHeight,d=Math.min(2,devicePixelRatio||1);if(af.width!==W*d||af.height!==H*d){af.width=W*d;af.height=H*d}ax.setTransform(d,0,0,d,0,0);ax.clearRect(0,0,W,H);if(mode!=='play')return;
 const k=W/c.fw*c.D;for(const m of men){const g=gapOf(m);if(g<-.045)continue;const dd=m.z-c.z,[x,y]=gl.at(c,m.x+m.roll*m.H,m.y+m.M.chin+.095,m.z),s=.125*k/dd,X=x*W,Y=y*H,l=s*.45;ax.strokeStyle=Math.abs(g)<.012?'#ffd23c':'#fff';ax.lineWidth=Math.abs(g)<.012?3:1.6;ax.globalAlpha=Math.abs(g)<.012?1:.75;ax.beginPath();for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){ax.moveTo(X+i*s,Y+j*s-j*l);ax.lineTo(X+i*s,Y+j*s);ax.lineTo(X+i*s-i*l,Y+j*s)}ax.stroke()}ax.globalAlpha=1}
/* ---- 操作 ---- */
const size=()=>{gl.size(box.clientWidth,box.clientHeight,Math.min(2,devicePixelRatio||1));if(men.length&&mode!=='shot')cam(1)};addEventListener('resize',size);
const down=e=>{if(mode!=='play')return;e&&e.preventDefault();SND.unlock();hold=true;$('back').classList.add('on')},up=()=>{hold=false;$('back').classList.remove('on')};
$('back').addEventListener('pointerdown',down);for(const k of['pointerup','pointercancel','blur'])addEventListener(k,up);
$('shot').addEventListener('pointerdown',e=>{e.preventDefault();SND.unlock();shoot()});
addEventListener('keydown',e=>{if(mode!=='play'||e.repeat)return;if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();down()}if(e.code==='Enter'){e.preventDefault();shoot()}});addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='ArrowUp')up()});
addEventListener('contextmenu',e=>e.preventDefault());
$('go').onclick=$('ag').onclick=()=>{SND.unlock();begin()};$('nx').onclick=()=>{if(mode!=='print')return;no<SET.length-1?next(no+1):finish()};
$('mute').onclick=()=>{const m=$('mute').getAttribute('aria-pressed')!=='true';$('mute').setAttribute('aria-pressed',m);$('mute').textContent=m?'音を出す':'音を消す';SND.mute(m)};
document.addEventListener('visibilitychange',()=>{up();SND.pause(document.hidden)});
window.__g={tick,down,up,shoot,begin,next,setup,gl,c,gap:meanGap,auto:true,log:SND.log,get men(){return men},get mode(){return mode},get T(){return T},prints:()=>prints.map(p=>p.sc),setZ(v){z=v;place(0);cam(1)},get z(){return z}};
setup(3);z=1.37/SLOPE;mode='top';
gl.load().then(()=>{size();let p=0;(function loop(t){const d=t-p;p=t;if(window.__g.auto){tick(Math.min(.05,d/1000||.016));gl.pace(d)}requestAnimationFrame(loop)})(0);window.__g.ready=true}).catch(()=>{$('top').querySelector('p').textContent='絵を読みこめませんでした。もう一度開いてください。'});
})();
