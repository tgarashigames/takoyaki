/* 音はぜんぶ合成。小石が布に当たる音、靴の音、靴の外の町の気配 */
window.KoishiSnd = () => {
  let ac, out, on = true, L = {}, lt = 0; const rnd = Math.random;
  const noise = (sec, k) => { const n = ac.sampleRate*sec | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let y = 0; for (let i = 0; i < n; i++) { const w = rnd()*2 - 1; y += (w - y)*k; d[i] = y/Math.sqrt(k); } return b; };
  const loop = (buf, type, f, q) => { const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; l.type = type; l.frequency.value = f; l.Q.value = q; g.gain.value = 0; s.connect(l).connect(g).connect(out); s.start(0, rnd()); return {s, f: l, g}; };
  const set = (p, v, t = .03) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot(g, f, q, dur, type = 'bandpass', delay = 0) { const t = ac.currentTime + delay, s = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = L.nz; l.type = type; l.frequency.value = f; l.Q.value = q; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .001); v.gain.exponentialRampToValueAtTime(.0006, t + dur); s.connect(l).connect(v).connect(out); s.start(t, rnd()*1.5, dur + .03); }
  function thud(g, f, dur) { const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(f*1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + .04); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0006, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  return {
    start() { if (ac) { if (ac.state !== 'running') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; ac = new X(); ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 5; out.connect(c).connect(ac.destination);
      L.nz = noise(2, 1); L.br = noise(3, .03); L.town = loop(L.br, 'lowpass', 420, .4); L.cloth = loop(L.nz, 'bandpass', 1500, .7); L.roll = loop(L.nz, 'bandpass', 2600, 1.4); set(L.town.g.gain, .05, .8); },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    move(lift, v, tw) { if (!ac) return; set(L.town.f.frequency, 160 + 700*lift, .1); set(L.town.g.gain, .02 + .05*lift, .15); set(L.roll.g.gain, Math.min(v/40, 1)*.035); set(L.roll.f.frequency, 1900 + v*50); set(L.cloth.g.gain, Math.min(tw*.03, .05)); },
    peb(a) { if (!ac || ac.currentTime - lt < .02) return; lt = ac.currentTime; a = Math.min(a, 1); const f = 2300 + rnd()*1300; shot(.55*a, f, 5, .035); shot(.30*a, f*1.9, 6, .018); shot(.5*a, 240, 1, .04); },
    tap() { if (!ac) return; thud(.55, 95, .11); shot(.35, 900, .8, .03); },
    down(fast) { if (!ac) return; thud(.6, fast ? 74 : 62, .2); shot(fast ? .2 : .12, fast ? 700 : 500, .6, .16); },
    ouch() { if (!ac) return; shot(.5, 420, 1, .07); shot(.45, 2900, 4, .05); thud(.5, 48, .35); },
    good() { if (!ac) return; for (const d of [.0, .62, 1.24]) shot(.16, 300, .7, .14, 'lowpass', 1.1 + d); }
  };
};
