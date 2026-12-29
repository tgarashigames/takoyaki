/* とうがらしGAMES ランキングの読み書き（祭りばやしの屋台と、共通の記録部品 tg-record.js が使う）
   上位20人を tops/<コレクション名> という1つの記録にまとめておく。ランキングを1回見ると読むのは1件だけ。
   載せるときは、点数の記録（<コレクション名>/<id>）を作るのと、まとめに1人差しこむのを、同時に（トランザクションで）書く。
   まとめの形：{top:[{i:記録のid, n:名前, s:点数}...], p:最後に差しこんだ位置, asc:小さいほど良いか}
   書きこみのきまりは firebase/firestore.rules（1人を正しい位置に差しこむときだけ書きかえられる）。

   使い方（fbx は {F: firebase-firestore のモジュール, db: Firestore}）：
     TGBoard.top(fbx, 'mg_kingyo')            → [{id, name, score}]（良い順、20人まで）
     TGBoard.add(fbx, 'mg_kingyo', 名前, 点数) → {id, place, top} / 20位に入らなければ {id:null, need: 20位の点数}
     asc を true にすると、小さいほど良い（タイムなど）

   確認用のサイト（〜.workers.dev）では、名前を mg_tst〜 に変えて別の順位表を使う。本番の順位表は読みも書きもしない。 */
(function (root) {
  const N = 20;
  const TEST = /\.workers\.dev$/.test(((root.location || {}).hostname) || '');
  const real = col => TEST ? ('mg_tst' + String(col).replace(/^mg_/, '')).slice(0, 23) : col;   // きまりは mg_ のあと20文字まで
  const row = x => ({ id: String(x.i || ''), name: String(x.n || '').slice(0, 10), score: +x.s || 0 });
  const better = (a, b, asc) => asc ? a < b : a > b;

  async function top(fbx, col, asc) {
    col = real(col);
    const { F, db } = fbx;
    const s = await F.getDoc(F.doc(db, 'tops', col));
    if (s.exists()) return (s.data().top || []).map(row);
    /* まとめがまだ無い（だれも載せていない新しいゲーム）ときだけ、記録を直接読む */
    const q = await F.getDocs(F.query(F.collection(db, col), F.orderBy('score', asc ? 'asc' : 'desc'), F.limit(N)));
    return q.docs.map(d => row({ i: d.id, n: d.data().name, s: d.data().score }));
  }

  async function add(fbx, col, name, score, asc) {
    col = real(col);
    const { F, db } = fbx;
    const ref = F.doc(db, 'tops', col), eref = F.doc(F.collection(db, col));
    return F.runTransaction(db, async t => {
      const s = await t.get(ref);
      const has = s.exists(), d = has ? s.data() : {}, old = has ? (d.top || []) : [];
      const a = has ? !!d.asc : !!asc;
      let p = old.findIndex(x => better(score, x.s, a));
      if (p < 0) p = old.length;
      if (p >= N) return { id: null, need: old[N - 1].s, top: old.map(row) };
      const nt = old.slice(0, p).concat([{ i: eref.id, n: name, s: score }], old.slice(p)).slice(0, N);
      t.set(eref, { name, score, at: F.serverTimestamp() });
      if (has) t.update(ref, { top: nt, p });
      else t.set(ref, { top: nt, p, asc: a });
      return { id: eref.id, place: p + 1, top: nt.map(row) };
    });
  }

  root.TGBoard = { N, top, add };
})(typeof window !== 'undefined' ? window : globalThis);
