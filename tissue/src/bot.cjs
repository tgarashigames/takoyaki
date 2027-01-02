// むずかしさを確かめる。引く速さと、止めかたのちがう人に遊ばせて、きれいに取れる割合を見る
const{SIM}=require('../sim.js'),W=require('../people.js').PEOPLE;
const run=(speed,look,react,ease)=>{let ok=0,two=0,sink=0,n=0;for(let i=0;i<10;i++){const S=SIM.make(1.8,W[i],W[(i+1)%10],SIM.slow(i));S.hold=true;let stop=null,t=0,near=false;while(t<20){t+=1/60;if(S.e>-.3)near=true;
  if(stop===null&&S.e>=look)stop=t+react*(.8+Math.random()*.4);if(stop!==null&&t>=stop)break;S.q+=(near?ease:speed)*(.9+Math.random()*.2)/60;S.step(1/60)}
  S.hold=false;for(let k=0;k<40;k++)S.step(1/60);const j=SIM.judge(S.e);n++;if(j==='two')two++;if(j==='sink')sink++;if(j==='just'||j==='good')ok++}return[ok/n,two/n,sink/n]};
for(const[k,a]of Object.entries({'せっかち':[2.2,-.1,.25,1.2],'すこし速い':[1.8,-.08,.25,.75],'ふつう':[1.5,-.06,.22,.5],'緑を見てから離す':[1.5,-.035,.25,.3],'とてもていねい':[1,-.035,.25,.15],'引きっぱなし':[2,9,0,2]})){const r=[...Array(200)].map(()=>run(...a)),m=i=>r.reduce((p,x)=>p+x[i],0)/r.length;console.log(k,'きれい',m(0).toFixed(2),'二人',m(1).toFixed(2),'戻り',m(2).toFixed(2))}
