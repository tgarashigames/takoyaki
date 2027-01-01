// むずかしさを確かめる。上手さ（ねらう cm と、手のずれ）のちがう人に遊ばせて、点の真ん中を見る
const U=require('../sim.js');
for(const[n,aim,err,busy]of[['すぐ座らせる',90,8,.25],['ふつう',30,14,.45],['うまい',12,6,.32],['達人',5,2.5,.25],['見てるだけ',-99,0,1]]){const a=[],b=[];
 for(let r=0;r<300;r++){const s=U.make();let w=0,g=[aim,aim,aim,aim];while(!s.over){w-=.016;if(Math.random()<.004)s.w=s.w?0:1;if(!s.w&&Math.random()<.008)s.w=1;for(const p of s.p)if(w<=0&&(p.st==='up'&&p.z>.1&&s.gap(p)<g[p.i]||p.st==='stuck'&&p.t>1&&aim>0)){s.tap(p.i);w=busy;g[p.i]=Math.max(-5,aim+err*(Math.random()+Math.random()-1)*2)}s.step(.016);s.ev.length=0}a.push(s.score);b.push(s.bumps)}
 a.sort((x,y)=>x-y);console.log(n,'点',a[150],'上',a[285],'天井',(b.reduce((x,y)=>x+y)/300).toFixed(1))}
