/* とうがらしGAMES 共通：ことば（日本語・韓国語・英語）
   見ている人の言語設定で決まる。日本語→日本語、韓国語→韓国語、それ以外→英語。?lang=ko のように書くと選べて、そのタブではほかのゲームへ移っても続く。

   使い方（lib/tg-record.js のあとに読みこむ）:
     <script src="../lib/tg-lang.js"></script><script src="lang.js"></script>
     lang.js … TGL.add({'もう一度': ['다시 하기', 'Try again'], '{0}回裂いた': [n => …, '{0} rips']}, {title: ['韓国語の題名', '英語の題名']});
     ゲーム  … const L = TGL.t;  L`もう一度`  L`${n}回裂いた`      // 訳がなければ日本語のまま出る
     TGL.tags('랩끝어디', 'WheresTheEnd')                          // Xのハッシュタグ。日本語のときは null（題名がそのまま使われる）
   index.html に書いてある文（ボタンなど）は、add したときに訳へ入れかわる。HTML には日本語だけを書けばよい。
   検索の巡回は英語の設定で来るので、日本語のまま見せる（ページの題名と説明が日本語のため）。 */
(function (root) {
  'use strict';
  if (root.TGL) return;
  let q = null, kept = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  try { if (q) sessionStorage.setItem('tg-lang', q); else kept = sessionStorage.getItem('tg-lang'); } catch (e) {}
  const nav = root.navigator || {}, bot = /bot|crawl|spider|slurp|lighthouse/i.test(nav.userAgent || '');
  const l = String(q || kept || (bot ? 'ja' : nav.language) || 'ja').toLowerCase();
  const lang = /^ja/.test(l) ? 'ja' : /^ko/.test(l) ? 'ko' : 'en', at = lang === 'ko' ? 0 : 1, words = Object.create(null);

  const look = (key, v) => {
    const w = lang !== 'ja' && words[key], s = w ? w[at] : key;
    return typeof s === 'function' ? String(s(...v)) : s.replace(/\{(\d)\}/g, (m, i) => v[i]);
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
    if (opt && opt.title) document.title = opt.title[at] + '｜とうがらしGAMES';
    page(document.body);
  }
  if (root.TG && root.TG.setLang) root.TG.setLang(lang);
  root.TGL = { lang, t, add, page, tags: (ko, en) => lang === 'ja' ? null : [lang === 'ko' ? ko : en, 'とうがらしGAMES'] };
})(window);
