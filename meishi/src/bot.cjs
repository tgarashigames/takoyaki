// むずかしさと必勝法を確かめる。人の目と手のおくれ、ふらつき、肩を見て先に動くかどうかを変えて遊ばせる
const M=require('../sim.js'),N=+process.argv[2]||300,gs=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());
const DT=1/60,names=M.LAYERS.map(l=>l.id);
/* lat=見てから動くまで(秒) sd=手のふらつき(m) v=手の速さ(m/s) aim=幅のどこをねらうか read=肩で先に動く割合 eye=目も見る割合 */
const human=o=>()=>{const H=[];let n=0,pre=0,tl=0,dec=0;return g=>{const m=g.m;H.push([m.o,m.tell,m.eye,g.G,m.vis]);const k=Math.max(0,H.length-1-Math.round(o.lat/DT)),[a,t,e,G,vis]=H[k];n+=(-n*3*DT)+gs()*o.sd*Math.sqrt(6*DT);
  if(t>.55&&!tl){tl=1;dec=Math.random()<o.read?(Math.random()<o.eye?(e>.35?1:0):1):0}if(t<.2)tl=0;pre+=((tl&&dec?1:0)-pre)*Math.min(1,DT*9);
  const spin=g.cfg.spin?1.6:g.cfg.flip?1.2:1,old=H[k-1]&&vis<.35?H[k-1].hold??a:a;H[k].hold=old;const seen=old*.5+a*.5;  /* 湯気の中は、肩と頭から半分くらいわかる */
  const want=seen+G*o.aim+pre*G*.32+n*spin;let d=want-g.p;const mx=o.v*DT/spin;return Math.max(-mx,Math.min(mx,d*.35))}};
const B={
 '必勝法? 動かさない':()=>()=>0,
 '必勝法? ゆっくり下げ続ける':()=>()=>.05*DT,
 '必勝法? 一定に上げ下げ':()=>{let t=0;return()=>{t+=DT;return Math.cos(t*2)*.2*DT}},
 '必勝法? 幅の下の方に置いて鈍く追う':human({lat:.3,sd:.008,v:.25,aim:.7,read:0,eye:0}),
 'はじめて':human({lat:.33,sd:.034,v:.9,aim:.5,read:.15,eye:0}),
 'ふつう':human({lat:.27,sd:.025,v:1.3,aim:.5,read:.45,eye:.2}),
 'うまい':human({lat:.22,sd:.017,v:1.8,aim:.48,read:.8,eye:.7}),
 '神':human({lat:.18,sd:.010,v:2.4,aim:.4,read:1,eye:.97}),
 '欲ばり（すぐ下）':human({lat:.22,sd:.017,v:1.8,aim:.25,read:.8,eye:.7})};
for(const n in B){const R=[],W={high:0,low:0};for(let i=0;i<N;i++){const b=B[n](),g=M.game(Math.random,(e,v)=>{if(e==='miss')W[v]++});let t=0;while(g.phase!=='over'&&t<900){g.step(DT,b(g));t+=DT}R.push([g.total(),t])}
 const s=R.map(r=>r[0]).sort((a,b)=>a-b),q=x=>s[Math.min(N-1,x*N|0)],f=x=>x<9?names[x|0]+' '+(x%1*100|0)+'%':'宇宙 '+((x-9|0)+1)+'人目',ts=R.map(r=>r[1]).sort((a,b)=>a-b);
 console.log(n.padEnd(20),'下1割',f(q(.1)),'| 真ん中',f(q(.5)),'| 上1割',f(q(.9)),'| 時間',ts[N>>1].toFixed(0)+'秒','| 宇宙まで',(s.filter(x=>x>=9).length/N*100).toFixed(0)+'%','裏側まで',(s.filter(x=>x>=8).length/N*100).toFixed(0)+'%','| 上',W.high,'下げすぎ',W.low)}
