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
if(half!=='b'){await hint(0);await touch('cord');ok('lamp',await S('lit')===1);await hint(2);
/* the bottle takes things from the very start */
await p.click('#useBtn');await st(3,30);await shot('a');await st(5,30);ok('button through the bottle',await S('bt')===1&&await S('cork')===0,await say());await touch('btn');ok('button near',await ev('g.focus?.id')==='btn');await shot('b');await back();await hint(1);
await tilt(0,-u,1);ok('trunk is held',Math.abs(await S('trunk.z')-1.38)<.01);
await wall(2);await touch('count');ok('count',await ev('g.focus?.id')==='count');await shot('c');await back();await wall(0);await touch('trunk');ok('lock near',await ev('g.focus?.id')==='trunk');await dial('trunk',[1,1,1]);ok('wrong stays shut',!await S('ul.trunk'));await dial('trunk',[2,1,3]);ok('trunk open',await S('lidO')===1,await say());await hint(3);
await tilt(0,-u,2.2);ok('trunk slides',await S('trunk.z')<.9);await touch('key');ok('wax lump',await S('found')===1,await say());await hint(4);
await p.click('#useKey');await st(.4,30);ok('waxed key refused',!await S('key'),await say());
await tilt(u,0,2.4);ok('shelf',await S('shelf.x')===1);await hint(5);
await wall(1);await touch('candle',3.4);await shot('d');await st(6,30);ok('melted',await S('wax')===0&&!await S('melt'),await say());await st(1,30);await hint(6);
await wall(0);await p.click('#useKey');await st(5,30);ok('key',(await S('key.lie'))===1);await shot('e');await hint(7);await tilt(0,-u,2.5);await st(5,30);ok('door',await S('door')===1);await hint(8);
await shot('f');await touch('tiny',4);ok('tiny paper',await S('paper')==='hand');await hint(9);await p.click('#usePaper');await st(7,30);ok('paper down',(await S('pp.y'))<.02,await say());await hint(10);await touch('paper',4);ok('paper near',await ev('g.focus?.id')==='paper');await shot('g');await back();
await touch('me',2);ok('face near',await ev('g.focus?.id')==='me');await shot('h');await back();
await wall(1);await touch('ldesk',4);await dial('desk',[2,6,9]);ok('desk',await S('dr.desk')===1);await st(1.5,30);await shot('i');await hint(11);await back();
await p.click('#peer');await st(1.4,30);await shot('j');for(const[x,y]of[[u,0],[0,-u],[0,u],[-u,0]])await tilt(x,y,.5);await st(2.5,30);ok('cabinet',await S('cab')===1,await S('sq'));await p.click('#hold');await st(1,30);await hint(12);
await wall(1);await touch('cab',5);await st(4,30);ok('lever',await S('shut')===1,await say());await shot('k');await back();await hint(13);
await wall(0);await touch('cord',3);ok('dark',await S('lit')===0);for(let i=0;i<4;i++){if(i<2)await shot('l'+i);await p.click('#tr');await st(1.2,30)}await touch('cord',3);ok('lit again',await S('lit')===1);
await wall(3);await touch('lbed',4);await dial('bed',[5,1,8,3]);ok('bed',await S('dr.bed')===1);await shot('m');await back();await hint(14);await touch('jug',3);ok('jug',await S('jug')==='hand');await hint(15);
require('fs').writeFileSync(`/tmp/w/mid_${tag}.json`,await ev('JSON.stringify(g.S)'))}
if(half!=='a'){if(half==='b'){await p.evaluate(s=>localStorage.setItem('bottle-room4',s),require('fs').readFileSync('/tmp/w/mid.json','utf8'));await d.load();ok('resume',await p.textContent('#start')==='つづきから');await p.click('#start');await st(1.5,30);ok('came back',await S('jug')==='hand'&&await S('door')===1)}
if(await S('cork'))await cork();await p.click('#useJug');await st(3,30);await shot('n');await st(4.5,30);ok('knee deep',Math.abs(await S('level')-.5)<.01);await hint(16);
const water=async()=>{const q=await ev('(()=>{for(const x of[.2,-.3,.6,-.8,1.1])for(const z of[1.2,.9,.3,-.4])for(const y of [0,-.2]){const s=g.scr(g.V(x,g.U.lv.value+y,z));if(g.hit(s.x,s.y)==="water")return s}return null})()');if(!q){ok('water reach',0);return}await tapAt(q,2)};
await water();ok('dunk',await S('dunk')===1);await shot('o');await hint(17);await st(12,15);await shot('p');const mid=()=>ev('g.scrA(g.wq(0,.05,0))');await tapAt(await mid(),2);ok('top',await S('top')===1,await say());await hint(18);await shot('q');
await tilt(0,-(+vh)*.22,.3);await st(3,30);ok('spilt',!await S('top'),(await S('level')).toFixed(2),await say());await water();await st(6,15);await tapAt(await mid(),2);ok('top again',await S('top')===1);
await cork();ok('cork in',await S('cork')===1);await tilt(0,-(+vh)*.22,.3);await st(4.2,30);ok('upside down',await S('flip')===1,await say());await hint(19);await shot('r');
await tapAt(await mid(),1);await shot('s');await st(1.4,30);ok('ending starts',await ev('!!g.S.end'));await shot('t');let i=0;for(;i<40&&!(await S('done'));i++){await st(.5,20);if([5,9,14,18].includes(i))await shot('u'+i)}await st(.5);await new Promise(r=>setTimeout(r,400));ok('done',await S('done'),await p.textContent('#eh'),JSON.stringify(await p.evaluate(()=>CNT)));await shot('v');
await p.click('#share');await new Promise(r=>setTimeout(r,1500));await p.screenshot({path:`/tmp/w/${tag}w.png`});ok('share',/本目|出ました/.test(await p.textContent('.tg-tx').catch(()=>'')));await p.keyboard.press('Escape');await p.click('#again');await st(.5);ok('again',!await S('lit')&&await S('have')===1)}
console.log(tag,bad?bad+' FAILED':'ALL OK');await b.close()})().catch(e=>{console.log('STOPPED',e.message.slice(0,700));process.exit(1)})
