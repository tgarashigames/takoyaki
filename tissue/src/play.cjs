// 場面ごとに止めて撮る: node p2.cjs out w h
const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root='/home/user/takoyaki/tissue';
(async()=>{const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0].replace(/\/$/,'/index.html'));fs.readFile(f,(e,b)=>{if(e)console.log('404',q.url);r.writeHead(e?404:200,{'content-type':{'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.mp3':'audio/mpeg'}[path.extname(f)]||''});r.end(b)})}).listen(0);
const[,,out,w,h]=process.argv,b=await chromium.launch(),p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto('http://localhost:'+srv.address().port+'/');await p.evaluate(()=>{window.HOLD=1});await p.waitForTimeout(900);let n=0;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const shot=k=>p.screenshot({path:`${out}/${String(n++).padStart(2,'0')}-${k}.png`});
const run=(t,f='')=>p.evaluate(([t,f])=>{const g=new Function('G',f);for(let i=0;i<t*60;i++){g(G);G.step(1/60);G.draw()}return[G.s.mode,G.s.i,G.s.ph,G.s.S&&+G.s.S.e.toFixed(3),G.s.n].join()},[t,f]);
await run(.4);await shot('top');await p.evaluate(()=>G.begin());await run(1);await shot('idle');
const to=(e,v=.5)=>`if(G.s.ph==='pull'&&(G.s.S.e<${e}||!G.s.S.nx))G.pull((G.s.S.nx&&G.s.S.e>-.3?${v}*.4:1.5)/60)`;
// 人ごとの止めどころ
const plan=process.env.OK?Array(12).fill(0):[0,0,0,.1,0,-.1,9,0,0,-.21,0,0];
for(let k=0;k<12;k++){const s=await p.evaluate(()=>[G.s.mode,G.s.i]);if(s[0]!=='play'||s[1]>10)break;await p.evaluate(()=>G.press());if(s[1]===10){for(let q=0;q<80;q++)if((await run(.1,to(0))).startsWith('you'))break;break}const e=plan[s[1]];
 if(s[1]<2){await run(.9,to(-.8));await shot(s[1]+'pull');await run(1.6,to(-.12));await shot(s[1]+'near')}
 const z=await run(3,to(e-.004,e>1?4:.5));await shot(s[1]+'fit');await p.evaluate(()=>{if(G.s.ph==='pull')G.up()});await run(.3);if(s[1]<2)await shot(s[1]+'away');const z2=await run(.35);await shot(s[1]+'snap');await run(.25);if(s[1]<2||s[1]==6)await shot(s[1]+'hop');await run(1.9);if(s[1]<2)await shot(s[1]+'after');console.log(s[1],await p.evaluate(k=>G.id(k),s[1]),z,z2,await p.evaluate(()=>G.s.pts.join('/')+' '+G.s.clock.toFixed(1)))}
await run(.1);for(const[t,k]of[[.2,'y0'],[1,'y1'],[.3,'y2'],[.3,'y3'],[.35,'y4'],[.25,'y5'],[.9,'y6']]){console.log(await run(t));await shot(k)}await run(2.2);await p.waitForTimeout(400);await shot('end');await p.waitForTimeout(900);await run(.3);await shot('end2');await b.close();srv.close()})();
