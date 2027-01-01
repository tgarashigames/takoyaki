/* 「もう一歩ずつ、お詰めください」の決まり（絵も音も持たない）
   行列の長さ L（メートル）を、TIME 秒でどこまで短くできるか。
   押している間、がまん P が 0→1 へ上がる。1 に届くと、だれか1人が飛び出す。
   P が高いところほどよく詰まるので、限界の直前まで押して、はなすのがいちばん得。
   余裕のあるうちにはなすと、みんなが息を吸って、詰めた分の3割ほどが戻る。限界の近くではなすと、吸うすき間がないので戻らない。
   限界は数字では見せない。「まだいけます」の言い方（lv 1→2→3）は目安で、赤い声（3）は本当の限界よりかなり早く出ることがある。
   赤が出てから、列のふるえと、きしむ音がどこまで強くなるかを見て、もう少し粘るほど得をする。 */
(function(root){
'use strict';
const N=50,L0=25,FLOOR=.12,TIME=45,K=.36,R1=.03,R2=.33,NEAR=.9,BR=.35;
function make(rnd){
  rnd=rnd||Math.random;
  const s={N,L:L0,P:0,t:0,on:false,lv:0,lock:0,over:false,pops:0,push:0,near:0,q:.7,T:3,squeeze:0,breath:0,ev:[]};
  const tight=()=>Math.max(0,Math.min(1,Math.log(L0/s.L)/Math.log(L0/.4)));
  s.tight=tight;
  /* 息が落ち着くまでは押せない。早く押したときは、落ち着いたところで押し始める */
  s.down=()=>{ if(s.over||s.on)return false;s.want=true;if(s.lock>0||s.P>.05)return false;
    s.want=false;s.on=true;s.lv=0;if(s.breath>0){s.L=Math.min(L0,FLOOR+(s.L-FLOOR)*Math.exp(s.breath));s.breath=0}s.push++;s.q=.5+.3*rnd();s.T=(3.3-.9*tight())*(.9+.2*rnd());return true};
  s.up=()=>{ s.want=false;if(!s.on)return; s.on=false;
    if(s.P>=NEAR){s.near++;s.squeeze=.13;s.ev.push(['near'])}
    else{const b=s.L;s.breath=BR*K*Math.pow(s.P,2.6)*Math.min(1,(NEAR-s.P)/.12);s.ev.push(['rest',s.P,b])}
    s.lv=0};
  const shrink=d=>{s.L=FLOOR+(s.L-FLOOR)*Math.exp(-d)};
  s.step=dt=>{
    if(s.over)return;
    s.t+=dt; if(s.lock>0)s.lock-=dt;
    if(s.squeeze>0){const d=Math.min(s.squeeze,dt*.35);s.squeeze-=d;shrink(d)}
    if(s.breath>0&&!s.on){const d=Math.min(s.breath,dt*.6);s.breath-=d;s.L=Math.min(L0,FLOOR+(s.L-FLOOR)*Math.exp(d))} // 息を吸って、広がる
    if(s.on){
      s.P+=dt/s.T; shrink(K*2.6*Math.pow(s.P,1.6)*dt/s.T);
      const lv=s.P>=s.q?3:s.P>=R2?2:s.P>=R1?1:0;
      if(lv>s.lv){s.lv=lv;s.ev.push(['lv',lv])}
      if(s.P>=1){s.on=false;s.lv=0;s.pops++;s.lock=1.9;s.L=Math.min(L0,s.L*1.22+.02);s.ev.push(['pop'])}
    }else{s.P=Math.max(0,s.P-dt*2.6);if(s.want)s.down()}
    if(s.t>=TIME){s.over=true;s.on=false;s.ev.push(['end'])}
  };
  return s;
}
root.TSU={make,N,L0,TIME,FLOOR};
if(typeof module!=='undefined')module.exports=root.TSU;
})(typeof window!=='undefined'?window:globalThis);
