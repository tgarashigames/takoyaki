/* 音はぜんぶ合成。ペン先のカリカリ、箱の上のくぐもり、靴のトントン */
window.PenSnd = () => {
  let ac, out, on = true, L = {}; const rnd = Math.random;
  const noise = s => { const n = ac.sampleRate*s, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = rnd()*2 - 1; return b; };
  function grit(sec, den) { const sr = ac.sampleRate, n = sr*sec | 0, b = ac.createBuffer(1, n, sr), d = b.getChannelData(0); for (let k = 0; k < sec*den; k++) { const p = rnd()*n | 0, a = .15 + rnd()**3, f = (2200 + 4200*rnd())/sr*6.283, l = sr*(.0006 + .0022*rnd()); for (let i = 0; i < l*5; i++) d[(p + i)%n] += a*Math.exp(-i/l)*(Math.sin(i*f)*.5 + (rnd()*2 - 1)*.6); } let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) d[i] *= .9/m; return b; }
  function loop(buf, type, f0, q) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; f.type = type; f.frequency.value = f0; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, rnd()*buf.duration*.9); return {s, f, g}; }
  const set = (p, v, t = .018) => p.setTargetAtTime(v, ac.currentTime, t);
  function shot({g = .5, f = 3000, q = .7, type = 'bandpass', dur = .06, delay = 0, atk = .0008, to = 0}) { const t = ac.currentTime + delay, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = L.nz; fl.type = type; fl.frequency.setValueAtTime(f, t); if (to) fl.frequency.exponentialRampToValueAtTime(to, t + dur); fl.Q.value = q; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g*3, t + atk); v.gain.exponentialRampToValueAtTime(.0007, t + dur); s.connect(fl).connect(v).connect(out); s.start(t, rnd()*1.4, dur + .03); }
  function thud(f, g, dur, delay = 0) { const t = ac.currentTime + delay, o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(f*1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .035); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + .02); }
  return {
    start() { if (ac) { if (ac.state !== 'running') ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; ac = new X(); ac.resume(); out = ac.createGain(); out.gain.value = on ? .9 : 0; const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 4; out.connect(c).connect(ac.destination); L.nz = noise(2); L.dry = loop(grit(2, 900), 'highpass', 1500, .5); L.wet = loop(L.nz, 'bandpass', 1500, .6); L.box = loop(L.nz, 'bandpass', 210, 1.4); },
    mute(v) { on = !v; if (ac) set(out.gain, on ? .9 : 0); },
    // v=速さ ink=インクの出 card=段ボールの上
    rub(v, ink, card, skid) { if (!ac) return; const k = Math.min(v/18, 1.5), m = v > .4 ? 1 : 0; set(L.dry.g.gain, m*(.05 + .30*k)*(1 - .82*ink)*(card ? .5 : 1)); set(L.dry.s.playbackRate, .55 + .5*k + .5*skid, .03); set(L.wet.g.gain, m*(.02 + .10*k)*(.25 + .75*ink)); set(L.wet.f.frequency, 900 + 1500*k*(1 - .4*ink) + 900*skid, .03); set(L.box.g.gain, m*(.05 + .32*k)*(card ? 1.6 : 1)); },
    down() { if (!ac) return; shot({g: .16, f: 2100, q: 1.2, dur: .016}); thud(170, .18, .06); },
    flow() { if (!ac) return; shot({g: .10, f: 700, q: .8, dur: .12, atk: .03}); },
    tap(a) { if (!ac) return; thud(88, .30*a, .10); shot({g: .20*a, f: 620, q: .9, dur: .035}); shot({g: .07*a, f: 2600, dur: .02}); },
    rip() { if (!ac) return; shot({g: .55, f: 2600, q: .6, dur: .16, atk: .004, to: 5200}); for (let i = 0; i < 5; i++) shot({g: .3*rnd() + .1, f: 3000 + 2500*rnd(), dur: .02, delay: .018*i + .01*rnd()}); thud(140, .3, .08); },
    blot() { if (!ac) return; thud(240, .22, .07); shot({g: .16, f: 900, q: 1, dur: .05}); },
    sheet() { if (!ac) return; shot({g: .32, f: 1500, q: .5, dur: .34, atk: .05, to: 3400}); shot({g: .22, f: 3600, q: .6, dur: .20, delay: .16, atk: .03}); shot({g: .2, f: 800, dur: .06, delay: .5}); thud(120, .2, .08, .5); },
    stamp() { if (!ac) return; thud(74, .55, .14); shot({g: .30, f: 480, q: .9, dur: .06}); shot({g: .10, f: 1900, dur: .05, delay: .12, atk: .02}); },
    done() { if (!ac) return; shot({g: .2, f: 1800, q: 1.4, dur: .014}); shot({g: .26, f: 2500, q: 1.4, dur: .016, delay: .09}); thud(130, .25, .09, .09); }
  };
};
