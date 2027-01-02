// むずかしさを確かめる。押すタイミングのばらつき（秒）がちがう人に遊ばせる
const S=require('../sim.js'),G=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());
const run=(sd,bias,miss)=>{const s=S.make();let at=null,last=-1;while(!s.over&&s.i<600){if(s.i!==last){last=s.i;at=Math.random()<miss?1e9:s.tb+bias+G()*sd*(s.sn?1.3:1)}if(sd<0?s.u()>.35:s.T>=at)s.tap();s.step(1/120);s.ev.length=0}return[s.total,s.i,s.T]};
for(const[k,...a]of[['連打',-1,0,0],['はじめての人',.095,.02,.02],['慣れた人',.06,.01,.01],['うまい人',.042,0,.004],['音ゲーの人',.028,0,.001]]){const q=[...Array(400)].map(()=>run(...a)),m=(i,f=.5)=>q.map(z=>z[i]).sort((p,c)=>p-c)[Math.floor(400*f)];console.log(k,'点',m(0),'歩',m(1),'(少ない2割',m(1,.2),'多い1割',m(1,.9)+')','秒',m(2).toFixed(0))}
