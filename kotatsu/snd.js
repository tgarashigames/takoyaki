/* 音はぜんぶ合成。畳をこする音、リモコンが滑る音、布団、部屋の気配 */
window.KotatsuSnd = () => {
  let ac, out, on = true, L = {}, tick = 0; const rnd = Math.random;
  function noise(sec, brown) { const n = ac.sampleRate*sec | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let y = 0; for (let i = 0; i < n; i++) { const w = rnd()*2 - 1; y = brown ? (y + .03*w)/1.03 : w; d[i] = brown ? y*4 : w; } return b; }
  // 畳の目：細かい目をひっかく粒
  function weave(sec, per, sharp) { const sr = ac.sampleRate, n = sr*sec | 0, b = ac.createBuffer(1, n, sr), d = b.getChannelData(0); for (let p = 0; p < n; p += sr/per*(.7 + .6*rnd())) { const a = .25 + .75*rnd()*rnd(), len = sr*(.0006 + .0022*rnd()); for (let i = 0; i < len*5 && p + i < n; i++) d[p + i | 0] += a*Math.exp(-i/len)*(rnd()*2 - 1)*Math.min(1, i/sharp); } return b; }
  function loop(buf, type, f, q) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(out); s.start(0, rnd()*buf.duration); return {s, f: fl, g}; }
  const set = (p, v, t = .025) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot(buf, {g = .5, rate = 1, f = 3000, q = .7, type = 'bandpass', dur = .08, delay = 0, atk = .001}) { const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = buf; s.playbackRate.value = rate; fl.type = type; fl.frequency.value = f; fl.Q.value = q; v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(g, t + atk); v.gain.exponentialRampToValueAtTime(.0006, t + dur); s.connect(fl).connect(v).connect(out); s.start(t, rnd()*Math.max(0, buf.duration - dur - .1), dur + .05); return fl; }
  function tone(f, g, dur, delay = 0, type = 'sine') { const t = ac.currentTime + delay, o = ac.createOscillator(), v = ac.createGain(); o.type = type; o.frequency.value = f; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0005, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  return {
    start() {
      if (ac) { if (ac.state !== 'running') ac.resume(); return; }
      const X = window.AudioContext || window.webkitAudioContext; if (!X) return; ac = new X(); ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0;
      const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 4; out.connect(c).connect(ac.destination);
      const ir = ac.createBuffer(2, ac.sampleRate*.28 | 0, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (rnd()*2 - 1)*Math.exp(-i/ac.sampleRate*24); }
      const cv = ac.createConvolver(), wet = ac.createGain(); cv.buffer = ir; wet.gain.value = .10; out.connect(cv).connect(wet).connect(c);
      L.nz = noise(2); L.br = noise(3, true); L.we = weave(3, 260, 3); L.pl = weave(3, 70, 6);
      L.foot = loop(L.we, 'bandpass', 1500, .5); L.skin = loop(L.nz, 'bandpass', 650, .5); L.rem = loop(L.pl, 'bandpass', 1900, .8); L.body = loop(L.br, 'bandpass', 310, 1.2); L.cloth = loop(L.nz, 'lowpass', 520, .4);
      const room = loop(L.br, 'lowpass', 150, .3); room.g.gain.value = .06;
      for (const [f, g] of [[100, .010], [200, .005], [300, .0025]]) { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f; v.gain.value = g; o.connect(v).connect(out); o.start(); }   // ヒーターのうなり
    },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    // foot=畳をこする足の速さ、rem=リモコンの速さ、cloth=布団の動き（すべて cm/s）
    move(foot, rem, cloth, dt) {
      if (!ac) return; const a = Math.min(foot/45, 1), b = Math.min(rem/45, 1);
      set(L.foot.g.gain, a**.8*.55); set(L.foot.s.playbackRate, .55 + a*.9, .04); set(L.skin.g.gain, a*.05); set(L.rem.g.gain, b**.8*.9); set(L.rem.s.playbackRate, .5 + b*1.1, .04); set(L.body.g.gain, b*.9); set(L.cloth.g.gain, Math.min(cloth/30, 1)*.10, .06);
      if ((tick += dt) > 1) { tick -= 1; shot(L.nz, {g: .03, f: 1500, q: 4, dur: .03}); }        // 柱時計（布団ごし）
    },
    tap(a) { if (!ac) return; shot(L.br, {g: .9*a, f: 130, q: .8, dur: .10}); shot(L.nz, {g: .16*a, f: 900, q: .6, dur: .03}); },            // 足が畳につく
    knock(a) { if (!ac) return; shot(L.nz, {g: .55*a, f: 1250 + rnd()*300, q: 5, dur: .035}); shot(L.nz, {g: .35*a, f: 2900, q: 4, dur: .018}); shot(L.br, {g: .8*a, f: 260, q: 1.5, dur: .06}); },   // リモコンに当たる
    slip() { if (!ac) return; const f = shot(L.nz, {g: .22, f: 900, q: 3, dur: .13}); f.frequency.linearRampToValueAtTime(2600, ac.currentTime + .11); },
    grab(k) { if (!ac) return; for (let i = 0; i < 3; i++) shot(L.nz, {g: k ? .16 : .10, f: k ? 2600 + rnd()*900 : 1500, q: 1.2, dur: .05, delay: i*.05 + rnd()*.02, atk: .008}); if (!k) shot(L.nz, {g: .4, f: 1050, q: 9, dur: .05}); },   // 指でつかむ
    drop() { if (!ac) return; [0, .11, .19, .245, .28].forEach((d, i) => { const g = .9*.62**i, f = 980 + rnd()*260; shot(L.nz, {g: g*1.3, f, q: 14, dur: .07, delay: d}); shot(L.nz, {g: g*.7, f: f*2.3, q: 11, dur: .04, delay: d}); shot(L.br, {g: g*.6, f: 220, q: 1, dur: .06, delay: d}); }); },                 // からん
    flop() { if (!ac) return; shot(L.nz, {g: .5, f: 1500, q: .5, dur: .20, atk: .03}); for (let i = 0; i < 16; i++) shot(L.nz, {g: .10 + .16*rnd(), f: 2200 + rnd()*2600, q: 1.5, dur: .03 + rnd()*.05, delay: rnd()*.32, atk: .004}); shot(L.br, {g: .8, f: 150, q: .7, dur: .16, delay: .10}); },   // ばさっ
    twitch(n) { if (!ac) return; shot(L.br, {g: .5 + .2*n, f: 95, q: 1.6, dur: .13}); shot(L.we, {g: .10 + .08*n, f: 1500, q: .7, dur: .10, delay: .02, atk: .01}); if (n > 1) shot(L.br, {g: .5, f: 85, q: 1.6, dur: .12, delay: .16}); },   // つりかける前ぶれ
    lose() { if (!ac) return; shot(L.br, {g: 1.3, f: 110, q: 1, dur: .32}); shot(L.nz, {g: .16, f: 2100, q: 9, dur: .10, atk: .02}); for (let i = 0; i < 9; i++) { shot(L.we, {g: .34*.86**i, f: 1300 + rnd()*700, q: .7, dur: .10, delay: .12 + i*.13 + rnd()*.05, atk: .012}); shot(L.br, {g: .55*.88**i, f: 120, q: 1, dur: .09, delay: .14 + i*.17 + rnd()*.05}); } shot(L.nz, {g: .22, f: 480, q: .5, dur: .6, delay: .75, atk: .12}); },
    win() { if (!ac) return; shot(L.nz, {g: .5, f: 2300, q: 3, dur: .014, delay: .75}); tone(1318, .05, .5, 1.05); tone(1976, .035, .7, 1.05); for (let i = 0; i < 26; i++) shot(L.nz, {g: .05 + .06*rnd(), f: 350 + rnd()*900, q: 5, dur: .10 + rnd()*.10, delay: 1.5 + i*.13 + rnd()*.05, atk: .02}); }
  };
};
