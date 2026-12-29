/* ランキングの控えを取る。いたずらや間違いで順位表がこわれたときに、前の並びを見て戻すため。
   読むのは、だれでも見られる上位20人のまとめ（tops/mg_<id>）だけ。1回で、ゲームの数だけ読み取りを使う。
   書きこみはしない。鍵もいらない（サイトに書いてある公開の番号で読む）。

   使い方: node .github/backup/backup.mjs 出力先.json   （リポジトリのいちばん上で動かす） */
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DOCS = 'https://firestore.googleapis.com/v1/projects/takoyaki-56a5a/databases/(default)/documents';

/* 順位表の名前: games.js のゲームと、firestore.rules に書いてあるもの */
export function boards(games, rules) {
  const s = new Set();
  for (const m of games.matchAll(/\bid:\s*'([a-z0-9]{1,17})'/g)) s.add('mg_' + m[1]);
  for (const m of rules.matchAll(/'(mg_[a-z0-9]{1,20})'/g)) s.add(m[1]);
  return [...s].sort();
}
/* Firestore の返事 → {asc, top:[{i,n,s}]} */
export function plain(doc) {
  const f = doc.fields || {}, L = (f.top && f.top.arrayValue && f.top.arrayValue.values) || [];
  return { asc: !!(f.asc && f.asc.booleanValue), top: L.map(v => { const x = v.mapValue.fields; return { i: x.i.stringValue, n: x.n.stringValue, s: +(x.s.integerValue ?? x.s.doubleValue) }; }) };
}
export async function collect(list, key, get = fetch) {
  const out = {}, ng = [];
  for (const b of list) {
    try {
      const r = await get(`${DOCS}/tops/${b}?key=${key}`, { signal: AbortSignal.timeout(15000) });
      if (r.status === 404) continue;                 // まだだれも載っていない、またはランキングのないゲーム
      if (!r.ok) throw Error('HTTP ' + r.status);
      out[b] = plain(await r.json());
    } catch (e) { ng.push(b + ': ' + e.message); }
  }
  return { out, ng };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const read = f => readFileSync(f, 'utf8');
  const key = /apiKey: '([^']+)'/.exec(read('lib/tg-record.js'))[1];
  const { out, ng } = await collect(boards(read('games.js'), read('firebase/firestore.rules')), key);
  writeFileSync(process.argv[2] || 'ranking.json', JSON.stringify({ at: new Date().toISOString(), tops: out }, null, 1));
  console.log(Object.entries(out).map(([b, d]) => `${b}: ${d.top.length}人`).join('\n'));
  /* 1つでも読めなければ失敗にして、メールで分かるようにする */
  if (ng.length || !Object.keys(out).length) { console.error('::error::読めなかった順位表があります\n' + ng.join('\n')); process.exitCode = 1; }
}
