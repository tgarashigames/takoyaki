/* 音はぜんぶ合成。紙の音は細かい粒、機械の音は歯車の回転から作る */
window.OsatsuSnd = () => {
  let ac, out, on = true, L = {}; const rnd = Math.random;
  function grains(sec, density, lo, hi, tone) {
    const sr = ac.sampleRate, n = Math.floor(sr*sec), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0);
    for (let k = 0; k < density*sec; k++) { const p = Math.floor(rnd()*n), len = Math.floor(sr*(lo + (hi - lo)*rnd()**3)), amp = rnd()**4*.9 + .05, f = (900 + 4200*rnd()*rnd())/sr*6.283, ph = rnd()*6; for (let i = 0; i < len*4; i++) { const e = Math.exp(-i/len)*Math.min(1, i/4); d[(p + i)%n] += amp*e*((rnd()*2 - 1)*(1 - tone) + Math.sin(i*f + ph)*tone); } }
    let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i]/m*2.6)*.6; return b;
  }
  const noise = sec => { const n = ac.sampleRate*sec, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = rnd()*2 - 1; return b; };
  function loop(buf, type, freq, q) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, rnd()*buf.duration); return {s, f, g}; }
  const set = (p, v, t = .03) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot(buf, {g = .5, rate = 1, f = 3000, q = .7, type = 'bandpass', dur = .08, delay = 0}) { const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = buf; s.playbackRate.value = rate; fl.type = type; fl.frequency.value = f; fl.Q.value = q; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .001); v.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(fl).connect(v).connect(out); s.start(t, rnd()*Math.max(0, buf.duration - dur - .1), dur + .05); }
  function tone(f, g, dur, delay = 0, type = 'square') { const t = ac.currentTime + delay, o = ac.createOscillator(), l = ac.createBiquadFilter(), v = ac.createGain(); o.type = type; o.frequency.value = f; l.type = 'lowpass'; l.frequency.value = 3400; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .004); v.gain.setValueAtTime(g, t + dur - .02); v.gain.linearRampToValueAtTime(0, t + dur); o.connect(l).connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  return {
    start() {
      if (ac) { if (ac.state !== 'running') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return;
      ac = new X(); ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 5; out.connect(c).connect(ac.destination);
      const ir = ac.createBuffer(2, ac.sampleRate*.4, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (rnd()*2 - 1)*Math.exp(-i/ac.sampleRate*20); } const cv = ac.createConvolver(), wet = ac.createGain(); cv.buffer = ir; wet.gain.value = .07; out.connect(cv).connect(wet).connect(c);
      L.nz = noise(2); L.crk = grains(4, 46, .001, .009, .3); L.fine = grains(3, 300, .0006, .003, .2);
      L.rub = loop(L.nz, 'bandpass', 1900, .7); L.crinkle = loop(L.crk, 'highpass', 900, .5); L.slide = loop(L.fine, 'highpass', 1200, .5); L.gear = loop(L.nz, 'bandpass', 1250, 3);
      const g = ac.createGain(), f = ac.createBiquadFilter(); g.gain.value = 0; f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = .8; f.connect(g).connect(out); L.mot = {g, f, o: [1, 2.01, 5.03].map((r, i) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = i ? 'square' : 'sawtooth'; o.frequency.value = 100*r; v.gain.value = [.6, .3, .16][i]; o.connect(v).connect(f); o.start(); return {o, r}; })};
      [[60, .012], [120, .010], [180, .003]].forEach(([f, g]) => { const a = ac.createOscillator(), b = ac.createGain(); a.frequency.value = f; b.gain.value = g; a.connect(b).connect(out); a.start(); });   // 自販機のうなり
    },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    rub(v, w) { if (!ac) return; const k = Math.min(v/30, 1); set(L.rub.g.gain, k*.09); set(L.rub.f.frequency, 1300 + k*2200, .04); set(L.crinkle.g.gain, Math.min(v/12, 1)*w*.42); set(L.crinkle.s.playbackRate, .7 + k*.6, .05); },
    slide(v) { if (ac) set(L.slide.g.gain, Math.min(v/25, 1)*.10); },
    motor(v, back) { if (!ac) return; set(L.mot.g.gain, v ? .15 : 0, v ? .03 : .05); set(L.gear.g.gain, v ? .05 : 0, .04); const f = (back ? 118 : 96)*(.35 + .65*v); L.mot.o.forEach(({o, r}) => set(o.frequency, f*r, .06)); set(L.gear.f.frequency, back ? 1700 : 1250, .05); },
    clunk(a = 1) { if (!ac) return; shot(L.nz, {g: .6*a, f: 260, q: 1.2, dur: .06}); shot(L.nz, {g: .3*a, f: 2200, q: 2, dur: .02}); shot(L.nz, {g: .35*a, f: 420, q: 1.5, dur: .05, delay: .045}); },
    bend() { if (!ac) return; for (let i = 0; i < 5; i++) shot(L.crk, {g: .6, f: 1300, type: 'highpass', dur: .06, delay: i*.022, rate: .8 + rnd()*.5}); },
    rip(big) { if (!ac) return; const n = big ? 38 : 9; for (let i = 0; i < n; i++) shot(L.nz, {g: (.25 + .5*rnd())*(1 - i/n*.5), f: 1200 + i*70 + rnd()*1400, q: .8, dur: .02 + rnd()*.03, delay: i*.012 + rnd()*.006}); },
    no() { if (!ac) return; tone(420, .05, .16); tone(420, .05, .16, .24); },
    coin() { if (!ac) return; tone(1180, .045, .09); tone(1570, .045, .16, .09); },
    ok() { if (!ac) return; tone(1320, .05, .11); tone(1760, .05, .30, .13); for (let i = 0; i < 4; i++) shot(L.nz, {g: .4, f: 900 + i*200, q: 3, dur: .03, delay: .45 + i*.05}); },
    can() { if (!ac) return; [0, .22, .34, .43].forEach((d, i) => { shot(L.nz, {g: [1, .7, .4, .25][i], f: 150, q: 1, dur: .14, delay: d}); shot(L.nz, {g: [.5, .4, .3, .2][i], f: 1450 + i*300, q: 9, dur: .16, delay: d}); shot(L.nz, {g: .25, f: 640, q: 6, dur: .2, delay: d}); }); }
  };
};
