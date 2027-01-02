/* 「電球を替えるので、肩をお借りします」の決まり（絵も音も持たない）
   肩車の塔が左右に揺れる。x は、いちばん上の人が電球のひもの真下から何メートルずれているか。次の人は、後ろまで登ってきて待つ。
   drop() で乗る。ひもの真下（x≒0）で乗せるほど、揺れがおさまる。ずれて乗せると、その向きに傾いたままになり、揺れも大きくなる。
   傾いたときは、反対側で乗せると立て直せる。待たせるほど、揺れは大きくなる。|x| が FALL をこえるか、乗せた場所が MISS より外なら、くずれる。
   いちばん下の人は電話中で、ときどき相手におじぎをする（bow()）。塔ごと大きく揺れて、すこしするとおさまる。
   記録は、いちばん上の人の頭の高さ（メートル）。終わりはない。 */
(function(root){
'use strict';
const PERFECT=.04,GOOD=.1,MISS=.22,FALL=.44,STRETCH=.04,UP=.165;
/* 体の寸法（gl.js の measure() で測った値）。nk=おしりから首のつけ根 hd=おしりから頭のてっぺん */
const F=h=>({nk:.536,hd:h}),M=h=>({nk:.625,hd:h});
const BODY={kaisha:M(.925),murasaki:F(.82),momo:F(.815),parka:F(.806),beige:F(.82),musubi:M(.925),jersey:M(.928),hishi:M(.909),jii:M(.91),mensetsu:M(.908),naka:M(.899)};
const HIP0=.992,NECK0=HIP0+.625,HEAD0=HIP0+.925;   // 下の人は、厚さ10cmのマットに立つ
const dim=id=>BODY[id]||BODY.kaisha;
function game(order,rnd){
  const s=[{id:'kaisha',off:0,seat:HIP0,neck:NECK0,head:HEAD0}];
  const g={s,A:.07,c:0,At:.07,ct:0,ph:rnd()*6.28,t:0,x:0,over:false,wait:false,bows:[],nextBow:4+(rnd()*2|0),err:0,perfect:0};
  g.top=()=>s[s.length-1]; g.next=()=>order(s.length-1); g.count=()=>s.length;
  g.height=()=>g.top().head;
  const base=n=>Math.min(.27,.065+.0095*n);
  g.period=()=>Math.max(1.0,1.75-.03*(s.length-1));
  g.bow=()=>{g.bows.push({t:-.35,d:rnd()<.5?-1:1,k:Math.min(.2,.1+.005*s.length)})};
  g.step=dt=>{ if(g.over)return; g.t+=dt;
    if(g.wait)g.At+=dt*(.03+.002*s.length);
    g.A+=(g.At-g.A)*Math.min(1,dt*5); g.c+=(g.ct-g.c)*Math.min(1,dt*5);
    g.ph+=dt*6.2832/g.period()*(1+.22*Math.sin(g.t*.83)+.1*Math.sin(g.t*2.1));
    let k=0; for(const b of g.bows){b.t+=dt;if(b.t>0)k+=b.d*b.k*Math.sin(b.t*5.2)*Math.exp(-b.t*1.15)} g.bows=g.bows.filter(b=>b.t<4);
    g.x=g.c+g.A*Math.sin(g.ph)+k; g.v=(g.x-(g.px??g.x))/Math.max(dt,1e-4); g.px=g.x;
    if(Math.abs(g.x)>FALL){g.over=true;g.why='sway'} };
  /* 乗せる。戻り値: 'p' ぴったり 'g' だいたい 'o' ずれた 'x' くずれる */
  g.drop=()=>{ if(g.over||!g.wait)return ''; g.wait=false; const e=g.err=g.x,a=Math.abs(e),id=g.next(),z=g.sc||1,o=dim(id),d={nk:o.nk*z,hd:o.hd*z},t=g.top();g.sc=0;
    if(a>MISS){g.over=true;g.why='miss'; }
    const r=a>MISS?'x':a<PERFECT?'p':a<GOOD?'g':'o',seat=t.neck+UP*(z>1?1.7:1)+(r==='p'?STRETCH:0)+(g.lift||0);g.lift=0;
    s.push({id,off:e*.55,seat,neck:seat+d.nk,head:seat+d.hd,r});
    if(r==='p'){g.perfect++;g.ct*=.45;g.At=Math.max(base(s.length),g.At*.55)} else {g.ct+=e*.5;g.At=Math.max(base(s.length),g.At*.8+a*.3)}
    return r};
  return g}
root.KATA={PERFECT,GOOD,MISS,FALL,BODY,HIP0,NECK0,HEAD0,UP,game};
if(typeof module!=='undefined')module.exports=root.KATA;
})(typeof window!=='undefined'?window:globalThis);
