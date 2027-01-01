// むずかしさを確かめる。上手さのちがう人に遊ばせる。early: 明かりの何秒前に動かし始めるか、sd: 角度のずれ、late: 1本にかかる秒数
const H=require('../sim.js');
const hist={},seen={};
function run(b){const s=H.make(Math.random,hist);s.start();let plan=null;while(s.ph!=='end'){const L=s.limbs();
 if(s.ph==='come'||s.ph==='stop'){const e=s.eta()+(s.noise??=(Math.random()-.5)*b.read);
  if(!plan&&e<b.early+b.each*L.length)plan={q:[...L],t:0};
  if(plan){plan.t+=.02;const l=plan.q[0];if(l){if(!s.held[l])s.grab(l)||(plan.t=0);s.drag(l,1+b.over+(plan.er??=(Math.random()+Math.random()-1)*b.sd));if(plan.t>b.each){s.drop(l);plan.q.shift();plan.t=0;plan.er=undefined}}else if(!b.once&&s.eta()>.75){plan=null}}}
 else{plan=null;s.noise=undefined}
 s.step(.02);for(const e of s.ev)if(e[0]==='come')seen[e[1]]=(seen[e[1]]||0)+1;s.ev.length=0}return s}
const B={'うまい':{early:.35,each:.45,sd:.04,over:.01,read:.15},'ふつう':{early:.9,each:.7,sd:.12,over:.02,read:.5},'はじめて':{early:1.6,each:1,sd:.22,over:0,read:1,once:1},'はなし忘れ':{early:.5,each:5,sd:.1,over:0,read:.3},'さわらない':{early:-9,each:1,sd:0,over:0,read:0}};
for(const k in B){const r=[...Array(300)].map(()=>run(B[k])),a=r.map(s=>s.score).sort((x,y)=>x-y),q=p=>a[a.length*p|0];console.log(k,'点 下',q(.1),'中',q(.5),'上',q(.9),H.rank(q(.5)),'0点',(r.reduce((p,s)=>p+s.res.filter(x=>!x.pt).length,0)/300).toFixed(1),'不合格',(r.reduce((p,s)=>p+s.res.filter(x=>!x.ok).length,0)/300).toFixed(1),'指のこり',(r.reduce((p,s)=>p+s.res.filter(x=>x.hand).length,0)/300).toFixed(1),'秒',(r.reduce((p,s)=>p+s.t,0)/300).toFixed(0))}

console.log(Object.keys(H.PAT).length,'種類',JSON.stringify(seen));
