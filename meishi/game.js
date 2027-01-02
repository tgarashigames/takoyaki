/* 進み方。決まりは sim.js、中身は data.js、絵は gl.js、音は snd.js */
(()=>{'use strict';
const M=MDATA,$=i=>document.getElementById(i),box=$('box'),gl=GL.make($('c'),M),show=(i,v)=>$(i).classList.toggle('hide',!v),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},PI=Math.PI,rnd=Math.random;
const A=[0];M.STAGES.forEach((s,i)=>A[i+1]=A[i]+s.H);const SWAPM=2.2;   // 相手が替わる間に沈む長さ
const store={get(k,d){try{return JSON.parse(localStorage.getItem('meishi-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('meishi-'+k,JSON.stringify(v))}catch(e){}}};
let T=0,mode='load',g=null,jobs=[],line=[],busy=0,now=null,heard=store.get('heard',{}),seen=store.get('seen',0),first=0;
let S=3,Sbase=3,op=null,gone=[],roll=0,r0=0,r1=0,met=0,mates=[],drag=0,ptr=null,px=0,py=0,Vd=0,shake=0,moved=0,evs=[],acts=[],used={},recent=[],passers=[],peek=null,print=null,liftT=null,liftWho=null,one=0,steam=0,title='',callT=0,waitLoad=0,nearT=0,tk=0,amb=0;
const later=(d,f)=>jobs.push([T+d,f]);
/* ---- 読みこみ ---- */
const need=i=>{const s=M.STAGES[i];return Promise.all([gl.loadStrip(i),gl.load(s.opp),SND.load(s.opp)].filter(Boolean)).then(()=>{ok[i]=1})},ok={};
let chain=null;function more(from){if(chain)return;chain=(async()=>{for(const i of[...M.STAGES.keys()].filter(i=>i>=from).concat([...M.STAGES.keys()].filter(i=>i<from))){await need(i).catch(()=>{});if(i===from+1)for(const p of['hishi','momo'])await Promise.all([gl.load(p),SND.load(p)]).catch(()=>{})}for(const p of['houso','kiroku','nitto'])await Promise.all([p==='houso'?0:gl.load(p),SND.load(p)]).catch(()=>{})})()}
const has=id=>gl.cast[id]&&gl.cast[id].ok;
/* ---- 声。1人が言い終わるまで、次の人は待つ。途中で切らない。聞いていないせりふから出す ---- */
function pick(id,k){const a=Object.keys(VOICE[id]||{}).filter(x=>x.replace(/\d+$/,'')===k);if(!a.length)return null;const h=x=>heard[id+x]||0,un=a.filter(x=>!h(x)),p=un.length?un:a.sort((x,y)=>h(x)-h(y)).slice(0,Math.max(1,a.length>>1)),x=p[rnd()*p.length|0];heard[id+x]=heard.n=(heard.n||0)+1;store.set('heard',heard);return x}
const talk=(id,k,o={})=>{if(o.soft&&(line.length||T<busy+.2))return false;line.push([id,k,o,T]);return true};
function voice(){if(now&&T>=now.end+.3&&!line.length){now=null;show('cap',0)}if(T<busy||!line.length)return;while(line.length&&T-line[0][3]>(line[0][2].wait||2.4))line.shift();if(!line.length)return;const[id,k,o]=line.shift(),x=pick(id,k);if(!x)return;const v=VOICE[id][x];SND.say(id,x,{far:o.far});busy=T+v[1]+.12;now={id,t:T,end:T+v[1],m:v[3]};const c=$('cap');c.className=id==='me'?'me':o.far?'far':'';const n=M.PEOPLE[id].card[2];c.firstChild.textContent=id==='me'?'あなた':id==='hishi'?'上司':id==='houso'?'放送':id==='momo'||id==='kiroku'?'通りすがり':n.split(' ')[0];c.lastChild.textContent=v[2]}
const lip=id=>{if(!now||now.id!==id||T>=now.end)return 0;const i=(T-now.t)*20;return cl(mix(+now.m[i|0]||0,+now.m[(i|0)+1]||0,i%1)/5)};
/* ---- 深さ ---- */
function depth(l,u,k){const d=MEI.depth(l,u,k),km=x=>(x<1e5?(x/1e3).toFixed(1):Math.round(x/1e3).toLocaleString());if(l===0)return['床から',Math.max(0,-d*100).toFixed(0),'cm'];if(l===1)return['床下',(d*100).toFixed(0),'cm'];if(l<7)return d<1000?['地下',d<100?d.toFixed(1):d.toFixed(0),'m']:['地下',km(d),'km'];
 if(l===7)return d<6371e3?['地下',km(d),'km']:['裏側まで',km(12742e3-d),'km'];if(l===8)return d<1000?['裏側の空',d<100?d.toFixed(1):d.toFixed(0),'m']:['裏側の空',km(d),'km'];
 const e=d/1000;return e<1e4?['裏側の空',Math.round(e).toLocaleString(),'km']:e<1e8?['地球から',(e/1e4).toFixed(e<1e6?1:0),'万km']:e<9.46e12?['地球から',(e/1e8).toFixed(e<1e10?1:0),'億km']:['地球から',(e/9.46e12).toFixed(1),'光年']}
const html=([a,b,c])=>`<i>${a}</i>${b}<small>${c}</small>`;
const fit=()=>{const r=box.getBoundingClientRect();gl.size(Math.round(r.width),Math.round(r.height),Math.min(2,window.devicePixelRatio||1));box._h=r.height;box._w=r.width};
function opCard(){const c=M.PEOPLE[op.id].card,t=c[1]+title,o=$('opc');o.children[0].textContent=c[0];o.children[1].textContent=t;o.children[2].textContent=c[2];o.classList.toggle('long',t.length>13);gl.cards[1].set([c[0],t,c[2]],op.len)}
function lives(){[...$('liv').children].forEach((e,i)=>e.classList.toggle('x',i>=g.lives))}
function call(t,c='',d=1){const e=$('call');e.firstChild.textContent=t;e.className='';void e.offsetWidth;e.className='in '+c;callT=T+d}
/* ---- 相手が替わる ---- */
function mate(l,k){if(l<9)return M.STAGES[l].opp;if(k<2)return['parka','nitto'][k];const a=M.STAGES.map(s=>s.opp).concat('nitto').filter(i=>has(i)&&!mates.slice(-3).includes(i));return a[rnd()*a.length|0]||'parka'}
function come(l){const id=mate(l,g.k),flip=l===8||(l===9&&g.k%3===0);op={id,flip,y:-9,calm:1,len:1,again:l===9&&g.k>1};title='';mates.push(id);if(op.again&&rnd()<.6)addTitle(1+(rnd()*3|0),1);opCard();$('opc').className='in';void $('opc').offsetWidth;later(.75,()=>{$('opc').className='';opCard();SND.paper(.6)});
 r0=roll;r1=l<7?0:l===7?0:l===8?PI:PI*(1+g.k);evs=plan(l);tk=0;one=0;print=null}
function leave(){if(!op)return;gone.push({id:op.id,flip:op.flip,S0:S,t:0,x:.52,z:0});$('opc').className='out'}
/* ---- 途中で起きること ---- */
function plan(l){if(l===0)return[];const n=l===9?1+(rnd()<.6):2+(rnd()<.5),r=[];for(let i=0;i<n;i++)r.push((i+.45+rnd()*.4)/(n+.25));return r}
function addTitle(n,quiet){const a=M.EVENTS.find(e=>e.type==='title').add;for(let i=0;i<n;i++)later(quiet?0:i*.8,()=>{if(!op)return;let w;for(let t=0;t<9;t++){w=a[rnd()*a.length|0];if(!title.includes(w))break}title+=(title&&!/^[（兼]/.test(w)?'':'')+w;op.len=Math.min(1.75,op.len+.16);opCard();SND.paper(.9)})}
const RUN={
 pass(e){const who=e.who[0]==='@mae'?[mates.filter(i=>i!==op.id&&has(i)&&!gone.some(x=>x.id===i)).slice(-3)[0]]:e.who;if(!who[0]||who.some(i=>!has(i)||i===op.id)||passers.length||liftT!=null)return false;const n=who.length;who.forEach((id,i)=>passers.push({id,S0:S+3.0,x:n>1?(i-(n-1)/2)*.42:0,z:-.75,a:n>1?-(i-1)*.1:.0,prop:i?0:e.prop,plank:i?null:0,side:i%2?-1:1,bow:e.line==='q'||e.line==='b',line:i?0:e.line,t:0}));return true},
 peek(e){if(!has(e.who)||peek||op.flip||Math.abs(roll)>.3)return false;peek={id:e.who,t:0,end:0,x:.02};later(.5,()=>talk(e.who,e.line));return true},
 opp(e){if(g.cfg.train)return false;if(e.act==='print'){if(line.length>1)return false;print=0;g.still=true;SND.print();talk(op.id,e.line,{soft:1});later(1.5,()=>{print=null;g.still=false;if(g.phase==='run')g.m.force('drop');SND.paper()})}else{if(op.id==='hone')return false;SND.ring();one=3.6;later(.9,()=>talk(op.id,e.line))}return true},
 title(){if(op.len>1.5)return false;addTitle(3);return true},
 chime(e){if(g.m.froze>0||g.m.tell>.2)return false;g.hold=true;SND.chime();talk(e.who,e.line,{far:1,wait:4});call('お昼休み','ok',2);later(2.3,()=>{g.hold=false;g.m.calm(.45)});return true},
 lift(e){if(passers.length||liftT!=null||e.who.some(i=>!has(i)||i===op.id))return false;liftT=0;liftWho=e.who;SND.ding();later(.35,()=>talk(e.by,e.line,{far:1}));return true}};
function event(){const l=g.layer,a=M.EVENTS.filter(e=>e.in.includes(l));const r=a.filter(e=>e.rare&&rnd()<1/e.rare);for(const e of r)if(RUN[e.type](e))return;const q=a.filter(e=>!e.rare),p=q.filter(e=>!recent.slice(-Math.min(4,q.length-1)||99).includes(e.id));if(!p.length)return;for(let t=0;t<8;t++){let w=p.map(e=>e.w/(1+3*(used[e.id]||0)**2)),x=rnd()*w.reduce((a,b)=>a+b,0),i=0;while((x-=w[i])>0&&i<p.length-1)i++;if(RUN[p[i].type](p[i])){used[p[i].id]=(used[p[i].id]||0)+1;recent.push(p[i].id);return}}}
/* ---- sim からの知らせ ---- */
function ev(n,v){
 if(n==='clear'){met++;leave();SND.take();const id=op.id;call('交換、成立','ok',.9);talk(id,'c',{wait:1.6});if(rnd()<.35)later(.1,()=>talk('me','c',{soft:1}));print=null;one=0;g.still=false}
 if(n==='start'){store.set('reach',Math.max(store.get('reach',0),g.layer))}
 if(n==='miss'){SND.miss();shake=1;print=null;g.still=false;one=0;lives();if(v==='low'){gl.fall(0);SND.flutter();call('名刺を、落としました')}else{call('相手のほうが、低い')}line=[];talk(op.id,v==='low'?'d':'w',{wait:3})}
 if(n==='again'){SND.paper();gl.reset()}
 if(n==='train'){SND.train();shake=.8}
 if(n==='over'){mode='over';SND.end();SND.fall(0,0);later(.9,result);talk('me','o',{wait:6})}}
function newGame(l){g=null;first=l;jobs=[];line=[];busy=T;now=null;show('cap',0);gone=[];passers=[];peek=null;print=null;liftT=null;one=0;mates=[];met=0;used={};recent=[];roll=l===8||l===9?PI:0;op=null;drag=0;gl.reset();g=MEI.game(rnd,ev,l);S=l===0?3:A[l];for(const id in gl.cast);come(l);op.y=0;op.fresh=1;lives()}
function start(){if(mode!=='top'&&mode!=='end')return;const l=+$('lay').value||0;SND.unlock();$('fade').style.opacity=1;const from=mode;mode='wait';$('go').disabled=true;
 const go=()=>{newGame(l);mode='play';moved=0;for(const i of['top','res','btns','call'])show(i,0);show('hud',1);$('go').disabled=false;$('fade').style.opacity=0;talk('me','n');talk(op.id,op.again?'x':'s',{wait:4});if(!seen||l>0&&0){show('hint',1);show('hand',1)}more(l)};
 const t0=Date.now();Promise.all([need(l),l>1?need(l-1):0]).then(()=>setTimeout(go,Math.max(0,260-(Date.now()-t0)))).catch(()=>{$('go').textContent='読みこめませんでした';mode=from;$('fade').style.opacity=0;$('go').disabled=false})}
function result(){mode='end';const d=depth(g.layer,g.u,g.k),tot=g.total();$('rw').textContent=g.why==='low'?'下げすぎて、名刺がなくなりました':'相手のほうが、低かったです';$('rd').innerHTML=html(d);let b=store.get('best',null);const nw=first===0&&(!b||tot>b.t);if(nw){b={t:tot,d};store.set('best',b)}
 $('rb').textContent=`${M.STAGES[g.layer].name}まで・${met}人と交換`+(first?'':nw?'　いままでで、いちばん深い':`　いちばん深い：${b.d[0]}${b.d[1]}${b.d[2]}`);$('rl').innerHTML=M.STAGES.map((s,i)=>`<li class="${i<=g.layer?'y':''}"></li>`).join('');$('go').textContent='もう一度、下げる';$('lay').value=first;show('hud',0);show('hint',0);show('hand',0);show('res',1);show('btns',1);seen=1;store.set('seen',1)}
/* ---- 指 ---- */
box.addEventListener('pointerdown',e=>{if(e.target.closest('button,select,label'))return;SND.unlock();ptr=e.pointerId;px=e.clientX;py=e.clientY;try{box.setPointerCapture(ptr)}catch(_){}});
box.addEventListener('pointermove',e=>{if(e.pointerId!==ptr)return;const dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;if(mode!=='play')return;const a=gl.at(0,1),b=gl.at(0,0),ux=(b[0]-a[0])*box._w,uy=(b[1]-a[1])*box._h,n=Math.hypot(ux,uy)||1;drag+=(dx*ux+dy*uy)/n*gl.metres()/box._h;moved+=Math.abs(dx)+Math.abs(dy)});
for(const t of['pointerup','pointercancel'])box.addEventListener(t,e=>{if(e.pointerId===ptr)ptr=null});
$('go').addEventListener('click',start);$('mute').addEventListener('click',()=>{const b=$('mute'),m=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',m);b.textContent=m?'音を出す':'音を消す';SND.mute(m)});
document.addEventListener('visibilitychange',()=>SND.pause(document.hidden));window.addEventListener('resize',fit);box.addEventListener('contextmenu',e=>e.preventDefault());
$('lay').innerHTML=M.STAGES.map((s,i)=>`<option value="${i}">${i+1}　${s.name}</option>`).join('');
/* ---- 毎コマ ---- */
let lastTell=0,lastAct='';
function step(dt){T+=dt;for(let i=0;i<jobs.length;i++)if(T>=jobs[i][0]){const f=jobs[i][1];jobs.splice(i--,1);f()}voice();shake=Math.max(0,shake-dt*2.2);if(callT&&T>callT){callT=0;show('call',0)}
 if(!g)return;const dz=dt;
 if(mode==='play'){const L0=g.layer,k0=g.k,nx=Math.min(9,g.layer+(g.phase==='run'&&g.u>.97?1:0));
  if(!ok[nx]){waitLoad=1;drag=0}else{waitLoad=0;g.step(dt,drag);drag=0;if(g.layer!==L0||g.k!==k0)come(g.layer)}
  const l=g.layer,H=M.STAGES[l].H,sp=ss(l===1&&met?.3:0,1,g.pt/MEI.SWAP);let S1;
  if(l===0)S1=3;else if(l===9)S1=null;else S1=A[l]+(g.phase==='swap'?sp*SWAPM*.9:SWAPM*.9+g.u*(H-SWAPM*.9));
  const o=S;if(S1==null)S+=dt*(g.hold?0:g.phase==='swap'?2.4:g.phase==='miss'?.2:1.35*g.rate);else S=S1;Vd+=((S-o)/dt-Vd)*Math.min(1,dt*8);
  if(l===1&&g.phase==='swap'&&met&&!op.sawn){op.sawn=1;SND.saw();for(let i=0;i<9;i++)later(i*.08,()=>gl.burst(5,(i/8-.5)*1.3,.02,'#d8c7a0',{w:.1,v:.9,up:1.1,g:5,l:.5,z:.5}));later(.78,()=>{shake=1})}
  // 相手の出入り
  if(g.phase==='swap'){const q=g.pt/MEI.SWAP;if(!op.fresh)op.y=mix(-3.6,0,ss(.22,.82,q));op.calm=1-ss(.62,1,q);if(!op.hi&&q>.35){op.hi=1;if(!op.fresh)talk(op.id,op.again?'x':'s',{wait:3.6})}roll=mix(r0,r1,ss(.1,.95,q))}else{op.y=0;op.calm=0;op.fresh=0;
   if(l===7){roll=PI*ss(.06,.97,g.u)+.2*Math.sin(T*1.25)*Math.sin(PI*g.u)}}
  if(g.phase==='run'){if(evs.length&&g.u>evs[0]){evs.shift();event()}tk+=dt;if(tk>2.6&&T>busy+.9&&!line.length){tk=0;talk(op.id,'t')}
   const m=g.m;if(m.tell>.5&&lastTell<=.5)SND.tell();lastTell=m.tell;if(g.cfg.jerk&&Math.abs((m.jo??0)-(op.jo??0))>.02)SND.clack();op.jo=m.jo;const x=g.g/g.G;if(x>0&&x<.4){nearT+=dt*(1.3+2*(1-x));if(nearT>.2){nearT=0;SND.near(1-x)}}
   amb-=dt;if(amb<0){amb=.5+rnd()*1.6;if(l===4)SND.drip();if(l===6)SND.bub();if(l===7)SND.hum();if(l===8&&g.u>.3)SND.bird();if(l===9)SND.ping()}}
  if(!seen&&moved>90&&g.time>4||g.layer>0){show('hint',0);show('hand',0)}
  SND.fall(l===0?0:cl(Math.abs(Vd)/2.6),l/9);const d=depth(l,g.u,g.k);$('dep').children[0].textContent=M.STAGES[l].name;$('dep').children[1].innerHTML=html(d)}
 if(op){const on=g.phase==='run'&&mode==='play';op.len2=(op.len2||1)+(op.len-(op.len2||1))*Math.min(1,dt*8)}
 one=Math.max(0,one-dt);if(print!=null)print=cl(print+dt/1.5);steam+=((g.layer===4&&mode!=='end'?1:0)-steam)*Math.min(1,dt*1.5);
 gone=gone.filter(o=>{o.t+=dt;o.x=mix(.52,.66,ss(0,.5,o.t));o.z=-.55*ss(0,.5,o.t);o.y=S-o.S0;o.nod=ss(.1,.4,o.t)*(1-ss(.9,1.3,o.t))*.9;return o.y<3.4&&o.t<9});
 passers=passers.filter(p=>{p.y=S-p.S0;p.t+=dt;if(p.line&&p.y>-1.9){talk(p.id,p.line,{});p.line=0}p.nod=p.bow?Math.max(0,Math.sin((p.y+1.5)*1.5))*.7:0;return p.y<3.2&&p.t<20});
 if(peek){peek.t+=dt;if(!peek.end&&peek.t>1.2&&!(now&&now.id===peek.id)&&!line.some(x=>x[0]===peek.id))peek.end=peek.t+.25;peek.y=mix(4.5,3.42,ss(0,.55,peek.t)*(1-(peek.end?ss(peek.end,peek.end+.5,peek.t):0)));if(peek.end&&peek.t>peek.end+.5)peek=null}
 if(liftT!=null){liftT+=dt;if(liftT>3.2)liftT=null}}
function frame(dt){const r=g,m=r&&r.m;let s;
 if(!r){s={S:3,roll:0,layer:0,me:{h:.82+.02*Math.sin(T*1.4)},op:has('kaisha')?{id:'kaisha',h:.95+.02*Math.sin(T*1.1+1),lip:0}:null,G:.3,band:0,ok:true,vis:1}}
 else{const miss=r.phase==='miss'||r.phase==='over',sw=r.phase==='swap',q=r.pt/MEI.SWAP,en=mode==='over'||mode==='end',p=MEI.TOP-r.p,cs=sw&&!op.fresh?Math.sin(PI*cl(q*1.05))*.75:0,x=r.g/r.G;
  s={S,roll,layer:r.layer,me:{h:p,lip:lip('me'),calm:en?.55:cs,hold:miss&&r.why==='low'&&(r.pt<MEI.MISS*.75||r.lives<=0)?0:1},op:op?{id:op.id,h:MEI.TOP-m.o,flip:op.flip,y:op.y,tell:m.tell,eye:m.eye,lip:lip(op.id),calm:Math.max(op.calm||0,en?.5:0),one:one>.1&&!sw?1:0,len:op.len2,hold:op.y<-3?0:1}:null,
   gone:gone.map(o=>({...o,lip:lip(o.id)})),pass:passers.map(o=>({...o,lip:lip(o.id)})),peek:peek&&{...peek,lip:lip(peek.id)},G:r.G,band:mode==='play'&&!miss?(sw?ss(.75,1,q):1):miss&&mode!=='end'?.5*(1-cl(r.pt)):0,ok:x>0&&x<1,vis:m.vis,steam,train:m.froze>0?.5-m.froze/.95:null,lift:liftT,liftWho,print,shake}}
 gl.draw(dt,s)}
let last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||.016);last=t;step(dt);frame(dt);requestAnimationFrame(loop)}
SND.now=()=>T;fit();gl.cards[0].set(M.PEOPLE.me.card);gl.cards[1].set(M.PEOPLE.kaisha.card);
Promise.all([need(0),gl.load('me'),SND.load('me')]).then(()=>{mode='top';const b=$('go');b.disabled=false;b.textContent='名刺を出す';more(0)}).catch(e=>{console.error(e);$('go').textContent='読みこめませんでした'});
window.__m={step,frame,st:()=>({g,op,S,roll,mode,T,met,line,now,passers,peek,gone}),start,drag:v=>{drag+=v},event:id=>{const e=M.EVENTS.find(x=>x.id===id);return RUN[e.type](e)},gl,ok};
if(!window.__noloop)requestAnimationFrame(loop);
})();
