/* 「レシートのお返しです」の決まり（絵も音も持たない）。長さはぜんぶ cm。
   印刷機は feed（cm/秒）で紙を出し続ける。指で引いた分だけ、紙が手もとへ来る。
   slack ＝ 出たのに、まだ引いていない分。たまりすぎると詰まる。なくなってから、さらに引くと紙が張って（ten）、1 で切れる。
   店員が言いよどむ間は、印刷が止まる（hold）。まとめて出るときもある（rush）。だから、少したるませておくのがいちばん強い。 */
(function(root){
'use strict';
const START=12,JAM=32,STRETCH=3.6,SLIP=.75;
function make(rnd){
 rnd=rnd||Math.random;
 const s={t:0,len:0,out:START,slack:START,ten:0,feed:0,base:9,hold:0,rush:0,warn:0,over:null,on:false,pend:0,vp:0,ev:[]};
 /* 指が動いた分（cm）。下へ引いた分だけ足す */
 s.pull=d=>{if(!s.over&&d>0){s.on=true;s.pend+=d}};
 s.stop=(d)=>{s.hold=Math.max(s.hold,d)};
 s.burst=(d)=>{s.rush=Math.max(s.rush,d)};
 s.step=dt=>{
  if(s.over||!s.on)return;
  s.t+=dt;
  s.base=9+25*(1-Math.exp(-s.t/50))+Math.max(0,s.t-90)*.06;   // だんだん速くなる
  let to=s.base*(1+.10*Math.sin(s.t*1.7)+.06*Math.sin(s.t*4.1));
  if(s.hold>0){s.hold-=dt;to=0}else if(s.rush>0){s.rush-=dt;to*=1.7}
  s.feed+=(to-s.feed)*Math.min(1,dt*(to<s.feed?9:5));if(to===0&&s.feed<.15)s.feed=0;
  const f=s.feed*dt;s.out+=f;s.slack+=f;
  let p=s.pend;s.pend=0;s.vp+=(p/dt-s.vp)*Math.min(1,dt*14);
  p*=1-SLIP*s.ten;   // 張ると、指が少しすべる
  const got=Math.min(p,s.slack),ex=p-got;s.slack-=got;s.len+=got;
  s.ten+=ex/STRETCH;s.ten=Math.max(0,s.ten-dt*(.35+f/dt*.09)*(ex>0?.4:1));
  if(s.t<2.5)s.ten=Math.min(s.ten,.85);   // 引きはじめは、切れない
  if(s.ten>=1){s.ten=1;s.over='tear';s.ev.push('tear')}
  else if(s.slack>=JAM){s.over='jam';s.ev.push('jam')}
 };
 return s}
root.RSM={make,START,JAM};
if(typeof module!=='undefined')module.exports=root.RSM;
})(typeof window!=='undefined'?window:globalThis);
