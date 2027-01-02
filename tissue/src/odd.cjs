// 変なものとレアを1つずつ出して撮る。 node odd.cjs <出力> <幅> <高さ> '<設定のJSON>' …  設定: {"odd":["tofu"],"ev":"yoru","you":"te","at":[1,5]}
const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
(async()=>{const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0].replace(/\/$/,'/index.html'));fs.readFile(f,(e,b)=>{if(e)console.log('404',q.url);r.writeHead(e?404:200,{'content-type':{'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.mp3':'audio/mpeg'}[path.extname(f)]||''});r.end(b)})}).listen(0);
const[,,out,w,h,...cf]=process.argv,b=await chromium.launch(),p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>console.log('ERR',e.stack));fs.mkdirSync(out,{recursive:true});
await p.goto('http://localhost:'+srv.address().port+'/');await p.evaluate(()=>{window.HOLD=1});await p.waitForTimeout(700);
const S=()=>p.evaluate(()=>({m:G.s.mode,i:G.s.i,yt:G.s.yt,cap:document.getElementById('cap').textContent}));
const run=(t,f='')=>p.evaluate(([t,f])=>{const g=new Function('G',f);for(let i=0;i<t*40;i++){g(G);G.step(1/40)}},[t,f]);
for(const c0 of cf){const c=JSON.parse(c0),nm=c.ev||c.odd.join('_');await p.evaluate(c=>G.force(c),c);await p.waitForTimeout(900);const ids=await p.evaluate(()=>{G.begin();return G.nx.pp.map(P=>P.v||P.id)}),at=c.at||(c.odd||[]).map(o=>ids.indexOf(o));const shot=async k=>{await p.evaluate(()=>{for(let i=0;i<50;i++)G.draw()});await p.screenshot({path:`${out}/${nm}-${k}.png`})};
 const log=[];await run(.5);
 for(let q=0;q<12;q++){let s=await S();if(s.m!=='play')break;const k=s.i+1;
  await run(.1,'G.press()');if(s.i<10){for(let z=0;z<60;z++){await run(.1,"if(G.s.ph==='pull'&&G.s.S.e<-.004)G.pull((G.s.S.e>-.3?.2:2)/40)");if(await p.evaluate(()=>G.s.S&&G.s.S.e>-.012))break}}
  if(at.includes(k))await shot(ids[k]+k+'a');if(at.includes(k-1)&&c.odd)0;
  if(s.i===10){for(let z=0;z<80;z++){await run(.05,"if(G.s.ph==='pull')G.pull(1.6/40)");if(await p.evaluate(()=>G.s.mode!=='play'))break}break}
  await p.evaluate(()=>G.up());await run(.85);if(at.includes(k)){await shot(ids[k]+k+'b');log.push((await S()).cap)}await run(1.4);if(c.idle)await shot(ids[k]+k+'c')}
 if(c.fin){for(const t of c.fin){const s=await S();await run(t);await shot('f'+String(t).replace('.','')+'-'+c.fin.indexOf(t));log.push((await S()).cap)}}
 else if(c.ev!=='roll'){for(let z=0;z<40;z++){await run(.5);if((await S()).m==='end')break}await run(2.2);await p.waitForTimeout(500);await shot('end')}
 console.log(nm,ids.slice(1).join(','),(await S()).m,log.join('|'))}
await b.close();srv.close()})();
