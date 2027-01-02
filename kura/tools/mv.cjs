// 遊んでいる映像。始まりの、大人から七つの自分へもどる所。SPDぶんゆっくり動かして、1枚ずつ撮る
module.exports=async()=>{const k=K();k.hide(true);win.document.getElementById('bot').hidden=true;win.dispatchEvent(new win.Event('resize'));const S=+process.env.SPD,step=1000/15/S;const z={win:0,box:0,bell:0,key:0,oil:0,tree:0,num:0,door:0};
let n=0,stop=0,cap=0;k.dbg({era:'A',open:true,known:{...z,win:1},done:{...z,win:1},dust:1});k.S.known.box=1;k.vals('A');k.setFace(3);k.v.box=0;k.unlock();
const t0=Date.now();let next=t0;const jobs=[[1.0,()=>{k.dbg({known:{...z},done:{...z}});k.setFace(3);}]];
(async()=>{await sleep(900/S);await k.toChildAt(3)})().catch(e=>errors.push(e.stack));
while(n<96){const now=Date.now();if(now<next){k.frame(win.performance.now(),true);await sleep(3);continue}shot('out/mv/'+String(n++).padStart(3,'0')+'.png');next+=step;await sleep(0)}
console.log('sec',(Date.now()-t0)/1000)}
