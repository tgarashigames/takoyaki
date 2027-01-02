// むずかしさを確かめる。両手（または片手）で引く人を、反応の遅さと、ねらうたるみのちがいで遊ばせて、長さと時間の真ん中を見る
const R=require('../sim.js');
function run(o){const s=R.make(),dt=1/60;s.pull(.01);let next=3+Math.random()*3,ph=0,hist=[];
 while(!s.over&&s.t<400){hist.push([s.slack,s.feed,s.ten]);const h=hist[Math.max(0,hist.length-1-Math.round(o.lag/dt))];
  if(s.t>next){if(Math.random()<.7)s.stop(.9+Math.random()*1.2);else s.burst(1.4);next=s.t+4+Math.random()*4}
  // 引く速さ：見えているたるみを、ねらいに近づける。掃くように動かすので、半分の時間は指を戻している
  const want=Math.max(0,h[1]+(h[0]-o.aim)*o.k)*(h[2]>.25?.0:1);ph+=dt*(1.6+want*.03);const sw=ph%1<.55;if(sw)s.pull(Math.min(o.max,want/.55)*(1+.25*(Math.random()-.5))*dt);s.step(dt)}
 return s}
for(const[n,o]of Object.entries({'はじめて':{lag:.42,aim:10,k:1.6,max:40},'ふつう':{lag:.3,aim:12,k:1.6,max:52},'うまい':{lag:.22,aim:14,k:1.8,max:70},'神':{lag:.16,aim:15,k:2,max:95},'ずっと全力':{lag:.3,aim:0,k:30,max:45},'引かない':{lag:.3,aim:99,k:1,max:0}})){
 const a=Array.from({length:150},()=>run(o)),q=(f,p)=>a.map(f).sort((x,y)=>x-y)[a.length*p|0];console.log(n,'長さm',[.1,.5,.9].map(p=>(q(s=>s.len,p)/100).toFixed(1)).join(' / '),'秒',q(s=>s.t,.5).toFixed(0),'切れた',a.filter(s=>s.over==='tear').length,'詰まった',a.filter(s=>s.over==='jam').length)}
