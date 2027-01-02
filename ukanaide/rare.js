/* まれに起きる演出。1回の会議に、多くて1つ。段ごとの合計が 1/4・1/100・1/1000・1/10000。
   出たことは、どこにも書かない。使う声と絵は、会議が始まる前に全部読む（読み終わっていなければ、次の会議に回す）。
   100分の1から先は、その瞬間の写真とせりふが、シェアの絵になる（G.snap） */
(function(){
'use strict';
const SETS=[[1/10000,5,['chokki','futu','anata']],[1/1000,4,['gyaku','kaisou','kai']],[1/100,3,['himo','issei','sizumu','teiden']],[1/4,2,['saka','isu','tukue','neru']]],IMG={isu:['isu','nuki'],sizumu:['ue'],chokki:['sora']};
const any=a=>a[Math.random()*a.length|0],cl=x=>x<0?0:x>1?1:x,ease=t=>t*t*(3-2*t);
const RARE=window.RARE={SETS,
 roll(r=Math.random(),last){let b=0;for(const[p,,a]of SETS){b+=p;if(r<b){const q=a.filter(e=>e!==last);return any(q.length?q:a)}}return null},
 load(id,G){const jobs=[G.SND.get(SETS.find(s=>s[2].includes(id))[1])];if(IMG[id])jobs.push(G.D.get(IMG[id]));if(id==='kaisou')G.D.big();return Promise.all(jobs)},
 /* G: s D SND say(順番, 声, 言ったとき, だれ) later quiet(しずかに) snap(声) pop uni(声たち, 名前) */
 make(id,G){const{D,SND,later}=G,fx=D.fx,s=G.s,R={id},K='x'+id,tw=[];
  /* 順番に進める。文字=声を言う（言い終わるまで待つ） 数=待つ 関数=する */
  let cut=0;const seq=(a,c=cut)=>{if(c!==cut)return;const q=a.shift();if(q==null)return;if(typeof q==='number')later(q,()=>seq(a,c));else if(typeof q==='function'){q();seq(a,c)}else G.say(-2,q,()=>later(SND.dur(q)+.12,()=>seq(a,c)))};
  const stop=()=>{cut++;G.quiet(0);G.drop()};   // 押されたら、残りのセリフはやめる
  const to=(o,k,v,d,e=ease,f)=>tw.push({o,k,a:o[k]||0,v,d,t:0,e,f});
  R.step=dt=>{for(const w of tw.slice()){w.t+=dt;const u=cl(w.t/w.d);w.o[w.k]=w.a+(w.v-w.a)*w.e(u);if(u===1){tw.splice(tw.indexOf(w),1);if(w.f)w.f()}}if(R.tick)R.tick(dt)};
  const turn={},next=(c,n)=>c+K+(turn[c]=((turn[c]??-1)+1)%n);   // 同じ人のセリフを、順番に
  const quiet=(...a)=>seq([()=>G.quiet(1),...a,()=>G.quiet(0)]);
  const force=i=>{const p=s.p[i];if(p.st==='sit'){p.st='up';p.t=0;p.v=0;p.sp=.3;G.ev(['up',i])}};
  const E={
   /* ---------- 4回に1回 */
   saka(){const i=1+(Math.random()*3|0),c='tkin'[i];fx.sak=i;let n=0;R.line=(w,cat)=>w===c&&cat!=='u'?next(c,3):null;
    R.ev=e=>{if(e[0]==='up'&&e[1]===i&&!n++){G.say(-2,next(c,3));later(2.2,()=>G.say(-2,'bxsaka0'))}};later(3.2,()=>force(i));later(17,()=>force(i));later(30,()=>force(i))},
   isu(){fx.isu=4;let n=0;R.line=(w,cat)=>w==='s'&&cat!=='u'?next('s',4):null;R.ev=e=>{if(e[1]!==4)return;if(e[0]==='up'&&!n++){G.say(-2,next('s',4));later(2.4,()=>G.say(-2,'bxisu0'))}if(e[0]==='seat')SND.thud()};later(3.2,()=>force(4));later(16,()=>force(4));later(29,()=>force(4))},
   tukue(){later(11,()=>{const up=()=>to(fx,'desk',480,5.2,t=>t*t,()=>{SND.bump();D.puff(540,436,900,40);later(1.3,()=>to(fx,'desk',0,.42,t=>t*t,()=>{SND.thud();D.puff(540,1150,1000,26);G.say(-2,'bxtukue1')}))});seq([()=>{fx.desk=0;to(fx,'desk',40,2.2,ease,up)},'yxtukue0','bxtukue0','txtukue0'])})},
   neru(){later(12,()=>quiet('bxneru0',()=>{s.hold=1;R.boss_='k'},.9,'bxneru1','txneru0','kxneru0','bxneru1',.5,()=>{s.hold=0;R.boss_=0},'bxneru2'))},
   /* ---------- 100回に1回 */
   teiden(){later(10,()=>{SND.off();fx.dark=.95;s.next=99;for(const p of s.p)if(p.st==='up')p.sp=.05;later(2.6,()=>{for(const p of s.p)if(p.st==='sit'){p.st='up';p.t=0;p.v=0;p.sp=.16+Math.random()*.05}});
    quiet('bxteiden0','hxteiden0','kxteiden0',.3,()=>{SND.on();fx.dark=.5;later(.09,()=>fx.dark=.95);later(.2,()=>fx.dark=.3);later(.28,()=>fx.dark=0);s.next=3;for(const p of s.p)if(p.st==='up')p.sp=.2+Math.random()*.16},'dxteiden0')})},
   himo(){const Z=.73;later(9,()=>quiet(()=>{SND.snap();fx.cut=1},.5,'bxhimo0',()=>to(fx,'bz',.16,3.6,t=>t,()=>{SND.bump();fx.hole=1;D.puff(540,501,150,30);R.in=1;to(fx,'bz',Z,.16)}),'txhimo0',2.4,'bxhimo1',()=>G.snap('bxhimo1'),'sxhimo0','bxhimo2'));
    R.last=['bxhimo3'];R.end0=()=>{if(!fx.cut){fx.cut=1;fx.hole=1;fx.bz=Z;R.in=1}}},
   issei(){const L=[6,7,8,9,10,11],C='hocwda';later(13,()=>quiet('bM2','bxissei0',()=>{for(const i of L){const p=s.p[i];p.st='up';p.t=0;p.free=(p.top-p.z)/3.6}},3.9,()=>{G.uni([...C].map(c=>c+'xissei0'),'下の階の全員');later(.9,()=>G.snap('hxissei0','下の階の全員'))},2.6,'bxissei1',()=>G.uni([...C].map(c=>c+'xissei1'),'下の階の全員'),1.1,()=>{for(const i of L){const p=s.p[i];p.st='down';p.v=0;p.t=0;p.free=0;p.gap=null}SND.sit(99)}));
    R.tap=i=>{if(s.p[i]&&s.p[i].free)G.note(i,'あいさつ中');return false};R.end0=()=>{for(const i of L)s.p[i].free=0}},
   sizumu(){let up=0;const u={z:3.7,X:-1.5*.52,lip:0,f:'n'},rise=()=>{up=1;to(u,'z',3.9,3.4,t=>t*t,()=>{fx.ue=null;s.p[1].cool=0})};
    R.lip=(c,v)=>{if(c==='p')u.lip=v};
    later(9,()=>{const p=s.p[1];if(p.st==='up'||p.st==='stuck'){p.st='down';p.v=0;p.t=0}p.cool=99;fx.ue=u;let hit=0;R.tick=()=>{p.cool=Math.max(p.cool,up?0:9);if(!hit&&u.z<2.2){hit=1;SND.bump();D.puff(540+u.X*D.K,463,130)}};to(u,'z',1.38,5,t=>1-(1-t)*(1-t));
     quiet(3.4,'pxsizumu0','kxsizumu0',()=>{u.f='k'},.15,()=>{u.f='n'},'pxsizumu1',()=>G.snap('pxsizumu1'),'bxsizumu0',1.4,()=>{if(!up){rise();seq(['pxsizumu2'])}})});
    R.tap=(i,x,y)=>{if(!fx.ue||up||u.z>1.5)return false;const[hx,hy]=D.pos(1,u.z);if(Math.abs(x-hx)>150*D.s()||y<hy||y>hy+480*D.s())return false;rise();stop();SND.sit(5);s.score+=100;G.note(1,'<b>+100</b>',D.ceil(1)+6);if(!G.react('pxsizumu3',13))G.say(-2,'pxsizumu3');return true}},
   /* ---------- 1000回に1回 */
   gyaku(){D.flip();const one={tf:'txgyaku0',kf:'kxgyaku0',ss:'sxgyaku0',sS:'sxgyaku0',as:'axgyaku0',aS:'axgyaku0'};R.first='bxgyaku0';R.line=(w,c)=>{const k=one[w+c];if(k){for(const q in one)if(one[q]===k)delete one[q]}return k};
    later(5,()=>force(0));later(5.2,()=>G.say(-2,R.line('t','f')||'txgyaku0'));later(8,()=>G.say(-2,'bxgyaku1'));later(11,()=>force(1));later(11.2,()=>G.say(-2,R.line('k','f')||'kxgyaku0'));
    let t=0,d=0;R.tick=dt=>{t+=dt;if(!d&&t>14&&(s.p.filter(p=>p.st==='up'&&p.z>.3||p.st==='stuck').length>3||t>30)){d=1;G.snap('bxgyaku1')}};R.last=['bxgyaku2']},
   kaisou(){R.last=['bxkaisou0'];R.tail=()=>{fx.tile=1;const t={v:0};to(t,'v',1,6.5,ease,()=>{G.uni([0,.16,.34,.55,.8,1.1].map((w,i)=>['bxkaisou1',w,i?.5*Math.pow(.62,i):1]),'全階の部長');later(.5,()=>G.snap('bxkaisou1','全階の部長'));G.done(3.4)});R.tick=()=>{fx.tile=Math.exp(Math.log(.19)*t.v)}}},
   kai(){fx.all='bucho';fx.tied='tanaka';for(const p of s.p)p.top=.891;R.first='txkai0';const M={f:[0,1],e:[0],s:[2],S:[3],g:[4],u:[1]};let n=0;
    R.line=(w,c)=>M[c]&&'bxkai'+any(M[c]);R.talk=()=>{n++;if(n%4===1)return['txkai'+[3,1,2,1,2][(n>>2)%5]];return n%4===3?['bxkai'+(5+(n>>2)%4),any([0,1,2,3,4,5,6,7,8,9,10,11])]:['bL',any([0,1,2,3,4,5,6,7,8,9,10,11])]};R.who=8;R.last=['txkai4'];
    let t=0,d=0;R.tick=dt=>{t+=dt;if(!d&&t>12&&(s.p.filter(p=>p.i<6&&(p.st==='up'&&p.z>.3||p.st==='stuck')).length>1||t>28)){d=1;G.snap('txkai1')}}},
   /* ---------- 10000回に1回 */
   chokki(){R.last=['bxchokki0'];R.tail=()=>{const[see,oy]=D.see(),k={c:0,p:[]},cF=see*1.5+64+oy,N=[...D.NM,'bucho'];fx.sky=k;fx.cut=1;to(k,'c',cF,10,ease);let t=0;
     const P=N.map((n,i)=>{const a=i===12?0:i%6-2.5,w=i<6?0:1,b=i===12;return{n,i,x0:b?540:D.CX(i),x1:b?560:540+a*165+(w?34:-30),y1:oy-cF+see*(b?.21:.3+w*.25+(i*5%6)*.022),d:3.1+(b?0:.5+(i*7%12)*.19),x:0,y:500,sc:1,rot:0,lip:0}});k.p=P.slice().reverse();
     R.lip=(c,v)=>P.forEach((p,i)=>{p.lip='tkinsyhocwdab'[i]===c?v:0});
     R.tick=dt=>{t+=dt;for(const p of P){const u=ease(cl((t-p.d)/6.4)),go=Math.max(0,t-19.5-p.i%5*.35),h=go*go;p.x=p.x0+(p.x1-p.x0)*u+(p.i===12?0:(p.x1-540)*.05*h)+Math.sin(t*.7+p.i)*7*u;p.y=430+(p.y1-430)*u-h*(p.i===12?16:9)+Math.sin(t*.9+p.i*2)*9*u;p.sc=(1-.4*u)*Math.max(0,1-go*.11);p.rot=Math.sin(t*.8+p.i*1.7)*.07*u}};
     later(7.6,()=>seq(['kxchokki0','txchokki0',()=>G.snap('bxchokki0',0,1),'cxchokki0','sxchokki0','yxchokki0','axchokki0','bxchokki1',()=>G.done(1.6)]))}},
   futu(){s.calm=1;s.t=15;R.first='bxfutu0';R.calm=1;later(4,()=>G.snap('bxfutu0'));R.tap=i=>{if(i>=0)G.react('tkinsyhocwda'[i]+'xfutu0',i);return true};R.verdict='bxfutu1'},
   anata(){later(14,()=>{const c={k:0,z:1.75};let on=0,t=0,v=0;quiet(()=>{s.hold=1;R.up=1},'bxanata0',()=>{fx.cam=c;on=1},.4,'kxanata0','txanata0','sxanata0');
     const fin=k=>{later(1,()=>{s.hold=0;R.up=0});later(.5,()=>{if(!G.react(k,12))G.say(-3,k)})};
     R.tick=dt=>{if(on===1){t+=dt;v=.05+.005*t*t;c.k+=Math.min(.34,v)*dt;if(c.k>=1){c.k=1;on=2;t=0;SND.bump();D.puff(540,40,900,60);G.note(-1,'<b>0cm</b>');G.snap('bxanata2');later(1.5,()=>{on=3;v=0});later(1.9,()=>fin('bxanata2'))}}
      else if(on===3){v+=dt*7;c.k-=v*dt;if(c.k<=0){c.k=0;on=0;fx.cam=null;SND.thud();D.puff(540,1000,10,1)}}};
     R.tap=()=>{if(on===1&&c.k>.05){const g=Math.max(.1,(1-c.k)*120),n=s.pts(g);s.score+=n;if(s.best===null||g<s.best)s.best=g;if(g<=3)s.near++;s.saves++;G.snap('bxanata0');on=3;v=0;stop();SND.sit(g);if(g<=8)SND.good();G.note(-1,`<b>${g<10?g.toFixed(1):Math.round(g)}cm</b>+${n}`);fin('bxanata1');return true}return on>0}});
    R.end0=()=>{fx.cam=null;R.up=0;s.hold=0}}};
  E[id]();return R}};
})();
