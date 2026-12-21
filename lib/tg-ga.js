/* とうがらしGAMES アクセス解析（Google アナリティクス）
   どのページも <head> でこの1本を読むだけ。測定IDはここ1か所。
   本番のドメインのときだけ動く（試し版やパソコンの中では何も送らない）。
   ゲームの開始・終了は lib/tg-record.js が window.gtag があれば送る。 */
(function () {
  'use strict';
  var ID = 'G-6CK5CS0FWT';
  var host = location.hostname;
  if (!/^(www\.)?tgarashigames\.com$/.test(host) || !/^G-[A-Z0-9]+$/.test(ID)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
