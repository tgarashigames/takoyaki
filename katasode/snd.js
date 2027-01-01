/* 音はぜんぶ合成。裏地をすべる音、布のかたまり、引っかかり、袖口をぬける音 */
window.CoatSnd = () => {
  let ac, out, on = true, L = {}; const rnd = Math.random;
  const set = (p, v, t = .03) => p.setTargetAtTime(v, ac.currentTime, t);
  function loop(type, freq, q) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = L.nz; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, rnd()*1.5); return {s, f, g}; }
  function shot({g = .5, f = 3000, q = .7, type = 'bandpass', dur = .06, delay = 0, atk = .002, to = 0}) { const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = L.nz; fl.type = type; fl.frequency.setValueAtTime(f, t); if (to) fl.frequency.exponentialRampToValueAtTime(to, t + dur); fl.Q.value = q; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g*3, t + atk); v.gain.exponentialRampToValueAtTime(.0007, t + dur); s.connect(fl).connect(v).connect(out); s.start(t, rnd()*1.5, dur + .03); }
  function thud(f, g, dur, delay = 0) { const t = ac.currentTime + delay, o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(f*1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .05); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .004); v.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  return {
    start(ctx) { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X && !ctx) return; ac = ctx || new X(); if (!ctx) ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 4; out.connect(c).connect(ac.destination);
      const n = ac.sampleRate*2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = rnd()*2 - 1; L.nz = b; L.slide = loop('bandpass', 2600, .6); L.wool = loop('lowpass', 620, .4); L.grit = loop('bandpass', 1100, 2.2); },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    // v=手の速さ inn=袖の中か jam=つまりぐあい thr=通っている速さ
    move(v, inn, jam, thr, under) { if (!ac) return; const k = Math.min(v/70, 1.2), w = .75 + .5*rnd(); set(L.wool.g.gain, under ? .16*k*w : .05*k, .04); set(L.slide.g.gain, inn ? (.05 + .11*Math.min(thr/40, 1))*Math.min(k*2, 1)*w : 0, .03); set(L.slide.f.frequency, 1900 + 1500*k - 700*jam, .04); set(L.grit.g.gain, inn ? jam*jam*.20*Math.min(k*3, 1)*w : 0, .03); set(L.grit.f.frequency, 900 + 500*jam + 300*rnd(), .04); },
    enter() { if (!ac) return; shot({g: .22, f: 1500, to: 3200, dur: .22, atk: .05}); thud(150, .18, .10); },
    knock() { if (!ac) return; thud(95, .5, .16); shot({g: .30, f: 700, dur: .13, atk: .008}); shot({g: .12, f: 2400, dur: .20, delay: .04, atk: .05}); },
    snag() { if (!ac) return; thud(110, .45, .12); shot({g: .40, f: 950, q: 1.4, dur: .10, atk: .004}); shot({g: .22, f: 3000, q: 1.2, dur: .05, delay: .015}); },
    loose() { if (!ac) return; shot({g: .22, f: 2200, to: 3600, dur: .14, atk: .03}); },
    cuff() { if (!ac) return; thud(170, .22, .08); shot({g: .16, f: 1300, dur: .08, atk: .01}); },
    pop() { if (!ac) return; thud(230, .5, .10); shot({g: .5, f: 1500, q: 1, dur: .05}); shot({g: .34, f: 900, to: 3400, dur: .34, delay: .03, atk: .06}); },
    fall() { if (!ac) return; shot({g: .40, f: 2600, to: 600, dur: .42, atk: .04}); thud(75, .5, .28, .16); shot({g: .30, f: 420, dur: .25, delay: .16, atk: .02}); },
    // 肩：関節がこすれる小さな音と、歯のすきまから息を吸う音
    ache() { if (!ac) return; for (let i = 0; i < 3; i++) shot({g: .10, f: 1500 + 500*rnd(), q: 5, dur: .012, delay: i*.055 + rnd()*.02}); shot({g: .085, f: 5200, to: 6800, q: .8, dur: .46, delay: .10, atk: .16}); },
    ouch() { if (!ac) return; thud(190, .55, .05); shot({g: .5, f: 1700, q: 3.5, dur: .022}); shot({g: .34, f: 2600, q: 4, dur: .014, delay: .022}); shot({g: .15, f: 4800, to: 7200, q: .8, dur: .50, delay: .06, atk: .09}); shot({g: .26, f: 800, dur: .16, delay: .05, atk: .02}); },
    done() { if (!ac) return; shot({g: .34, f: 800, to: 2400, dur: .20, atk: .03}); thud(88, .5, .20, .06); shot({g: .26, f: 1700, dur: .16, delay: .09, atk: .02}); }
  };
};
