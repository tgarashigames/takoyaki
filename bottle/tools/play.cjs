(async()=>{const [,,vw,vh,tag]=process.argv;const d=await require('./drv.cjs')(+vw,+vh,tag);const{p,st,ev,shot,b}=d;const S=e=>ev('g.S.'+e),log=(...a)=>console.log(tag,...a);
const tapAt=async(q,w=1)=>{await p.mouse.click(q.x,q.y);await st(w,30)};
const say=()=>p.textContent('#say');
/* look at a thing, then touch it where it appears */
const touch=async(n,w=2.6)=>{const q=await ev(`(()=>{const o=g.THINGS().find(o=>o.n==='${n}');if(!o)return null;const c=g.V((o.lo[0]+o.hi[0])/2,(o.lo[1]+o.hi[1])/2,(o.lo[2]+o.hi[2])/2).sub(g.P.eyeP);g.S.yaw=Math.atan2(-c.x,-c.z);g.S.look=Math.max(-1.2,Math.min(1.1,Math.atan2(c.y,Math.hypot(c.x,c.z))));g.S.hTo=0;return 1})()`);if(!q){log('NO THING',n);return}await st(.7,30);const s=await ev(`(()=>{const o=g.THINGS().find(o=>o.n==='${n}');return g.scr(g.V((o.lo[0]+o.hi[0])/2,(o.lo[1]+o.hi[1])/2,(o.lo[2]+o.hi[2])/2))})()`);await tapAt(s,w)};
const see=async()=>{if(!await S('hTo')){await p.click('#hold')}await st(1.2,30)};
const tilt=async(dx,dy,h)=>{const c=await ev('g.scr(g.wq(0,.05,0))');await p.mouse.move(c.x,c.y);await p.mouse.down();for(let i=1;i<=4;i++){await p.mouse.move(c.x+dx*i/4,c.y+dy*i/4);await st(.03,30)}await st(h,30);await p.mouse.up();await st(.8,30)};
const cork=async()=>{const c=await ev('g.scr(g.wq(0,.150,0))');await tapAt(c,1.3)};const u=Math.min(+vw,460)*.3,hint=async()=>{await p.click('#bhint');const t=await p.textContent('#ht');await p.click('#hclose');H.push(t)},H=[];
await p.click('#start');await st(.4);await hint();await shot('a');
const dial=async(id,code)=>{await st(1.2,30);for(let i=0;i<code.length;i++)for(let k=0;k<code[i];k++){const c=await ev(`g.scr(g.V().setFromMatrixPosition(g.A.p.dials.${id}[${i}].matrixWorld))`);await p.mouse.click(c.x,c.y);await st(.05,30)}await st(2.6,30)};
const back=async()=>{if(await ev('!!g.focus')){await p.click('#hold');await st(.8,30)}};
const down=async()=>{if(await S('hTo')){await p.click('#hold');await st(.8,30)}};
await touch('cord');log('lit',await S('lit'));await hint();
await touch('count',3);await shot('b');await back();await hint();await touch('trunk',3);log('trunk lock',await say());await dial('trunk',[1,1,1]);log('wrong',await S('ul.trunk'));await dial('trunk',[2,1,3]);log('trunk open',await S('ul.trunk'),await S('lidO'));await hint();
await touch('trunk',2);log('have',await S('have'));await st(5,30);await hint();
await see();await tilt(0,-u,2.2);log('trunk z',(await S('trunk.z')).toFixed(2));await shot('c');await down();for(let i=0;i<4;i++){await p.click('#tr');await st(3,30);log('turn',(await S('x')).toFixed(2),(await S('z')).toFixed(2),(await S('yaw')).toFixed(2));if(tag==='y')await shot('0'+i)}for(let i=0;i<4&&Math.abs(Math.cos(await S('yaw'))+1)>.05;i++){await p.click('#tl');await st(3,30)}await touch('key',3);log('found',await S('found'),await say());await hint();
await see();await tilt(u,0,2.4);log('shelf',(await S('shelf.x')).toFixed(2));await hint();
await see();await p.click('#useKey');await st(2,30);log('waxed:',await say());await cork();log('cork still',await S('cork'));await down();await touch('candle',4);await shot('d');await st(5,30);log('wax',await S('wax'),await S('melt'),await say());await hint();
await see();await cork();log('cork',await S('cork'));await p.click('#useKey');await st(4.7,30);log('key',await ev('JSON.stringify(g.S.key)'));await hint();
await see();await tilt(0,-u,2.5);await st(5,30);log('door',await S('door'));await hint();await shot('e');
for(let i=0;i<4&&Math.abs(Math.cos(await S('yaw'))-1)>.05;i++){await p.click('#tl');await st(3,30)}await touch('tiny',5);log('paper',await S('paper'));await hint();await see();await p.click('#usePaper');await st(7,30);log('pp',await ev('JSON.stringify(g.S.pp)'),await say());await hint();await down();await touch('paper',4);log('focus',await ev('g.focus&&g.focus.id'));await shot('f');await back();
await touch('winS',5);log('win',await say());await shot('g');await down();
await touch('ldesk',5);log('desk',await say());await dial('desk',[2,6,9]);log('desk open',await S('dr.desk'),await ev('g.focus&&g.focus.id'));await st(1.5,30);await shot('h');await hint();await back();
await see();for(const[x,y]of[[u,0],[0,-u],[0,u],[-u,0]])await tilt(x,y,.5);await st(2.5,30);log('cab',await S('cab'),await S('sq'),await S('shelf.x'),await S('trunk.z'));await hint();await down();
await touch('cab',5);await st(4,30);log('lever',await S('lever'),await S('shut'),await say());await hint();await shot('i');await back();
await touch('cord',3);log('dark',await S('lit'));await ev('Object.assign(g.S,{x:.2,z:.0,yaw:.6,look:.45})');await st(1.5,30);await shot('j');await touch('cord',3);log('lit',await S('lit'));
await touch('lbed',5);log('bed',await say());await dial('bed',[5,1,8,3]);log('bed open',await S('dr.bed'));await shot('k');await hint();await touch('jug',4);log('jug',await S('jug'));await hint();
await see();await p.click('#useJug');await st(3,30);await shot('l');await st(4,30);log('level',await S('level'),await S('jug'));await hint();
/* leave, come back */
await p.evaluate(()=>localStorage.setItem('bottle-room3',JSON.stringify(__g.S)));await d.load();log('resume',await p.textContent('#start'));await p.click('#start');await st(.5);log('back',await S('level'),await S('door'),await S('have'));
await ev('g.S.hTo=0');await ev('Object.assign(g.S,{yaw:.6,look:-.8,x:0,z:.6})');await st(1,30);{const q=await ev('g.scr(g.V(-.35,g.U.lv.value,.05))');await tapAt(q,2)}log('dunk',await S('dunk'));await shot('m');await hint();await st(12,15);log('level',(await S('level')).toFixed(2),await say());await shot('n');
await p.mouse.click(+vw/2,+vh/2);await st(2,30);log('top',await S('top'),await say());await hint();await shot('o');
/* first the wrong way: open bottle turned over */
await tilt(0,-(+vh)*.22,.3);await st(3,30);log('spilt',(await S('level')).toFixed(2),await S('top'),await say());await hint();
await ev('Object.assign(g.S,{x:.1,z:.3,yaw:.6,look:-.3,hTo:0})');await st(1,30);{const q={x:+vw*.5,y:+vh*.6};log('tap',JSON.stringify(q),await p.evaluate(q=>document.elementFromPoint(q.x,q.y)?.id,q));if(tag==='y'){require('fs').writeFileSync('/tmp/w/state.json',await ev('JSON.stringify(g.S)'));await shot('Z')}await tapAt(q,2);log('after',await ev('[g.S.dunk,g.focus&&g.focus.id,g.S.hTo,g.walk&&1].join()'),await say())}await st(6,15);await p.mouse.click(+vw/2,+vh/2);await st(2,30);log('again top',await S('top'),(await S('level')).toFixed(2));
await cork();log('cork',await S('cork'));await tilt(0,-(+vh)*.22,.3);await st(1.2,30);await shot('p');await st(3,30);log('flip',await S('flip'),await say());await hint();await shot('q');
await p.mouse.click(+vw/2,+vh/2);await st(1,30);await shot('r');await st(1.2,30);log('end',await ev('!!g.S.end'));
await shot('s');let i=0;for(;i<40&&!(await S('done'));i++){await st(.5,20);if([5,9,12,14,16,18].includes(i))await shot('t'+i)}await st(.5);await new Promise(r=>setTimeout(r,400));log('done',await S('done'),i,await p.textContent('#eh'),JSON.stringify(await p.evaluate(()=>CNT)));await shot('u');
await p.click('#share');await new Promise(r=>setTimeout(r,1500));await p.screenshot({path:`/tmp/w/${tag}v.png`});log(await p.textContent('.tg-tx').catch(()=>'no dialog'));await p.keyboard.press('Escape');await p.click('#again');await st(.5);log('again',await S('lit'),await S('have'));log('\n'+H.join('\n'));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,700));process.exit(1)})
