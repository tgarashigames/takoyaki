// むずかしさを確かめる。押す時のばらつき（秒）と、ねらい方のちがう人に遊ばせて、人数と高さの分かれ方を見る
const K=require('../sim.js'),ids=Object.keys(K.BODY).slice(1),gs=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());
function run(sd,fix){const g=K.game(i=>ids[i%ids.length],Math.random);let t=0,clock=0,sec=0;const dt=1/120;
 for(;;){for(let i=0;i<1.7/dt&&!g.over;i++){g.step(dt);sec+=dt}if(g.over)break;g.wait=true;if(g.count()===g.nextBow){g.bow();g.nextBow+=3+(Math.random()*3|0)}
  const aim=fix?-g.ct*.9:0,delay=gs()*sd;let hit=null,w=0,last=g.x;while(!g.over){g.step(dt);sec+=dt;w+=dt;const ex=g.x+g.v*Math.max(0,-delay);if(hit===null&&w>.35&&Math.sign(ex-aim)!==Math.sign(last-aim))hit=w+Math.max(0,delay);last=ex;if(hit!==null&&w>=hit){g.drop();break}}if(g.over||g.count()>300)break}
 return[g.count(),g.height(),sec]}
for(const[n,sd,f]of[['でたらめ',9,0],['はじめて',.2,0],['ふつう',.12,0],['慣れた',.08,1],['うまい',.05,1],['神',.025,1]]){const r=[...Array(300)].map(()=>run(sd,f)).sort((a,b)=>a[0]-b[0]),q=p=>r[300*p|0];console.log(n,'人数 下1割',q(.1)[0],'真ん中',q(.5)[0],'上1割',q(.9)[0],'| 高さ',q(.5)[1].toFixed(1)+'m','| 秒',q(.5)[2].toFixed(0))}
