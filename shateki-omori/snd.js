/* 音。すべてその場で作る（読みこむ音のファイルはない） */
let ac, out, nz; export const snd = {mute: false};
export function wake() { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = snd.mute ? 0 : .9; out.connect(c); c.connect(ac.destination);
  nz = ac.createBuffer(1, ac.sampleRate*2, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1; crowd(); } if (ac.state !== 'running') ac.resume(); } catch (e) {} }
export function setMute(v) { snd.mute = v; if (out) out.gain.setTargetAtTime(v ? 0 : .9, ac.currentTime, .03); }
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function tone(f, t, v, o = {}) { if (!ac) return; const T = ac.currentTime + (o.at || 0), s = ac.createOscillator(), g = ac.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, T); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, T + t);
  g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + (o.a || .003)); g.gain.exponentialRampToValueAtTime(.0008, T + t); s.connect(g); g.connect(out); s.start(T); s.stop(T + t + .02); }
function noise(f, q, t, v, o = {}) { if (!ac) return; const T = ac.currentTime + (o.at || 0), s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; b.type = o.type || 'bandpass'; b.frequency.setValueAtTime(f, T); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, T + t); b.Q.value = q;
  g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + (o.a || .002)); g.gain.exponentialRampToValueAtTime(.0008, T + t); s.connect(b); b.connect(g); g.connect(out); s.start(T, Math.random()); s.stop(T + t + .02); }
function crowd() { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; s.loop = true; b.type = 'bandpass'; b.frequency.value = 420; b.Q.value = .7; g.gain.value = .022; s.connect(b); b.connect(g); g.connect(out); s.start();
  let k = 0; setInterval(() => { if (ac.state !== 'running') return; const p = [1, 0, 1, 1, 0, 1, 0, 0][k++%8]; if (p) tone(92, .22, .05, {to: 62}); if (k%16 === 5) [784, 880, 784, 659].forEach((f, i) => tone(f, .3, .008, {at: i*.17, type: 'triangle', a: .03})); }, 300); }
export const pon = () => { noise(900, .8, .09, .7, {to: 260}); tone(210, .1, .5, {to: 80}); };
export const cock = () => { noise(2600, 3, .03, .16); noise(1500, 3, .04, .2, {at: .09}); };
export const miss = () => { noise(300, .8, .16, .22, {at: .02}); };
export const card = (k = 1) => { noise(520, 1, .07, .55*k); tone(150, .09, .4*k, {to: 90}); };
export const scrape = v => noise(700 + v*200, .8, .1, Math.min(.12, v*.05), {a: .02});
export const land = v => { const k = Math.min(1, v/5); noise(240, .9, .09, .5*k); tone(95, .1, .5*k, {to: 60}); };
export const crash = () => { noise(300, .6, .3, .9); tone(80, .25, .8, {to: 40}); noise(900, 1, .12, .3, {at: .14}); tone(120, .1, .3, {at: .15, to: 60}); };
export const beat = () => { tone(58, .14, .6, {to: 40}); tone(52, .14, .4, {at: .15, to: 38}); };
export const inside = (k, v = 1) => ({
  stone: () => { tone(70, .2, .55*v, {at: .03, to: 45}); noise(160, 1.5, .12, .5*v, {at: .03}); },
  coin: () => { for (let i = 0; i < 12; i++) tone(3200 + Math.random()*3600, .06, .035*v, {at: .02 + Math.random()*.26, type: 'triangle'}); },
  cat: () => { tone(520, .16, .07*v, {at: .1, to: 820, type: 'sawtooth', a: .04}); tone(800, .26, .07*v, {at: .24, to: 430, type: 'sawtooth', a: .02}); },
  roll: () => { for (let i = 0; i < 9; i++) noise(130 + i*6, 2, .08, .3*v, {at: .05 + i*.055}); tone(75, .16, .55*v, {at: .56, to: 50}); },
  metal: () => { [523, 1240, 2210].forEach((f, i) => tone(f, .5 - i*.12, .07*v, {at: .02})); },
  thud: () => noise(200, 1, .1, .4*v, {at: .04}), empty: () => { tone(330, .12, .16*v, {to: 240}); noise(1100, 2, .05, .15*v); },
  man: () => { tone(165, .12, .1*v, {at: .12, to: 215, type: 'sawtooth', a: .03}); tone(200, .2, .1*v, {at: .26, to: 130, type: 'sawtooth', a: .03}); }}[k] || (() => {}))();
export const win = () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .5, .1, {at: i*.08, type: 'triangle'}));
export const lose = () => [392, 349, 262].forEach((f, i) => tone(f, .3, .1, {at: i*.16, type: 'triangle'}));
export const lid = () => { noise(1400, 1, .18, .35, {to: 500}); tone(240, .12, .25, {at: .1, to: 520}); };
