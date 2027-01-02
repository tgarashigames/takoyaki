/* とうがらしGAMES 脱出ゲームの「あなたは○人目の脱出です」の絵（どの脱出ゲームでも同じものを使う）

   使い方（脱出した瞬間に start、結果の画面を出したら paint）：
     const esc = TGEscape.start('jinja');             // 数え始める。返ってきたものは番号が決まると中身が変わる
     TGEscape.paint(canvas, esc, {secs: 83});          // 1200×675 の canvas に描く。番号が決まると描き直す
     esc.on(e => { ... e.n ... });                     // 番号が決まったとき（e.state が 'ok' か 'fail'）に呼ばれる

   数え方：
   - 本番（tgarashigames.com）でだけ数える。Firestore の stats/plays の「<ゲームのid>esc」を1つ足し、
     足したあとの値をそのまま番号にする（書きこみ1回だけ。読みこみはしない）。
     stats/plays の書きこみのきまり（firebase/firestore.rules の playOk）の中でできるので、ルールの書きかえはいらない。
   - その端末で一度番号をもらったら、ゲームごとに localStorage に残す。2回目からは数えずに同じ番号を出す。
   - 通信できないとき（8秒たっても返事がないとき）は、番号なしの絵にする。そのときは数えていないので、
     次に脱出したときにもう一度もらいに行く。返事があとから来たら、その番号で描き直す。
   - 本番以外（確認用のアドレスなど）では数えずに、今の数を読むだけにして「次の番号」を出す。
   - 試し版（<meta name="tg-preview">）は外と通信できないので、window.TG_ESC_SAMPLE = {<id>: 今の数} を使う。
   - 自分の数え方をもつゲーム（瓶の中の、この部屋）は start の2つ目に {bump, peek} を渡す。
     bump() は数えて番号を返す（本番）、peek() は数えずに次の番号を返す（本番以外）。 */
(function (root) {
  'use strict';
  const DB = 'projects/takoyaki-56a5a/databases/(default)/documents';
  const API = 'https://firestore.googleapis.com/v1/';
  const KEY = 'AIzaSyDhXs5Cp8OtUlFDW64TVEruo1ig5EHnMiY';
  const LIVE = /^(www\.)?tgarashigames\.com$/.test(location.hostname);
  const PREVIEW = !!document.querySelector('meta[name="tg-preview"]');
  const WAIT = 8000;
  const W = 1200, H = 675;
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* stats/plays の「<id>esc」を1つ足して、足したあとの値を返す */
  async function bumpPlays(id) {
    const f = id + 'esc';
    const r = await fetch(API + DB + ':commit?key=' + KEY, { method: 'POST', body: JSON.stringify({ writes: [{
      update: { name: DB + '/stats/plays', fields: { _g: { stringValue: f } } },
      updateMask: { fieldPaths: ['_g'] },
      updateTransforms: [{ fieldPath: f, increment: { integerValue: '1' } }]
    }] }) });
    if (!r.ok) throw new Error('commit ' + r.status);
    const d = await r.json();
    const v = +(((d.writeResults || [])[0] || {}).transformResults || [{}])[0].integerValue;
    if (!(v > 0)) throw new Error('no number');
    return v;
  }
  /* 数えずに、次の番号（今の数 + 1）を返す */
  async function peekPlays(id) {
    const f = id + 'esc';
    const r = await fetch(API + DB + '/stats/plays?key=' + KEY + '&mask.fieldPaths=' + f);
    if (!r.ok) throw new Error('get ' + r.status);
    const d = await r.json();
    return (+((d.fields || {})[f] || {}).integerValue || 0) + 1;
  }

  function start(id, opt) {
    opt = opt || {};
    const fns = [];
    const esc = { id, state: 'wait', n: null, again: false, preview: false, on(fn) { fns.push(fn); if (esc.state !== 'wait') fn(esc); return esc; } };
    const done = (state, n) => {
      if (esc.state === 'ok') return;
      esc.state = state; if (n) esc.n = n;
      fns.forEach(fn => { try { fn(esc); } catch (e) {} });
    };
    const k = 'tg-escape-' + id, old = +ls.get(k);
    if (old > 0) { esc.again = true; done('ok', old); return esc; }
    if (PREVIEW) {
      esc.preview = true;
      const s = (root.TG_ESC_SAMPLE || {})[id];
      if (s >= 0) done('ok', s + 1); else done('fail');
      return esc;
    }
    let p;
    if (LIVE) p = (opt.bump ? opt.bump() : bumpPlays(id)).then(n => { if (n > 0) ls.set(k, String(n)); return n; });
    else { esc.preview = true; p = opt.peek ? opt.peek() : peekPlays(id); }
    p.then(n => n > 0 ? done('ok', n) : done('fail'), () => done('fail'));
    setTimeout(() => { if (esc.state === 'wait') done('fail'); }, WAIT);
    return esc;
  }

  /* ---------- 絵の見た目（ゲームごと） ---------- */
  const MINCHO = '"Shippori Mincho","Hiragino Mincho ProN","Yu Mincho",serif';
  const GOTHIC = '"Dela Gothic One","Hiragino Kaku Gothic StdN","Noto Sans JP",sans-serif';
  /* 絵の言葉。lib/tg-lang.js を読みこんでいるゲームでは、端末の言語（ja・ko・en）で描く */
  const lang = () => (root.TGL ? TGL.lang : 'ja');
  const L = (ja, ko, en) => lang() === 'ko' ? ko : lang() === 'en' ? en : ja;
  const unit = n => L('人目', '번째', n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const title = look => L(look.title, look.ko || look.title, look.en || look.title);
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const LOOKS = {
    /* 神社からの脱出：祭りの夜。提灯の列と赤い鳥居、生成りの絵馬 */
    jinja: {
      title: '神社からの脱出', ko: '여우 사당에서 탈출', en: 'Escape the Fox Shrine', url: 'tgarashigames.com/jinja/',
      font: GOTHIC, numFont: '"Zen Antique","Hiragino Mincho ProN",serif',
      fonts: ['40px "Dela Gothic One"', '40px "Zen Antique"'],
      ink: '#2a1408', num: '#c8171e', soft: '#7a4a24', paper: '#f6ead0', edge: '#5a3416', bar: '#c8171e', barInk: '#fff6e0',
      back(c) {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120c2e'); g.addColorStop(.7, '#2c1d52'); g.addColorStop(1, '#4a2238');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        const r = rnd(7); c.fillStyle = 'rgba(255,240,210,.7)';
        for (let i = 0; i < 60; i++) { c.globalAlpha = .3 + r() * .6; c.fillRect(r() * W, r() * 260, 2, 2); } c.globalAlpha = 1;
        /* 鳥居 */
        c.fillStyle = '#b3141c';
        c.fillRect(130, 150, 940, 40); c.beginPath(); c.moveTo(100, 150); c.quadraticCurveTo(600, 118, 1100, 150); c.lineTo(1100, 132); c.quadraticCurveTo(600, 96, 100, 132); c.fill();
        c.fillRect(190, 225, 820, 26); c.fillRect(255, 160, 46, 520); c.fillRect(899, 160, 46, 520);
        /* 提灯 */
        c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 46); c.quadraticCurveTo(600, 96, W, 46); c.stroke();
        for (let i = 0; i < 10; i++) {
          const x = 60 + i * 120, t = x / W, y = 46 + (1 - (2 * t - 1) ** 2) * 25 + 22;
          const glow = c.createRadialGradient(x, y, 4, x, y, 60); glow.addColorStop(0, 'rgba(255,170,80,.55)'); glow.addColorStop(1, 'rgba(255,170,80,0)');
          c.fillStyle = glow; c.fillRect(x - 60, y - 60, 120, 120);
          c.fillStyle = i % 2 ? '#fff1d6' : '#e4412c'; c.beginPath(); c.ellipse(x, y, 17, 22, 0, 0, 7); c.fill();
          c.fillStyle = '#2a1408'; c.fillRect(x - 10, y - 25, 20, 5); c.fillRect(x - 10, y + 20, 20, 5);
        }
      },
      plate(c, x, y, w, h) { /* 絵馬の形 */
        c.beginPath(); c.moveTo(x, y + 70); c.lineTo(x + 70, y); c.lineTo(x + w - 70, y); c.lineTo(x + w, y + 70); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath();
        c.fillStyle = this.paper; c.fill(); c.lineWidth = 10; c.strokeStyle = this.edge; c.stroke();
        c.fillStyle = '#c8171e'; c.beginPath(); c.arc(x + w / 2, y + 30, 9, 0, 7); c.fill();
      }
    },
    /* 影だけの美術館：閉館後の展示室。月の窓、額縁の影、作品の札 */
    kage: {
      title: '影だけの美術館', ko: '그림자만 남은 미술관', en: 'The Museum of Shadows', url: 'tgarashigames.com/kage/', px: 170, pw: 680,
      font: MINCHO, numFont: MINCHO, fonts: ['700 40px "Shippori Mincho"'],
      ink: '#1c1a24', num: '#1c1a24', soft: '#6b6476', paper: '#f4ead8', edge: '#e9b765', bar: '#15172b', barInk: '#e9b765',
      back(c) {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0d1a'); g.addColorStop(1, '#1b1e36');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        /* 月の光の窓と、床にのびる光 */
        c.fillStyle = 'rgba(190,205,255,.08)'; c.beginPath(); c.moveTo(930, 60); c.lineTo(1090, 60); c.lineTo(1200, 620); c.lineTo(760, 620); c.fill();
        c.fillStyle = '#c9d4ff'; c.globalAlpha = .55; c.fillRect(935, 60, 150, 200); c.globalAlpha = 1;
        c.fillStyle = '#0b0d1a'; c.fillRect(1005, 60, 8, 200); c.fillRect(935, 155, 150, 8);
        /* 壁の額縁（影だけ） */
        c.strokeStyle = 'rgba(233,183,101,.35)'; c.lineWidth = 6;
        [[50, 110, 150, 190], [60, 360, 130, 160]].forEach(([x, y, w, h]) => c.strokeRect(x, y, w, h));
        c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(64, 124, 122, 162);
        /* 腕を上げた像の影 */
        c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(1060, 420, 34, 40, 0, 0, 7); c.fill();
        c.fillRect(1030, 455, 62, 160); c.save(); c.translate(1080, 470); c.rotate(-.9); c.fillRect(0, -10, 110, 20); c.restore();
        c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(0, 600, W, 75);
      },
      plate(c, x, y, w, h) { /* 作品の札 */
        c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x + 10, y + 14, w, h);
        c.fillStyle = this.paper; c.fillRect(x, y, w, h);
        c.lineWidth = 3; c.strokeStyle = this.edge; c.strokeRect(x + 16, y + 16, w - 32, h - 32);
      }
    },
    /* 蔵からの脱出：夕方の白壁の蔵。左は今、右は昔の色。古い帳面の紙 */
    kura: {
      title: '蔵からの脱出', ko: '곳간에서 탈출', en: 'Escape the Old Storehouse', url: 'tgarashigames.com/kura/',
      font: MINCHO, numFont: MINCHO, fonts: ['700 40px "Shippori Mincho"'],
      ink: '#2a1d12', num: '#a8402c', soft: '#7a6442', paper: '#efe4c8', edge: '#5a4526', bar: '#1a110b', barInk: '#f6e6c6',
      back(c) {
        const side = (path, sky0, sky1, wall, tile, beam, line) => {
          c.save(); c.beginPath(); path.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.clip();
          const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky0); g.addColorStop(1, sky1); c.fillStyle = g; c.fillRect(0, 0, W, H);
          c.fillStyle = wall; c.fillRect(90, 170, 1020, 505);   /* 白壁 */
          c.fillStyle = beam; c.beginPath(); c.moveTo(30, 190); c.lineTo(600, 20); c.lineTo(1170, 190); c.lineTo(1170, 222); c.lineTo(600, 56); c.lineTo(30, 222); c.fill();
          c.fillStyle = wall; c.beginPath(); c.moveTo(90, 206); c.lineTo(600, 56); c.lineTo(1110, 206); c.fill();
          c.beginPath(); c.rect(90, 470, 1020, 205); c.clip(); c.fillStyle = tile; c.fillRect(90, 470, 1020, 205);   /* なまこ壁 */
          c.strokeStyle = line; c.lineWidth = 9; c.beginPath(); for (let x = -115; x < 1200; x += 102) { c.moveTo(x, 470); c.lineTo(x + 205, 675); c.moveTo(x + 205, 470); c.lineTo(x, 675); } c.stroke();
          c.restore();
        };
        side([[0, 0], [640, 0], [560, H], [0, H]], '#4a5258', '#8b8f8c', '#b4b1a6', '#33363a', '#24201d', '#9a988f');
        side([[640, 0], [W, 0], [W, H], [560, H]], '#e07a34', '#f7c76e', '#f3dfb4', '#4b3327', '#4a2412', '#f0dcb2');
        c.strokeStyle = 'rgba(255,240,200,.9)'; c.lineWidth = 5; c.beginPath(); c.moveTo(640, 0); c.lineTo(560, H); c.stroke();
      },
      plate(c, x, y, w, h) { /* 古い帳面 */
        c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x + 9, y + 13, w, h);
        c.fillStyle = this.paper; c.fillRect(x, y, w, h);
        c.fillStyle = 'rgba(120,88,40,.10)'; for (let i = 1; i < 12; i++) c.fillRect(x + i * w / 12, y + 18, 2, h - 36);
        c.lineWidth = 3; c.strokeStyle = this.edge; c.strokeRect(x + 7, y + 7, w - 14, h - 14);
      }
    },
    /* 瓶の中の、この部屋：手のひらの瓶。瓶に入れた手紙 */
    bottle: {
      title: '瓶の中の、この部屋', ko: '병 속의 이 방', en: 'This Room, in a Bottle', url: 'tgarashigames.com/bottle/',
      font: MINCHO, numFont: MINCHO, fonts: ['700 40px "Shippori Mincho"'],
      ink: '#1d2a33', num: '#123f5c', soft: '#6a6052', paper: '#efe4cc', edge: '#9a8a6a', bar: '#0d1a22', barInk: '#fff6e6',
      back(c) {
        const g = c.createRadialGradient(600, 300, 60, 600, 340, 760); g.addColorStop(0, '#24485a'); g.addColorStop(1, '#070b10');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        /* 大きな瓶の輪郭 */
        c.save(); c.translate(600, 330); c.rotate(-.12);
        c.lineWidth = 10; c.strokeStyle = 'rgba(200,235,240,.35)'; c.fillStyle = 'rgba(160,210,220,.08)';
        c.beginPath(); c.moveTo(-70, -300); c.lineTo(70, -300); c.lineTo(70, -230); c.quadraticCurveTo(470, -180, 470, 40); c.lineTo(470, 230); c.quadraticCurveTo(470, 300, 400, 300);
        c.lineTo(-400, 300); c.quadraticCurveTo(-470, 300, -470, 230); c.lineTo(-470, 40); c.quadraticCurveTo(-470, -180, -70, -230); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#8a5a34'; c.fillRect(-62, -340, 124, 54);
        c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 14; c.beginPath(); c.moveTo(-420, 60); c.quadraticCurveTo(-420, -120, -230, -190); c.stroke();
        c.restore();
        const r = rnd(3); for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(220,240,245,' + (.12 + r() * .2) + ')'; c.beginPath(); c.arc(r() * W, 380 + r() * 260, 2 + r() * 7, 0, 7); c.fill(); }
      },
      plate(c, x, y, w, h) { /* 瓶の手紙（巻いた紙） */
        c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x + 8, y + 12, w, h);
        c.fillStyle = this.paper; c.fillRect(x, y, w, h);
        c.fillStyle = '#d9c9a6'; c.fillRect(x - 14, y - 6, 28, h + 12); c.fillRect(x + w - 14, y - 6, 28, h + 12);
        c.fillStyle = 'rgba(120,90,50,.08)'; for (let i = 0; i < 6; i++) c.fillRect(x, y + 40 + i * 60, w, 2);
      }
    }
  };
  const DEF = Object.assign({}, LOOKS.kage, { title: '', url: 'tgarashigames.com/' });

  /* ---------- 描く ---------- */
  function draw(cv, esc, look, x) {
    const c = cv.getContext('2d');
    cv.width = W; cv.height = H;
    c.save(); look.back(c); c.restore();
    const px = look.px || 230, py = 92, pw = look.pw || 740, ph = 440;
    c.save(); look.plate(c, px, py, pw, ph); c.restore();
    const text = (t, y, size, col, font, max) => {
      c.font = size + 'px ' + font; const w = c.measureText(t).width, m = max || pw - 90;
      if (w > m) c.font = Math.floor(size * m / w) + 'px ' + font;
      c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, px + pw / 2, y);
    };
    const F = look.font, mid = px + pw / 2;
    text(title(look), py + 70, 30, look.soft, F);
    if (esc.state === 'ok' && esc.n) {
      text(L('あなたは', '당신은', 'You are the'), py + 118, 42, look.ink, F);
      /* 番号は大きく、「人目」は小さく、並べて真ん中に */
      const un = unit(esc.n);
      const num = esc.n.toLocaleString('ja-JP');
      let ns = 176; c.font = ns + 'px ' + look.numFont; let nw = c.measureText(num).width;
      c.font = '62px ' + F; const uw = c.measureText(un).width;
      if (nw + uw + 16 > pw - 80) { ns = Math.floor(ns * (pw - 96 - uw) / nw); c.font = ns + 'px ' + look.numFont; nw = c.measureText(num).width; }
      const x0 = mid - (nw + uw + 16) / 2, by = py + 305;
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.fillStyle = look.num; c.font = ns + 'px ' + look.numFont; c.fillText(num, x0, by);
      c.fillStyle = look.ink; c.font = '62px ' + F; c.fillText(un, x0 + nw + 16, by);
      text(L('の脱出です', '탈출자입니다', 'to escape'), py + 368, 46, look.ink, F);
      const note = esc.preview ? L('試し版：数えずに、次の人の番号を出しています', '시험판: 세지 않고 다음 번호를 보여 줍니다', 'Test page: shows the next number without counting') : esc.again ? L('はじめて脱出したときの番号', '처음 탈출했을 때의 번호', 'Your number from your first escape') : (x && x.sub) || '';
      if (note) text(note, py + 414, 24, esc.preview ? '#b3141c' : look.soft, F);
    } else if (esc.state === 'wait') {
      text(L('あなたは', '당신은', 'You are the'), py + 132, 42, look.ink, F);
      text('……', py + 240, 120, look.soft, look.numFont);
      text(L('何人目の脱出か、数えています', '몇 번째 탈출인지 세는 중', 'Counting the escapes'), py + 345, 34, look.soft, F);
    } else {
      text(L('脱出成功', '탈출 성공', 'Escaped'), py + 225, 120, look.num, F);
      text(L('番号は、通信できるときに脱出すると出ます', '번호는 인터넷에 연결된 채 탈출하면 나옵니다', 'Escape while online to get your number'), py + 345, 28, look.soft, F);
    }
    /* 下の帯 */
    c.fillStyle = look.bar; c.fillRect(0, H - 64, W, 64);
    c.fillStyle = look.barInk; c.textBaseline = 'middle';
    c.font = '28px ' + GOTHIC; c.textAlign = 'left'; c.fillText('とうがらしGAMES', 40, H - 32);
    c.font = '24px ' + GOTHIC; c.textAlign = 'right';
    const t = x && x.secs != null ? L('かかった時間 ', '걸린 시간 ', 'Time ') + Math.floor(x.secs / 60) + L('分', '분 ', 'm ') + Math.floor(x.secs % 60) + L('秒　', '초　', 's　') : '';
    c.fillText(t + look.url, W - 40, H - 32);
  }
  function label(esc, look) {
    return title(look) + L('。', '. ', '. ') + (esc.state === 'ok' && esc.n ? L('あなたは' + esc.n + '人目の脱出です', '당신은 ' + esc.n + '번째 탈출자입니다', 'You are number ' + esc.n + ' to escape') : esc.state === 'wait' ? L('何人目の脱出か、数えています', '몇 번째 탈출인지 세는 중', 'Counting the escapes') : L('脱出成功', '탈출 성공', 'Escaped'));
  }
  async function fontsReady(look) {
    if (!document.fonts || !document.fonts.load) return;
    try { await Promise.race([Promise.all(['28px "Dela Gothic One"'].concat(look.fonts || []).map(f => document.fonts.load(f, 'あなたは人目の脱出です0123456789'))), new Promise(r => setTimeout(r, 1500))]); } catch (e) {}
  }
  /* canvas に描く。番号が決まったら描き直す。同じ canvas に何回呼んでもよい */
  function paint(cv, esc, x) {
    if (!cv || !esc) return;
    const look = LOOKS[esc.id] || Object.assign({}, DEF, { title: (x && x.title) || '' });
    const go = async () => {
      const k = cv.__tgEsc = (cv.__tgEsc || 0) + 1;
      draw(cv, esc, look, x);
      await fontsReady(look);
      if (cv.__tgEsc === k) draw(cv, esc, look, x);
      cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', label(esc, look));
    };
    go();
    if (!cv.__tgEscOn) { cv.__tgEscOn = 1; esc.on(() => { if (cv.isConnected) go(); }); }
  }

  root.TGEscape = { start, paint, LOOKS, live: LIVE };
})(window);
