/* 「会議中は浮かないでください」の決まり（絵も音も持たない）
   12人（0-5 は上の階、6-11 は下の階）が、45秒の会議のあいだに、次々に浮く。後半は人の手では追いつかない。天井につく直前に座らせるほど、点が高い。
   hold=みんな止まる calm=だれも浮かない p.free=決まった速さで浮く人（天井に入っても点は減らない。さわれない）。この3つは、まれに起きる演出（rare.js）が使う
   z は浮いた高さ（m）。top は、その人の頭が天井につく高さ。w は部長の話の重さ: 1=軽い（よく浮く） 0=重い（止まって、すこし下がる） */
(function(root){
'use strict';
const TIME=45,TOP=[0.879,0.967,0.888,0.979,0.906,0.978,0.972,0.901,0.896,0.982,0.898,0.978],STUCK=3.4;
function make(rnd){
  rnd=rnd||Math.random;
  const s={t:0,w:1,score:0,bumps:0,saves:0,near:0,best:null,over:false,ev:[],next:.9,last:-1,
    p:TOP.map((top,i)=>({i,top,z:0,v:0,st:'sit',t:0,sp:1,cool:0}))};
  s.gap=p=>(p.top-p.z)*100;                          // 天井まで何cm
  s.pts=g=>g<=3?100:Math.max(5,Math.round(100*Math.exp(-(g-3)/22)));
  s.tap=i=>{const p=s.p[i];if(s.over||!p||p.free)return null;
    if(p.st==='up'&&p.z>.04){const g=Math.max(.1,s.gap(p)),n=s.pts(g);s.score+=n;s.saves++;if(g<=3)s.near++;if(s.best===null||g<s.best)s.best=g;p.st='down';p.v=0;p.t=0;p.gap=g;s.ev.push(['save',i,g,n]);return g}
    if(p.st==='stuck'&&p.t>.5){p.st='down';p.v=0;p.t=0;p.gap=null;s.ev.push(['pull',i]);return -1}
    return null};
  s.step=dt=>{if(s.over)return;s.t+=dt;const k=Math.min(1,s.t/TIME),w=s.hold?0:s.w;
    if(!s.hold)s.next-=dt*(.35+.65*w);
    if(s.next<=0&&!s.calm&&s.t<TIME-1.6){const c=s.p.filter(p=>p.st==='sit'&&p.cool<=0&&p.i!==s.last),d=c.length?c:s.p.filter(p=>p.st==='sit'&&p.cool<=0);
      if(d.length){const p=d[rnd()*d.length|0];p.st='up';p.t=0;p.v=0;p.sp=(.24+.40*k)*(.75+.6*rnd());s.last=p.i;s.ev.push(['up',p.i])}
      s.next=(1.25-1.1*Math.pow(k,.6))*(.5+rnd())}
    for(const p of s.p){p.t+=dt;p.cool-=dt;
      if(p.st==='up'){const go=p.sp*(.55+.9*Math.min(1,p.z/p.top))*(w?1:-.22);p.v=p.free||p.v+(go-p.v)*Math.min(1,dt*5);p.z=Math.max(0,p.z+p.v*dt);
        if(p.z>=p.top){p.z=p.top;p.st='stuck';p.t=0;if(!p.free){s.bumps++;s.score=Math.max(0,s.score-30)}s.ev.push(['bump',p.i])}}
      else if(p.st==='stuck'){if(p.t>STUCK&&!p.free){p.st='down';p.v=0;p.t=0;p.gap=null;s.ev.push(['pull',p.i])}}
      else if(p.st==='down'){p.v+=dt*9;p.z-=p.v*dt;if(p.z<=0){p.z=0;p.st='sit';p.cool=.35;p.t=0;s.ev.push(['seat',p.i])}}}
    if(s.t>=TIME){s.over=true;s.ev.push(['end'])}};
  return s}
root.UKI={make,TIME,TOP};if(typeof module!=='undefined')module.exports=root.UKI;
})(typeof window!=='undefined'?window:globalThis);
