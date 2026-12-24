/* いま、なにかした？：ふたりの世界で共有する状態。
   1つの項目を変えると、相手の画面にも同じ変化が届く。送り方はこのファイルだけが知っている。
   いまは「同じ端末の2つの画面」の間だけでつながる（確認ページの親を通す／同じブラウザの別タブ）。
   離れた2台をつなぐときは、send と受け取りをここに足す。 */
export function makeLink(room, side, first) {
  const S = { ...first }, subs = [], KEY = 'nanikashita-' + room;
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  let ch = null;
  try { ch = new BroadcastChannel(KEY); } catch (e) {}
  const nested = window.parent !== window;
  const send = msg => { const d = { nanikashita: room, from: side, ...msg }; if (nested) window.parent.postMessage(d, '*'); else ch && ch.postMessage(d); };
  const take = d => {
    if (!d || d.nanikashita !== room || d.from === side) return;
    if (d.hello) { link.met = true; send({ all: S }); }
    if (d.all) { link.met = true; for (const k in d.all) if (k in first && d.all[k] > S[k]) put(k, d.all[k], true); }
    if (d.k in first) put(d.k, d.v, true);
  };
  const put = (k, v, remote) => { const old = S[k]; if (old === v) return; S[k] = v; save(); subs.forEach(f => f(k, v, old, remote)); };
  if (nested) addEventListener('message', e => { if (e.source === window.parent) take(e.data); });
  else if (ch) ch.onmessage = e => take(e.data);
  const link = { S, met: false, on: f => subs.push(f), set(k, v) { if (S[k] === v) return; send({ k, v }); put(k, v, false); } };
  send({ hello: 1 });
  return link;
}
