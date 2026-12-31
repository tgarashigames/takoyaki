/* =====================================================================
   祭りばやしの「絵札」 matsuri-share.js  (v1)
   屋台の結果を1枚の絵（1200×675）にして、Xに出せるようにする部品。

   使い方（屋台の結果画面で）:
     MShare.button()                    // 結果画面に入れるボタンのHTML（id="mshare"）
     MShare.bind(card, {                // ボタンに働きをつける
       text:  'たこ焼き12,300円売れたで。焦げは4個や。',
       url:   'https://tgarashigames.com/takoyaki/',
       file:  'takoyaki',
       draw:  async (c, W, H, U) => { ... }   // 絵札を描く。U は下の道具
     });

   スマホ（画像の共有ができる端末）… 共有画面に画像と文をわたす。Xを選べば画像つきで投稿画面がひらく。
   パソコン ………………………………… 画像をコピーして、Xの投稿画面（文とURL入り）をひらく。貼り付けると画像がつく。
   アプリの中のブラウザなど …………… 画像を長押しで保存してもらい、Xの投稿画面をひらく。
   ===================================================================== */
(function (root) {
  'use strict';
  if (root.MShare) return;
  /* ことば（lib/tg-lang.js）。読みこんでいないページでは日本語のまま */
  const $L = (a, ...v) => root.$L ? root.$L(a, ...v) : a.reduce((x, y, i) => x + v[i - 1] + y), lang = root.TGL ? root.TGL.lang : 'ja';
  const W = 1200, H = 675;
  const TAGS = [$L`祭りばやし`.replace(/\s/g, ''), 'とうがらしGAMES'];
  const X_ACCOUNT = 'tgarashigames';  /* 作者のX。投稿に via @tgarashigames がつく */
  const FONTS = ['"Dela Gothic One"', '"Kiwi Maru"', '"Zen Antique"'];
  const FUDE = '"Dela Gothic One",sans-serif', MARU = lang === 'ko' ? '"Kiwi Maru",sans-serif' : '"Kiwi Maru",serif', KAZU = '"Zen Antique",serif';

  /* ---------- 画面（絵札を見せる窓） ---------- */
  const CSS = `
.ms-btn{display:block;width:100%;margin:10px 0 2px;padding:11px 12px;border:0;border-radius:12px;cursor:pointer;
 background:#111;color:#fff;font:16px/1.2 ${FUDE};letter-spacing:.06em;box-shadow:0 3px 0 rgba(0,0,0,.45),inset 0 0 0 2px rgba(255,255,255,.14)}
.ms-btn:active{transform:translateY(2px);box-shadow:0 1px 0 rgba(0,0,0,.45),inset 0 0 0 2px rgba(255,255,255,.14)}
.ms-btn small{display:block;font:11px/1.3 ${MARU};letter-spacing:0;opacity:.75;margin-top:3px}
.ms-ov{position:fixed;inset:0;z-index:60;background:rgba(4,4,10,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;backdrop-filter:blur(3px)}
.ms-ov[hidden]{display:none}
.ms-ov h2{margin:0;color:#fff6e6;font:20px/1.2 ${FUDE};letter-spacing:.08em}
.ms-ov .ms-pic{width:min(92vw,720px);aspect-ratio:16/9;border-radius:10px;background:#222 center/cover;box-shadow:0 8px 30px rgba(0,0,0,.6);display:grid;place-items:center;color:#fff6e6;font:14px ${MARU};overflow:hidden}
.ms-ov .ms-pic img{width:100%;height:100%;display:block;-webkit-touch-callout:default}
.ms-ov p{margin:0;color:#d9d2c3;font:12px/1.5 ${MARU};text-align:center;max-width:min(92vw,720px)}
.ms-ov .ms-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:min(92vw,720px)}
.ms-ov .ms-row>*{flex:1 1 140px;display:block;text-align:center;text-decoration:none;padding:12px;border-radius:12px;border:0;cursor:pointer;font:15px/1.2 ${FUDE};letter-spacing:.05em}
.ms-ov .ms-x{background:#fff;color:#000}
.ms-ov .ms-dl{background:#3a3226;color:#fff6e6;box-shadow:inset 0 0 0 2px rgba(255,246,230,.25)}
.ms-ov .ms-close{background:none;color:#d9d2c3;font:13px ${MARU};flex:0 0 auto;padding:8px 18px;text-decoration:underline}
.ms-ov .ms-msg{min-height:1.5em;color:#ffe066}`;
  let ov = null, cur = null;
  function ensureUI() {
    if (ov) return ov;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    ov = document.createElement('div'); ov.className = 'ms-ov'; ov.hidden = true;
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', $L`結果の絵札`);
    ov.innerHTML = `<h2>${$L`絵札ができた`}</h2><div class="ms-pic" id="msPic">${$L`描いています…`}</div>
<div class="ms-row"><button class="ms-x" id="msX" type="button">${$L`Xに投稿する`}</button><a class="ms-dl" id="msDl" href="#" download>${$L`画像を保存`}</a></div>
<p class="ms-msg" id="msMsg"></p><p id="msNote"></p>
<button class="ms-close" id="msClose" type="button">${$L`とじる`}</button>`;
    document.body.appendChild(ov);
    ov.querySelector('#msClose').onclick = close;
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !ov.hidden) close(); });
    return ov;
  }
  function close() { if (!ov) return; ov.hidden = true; if (cur && cur.href) { try { URL.revokeObjectURL(cur.href); } catch (e) {} } cur = null; }

  const shareText = o => [o.text, TAGS.map(t => '#' + t).join(' ')].join('\n');
  const intentURL = o => 'https://x.com/intent/post?text=' + encodeURIComponent(shareText(o)) + '&url=' + encodeURIComponent(o.url) + '&via=' + X_ACCOUNT;
  /* noopener をつけると window.open は必ず null を返すので、ひらいたあとで opener を切る */
  /* アクセス解析（lib/tg-ga.js） */
  const track = (o, method, result) => { if (root.tgEvent) root.tgEvent('share', { game_id: o.file || 'matsuri', method, result }); };
  const openX = o => { let w = null; try { w = window.open(intentURL(o), '_blank'); if (w) w.opener = null; } catch (e) {} return w; };
  const touch = () => root.matchMedia('(pointer:coarse)').matches;
  const canFiles = f => { try { return !!(touch() && navigator.canShare && navigator.share && navigator.canShare({ files: [f] })); } catch (e) { return false; } };

  async function open(o, first) {
    ensureUI(); close(); ov.hidden = false;
    ov.querySelector('#msClose').textContent = first ? $L`結果を見る` : $L`とじる`;
    const pic = ov.querySelector('#msPic'), msg = ov.querySelector('#msMsg'), note = ov.querySelector('#msNote');
    const bx = ov.querySelector('#msX'), dl = ov.querySelector('#msDl');
    pic.textContent = $L`描いています…`; msg.textContent = ''; note.textContent = ''; bx.disabled = true; dl.removeAttribute('href');
    const me = cur = { o };
    let blob = null;
    try { blob = await render(o); } catch (e) { blob = null; }
    if (cur !== me) return;
    if (!blob) { pic.textContent = $L`うまく描けませんでした`; bx.disabled = false; bx.onclick = () => { track(o, 'x', openX(o) ? 'opened' : 'fail'); }; return; }
    const name = (o.file || 'matsuri') + '-' + Date.now().toString(36) + '.png';
    const file = new File([blob], name, { type: 'image/png' });
    me.href = URL.createObjectURL(blob);
    pic.innerHTML = ''; const im = new Image(); im.alt = $L`結果の絵札`; im.src = me.href; pic.appendChild(im);
    dl.href = me.href; dl.download = name;
    const sheet = canFiles(file);
    note.textContent = sheet ? $L`次の画面で「X」を選ぶと、画像と文が入ります。`
                             : touch() ? $L`先に、上の画像を長押しして保存してください。Xの投稿画面で、その画像を選べます。`
                             : $L`画像をコピーして、Xの投稿画面をひらきます。そこで貼り付けると、画像がつきます。`;
    bx.disabled = false;
    bx.onclick = async () => {
      msg.textContent = '';
      if (sheet) {
        try { await navigator.share({ files: [file], text: shareText(o) + '\n' + o.url + ' via @' + X_ACCOUNT }); track(o, 'sheet', 'shared'); msg.textContent = $L`おつかれさまでした`; return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
      }
      /* コピーは、Xの画面に移る前に始める（移ったあとでは断られる） */
      let copy = null;
      if (!touch()) { try { copy = navigator.clipboard.write([new root.ClipboardItem({ 'image/png': file })]).then(() => true, () => false); } catch (e) { copy = Promise.resolve(false); } }
      const w = openX(o);
      track(o, 'x', w === null ? 'fail' : 'opened');
      let s = '';
      if (copy) { if (await copy) s = $L`画像をコピーしました。Xの投稿欄に貼り付けてください。`; else { dl.click(); s = $L`画像を保存しました。Xの投稿画面で、その画像を選んでください。`; } }
      msg.textContent = s + (w === null ? $L`Xの投稿画面がひらかないときは、もう一度押してください。` : '');
    };
  }

  /* ---------- 描く道具 ---------- */
  const imgs = {};
  function img(src) {
    if (!imgs[src]) imgs[src] = new Promise(res => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
    return imgs[src];
  }
  function tools(c, used, base) {
    const U = {
      W, H, FUDE, MARU, KAZU, img: src => img((base || '') + src),
      font(px, fam, w) { c.font = (w ? w + ' ' : '') + px + 'px ' + fam; },
      /* 文字を書く（あとで字体を読み込むために、書いた字を覚えておく） */
      text(s, x, y, o = {}) {
        s = String(s); used.push(s);
        c.save();
        if (o.font) c.font = o.font;
        c.textAlign = o.align || 'left'; c.textBaseline = o.base || 'alphabetic';
        if (o.ls) { try { c.letterSpacing = o.ls + 'px'; } catch (e) {} }
        let sc = 1;
        if (o.max) { const w = c.measureText(s).width; if (w > o.max) sc = o.max / w; }
        c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(sc, 1);
        if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 6; c.strokeStyle = o.stroke; c.strokeText(s, 0, 0); }
        if (o.shadow) { c.shadowColor = o.shadow; c.shadowBlur = o.blur || 12; }
        c.fillStyle = o.color || '#fff'; c.fillText(s, 0, 0);
        c.restore();
      },
      rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); },
      /* 夜祭りの空（上が濃い藍、下がほんのり橙） */
      night(top = '#0b0d22', mid = '#1d1533', bot = '#4a1e1a') {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(.6, mid); g.addColorStop(1, bot);
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        const rnd = U.seed(7); c.fillStyle = 'rgba(255,246,230,.55)';
        for (let i = 0; i < 70; i++) { const x = rnd() * W, y = rnd() * H * .55, r = rnd() * 1.6 + .3; c.beginPath(); c.arc(x, y, r, 0, 6.29); c.fill(); }
      },
      /* 提灯の列（上のひも） */
      lanterns(n = 7, y = 36, col = '#e2402b') {
        c.save(); c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, y - 18);
        c.quadraticCurveTo(W / 2, y + 6, W, y - 18); c.stroke();
        for (let i = 0; i < n; i++) {
          const x = (i + .5) * W / n, yy = y - 12 + 18 * Math.sin(Math.PI * (i + .5) / n);
          const g = c.createRadialGradient(x, yy + 18, 2, x, yy + 18, 60); g.addColorStop(0, 'rgba(255,150,60,.35)'); g.addColorStop(1, 'rgba(255,150,60,0)');
          c.fillStyle = g; c.fillRect(x - 60, yy - 40, 120, 120);
          c.fillStyle = col; c.beginPath(); c.ellipse(x, yy + 18, 17, 22, 0, 0, 6.29); c.fill();
          c.fillStyle = 'rgba(255,220,150,.35)'; c.beginPath(); c.ellipse(x - 4, yy + 14, 6, 13, 0, 0, 6.29); c.fill();
          c.fillStyle = '#1a1a1a'; c.fillRect(x - 9, yy - 6, 18, 5); c.fillRect(x - 9, yy + 38, 18, 5);
        }
        c.restore();
      },
      /* 下の帯：「祭りばやし ｜ とうがらしGAMES」と住所 */
      footer(url, dark) {
        c.save(); c.fillStyle = dark ? 'rgba(0,0,0,.55)' : 'rgba(0,0,0,.42)'; c.fillRect(0, H - 52, W, 52);
        U.text($L`祭りばやし`, 34, H - 17, { font: `26px ${FUDE}`, color: '#ffe066', ls: 2, max: 150 });
        U.text('とうがらしGAMES', 196, H - 18, { font: `20px ${FUDE}`, color: '#fff6e6', ls: 1 });
        U.text(url.replace(/^https?:\/\//, '').replace(/\/$/, ''), W - 34, H - 18, { font: `20px ${MARU}`, color: '#d9d2c3', align: 'right' });
        c.restore();
      },
      /* 判子（赤い丸に字） */
      stamp(x, y, r, s, rot = -.18) {
        c.save(); c.translate(x, y); c.rotate(rot); c.globalAlpha = .88;
        c.strokeStyle = '#c8321e'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r, 0, 6.29); c.stroke();
        c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r - 7, 0, 6.29); c.stroke();
        U.text(s, 0, 0, { font: `${Math.round(r * .62)}px ${FUDE}`, color: '#c8321e', align: 'center', base: 'middle', max: r * 1.5 });
        c.restore();
      },
      /* 同じ数からは同じ乱数（絵が毎回少しずつ変わりすぎないように） */
      seed(n) { let s = (n | 0) * 2654435761 >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; },
      yen: n => Math.round(n).toLocaleString('ja-JP')
    };
    return U;
  }
  async function render(o) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); if (!x) return null;
    const used = [];
    await o.draw(x, W, H, tools(x, used, o.base));                 // 1回目：使う字を集める
    if (document.fonts && document.fonts.load) {
      const all = Array.from(new Set(used.join(''))).join('') + '0123456789,';
      try { await Promise.race([Promise.all(FONTS.map(f => document.fonts.load('40px ' + f, all))), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
    }
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    await o.draw(x, W, H, tools(x, [], o.base));                   // 2回目：字体がそろってから描く
    return await new Promise(res => { try { c.toBlob(b => res(b), 'image/png'); } catch (e) { res(null); } });
  }

  root.MShare = {
    version: 2, W, H, TAGS, open, render, shareText, intentURL,
    date() { const d = new Date(); return $L`${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`; },
    button(label = $L`Xにシェア`, sub = $L`結果の絵札をつけて投稿できます`) {
      return `<button class="ms-btn" id="mshare" type="button">${label}<small>${sub}</small></button>`;
    },
    /* 屋台が終わったら、結果画面より先に絵札をひらく（とじると結果画面） */
    bind(card, o) { ensureUI(); const b = card.querySelector('#mshare'); if (b) b.onclick = () => open(o); if (o.auto !== false) open(o, true); }
  };
})(typeof window !== 'undefined' ? window : this);
