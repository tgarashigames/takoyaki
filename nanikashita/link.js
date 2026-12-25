/* いま、なにかした？：ふたりの世界で共有する状態。
   1つの項目を変えると、相手の画面にも同じ変化が届く。送り方はこのファイルだけが知っている。
   ・確認ページ（ryogawa.html）の中では、親のページを通してつながる
   ・離れた2台は、共通の部品 lib/tg-room.js（Firebase）でつながる。部屋を作った人が小島、入った人が風呂場 */
const GAME = 'nanikashita';
const WAIT = 350;   // この間に続けて変わった分は、1回にまとめて送る（1人が1部屋で送れるのは200回まで）
const SOFT = 150;   // ここまで送ったら、進行に関わらない動きは送らない
const FUN = ['poke', 'quack', 'peek', 'kp', 'crank'];

export function makeLink(room, side, first) {
  const S = { ...first }, subs = [], KEY = GAME + '-' + room;
  const nested = window.parent !== window;
  let save = {};
  try { save = JSON.parse(localStorage.getItem(KEY + '-' + side) || '{}'); } catch (e) {}
  Object.assign(S, save.S);
  const keep = () => { try { localStorage.setItem(KEY + '-' + side, JSON.stringify({ S, n: sent })); } catch (e) {} };
  let sent = save.n || 0, net = null, timer = 0, busy = false;
  const dirty = new Set();

  /* how は、自分でやった=false、相手がやった=true、入り直したときの追いつき='past' */
  const put = (k, v, how) => { const old = S[k]; if (!(k in first) || old === v) return; S[k] = v; keep(); subs.forEach(f => f(k, v, old, how)); };

  /* ---- 確認ページの中 ---- */
  const relay = d => window.parent.postMessage({ nanikashita: room, from: side, ...d }, '*');
  if (nested) {
    addEventListener('message', e => {
      const d = e.data; if (e.source !== window.parent || !d || d.nanikashita !== room || d.from === side) return;
      if (d.hello) relay({ all: S }); if (d.all) for (const k in d.all) if (d.all[k] > S[k]) put(k, d.all[k], 'past');
      if (d.k) put(d.k, d.v, true);
    });
    relay({ hello: 1 });
  }

  /* ---- 離れた2台 ---- */
  async function flush() {
    timer = 0; if (!net || busy || !dirty.size) return;
    const o = {}; for (const k of dirty) if (sent < SOFT || !FUN.includes(k)) o[k] = S[k]; dirty.clear();
    if (!Object.keys(o).length) return;
    busy = true;
    for (let i = 0; ; i++) {
      try { await net.send('e' + sent, JSON.stringify(o)); sent++; keep(); break; }
      catch (e) {
        /* その番号はもう使われている（読み込み直したあとなど）。次の番号で送る */
        if (e.code === 'permission-denied' && sent < 200) { sent++; continue; }
        if (i > 5) { for (const k in o) dirty.add(k); link.onlost && link.onlost(); break; } await new Promise(r => setTimeout(r, 800 * (i + 1)));
      }
    }
    busy = false; if (dirty.size && !timer) timer = setTimeout(flush, WAIT);
  }
  async function listen() {
    const t0 = performance.now();
    for (let n = 0; ; n++) {
      const v = await net.wait('e' + n); let o = {}; try { o = JSON.parse(v); } catch (e) {}
      const how = performance.now() - t0 < 1200 ? 'past' : true;
      for (const k in o) if (typeof o[k] === typeof first[k]) put(k, o[k], how);
    }
  }
  const loadRoom = () => window.TGRoom ? Promise.resolve() : new Promise((ok, ng) => { const s = document.createElement('script'); s.src = '../lib/tg-room.js'; s.onload = ok; s.onerror = ng; document.head.append(s); });

  const link = {
    S, nested, on: f => subs.push(f),
    set(k, v) { if (S[k] === v) return; if (nested) relay({ k, v }); else { dirty.add(k); if (!timer) timer = setTimeout(flush, WAIT); } put(k, v, false); },
    /* 新しい部屋を作って、その番号を返す（小島の人だけ） */
    async create() { await loadRoom(); return (await (await window.TGRoom.open(GAME)).create({})).id; },
    /* 部屋に入る。相手が来たら onmet を呼ぶ */
    async enter(onmet) { await loadRoom(); net = await (await window.TGRoom.open(GAME)).join(room, {}); if ((net.role === 0) !== (side === 'a')) throw Error('side'); listen(); net.ready.then(onmet); flush(); },
  };
  return link;
}
