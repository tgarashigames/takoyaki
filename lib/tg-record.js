/* =====================================================================
   とうがらしGAMES 共通の記録部品  tg-record.js  (v1)
   見た目は持たない。どのミニゲームも同じやり方で
   「自己ベスト・遊んだ回数・遊んだ時間・ランキング・シェア」を残す。

   使い方（ゲーム側はこれだけ）:
     const rec = TG.game('dogeza', {title:'土下座メテオ'});
     rec.start();                       // 1回の遊びが始まったとき
     const r = rec.finish(score);       // 終わったとき → {best,isNew,plays}
     rec.share('土下座メテオ：誠意3.2kmで店長に許された。');  // URLとハッシュタグ付きでシェア
     rec.share(文, {canvas, bg, head, big, sub});  // 2つめを渡すと、結果画面の写真つきの絵（1200×675）にしてXにシェアする
     TG.ui.ranking(rec);                // ランキング画面（自己ベストを載せるフォームつき）

   始める前にランキングを見るボタン（ランキングのあるゲームには、かならず付ける）:
     <script src="../lib/tg-record.js" data-rank="10,54">
     data-rank="10,54"       … 出す場所（左から,上から）。左をマイナスにすると右から、上をマイナスにすると下から
     data-rank="#title .row" … 開始画面の中に置く（見た目はそのゲームのボタンのまま）
     data-rank-on="#top"     … 場所で決めたとき、これが見えている間だけ出す（なくてもよい）
     場所で決めたボタンは、遊んでいる間と結果画面（#rank か #rk が見えている間）には出ない

   次のゲームをすすめる（結果画面に1つだけ出す札）:
     どのゲームでも自動で出る。行き先と出す場所は lib/tg-next.js

   ことば: ふだんは日本語。TG.setLang('ko' | 'en') を呼ぶと、この部品が出す小窓が韓国語・英語になる（ゲーム側の文はゲームで訳す）

   ランキングへの自動の載せ方（ゲーム側は何もしなくてよい）:
     rec.finish() のあと、自己ベストが上位20人に入るかを確かめる。
     ・名前が決まっていれば、そのまま載せて「○位に載りました」と小さく知らせる
     ・名前がまだなら「ランキング入り！」の小窓で名前を聞き、入れたらそのまま載せる
     ・「載せない」を選んだ記録は聞き直さない（もっと良い記録が出たらまた聞く）
     ・遊んでいる間（rec.start() から rec.finish() まで）は小窓も知らせも出さない
     止めたいとき: TG.game(id, {auto:false})

   記録は localStorage の 'tg-records' 1か所にまとまる:
     {v:1, games:{<id>:{best,plays,sec,first,last,posted}}}
   大元トップは TG.summary() でゲームを知らなくても全部を合計できる。

   ランキングは Firestore（屋台と同じプロジェクト）のコレクション 'mg_<id>'（TG.game の board で変えられる）。
   ルールは mg_ で始まる名前をまとめて許すので、新しいゲームごとの書き換えはいらない。
   ===================================================================== */
(function (root) {
  'use strict';
  const X_ACCOUNT = 'tgarashigames';  /* 作者のX。シェア文に @ でつける */
  if (root.TG && root.TG.version) return;
  const ME = typeof document !== 'undefined' ? document.currentScript : null;

  /* ---------- ことば ----------
     T`…` に日本語で書く。韓国語・英語の訳は WORDS にあり、{0} {1} に順に値が入る。訳がなければ日本語のまま出す */
  let lang = 'ja';
  const T = (q, ...v) => {
    const key = q.reduce((a, b, i) => a + '{' + (i - 1) + '}' + b), w = lang !== 'ja' && WORDS[key];
    return ((w && w[lang === 'ko' ? 0 : 1]) || key).replace(/\{(\d)\}/g, (m, i) => v[i]);
  };
  const WORDS = {
    '名前を入れてください': ['이름을 입력해 주세요', 'Enter a name'],
    'その名前は使えません。別の名前にしてください': ['사용할 수 없는 이름이에요. 다른 이름을 입력해 주세요', 'That name can’t be used. Try another one'],
    'まだ載せられる記録がありません': ['아직 올릴 기록이 없어요', 'No record to post yet'],
    '自己ベストはもうランキングに載っています': ['최고 기록이 이미 랭킹에 올라가 있어요', 'Your best is already on the ranking'],
    'ランキングにつながりませんでした。電波を確かめて、もう一度ためしてください': ['랭킹에 연결하지 못했어요. 통신 상태를 확인하고 다시 시도해 주세요', 'Couldn’t reach the ranking. Check your connection and try again'],
    '次の画面で「X」を選ぶと、写真と文が入ります。': ['다음 화면에서 X를 고르면 사진과 글이 함께 들어가요.', 'Pick X on the next screen. The picture and text come with it.'],
    '写真をコピーして、Xの投稿画面をひらきます。そこで貼り付けると、写真がつきます。': ['사진을 복사하고 X 작성 화면을 엽니다. 거기에 붙여넣으면 사진이 들어가요.', 'This copies the picture and opens X. Paste it there to attach it.'],
    '先に、上の写真を長押しして保存してください。Xの投稿画面で、その写真を選べます。': ['먼저 위 사진을 길게 눌러 저장해 주세요. X 작성 화면에서 그 사진을 고를 수 있어요.', 'First, press and hold the picture above to save it. Then pick it in X.'],
    '共有画面をひらけませんでした。': ['공유 화면을 열지 못했어요. ', 'Couldn’t open the share screen. '],
    '写真をコピーしました。Xの投稿欄に貼り付けてください。': ['사진을 복사했어요. X 작성란에 붙여넣어 주세요.', 'Picture copied. Paste it into your post on X.'],
    '写真を保存しました。Xの投稿画面で、その写真を選んでください。': ['사진을 저장했어요. X 작성 화면에서 그 사진을 골라 주세요.', 'Picture saved. Pick it in your post on X.'],
    'Xの投稿画面をひらく': ['X 작성 화면 열기', 'Open X'],
    'Xにシェア': ['X에 공유', 'Share on X'],
    '写真を用意しています…': ['사진을 준비하고 있어요…', 'Preparing the picture…'],
    '投稿につける写真': ['게시물에 넣을 사진', 'Picture for your post'],
    'Xに投稿する': ['X에 올리기', 'Post on X'],
    '閉じる': ['닫기', 'Close'],
    'ランキング': ['랭킹', 'Ranking'],
    '{0}・上位{1}人': ['{0} · 상위 {1}명', '{0} · Top {1}'],
    'あなたの自己ベスト：': ['내 최고 기록: ', 'Your best: '],
    '読み込み中…': ['불러오는 중…', 'Loading…'],
    'まだだれも載っていません。一番乗りのチャンスです': ['아직 아무도 없어요. 첫 번째가 될 기회예요', 'Nobody here yet. You could be first'],
    '自己ベストはランキングに送ってあります': ['최고 기록은 이미 랭킹에 보냈어요', 'Your best has been sent to the ranking'],
    '自己ベストをランキングに載せますか？': ['최고 기록을 랭킹에 올릴까요?', 'Post your best to the ranking?'],
    '名前（10文字まで）': ['이름 (10자까지)', 'Name (up to 10 letters)'],
    '載せる': ['올리기', 'Post'],
    '載せない': ['올리지 않기', 'Don’t post'],
    '名前は全員に見えます。あとで変えられます': ['이름은 모두에게 보여요. 나중에 바꿀 수 있어요', 'Everyone can see the name. You can change it later'],
    '名前は全員に見えます。次からは、ランキングに入るとこの名前で自動で載ります': ['이름은 모두에게 보여요. 다음부터는 랭킹에 들면 이 이름으로 자동으로 올라가요', 'Everyone can see the name. From now on, ranking records are posted with it automatically'],
    '送信中…': ['보내는 중…', 'Sending…'],
    '{0}位に載りました！': ['{0}위에 올랐어요!', 'You’re #{0}!'],
    'ランキング入りまで、あと少し（20位は {0}）': ['랭킹까지 조금 남았어요 (20위는 {0})', 'So close. #20 is {0}'],
    '少しの差でランキングから外れました（20位は {0}）': ['아쉽게 랭킹에서 밀려났어요 (20위는 {0})', 'Just missed the ranking. #20 is {0}'],
    'ランキング <b>{0}位</b> に載りました！': ['랭킹 <b>{0}위</b>에 올랐어요!', 'You’re <b>#{0}</b> on the ranking!'],
    '{0} として・押すと順位表': ['{0} 이름으로 · 누르면 순위표', 'as {0} · tap to see the ranking'],
    'ランキング入り！': ['랭킹 진입!', 'You made the ranking!'],
    '自己ベスト {0} で {1} に入れます。名前を入れると、そのまま載ります。': ['최고 기록 {0}로 {1}에 들 수 있어요. 이름을 입력하면 바로 올라가요.', 'Your best, {0}, is good for {1}. Enter a name to post it.'],
    '{0}位': ['{0}위', '#{0}'],
    '載りました！': ['올라갔어요!', 'Posted!'],
    '順位表を見る': ['순위표 보기', 'See the ranking'],
    '（伏せた名前）': ['(가려진 이름)', '(hidden name)'],
    '次はこれ': ['다음은 이거', 'Play this next'],
    'ゆうえんちへ': ['놀이공원으로', 'To the park'],
    'とうがらしGAMESへ戻る': ['とうがらしGAMES로 돌아가기', 'Back to とうがらしGAMES'],
  };

  /* ---------- 保存（localStorage が使えないときはメモリ） ---------- */
  const KEY = 'tg-records', NAME_KEY = 'tg-name', OLD_NAME_KEY = 'tako-name';
  const mem = {};
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return k in mem ? mem[k] : null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } }
  };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function readAll() {
    let o = null;
    try { o = JSON.parse(ls.get(KEY) || 'null'); } catch (e) {}
    if (!o || typeof o !== 'object' || !o.games || typeof o.games !== 'object') o = { v: 1, games: {} };
    return o;
  }
  /* 毎回読み直してから書く（別のタブで遊んだ分を消さないため） */
  function update(id, fn) { const all = readAll(); const g = all.games[id] || (all.games[id] = blank()); fn(g); ls.set(KEY, JSON.stringify(all)); return g; }
  const blank = () => ({ best: null, plays: 0, sec: 0, first: null, last: null, posted: null });

  /* ---------- 名前（屋台と共通の tg-name） ---------- */
  const NG = ['ちんこ','ちんぽ','ちんちん','ちんかす','まんこ','まんまん','ぺにす','せっくす','おっぱい','きんたま','うんこ','うんち','しね','ころす','ころしてやる','きちがい','きちがえ','がいじ','れいぷ','やりまん','やりちん','ふぇら','あなる','せいえき','おなに','ぱいずり','くそ','ばいた','いんけい','ぼっき','ちくび','ごうかん','ちしょう','にくべんき',
    '死ね','氏ね','殺す','糞','陰茎','膣','精液','強姦','池沼','基地外','気違','売女','乳首','勃起','便器',
    'fuck','fuk','shit','bitch','dick','cock','pussy','cunt','nigg','niga','fag','rape','penis','vagina','sex','porn','whore','slut','asshole','dildo','tits','boob',
    'chinko','chinpo','chinchin','manko','unko','unchi','oppai','kintama','korosu','kichigai'];
  /* URL・アカウント名・宣伝に見える名前も弾く */
  const LINKY = /https?:|www\.|[a-z0-9]\.(com|net|org|jp|io|me|ly|co|xyz|gg|tv|be)\b|@|ｈｔｔｐ|ドットコム|どっとこむ/;
  const LEET = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '@': 'a', '$': 's', '!': 'i', '|': 'i' };
  function norm(v) {
    let t = String(v || '').normalize('NFKC').toLowerCase();
    t = t.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
    t = t.replace(/[0134578@$!|]/g, c => LEET[c]);
    return t.replace(/[^a-zぁ-ゖ一-鿿]/g, '');
  }
  const name = {
    get() { return ls.get(NAME_KEY) || ls.get(OLD_NAME_KEY) || ''; },
    set(v) { v = name.clean(v); if (!v || name.bad(v)) return false; ls.set(NAME_KEY, v); ls.set(OLD_NAME_KEY, v); return true; },
    clean(v) { return String(v || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 10); },
    bad(v) { const raw = String(v || '').normalize('NFKC').toLowerCase(); if (LINKY.test(raw)) return true; const t = norm(v); return NG.some(w => t.includes(w)); }
  };

  /* ---------- ランキングの通信（差し替えできる） ---------- */
  const FBC = { apiKey: 'AIzaSyDhXs5Cp8OtUlFDW64TVEruo1ig5EHnMiY', authDomain: 'takoyaki-56a5a.firebaseapp.com', projectId: 'takoyaki-56a5a', storageBucket: 'takoyaki-56a5a.firebasestorage.app', messagingSenderId: '1033468068585', appId: '1:1033468068585:web:aae9da4c1bd4da23716678' };
  const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
  let fbP = null;
  function fb() {
    if (!fbP) {
      const wait = new Promise((_, ng) => setTimeout(() => ng(new Error('timeout')), 10000));
      fbP = Promise.race([Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-firestore.js')]), wait])
        .then(([A, F]) => ({ F, db: F.getFirestore(A.getApps().length ? A.getApp() : A.initializeApp(FBC)) }));
      fbP.catch(() => { fbP = null; });
    }
    return fbP;
  }
  /* 上位20人のまとめを読み書きする部品（lib/tg-board.js）。このファイルと同じ場所から読む */
  let bdP = null;
  function board() {
    if (root.TGBoard) return Promise.resolve(root.TGBoard);
    if (!bdP) {
      bdP = new Promise((ok, ng) => {
        let src = 'https://tgarashigames.com/lib/tg-board.js';
        try { if (ME && ME.src) src = new URL('tg-board.js', ME.src).href; } catch (e) {}
        const s = document.createElement('script'); s.src = src; s.async = true;
        s.onload = () => root.TGBoard ? ok(root.TGBoard) : ng(new Error('board'));
        s.onerror = () => ng(new Error('board'));
        (document.head || document.documentElement).appendChild(s);
      });
      bdP.catch(() => { bdP = null; });
    }
    return bdP;
  }
  /* ランキングを見るときは、まとめ（tops/<col>）を1件読むだけ */
  const firestore = {
    async top(col, n, asc) {
      const [fx, B] = await Promise.all([fb(), board()]);
      return (await B.top(fx, col, asc)).slice(0, n);
    },
    /* 載せる → 記録のid（20位に入らなかったら null） */
    async add(col, nm, score, asc) {
      const [fx, B] = await Promise.all([fb(), board()]);
      const r = await B.add(fx, col, nm, score, asc);
      return r.id;
    }
  };

  /* ---------- 1つのゲーム ---------- */
  const TOPN = 20, MAXSC = Number.MAX_SAFE_INTEGER, MAXRUN = 30 * 60;
  const tag = s => String(s).replace(/[\s#.,!?！？、。・:：/\\'"()（）「」]/g, '');
  /* アクセス解析と、遊び始めた回数（どちらも lib/tg-ga.js が受け持つ） */
  function tgEvent(name, p) { try { if (root.tgEvent) root.tgEvent(name, p); } catch (e) {} }

  /* ---------- 結果の絵（1200×675） ----------
     card: {canvas: ゲームのcanvas, bg: 地の色, rays: 放射の色, head: 小見出し, big: いちばん大きい1行, sub: 添える1行, ng: 残念なとき true}
     card に image（canvas）を渡すと、ここでは何も描かずにその絵を使う（写真のような絵にしたいゲーム用）
     canvas の上から cut（既定 .79）までを写真にする（下の「タップでもう一回」とボタンの場所は入れない） */
  const CARD_FONT = '"Dela Gothic One","Hiragino Kaku Gothic StdN","Noto Sans JP",sans-serif';
  function drawCard(o, d) {
    if (d.image) return d.image;                  // ゲーム側で描いた絵（1200×675のcanvas）をそのまま使う
    const W = 1200, H = 675, INK = '#1c1020', cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    c.fillStyle = d.bg || '#ffd90f'; c.fillRect(0, 0, W, H);
    c.fillStyle = d.rays || 'rgba(255,255,255,.28)';
    for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; c.beginPath(); c.moveTo(800, 300); c.lineTo(800 + 1400 * Math.cos(a), 300 + 1400 * Math.sin(a)); c.lineTo(800 + 1400 * Math.cos(a + .157), 300 + 1400 * Math.sin(a + .157)); c.fill(); }
    /* 写真 */
    const s = d.canvas, sh = Math.round(s.height * (d.cut || .79)), sw = Math.min(s.width, Math.round(sh * .8)), sx = Math.round((s.width - sw) / 2);
    const ph = 530, pw = Math.round(ph * sw / sh), px = 56 + (424 - pw) / 2;
    c.save(); c.translate(px + pw / 2, 312); c.rotate(-.03);
    c.fillStyle = INK; c.fillRect(-pw / 2 - 4, -ph / 2 - 4, pw + 20, ph + 20);
    c.fillStyle = '#fffdf2'; c.fillRect(-pw / 2 - 12, -ph / 2 - 12, pw + 24, ph + 24);
    c.lineWidth = 6; c.strokeStyle = INK; c.strokeRect(-pw / 2 - 12, -ph / 2 - 12, pw + 24, ph + 24);
    c.drawImage(s, sx, 0, sw, sh, -pw / 2, -ph / 2, pw, ph);
    c.restore();
    /* 文字：幅に入らなければ小さくする */
    const X = 540, MW = 612;
    const text = (t, y, size, col, out) => {
      t = String(t || ''); if (!t) return;
      c.font = size + 'px ' + CARD_FONT; const w = c.measureText(t).width; if (w > MW) { size = Math.floor(size * MW / w); c.font = size + 'px ' + CARD_FONT; }
      c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
      if (out) { c.lineWidth = size * .34 + 8; c.strokeStyle = INK; c.strokeText(t, X, y); c.lineWidth = size * .2; c.strokeStyle = out; c.strokeText(t, X, y); }
      else { c.lineWidth = Math.max(8, size * .24); c.strokeStyle = INK; c.strokeText(t, X, y); }
      c.fillStyle = col; c.fillText(t, X, y);
    };
    text(o.title, 100, 58, '#ffd90f');
    text(d.head, 200, 34, '#fffdf2');
    text(d.big, 320, 124, d.ng ? '#fffdf2' : '#e8112d', d.ng ? '#e8112d' : '#fffdf2');
    text(d.sub, 450, 36, '#fffdf2');
    text('あなたもやってみて', 540, 28, '#ffd90f');
    c.fillStyle = '#e62e1e'; c.fillRect(0, H - 58, W, 58); c.fillStyle = INK; c.fillRect(0, H - 63, W, 5);
    c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.font = '28px ' + CARD_FONT; c.textAlign = 'left'; c.fillText('とうがらしGAMES', 40, H - 28);
    c.textAlign = 'right'; c.font = '24px ' + CARD_FONT; c.fillText(o.url.replace(/^https?:\/\//, ''), W - 40, H - 28);
    return cv;
  }
  const cardFile = (o, d, id) => new Promise(res => {
    try { drawCard(o, d).toBlob(b => res(b ? new File([b], id + '-' + Date.now().toString(36) + '.png', { type: 'image/png' }) : null), 'image/png'); } catch (e) { res(null); }
  });

  function game(id, o) {
    if (!/^[a-z0-9]{1,20}$/.test(id)) throw new Error('ゲームのidは英小文字と数字だけ（20文字まで）');
    o = Object.assign({
      title: id,
      order: 'high',                    // 'high'＝大きいほど良い / 'low'＝小さいほど良い（タイムなど）
      rank: s => Math.round(s),         // 点数 → ランキング用の整数（1以上。上限なし）。null を返すと載せない
      unrank: r => r,                   // ランキングの整数 → 点数
      format: s => Math.round(s).toLocaleString('ja-JP'),
      url: 'https://tgarashigames.com/' + id + '/',
      board: null,                      // ランキングを新しく始めたいとき、別の名前（mg_<board>）。省略時は id
      tags: null,                       // 省略時は [title, 'とうがらしGAMES']
      migrate: null,                    // 前の保存から引っ越すとき () => ({best, plays})
      auto: true                        // 終わったときに自動でランキングに載せる（false で止める）
    }, o || {});
    const low = o.order === 'low';
    const better = (a, b) => b == null || (low ? a < b : a > b);
    const col = 'mg_' + (o.board || id);
    /* 結果の絵に使う字を先に読んでおく（ほかの字はゲームの画面で読み込み済み） */
    try { document.fonts.load('40px "Dela Gothic One"', o.title + 'とうがらしGAMESあなたもやってみて0123456789,.+−/' + o.url).catch(() => {}); } catch (e) {}

    /* 前の保存の引っ越し（1回だけ） */
    if (o.migrate && !readAll().games[id]) {
      let m = null; try { m = o.migrate(); } catch (e) {}
      if (m && (m.best != null || m.plays)) update(id, g => { if (m.best != null && isFinite(m.best)) g.best = +m.best; g.plays = Math.max(0, m.plays | 0); g.first = today(); });
    }

    /* 遊んだ時間（画面が隠れている間は数えない） */
    let t0 = 0, acc = 0, hiddenAt = 0;
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
      if (!t0) return;
      if (document.hidden) hiddenAt = Date.now(); else if (hiddenAt) { t0 += Date.now() - hiddenAt; hiddenAt = 0; }
    });

    let lastSent = null, playing = false;
    const rec = {
      id, title: o.title, opts: o,
      get best() { return (readAll().games[id] || blank()).best; },
      get plays() { return (readAll().games[id] || blank()).plays; },
      get sec() { return (readAll().games[id] || blank()).sec; },
      get posted() { return (readAll().games[id] || blank()).posted; },
      format: s => s == null ? '―' : o.format(s),
      get playing() { return playing; },
      start() { if (!t0) { t0 = Date.now(); hiddenAt = 0; tgEvent('game_start', { game_id: id }); } playing = true; home.playing(true); },
      /* 1回の遊びが終わった。score が null なら「記録なし」（失敗など）で回数と時間だけ数える */
      finish(score) {
        const now = Date.now();
        playing = false;
        home.playing(false);
        rankBtn.ended();
        if (t0) acc = Math.min(MAXRUN, Math.max(0, ((hiddenAt || now) - t0) / 1000));
        t0 = 0; hiddenAt = 0;
        let isNew = false, first = false;
        const ok = score != null && isFinite(score);
        const g = update(id, g => {
          first = g.best == null;
          g.plays++; g.sec = Math.round((g.sec + acc) * 10) / 10; g.last = today(); g.first = g.first || g.last;
          if (ok && better(+score, g.best)) { g.best = +score; isNew = true; }
        });
        tgEvent('game_end', { game_id: id, play_sec: Math.round(acc), new_best: isNew });
        acc = 0;
        if (o.auto !== false) auto.after(rec, isNew);
        return { best: g.best, isNew, firstRecord: isNew && first, plays: g.plays, sec: g.sec };
      },
      /* シェア文（URLとハッシュタグつき）。最後に @tgarashigames を入れて、作者のXに届くようにする */
      shareText(text) {
        return [text, rec.shareTags(), o.url].filter(Boolean).join('\n') + ' via @' + X_ACCOUNT;
      },
      shareTags() { return (o.tags || [o.title, 'とうがらしGAMES']).map(tag).filter(Boolean).map(t => '#' + t).join(' '); },
      /* Xの投稿画面の住所（via で「via @tgarashigames」がつく） */
      xURL(text) {
        return 'https://x.com/intent/post?text=' + encodeURIComponent([text, rec.shareTags()].filter(Boolean).join('\n')) +
          '&url=' + encodeURIComponent(o.url || '') + '&via=' + X_ACCOUNT;
      },
      /* Xにシェア。先に写真と文を見せる窓をひらき、「Xに投稿する」で投稿へ。card を渡すと、結果の絵がつく。
         → 'shared'（投稿へ進んだ） | 'cancel'（進まずに閉じた） | 'copied' | 'fail'（窓を出せない古いブラウザで、文だけコピーしたとき） */
      async share(text, card) {
        const making = card ? cardFile(o, card, id) : null;      // 押した瞬間の画面を写す
        let r;
        if (typeof HTMLDialogElement === 'function') r = await shareBox(rec, text, making);
        else r = await copyText(rec.shareText(text)) ? 'copied' : 'fail';
        tgEvent('share', { game_id: id, method: card ? 'image' : 'text', result: r });
        return r;
      },
      rankable(s) { if (s == null) return false; const r = o.rank(s); return Number.isInteger(r) && r > 0 && r <= MAXSC; },
      /* 上位n人 → [{name, score, me}] （score はゲームの点数に戻したもの） */
      async top(n) {
        const rows = await TG.backend.top(col, Math.min(n || TOPN, 50), low);
        return rows.map(r => ({ name: name.bad(r.name) ? T`（伏せた名前）` : r.name, score: o.unrank(r.score), me: r.id === lastSent }));
      },
      /* 自己ベストがまだ載っておらず、上位に入るか → {in:true, place} / {in:false, why, need}（つながらなければ投げる） */
      async check() {
        const best = rec.best;
        if (!rec.rankable(best)) return { in: false, why: 'none' };
        const sc = o.rank(best), p = rec.posted;
        if (p != null && !(low ? sc < p : sc > p)) return { in: false, why: 'posted' };
        const rows = await TG.backend.top(col, TOPN, low);
        const sc0 = rows.map(r => r.score), last = sc0[sc0.length - 1];
        if (sc0.length >= TOPN && !(low ? sc < last : sc > last)) return { in: false, why: 'low', need: o.unrank(last) };
        const who = name.get();
        if (who && rows.some(r => r.name === who && (low ? r.score <= sc : r.score >= sc))) { update(id, g => { g.posted = sc; }); return { in: false, why: 'posted' }; }
        return { in: true, sc, place: sc0.filter(v => low ? v <= sc : v >= sc).length + 1 };
      },
      /* 「載せない」を選んだ記録（同じ記録では聞き直さない） */
      get declined() { return (readAll().games[id] || blank()).declined; },
      decline() { const b = rec.best; if (rec.rankable(b)) { const sc = o.rank(b); update(id, g => { g.declined = sc; }); } },
      /* 自己ベストをランキングに載せる。
         → {ok:true, place} / {ok:false, why:'noname'|'badname'|'none'|'posted'|'low'|'offline', need} */
      async submit(nm) {
        if (nm != null && !name.set(nm)) return { ok: false, why: name.clean(nm) ? 'badname' : 'noname' };
        const who = name.get();
        if (!who) return { ok: false, why: 'noname' };
        if (name.bad(who)) return { ok: false, why: 'badname' };
        const best = rec.best;
        if (!rec.rankable(best)) return { ok: false, why: 'none' };
        const sc = o.rank(best);
        const p = rec.posted;
        if (p != null && !(low ? sc < p : sc > p)) return { ok: false, why: 'posted' };
        try {
          const rows = await TG.backend.top(col, TOPN, low);
          const sc0 = rows.map(r => r.score);
          const last = sc0[sc0.length - 1];
          if (sc0.length >= TOPN && !(low ? sc < last : sc > last)) return { ok: false, why: 'low', need: o.unrank(last) };
          const mine = rows.filter(r => r.name === who).map(r => r.score);
          if (mine.some(v => low ? v <= sc : v >= sc)) { update(id, g => { g.posted = sc; }); return { ok: false, why: 'posted' }; }
          const sent = await TG.backend.add(col, who, sc, low);
          if (!sent) return { ok: false, why: 'low', need: last == null ? null : o.unrank(last) };
          lastSent = sent;
          update(id, g => { g.posted = sc; });
          return { ok: true, place: sc0.filter(v => low ? v <= sc : v >= sc).length + 1 };
        } catch (e) { return { ok: false, why: 'offline' }; }
      }
    };
    if (o.auto !== false) rankBtn.use(rec);
    return rec;
  }

  /* ---------- 大元トップ用：全部のゲームの合計 ---------- */
  function summary() {
    const g = readAll().games; let plays = 0, sec = 0;
    Object.keys(g).forEach(k => { plays += g[k].plays | 0; sec += +g[k].sec || 0; });
    return { plays, sec: Math.round(sec), played: Object.keys(g).filter(k => g[k].plays > 0), games: JSON.parse(JSON.stringify(g)) };
  }

  /* ---------- そのまま使えるランキング画面（使わなくてもよい） ---------- */
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const MSG = {
    get noname() { return T`名前を入れてください`; }, get badname() { return T`その名前は使えません。別の名前にしてください`; }, get none() { return T`まだ載せられる記録がありません`; },
    get posted() { return T`自己ベストはもうランキングに載っています`; }, get offline() { return T`ランキングにつながりませんでした。電波を確かめて、もう一度ためしてください`; }
  };
  const CSS = `.tg-dlg{position:fixed;inset:0;margin:auto;width:min(92vw,380px);height:fit-content;max-height:86vh;overflow:auto;box-sizing:border-box;padding:18px 16px 14px;
 font:inherit;font-size:15px;line-height:1.5;color:#1a1a1a;background:#fff;border:3px solid #1a1a1a;border-radius:12px;-webkit-user-select:text;user-select:text;text-align:left}
.tg-dlg::backdrop{background:rgba(0,0,0,.55)}
.tg-dlg h2{margin:0 0 4px;font-size:20px}.tg-dlg p{margin:6px 0}.tg-dlg small{opacity:.75}
.tg-dlg ol{list-style:none;margin:10px 0;padding:0}.tg-dlg li{display:flex;gap:8px;align-items:baseline;padding:5px 6px;border-bottom:1px solid #0002}
.tg-dlg li i{font-style:normal;min-width:2.2em;text-align:right;opacity:.7}.tg-dlg li span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tg-dlg li.me{background:#fff2a8;font-weight:bold}
.tg-dlg .tg-row{display:flex;gap:6px;margin-top:6px}.tg-dlg input{flex:1;min-width:0;font:inherit;font-size:16px;padding:8px;border:2px solid #1a1a1a;border-radius:8px;background:#fff;color:#1a1a1a}
.tg-dlg button{position:static;transform:none;font:inherit;font-size:15px;min-height:44px;padding:0 14px;color:#1a1a1a;background:#fff;border:2px solid #1a1a1a;border-radius:8px;cursor:pointer;inset:auto}
.tg-dlg .tg-go{background:#1a1a1a;color:#fff}.tg-dlg .tg-msg{min-height:1.5em;font-size:14px}.tg-dlg .tg-nav{display:flex;justify-content:flex-end;margin-top:10px}
.tg-dlg .tg-pic{display:grid;place-items:center;aspect-ratio:16/9;margin:8px 0;border:2px solid #1a1a1a;border-radius:8px;overflow:hidden;background:#eee;font-size:14px}
.tg-dlg .tg-pic img{display:block;width:100%;height:100%;object-fit:contain;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto}
.tg-dlg .tg-tx{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px}.tg-dlg .tg-x{width:100%;min-height:50px;font-size:17px;background:#000}.tg-dlg .tg-x:disabled{opacity:.5}
@media (orientation:landscape) and (max-height:520px){.tg-dlg:has(.tg-pic){width:min(94vw,640px)}.tg-dlg .tg-pic{float:left;width:52%;box-sizing:border-box;margin:4px 14px 4px 0}.tg-dlg:has(.tg-pic) .tg-x{width:calc(48% - 14px)}}
.tg-dlg .tg-box{padding:10px;border:2px dashed #1a1a1a55;border-radius:10px;margin-top:8px}`;
  function dialog(html) {
    if (!document.getElementById('tg-css')) { const s = document.createElement('style'); s.id = 'tg-css'; s.textContent = CSS; document.head.append(s); }
    const d = document.createElement('dialog'); d.className = 'tg-dlg'; d.innerHTML = html;
    /* ゲーム側のキー操作（スペースでジャンプなど）に届かないようにする */
    ['keydown', 'keyup', 'pointerdown', 'pointerup', 'touchstart'].forEach(t => d.addEventListener(t, e => { if (t !== 'keydown' || e.key !== 'Escape') e.stopPropagation(); }));
    document.body.append(d);
    const done = new Promise(res => { d.addEventListener('close', () => { d.remove(); res(); }); });
    d.showModal();
    return { d, done };
  }
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
    try {
      const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta); ta.select(); const r = document.execCommand('copy'); ta.remove(); return r;
    } catch (e) { return false; }
  }
  /* ---------- Xにシェアする窓 ----------
     Xの投稿画面には、ページから写真を渡せない。そこで端末ごとに渡し方を変える。
     sheet … スマホの共有画面に写真と文を渡す（Xを選ぶと両方入る）
     paste … 写真をコピーしてXの投稿画面をひらく（貼り付けると写真がつく）。コピーできなければ保存する
     save  … 写真を長押しで保存してもらい、Xの投稿画面で選んでもらう（アプリの中のブラウザなど）
     text  … 写真がないとき。Xの投稿画面をひらくだけ */
  const HOW = {
    get sheet() { return T`次の画面で「X」を選ぶと、写真と文が入ります。`; },
    get paste() { return T`写真をコピーして、Xの投稿画面をひらきます。そこで貼り付けると、写真がつきます。`; },
    get save() { return T`先に、上の写真を長押しして保存してください。Xの投稿画面で、その写真を選べます。`; },
    text: ''
  };
  async function shareBox(rec, text, making) {
    const { d, done } = dialog(`<h2>${T`Xにシェア`}</h2>${making ? `<div class="tg-pic">${T`写真を用意しています…`}</div>` : ''}<p class="tg-tx">${esc(text + '\n' + rec.shareTags())}</p>
 <button class="tg-go tg-x" type="button" disabled>${T`Xに投稿する`}</button><p class="tg-msg" role="status"></p>
 <div class="tg-nav"><button class="tg-close" type="button">${T`閉じる`}</button></div>`);
    const $ = s => d.querySelector(s), go = $('.tg-x'), msg = $('.tg-msg'), nav = root.navigator;
    /* 長押しで写真を保存できるようにする（ゲームは画面全体で長押しを止めている） */
    d.addEventListener('contextmenu', e => e.stopPropagation());
    let r = 'cancel', url = '';
    $('.tg-close').onclick = () => d.close();
    d.addEventListener('click', e => { if (e.target === d) { const b = d.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) d.close(); } });
    const ready = async () => {
      const f = making && await making, touch = root.matchMedia('(pointer:coarse)').matches, pic = $('.tg-pic');
      if (f) { url = URL.createObjectURL(f); const im = new Image(); im.alt = T`投稿につける写真`; im.src = url; pic.textContent = ''; pic.append(im); } else if (pic) pic.remove();
      let sheet = false; try { sheet = !!(f && touch && nav.share && nav.canShare && nav.canShare({ files: [f] })); } catch (e) {}
      let how = !f ? 'text' : sheet ? 'sheet' : touch ? 'save' : 'paste';
      msg.textContent = HOW[how]; go.disabled = false;
      go.onclick = async () => {
        if (how === 'sheet') {
          try { await nav.share({ files: [f], text: rec.shareText(text) }); r = 'shared'; d.close(); }
          catch (e) { if (!e || e.name !== 'AbortError') { how = 'save'; msg.textContent = T`共有画面をひらけませんでした。` + HOW.save; } }
          return;
        }
        /* コピーは、Xの画面に移る前に始める（移ったあとでは断られる） */
        let copy = null;
        if (how === 'paste') { try { copy = nav.clipboard.write([new root.ClipboardItem({ [f.type]: f })]).then(() => true, () => false); } catch (e) { copy = Promise.resolve(false); } }
        const w = root.open(rec.xURL(text), '_blank'); if (w) { try { w.opener = null; } catch (e) {} }
        r = 'shared';
        if (copy) {
          if (await copy) msg.textContent = T`写真をコピーしました。Xの投稿欄に貼り付けてください。`;
          else {
            const a = document.createElement('a'); a.href = url; a.download = f.name; d.append(a); a.click(); a.remove();
            msg.textContent = T`写真を保存しました。Xの投稿画面で、その写真を選んでください。`;
          }
        }
        if (!w) msg.innerHTML += ` <a href="${esc(rec.xURL(text))}" target="_blank" rel="noopener">${T`Xの投稿画面をひらく`}</a>`;
      };
    };
    ready();
    await done; if (url) URL.revokeObjectURL(url);
    return r;
  }
  async function ranking(rec, opt) {
    opt = opt || {};
    const { d, done } = dialog(`<h2>${T`ランキング`}</h2><p><small>${T`${esc(rec.title)}・上位${TOPN}人`}</small></p>
 <p>${T`あなたの自己ベスト：`}<b>${esc(rec.format(rec.best))}</b></p><div class="tg-post"></div>
 <p class="tg-msg tg-st">${T`読み込み中…`}</p><ol></ol><div class="tg-nav"><button class="tg-close" type="button">${T`閉じる`}</button></div>`);
    const $ = s => d.querySelector(s), st = $('.tg-st');
    $('.tg-close').onclick = () => d.close();
    async function load() {
      st.textContent = T`読み込み中…`;
      try {
        const rows = await rec.top(TOPN);
        $('ol').innerHTML = rows.map((r, i) => `<li class="${r.me ? 'me' : ''}"><i>${i + 1}</i><span>${esc(r.name)}</span><b>${esc(rec.format(r.score))}</b></li>`).join('');
        st.textContent = rows.length ? '' : T`まだだれも載っていません。一番乗りのチャンスです`;
      } catch (e) { st.textContent = MSG.offline; }
    }
    function form() {
      const box = $('.tg-post'), b = rec.best, p = rec.posted, low = rec.opts.order === 'low';
      if (!rec.rankable(b)) { box.innerHTML = ''; return; }
      const sc = rec.opts.rank(b);
      if (p != null && !(low ? sc < p : sc > p)) { box.innerHTML = `<p><small>${T`自己ベストはランキングに送ってあります`}</small></p>`; return; }
      box.innerHTML = `<div class="tg-box"><p>${T`自己ベストをランキングに載せますか？`}</p><div class="tg-row"><input maxlength="10" placeholder="${T`名前（10文字まで）`}" value="${esc(name.get())}" autocomplete="nickname" enterkeyhint="send"><button class="tg-go" type="button">${T`載せる`}</button></div><p class="tg-msg tg-pm"><small>${T`名前は全員に見えます。あとで変えられます`}</small></p></div>`;
      const inp = box.querySelector('input'), go = box.querySelector('button'), pm = box.querySelector('.tg-pm');
      const send = async () => {
        go.disabled = inp.disabled = true; pm.textContent = T`送信中…`;
        const r = await rec.submit(inp.value);
        if (r.ok) { box.innerHTML = `<p><b>${T`${r.place}位に載りました！`}</b></p>`; load(); return; }
        go.disabled = inp.disabled = false;
        pm.textContent = r.why === 'low' ? T`ランキング入りまで、あと少し（20位は ${rec.format(r.need)}）` : (MSG[r.why] || MSG.offline);
        if (r.why === 'posted') box.innerHTML = `<p><small>${MSG.posted}</small></p>`;
        else if (r.why !== 'low') inp.focus();
      };
      go.onclick = send;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
    }
    form(); load();
    return done;
  }

  /* ---------- 終わったときに自動でランキングに載せる ---------- */
  const auto = (function () {
    const CSST = `.tg-toast{position:fixed;z-index:60;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translate(-50%,-140%);max-width:min(92vw,420px);box-sizing:border-box;
 padding:10px 16px;font:inherit;font-size:15px;line-height:1.4;text-align:center;color:#1a1a1a;background:#ffe14d;border:3px solid #1a1a1a;border-radius:999px;
 box-shadow:0 4px 0 #1a1a1a;cursor:pointer;transition:transform .35s cubic-bezier(.2,1.4,.4,1);-webkit-tap-highlight-color:transparent}
.tg-toast.on{transform:translate(-50%,0)}.tg-toast small{display:block;font-size:12px;opacity:.75}
.tg-dlg .tg-big{font-size:28px;margin:2px 0 6px}.tg-dlg .tg-place{display:inline-block;padding:0 8px;background:#ffe14d;border-radius:6px}`;
    const css = () => { if (!document.getElementById('tg-auto-css')) { const s = document.createElement('style'); s.id = 'tg-auto-css'; s.textContent = CSST; document.head.append(s); } };
    const checked = {}, busy = {};
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    /* 遊んでいない・ほかの小窓が開いていない時まで待つ */
    async function idle(rec) {
      for (let i = 0; i < 2400; i++) {
        if (!rec.playing && !document.querySelector('dialog.tg-dlg[open]') && !document.hidden) return true;
        await sleep(500);
      }
      return false;
    }
    function toast(rec, place) {
      css();
      const old = document.querySelector('.tg-toast'); if (old) old.remove();
      const t = document.createElement('button'); t.type = 'button'; t.className = 'tg-toast';
      t.innerHTML = T`ランキング <b>${place}位</b> に載りました！` + `<small>${T`${esc(name.get())} として・押すと順位表`}</small>`;
      ['pointerdown', 'pointerup', 'mousedown', 'touchstart', 'keydown', 'keyup'].forEach(k => t.addEventListener(k, e => e.stopPropagation(), { passive: true }));
      t.onclick = () => { t.remove(); ranking(rec); };
      document.body.append(t);
      requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('on')));
      setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, 4200);
    }
    /* 名前がまだの人に聞く小窓 */
    function ask(rec, place) {
      const { d, done } = dialog(`<h2>${T`ランキング入り！`}</h2><p><small>${esc(rec.title)}</small></p>
 <p>${T`自己ベスト ${`<b>${esc(rec.format(rec.best))}</b>`} で ${`<span class="tg-place"><b>${T`${place}位`}</b></span>`} に入れます。名前を入れると、そのまま載ります。`}</p>
 <div class="tg-row"><input maxlength="10" placeholder="${T`名前（10文字まで）`}" autocomplete="nickname" enterkeyhint="send"><button class="tg-go" type="button">${T`載せる`}</button></div>
 <p class="tg-msg"><small>${T`名前は全員に見えます。次からは、ランキングに入るとこの名前で自動で載ります`}</small></p>
 <div class="tg-nav"><button class="tg-no" type="button">${T`載せない`}</button></div>`);
      const $ = s => d.querySelector(s), inp = $('input'), go = $('.tg-go'), msg = $('.tg-msg');
      let sent = false;
      $('.tg-no').onclick = () => d.close();
      d.addEventListener('cancel', () => {});
      const send = async () => {
        go.disabled = inp.disabled = true; msg.textContent = T`送信中…`;
        const r = await rec.submit(inp.value);
        if (r.ok) {
          sent = true;
          d.innerHTML = `<h2>${T`載りました！`}</h2><p class="tg-big"><span class="tg-place"><b>${T`${r.place}位`}</b></span></p><p>${esc(name.get())}・${esc(rec.format(rec.best))}</p>
 <div class="tg-nav" style="gap:8px"><button class="tg-see" type="button">${T`順位表を見る`}</button><button class="tg-go tg-close" type="button">${T`閉じる`}</button></div>`;
          d.querySelector('.tg-close').onclick = () => d.close();
          d.querySelector('.tg-see').onclick = () => { d.close(); setTimeout(() => ranking(rec), 50); };
          d.querySelector('.tg-close').focus();
          return;
        }
        go.disabled = inp.disabled = false;
        if (r.why === 'posted') { sent = true; msg.textContent = MSG.posted; return; }
        msg.textContent = r.why === 'low' ? T`少しの差でランキングから外れました（20位は ${rec.format(r.need)}）` : (MSG[r.why] || MSG.offline);
        if (r.why !== 'low') inp.focus();
      };
      go.onclick = send;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
      setTimeout(() => inp.focus(), 60);
      done.then(() => { if (!sent) rec.decline(); });
    }
    async function run(rec, isNew) {
      const id = rec.id;
      if (busy[id]) return;
      const b = rec.best;
      if (!rec.rankable(b)) return;
      const sc = rec.opts.rank(b), low = rec.opts.order === 'low', p = rec.posted;
      if (p != null && !(low ? sc < p : sc > p)) return;          // もう載っている
      if (rec.declined === sc) return;                             // この記録は「載せない」
      if (!isNew && checked[id] === sc) return;                    // この記録はさっき確かめた
      busy[id] = true;
      try {
        await sleep(800);                                          // 結果画面を先に見せる
        const c = await rec.check();
        checked[id] = sc;
        if (!c.in) return;
        const who = name.get();
        if (who && !name.bad(who)) {
          const r = await rec.submit();
          if (r.ok) { if (await idle(rec)) toast(rec, r.place); }
          else if (r.why === 'offline') checked[id] = null;
          return;
        }
        if (!(await idle(rec))) return;
        if (rec.best !== b && rec.rankable(rec.best)) { busy[id] = false; return await run(rec, true); }  // 待っている間に記録が伸びた
        ask(rec, c.place);
      } catch (e) { checked[id] = null; }
      finally { busy[id] = false; }
    }
    return {
      after(rec, isNew) {
        if (typeof document === 'undefined' || typeof HTMLDialogElement === 'undefined') return;
        run(rec, isNew);
      }
    };
  })();

  /* ---------- とうがらしGAMESへ戻るボタン（どのゲームにも自動でつく） ----------
     この部品を読んだページには、画面の上の角に「とうがらしGAMES」へ戻る小さなボタンが出る。
     ・見た目はそのゲームの「音」ボタン（なければ最初の固定ボタン）の色・枠・角丸・字をまねる
     ・その「音」ボタンなどがいない方の角に出る（左上がふさがっていれば右上）
     ・遊んでいる間（rec.start() から rec.finish() まで）は消えずに、「‹」だけの小さな丸になる。
       まちがって触っても抜けないように、1回目で文字がひらき、2回目で戻る
     ゲーム側で変えたいとき:
       <script src="../lib/tg-record.js" data-home="tr"></script>  … tl / tr / bl / br で角を決める、off で出さない
       data-home-mini="72,10"        … 小さな丸の場所（左から,上から。左をマイナスにすると右から）。点数などに重なるときに
       data-home-play="#ov[hidden]"  … rec を使わないゲーム用。これに合う要素がある間を「遊んでいる間」とみなす
       data-home-sub="../yuenchi/|ゆうえんちへ"  … 反対の角に、ゲーム集へ戻る札もならべる（遊んでいる間は出ない）
       TG.home.hide() / TG.home.show()  … 自分で小さくする・大きくする */
  const home = (function () {
    if (typeof document === 'undefined') return { playing() {}, hide() {}, show() {}, relabel() {}, dress() {}, busy: false, el: null };
    const want = ((ME && ME.dataset && ME.dataset.home) || 'auto').toLowerCase();
    let url = '../';
    try { if (ME && ME.src) url = new URL('../', ME.src).href; } catch (e) {}
    if (ME && ME.dataset && ME.dataset.homeUrl) url = ME.dataset.homeUrl;
    const opt = (ME && ME.dataset) || {}, miniAt = (opt.homeMini || '').split(',').map(Number), subOf = (opt.homeSub || '').split('|');
    let sub = null, openT = 0;
    let el = null, busy = false, off = want === 'off', manual = null;
    const CSSH = `.tg-home{position:fixed;z-index:50;display:inline-flex;align-items:center;gap:.35em;box-sizing:border-box;min-height:40px;padding:0 12px;
 font:inherit;font-size:13px;line-height:1;white-space:nowrap;text-decoration:none;color:#fff;background:rgba(20,16,24,.78);border:2px solid rgba(255,255,255,.85);
 border-radius:999px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:opacity .2s,transform .2s}
.tg-home::before{content:"";width:.5em;height:.5em;border:solid currentColor;border-width:0 0 .16em .16em;transform:rotate(45deg);margin-right:.05em}
.tg-rk::before{content:none}
.tg-home:focus-visible{outline:3px solid #e8112d;outline-offset:2px}
.tg-home[data-mini]{width:40px;min-height:40px!important;height:40px;padding:0!important;justify-content:center;gap:0;font-size:0!important;opacity:.8}
.tg-home[data-mini]::before{width:10px;height:10px;border-width:0 0 2.5px 2.5px;margin:0 -4px 0 0}
.tg-home[hidden]{display:none}
.tg-home.tl{top:calc(10px + env(safe-area-inset-top));left:calc(10px + env(safe-area-inset-left))}
.tg-home.tr{top:calc(10px + env(safe-area-inset-top));right:calc(10px + env(safe-area-inset-right))}
.tg-home.bl{bottom:calc(14px + env(safe-area-inset-bottom));left:calc(10px + env(safe-area-inset-left))}
.tg-home.br{bottom:calc(14px + env(safe-area-inset-bottom));right:calc(10px + env(safe-area-inset-right))}
.tg-home.low{top:calc(62px + env(safe-area-inset-top))}
@media (max-width:340px){.tg-home{font-size:11px;padding:0 9px}}`;
    /* ゲームの固定ボタン（音ボタンなど）を探す */
    function fixedButtons() {
      return [...document.querySelectorAll('body button, body a')].filter(b => b !== el && b !== sub && b !== rankBtn.el && !b.closest('dialog') && !b.hidden && getComputedStyle(b).position === 'fixed');
    }
    function copyLook(el) {
      const b = document.getElementById('snd') || fixedButtons()[0];
      if (!b) return;
      const cs = getComputedStyle(b);
      el.style.fontFamily = cs.fontFamily;
      el.style.color = cs.color;
      el.style.background = cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? '' : cs.backgroundColor;
      el.style.border = cs.borderTopWidth + ' ' + cs.borderTopStyle + ' ' + cs.borderTopColor;
      el.style.borderRadius = cs.borderTopLeftRadius;
      if (cs.boxShadow !== 'none') el.style.boxShadow = cs.boxShadow;
      const h = parseFloat(cs.minHeight) || b.getBoundingClientRect().height;
      if (h >= 32 && h <= 56) el.style.minHeight = h + 'px';
    }
    /* 空いている角を選ぶ */
    function corner() {
      if (/^(tl|tr|bl|br)$/.test(want)) return want;
      const vw = innerWidth, wEl = el.getBoundingClientRect().width + 20, zone = (x0, x1) => fixedButtons().some(b => {
        const r = b.getBoundingClientRect(); return r.width && r.top < 60 && r.right > x0 && r.left < x1;
      });
      if (!zone(0, wEl)) return 'tl';
      if (!zone(vw - wEl, vw)) return 'tr';
      return 'tr low';
    }
    function place() {
      if (!el) return;
      el.removeAttribute('data-mini'); el.style.left = el.style.right = el.style.top = '';
      el.className = 'tg-home'; const c = corner(); el.className = 'tg-home ' + c;
      if (sub) sub.className = 'tg-home ' + (c === 'tl' ? 'tr' : 'tl');
      paint();
    }
    const isMini = () => manual != null ? !manual : busy;
    const words = () => { el.textContent = T`とうがらしGAMES`; el.setAttribute('aria-label', T`とうがらしGAMESへ戻る`); if (sub) sub.textContent = T([subOf[1]]); };
    function paint() {
      if (!el) return;
      const small = isMini(), mini = small && !openT, at = small && miniAt.length === 2, y = `calc(${miniAt[1]}px + env(safe-area-inset-top))`;
      el.toggleAttribute('data-mini', mini); el.toggleAttribute('data-open', small && !mini);
      el.style.top = at ? y : ''; el.style.left = at ? (miniAt[0] < 0 ? 'auto' : miniAt[0] + 'px') : ''; el.style.right = at ? (miniAt[0] < 0 ? -miniAt[0] + 'px' : 'auto') : '';
      if (sub) sub.hidden = small;
    }
    function shut() { clearTimeout(openT); openT = 0; paint(); }
    function style() { if (!document.getElementById('tg-home-css')) { const s = document.createElement('style'); s.id = 'tg-home-css'; s.textContent = CSSH; document.head.append(s); } }
    function mount() {
      if (el || off || !document.body) return;
      style();
      el = document.createElement('a');
      el.href = url;
      if (subOf[1]) { sub = document.createElement('a'); sub.href = subOf[0]; }
      words();
      /* 遊んでいる間の1回目は、文字をひらくだけ。3秒たつと小さな丸にもどる */
      el.addEventListener('click', e => { if (isMini() && !openT) { e.preventDefault(); openT = setTimeout(shut, 3000); paint(); } });
      for (const b of sub ? [sub, el] : [el]) {
        /* ゲームの「画面を押す」「スペースキー」に届かないようにする */
        ['pointerdown', 'pointerup', 'mousedown', 'touchstart', 'keydown', 'keyup'].forEach(t => b.addEventListener(t, e => e.stopPropagation(), { passive: true }));
        b.className = 'tg-home'; document.body.append(b); copyLook(b);
      }
      place();
      if (opt.homePlay) { const look = () => { const v = !!document.querySelector(opt.homePlay); if (v !== busy) { busy = v; manual = null; shut(); } }; look(); setInterval(look, 250); }
      addEventListener('resize', place);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    }
    if (!off) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else setTimeout(mount, 0); }
    return {
      get el() { return el; },
      get busy() { return isMini(); },
      dress(b) { style(); copyLook(b); },
      playing(v) { busy = !!v; manual = null; shut(); rankBtn.look(); },
      hide() { manual = false; shut(); },
      show() { manual = true; mount(); shut(); },
      relabel() { if (el) { words(); place(); } rankBtn.relabel(); },
      place
    };
  })();

  /* ---------- 始める前にランキングを見るボタン（data-rank のあるゲームだけ。書き方はこのファイルの先頭） ---------- */
  const rankBtn = (function () {
    const at = ((ME && ME.dataset && ME.dataset.rank) || '').trim(), on = (ME && ME.dataset && ME.dataset.rankOn) || '';
    if (!at) return { use() {}, ended() {}, look() {}, relabel() {}, el: null };
    const xy = /^-?\d+,-?\d+$/.test(at) ? at.split(',').map(Number) : null;
    let el = null, rec = null, end = '';               // end: 'wait' 終わって結果を待っている / 'seen' 結果が出ている
    const seen = q => [...document.querySelectorAll(q)].some(e => {
      if (e === el || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') return false;
      for (let p = e; p; p = p.parentElement) if (+getComputedStyle(p).opacity < .05) return false;
      return true;
    });
    function look() {
      if (!el || !xy) return;
      if (rec.playing || home.busy) { end = ''; el.hidden = true; return; }
      const result = seen('#rank,#rk');
      if (result) end = 'seen'; else if (end === 'seen') end = '';
      el.hidden = !!end || !!on && !seen(on);
    }
    function mount() {
      const box = xy ? document.body : document.querySelector(at);
      if (el || !box) return;
      el = document.createElement('button'); el.type = 'button'; el.textContent = T`ランキング`;
      ['pointerdown', 'pointerup', 'mousedown', 'touchstart', 'keydown', 'keyup'].forEach(k => el.addEventListener(k, e => e.stopPropagation(), { passive: true }));
      el.addEventListener('click', e => { e.stopPropagation(); el.blur(); ranking(rec); });
      if (xy) {
        /* ゲーム側の .tg-home の決まり（!important つき）に負けないように書く */
        const side = (v, a, b) => { const s = v < 0 ? b : a; el.style.setProperty(s, `calc(${Math.abs(v)}px + env(safe-area-inset-${s}))`, 'important'); el.style.setProperty(v < 0 ? a : b, 'auto', 'important'); };
        el.className = 'tg-home tg-rk'; home.dress(el);
        side(xy[0], 'left', 'right'); side(xy[1], 'top', 'bottom');
        setInterval(look, 250);
      }
      box.append(el); look();
    }
    return {
      use(r) { rec = r; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else setTimeout(mount, 0); },
      ended() { end = 'wait'; look(); },
      look, relabel() { if (el) el.textContent = T`ランキング`; },
      get el() { return el; }
    };
  })();

  /* ---------- 次のゲームをすすめる札 ----------
     中身は lib/tg-next.js（行き先の順番、題名とひとこと、出す場所）。ここでは読みこむだけ */
  function next(rec, into) { if (TG.next) TG.next(rec.id, into); else addEventListener('tg-next', () => TG.next && TG.next(rec.id, into), { once: true }); }
  if (typeof document !== 'undefined') {
    const load = () => {
      let src = 'https://tgarashigames.com/lib/tg-next.js';
      try { if (ME && ME.src) src = new URL('tg-next.js', ME.src).href; } catch (e) {}
      const s = document.createElement('script'); s.src = src; s.async = true; s.onload = () => dispatchEvent(new Event('tg-next'));
      document.head.append(s);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
  }

  const TG = root.TG = { version: 1, game, name, summary, backend: firestore, ui: { ranking, next }, home, setLang(l) { lang = l === 'ko' || l === 'en' ? l : 'ja'; home.relabel(); }, get lang() { return lang; }, _ls: ls };
})(typeof window !== 'undefined' ? window : globalThis);
