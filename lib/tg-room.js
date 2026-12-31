/* =====================================================================
   とうがらしGAMES 2人用の部屋  tg-room.js  (v1)
   2台のスマホをつなぐ部品。見た目もゲームの中身も持たないので、2人で遊ぶどのゲームでも使える。
   いるもの: Firebase の匿名ログイン（Authentication → Sign-in method → 匿名 を有効）と、
             firebase/firestore.rules の rooms / queue / ratings。

   const R = await TGRoom.open('janken');          // つなぐ（R.uid が自分の番号）
   const room = await R.create({name:'とみ'});      // リンク用の部屋。room.id を相手に送る
   await room.ready;                                // 相手が入るまで待つ（room.foe に相手の情報）
   const room = await R.join(id, {name:'さん'});    // 送られた部屋に入る
   const room = await R.match({name}, rate, {stop, ms});// レートの近い人を探して部屋に入る。stop() が true でやめる。ms を渡すと、その時間でやめる（どちらも null）
   const room = R.solo();                           // 人がいないとき、bot と戦うための部屋。通信の相手はいない。stake と settle だけが使える
   room.role                                        // 0=部屋を作った側 1=入った側
   room.used                                        // もう何か送った部屋か（'in'＝「画面をひらいた」の合図は数えない）
   room.seed                                        // 2台で同じ数。乱数のもとに使う
   room.send('1c', 'もじ')                          // 1つの名前につき1回だけ送れる。あとから変えられない
   await room.wait('1c', 30000)                     // 相手の同じ名前のものを待つ。時間切れは null
   room.close()

   かくして同時に出すとき（じゃんけんの手など）:
   const his = await room.swap('1', 'グー', 30000)  // 作った側が「封」を送り、入った側が手を送り、封を開ける。のぞき見も後出しもできない

   通信の量: やりとりは部屋の1枚の書類にまとめて足すので、send 1回が書き込み1・読み取り2。swap 1回は書き込み3。

   レート: R.rating() / room.stake(負けたときの減り) / room.settle(勝ったか, 勝ったときの増え) / R.top(20)
     R.standing([1150, 1300], 自分のレート) → {bands:[1150未満の人数, 1150〜1299, 1300以上], total, rank}。1戦もしていない人は数えない
     始まるときに負けたぶんを先に引き、勝ったら返す。とちゅうで閉じて負けをなかったことにはできない。
   ===================================================================== */
(function (root) {
  'use strict';
  if (root.TGRoom) return;
  const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
  const FBC = { apiKey: 'AIzaSyDhXs5Cp8OtUlFDW64TVEruo1ig5EHnMiY', authDomain: 'takoyaki-56a5a.firebaseapp.com', projectId: 'takoyaki-56a5a', appId: '1:1033468068585:web:aae9da4c1bd4da23716678' };
  const FIRST = 1200;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const id = n => { const s = 'abcdefghjkmnpqrstuvwxyz23456789', a = crypto.getRandomValues(new Uint8Array(n)); return [...a].map(x => s[x % s.length]).join(''); };
  const seal = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join('');

  let base = null;
  function connect() {
    return base = base || (async () => {
      const [A, U, F] = await Promise.all(['app', 'auth', 'firestore'].map(n => import(SDK + 'firebase-' + n + '.js')));
      const app = A.initializeApp(FBC, 'tg-room'), db = F.getFirestore(app), auth = U.getAuth(app);
      if (root.TG_EMU) { F.connectFirestoreEmulator(db, 'localhost', 8080); U.connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true }); }
      await auth.authStateReady();
      if (!auth.currentUser) await U.signInAnonymously(auth);
      return { F, db, uid: auth.currentUser.uid };
    })().catch(e => { base = null; throw e; });
  }

  async function open(game) {
    const { F, db, uid } = await connect();
    const doc = (...p) => F.doc(db, ...p), now = F.serverTimestamp;
    const text = o => JSON.stringify(o || {}).slice(0, 200), parse = s => { try { return JSON.parse(s) || {}; } catch (e) { return {}; } };

    function enter(rid, first) {
      const ref = doc('rooms', rid), box = {}, waits = {};
      const role = first.u0 === uid ? 0 : 1;
      let ok, last = first;
      const ready = new Promise(r => ok = r);
      const room = { id: rid, role, seed: first.seed, foe: null, ready, used: Object.keys(first['m' + role] || {}).some(k => k !== 'in') };
      const see = d => { last = d; const m = d['m' + (1 - role)] || {}; for (const k in m) if (!(k in box)) { box[k] = m[k]; (waits[k] || []).forEach(f => f(m[k])); delete waits[k]; }
        if (d.u1 && !room.foe) { room.foe = parse(role ? d.i0 : d.i1); room.foe.uid = role ? d.u0 : d.u1; ok(room); } };
      see(first);
      const off = F.onSnapshot(ref, s => s.exists() && see(s.data()), () => {});
      room.send = (k, v) => F.updateDoc(ref, { [`m${role}.${k}`]: String(v) });
      room.wait = (k, ms) => (k in box ? Promise.resolve(box[k]) : new Promise(r => { (waits[k] = waits[k] || []).push(r); if (ms) setTimeout(() => r(null), ms); }));
      room.swap = async (k, v, ms) => {
        if (role) { if (await room.wait(k + 'c', ms) === null) return null; await room.send(k + 'p', v); }
        else { const s = v + '|' + id(16); await room.send(k + 'c', await seal(s)); const p = await room.wait(k + 'p', ms); if (p === null) return null; await room.send(k + 'r', s); return p; }
        const o = await room.wait(k + 'r', 15000);
        return o !== null && await seal(o) === box[k + 'c'] ? o.split('|')[0] : null;
      };
      room.close = off;
      const mine = () => doc('ratings', game, 'p', uid);
      room.stake = async loss => { room.loss = loss; const r = await rating(); await F.updateDoc(mine(), { rate: r.rate - loss, l: r.l + 1, open: true, room: rid, at: now() }); };
      /* won: 自分が勝ったか。相手も同じ結果を書くか、相手がいなくなって1分たつと、増えたぶんが認められる */
      room.settle = async (won, gain) => {
        await F.updateDoc(ref, { ['r' + role]: won ? role : 1 - role });
        const r = await rating();
        if (!won) { await F.updateDoc(mine(), { open: false, at: now() }); return r.rate; }
        const to = r.rate + room.loss + gain;
        for (let i = 0; i < 9; i++) {
          if (last['r' + (1 - role)] === role || i > 1) try { await F.updateDoc(mine(), { rate: to, w: r.w + 1, l: r.l - 1, open: false, at: now() }); return to; } catch (e) {}
          await sleep(i < 2 ? 1500 : 10000);
        }
        throw Error('settle');
      };
      return room;
    }

    async function rating(info) {
      const ref = doc('ratings', game, 'p', uid), s = await F.getDoc(ref);
      if (s.exists()) { const d = s.data(); if (info && info.name && info.name !== d.name) await F.updateDoc(ref, { name: info.name, at: now() }); return d; }
      const d = { name: (info && info.name) || '名なし', rate: FIRST, w: 0, l: 0, open: false, room: '' };
      await F.setDoc(ref, { ...d, at: now() }); return d;
    }
    const blank = (kind, info) => ({ game, kind, seed: id(12), u0: uid, u1: '', i0: text(info), i1: '', m0: {}, m1: {}, at: now() });

    async function create(info) { const rid = id(10), d = blank('link', info); await F.setDoc(doc('rooms', rid), d); return enter(rid, d); }
    async function join(rid, info) {
      const ref = doc('rooms', rid);
      const d = await F.runTransaction(db, async t => {
        const s = await t.get(ref); if (!s.exists() || s.data().game !== game) throw Error('none');
        const d = s.data(); if (d.u0 === uid || d.u1 === uid) return d; if (d.u1) throw Error('full');
        t.update(ref, { u1: uid, i1: text(info) }); return { ...d, u1: uid, i1: text(info) };
      });
      return enter(rid, d);
    }
    /* 待ち合わせ: 自分の札を queue に出し、ほかの札のうちレートがいちばん近いものを取りにいく。
       待つほど、離れたレートの人も相手にする */
    async function match(info, rate, { stop = () => false, ms = Infinity } = {}) {
      const me = doc('queue', uid); let got = null, t0 = Date.now(), beat = 0;
      let list = [];
      const offs = [F.onSnapshot(me, s => { const d = s.data(); if (d && d.room) got = d.room; }),
        F.onSnapshot(F.query(F.collection(db, 'queue'), F.where('game', '==', game), F.where('room', '==', ''), F.limit(20)), q => { list = q.docs; }, () => {})];
      try {
        while (!stop() && Date.now() - t0 < ms) {
          if (got) break;
          if (Date.now() - beat > 30000) { const fresh = !beat; beat = Date.now();
            await F.runTransaction(db, async t => { const s = await t.get(me); if (!fresh && s.exists() && s.data().room) return; t.set(me, { game, rate, info: text(info), room: '', at: now() }); }); }
          const wide = 150 + (Date.now() - t0) / 1000 * 40;
          const c = list.filter(d => { const x = d.data(); return d.id !== uid && x.at && Date.now() - x.at.toMillis() < 60000 && Math.abs(x.rate - rate) <= wide; })
            .sort((a, b) => Math.abs(a.data().rate - rate) - Math.abs(b.data().rate - rate))[0];
          /* 2人が同時に取りあわないよう、番号の小さいほうが取りにいく（来なければ反対側も取りにいく） */
          if (c && (uid < c.id || Date.now() - t0 > 9000)) {
            const rid = id(10), other = doc('queue', c.id);
            try {
              await F.runTransaction(db, async t => {
                const [a, b] = [await t.get(me), await t.get(other)];
                if (!a.exists() || a.data().room || !b.exists() || b.data().room) throw Error('taken');
                t.set(doc('rooms', rid), { ...blank('rank', info), u1: c.id, i1: b.data().info });
                t.update(other, { room: rid }); t.update(me, { room: rid });
              });
              got = rid;
            } catch (e) {}
          }
          if (!got) await sleep(1000);
        }
        /* やめるのと同時にだれかに選ばれていたら、その人と戦う */
        if (!got && !stop()) got = await F.runTransaction(db, async t => { const s = await t.get(me), r = s.exists() && s.data().room; if (!r && s.exists()) t.delete(me); return r || null; }).catch(() => null);
        if (!got) return null;
        const s = await F.getDoc(doc('rooms', got));
        return enter(got, s.data());
      } finally { offs.forEach(f => f()); F.deleteDoc(me).catch(() => {}); }
    }
    /* bot との対戦。人との対戦と同じく、始まるときに負けたぶんを先に引き、勝ったら返して足す。読み書きは1試合で2回ずつ */
    function solo() {
      const mine = () => doc('ratings', game, 'p', uid); let loss = 0;
      return { role: 0, close() {},
        stake: async x => { loss = x; const r = await rating(); await F.updateDoc(mine(), { rate: r.rate - x, l: r.l + 1, open: true, room: 'bot-' + id(8), at: now() }); },
        settle: async (won, gain) => { const r = await rating();
          if (!won) { await F.updateDoc(mine(), { open: false, at: now() }); return r.rate; }
          /* 勝ちは、始まりから15秒たたないと認められない。早く終わったら、少し待ってもう一度 */
          const to = r.rate + loss + gain;
          for (let i = 0; ; i++) try { await F.updateDoc(mine(), { rate: to, w: r.w + 1, l: r.l - 1, open: false, at: now() }); return to; } catch (e) { if (i > 2) throw e; await sleep(5000); } } };
    }
    async function top(n) { const s = await F.getDocs(F.query(F.collection(db, 'ratings', game, 'p'), F.orderBy('rate', 'desc'), F.limit(n))); return s.docs.map(d => d.data()); }
    /* 名前は読まず、人数だけを数える。読み取りは、区切りの数＋3回（1000人まで）。3000人をこえたら、数え方を変える */
    async function standing(cuts, rate) {
      const { where } = F, count = (...w) => F.getCountFromServer(F.query(F.collection(db, 'ratings', game, 'p'), ...w, F.limit(3000))).then(s => s.data().count);
      const [idle, above, ...over] = await Promise.all([count(where('rate', '==', FIRST), where('w', '==', 0), where('l', '==', 0)), count(where('rate', '>', rate)), count(), ...cuts.map(c => count(where('rate', '>=', c)))]);
      const n = over.map((x, i) => (!i || cuts[i - 1] <= FIRST ? x - idle : x));
      return { bands: n.map((x, i) => Math.max(0, x - (n[i + 1] || 0))), total: n[0], rank: above - (rate < FIRST ? idle : 0) + 1 };
    }
    return { uid, create, join, match, solo, standing, rating, top };
  }
  root.TGRoom = { open, FIRST };
})(window);
