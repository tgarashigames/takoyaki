/* 前の人が残した部屋：置き方の記録
   1回の退去は、数字1つ（code）にまとまる。文章は入らないので、荒らされても「変な置き方」にしかならない。
     物・場所(x,z)・向き・姿勢・次の鍵の場所・はずした回数・前の人への判子・部屋の種
   本番では、いまのランキングと同じ形 {name, score, at} でコレクション mg_maenohito に入れる。
     score = この数字 / name = 自分が入った部屋の番号（前の人が「次の人はどうなったか」を探すため）
   firebase/firestore.rules は mg_ で始まる名前をもう許しているので、ルールの変更はいらない。 */
export const N = 32, SPOTS = 9, OBJS = 6, SEEDS = 4096;
const FIELDS = [['obj', OBJS], ['x', N], ['z', N], ['rot', 16], ['pose', 3], ['ans', SPOTS], ['miss', SPOTS], ['react', 4], ['seed', SEEDS]];
const MAX = FIELDS.reduce((a, f) => a * f[1], 1);

export function pack(o) { return FIELDS.reduce((v, [k, n]) => v * n + Math.min(n - 1, Math.max(0, o[k] | 0)), 0) + 1; }
export function unpack(v) {
  v = Number(v) - 1;
  if (!Number.isInteger(v) || v < 0 || v >= MAX) return null;
  const o = {};
  for (const [k, n] of [...FIELDS].reverse()) { o[k] = v % n; v = Math.floor(v / n); }
  return o;
}
export const toRoom = v => v.toString(36).toUpperCase().padStart(8, '0');
export function fromRoom(s) {
  s = String(s || '').normalize('NFKC').trim().toLowerCase();
  return /^[0-9a-z]{6,8}$/.test(s) && unpack(parseInt(s, 36)) ? parseInt(s, 36) : null;
}

/* ---------- 手元の保存（試作で使っているのはこちら） ---------- */
const KEY = 'maenohito';
let mem = null;
function load() {
  if (mem) return mem;
  try { mem = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!mem || !Array.isArray(mem.list)) mem = { list: [], plays: 0 };
  return mem;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
export const local = {
  get plays() { return load().plays; },
  /* 自分がいちばん最後に残した部屋 */
  get mine() { const l = load().list; return l.length ? l[l.length - 1].code : null; },
  async add(code, parent) { const d = load(); d.list.push({ code, parent }); d.list = d.list.slice(-60); d.plays++; save(); },
  async after(code) { return load().list.filter(r => r.parent === toRoom(code)).map(r => unpack(r.code)).filter(Boolean); }
};

/* ---------- 本番の保存（まだつないでいない。ON を true にすると使う） ----------
   1回の遊びで、読むのは最大8件、書くのは1件。 */
export const ON = false;
const COL = 'mg_maenohito', DB = 'projects/takoyaki-56a5a/databases/(default)/documents';
export const cloud = {
  base: 'https://firestore.googleapis.com/v1/',
  async _q(q) {
    const r = await fetch(this.base + DB + ':runQuery', { method: 'POST', body: JSON.stringify({ structuredQuery: { from: [{ collectionId: COL }], ...q } }) });
    if (!r.ok) throw new Error('kiroku ' + r.status);
    return (await r.json()).filter(d => d.document).map(d => ({ code: +d.document.fields.score.integerValue, parent: d.document.fields.name.stringValue })).filter(d => unpack(d.code));
  },
  latest() { return this._q({ orderBy: [{ field: { fieldPath: 'at' }, direction: 'DESCENDING' }], limit: 5 }); },
  async after(code) { return (await this._q({ where: { fieldFilter: { field: { fieldPath: 'name' }, op: 'EQUAL', value: { stringValue: toRoom(code) } } }, limit: 3 })).map(d => unpack(d.code)); },
  async add(code, parent) {
    const id = Array.from(crypto.getRandomValues(new Uint8Array(20)), b => 'abcdefghijklmnopqrstuvwxyz012345'[b & 31]).join('');
    const r = await fetch(this.base + DB + ':commit', { method: 'POST', body: JSON.stringify({ writes: [{
      update: { name: DB + '/' + COL + '/' + id, fields: { name: { stringValue: parent || '-' }, score: { integerValue: String(code) } } },
      updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false } }] }) });
    if (!r.ok) throw new Error('kiroku ' + r.status);
  }
};
