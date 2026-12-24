/* =====================================================================
   祭りばやしの「手ざわり」 matsuri-feel.js  (v1)
   4つの屋台で同じように使う、押したときの手ごたえと演出の部品。

   MFeel.buzz('ok')                       短くふるえる（ふるえられる端末だけ）。ok / big / bad
   MFeel.hud({score, time, onTick})       点数がふえたら数字がはねる。残り10秒からは1秒ごとに onTick
   MFeel.fly({src, x, y, to, size})       絵を画面の (x, y) から、要素 to まで山なりに飛ばす
   MFeel.fit(el, w, x)                    浮かぶ文字が幅 w からはみ出さないように、小さくして x に置く
   MFeel.fonts(DATA...)                   とちゅうで出るせりふの字を先に読みこむ（出た瞬間に別の書体にならないように）
   MFeel.count(fn)                        3・2・1 と数えてから fn を呼ぶ（一時停止からの再開）
   MFeel.cancel()                         数えている途中ならやめて true を返す
   ===================================================================== */
(function (root) {
  'use strict';
  if (root.MFeel) return;
  const still = () => !!(root.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
  const anim = (el, frames, opt) => { try { return el.animate(frames, opt) } catch (e) { return null } };

  const BUZZ = { ok: 10, big: [14, 40, 22], bad: [45, 40, 45] };
  function buzz(kind) { try { if (navigator.vibrate) navigator.vibrate(BUZZ[kind] || 10) } catch (e) {} }

  function hud({ score, time, onTick }) {
    let lastBump = 0, lastSec = null;
    new MutationObserver(() => {
      const t = performance.now();
      if (still() || t - lastBump < 90) return;
      lastBump = t;
      anim(score, [{ transform: 'scale(1.22)' }, { transform: 'none' }], { duration: 170, easing: 'ease-out' });
    }).observe(score, { childList: true, characterData: true, subtree: true });
    new MutationObserver(() => {
      const s = +time.textContent;
      if (s === lastSec) return;
      const down = lastSec !== null && s < lastSec;
      lastSec = s;
      if (!down || !(s > 0 && s <= 10)) return;
      if (!still()) anim(time, [{ transform: 'scale(1.45)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
      if (onTick) onTick(s);
    }).observe(time, { childList: true, characterData: true, subtree: true });
  }

  let flying = 0;
  function fly({ src, x, y, to, size = 40, delay = 0, ms = 380 }) {
    if (still() || flying > 14 || !to) return;
    const r = to.getBoundingClientRect(), dx = r.left + r.width / 2 - x, dy = r.top + r.height / 2 - y;
    const i = document.createElement('i');
    i.style.cssText = `position:fixed;z-index:8;pointer-events:none;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;background:url("${src}") center/contain no-repeat;opacity:0`;
    document.body.append(i);
    flying++;
    const done = () => { if (i.isConnected) { i.remove(); flying-- } };
    const lift = Math.min(70, 26 + Math.abs(dy) * .16);
    const a = anim(i, [
      { transform: 'translate(0,0) scale(1)', opacity: 1, easing: 'cubic-bezier(.2,.7,.4,1)' },
      { transform: `translate(${dx * .35}px,${Math.min(0, dy) * .5 - lift}px) scale(1.12)`, opacity: 1, offset: .42, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${dx}px,${dy}px) scale(.45)`, opacity: 1 }], { duration: ms, delay });
    if (a) { a.onfinish = done; a.oncancel = done }
    setTimeout(done, delay + ms + 200);
  }

  function fit(el, w, x) {
    const max = w - 12;
    if (el.offsetWidth > max) el.style.fontSize = Math.max(14, Math.floor(parseFloat(getComputedStyle(el).fontSize) * max / el.offsetWidth)) + 'px';
    const h = el.offsetWidth / 2 + 6;
    el.style.left = (h * 2 < w ? Math.max(h, Math.min(w - h, x)) : w / 2) + 'px';
  }
  function fonts(...data) {
    try {
      const s = [...new Set(JSON.stringify(data) + '0123456789+−×！？。、…連続問秒点数実績解除：新残')].join('');
      /* 使う字だけを1つにまとめた小さいファイルを頼む */
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap&text=' + encodeURIComponent(s);
      l.onload = () => document.fonts.load('20px "Dela Gothic One"', s);
      document.head.append(l);
    } catch (e) {}
  }

  let box = null, timer = 0;
  function cancel() {
    if (!box) return false;
    clearTimeout(timer); box.remove(); box = null; return true;
  }
  function count(fn) {
    cancel();
    box = document.createElement('div');
    box.setAttribute('role', 'status');
    box.style.cssText = 'position:fixed;inset:0;z-index:8;display:grid;place-items:center;pointer-events:none;background:rgba(6,6,12,.28);font:120px/1 "Dela Gothic One",sans-serif;color:#ffe066;-webkit-text-stroke:14px rgba(20,10,5,.9);paint-order:stroke fill';
    const b = document.createElement('b');
    b.style.fontWeight = '400';
    box.append(b); document.body.append(box);
    let n = 3;
    (function tick() {
      if (n === 0) { cancel(); fn(); return }
      b.textContent = n--;
      if (!still()) anim(b, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .3 }, { transform: 'scale(.94)', opacity: 1 }], { duration: 560, easing: 'ease-out' });
      timer = setTimeout(tick, 560);
    })();
  }

  root.MFeel = { buzz, hud, fly, fit, fonts, count, cancel };
})(window);
