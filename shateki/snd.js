/* 音。すべてその場で作る（読みこむ音のファイルはない） */
let ac, out, nz; export const snd = {mute: false};
export function wake() { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = snd.mute ? 0 : .9; out.connect(c); c.connect(ac.destination);
  nz = ac.createBuffer(1, ac.sampleRate*2, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1; } if (ac.state !== 'running') ac.resume(); } catch (e) {} }
export function setMute(v) { snd.mute = v; if (out) out.gain.setTargetAtTime(v ? 0 : .9, ac.currentTime, .03); }
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function tone(f, t, v, o = {}) { if (!ac) return; const T = ac.currentTime + (o.at || 0), s = ac.createOscillator(), g = ac.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, T); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, T + t);
  g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + (o.a || .003)); g.gain.exponentialRampToValueAtTime(.0008, T + t); s.connect(g); g.connect(out); s.start(T); s.stop(T + t + .02); }
function noise(f, q, t, v, o = {}) { if (!ac) return; const T = ac.currentTime + (o.at || 0), s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; s.loop = true; b.type = o.type || 'bandpass'; b.frequency.setValueAtTime(f, T); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, T + t); b.Q.value = q;
  g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + (o.a || .002)); g.gain.exponentialRampToValueAtTime(.0008, T + t); s.connect(b); b.connect(g); g.connect(out); s.start(T, Math.random()); s.stop(T + t + .02); }
const SC = [0, 2, 4, 7, 9];
export const pon = () => { noise(900, .8, .08, .6, {to: 260}); tone(210, .09, .45, {to: 80}); };
/* 当たり。続けて当てるほど音が上がる */
export const hit = n => { const k = Math.min(n, 19), f = 392*2**((SC[k%5] + 12*(k/5 | 0))/12); tone(f, .32, .13, {at: .05, type: 'triangle'}); tone(f*2, .2, .05, {at: .05}); };
export const boom = (k = 1, at = .1) => { tone(74, .5, .75*k, {at, to: 34}); noise(150, .6, .5, .7*k, {at, to: 60}); for (let i = 0; i < 8*k; i++) noise(3200 + Math.random()*2400, 4, .05, .05*k, {at: at + .22 + Math.random()*.55}); };
export const wrong = () => { tone(150, .22, .22, {type: 'sawtooth', to: 95}); noise(420, 1, .08, .4); };
export const off = () => { noise(1800, 2, .05, .6); tone(120, .1, .5, {to: 60}); tone(220, .7, .12, {at: .05, type: 'sawtooth', to: 38}); };
export const drop = () => { noise(3000, 1, .2, .1, {to: 700}); tone(500, .3, .1, {to: 130}); };
export const spark = v => noise(4200 + Math.random()*3500, 6, .03, v);
export const lose = () => [392, 349, 262].forEach((f, i) => tone(f, .35, .1, {at: i*.16, type: 'triangle'}));
export const flip = () => { noise(2400, 2, .04, .35); tone(880, .12, .08, {at: .05, type: 'triangle'}); tone(1175, .16, .08, {at: .13, type: 'triangle'}); };
