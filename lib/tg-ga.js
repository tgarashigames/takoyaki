/* とうがらしGAMES アクセス解析（Google アナリティクス）
   どのページも <head> でこの1本を読むだけ。測定IDはここ1か所。
   本番のドメインのときだけ動く（試し版やパソコンの中では何も送らない）。
   ゲームの開始・終了・シェアは window.tgEvent で送る（tg-record.js を使わない屋台などは各ゲームから直接呼ぶ）。
     tgEvent('game_start', {game_id}) / tgEvent('game_end', {game_id, play_sec}) / tgEvent('share', {game_id, method, result})
   game_start は、トップの「よく遊ばれてる」の並びのために Firestore の stats/plays でもゲームごとに数える。
   無料枠を使いすぎないよう、ページを離れるときにまとめ、10回に1回だけ、10回分として送る（合計はおおよその回数になる）。
   とても多く遊ばれているゲームは、100回に1回だけ、100回分として送る（下の STEP）。 */
(function () {
  'use strict';
  var plays = {};
  window.tgEvent = function (name, p) { if (name === 'game_start' && p && p.game_id) plays[p.game_id] = (plays[p.game_id] || 0) + 1; try { if (typeof window.gtag === 'function') window.gtag('event', name, p); } catch (e) {} };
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

  /* 遊び始めた回数を送る。1回に足せるのは300まで（firebase/firestore.rules の playOk と同じ） */
  var DB = 'projects/takoyaki-56a5a/databases/(default)/documents';
  var KEY = 'AIzaSyDhXs5Cp8OtUlFDW64TVEruo1ig5EHnMiY';
  var STEP = { wrap: 100 };   // 何回に1回送るか。書いていないゲームは10
  function flush() {
    for (var id in plays) {
      var k = STEP[id] || 10, c = plays[id];
      delete plays[id];
      // k回につき1回ぶん。はしたは、その割合のくじで決める（平均すると、遊んだ回数と同じになる）
      var n = Math.min(300, (Math.floor(c / k) + (Math.random() < c % k / k ? 1 : 0)) * k);
      if (!n) continue;
      try {
        navigator.sendBeacon('https://firestore.googleapis.com/v1/' + DB + ':commit?key=' + KEY, JSON.stringify({ writes: [{
          update: { name: DB + '/stats/plays', fields: { _g: { stringValue: id } } },
          updateMask: { fieldPaths: ['_g'] },
          updateTransforms: [{ fieldPath: id, increment: { integerValue: String(n) } }]
        }] }));
      } catch (e) {}
    }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
  window.addEventListener('pagehide', flush);
})();
