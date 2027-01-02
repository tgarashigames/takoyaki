/* 「この橋は人でできています」の決まり（絵も音も持たない）
   橋は終わらない。次の人の上に片足を下ろす。
   苦情になるのは2つだけ。画面の標識に、いまの制限をいつも出す
   ・速すぎ: 乗った瞬間の速さ（足＋おなかの動き）が、制限の速さをこえた
   ・待たせすぎ: 1人の上に、制限の秒数より長くいた（その人は橋から落ちる）
   6人ごとに、どちらか1つの制限がきびしくなる（RULE）。苦情が3件で終わり
   点: おなかの真上、ぎりぎりで足を止めているほど高い（s.g が 0→1）。近いほど早くたまる
   くしゃみの出る人は「は、は」のあと、おなかが跳ね上がる。先に乗れば止まって、おまけがつく。足を上げてよけてもいい。その間の秒は数えない
   ぎりぎりか、くしゃみ止めが4人つづくと、苦情が1件、取り下げになる */
(function(root){
'use strict';
const H0=.34,SHIFT=.72,NEAR=.075,PRE=.95,EVERY=6;
/* [制限の速さ 時速km, 1人の上にいられる秒] */
const RULE=[[3,5],[3,4],[2,4],[2,3],[1.5,3],[1.5,2],[1,2],[1,1.5],[1,1.2]],rule=i=>RULE[Math.min(RULE.length-1,i/EVERY|0)];
function make(rnd){
 rnd=rnd||Math.random;
 const s={i:0,h:H0,v:0,st:'aim',t:0,hold:0,lim:99,lv:0,g:0,km:0,gap:9,total:0,kujo:0,fallen:0,ren:0,zes:0,ev:[],want:H0,over:false};
 s.drag=h=>{s.want=Math.max(-.3,Math.min(H0,h))};          // 指で決めた足の高さ
 /* i人目がどんな人か。amp=おなかの動きの大きさ rate=呼吸の速さ */
 const W=[];let lastS=0;
 s.who=i=>{while(W.length<=i){const j=W.length,sn=j===5||(j>5&&j-lastS>2&&rnd()<Math.min(.4,.14+j/150));if(sn)lastS=j;
   W.push({sn,amp:1+Math.min(1,j/45),rate:1+Math.min(1,j/55)})}return W[i]};
 let s0=99;s.bump=0;s.bv=0;s.pre=false;
 const land=(v,forced)=>{const km=v*3.6,R=rule(s.i);let r,pt=0; // r: q=ぎりぎり s2=近い s=着地 h=速すぎ k=くしゃみに当たった fall=前の人を待たせすぎた
  if(forced)r='fall';else if(km>R[0])r=s.bv>.5?'k':'h';else r=s.g>=1?'q':s.g>=.45?'s2':'s';
  const bad=r==='h'||r==='k',tome=s.pre&&!bad&&!forced;
  if(bad)s.kujo++;else if(!forced){pt={q:100,s2:40,s:20}[r]+(tome?50:0);s.total+=pt+10}
  let tori=false;if(r==='q'||tome){if(r==='q')s.zes++;if(++s.ren>=4){s.ren=0;if(s.kujo>0){s.kujo--;tori=true}}}else s.ren=0;
  s.ev.push(['land',s.i,pt,v,r,tome,R]);if(tori)s.ev.push(['tori',s.i]);
  s.pre=false;s.i++;s.st='shift';s.t=0;s.hold=0;s.lv=0;s.g=0;s.gap=9;s.lim=rule(s.i)[1];s0=s.who(s.i).sn?.12+.5*rnd():99;s.bump=s.bv=0;
  if(s.kujo>=3){s.over=true;s.st='end';s.ev.push(['end'])}};
 s.step=(dt,ground,gv)=>{ // ground: 次の人のおなかの動き(m) gv: その速さ
  if(s.over)return;s.t+=dt;
  if(s.i>0&&s.st==='aim'){if(!s.pre&&s.bump<.03)s.hold+=dt;const k=s.hold/s.lim,lv=k>=.7?2:k>=.45?1:0;if(lv>s.lv){s.lv=lv;s.ev.push(['lv',s.i-1,lv])}
   if(k>=1){s.fallen++;s.kujo++;s.ev.push(['fall',s.i-1]);s.h=ground;land(1.1,true);return}}
  if(s.st==='shift'){if(s.t>=SHIFT){s.st='aim';s.t=0;s.h=H0;s.want=H0;s.v=0;s.ev.push(['aim',s.i])}return}
  const u=s.t-s0,b0=s.bump;s.bump=u<0?0:u<PRE?.055*Math.pow(u/PRE,1.5):u<PRE+.07?.055+.075*(u-PRE)/.07:.13*Math.exp(-(u-PRE-.07)*7);s.bv=(s.bump-b0)/Math.max(dt,1e-4);
  if(u>=0&&b0===0&&!s.pre&&u<.1){s.pre=true;s.ev.push(['mae',s.i])}if(u>=PRE&&s.pre){s.pre=false;s.ev.push(['kushami',s.i])}
  ground+=s.bump;gv+=s.bv;
  const o=s.h;s.h+=(s.want-s.h)*Math.min(1,dt*16);const v=(o-s.h)/Math.max(dt,1e-4);s.v+=(v-s.v)*Math.min(1,dt*22);
  s.gap=s.h-ground;s.km=Math.max(0,s.v+gv)*3.6;
  if(s.gap<=0){s.h=ground;land(Math.max(0,s.v+gv));return}
  if(s.gap<NEAR){const g0=s.g;s.g=Math.min(1,g0+dt*1.15*Math.pow(1-s.gap/NEAR,1.3));if(g0<.3&&s.g>=.3)s.ev.push(['near',s.i]);if(g0<1&&s.g>=1)s.ev.push(['full',s.i])}};
 return s}
root.HITO={make,rule,EVERY,H0,SHIFT,NEAR};if(typeof module!=='undefined')module.exports=root.HITO;
})(typeof window!=='undefined'?window:globalThis);
