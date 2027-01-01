/* 音はぜんぶ合成。金具のカチカチ、布のきしみ、ジーッ */
window.ZipSnd = () => {
  let ac, out, on = true, L = {}, tr = 0, ru = 0; const rnd = Math.random;
  const noise = s => { const n = ac.sampleRate*s, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = rnd()*2 - 1; return b; };
  // 歯が1つずつはまる音を、すき間なくならべたもの。速さで再生の速さを変える
  function teeth(sec, rate) { const sr = ac.sampleRate, n = sr*sec | 0, b = ac.createBuffer(1, n, sr), d = b.getChannelData(0), m = sec*rate | 0; for (let k = 0; k < m; k++) { const p = (k + .10*(rnd() - .5))/rate*sr | 0, a = .6 + .4*rnd(), f1 = 2900 + 260*rnd(), f2 = 5300 + 500*rnd(), up = k%2 ? .8 : 1; for (let i = 0; i < sr*.012; i++) { const t = i/sr, e = Math.exp(-t*620); d[(p + i + n)%n] += a*up*((rnd()*2 - 1)*Math.exp(-t*1500)*.8 + (Math.sin(t*f1*6.283)*.35 + Math.sin(t*f2*6.283)*.22)*e); } } let q = 0; for (const v of d) q = Math.max(q, Math.abs(v)); for (let i = 0; i < n; i++) d[i] *= .8/q; return b; }
  function loop(buf, type, freq, q) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, rnd()*buf.duration*.9); return {s, f, g}; }
  const set = (p, v, t = .02) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot({g = .5, f = 3000, q = .7, type = 'bandpass', dur = .06, delay = 0, atk = .0008}) { const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = L.nz; fl.type = type; fl.frequency.value = f; fl.Q.value = q; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g*3.4, t + atk); v.gain.exponentialRampToValueAtTime(.0007, t + dur); s.connect(fl).connect(v).connect(out); s.start(t, rnd()*1.5, dur + .03); }
  function ring(fs, g, dur, delay = 0) { const t = ac.currentTime + delay; fs.forEach((f, i) => { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f*(1 + (rnd() - .5)*.02); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(2.2*g/(1 + i*.7), t + .001); v.gain.exponentialRampToValueAtTime(.0005, t + dur/(1 + i*.35)); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }); }
  function thud(f, g, dur) { const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(f*1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + .04); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  return {
    start(ctx) {
      if (ac) { if (ac.state === 'suspended') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X && !ctx) return; ac = ctx || new X(); if (!ctx) ac.resume(); out = ac.createGain(); out.gain.value = on ? .85 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 4; out.connect(c).connect(ac.destination);
      const ir = ac.createBuffer(2, ac.sampleRate*.22, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (rnd()*2 - 1)*Math.exp(-i/ac.sampleRate*26); } const cv = ac.createConvolver(), w = ac.createGain(); cv.buffer = ir; w.gain.value = .10; out.connect(cv).connect(w).connect(c); // せまい玄関のひびき
      L.nz = noise(2); L.zip = loop(teeth(2, 80), 'highpass', 500, .5); L.zipb = loop(L.nz, 'bandpass', 900, .8); L.str = loop(L.nz, 'bandpass', 700, 1.6); L.rus = loop(L.nz, 'bandpass', 2200, .7); L.rub = loop(L.nz, 'highpass', 3200, .5);
    },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .85 : 0); },
    // 下げている間。v=速さ T=布の張り
    creep(v, T) { if (!ac) return; const k = Math.min(v/3, 1), t = Math.min(T, 1.5); set(L.str.g.gain, t > .15 ? (.012 + .05*k)*t*(.6 + .8*rnd()) : 0, .03); set(L.str.f.frequency, 380 + 520*t + rnd()*160, .04); set(L.rub.g.gain, k*.05 + Math.max(0, t - .9)*.02, .03); },
    grab() { if (!ac) return; shot({g: .20, f: 2600, dur: .07, atk: .012}); shot({g: .06, f: 5200, dur: .05, delay: .03, atk: .01}); },
    slip() { if (!ac) return; shot({g: .30, f: 1900, q: .8, dur: .09}); shot({g: .18, f: 4200, dur: .06, delay: .02}); this.creep(0, 0); },
    tick(a) { if (!ac) return; a *= 1.9; shot({g: .34*a, f: 2700 + rnd()*700, q: 2.2, dur: .018}); shot({g: .20*a, f: 5600, q: 1.4, dur: .010}); shot({g: .22*a, f: 420, q: 1, dur: .026}); ring([2950, 5350], .035*a, .035); },
    bite(up) { if (!ac) return; thud(up ? 105 : 120, .55, .13); shot({g: .7, f: 850, q: .8, dur: .07}); shot({g: .5, f: 3200, q: 1.1, dur: .035, delay: .004}); shot({g: .34, f: 2300, q: .9, dur: .11, delay: .035, atk: .02}); ring([1870, 2960, 4420], .07, .12); this.creep(0, 0); },
    pop() { if (!ac) return; shot({g: .6, f: 1300, q: .9, dur: .045}); shot({g: .42, f: 480, q: .8, dur: .07}); ring([2380, 3710], .06, .10); shot({g: .20, f: 2500, q: .6, dur: .26, delay: .05, atk: .05}); this.creep(0, 0); },
    run(v) { if (!ac || v < .3 && tr < .3) return; tr = v; const k = Math.min(v/60, 1.3); set(L.zip.s.playbackRate, .16 + Math.min(v/25.6, 2.6), .012); set(L.zip.g.gain, v > .3 ? .16 + .42*Math.sqrt(k) : 0, .012); set(L.zip.f.frequency, 500 + 700*k, .03); set(L.zipb.g.gain, .16*k, .02); set(L.zipb.f.frequency, 600 + 1500*k, .03); },
    top(v) { if (!ac) return; const k = Math.min(.45 + v/70, 1.2); thud(150, .42*k, .09); shot({g: .75*k, f: 2500, q: 1, dur: .03}); shot({g: .5*k, f: 5200, q: 1, dur: .018}); ring([2210, 3480, 5170], .10*k, .20); tr = 0; },
    align() { if (!ac) return; shot({g: .5, f: 1700, q: 2, dur: .024}); ring([1480, 2960], .11, .08); },
    tuck() { if (!ac) return; shot({g: .20, f: 1500, q: .6, dur: .12, atk: .02}); shot({g: .10, f: 3800, dur: .08, delay: .03, atk: .015}); },
    rustle(v) { if (!ac || v < .1 && ru < .1) return; ru = v; set(L.rus.g.gain, v > .1 ? .05 + .03*v*(.5 + rnd()) : 0, .015); set(L.rus.f.frequency, 1500 + 260*v + 700*rnd(), .02); },
    clink(a) { if (!ac || a < .05) return; a *= 1.8; ring([3150 + rnd()*300, 4820, 7100], .05*a, .09); shot({g: .16*a, f: 4300, q: 1.2, dur: .012}); }
  };
};
