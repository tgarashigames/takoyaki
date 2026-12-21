/* とうがらしGAMES アクセス解析（Google アナリティクス）
   どのページも <head> でこの1本を読むだけ。測定IDはここ1か所。
   本番のドメインのときだけ動く（試し版やパソコンの中では何も送らない）。
   ゲームの開始・終了は lib/tg-record.js が window.gtag があれば送る。 */
(function () {
  'use strict';
  var ID = 'GTM-NLF7XQ92';
  var host = location.hostname;
  if (!/^(www\.)?tgarashigames\.com$/.test(host) || !/^GTM-[A-Z0-9]+$/.test(ID) || ID === 'GTM-XXXXXXXX') return;
  /* Google の今の標準の入れ方（gtm.js、config は使わない） */
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID;
  document.head.appendChild(s);
})();
