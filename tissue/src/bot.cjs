// むずかしさを確かめる。引く速さと、止めかたのちがう人に遊ばせて、1人あたりのずれ（cm）を見る
const{SIM}=require('../sim.js'),W=require('../people.js').PEOPLE;
const run=(speed,look,react,ease)=>{let z=0,two=0,sink=0,n=0;for(let i=0;i<9;i++){const S=SIM.make(1.8,W[i],W[i+1]);S.hold=true;let stop=null,t=0,near=false;while(t<20){t+=1/60;if(S.e>-.3)near=true;
  if(stop===null&&S.e>=look)stop=t+react*(.8+Math.random()*.4);if(stop!==null&&t>=stop)break;S.q+=(near?ease:speed)*(.9+Math.random()*.2)/60;S.step(1/60)}
  S.hold=false;for(let k=0;k<40;k++)S.step(1/60);const j=SIM.judge(S.e);n++;if(j==='two')two++;if(j==='sink')sink++;z+=j==='two'||j==='sink'?SIM.PEN:Math.abs(S.e*100)}return[z/n,two/n,sink/n]};
for(const[k,a]of Object.entries({'速く引いて見てから離す':[2.2,-.1,.25,2.2],'ふつう':[1.5,-.12,.22,.7],'頭が見えたらゆっくり':[1.5,-.1,.18,.3],'とてもていねい':[1,-.05,.12,.16],'引きっぱなし':[2,9,0,2]})){const r=[...Array(200)].map(()=>run(...a)),m=i=>r.reduce((p,x)=>p+x[i],0)/r.length;console.log(k,'ずれ平均',m(0).toFixed(1),'二人',m(1).toFixed(2),'戻り',m(2).toFixed(2))}
