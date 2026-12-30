/* 音はぜんぶ合成。水は雑音の重なり、布と手は細かくこすれる音から作る */
window.SodeSnd = () => {
  let ac, out, on = true, L = {}; const rnd = Math.random;
  const noise = (sec, f = () => 1) => { const n = ac.sampleRate*sec | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (rnd()*2 - 1)*f(i/n); return b; };
  function bubbles(sec, per) { const sr = ac.sampleRate, n = sr*sec | 0, b = ac.createBuffer(1, n, sr), d = b.getChannelData(0); for (let k = 0; k < sec*per; k++) { const p = rnd()*n | 0, f0 = 380 + 1900*rnd()**2, len = sr*(.008 + .03*rnd()), a = .05 + .4*rnd()**4; let ph = 0; for (let i = 0; i < len*4; i++) { ph += f0*(1 + i/len*.12)/sr*6.283; d[(p + i)%n] += a*Math.sin(ph)*Math.exp(-i/len)*Math.min(1, i/20); } } return b; }
  function loop(buf, type, freq, q, g0 = 0) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = g0; s.connect(f).connect(g).connect(out); s.start(0, rnd()*buf.duration); return {s, f, g}; }
  const set = (p, v, t = .04) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot({g = .5, f = 1000, to = f, q = .8, type = 'bandpass', dur = .1, delay = 0, at = .004}) { const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = L.nz; fl.type = type; fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(to, t + dur); fl.Q.value = q; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + at); v.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(fl).connect(v).connect(out); s.start(t, rnd()*1.5); s.stop(t + dur + .02); }
  function drip(f, g, delay = 0) { const t = ac.currentTime + delay, o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f*1.9, t + .06); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .004); v.gain.exponentialRampToValueAtTime(.0008, t + .09); o.connect(v).connect(out); o.start(t); o.stop(t + .1); }
  return {
    start() {
      if (ac) { if (ac.state !== 'running') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return;
      ac = new X(); ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 4; out.connect(c).connect(ac.destination);
      const ir = ac.createBuffer(2, ac.sampleRate*.5 | 0, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (rnd()*2 - 1)*Math.exp(-i/ac.sampleRate*13); } const cv = ac.createConvolver(), wet = ac.createGain(); cv.buffer = ir; wet.gain.value = .12; out.connect(cv).connect(wet).connect(c);
      L.nz = noise(2); const bb = bubbles(4, 130); L.hiss = loop(L.nz, 'bandpass', 2600, .4); L.low = loop(L.nz, 'bandpass', 480, .7); L.bub = loop(bb, 'lowpass', 2600, .5); L.rub = loop(bubbles(3, 320), 'bandpass', 1500, .8);
    },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    // v=水の量 hands=手に当たっているか
    water(v, hands) { if (!ac) return; set(L.hiss.g.gain, v*(hands ? .060 : .042), .08); set(L.hiss.f.frequency, hands ? 3100 : 1900, .08); set(L.low.g.gain, v*(hands ? .05 : .13), .08); set(L.bub.g.gain, v*(hands ? .20 : .40), .08); },
    rub(v) { if (!ac) return; set(L.rub.g.gain, v*.55, .03); set(L.rub.f.frequency, 1100 + 1500*v, .04); },
    slip(a) { if (ac) shot({g: .10 + .20*a, f: 2300, to: 900, q: .7, dur: .16 + .1*a, at: .03}); },
    pull() { if (ac) shot({g: .12, f: 900 + 500*rnd(), to: 2300, q: .8, dur: .12, at: .03}); },
    clamp(chin) { if (!ac) return; shot({g: .5, f: chin ? 190 : 260, to: 110, q: .9, dur: .10}); shot({g: .14, f: 1500, to: 700, dur: .09, at: .01}); },
    miss() { if (ac) shot({g: .32, f: 1300, to: 3400, q: 1, dur: .12, at: .02}); },
    soak(a = 1) { if (!ac) return; drip(520 + 200*rnd(), .16*a); shot({g: .26*a, f: 1500, to: 300, q: 1.2, dur: .30, at: .05}); },
    drip() { if (ac) drip(700 + 700*rnd(), .08); },
    tap() { if (!ac) return; shot({g: .35, f: 2400, q: 6, dur: .05}); shot({g: .4, f: 320, q: 2, dur: .07}); drip(900, .12, .45); drip(760, .10, .95); drip(980, .07, 1.7); }
  };
};
