/* 確認用のサイトの記録が、本番の順位表に混ざらないこと（lib/tg-board.js） */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const SRC = readFileSync(new URL('../lib/tg-board.js', import.meta.url), 'utf8');
const RULES = readFileSync(new URL('../firebase/firestore.rules', import.meta.url), 'utf8');
const GAMES = readFileSync(new URL('../games.js', import.meta.url), 'utf8');

/* そのアドレスで開いたときの部品と、触った順位表の名前の控え */
function open(hostname) {
  const window = { location: { hostname } }, used = new Set(), docs = {};
  new Function('window', SRC)(window);
  const snap = p => ({ exists: () => p in docs, data: () => docs[p] });
  const F = {
    collection: (db, c) => { used.add(c); return { path: c }; },
    doc: (a, c, id) => { if (c === undefined) return { id: 'new', path: a.path + '/new' }; assert.equal(c, 'tops'); used.add(id); return { path: c + '/' + id }; },
    getDoc: async r => snap(r.path), getDocs: async () => ({ docs: [] }),
    query: c => c, orderBy: () => 0, limit: () => 0, serverTimestamp: () => 0,
    runTransaction: (db, f) => f({ get: async r => snap(r.path), set: (r, d) => { docs[r.path] = d; }, update: (r, d) => Object.assign(docs[r.path], d) })
  };
  return { B: window.TGBoard, fx: { F, db: {} }, used, docs };
}

test('本番のアドレスでは、今までと同じ順位表を使う', async () => {
  for (const h of ['tgarashigames.com', 'www.tgarashigames.com', 'localhost', 'workers.dev.example.com', '']) {
    const { B, fx, used, docs } = open(h);
    assert.equal((await B.add(fx, 'mg_wrap', 'とみ', 300, true)).place, 1);
    assert.equal((await B.top(fx, 'mg_wrap', true))[0].name, 'とみ');
    assert.deepEqual([...used], ['mg_wrap'], h);
    assert.deepEqual(Object.keys(docs).sort(), ['mg_wrap/new', 'tops/mg_wrap'], h);
  }
});

test('確認用のアドレスでは、別の順位表だけを使う', async () => {
  for (const h of ['tgarashigames.example.workers.dev', 'abc-tgarashigames.example.workers.dev']) {
    const { B, fx, used, docs } = open(h);
    await B.top(fx, 'mg_wrap', true);
    await B.add(fx, 'mg_wrap', 'とみ', 300, true);
    assert.equal((await B.top(fx, 'mg_wrap', true))[0].score, 300);
    assert.deepEqual([...used], ['mg_tstwrap']);
    assert.deepEqual(Object.keys(docs).sort(), ['mg_tstwrap/new', 'tops/mg_tstwrap']);
  }
});

test('どのゲームの別名も、Firestoreのきまりに合い、本番の名前と重ならない', async () => {
  const ids = new Set([...GAMES.matchAll(/\bid:\s*'([a-z0-9]+)'/g), ...RULES.matchAll(/'mg_([a-z0-9]+)'/g)].map(m => m[1]));
  assert.ok(ids.size > 10);
  const seen = new Set();
  for (const id of ids) {
    const { B, fx, used } = open('x.y.workers.dev');
    await B.top(fx, 'mg_' + id);
    const [n] = used;
    assert.match(n, /^mg_[a-z0-9]{1,20}$/);
    assert.ok(!ids.has(n.slice(3)) && !seen.has(n), n);
    seen.add(n);
  }
});
