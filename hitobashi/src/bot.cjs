// むずかしさを確かめる。下ろし方のちがう人に遊ばせて、点の真ん中を見る
const S=require('../sim.js');
const run=(spd,end,wait)=>{const s=S.make();let T=0;while(!s.over&&T<300){const y=.016*Math.sin(T*1.7),v=.016*1.7*Math.cos(T*1.7);if(s.st==='aim'&&s.t>wait){const sp=s.h-y>.09?spd:end;s.drag(s.want-sp/60)}s.step(1/60,y,v);T+=1/60;s.ev.length=0}return[s.avg(),s.fallen,T]};
for(const [n,a,b,w] of[['どすどす',1.5,1.5,.1],['ふつうに指を下ろす',.5,.5,.3],['最後だけゆっくり',.35,.12,.3],['ていねい',.25,.06,.4],['おそすぎ',.06,.04,.8],['何もしない',0,0,0]]){const r=[...Array(60)].map(()=>run(a,b,w)),m=i=>r.reduce((p,x)=>p+x[i],0)/60;console.log(n,'点',m(0).toFixed(1),'落ちた',m(1).toFixed(1),'秒',m(2).toFixed(0))}
