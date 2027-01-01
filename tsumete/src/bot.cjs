// むずかしさを確かめる。上手さのちがう人に遊ばせて、長さ（cm）の真ん中と幅を見る
const T=require('../sim.js');
const run=(f)=>{const s=T.make();let w=.5,g=null;while(!s.over){if(!s.on&&s.lock<=0){if(w>0)w-=.02;else if(s.P<=.05){s.down();g=f(s)}}else if(s.on&&g(s)){s.up();w=.25}s.step(.02);s.ev.length=0}return[s.L*100,s.pops,s.push]};
const B={
 '連打（すぐはなす）':()=>s=>s.P>.2,
 '2段目ではなす':()=>s=>s.lv>=2,
 '3段目ですぐはなす':()=>{let c=.3;return s=>s.lv>=3&&(c-=.02)<0},
 '赤を見て0.15秒':()=>{let c=.15;return s=>s.lv>=3&&(c-=.02)<0},
 '限界を読む人':()=>{const g=.9+(Math.random()+Math.random()-1)*.14;return s=>s.P>g},
 '3段目から粘る':()=>{let c=.3+Math.random()*.5;return s=>s.lv>=3&&(c-=.02)<0},
 '押しっぱなし':()=>s=>false,
 '神':()=>s=>s.P>.93,
};
for(const k in B){const r=[...Array(400)].map(()=>run(B[k]));const a=r.map(x=>x[0]).sort((x,y)=>x-y),m=i=>r.reduce((p,x)=>p+x[i],0)/r.length;
 console.log(k,'真ん中',a[200].toFixed(1),'良い1割',a[40].toFixed(1),'最高',a[0].toFixed(1),'飛び出し',m(1).toFixed(1),'押した',m(2).toFixed(1))}
