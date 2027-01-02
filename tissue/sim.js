/* 決まり。人を引っぱる力、引っかかり、次の人の頭の出かた。見た目は知らない（src/bot.cjs で難しさを確かめる）
   長さは m（人の身長 1.5〜1.8）。e = 次の人のあごが、取り口から何m上にあるか。0がちょうど */
(function(R){
const cl=(x,a,b)=>x<a?a:x>b?b:x,g=(x,m,w)=>Math.exp(-((x-m)*(x-m))/(2*w*w));
/* slow: わくのあたりで進みがゆるむ強さ。あとの人ほど小さくして、むずかしくする */
/* stop: 練習用。わくに合ったところで止まり、引いても先へ行かない */
/* full: 次のあごが取り口に来るまでに引く長さ。ear: 耳の引っかかり。slip: すべりやすさ */
/* FIT: 顔がわくに合ったところの、軽い手ごたえ。OK,JUST: きれいに取れたとみなすずれ(m) */
const FIT=16,OK=.035,JUST=.012;
const make=(full,cur,nx,slow=2,stop=false)=>({s:0,v:0,q:0,hold:false,slow,full,cur,nx,popped:0,out:0,
 get e(){return this.s-this.full},get st(){return Math.max(0,this.q-this.s)},
 fric(){const s=this.s,c=this.cur,n=this.nx;let f=c.base+c.sh*g(s,.2,.045)+c.hip*g(s,.72,.06);if(n)f+=n.ear*g(s-this.full,-n.at,.022)+FIT*g(s-this.full,.004,.016);return f},
 step(dt){for(let k=Math.ceil(dt/.004),h=dt/k;k--;){if(stop&&this.e>-.012)this.q=Math.min(this.q,this.s+.02);const pull=this.hold?230*Math.max(0,this.q-this.s):0;let a=pull-15*this.v*(this.nx?1+slow*g(this.e,0,.045):1);const f=this.fric();
   if(this.v<.015&&pull<f){this.v=0;continue}
   this.v=Math.max(0,this.v+(a-f*.62)*h);this.s+=this.v*h;const lim=this.full+(this.nx?.5:.4);if(this.s>lim){this.s=lim;this.v=0}}}});
/* はなしたあとの判定 */
const judge=e=>{const cm=e*100,a=Math.abs(cm);return e<-.235?'hold':e<-.19?'sink':e>.2?'two':a<JUST*100?'just':a<OK*100?'good':e>0?'over':'under'};
R.SIM={make,slow:k=>[6,5,3.6,2.8,2.3,1.9,1.6,1.4,1.2,1][k]||1,judge,cl,OK,JUST};
})(typeof window!=='undefined'?window:module.exports);
