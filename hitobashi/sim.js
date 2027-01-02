/* 「この橋は人でできています」の決まり（絵も音も持たない）
   自分の足の影が、次の人の足あとに重なった瞬間に押すと、そっと乗れる。早くても遅くても苦情。
   苦情が3件で終わり。歩くほど、次の人までの間が短くなる。
   くしゃみの出る人は、影がいつもより速く来る。間に合えば、くしゃみが止まっておまけがつく。
   ソフトタッチが8人つづくと、苦情が1件、取り下げになる */
(function(root){
'use strict';
const REN=8;
const gap=i=>.42+.95*Math.exp(-i/32); // 次に乗るまでの秒
const win=i=>{const k=Math.min(1,i/50);return[.09-.04*k,Math.max(.055,Math.min(.19-.0015*i,.28*gap(i)))]}; // [ソフトタッチ, ここをこえたら苦情]（前後の秒）
function make(rnd){
 rnd=rnd||Math.random;
 const s={i:0,T:0,t0:0,tb:2.6,total:0,kujo:0,fallen:0,soft:0,ren:0,best:0,sn:false,ev:[],over:false,ban:-1,pause:false,auto:0};let lastS=0;
 const next=(ok,base)=>{s.i++;if(s.kujo>=3){s.over=true;s.ev.push(['end']);return}
  s.sn=s.i!==s.ban&&(s.i===6||(s.i>6&&s.i-lastS>3&&rnd()<.13));if(s.sn)lastS=s.i;s.t0=s.T;s.tb=base+gap(s.i)*(s.sn?.62:1)+(ok?0:.55);if(s.sn)s.ev.push(['mae',s.i])};
 const miss=(r,d)=>{s.kujo++;s.ren=0;if(r==='oso'&&s.i>0){s.fallen++;s.ev.push(['fall',s.i-1])}s.ev.push(['land',s.i,0,r,d,s.sn]);next(false,s.T)};
 s.u=()=>(s.T-s.t0)/(s.tb-s.t0);                          // 0=足を上げた 1=ぴったり
 s.tap=()=>{if(s.over||s.pause||s.u()<.3)return false;const d=s.T-s.tb,w=win(s.i),a=Math.abs(d);if(a>w[1]){miss(d<0?'haya':'oso',d);return true}
  const q=a<=w[0];let pt=(q?100:40)+(s.sn?50:0);if(q){s.soft++;s.ren++;s.best=Math.max(s.best,s.ren)}else s.ren=0;s.total+=pt+10;s.ev.push(['land',s.i,pt,q?'q':'s',d,s.sn]);
  if(q&&s.ren%REN===0&&s.kujo>0){s.kujo--;s.ev.push(['tori'])}next(true,s.tb);return true};
 s.step=dt=>{if(s.over||s.pause)return;s.T+=dt;if(s.auto&&s.T>=s.tb){s.auto--;s.total+=10;s.i++;s.t0=s.T;s.tb=s.T+(s.auto?.3:gap(s.i)+.9);s.sn=false;s.ev.push(['hodou',s.i-1]);return}if(s.T-s.tb>win(s.i)[1])miss('oso',s.T-s.tb)};
 return s}
root.HITO={make,gap,win,REN};if(typeof module!=='undefined')module.exports=root.HITO;
})(typeof window!=='undefined'?window:globalThis);
