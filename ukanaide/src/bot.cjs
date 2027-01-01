// むずかしさを確かめる。上手さ（ねらう cm、手のずれ、1回のタップにかかる秒、いちどに気を配れる人数）のちがう人に遊ばせて、点の真ん中を見る
const U=require('../sim.js');
for(const[n,aim,err,busy,eye]of[['すぐ座らせる',90,8,.3,12],['はじめて',35,16,.6,3],['ふつう',25,12,.45,4],['うまい',14,7,.34,5],['達人',9,4,.25,7],['機械',3,0,.016,12],['見てるだけ',-99,0,1,0]]){const a=[],b=[],c=[],e=[];
 for(let r=0;r<200;r++){const s=U.make();let w=0,g=s.p.map(()=>aim),hv=0;while(!s.over){w-=.016;hv-=.016;if(hv<-9)hv=2;s.w=hv>0?0:1;
  const see=s.p.filter(p=>p.st==='up'&&p.z>.1||p.st==='stuck'&&p.t>1.2).sort((x,y)=>s.gap(x)-s.gap(y)).slice(0,eye).filter(()=>Math.random()<.5||eye===12);
  for(const p of see)if(w<=0&&aim>0&&(p.st==='stuck'?eye<12&&Math.random()<.03:s.gap(p)<g[p.i])){s.tap(p.i);w=busy;g[p.i]=Math.max(-5,aim+err*(Math.random()+Math.random()-1)*2)}
  s.step(.016);s.ev.length=0}a.push(s.score);b.push(s.bumps);c.push(s.saves);e.push(s.near)}
 const m=x=>(x.reduce((p,q)=>p+q)/x.length).toFixed(1);a.sort((x,y)=>x-y);console.log(n,'点',a[100],'上',a[190],'天井',m(b),'最少',Math.min(...b),'座らせた',m(c),'3cm以内',m(e))}
