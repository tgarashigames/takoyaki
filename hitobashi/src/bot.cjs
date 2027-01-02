// むずかしさを確かめる。下ろし方のちがう人に遊ばせて、点の真ん中を見る
// a=はじめの速さ b=足を止めにかかる高さ n=その見まちがいの幅 e=最後の速さ r=反応の遅れ w=くしゃみが終わるまで待つか
const S=require('../sim.js');
const run=({a,b,n,e,r,w})=>{const s=S.make();let T=0,ph=Math.random()*6,hb=b,last=-1;while(!s.over&&T<200){const am=.02,om=2.3,y=am*Math.sin(T*om+ph),v=am*om*Math.cos(T*om+ph);if(s.i!==last){last=s.i;ph=Math.random()*6;hb=b+n*(Math.random()+Math.random()-1)}
 if(s.st==='aim'&&s.t>r&&!(w&&s.sn.includes(s.i)&&s.t<1.75))s.drag(s.want-(s.want-y-s.bump>hb?a:e)/60);s.step(1/60,y,v);T+=1/60;s.ev.length=0}return[s.avg(),s.fallen,T]};
const H={'どすどす':{a:1.6,b:0,n:0,e:1.6,r:.1},'ずっと同じ速さ':{a:.3,b:0,n:0,e:.3,r:.3},'前に勝てた、ゆっくり':{a:.25,b:.09,n:0,e:.06,r:.35},'のろのろ':{a:.12,b:0,n:0,e:.1,r:.3},'はじめての人':{a:.5,b:.10,n:.07,e:.16,r:.4},'慣れた人':{a:.8,b:.07,n:.035,e:.10,r:.28,w:1},'うまい人':{a:1.1,b:.055,n:.015,e:.075,r:.2,w:1}};
for(const k in H){const q=[...Array(300)].map(()=>run(H[k])),x=q.map(z=>z[0]).sort((p,c)=>p-c),m=i=>(q.reduce((p,z)=>p+z[i],0)/300).toFixed(1);console.log(k,'真ん中',x[150].toFixed(1),'良い1割',x[270].toFixed(1),'落ちた',m(1),'秒',m(2))}
