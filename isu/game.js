/* 椅子の上の服：本体。数字の決めごとは data.js、訳は lang.js、写真は img/（src/ の Blender で焼いたもの） */
(() => {
  'use strict';
  const D = window.ISU, L = window.$L, $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rec = window.TG ? TG.game('isu', {title: L`椅子の上の服`, tags: TGL.tags('의자위의옷', 'TheChair'), auto: false, format: x => kazu(x)}) : null;

  /* ---------- 数の書き方：万・億・兆… / 만・억・조… / million… ---------- */
  const lang = TGL.lang, U4 = lang === 'ko' ? ['', '만', '억', '조', '경', '해', '자'] : ['', '万', '億', '兆', '京', '垓', '秭'], U3 = ['', '', ' million', ' billion', ' trillion', ' quadrillion', ' quintillion', ' sextillion', ' septillion', ' octillion'];
  const com = n => Math.floor(n).toLocaleString('en-US');
  function kazu(n, long) {
    if (n < 100 && n % 1 > .04 && !long) return (Math.floor(n * 10) / 10).toFixed(1);
    if (n < 1e4 || (lang === 'en' && n < 1e6)) return com(n);
    const b = lang === 'en' ? 1e3 : 1e4, U = lang === 'en' ? U3 : U4; let k = Math.min(U.length - 1, Math.floor(Math.log(n) / Math.log(b) + 1e-9)), v = n / Math.pow(b, k);
    if (long && lang !== 'en') { const lo = Math.floor((v % 1) * 1e4); return com(v) + U[k] + (lo ? com(lo) + U[k - 1] : ''); }
    const d = v < 10 ? 2 : v < 100 ? 1 : 0, f = Math.pow(10, d); return (long ? (Math.floor(v * 1000) / 1000).toFixed(3) : String(Math.floor(v * f) / f)) + U[k];
  }
  const jikan = s => s < 3600 ? L`${Math.max(1, Math.floor(s / 60))}分` : s < 172800 ? L`${Math.floor(s / 3600)}時間` : L`${Math.floor(s / 86400)}日`;

  /* ---------- 保存（この端末の中だけ） ---------- */
  const KEY = 'tg-isu', N = D.EX.length;
  const fresh = (reb, chair) => ({v: 1, total: 0, bank: 0, n: Array(N).fill(0), by: Array(N + 1).fill(0), reb: reb || 0, chair: chair || 1, since: Date.now(), last: Date.now(), ok: 0});
  let s = fresh();
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1 && Array.isArray(o.n) && isFinite(o.total)) { s = Object.assign(fresh(), o); while (s.n.length < N) s.n.push(0); while (s.by.length < N + 1) s.by.push(0); } } catch (e) {}
  const save = () => { s.last = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  /* ---------- 音：布の「ふぁさ」と、知らせ。素材は使わず、その場で作る ---------- */
  let ac = null, nb = null, quiet = false; try { quiet = localStorage.getItem('tg-isu-mute') === '1'; } catch (e) {}
  function snd(f, len, vol, q) {
    if (quiet) return; try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime, a = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); a.buffer = nb; b.type = 'bandpass'; b.Q.value = q || .7;
      b.frequency.setValueAtTime(f * 1.7, t); b.frequency.exponentialRampToValueAtTime(f * .5, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + len * .25); g.gain.exponentialRampToValueAtTime(.0008, t + len); a.connect(b).connect(g).connect(ac.destination); a.start(t, Math.random() * .5, len);
    } catch (e) {}
  }
  function tone(fs, vol) { if (quiet || !ac) return; fs.forEach((f, i) => { const t = ac.currentTime + i * .11, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0008, t + .5); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .55); }); }
  const mute = $('mute'), face = () => { mute.setAttribute('aria-label', quiet ? L`音を出す` : L`音を消す`); mute.innerHTML = `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5v5h3.5L11 17V5L6.5 8.5z"/>${quiet ? '<path d="M14.5 8.5l5 5m0-5l-5 5"/>' : '<path d="M14.5 8.2a4 4 0 0 1 0 5.6M17 5.8a7.4 7.4 0 0 1 0 10.4"/>'}</svg>`; };
  mute.onclick = e => { e.stopPropagation(); quiet = !quiet; try { localStorage.setItem('tg-isu-mute', quiet ? '1' : '0'); } catch (x) {} face(); if (!quiet) snd(1400, .3, .2); }; face();

  /* ---------- 写真 ---------- */
  const im = $('pic').querySelectorAll('.ph'), url = i => 'img/' + D.PIC[i][0] + '.webp', got = {};
  let at = -1, top = 0, capT = 0;
  const now = () => { let i = D.PIC.length - 1; while (i && s.total < D.PIC[i][1]) i--; return i; };
  const load = i => got[i] || (got[i] = new Promise(ok => { const m = new Image(); m.onload = () => ok(true); m.onerror = () => { delete got[i]; ok(false); }; m.src = url(i); }));
  const say = t => { $('cap').textContent = t; $('cap').style.opacity = 1; capT = 7; };
  function look() {
    const i = now(); if (i === at) return; const old = at; at = i; const far = old >= 0 && D.PIC[i][0][0] !== D.PIC[old][0][0];
    load(i).then(ok => { if (at !== i || !ok) return; top ^= 1; const a = im[top], b = im[top ^ 1]; a.src = url(i); const on = b.classList.contains('on'); a.className = b.className = far && !calm ? 'ph far' : 'ph'; if (on) b.classList.add('on'); a.style.zIndex = 0; b.style.zIndex = -1;
      const show = () => { a.classList.add('on'); setTimeout(() => { if (at === i) b.classList.remove('on'); }, far ? 1100 : 230); }; a.decode ? a.decode().then(show, show) : show();
      if (old >= 0 && D.PIC[i][2]) { say(L(D.PIC[i][2])); if (far) snd(500, 1.4, .22); }
      for (let k = 1; k <= (i < 17 ? 4 : 2); k++) if (i + k < D.PIC.length) load(i + k); });
  }

  /* ---------- 投げる ---------- */
  const SPR = [...Array(8)].map((_, i) => 'img/t' + i + '.webp'); let flying = 0, lastKey = 0;
  function add(x, i) { s.total += x; s.bank += x; s.by[i] += x; }
  function toss(px, py) {
    if (rec && !rec.playing) rec.start();
    const g = D.tap(s) * (hot > 0 ? 7 : 1); add(g, N); snd(900 + Math.random() * 900, .24 + Math.random() * .1, .26); draw();
    const r = $('pic').getBoundingClientRect(), W = r.width, H = r.height; if (px == null) { px = W / 2; py = H * .8; }
    const p = document.createElement('span'); p.className = 'plus'; p.textContent = '+' + kazu(g); p.style.left = px + 'px'; p.style.top = (py - 20) + 'px'; $('pic').append(p);
    p.animate([{opacity: 1, transform: 'translate(-50%,0)'}, {opacity: 0, transform: 'translate(-50%,-52px)'}], {duration: 750, easing: 'ease-out'}).onfinish = () => p.remove();
    if (calm || flying > 7) return; flying++;
    const f = document.createElement('img'), side = Math.random() < .5 ? -1 : 1, big = at < 21 ? 1 : at < 28 ? .55 : .35; f.className = 'fuku'; f.src = SPR[Math.random() * 8 | 0]; f.alt = ''; $('pic').append(f);
    const w = Math.min(W * .34, 170), tx = W * .5 - w / 2 + (Math.random() - .5) * W * .1, ty = H * (at < 6 ? .52 : at < 17 ? .42 : .5) - w / 2, sx = side < 0 ? -w : W, sy = H * (.55 + Math.random() * .3), a = side * (40 + Math.random() * 90);
    f.animate([{transform: `translate(${sx}px,${sy}px) rotate(${a}deg) scale(${1.25 * big})`, opacity: 1}, {transform: `translate(${(sx + tx) / 2}px,${ty - H * .16}px) rotate(${a * .4}deg) scale(${1.1 * big})`, opacity: 1, offset: .55, easing: 'ease-in'}, {transform: `translate(${tx}px,${ty}px) rotate(0deg) scale(${.95 * big})`, opacity: 1, offset: .9}, {transform: `translate(${tx}px,${ty + 6}px) scale(${.95 * big},${.8 * big})`, opacity: 0}], {duration: 430, easing: 'ease-out'}).onfinish = () => { f.remove(); flying--; };
  }
  $('pic').addEventListener('pointerdown', e => { if (e.target.closest('button,#kita')) return; const r = $('pic').getBoundingClientRect(); toss(e.clientX - r.left, e.clientY - r.top); });
  $('pic').addEventListener('keydown', e => { if (e.target === $('pic') && (e.key === ' ' || e.key === 'Enter') && !e.repeat && Date.now() - lastKey > 60) { e.preventDefault(); lastKey = Date.now(); toss(); } });

  /* ---------- 言いわけ ---------- */
  let tab = 0, many = 1, sure = false, sig = '';
  const price = (i, k) => D.cost(i, s.n[i]) * (Math.pow(D.UP, k) - 1) / (D.UP - 1);
  const howmany = i => many || Math.max(1, Math.floor(Math.log(s.bank * (D.UP - 1) / D.cost(i, s.n[i]) + 1) / Math.log(D.UP) + 1e-9));
  const openTo = () => { let k = 0; while (k < N && (s.n[k] > 0 || s.total >= D.EX[k][1] * .6)) k++; return k; };   // ここまでは名前が見える
  function buy(i) {
    const k = howmany(i), c = price(i, k); if (c > s.bank * (1 + 1e-9)) return;
    const a = D.mult(s.n[i]); s.bank = Math.max(0, s.bank - c); s.n[i] += k; if (rec && !rec.playing) rec.start(); tone(D.mult(s.n[i]) > a ? [660, 880, 1100] : [560], .05); if (D.mult(s.n[i]) > a) say(L`「${L(D.EX[i][0])}」が、口ぐせになった。効きめ2倍。`); save(); draw(true);
  }
  function panel() {
    const box = $('list'), mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; box.append(e); return e; };
    box.textContent = ''; $('bar').hidden = tab !== 0;
    if (tab === 0) {
      const k = openTo();
      for (let i = 0; i < Math.min(N, k + 1); i++) {
        const b = mk('button', 'ex'); b.type = 'button'; b.dataset.i = i; b.innerHTML = '<strong></strong><i></i><small></small>';
        b.querySelector('strong').textContent = i < k ? L`「${L(D.EX[i][0])}」` : L`「……」`; if (i < k) b.onclick = () => buy(i); else b.disabled = true;
      }
    } else if (tab === 1) {
      mk('p', 'p', L`山が育つと、奥から物が出てくる。1つにつき、5%速く育つ。`);
      D.FIND.forEach((f, i) => { const have = s.total >= f[0]; if (!have && i && s.total < D.FIND[i - 1][0]) return; const r = mk('div', 'nani'), a = document.createElement('b'), b = document.createElement('span'); a.textContent = have ? L(f[1]) : L`まだ埋まっている`; b.textContent = L`${kazu(f[0])}着`; r.append(a, b); });
    } else {
      const g = D.rebound(s.total);
      mk('p', 'p').innerHTML = '<b></b>'; box.lastChild.firstChild.textContent = L`片づけたら、負け。`;
      mk('p', 'p', g ? L`それでも片づけると、椅子は空になる。ただし、リバウンドで次の椅子はずっと${g * 10}%ぶん速く埋まる。` : L`それでも片づけると、椅子は空になる。1万着をこえてから片づけると、リバウンドで次の椅子が速く埋まる。`);
      if (s.reb) mk('p', 'p', L`いま${s.chair}脚目。リバウンド +${kazu(s.reb * 10)}%`);
      const b = mk('button', 'big' + (sure ? ' go' : ''), sure ? L`本当に片づける（負け）` : L`片づける`); b.disabled = s.total < 1; b.onclick = () => { if (sure) { sure = false; tidy(); } else { sure = true; panel(); $('list').scrollTop = 9999; } };
      const c = mk('button', 'big', L`いまの山を、Xにシェア`); c.onclick = () => share(c); ff();
    }
    draw();
  }
  [...$('tabs').children].forEach((b, i) => b.onclick = () => { tab = i; sure = false; [...$('tabs').children].forEach((c, j) => c.setAttribute('aria-selected', i === j)); $('list').scrollTop = 0; panel(); });
  $('many').onclick = () => { many = many === 1 ? 10 : many === 10 ? 0 : 1; draw(); };

  /* 試作で見てもらうときだけ出す早送り（公開するページには出ない） */
  function ff() {
    if (!window.ISU_TRY) return; const box = $('list'), mk = (t, f) => { const b = document.createElement('button'); b.className = 'big'; b.type = 'button'; b.textContent = t; b.onclick = f; box.append(b); };
    const p = document.createElement('p'); p.className = 'p'; p.textContent = '試作用（公開するときは消します）'; box.append(p);
    mk('8時間、放置したことにする', () => { s.last = Date.now() - 8 * 3600e3; back(); });
    mk('次の景色まで飛ばす', () => { const n = D.PIC[Math.max(17, at + 1)]; if (!n) return; const d = n[1] - s.total; if (d > 0) { s.bank += d; s.total = n[1]; for (let i = 0; i < N; i++) { const c = n[1] / 20 / D.EX[i][1]; if (c > 1) { s.n[i] = Math.max(s.n[i], Math.min(250, Math.ceil(Math.log(c) / Math.log(D.UP)))); s.by[i] += d * Math.pow(.7, N - i); } } } draw(); });
    mk('最初からやり直す', () => { s = fresh(); at = -1; hot = 0; save(); draw(); });
  }
  function draw(force) {
    look(); if (s.total < 1) { $('cap').textContent = L`タップで、服を投げる`; $('cap').style.opacity = 1; capT = 1; } $('box').classList.toggle('mada', !!rec && !rec.playing); const r = D.rate(s) * (hot > 0 ? 7 : 1);
    $('num').firstElementChild.textContent = L`${kazu(s.total, true)}着`;
    $('num').lastElementChild.textContent = hot > 0 ? L`言いわけ成功。あと${Math.ceil(hot)}秒、7倍` : r ? L`毎秒 ${kazu(r)}着` : '';
    const k = tab + ':' + (tab === 0 ? openTo() : tab === 1 ? D.FIND.filter(f => s.total >= f[0]).length : D.rebound(s.total)); if (k !== sig) { sig = k; panel(); return; }
    if (tab) return;
    $('bar').firstElementChild.innerHTML = ''; $('bar').firstElementChild.append(L`だるさ` + ' ', Object.assign(document.createElement('b'), {textContent: kazu(Math.floor(s.bank))}));
    $('many').textContent = many === 1 ? L`1回ずつ` : many ? L`10回ずつ` : L`言えるだけ`;
    for (const b of $('list').children) { const i = +b.dataset.i, m = b.querySelector('small'), o = b.querySelector('i');
      if (b.disabled) { m.textContent = L`だるさ ${kazu(D.EX[i][1])}で、思いつく`; continue; }
      const q = howmany(i), c = price(i, q), one = (D.each(i, s.n[i] + q) - D.each(i, s.n[i])) * D.all(s.reb, s.total); b.classList.toggle('ok', c <= s.bank * (1 + 1e-9)); b.classList.toggle('new', !s.n[i]);
      m.textContent = L`だるさ ${kazu(Math.ceil(c))}　毎秒 +${kazu(one)}着` + (q > 1 ? ' ×' + q : ''); o.textContent = s.n[i] ? s.n[i] : L`言う`; }
  }

  /* ---------- 来客：うまく断ると、30秒だけ7倍 ---------- */
  const K = [
    ['友だち', 'いま駅。ちょっと寄っていい？', 'ごめん、いま外', 'どうぞ'], ['母', '来週、そっち行くね', '来週は、仕事', 'わかった'], ['宅配便', 'お荷物です。サインお願いします', '置き配で', 'いま開けます'],
    ['大家さん', '火災報知器の点検です。お部屋に入ります', '来月にしてください', 'どうぞ'], ['ネットの記事', '「持っている服の8割は、着ていない」', '2割のために要る', 'たしかに'], ['自分', '今日こそ、片づけるか', '低気圧だから無理', 'よし'],
    ['気になる人', '部屋、見てみたいな', '写真で送るね', 'いいよ'], ['ていねいな暮らしの動画', '朝5時に起きて、まず床をふきます', '指で飛ばす', 'まねする'], ['フリマアプリ', '着ない服、売りませんか？', '痩せたら着る', '出品する']
  ];
  let hot = 0, next = 45, kitaT = 0, lastK = -1;
  function kita() {
    let i; do i = Math.random() * K.length | 0; while (i === lastK); lastK = i; const k = K[i], b = $('kita'); b.innerHTML = '<small></small><p></p><div><button type="button"></button><button type="button"></button></div>';
    b.children[0].textContent = L(k[0]); b.children[1].textContent = L(k[1]); const sw = Math.random() < .5, x = b.querySelectorAll('button'), good = x[sw ? 1 : 0], bad = x[sw ? 0 : 1]; good.textContent = L(k[2]); bad.textContent = L(k[3]);
    good.onclick = () => { b.hidden = true; hot = 30; s.ok++; tone([700, 930], .06); next = 100 + Math.random() * 80; draw(); }; bad.onclick = () => { b.hidden = true; say(L`玄関で30分しゃべって、しのいだ。何も増えなかった。`); next = 100 + Math.random() * 80; };
    b.hidden = false; kitaT = 14; tone([880, 1175], .05);
  }

  /* ---------- 結果の絵：写真と、縫いつけた洗濯表示 ---------- */
  function mix() { const sum = s.by.reduce((a, b) => a + b, 0) || 1; return s.by.map((v, i) => [i < N ? L`「${L(D.EX[i][0])}」` : L`手で投げた`, v / sum]).sort((a, b) => b[1] - a[1]).filter(v => v[1] >= .005).slice(0, 4); }
  const secret = () => at === D.PIC.length - 1 ? at - 1 : Math.max(0, at);      // 最後の写真は、シェアに出さない
  const FONT = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Noto Sans KR","Apple SD Gothic Neo","Noto Sans CJK JP",sans-serif';
  async function card() {
    const c = document.createElement('canvas'); c.width = 1200; c.height = 675; const x = c.getContext('2d'), m = new Image(); m.src = url(secret()); try { await m.decode(); } catch (e) {}
    x.fillStyle = '#2b2019'; x.fillRect(0, 0, 1200, 675); if (m.width) { const k = Math.max(610 / m.width, 675 / m.height); x.drawImage(m, (610 - m.width * k) / 2, (675 - m.height * k) * .6, m.width * k, m.height * k); }
    x.fillStyle = '#f1f1ef'; x.fillRect(600, 0, 600, 675); x.fillStyle = '#00000008'; for (let i = 600; i < 1200; i += 5) x.fillRect(i, 0, 2, 675);
    x.strokeStyle = '#a92a22'; x.lineWidth = 4; x.setLineDash([15, 9]); x.beginPath(); x.moveTo(614, 0); x.lineTo(614, 675); x.stroke(); x.setLineDash([]);
    const T = (t, X, Y, z, w, al, max) => { x.textAlign = al || 'left'; x.font = `${w || 400} ${z}px ${FONT}`; while (max && z > 15 && x.measureText(t).width > max) { z -= 1; x.font = `${w || 400} ${z}px ${FONT}`; } x.fillText(t, X, Y); };
    x.fillStyle = '#1b1c20'; T(L`椅子の上の服`, 656, 74, 34, 600, 'left', 500); T(L`${kazu(s.total)}着`, 656, 166, 76, 600, 'left', 500);
    T(L`放置 ${jikan((Date.now() - s.since) / 1000)}・${s.chair}脚目`, 656, 212, 24, 400, 'left', 500); x.fillRect(656, 238, 500, 2);
    T(L`素材`, 656, 280, 24, 600); mix().forEach((v, i) => { const Y = 322 + i * 44; T(v[0], 656, Y, 25, 400, 'left', 405); T(Math.max(1, Math.round(v[1] * 100)) + '%', 1156, Y, 27, 600, 'right'); });
    /* 取り扱い：洗わない・しまわない・アイロンをかけない */
    x.fillRect(656, 482, 500, 2); x.strokeStyle = '#1b1c20'; x.lineWidth = 4; x.lineJoin = 'round'; const P = (...p) => { x.beginPath(); p.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.stroke(); }, X = a => { P([a - 6, 506], [a + 78, 568]); P([a + 78, 506], [a - 6, 568]); };
    P([658, 514], [670, 562], [718, 562], [730, 514]); x.beginPath(); x.moveTo(661, 524); x.quadraticCurveTo(677, 512, 694, 524); x.quadraticCurveTo(711, 536, 727, 524); x.stroke(); X(658);
    P([770, 512], [842, 512], [842, 562], [770, 562], [770, 512]); P([806, 512], [806, 562]); P([798, 532], [798, 542]); P([814, 532], [814, 542]); X(770);
    P([882, 562], [954, 562], [946, 524], [908, 524]); P([882, 562], [892, 544], [950, 544]); X(882);
    T(L`片づけたら、負け。`, 656, 626, 25, 600, 'left', 260); T('tgarashigames.com/isu', 1156, 626, 21, 400, 'right'); return c;
  }
  async function share(b, c) {
    const v = mix()[0], t = L`椅子の上の服が、${kazu(s.total)}着になった。\n素材：${v ? v[0] : L`手で投げた`} ${v ? Math.max(1, Math.round(v[1] * 100)) : 100}%`; c = c || await card();
    if (rec) return rec.share(t, {image: c});
  }

  /* ---------- 片づける（負け） ---------- */
  async function tidy() {
    save(); $('kita').hidden = true; if (rec) { if (!rec.playing) rec.start(); rec.finish(Math.floor(s.total)); }
    const g = D.rebound(s.total), was = JSON.stringify(s), c = await card(), S = $('sheet'); S.innerHTML = '<h2></h2><img id="label"><p></p><button class="big go" type="button"></button><button class="big" type="button"></button><div id="tugi"></div>';
    const e = S.children; e[0].textContent = L`片づけた。負け。`; e[1].src = c.toDataURL('image/jpeg', .9); e[1].alt = L`${kazu(s.total)}着`; e[2].textContent = g ? L`リバウンド +${g * 10}%。次の椅子は、もっと速く埋まる。` : L`椅子は、また空になった。`;
    e[3].textContent = L`次の椅子に、かける`; e[4].textContent = L`Xにシェア`; e[4].onclick = () => share(e[4], c); if (window.TG && TG.ui.next && rec) TG.ui.next(rec, e[5]);
    /* 閉じても片づけたことが残るように、ここで次の椅子にして保存する。シェアの絵は先に作ってある */
    const old = JSON.parse(was); S.hidden = false; snd(400, 1.2, .3); s = fresh(old.reb + g, old.chair + 1); hot = 0; save();
    e[4].onclick = () => { const k = s; s = old; share(e[4], c); s = k; };
    e[3].onclick = () => { S.hidden = true; s.since = s.last = Date.now(); at = -1; next = 60; tab = 0; [...$('tabs').children].forEach((x, j) => x.setAttribute('aria-selected', !j)); sig = ''; $('cap').textContent = ''; if (rec) rec.start(); draw(); };
  }

  /* ---------- 時間。見ていないあいだは2倍で育つ ---------- */
  const grow = (dt, k) => { const a = D.all(s.reb, s.total); let up = 0; for (let i = 0; i < N; i++) if (s.n[i]) { const x = D.each(i, s.n[i]) * a * dt * k; add(x, i); up += x; } return up; };
  function back() {
    const dt = Math.max(0, Math.min(D.AWAYMAX, (Date.now() - s.last) / 1000)), was = s.total, f0 = D.FIND.filter(f => was >= f[0]).length; s.last = Date.now(); if (!$('sheet').hidden) return; const up = grow(dt, D.AWAY);
    if (dt > 90 && up >= 1) {
      const S = $('sheet'); S.innerHTML = '<p></p><h2 class="n"></h2><p></p><button class="big go" type="button"></button>'; const e = S.children; e[0].textContent = L`${jikan(dt)}、目をそらしていた。`; e[1].textContent = L`+${kazu(up)}着`; e[2].textContent = L`見ていないあいだは、2倍育つ。`; e[3].textContent = L`見なかったことにする`; e[3].onclick = () => { S.hidden = true; snd(900, .3, .2); }; S.hidden = false;
    }
    found(f0); save(); draw();
  }
  function found(n0) { const n = D.FIND.filter(f => s.total >= f[0]).length; if (n > n0) { say(L`奥から出てきた：${L(D.FIND[n - 1][1])}`); tone([520, 660], .05); } return n; }
  let t0 = performance.now(), acc = 0, sv = 0, fn = D.FIND.filter(f => s.total >= f[0]).length, hid = document.hidden;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { hid = true; save(); } else if (hid) { hid = false; back(); t0 = performance.now(); } });
  addEventListener('pagehide', () => { if (!hid) save(); }); addEventListener('pageshow', e => { if (e.persisted && !hid) { back(); t0 = performance.now(); } });
  function step(t) {
    requestAnimationFrame(step); const dt = Math.min(5, (t - t0) / 1000); t0 = t; if (hid || !$('sheet').hidden) return;
    grow(dt, hot > 0 ? 7 : 1); if (hot > 0) hot -= dt; if (capT > 0 && (capT -= dt) <= 0) $('cap').style.opacity = 0;
    if ($('kita').hidden) { if (s.n[0] && (next -= dt) <= 0) kita(); } else if ((kitaT -= dt) <= 0) { $('kita').hidden = true; next = 80; }
    if ((acc += dt) > .1) { acc = 0; if (s.total < D.FIND[fn - 1]?.[0]) fn = 0; const n = D.FIND.filter(f => s.total >= f[0]).length; if (n > fn) found(fn); fn = n; draw(); }
    if ((sv += dt) > 8) { sv = 0; save(); }
  }
  if (location.hash === '#test') window.ISUT = {get s() { return s; }, set s(v) { s = v; }, draw, kita, tidy, back, card, fresh, save, set next(v) { next = v; }};
  SPR.forEach(u => { new Image().src = u; }); if (s.total) back(); else draw(); requestAnimationFrame(step);
})();
