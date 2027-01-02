// むずかしさを確かめる。遊び方のちがう人に遊ばせて、点と進んだ人数の真ん中を見る
// a=下ろす速さ gap=止めたい高さ n=その見まちがい lag=手の遅れ q=どこまでためるか nige=がまんの声が出たら乗る tu=「強めで」に応える kk=くしゃみを止める
const S=require('../sim.js'),R=()=>Math.random()+Math.random()-1;
const run=o=>{const s=S.make();let T=0,ph=Math.random()*6,last=-1,er=0,go=0,hist=[];while(!s.over&&T<900&&s.i<400){if(s.i!==last){last=s.i;ph=Math.random()*6;go=0;hist=[]}const w=s.who(s.i),am=.02*w.amp,om=1.65*w.rate,y=am*Math.sin(T*om+ph),v=am*om*Math.cos(T*om+ph);
 er+=(-er*3)/60+R()*o.n*.35;hist.push(y+s.bump);const seen=hist[Math.max(0,hist.length-1-Math.round(o.lag*60))];
 if(s.st==='aim'&&s.t>o.r){if(s.g>=o.q||(o.nige&&s.lv>=o.nige)||(o.kk&&s.pre&&s.t>o.r+.25))go=1;
  if(w.ty&&o.tu)s.drag(s.want-2/60);
  else{const tgt=go?-.1:seen+o.gap+er,d=s.want-tgt,sp=go?(s.gap>.08?o.a:o.e):o.a;s.drag(s.want-Math.max(-o.a,Math.min(sp,d*9))/60)}}
 s.step(1/60,y,v);T+=1/60;s.ev.length=0}return[s.total,s.i,T,s.fallen]};
const H={'どすどす':{a:1.8,e:1.8,gap:0,n:0,lag:.1,r:.1,q:0,nige:1},
'ゆっくり下ろすだけ':{a:.14,e:.14,gap:-.1,n:0,lag:.2,r:.3,q:2,tu:1},
'さっと、ためずに乗る':{a:.8,e:.3,gap:.03,n:.01,lag:.2,r:.3,q:0,nige:1,tu:1},
'はじめての人':{a:.5,e:.3,gap:.055,n:.035,lag:.25,r:.45,q:1,nige:2},
'慣れた人':{a:.8,e:.3,gap:.035,n:.018,lag:.18,r:.3,q:1,nige:2,tu:1,kk:1},
'うまい人':{a:1.1,e:.3,gap:.022,n:.008,lag:.12,r:.2,q:1,nige:2,tu:1,kk:1},
'欲ばり（声を聞かない）':{a:.8,e:.3,gap:.035,n:.018,lag:.18,r:.3,q:1,tu:1,kk:1}};
for(const k in H){const q=[...Array(200)].map(()=>run(H[k])),m=(i,f=.5)=>q.map(z=>z[i]).sort((p,c)=>p-c)[Math.floor(200*f)];console.log(k,'点',m(0),'(良い1割',m(0,.9)+')','人',m(1),'1人あたり',(m(0)/m(1)).toFixed(0),'秒',m(2).toFixed(0),'落ちた',m(3))}
