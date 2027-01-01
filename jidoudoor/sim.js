/* 「自動ドアは自動です」の決まり（絵も音も持たない）
   客が 1 人ずつ歩いてくる。鼻の先とガラスのあいだ gap（メートル）が 0 になる前に open() する。近いほどよい。
   開けたときの gap がそのまま記録。ぶつかったら MISS（50cm）として数える。N 人の平均が、小さいほどよい。
   ガラスの手前 SLOW からは、時間がゆっくりになる。歩き方は人ごとにちがい、手前でためらう人、急に出る人がいる。 */
(function(root){
'use strict';
const N=6,FAR=3.1,SEE=2.3,SLOW=.55,MISS=.5,OK=.25;
/* 歩き方: v=速さ(m/s) / kind: 0 ふつう 1 手前で立ち止まってから出る 2 だんだん速くなる 3 近づくほど遅くなる */
function guest(i,o,rnd){
  const k=i===0?0:[0,1,2,3][rnd()*4|0],g={i,gap:FAR,kind:k,v:(o.v||1.15)*(.94+.12*rnd()),t:0,wait:0,at:.14+.2*rnd(),len:.25+.35*rnd(),done:'',speed:0,slow:1};
  const low=.36+.035*i;                       // あとの客ほど、ゆっくりになりにくい
  g.step=dt=>{ if(g.done)return 0;
    g.slow=g.gap<SLOW?low+(1-low)*Math.max(0,(g.gap-SLOW+.12)/.12):1; dt*=Math.min(1,g.slow); g.t+=dt;
    let v=g.v; const near=Math.max(0,1-g.gap/.6);
    if(k===1&&g.gap<=g.at&&g.wait<g.len){g.wait+=dt;v*=.04}
    else if(k===1&&g.wait>0)v*=1.15;
    else if(k===2)v*=.85+.75*near;
    else if(k===3)v*=1-.5*near;
    g.speed+=(v-g.speed)*Math.min(1,dt*14); g.gap-=g.speed*dt;
    if(g.gap<=0){g.gap=0;g.done='hit'} return dt};
  g.open=()=>{ if(g.done||g.gap>SEE)return ''; g.done=g.gap<=OK?'good':'early'; return g.done};
  return g}
const score=g=>g.done==='hit'?MISS:g.gap;
const avg=a=>a.reduce((p,x)=>p+x,0)/a.length;
const rank=m=>m<.045?1:m<.1?2:m<.22?3:4;
root.JID={N,FAR,SEE,SLOW,MISS,OK,guest,score,avg,rank};
if(typeof module!=='undefined')module.exports=root.JID;
})(typeof window!=='undefined'?window:globalThis);
