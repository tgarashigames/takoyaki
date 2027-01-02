// むずかしさを確かめる。見てから押すまでのばらつき（秒）と、ねらう近さのちがう人に遊ばせて、平均（cm）を見る
const J=require('../sim.js');const gs=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());
const run=(sd,aim)=>{const a=[];let h=0;for(let i=0;i<J.N;i++){const g=J.guest(i,{v:.8+Math.random()*.7},Math.random);let at=null,t=0;while(!g.done){g.step(1/120);t+=1/120;if(at===null&&g.gap/(Math.max(.1,g.speed)*g.slow)<aim)at=t+gs()*sd;if(at!==null&&t>=at)g.open()}if(g.done==='hit')h++;a.push(J.score(g))}return[J.avg(a)*100,h]};
for(const[n,sd,aim]of[['はじめて',.16,.55],['慣れた',.09,.3],['うまい',.05,.16],['神',.025,.08],['欲ばり',.09,.1]]){const r=[...Array(500)].map(()=>run(sd,aim)),s=r.map(x=>x[0]).sort((a,b)=>a-b);console.log(n,'真ん中',s[250].toFixed(1),'良い1割',s[50].toFixed(1),'ぶつけた',(r.reduce((p,x)=>p+x[1],0)/500).toFixed(2))}
