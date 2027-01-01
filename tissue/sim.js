/* 決まり。人を引っぱる力、引っかかり、次の人の頭の出かた。見た目は知らない（src/bot.cjs で難しさを確かめる）
   長さは m（人の身長 1.5〜1.8）。e = 次の人のあごが、取り口から何m上にあるか。0がちょうど */
(function(R){
const cl=(x,a,b)=>x<a?a:x>b?b:x,g=(x,m,w)=>Math.exp(-((x-m)*(x-m))/(2*w*w));
/* full: 次のあごが取り口に来るまでに引く長さ。ear: 耳の引っかかり。slip: すべりやすさ */
const make=(full,cur,nx)=>({s:0,v:0,q:0,hold:false,full,cur,nx,popped:0,out:0,
 get e(){return this.s-this.full},get st(){return Math.max(0,this.q-this.s)},
 fric(){const s=this.s,c=this.cur,n=this.nx;let f=c.base+c.sh*g(s,.2,.045)+c.hip*g(s,.72,.06);if(n)f+=n.ear*g(s-this.full,-n.at,.022);return f},
 step(dt){for(let k=Math.ceil(dt/.004),h=dt/k;k--;){const pull=this.hold?230*Math.max(0,this.q-this.s):0;let a=pull-15*this.v;const f=this.fric();
   if(this.v<.015&&pull<f){this.v=0;continue}
   this.v=Math.max(0,this.v+(a-f*.62)*h);this.s+=this.v*h;const lim=this.full+(this.nx?.5:.4);if(this.s>lim){this.s=lim;this.v=0}}}});
/* はなしたあとの判定 */
const judge=e=>{const cm=e*100,a=Math.abs(cm);return e<-.235?'hold':e<-.19?'sink':e>.2?'two':a<1?'just':a<3?'good':e>0?'over':'under'};
R.SIM={make,judge,cl,PEN:25};
})(typeof window!=='undefined'?window:module.exports);
