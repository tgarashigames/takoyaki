/* 音はぜんぶ合成。氷のきしみ、グラスに当たる音、のどの音、店のざわめき */
window.KooriSnd = () => {
  let ac, out, on = true, L = {}, lc = 0, lg = 0; const rnd = Math.random;
  const noise = (sec, k) => { const n = ac.sampleRate*sec | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let y = 0; for (let i = 0; i < n; i++) { const w = rnd()*2 - 1; y += (w - y)*k; d[i] = y/Math.sqrt(k); } return b; };
  const loop = (buf, type, f, q) => { const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; l.type = type; l.frequency.value = f; l.Q.value = q; g.gain.value = 0; s.connect(l).connect(g).connect(out); s.start(0, rnd()); return {f: l, g}; };
  const set = (p, v, t = .03) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot(g, f, q, dur, delay = 0, type = 'bandpass') { const t = ac.currentTime + delay, s = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = L.nz; l.type = type; l.frequency.value = f; l.Q.value = q; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .001); v.gain.exponentialRampToValueAtTime(.0006, t + dur); s.connect(l).connect(v).connect(out); s.start(t, rnd()*1.5, dur + .03); }
  function tone(g, a, b, dur, delay = 0) { const t = ac.currentTime + delay, o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + dur*.6); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .002); v.gain.exponentialRampToValueAtTime(.0005, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  const clink = (a, d = 0) => { const k = .92 + rnd()*.2; [[2350, .13, .16], [4120, .10, .11], [6480, .06, .07]].forEach(([f, g, t]) => tone(g*a, f*k, f*k*.995, t + a*.08, d)); shot(.35*a, 3400*k, 3, .02, d); };
  return {
    start() { if (ac) { if (ac.state !== 'running') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; ac = new X(); ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 5; out.connect(c).connect(ac.destination);
      L.nz = noise(2, 1); L.br = noise(3, .03); L.room = loop(L.br, 'lowpass', 500, .4); L.run = loop(L.nz, 'bandpass', 760, 1.1); L.air = loop(L.nz, 'bandpass', 1500, .6); set(L.room.g.gain, .045, .8); },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    drink(q, dry) { if (!ac) return; const k = Math.min(q/8, 1); set(L.run.g.gain, k*.05); set(L.run.f.frequency, 560 + 500*k + rnd()*120, .05); set(L.air.g.gain, dry && q > .02 ? .035 : 0, .05); if (q > 1.2 && ac.currentTime - lg > .62) { lg = ac.currentTime; tone(.42, 210, 95, .10); tone(.30, 150, 260, .09, .10); shot(.10, 420, 2, .07, .02); } },
    strain(v) { if (ac && rnd() < v*.10) shot(.05 + .12*v*rnd(), 3000 + rnd()*4000, 9, .012); },
    creak(a) { if (!ac) return; const n = 5 + a*7 | 0; let t = 0; for (let i = 0; i < n; i++) { shot((.25 + .4*a)*(1 - i/n*.6), 1700 + rnd()*3800, 7, .022, t); t += .008 + rnd()*.026; } shot(.5, 520, 2.5, .06); clink(.35 + a*.3, t); },
    seat(a) { if (!ac) return; clink(.5 + a*.4); clink(.35, .07); shot(.35, 300, 1.5, .06); },
    clink(a) { if (!ac || ac.currentTime - lc < .025) return; lc = ac.currentTime; clink(Math.min(.25 + a, 1)); },
    go() { if (!ac) return; shot(.9, 900, 1, .09); for (let i = 0; i < 9; i++) shot(.5, 1500 + rnd()*4000, 6, .03, i*.022); set(L.run.g.gain, 0); },
    face(a, n) { if (!ac) return; tone(n === 1 ? .9 : .5, 170, 52, .20); shot(.7, 700, .8, .06); clink(.6); if (n === 1) { shot(.5, 1800, .5, .5); shot(.35, 420, .7, .7, .05); } },
    end() { if (ac) { set(L.run.g.gain, 0); set(L.air.g.gain, 0); } }
  };
};
