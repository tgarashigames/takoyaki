/* plays the whole thing through with real taps. node play.cjs WIDTH HEIGHT TAG [half: a|b] */
(async()=>{const [,,vw,vh,tag,half]=process.argv;const d=await require('./drv.cjs')(+vw,+vh,tag);const{p,st,ev,shot,b}=d;const S=e=>ev('g.S.'+e),H=[];let bad=0;
const ok=(n,v,...x)=>{if(!v)bad++;console.log(tag,v?'ok  ':'FAIL',n,...x)};const say=()=>p.textContent('#say');
const tapAt=async(q,w=1)=>{await p.mouse.click(q.x,q.y);await st(w,30)};
const hint=async want=>{const s=await ev('g.step()');await p.click('#bhint');const t=await p.textContent('#ht');await p.click('#hclose');H.push(t);if(want!==undefined)ok('hint '+want,s===want,s,t)};
const wall=async k=>{for(let i=0;i<4&&(((await S('wall'))%4+4)%4)!==k;i++){await p.click('#tr');await st(1.2,30)}};
/* touch a thing where it is seen; tries the middle and then around it, as a finger would */
const touch=async(n,w=3)=>{const q=await ev(`(()=>{const o=g.THINGS().find(o=>o.n==='${n}');if(!o)return null;const L=[];for(const[a,b,c]of[[.5,.5,.5],[.5,.8,.5],[.3,.6,.5],[.7,.6,.5],[.5,.3,.5],[.5,.5,.1],[.5,.5,.9]]){const s=g.scr(g.V(o.lo[0]+(o.hi[0]-o.lo[0])*a,o.lo[1]+(o.hi[1]-o.lo[1])*b,o.lo[2]+(o.hi[2]-o.lo[2])*c));s.h=g.hit(s.x,s.y);L.push(s)}return L.find(s=>s.h==='${n}')||{...L[0],miss:L.map(s=>s.h).join()}})()`);if(!q){ok('there is '+n,0);return}if(q.miss)ok('reach '+n,0,q.miss);const el=await p.evaluate(q=>document.elementFromPoint(q.x,q.y)?.id,q);if(el!=='view')ok('free '+n,0,el,JSON.stringify(q));await tapAt(q,w)};
const u=Math.min(+vw,460)*.3;const tilt=async(dx,dy,h)=>{const c=await ev('g.scrA(g.wq(0,.05,0))');await p.mouse.move(c.x,c.y);await p.mouse.down();for(let i=1;i<=4;i++){await p.mouse.move(c.x+dx*i/4,c.y+dy*i/4);await st(.03,30)}await st(h,30);await p.mouse.up();await st(.8,30)};
const cork=async()=>{await tapAt(await ev('g.scrA(g.wq(0,.150,0))'),1.4)};
const dial=async(id,code)=>{await st(.8,30);for(let i=0;i<code.length;i++)for(let k=0;k<code[i];k++){const c=await ev(`g.scr(g.V().setFromMatrixPosition(g.A.p.dials.${id}[${i}].matrixWorld))`);await p.mouse.click(c.x,c.y);await st(.05,30)}await st(2.6,30)};
const back=async()=>{if(await ev('!!g.focus')){await p.click('#hold');await st(.8,30)}};
await p.click('#start');await st(1.5,30);
if(half!=='b'){await hint(0);await touch('cord');ok('lamp',await S('lit')===1);await hint(1);
await p.click('#useBtn');await st(.9,30);await shot('a');await st(5,30);ok('button through the bottle',await S('bt')===1&&await S('cork')===0,await say());await touch('btn');ok('button near',await ev('g.focus?.id')==='btn');await back();await hint(2);
await tilt(0,-u,2.2);ok('trunk slides',await S('trunk.z')<.9,await say());await shot('b');await touch('key');ok('key found',await S('found')===1,await say());await hint(3);
await tilt(u,0,2.4);ok('shelf',await S('shelf.x')===1,await say());await hint(4);
await p.click('#useKey');await st(.8,30);await shot('c');await st(4,30);ok('key',(await S('key.lie'))===1,await say());await hint(5);await tilt(0,-u,2.5);await st(5,30);ok('door',await S('door')===1,await say());await hint(6);await shot('d');
await touch('tiny',4);ok('tiny paper',await S('paper')==='hand');await hint(7);await p.click('#usePaper');await st(7,30);ok('paper down',(await S('pp.y'))<.02,await say());await hint(8);await touch('paper',4);ok('paper near',await ev('g.focus?.id')==='paper');await shot('e');await back();
await touch('me',2);ok('face near',await ev('g.focus?.id')==='me');await shot('f');await back();
await wall(3);await shot('g');await touch('lbed',4);ok('lock near',await ev('g.focus?.id')==='bed');await dial('bed',[1,1,1]);ok('wrong stays shut',!await S('ul.bed'));await dial('bed',[1,5,8]);ok('drawer',await S('dr.bed')===1,await say());await shot('h');await back();await hint(9);await touch('jug',3);ok('jug',await S('jug')==='hand');await hint(10);
for(const n of ['desk','sketch','winW','chair','candle'].slice(0,2)){await wall(n==='desk'?1:3);await touch(n);ok('near '+n,await ev('g.focus?.id')===n);await back()}
require('fs').writeFileSync(`/tmp/w/mid_${tag}.json`,await ev('JSON.stringify(g.S)'))}
if(half!=='a'){if(half==='b'){await p.evaluate(s=>localStorage.setItem('bottle-room5',s),require('fs').readFileSync('/tmp/w/mid.json','utf8'));await d.load();ok('resume',await p.textContent('#start')==='つづきから');await p.click('#start');await st(1.5,30);ok('came back',await S('jug')==='hand'&&await S('door')===1)}
await p.click('#useJug');await st(3,30);await shot('n');await st(4.5,30);ok('knee deep',Math.abs(await S('level')-.5)<.01);await hint(11);
const water=async()=>{const q=await ev('(()=>{for(const x of[.2,-.3,.6,-.8,1.1])for(const z of[1.2,.9,.3,-.4])for(const y of [0,-.2]){const s=g.scr(g.V(x,g.U.lv.value+y,z));if(g.hit(s.x,s.y)==="water")return s}return null})()');if(!q){ok('water reach',0);return}await tapAt(q,2)};
await water();ok('dunk',await S('dunk')===1);await shot('o');await hint(12);await st(4,15);await shot('p');await st(8,15);const mid=()=>ev('g.scrA(g.wq(0,.05,0))');ok('top',await S('top')===1,await say());await hint(13);await shot('q');
await tilt(0,-(+vh)*.22,.3);await st(4.2,30);ok('upside down',await S('flip')===1,await say());await hint(14);await shot('r');
await tapAt(await mid(),1);await shot('s');await st(1.4,30);ok('ending starts',await ev('!!g.S.end'));await shot('t');let i=0;for(;i<40&&!(await S('done'));i++){await st(.5,20);if([5,9,14,18].includes(i))await shot('u'+i)}await st(.5);await new Promise(r=>setTimeout(r,400));ok('done',await S('done'),await p.textContent('#eh'),JSON.stringify(await p.evaluate(()=>CNT)));await shot('v');
await p.click('#share');await new Promise(r=>setTimeout(r,1500));await p.screenshot({path:`/tmp/w/${tag}w.png`});ok('share',/本目|出ました/.test(await p.textContent('.tg-tx').catch(()=>'')));await p.keyboard.press('Escape');await p.click('#again');await st(.5);ok('again',!await S('lit')&&await S('have')===1)}
console.log(tag,bad?bad+' FAILED':'ALL OK');await b.close()})().catch(e=>{console.log('STOPPED',e.message.slice(0,700));process.exit(1)})
