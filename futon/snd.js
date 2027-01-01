/* 音。ぜんぶその場で作る（布のこすれ、バサッ、ぽふ） */
window.FutonSnd = () => {
  let ac = null, out, on = true; const L = {}, rnd = Math.random, set = (p, v, t = .03) => p.setTargetAtTime(v, ac.currentTime, t);
  const noise = (s, br) => { const b = ac.createBuffer(1, ac.sampleRate*s, ac.sampleRate), d = b.getChannelData(0); let q = 0; for (let i = 0; i < d.length; i++) { const w = rnd()*2 - 1; q = br ? (q + .04*w)/1.04 : w; d[i] = br ? q*5 : w; } return b; };
  const loop = (buf, ty, f, q) => { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; fl.type = ty; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(out); s.start(0, rnd()); return {s, f: fl, g}; };
  function shot({g = .3, f = 1000, f1 = 0, q = .7, dur = .1, delay = 0, atk = .003, ty = 'bandpass', br = 0}) { const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = br ? L.br : L.nz; fl.type = ty; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + atk + dur); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + atk); v.gain.exponentialRampToValueAtTime(.0006, t + atk + dur); s.connect(fl).connect(v).connect(out); s.start(t, rnd()*1.2); s.stop(t + atk + dur + .03); }
  function thud(f, g, dur, delay = 0) { const t = ac.currentTime + delay, o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(f*1.8, t); o.frequency.exponentialRampToValueAtTime(f, t + .05); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .006); v.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  return {
    start(ctx) {
      if (ac) { if (ac.state === 'suspended') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X && !ctx) return; ac = ctx || new X(); if (!ctx) ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 4; out.connect(c).connect(ac.destination);
      const ir = ac.createBuffer(2, ac.sampleRate*.3, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (rnd()*2 - 1)*Math.exp(-i/ac.sampleRate*20); } const cv = ac.createConvolver(), w = ac.createGain(); cv.buffer = ir; w.gain.value = .07; out.connect(cv).connect(w).connect(c); // 和室のひびき
      L.nz = noise(2); L.br = noise(2, 1); L.ru = loop(L.nz, 'bandpass', 1400, .6); L.lo = loop(L.br, 'lowpass', 420, .4); L.st = loop(L.nz, 'bandpass', 620, 3); L.wi = loop(L.br, 'bandpass', 380, .5);
    },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    // もぞもぞ。v=手の速さ、a=ほかのすみの引っぱられ方
    rub(v, a) { if (!ac) return; const k = Math.min(v/260, 1.2); set(L.ru.g.gain, k > .02 ? k*(.05 + .10*rnd()) : 0, .025); set(L.ru.f.frequency, 900 + 1500*k + 500*rnd(), .03); set(L.lo.g.gain, k*(.14 + .22*rnd()), .04); set(L.st.g.gain, a > 0 ? Math.min(.16, .05 + a*.08)*(.5 + rnd()) : 0, .03); set(L.st.f.frequency, 520 + 260*a + 80*rnd(), .05); },
    wind(v) { if (!ac) return; const k = Math.min(Math.abs(v)/700, 1.1); set(L.wi.g.gain, k*.40, .05); set(L.wi.f.frequency, 240 + 620*k, .05); },
    grab() { if (!ac) return; shot({g: .45, f: 1700, dur: .07, atk: .012}); shot({g: .2, f: 300, dur: .06, br: 1, ty: 'lowpass'}); },
    seat() { if (!ac) return; thud(92, .85, .18); shot({g: .7, f: 700, f1: 260, dur: .13, atk: .008}); shot({g: .10, f: 2600, dur: .05, delay: .015, atk: .01}); },
    pop() { if (!ac) return; shot({g: .95, f: 500, f1: 2300, q: 1.6, dur: .10, atk: .01}); shot({g: .26, f: 1500, f1: 500, dur: .24, delay: .10, atk: .03}); thud(150, .22, .07); },
    slip() { if (!ac) return; shot({g: 1.0, f: 2600, f1: 900, q: .8, dur: .14}); },
    up() { if (!ac) return; shot({g: .5, f: 320, f1: 1100, q: .6, dur: .32, atk: .13, br: 1}); shot({g: .13, f: 1500, dur: .3, atk: .10}); },
    snap(q) { if (!ac) return; const k = 1.0 + .9*q; thud(64, .85*k, .28); shot({g: 1.0*k, f: 1900, f1: 700, q: .5, dur: .07, atk: .001}); shot({g: .5*k, f: 5200, q: .7, dur: .035, atk: .001}); for (let i = 0; i < 6; i++) shot({g: .34*k*Math.pow(.72, i), f: 1300 - i*110, q: .7, dur: .05, delay: .05 + i*.043 + rnd()*.008, atk: .006}); shot({g: .5*k, f: 500, f1: 200, dur: .5, delay: .06, atk: .06, br: 1, ty: 'lowpass'}); },
    land() { if (!ac) return; thud(58, .5, .22); shot({g: .5, f: 420, f1: 160, dur: .55, atk: .03, br: 1, ty: 'lowpass'}); shot({g: .10, f: 1800, f1: 700, dur: .7, atk: .08}); },
    puff(n) { if (!ac) return; const f = [96, 108, 121, 144][Math.min(3, n - 1)]; thud(f, .9, .22); shot({g: .6, f: 620 + n*60, f1: 260, dur: .12, atk: .008}); },
    flat() { if (!ac) return; shot({g: .24, f: 1500, f1: 260, q: .8, dur: .85, atk: .05}); shot({g: .3, f: 300, f1: 110, dur: .7, br: 1, ty: 'lowpass', atk: .05}); }
  };
};
