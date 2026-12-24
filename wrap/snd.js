/* 音はぜんぶ合成。フィルムの音は「細かいパチパチの粒」の密度と速さで作る */
window.WrapSnd = () => {
  let ac, out, on = true, L = {};
  const rnd = Math.random;
  // 粒の音：density=1秒あたりの粒の数。粒ごとに高さと長さを変える
  function grains(sec, density, lo, hi, tone) {
    const sr = ac.sampleRate, n = Math.floor(sr*sec), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0);
    for (let k = 0; k < density*sec; k++) {
      const p = Math.floor(rnd()*n), len = Math.floor(sr*(lo + (hi - lo)*rnd()**3)), amp = rnd()**4*.9 + .05, f = (1800 + 6500*rnd()*rnd())/sr*6.283, ph = rnd()*6;
      for (let i = 0; i < len*4; i++) { const e = Math.exp(-i/len)*Math.min(1, i/4); d[(p + i)%n] += amp*e*((rnd()*2 - 1)*(1 - tone) + Math.sin(i*f + ph)*tone); }
    }
    let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i]/m*2.6)*.6;
    return b;
  }
  function noise(sec) { const n = ac.sampleRate*sec, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = rnd()*2 - 1; return b; }
  function loop(buf, type, freq, q) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true;
    f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, rnd()*buf.duration); return {s, f, g};
  }
  const set = (p, v, t = .025) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot(buf, {g = .5, rate = 1, f = 3000, q = .7, type = 'bandpass', dur = .08, delay = 0, atk = .001}) {
    const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain();
    s.buffer = buf; s.playbackRate.value = rate; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + atk); v.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(fl).connect(v).connect(out); s.start(t, rnd()*Math.max(0, buf.duration - dur - .1), dur + .05); return fl;
  }
  return {
    start() {
      if (ac) { if (ac.state !== 'running') ac.resume(); return; }
      const X = window.AudioContext || window.webkitAudioContext; if (!X) return;
      ac = new X(); ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0;
      const c = ac.createDynamicsCompressor(); c.threshold.value = -10; c.ratio.value = 5; out.connect(c).connect(ac.destination);
      // 狭い台所のひびき
      const ir = ac.createBuffer(2, ac.sampleRate*.32, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (rnd()*2 - 1)*Math.exp(-i/ac.sampleRate*17); }
      const cv = ac.createConvolver(), wet = ac.createGain(); cv.buffer = ir; wet.gain.value = .13; out.connect(cv).connect(wet).connect(c);
      L.nz = noise(2); L.fine = grains(3, 420, .0006, .004, .35); L.crk = grains(4, 34, .001, .010, .45);
      L.rub = loop(L.nz, 'bandpass', 2300, .8); L.skin = loop(L.nz, 'lowpass', 420, .5); L.crinkle = loop(L.crk, 'highpass', 1300, .5); L.peel = loop(L.fine, 'highpass', 900, .6); L.hiss = loop(L.nz, 'bandpass', 5200, .6);
      const o = ac.createOscillator(), of = ac.createBiquadFilter(), og = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 420; of.type = 'bandpass'; of.frequency.value = 1500; of.Q.value = 5; og.gain.value = 0; o.connect(of).connect(og).connect(out); o.start(); L.sq = {o, f: of, g: og};
      // 冷蔵庫のうなり
      [[50, .010], [100, .007], [150, .002]].forEach(([f, g]) => { const a = ac.createOscillator(), b = ac.createGain(); a.frequency.value = f; b.gain.value = g; a.connect(b).connect(out); a.start(); });
    },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    // こする：v=すべる速さ(cm/s)、crease=しわの多さ
    rub(v, crease) {
      if (!ac) return; const k = Math.min(v/28, 1);
      set(L.rub.g.gain, k*.10); set(L.rub.f.frequency, 1500 + k*2600, .04); set(L.skin.g.gain, Math.min(v/14, 1)*.13);
      set(L.crinkle.g.gain, Math.min(v/12, 1)*(.05 + .22*crease), .03); set(L.crinkle.s.playbackRate, .75 + k*.7, .05);
      const sq = v > 1.5 && v < 13 ? Math.sin((v - 1.5)/11.5*3.14)*(.4 + .6*rnd())*.016 : 0;
      set(L.sq.g.gain, sq, .02); set(L.sq.o.frequency, 300 + v*26 + rnd()*70, .02); set(L.sq.f.frequency, 1100 + v*70 + rnd()*300, .03);
    },
    // はがす：v=速さ(cm/s)、t=張り(0-1)
    peel(v, t) {
      if (!ac) return; const k = Math.min(v/9, 1.3);
      set(L.peel.g.gain, k ? .10 + k*.42 : 0, .018); set(L.peel.s.playbackRate, .55 + k*.75 + t*.35, .03); set(L.peel.f.frequency, 700 + t*1500, .04);
      set(L.hiss.g.gain, k*.045 + t*k*.05, .02); set(L.hiss.f.frequency, 3600 + t*3000, .04);
    },
    tick(a) { // 端に指が引っかかる
      if (!ac) return; shot(L.nz, {g: .75*a, f: 3400 + rnd()*900, q: 1.6, dur: .016}); shot(L.nz, {g: .8*a, f: 230, q: 1.2, dur: .030}); shot(L.nz, {g: .35*a, f: 5600, q: 1, dur: .022, delay: .011 + rnd()*.006});
    },
    lift() { if (!ac) return; for (let i = 0; i < 6; i++) shot(L.crk, {g: .7, f: 1800, type: 'highpass', dur: .07, delay: i*.032 + rnd()*.02, rate: .8 + rnd()*.6}); },
    rip(big) { if (!ac) return; const n = big ? 26 : 10; for (let i = 0; i < n; i++) shot(L.nz, {g: (.2 + .5*rnd())*(1 - i/n*.6), f: 1500 + i*130 + rnd()*1500, q: .8, dur: .02 + rnd()*.03, delay: i*.011 + rnd()*.006}); if (big) shot(L.nz, {g: .5, f: 260, q: .8, dur: .09}); },
    cut() { if (!ac) return; for (let i = 0; i < 34; i++) shot(L.nz, {g: .16 + .3*rnd(), f: 2600 + rnd()*2600, q: 1, dur: .018, delay: i*.0085}); for (let i = 0; i < 5; i++) shot(L.crk, {g: .5, f: 1500, type: 'highpass', dur: .12, delay: .3 + i*.06, rate: .7 + rnd()*.4}); }
  };
};
