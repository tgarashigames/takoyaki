/* とうがらしGAMES 共通：ことば（日本語・韓国語・英語）
   見ている人の言語設定で決まる。日本語→日本語、韓国語→韓国語、それ以外→英語。?lang=ko のように書くと選べて、そのタブではほかのゲームへ移っても続く。
   言語のボタン（地球の印）で選んだ言葉は、その端末に残り、次に開いたときも使う（localStorage の 'tg-lang'）。

   言語のボタン（このファイルを読みこむと、自動で出る）:
     ゲーム           … 「‹ とうがらしGAMES」の横の、空いている所に出る。遊んでいる間と結果画面では消える。書くことはない
     ゲーム以外のページ … <script src="lib/tg-lang.js" data-lang=".top .wrap"></script>  data-lang は、ボタンを入れる場所。リンクを書くと、そのすぐ後ろ
     日本語だけのページ … さらに data-ja-only を付ける。選んだあとに「このページは日本語だけ」と知らせる

   使い方（lib/tg-record.js のあとに読みこむ）:
     <script src="../lib/tg-lang.js"></script><script src="lang.js"></script>
     lang.js … TGL.add({'もう一度': ['다시 하기', 'Try again'], '{0}回裂いた': [n => …, '{0} rips']}, {title: ['韓国語の題名', '英語の題名']});
     ゲーム  … $L`もう一度`  $L`${n}回裂いた`                      // $L は TGL.t の短い名前。訳がなければ日本語のまま出る
     TGL.tags('랩끝어디', 'WheresTheEnd')                          // Xのハッシュタグ。日本語のときは null（題名がそのまま使われる）
   index.html に書いてある文（ボタンなど）は、add したときに訳へ入れかわる。HTML には日本語だけを書けばよい。
   検索の巡回は英語の設定で来るので、日本語のまま見せる（ページの題名と説明が日本語のため）。 */
(function (root) {
  'use strict';
  if (root.TGL) return;
  const ME = typeof document !== 'undefined' ? document.currentScript : null;
  let q = null, kept = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  try { if (q) sessionStorage.setItem('tg-lang', q); else kept = sessionStorage.getItem('tg-lang'); } catch (e) {}
  try { if (!q && !kept) kept = localStorage.getItem('tg-lang'); } catch (e) {}   // 言語のボタンで選んだ言葉
  const nav = root.navigator || {}, bot = /bot|crawl|spider|slurp|lighthouse/i.test(nav.userAgent || '');
  const l = String(q || kept || (bot ? 'ja' : nav.language) || 'ja').toLowerCase();
  const lang = /^ja/.test(l) ? 'ja' : /^ko/.test(l) ? 'ko' : 'en', at = lang === 'ko' ? 0 : 1, words = Object.assign(Object.create(null), {
    /* どのゲームにも出る言葉。ゲームの lang.js に同じ文があれば、そちらが勝つ */
    '「{0}」': ['‘{0}’', '“{0}”'], 'もう一度': ['다시 하기', 'Try again'], 'もう一回': ['다시 하기', 'Try again'], 'タップでスタート': ['탭해서 시작', 'Tap to start'], 'タップでもう一回': ['탭해서 다시 하기', 'Tap to try again'],
    'ランキング': ['랭킹', 'Ranking'], 'Xにシェア': ['X에 공유', 'Share on X'], 'シェアした': ['공유했다', 'Shared'], 'シェアした！': ['공유했다!', 'Shared!'], 'コピーした': ['복사했다', 'Copied'], 'コピーした！': ['복사했다!', 'Copied!'], 'できなかった': ['실패했다', 'Didn’t work'],
    '音を消す': ['소리 끄기', 'Sound off'], '音を出す': ['소리 켜기', 'Sound on'], '音 あり': ['소리 켜짐', 'Sound: on'], '音 なし': ['소리 꺼짐', 'Sound: off'], '閉じる': ['닫기', 'Close'],
    'ゆうえんちへ': ['놀이공원으로', 'To the park'], 'ゆうやけ遊園地へ戻る': ['노을 놀이공원으로 돌아가기', 'Back to Sunset Park'],
    'この端末では表示できませんでした。': ['이 기기에서는 표시할 수 없습니다.', 'This device can’t show the game.']
  });

  const look = (key, v) => {
    const w = lang !== 'ja' && words[key];
    /* タグの入った文は、まるごとの訳がなければ、タグの間の文を1つずつ訳す */
    const s = w ? w[at] : lang !== 'ja' && key.includes('<') ? key.replace(/(^|>)([^<>]+)(?=<|$)/g, (m, a, x) => a + (words[x] ? look(x, v) : x)) : key;
    return typeof s === 'function' ? String(s(...v)) : s.replace(/\{(\d+)\}/g, (m, i) => v[i]);
  };
  const t = (a, ...v) => look(Array.isArray(a) ? a.reduce((x, y, i) => x + '{' + (i - 1) + '}' + y) : String(a), v);
  /* 書いてある文を訳に入れかえる。前後の空白は残す */
  function page(el) {
    if (lang === 'ja' || !el) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const p = n.parentNode && n.parentNode.nodeName; if (p === 'SCRIPT' || p === 'STYLE') continue;
      const s = n.data.trim(); if (s && words[s]) n.data = n.data.replace(s, () => look(s, []));
    }
    el.querySelectorAll('[aria-label],[alt],[placeholder],[title]').forEach(e => ['aria-label', 'alt', 'placeholder', 'title'].forEach(k => {
      const s = e.getAttribute(k); if (s && words[s]) e.setAttribute(k, look(s, []));
    }));
  }
  function add(more, opt) {
    Object.assign(words, more);
    if (lang === 'ja') return;
    document.documentElement.lang = lang;
    if (lang === 'ko') Object.assign(document.documentElement.style, {wordBreak: 'keep-all', overflowWrap: 'break-word'});   // 韓国語は単語の途中で折り返さない
    if (opt && opt.title) document.title = opt.title[at] + '｜とうがらしGAMES';
    page(document.body);
    if (document.readyState === 'loading' && !add.on) { add.on = 1; document.addEventListener('DOMContentLoaded', () => page(document.body)); }   // <head> で読みこんだとき
  }
  if (root.TG && root.TG.setLang) root.TG.setLang(lang);
  /* 絵の中で文を折り返すときの切れ目。日本語は1文字ずつ、ほかは単語ごと */
  const chunks = s => lang === 'ja' ? [...s] : String(s).match(/\s*\S+\s*/g) || [];
  root.$L = t;
  root.TGL = { lang, t, add, page, chunks, tags: (ko, en) => lang === 'ja' ? null : [lang === 'ko' ? ko : en, 'とうがらしGAMES'] };

  /* ---------- 言語のボタン ----------
     ページの見た目の決まりに巻きこまれないよう、shadow の中に作る */
  if (!ME) return;
  const into = ME.dataset.lang || '', jaOnly = 'jaOnly' in ME.dataset, NAMES = [['ja', '日本語'], ['ko', '한국어'], ['en', 'English']];
  const ONLY = { ko: ['이 페이지는 일본어만 있습니다. 게임은 한국어로 나옵니다.', '게임 보러 가기'], en: ['This page is only in Japanese. The games will be in English.', 'See the games'] };
  const CSS = `:host{all:initial}
button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button:focus-visible{outline:3px solid #e8112d;outline-offset:2px}
#b{display:flex;align-items:center;justify-content:center;width:100%;height:100%}
#b svg{width:22px;height:22px;display:block}
dialog{box-sizing:border-box;width:min(300px,calc(100vw - 40px));padding:18px;border:0;border-radius:16px;background:#fff;color:#1b1411;font:700 17px/1.5 system-ui,-apple-system,"Hiragino Sans","Noto Sans JP","Noto Sans KR",sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.45)}
dialog::backdrop{background:rgba(0,0,0,.55)}
p{margin:0 0 12px;text-align:center;font-size:14px;word-break:keep-all;overflow-wrap:anywhere}
.o{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin-top:8px;border:2px solid #1b1411;border-radius:12px;text-align:center}
.o[aria-pressed=true]{background:#1b1411;color:#fff}`;
  let host = null, box = null;
  function pick(l) {
    try { sessionStorage.removeItem('tg-lang'); } catch (e) {}
    try { localStorage.setItem('tg-lang', l); } catch (e) { try { sessionStorage.setItem('tg-lang', l); } catch (e) {} }
    if (root.tgEvent) try { root.tgEvent('lang_pick', { lang: l }); } catch (e) {}
    if (jaOnly && ONLY[l]) {
      box.innerHTML = '<p></p><button class="o" type="button" aria-pressed="true"></button>'; box.lang = l;
      box.firstChild.textContent = ONLY[l][0]; box.lastChild.textContent = ONLY[l][1];
      box.lastChild.onclick = () => { location.href = new URL('../', ME.src).href; };
      return;
    }
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u.href); }
    location.reload();
  }
  function choose() {
    let now = lang; try { if (jaOnly) now = localStorage.getItem('tg-lang') || lang; } catch (e) {}
    box.removeAttribute('lang');
    box.innerHTML = '<p>言語・언어・Language</p>' + NAMES.map(([l, n]) => `<button class="o" type="button" lang="${l}" data-l="${l}" aria-pressed="${l === now}">${n}</button>`).join('');
    box.querySelectorAll('.o').forEach(b => { b.onclick = () => { if (b.dataset.l === now && !jaOnly) shut(); else if (jaOnly && b.dataset.l === 'ja') { pick0('ja'); shut(); } else pick(b.dataset.l); }; });
    if (box.showModal) box.showModal(); else box.setAttribute('open', '');
  }
  const pick0 = l => { try { sessionStorage.removeItem('tg-lang'); localStorage.setItem('tg-lang', l); } catch (e) {} };
  const shut = () => { if (box.close) box.close(); else box.removeAttribute('open'); };
  function make() {
    host = document.createElement('tg-lang');
    const sh = host.attachShadow({ mode: 'open' });
    sh.innerHTML = `<style>${CSS}</style><button id="b" type="button" aria-haspopup="dialog" aria-label="言語を選ぶ / 언어 선택 / Language"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 2.5c-5.4 5.4-5.4 13.6 0 19M12 2.5c5.4 5.4 5.4 13.6 0 19M3.3 8.5h17.4M3.3 15.5h17.4"/></svg></button><dialog aria-label="言語 / 언어 / Language"></dialog>`;
    box = sh.querySelector('dialog');
    sh.getElementById('b').onclick = choose;
    box.addEventListener('click', e => { if (e.target === box) shut(); });
    /* ゲームの「画面を押す」「スペースキー」に届かないようにする */
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click', 'keydown', 'keyup'].forEach(t => host.addEventListener(t, e => e.stopPropagation(), { passive: true }));
  }
  const css = o => { for (const k in o) host.style.setProperty(k, o[k], 'important'); };
  const shown = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  /* ゲーム：トップへ戻るボタンと同じ見た目で、同じ高さの空いている所に置く。なければ、その下 */
  let spot = '';
  function follow() {
    const home = root.TG && root.TG.home, h = home && home.el;
    if (!h) return;
    if (home.busy || !shown(h) || [...document.querySelectorAll('.tg-next')].some(shown)) { css({ display: 'none' }); spot = ''; return; }
    if (!host.isConnected) document.body.append(host);
    const r = h.getBoundingClientRect(), s = Math.max(40, Math.round(r.height)), vw = document.documentElement.clientWidth, right = r.left + r.right > vw;
    const others = [...document.querySelectorAll('button,a,input,select,[role=button]')].filter(shown).map(e => e.getBoundingClientRect()).filter(b => b.top < r.bottom + 3 * s && b.bottom > 0);
    const free = (x, y, w = s, g = 3) => x >= 4 && x + w <= vw - 4 && !others.some(b => b.left < x + w + g && b.right > x - g && b.top < y + s + g && b.bottom > y - g);
    const key = [r.left, r.top, r.right, vw].map(Math.round).join();
    const old = host.getBoundingClientRect();
    if (spot === key && free(old.left, old.top, old.width, 0)) return;
    let at = null, w = s;
    const scan = (y, g) => {
      if (right) for (let x = y === r.top ? r.left - w - 6 : r.right - w; x >= 4; x -= 2) { if (free(x, y, w, g)) return [x, y]; }
      else for (let x = y === r.top ? r.right + 6 : r.left; x + w <= vw - 4; x += 2) if (free(x, y, w, g)) return [x, y];
      return null;
    };
    at = scan(r.top, 3);
    if (!at) { w = 34; at = scan(r.top, 0); }   // 同じ段がほぼ埋まっているときは、少し細くして入れる
    if (!at) { w = s; at = scan(r.bottom + 6, 3) || scan(r.bottom + 12 + s, 3); }
    if (!at) { css({ display: 'none' }); return; }
    const c = getComputedStyle(h);
    css({ display: 'block', position: 'fixed', left: at[0] + 'px', top: at[1] + 'px', width: w + 'px', height: s + 'px', margin: '0', 'box-sizing': 'border-box', 'z-index': c.zIndex === 'auto' ? '50' : c.zIndex,
      color: c.color, background: c.background, border: `${c.borderTopWidth} ${c.borderTopStyle} ${c.borderTopColor}`, 'border-radius': c.borderTopLeftRadius, 'box-shadow': c.boxShadow, opacity: c.opacity,
      filter: c.textShadow === 'none' ? 'none' : 'drop-shadow(0 1px 2px rgba(0,0,0,.6))' });
    spot = key;
  }
  function start() {
    make();
    if (into) {
      const to = document.querySelector(into); if (!to) return;
      css({ display: 'inline-block', width: '40px', height: '40px', flex: 'none', color: 'inherit', 'vertical-align': 'top', 'pointer-events': 'auto' });
      if (to.tagName === 'A') to.after(host); else to.append(host);
    } else if (root.TG && root.TG.home) { follow(); setInterval(follow, 300); addEventListener('resize', () => { spot = ''; follow(); }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(window);
