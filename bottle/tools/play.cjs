/* plays the whole thing through with real taps. node play.cjs WIDTH HEIGHT TAG [half: a|b] */
(async()=>{const [,,vw,vh,tag,half]=process.argv;const d=await require('./drv.cjs')(+vw,+vh,tag);const{p,st,ev,shot,b}=d;const S=e=>ev('g.S.'+e),H=[];let bad=0;
const ok=(n,v,...x)=>{if(!v)bad++;console.log(tag,v?'ok  ':'FAIL',n,...x)};const say=()=>'';
const tapAt=async(q,w=1)=>{await p.mouse.click(q.x,q.y);await st(w,30)};
const hint=async want=>{const s=await ev('g.step()');await p.click('#bhint');const t=await p.textContent('#ht');await p.click('#hclose');H.push(t);if(want!==undefined)ok('hint '+want,s===want,s,t)};
const wall=async k=>{for(let i=0;i<4&&(((await S('wall'))%4+4)%4)!==k;i++){await p.click('#tr');await st(1.2,30)}};
/* touch a thing where it is seen; tries the middle and then around it, as a finger would */
const touch=async(n,w=3)=>{const q=await ev(`(()=>{const o=g.THINGS().find(o=>o.n==='${n}');if(!o)return null;const L=[];for(const[a,b,c]of[[.5,.5,.5],[.5,.8,.5],[.3,.6,.5],[.7,.6,.5],[.5,.3,.5],[.5,.5,.1],[.5,.5,.9]]){const s=g.scr(g.V(o.lo[0]+(o.hi[0]-o.lo[0])*a,o.lo[1]+(o.hi[1]-o.lo[1])*b,o.lo[2]+(o.hi[2]-o.lo[2])*c));s.h=g.hit(s.x,s.y);L.push(s)}return L.find(s=>s.h==='${n}')||{...L[0],miss:L.map(s=>s.h).join()}})()`);if(!q){ok('there is '+n,0);return}if(q.miss)ok('reach '+n,0,q.miss);const el=await p.evaluate(q=>document.elementFromPoint(q.x,q.y)?.id,q);if(el!=='view')ok('free '+n,0,el,JSON.stringify(q));await tapAt(q,w)};
const u=Math.min(+vw,460)*.3;const tilt=async(dx,dy,h)=>{const c=await ev('g.scrA(g.wq(0,.05,0))');await p.mouse.move(c.x,c.y);await p.mouse.down();for(let i=1;i<=4;i++){await p.mouse.move(c.x+dx*i/4,c.y+dy*i/4);await st(.03,30)}await st(h,30);await p.mouse.up();await st(.8,30)};
const P=(x,y)=>p.evaluate(([x,y])=>__g.scrA(__g.off(__g.neck0(),x,y)),[x,y]);
/* the right hand, moved with a finger: from where it is, through points seen from the mouth of the bottle */
const grab=async()=>{const a=await ev('g.scrA(g.RH.mode==="jug"?g.off(g.RH.at,-.045,0):g.RH.at)');await p.mouse.move(a.x,a.y);await p.mouse.down();return a},to=async(x,y,w=.7)=>{const m=await P(x,y);await p.mouse.move(m.x,m.y,{steps:6});await st(w,30)};
const back=async()=>{if(await ev('!!g.focus')){await p.click('#hold');await st(1,30)}};
await p.click('#start');await st(1.5,30);
if(half!=='b'){await shot('a');await hint(0);await touch('cord');ok('lamp',await S('lit')===1);await hint(1);await st(3,30);
await tilt(0,-u,2.2);ok('trunk slides',await S('trunk.z')<.9);await touch('key');ok('key found',await S('found')===1);await shot('b');await hint(2);
await tilt(u,0,2.4);ok('shelf',await S('shelf.x')===1);await hint(3);
await wall(1);await touch('diary',3);ok('diary',await p.isVisible('#page')&&await ev('g.focus?.id')==='diary');await shot('h');await back();ok('closed',!await p.isVisible('#page')&&!await ev('!!g.focus'));await wall(0);
for(const n of['trunk','chair','shelf','door']){await touch(n,2.5);ok('no close look at '+n,!await ev('!!g.focus'))}
await grab();await to(0,.02,1);ok('knocks on the cork',!await S('key')&&await S('cork')===1&&await ev('g.RH.y')>.07);await p.mouse.up();await st(1,30);
{const c=await ev('g.scrA(g.corkAt(1).top)');await p.mouse.move(c.x,c.y);await p.mouse.down();await p.mouse.move(c.x+3,c.y-14);await p.mouse.move(c.x+4,c.y-30);await p.mouse.up();await st(.5,30);ok('key in the palm',await ev('g.RH.tuck')>.9);await st(2.4,30)}ok('cork pulled',await S('cork')===0&&await ev('g.RH.tuck')===0&&!await ev('g.busy'));await shot('c');
await grab();await to(0,.09,1.2);const hy=await ev('[g.RH.x,g.sk.by["wrist.R"].getWorldPosition(g.V()).y].join()');ok('looks up',await ev('g.sky')>.9);await to(0,.045,.6);await shot('d');ok('hand moved',(await ev('[g.RH.x,g.sk.by["wrist.R"].getWorldPosition(g.V()).y].join()'))!==hy);
{const r=await p.evaluate(async()=>{const g=__g,q=g.scrA(g.off(g.neck0(),0,-.02));g.U;document.getElementById('view').dispatchEvent(new PointerEvent('pointermove',{pointerId:1,clientX:q.x,clientY:q.y}));for(let i=0;i<60&&!g.S.key;i++){var y0=g.RH.y;g.update(1/60)}return g.S.key?[(.155+g.RH.y-.040)*26,g.S.key.y,y0]:null});ok('the same instant, the same height',r&&Math.abs(r[0]-r[1])<.12,JSON.stringify(r))}
await p.mouse.up();await st(4.5,30);ok('key',(await S('key.lie'))===1);await shot('e');await hint(4);await tilt(0,-u,2);await st(3,30);await shot('i');ok('light first',await S('glow')>.2&&await S('door')<.5);for(let i=0;i<14&&await ev('!!g.focus||g.S.glow>0||g.S.door<1');i++)await st(1,20);ok('door',await S('door')===1);await hint(5);await shot('f');
await touch('jug',5);ok('jug',await S('jug')==='hand');await shot('g');await hint(6);
require('fs').writeFileSync(`/tmp/w/mid_${tag}.json`,await ev('JSON.stringify(g.S)'))}
if(half!=='a'){if(half==='b'){await p.evaluate(s=>localStorage.setItem('bottle-room7',s),require('fs').readFileSync('/tmp/w/mid.json','utf8'));await d.load();ok('resume',await p.textContent('#start')==='つづきから');await p.click('#start');await st(2,30);ok('came back',await S('jug')==='hand'&&await S('door')===1&&await S('cork')===0)}
await tilt(u*.9,-u*.4,1);ok('tilting brings no water',await S('level')===0);
await grab();await to(.04,.05,2.6);await shot('n');ok('pours',await S('level')>.2);await p.mouse.up();await st(1,30);const l0=await S('level');await st(1,30);ok('stops when you stop',await S('level')===l0);await hint(7);
await grab();await to(.04,.05,1);for(let i=0;i<16&&await S('jug')!=='empty';i++)await st(1,20);await p.mouse.up();await st(1.5,30);ok('full',await S('level')>2.4,await S('jug'));await hint(8);await shot('o');
await grab();await to(0,.04,.8);await to(0,-.08,.1);for(let i=0;i<20&&!await S('fin');i++)await st(.1,30);ok('finger',await S('fin')===1);await p.mouse.up();await st(1.7,30);await shot('s');for(let i=0;i<8&&!await ev('!!g.S.end');i++)await st(.4,30);ok('ending starts',await ev('!!g.S.end'));await shot('t');let i=0;for(;i<40&&!(await S('done'));i++){await st(.5,20);if([5,9,14,18].includes(i))await shot('u'+i)}await st(.5);await new Promise(r=>setTimeout(r,400));ok('done',await S('done'),await p.textContent('#eh'),JSON.stringify(await p.evaluate(()=>CNT)));await shot('v');
await p.click('#share');await new Promise(r=>setTimeout(r,1500));await p.screenshot({path:`/tmp/w/${tag}w.png`});ok('share',/本目|出ました/.test(await p.textContent('.tg-tx').catch(()=>'')));await p.keyboard.press('Escape');await p.click('#again');await st(.5);ok('again',!await S('lit')&&await S('have')===1)}
console.log(tag,bad?bad+' FAILED':'ALL OK');await b.close()})().catch(e=>{console.log('STOPPED',e.message.slice(0,700));process.exit(1)})
