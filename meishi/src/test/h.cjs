// ブラウザの代わり。jsdom + headless-gl(WebGL2) + napi canvas。 const H=require('./h.cjs'); H.boot({root,html,w,h,dpr})
const fs=require('fs'),path=require('path'),{JSDOM,VirtualConsole}=require('jsdom'),napi=require('@napi-rs/canvas'),createGL=require('gl');
for(const f of['/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf'])if(fs.existsSync(f))napi.GlobalFonts.registerFromPath(f,'IPAPGothic');
for(const f of (process.env.FONTS||'').split(':').filter(Boolean))napi.GlobalFonts.registerFromPath(f);
exports.napi=napi;
exports.boot=({root,html='<canvas id="c"></canvas>',w=390,h=844,dpr=1,url='https://x.test/meishi/'})=>{
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.stack||e.message));vc.on('error',(...a)=>{errors.push(a.map(x=>x&&x.stack||x).join(' ').slice(0,1500))});vc.on('log',(...a)=>console.log(...a));vc.on('warn',(...a)=>{if(process.env.WARN)console.log('warn',...a)});
 const dom=new JSDOM(html,{url,runScripts:'outside-only',pretendToBeVisual:false,virtualConsole:vc}),win=dom.window;
 const size=[w,h];let gl=null;const P=win.HTMLCanvasElement.prototype;
 const nap=el=>{if(!el.__n||el.__n.width!==el.width||el.__n.height!==el.height){el.__n=napi.createCanvas(el.width||1,el.height||1);el.__c=null}return el.__n};
 const U=x=>x&&(x.__n||x.__img)||x;
 P.getContext=function(t,o){if(t==='2d'){nap(this);if(!this.__c){const x=this.__n.getContext('2d'),od=x.drawImage.bind(x),cp=x.createPattern.bind(x);x.drawImage=(i,...a)=>od(U(i),...a);x.createPattern=(i,r)=>cp(U(i),r);this.__c=x}return this.__c}
  if(t!=='webgl2')return null;if(this.__gl)return this.__gl;
  gl=createGL(w*dpr,h*dpr,{preserveDrawingBuffer:true,antialias:true},{contextType:'webgl2'});gl.canvas=this;
  const conv=i=>{if(i&&i.__img){if(!i.__cv){const c=napi.createCanvas(i.__img.width,i.__img.height);c.getContext('2d').drawImage(i.__img,0,0);i.__cv=c}return i.__cv}if(i&&i.tagName==='CANVAS')return nap(i);return i};
  for(const n of['texImage2D','texSubImage2D','texSubImage3D']){const f=gl[n].bind(gl);gl[n]=(...a)=>f(...a.map(x=>x&&typeof x==='object'&&(x.__img||x.tagName)?conv(x):x))}
  return this.__gl=gl};
 P.toDataURL=function(){return'data:,'};
 const blobs={};win.URL.createObjectURL=b=>{const k='blob:x/'+Object.keys(blobs).length;blobs[k]=b;return k};win.URL.revokeObjectURL=()=>{};
 const I=win.HTMLImageElement.prototype;Object.defineProperty(I,'src',{configurable:true,get(){return this.__src||''},set(v){this.__src=v;(async()=>{try{let b;if(blobs[v])b=Buffer.from(await blobs[v].__ab());else if(v.startsWith('data:'))b=Buffer.from(v.split(',')[1],'base64');else b=fs.readFileSync(path.join(root,v.replace(/[?#].*/,'').replace(/^https:\/\/x\.test\/meishi\//,'')));
   this.__img=await napi.loadImage(b);this.dispatchEvent(new win.Event('load'))}catch(e){errors.push('img '+v+' '+e.message);this.dispatchEvent(new win.Event('error'))}})()}});
 for(const k of['width','height','naturalWidth','naturalHeight'])Object.defineProperty(I,k,{configurable:true,get(){return this.__img?this.__img[/idth/.test(k)?'width':'height']:0},set(){}});
 win.Blob=class{constructor(p,o){this.p=p;this.type=o&&o.type}__ab(){return Promise.resolve(Buffer.concat(this.p.map(x=>Buffer.from(x.buffer?x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength):x))))}};
 win.fetch=u=>{u=String(u);const f=path.join(root,u.replace(/[?#].*/,'').replace(/^https:\/\/x\.test\/meishi\//,''));return fs.existsSync(f)?Promise.resolve({ok:true,status:200,arrayBuffer:async()=>{const b=fs.readFileSync(f);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)},json:async()=>JSON.parse(fs.readFileSync(f,'utf8'))}):Promise.reject(new Error('404 '+u))};
 for(const n of['Float32Array','Float64Array','Uint16Array','Uint32Array','Uint8Array','Uint8ClampedArray','Int32Array','Int16Array','Int8Array','ArrayBuffer','DataView','WebAssembly','TextDecoder','Map','Set','Promise','Math','performance'])win[n]=global[n];
 win.WebGL2RenderingContext=createGL.WebGL2RenderingContext||class{};
 Object.defineProperty(win,'devicePixelRatio',{value:dpr,configurable:true});Object.defineProperty(win,'innerWidth',{value:w,configurable:true});Object.defineProperty(win,'innerHeight',{value:h,configurable:true});
 const shot=(f,over)=>{const g=gl,W=w*dpr,Hh=h*dpr,p=new Uint8Array(W*Hh*4);g.bindFramebuffer(g.FRAMEBUFFER,null);g.readPixels(0,0,W,Hh,g.RGBA,g.UNSIGNED_BYTE,p);const c=napi.createCanvas(W,Hh),x=c.getContext('2d'),d=x.createImageData(W,Hh);for(let y=0;y<Hh;y++)d.data.set(p.subarray((Hh-1-y)*W*4,(Hh-y)*W*4),y*W*4);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;x.putImageData(d,0,0);if(over)over(x,W,Hh);if(f)fs.writeFileSync(f,c.toBuffer('image/png'));return c};
 return{dom,win,errors,shot,gl:()=>gl,eval:f=>win.eval(fs.readFileSync(f,'utf8')+'\n//# sourceURL='+f)}};
