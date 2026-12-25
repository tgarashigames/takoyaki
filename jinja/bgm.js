/* 神社からの脱出：BGM（bgm.mp3、本人がSunoで作った曲）
   窓の外では、遠くの祭りのようにこもって小さく聞こえ、「狐の窓」を開いているあいだと、祭りばやしが戻ったあとは、はっきり聞こえる。
   曲は150BPMで33小節（105.6秒）。終わりの余韻を頭へ重ねてあり、ファイルの前後には0.4秒ずつ余分がある（読みこみ方で端がずれても、つなぎ目が聞こえないように）。
   game.js の効果音づくりの部分から on / mode / pause が呼ばれる。曲を読めないときは failed になり、game.js が前からある合成のお囃子を鳴らす。 */
window.BGM = (() => {
const HEAD = .4, ROUND = 105.6;
/*          音量  こもり（この高さより上を切る） */
const HOW = {far: [.7, 1000], near: [.85, 16000], off: [0, 1000]};
let raw = null, ctx = null, out = null, src = null, lp = null, vol = null, mode = 'off', paused = false, wanted = false;
const B = {failed: false, get playing() { return !!src; }, get gain() { return vol ? vol.gain.value : 0; }, get cut() { return lp ? lp.frequency.value : 0; }};

/* 曲が用意できるのと、はじめの一押しの、どちらが先でもよい */
async function begin() {
  if (!ctx || !raw || wanted) return;
  wanted = true;
  try {
    /* 半分のこまかさで持つ（スマホのメモリを食わないように） */
    const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    let b;
    try { b = await new Off(2, 1, 24000).decodeAudioData(raw.slice(0)); }
    catch { b = await ctx.decodeAudioData(raw); }
    raw = null;
    lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .4; lp.frequency.value = HOW.far[1];
    vol = ctx.createGain(); vol.gain.value = 0;
    src = ctx.createBufferSource(); src.buffer = b; src.loop = true; src.loopStart = HEAD; src.loopEnd = HEAD + ROUND;
    src.connect(lp); lp.connect(vol); vol.connect(out); src.start(0, HEAD);
    tune();
  } catch { src = null; B.failed = true; }
}
function tune() {
  if (!src) return;
  const [v, hz] = HOW[mode], t = ctx.currentTime;
  vol.gain.cancelScheduledValues(t); lp.frequency.cancelScheduledValues(t);
  vol.gain.setTargetAtTime(paused ? 0 : v, t, paused ? .12 : mode === 'near' ? .25 : .6);
  lp.frequency.setTargetAtTime(Math.min(hz, ctx.sampleRate / 2), t, mode === 'near' ? .22 : .35);
}
B.on = (c, o) => { ctx = c; out = o; begin(); };
B.mode = m => { mode = m; tune(); };
B.pause = p => { if (p !== paused) { paused = p; tune(); } };

/* 画面を離れたら止め、戻ったらつづける */
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend(); else ctx.resume();
});
fetch('bgm.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => { raw = b; begin(); }).catch(() => { B.failed = true; });
return B;
})();
