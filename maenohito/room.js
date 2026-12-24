/* 前の人が残した部屋：部屋と物の3Dモデル（絵のファイルは使わず、ぜんぶここで組み立てる） */
import * as T from './three.js';

const mats = {};
export const mat = (c, o) => { const k = c + JSON.stringify(o || 0); return mats[k] || (mats[k] = new T.MeshStandardMaterial({ color: c, roughness: .78, ...o })); };
function put(g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const s = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m);
  s.position.set(x, y, z); s.rotation.set(rx, ry, rz); s.castShadow = s.receiveShadow = true; g.add(s); return s;
}
const box = (w, h, d, r = .02) => new T.RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const cyl = (a, b, h, n = 28) => new T.CylinderGeometry(a, b, h, n);
const ball = (r, w = 28, h = 20) => new T.SphereGeometry(r, w, h);
const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 32);
const tube = (pts, r, n = 20) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 10);

export function paint(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const speck = (x, w, h, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = Math.random() < .5 ? `rgba(255,255,230,${a})` : `rgba(30,30,10,${a})`; x.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); } };

const WOOD = '#8a5532', WOOD2 = '#6b3d22', STEEL = '#c9ced0';

/* ---------- 部屋の箱：六畳、砂壁、流しの上の窓 ---------- */
export function shell() {
  const g = new T.Group();
  const tatami = paint(1024, 1024, (x, w, h) => {
    x.fillStyle = '#c4bf7c'; x.fillRect(0, 0, w, h);
    /* 六畳の敷き方 */
    const M = [[0, 0, 1, .5, 0], [0, .5, .5, 1, 1], [.5, .5, 1, 1, 0]];
    const mats6 = [[0, 0, 2, 1], [2, 0, 1, 2], [0, 1, 1, 2], [1, 1, 1, 1], [1, 2, 2, 1]];
    const u = w / 3;
    mats6.forEach(([a, b, c, d]) => {
      x.fillStyle = (a + b) % 2 ? '#bdb872' : '#c9c484'; x.fillRect(a * u, b * u, c * u, d * u);
      x.strokeStyle = 'rgba(90,85,30,.2)'; x.lineWidth = 1; x.beginPath();
      if (c >= d) for (let y = b * u; y < (b + d) * u; y += 5) { x.moveTo(a * u, y); x.lineTo((a + c) * u, y); }
      else for (let p = a * u; p < (a + c) * u; p += 5) { x.moveTo(p, b * u); x.lineTo(p, (b + d) * u); }
      x.stroke();
      x.fillStyle = '#35523f';
      if (c >= d) { x.fillRect(a * u, b * u, c * u, 11); x.fillRect(a * u, (b + d) * u - 11, c * u, 11); }
      else { x.fillRect(a * u, b * u, 11, d * u); x.fillRect((a + c) * u - 11, b * u, 11, d * u); }
    });
    /* 部屋のすみは暗い */
    let s = x.createLinearGradient(0, 0, 0, h * .3); s.addColorStop(0, 'rgba(50,35,20,.42)'); s.addColorStop(1, 'rgba(50,35,20,0)'); x.fillStyle = s; x.fillRect(0, 0, w, h);
    s = x.createLinearGradient(0, 0, w * .3, 0); s.addColorStop(0, 'rgba(50,35,20,.42)'); s.addColorStop(1, 'rgba(50,35,20,0)'); x.fillStyle = s; x.fillRect(0, 0, w, h);
  });
  const floor = put(g, new T.PlaneGeometry(6, 6), new T.MeshStandardMaterial({ map: tatami, roughness: .9 }), 0, 0, 0, -Math.PI / 2);
  floor.castShadow = false; floor.userData.floor = true;
  put(g, box(6.3, .3, 6.3, .03), WOOD2, 0, -.155, 0);
  /* 玄関のたたき */
  put(g, box(1.7, .02, .9, .005), '#8d8a84', 2.1, .005, -2.55);
  put(g, box(1.74, .06, .08), WOOD, 2.1, .02, -2.08);

  const sand = side => paint(512, 256, (x, w, h) => {
    x.fillStyle = '#a9b894'; x.fillRect(0, 0, w, h); speck(x, w, h, 9000, .09);
    let s = x.createLinearGradient(0, h, 0, h * .55); s.addColorStop(0, 'rgba(40,40,25,.35)'); s.addColorStop(1, 'rgba(40,40,25,0)'); x.fillStyle = s; x.fillRect(0, 0, w, h);
    s = side ? x.createLinearGradient(0, 0, w * .25, 0) : x.createLinearGradient(w, 0, w * .75, 0); s.addColorStop(0, 'rgba(40,40,25,.4)'); s.addColorStop(1, 'rgba(40,40,25,0)'); x.fillStyle = s; x.fillRect(0, 0, w, h);
  });
  const wb = new T.MeshStandardMaterial({ map: sand(1), roughness: 1 }), wl = new T.MeshStandardMaterial({ map: sand(0), roughness: 1 });
  put(g, new T.BoxGeometry(6.15, 3, .15), wb, .075 - .15, 1.5, -3.075).castShadow = false;
  put(g, new T.BoxGeometry(.15, 3, 6.15), wl, -3.075, 1.5, .0).castShadow = false;
  /* 柱、長押、巾木 */
  for (const [x, z] of [[-2.96, -2.96], [2.94, -2.97], [-2.97, 2.96]]) put(g, box(.18, 3.06, .18), WOOD2, x, 1.53, z);
  put(g, box(6, .1, .08), WOOD2, 0, 2.42, -2.97); put(g, box(.08, .1, 6), WOOD2, -2.97, 2.42, 0);
  put(g, box(6, .1, .05), WOOD2, 0, .05, -2.98); put(g, box(.05, .1, 6), WOOD2, -2.98, .05, 0);

  /* 窓：夕方の町 */
  const view = paint(512, 320, (x, w, h) => {
    const s = x.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#f6b25c'); s.addColorStop(.6, '#fbd98f'); s.addColorStop(1, '#fbe9bd'); x.fillStyle = s; x.fillRect(0, 0, w, h);
    x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(370, 130, 38, 0, 7); x.fill();
    x.fillStyle = '#c9785a'; [[0, 210, 130], [120, 235, 110], [225, 200, 90], [310, 240, 120], [420, 215, 100]].forEach(([a, b, c]) => { x.fillRect(a, b, c, h); x.beginPath(); x.moveTo(a - 12, b); x.lineTo(a + c / 2, b - 38); x.lineTo(a + c + 12, b); x.fill(); });
    x.strokeStyle = '#7b3f3a'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 90); x.quadraticCurveTo(200, 130, 512, 70); x.moveTo(0, 108); x.quadraticCurveTo(200, 150, 512, 92); x.moveTo(150, 60); x.lineTo(150, h); x.moveTo(120, 84); x.lineTo(180, 84); x.stroke();
  });
  put(g, new T.PlaneGeometry(1.9, 1.05), new T.MeshBasicMaterial({ map: view }), -.8, 1.78, -2.985).castShadow = false;
  for (const [w, h, x, y] of [[2.06, .08, -.8, 2.33], [2.06, .08, -.8, 1.23], [.08, 1.1, -1.79, 1.78], [.08, 1.1, .19, 1.78], [.06, 1.06, -.8, 1.78]]) put(g, box(w, h, .1), WOOD, x, y, -2.95);

  /* 流し台とガス台 */
  const tile = paint(256, 64, (x, w, h) => { x.fillStyle = '#e9efe9'; x.fillRect(0, 0, w, h); x.fillStyle = '#7fb3ad'; for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) x.fillRect(i * 16 + 1.5, j * 16 + 1.5, 13, 13); });
  put(g, new T.PlaneGeometry(2.2, .42), new T.MeshStandardMaterial({ map: tile, roughness: .35 }), -.68, .98, -2.97);
  put(g, box(1.2, .76, .7), '#dfe3da', -1.14, .38, -2.62);
  put(g, box(1.22, .05, .74), mat(STEEL, { roughness: .3, metalness: .5 }), -1.14, .78, -2.61);
  put(g, box(.62, .02, .42), mat('#7f8a8c', { roughness: .4 }), -1.14, .803, -2.6);
  for (const x of [-1.43, -.85]) { put(g, box(.54, .6, .02), '#c8d4c8', x, .38, -2.26); put(g, box(.12, .02, .03), STEEL, x, .6, -2.24); }
  put(g, tube([[-1.14, .8, -2.88], [-1.14, 1.12, -2.88], [-1.14, 1.14, -2.72], [-1.14, 1.04, -2.66]], .022), mat(STEEL, { roughness: .25, metalness: .6 }));
  put(g, box(.92, .6, .66), WOOD, -.06, .3, -2.62);
  put(g, box(.86, .1, .56), '#e8e3d2', -.06, .66, -2.62);
  put(g, cyl(.17, .17, .03), '#3b3b3b', -.06, .73, -2.62);
  for (const x of [-.32, .2]) put(g, cyl(.045, .045, .04, 16), '#3b3b3b', x, .66, -2.33, Math.PI / 2);

  /* ちゃぶ台 */
  put(g, cyl(.78, .78, .06, 48), '#a4673c', -.25, .42, -.1); put(g, cyl(.7, .7, .05, 40), WOOD2, -.25, .37, -.1);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .6; put(g, box(.07, .36, .07), WOOD2, -.25 + Math.cos(a) * .5, .18, -.1 + Math.sin(a) * .5); }
  /* テレビ台、電話台、たんす */
  put(g, box(.62, .42, 1.0), WOOD, -2.62, .21, -.55); put(g, box(.02, .3, .9), WOOD2, -2.3, .2, -.55);
  put(g, box(.42, .5, .46), WOOD, -2.72, .25, .82);
  put(g, box(.6, .78, .96), '#9a6238', -2.62, .39, 2.15);
  for (let i = 0; i < 3; i++) { put(g, box(.02, .22, .88), '#b17645', -2.315, .14 + i * .25, 2.15); put(g, box(.03, .03, .16), '#2c2c2c', -2.295, .14 + i * .25, 2.15); }
  return g;
}

/* ---------- 鍵が入る9つ ---------- 名前と色、置き場所。色は3つずつ */
export const COLORS = ['赤い', '青い', '黄色い'];
const RED = '#d2301f', BLUE = '#2b6cb8', YEL = '#f2b90f';
export const SPOT = [
  { id: 'yakan', name: 'やかん', c: 0, at: [-.06, .75, -2.62], h: .35, look: '沸かしたまま忘れられて、底がまっ黒。', act: 'ふたを取る', ng: 'お湯もお茶も入っていません。' },
  { id: 'daruma', name: 'だるま', c: 0, at: [-2.6, .78, 2.15], ry: 1.2, h: .5, look: '片目だけ入っている。何を願って、やめたのか。', act: '持ち上げる', ng: '願いごとの途中です。そっとしておいてください。' },
  { id: 'zabuton', name: '座布団', c: 0, at: [1.05, 0, .95], ry: .3, h: .12, look: 'まん中がへこんでいる。誰かが長く座っていた。', act: 'めくる', ng: '出てきたのは、せんべいのかけらだけです。' },
  { id: 'reizo', name: '冷蔵庫', c: 1, at: [-2.42, 0, -2.42], h: 1.5, look: 'ぶうんと鳴っている。電気代は部屋持ち。', act: '開ける', ng: 'プリンがありますが、それは大家のです。' },
  { id: 'baketsu', name: 'バケツ', c: 1, at: [2.35, 0, 2.2], h: .42, look: '雨もりの日に出す、いつものバケツ。', act: 'のぞく', ng: '底に「雨もりは直しません」と書いてあります。' },
  { id: 'senpuki', name: '扇風機', c: 1, at: [-.75, 0, 2.35], ry: .5, h: 1.05, look: '首を振るたび、カタッと鳴る。', act: 'カバーを外す', ng: 'あーーー、と言いたくなるのはわかります。' },
  { id: 'nagagutsu', name: '長ぐつ', c: 2, at: [.98, 0, -2.6], ry: .2, h: .42, look: '玄関のすみの長ぐつ。左だけ泥がついている。', act: 'さかさに振る', ng: '小石が3つ出ました。鍵ではありません。' },
  { id: 'senmenki', name: '洗面器', c: 2, at: [2.4, 0, -.5], h: .2, look: '銭湯に持っていく洗面器。ふせてある。', act: 'ひっくり返す', ng: '石けんがカタカタ鳴っているだけでした。' },
  { id: 'denwa', name: '電話', c: 2, at: [-2.7, .5, .82], ry: Math.PI / 2, h: .28, look: '線は切れている。それでも、たまに鳴る。', act: '受話器を上げる', ng: '「はい、大家です。そこにはありません」' }
];
const BUILD = {
  yakan(g) {
    const m = mat(RED, { roughness: .3 });
    put(g, lathe([[0, 0], [.2, 0], [.245, .05], [.24, .13], [.17, .22], [.09, .245], [0, .25]]), m);
    put(g, ball(.028), '#222', 0, .275, 0); put(g, tube([[.2, .1, 0], [.29, .14, 0], [.32, .22, 0]], .032), m);
    put(g, tube([[-.17, .2, 0], [-.14, .36, 0], [.0, .41, 0], [.14, .36, 0], [.17, .2, 0]], .016), '#222');
  },
  daruma(g) {
    put(g, lathe([[0, 0], [.17, 0], [.25, .1], [.26, .22], [.21, .37], [.12, .46], [0, .48]]), mat(RED, { roughness: .45 }));
    const f = put(g, ball(.165), '#f4e6cf', 0, .3, .115); f.scale.set(1, .8, .72);
    for (const s of [-1, 1]) { put(g, cyl(.042, .042, .01), '#fffdf5', s * .068, .33, .232, Math.PI / 2); const b = put(g, box(.1, .025, .02, .01), '#1a1a1a', s * .07, .395, .215); b.rotation.z = s * .25; b.rotation.x = -.3; put(g, box(.07, .016, .02, .006), '#1a1a1a', s * .07, .245, .232, 0, 0, s * -.4); }
    put(g, cyl(.022, .022, .012), '#1a1a1a', -.068, .33, .236, Math.PI / 2);
    put(g, box(.05, .012, .01), '#a5241a', 0, .235, .238);
    for (const s of [-1, 0, 1]) put(g, box(.018, .12, .01), '#e9b93b', s * .07, .1, .238 - Math.abs(s) * .014, .22);
  },
  zabuton(g) {
    const m = put(g, box(.82, .12, .82, .058), '#c62d22', 0, .062, 0); m.scale.y = .95;
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(g, cyl(.012, .03, .1, 8), '#f0d9a0', x * .42, .05, z * .42, z * .9, 0, -x * .9);
    put(g, cyl(.06, .06, .012), '#f0d9a0', 0, .122, 0);
  },
  reizo(g) {
    const m = mat(BLUE, { roughness: .35 });
    put(g, box(.78, 1.44, .7, .07), m, 0, .75, 0); g.door = put(g, box(.76, .92, .06, .03), m, 0, .52, .37); put(g, box(.76, .42, .06, .03), m, 0, 1.23, .37);
    for (const y of [.82, 1.12]) put(g, box(.05, .2, .06, .015), mat('#e6ecee', { roughness: .2, metalness: .5 }), .29, y, .42);
    put(g, box(.16, .05, .01), '#e6ecee', -.22, 1.32, .405); put(g, box(.7, .06, .6), '#1c3350', 0, .03, 0);
    put(g, box(.15, .2, .006), '#fff7df', -.12, .72, .404, 0, 0, .06); put(g, cyl(.025, .025, .02), '#f2b90f', -.12, .8, .41, Math.PI / 2);
  },
  baketsu(g) {
    put(g, lathe([[0, .012], [.17, .012], [.18, 0], [.235, .36], [.255, .36], [.255, .385], [.225, .385], [.165, .03], [0, .03]]), mat(BLUE, { roughness: .4, side: T.DoubleSide }));
    put(g, tube([[-.25, .36, 0], [-.2, .3, .2], [0, .27, .29], [.2, .3, .2], [.25, .36, 0]], .009), STEEL);
  },
  senpuki(g) {
    put(g, cyl(.2, .23, .05), BLUE, 0, .025, 0); put(g, cyl(.028, .028, .6), '#e9edf0', 0, .33, 0); put(g, box(.05, .03, .05), '#fff', .1, .06, .1);
    put(g, cyl(.09, .11, .2), BLUE, 0, .74, -.08, Math.PI / 2);
    const w = '#dfe7ec';
    for (const z of [.06, .14]) put(g, new T.TorusGeometry(.29, .011, 8, 40), w, 0, .74, z);
    for (let i = 0; i < 12; i++) put(g, box(.007, .58, .007, .002), w, 0, .74, .155, 0, 0, i * Math.PI / 12);
    const b = g.fan = new T.Group(); b.position.set(0, .74, .09); g.add(b);
    for (let i = 0; i < 4; i++) { const p = put(b, cyl(.115, .115, .008, 20), mat('#5fa8e0', { roughness: .3 }), Math.cos(i * Math.PI / 2) * .13, Math.sin(i * Math.PI / 2) * .13, 0, Math.PI / 2 + .25); }
    put(g, cyl(.05, .05, .03), BLUE, 0, .74, .165, Math.PI / 2);
  },
  nagagutsu(g) {
    const m = mat(YEL, { roughness: .3, side: T.DoubleSide });
    for (const s of [-1, 1]) { const b = new T.Group(); b.position.set(s * .11, 0, 0); b.rotation.y = s * -.12; g.add(b);
      put(b, new T.CylinderGeometry(.092, .08, .34, 24, 1, true), m, 0, .22, -.04); const f = put(b, ball(.095), m, 0, .075, .07); f.scale.set(.92, .8, 1.35); put(b, box(.18, .03, .33, .014), '#5a3a1a', 0, .015, .04);
      put(b, new T.TorusGeometry(.093, .011, 8, 28), '#e09f00', 0, .39, -.04, Math.PI / 2); put(b, new T.CircleGeometry(.085, 24), '#5a4410', 0, .3, -.04, -Math.PI / 2); }
  },
  senmenki(g) { put(g, lathe([[0, .15], [.2, .15], [.22, .135], [.27, .02], [.29, 0], [.3, .01], [.285, .03]]), mat(YEL, { roughness: .35, side: T.DoubleSide })); put(g, new T.TorusGeometry(.17, .008, 8, 36), '#e09f00', 0, .15, 0, Math.PI / 2); },
  denwa(g) {
    const m = mat(YEL, { roughness: .32 });
    const b = put(g, box(.3, .12, .25, .035), m, 0, .065, 0); put(g, box(.24, .08, .16, .03), m, 0, .14, -.02);
    put(g, cyl(.085, .09, .02), '#fff7df', 0, .135, .1, .75); for (let i = 0; i < 9; i++) { const a = i * .6; put(g, cyl(.013, .013, .004, 10), '#5a4410', Math.cos(a) * .06, .145 + Math.sin(a) * .06 * .73, .108 - Math.sin(a) * .06 * .68, .75); }
    const h = g.lift = new T.Group(); g.add(h); put(h, box(.36, .045, .055, .02), m, 0, .23, -.02); for (const s of [-1, 1]) put(h, cyl(.045, .05, .05), m, s * .16, .205, -.02);
  }
};
export function spots() {
  return SPOT.map((s, i) => { const g = new T.Group(); BUILD[s.id](g); g.position.set(...s.at); g.rotation.y = s.ry || 0; g.userData = { spot: i }; return g; });
}

/* ---------- 調べるもの ---------- */
export function tv() {
  const g = new T.Group(); g.position.set(-2.6, .42, -.55); g.rotation.y = Math.PI / 2;
  put(g, box(.86, .64, .5, .05), '#7a4526', 0, .34, 0); put(g, box(.8, .58, .04, .03), '#3a2a22', 0, .34, .25);
  const cv = document.createElement('canvas'); cv.width = 320; cv.height = 240; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
  const s = put(g, new T.PlaneGeometry(.56, .46), new T.MeshBasicMaterial({ map: tex }), -.09, .345, .274); s.castShadow = false; s.receiveShadow = false;
  for (const y of [.5, .36]) put(g, cyl(.04, .04, .03), '#d8c9a8', .29, y, .28, Math.PI / 2); for (let i = 0; i < 4; i++) put(g, box(.12, .01, .01, .003), '#d8c9a8', .29, .16 + i * .035, .272);
  const a = new T.Group(); a.position.set(0, .66, 0); g.add(a); put(a, ball(.06, 20, 12), '#2c2c2c').scale.y = .6;
  for (const k of [-1, 1]) { const r = put(a, cyl(.007, .009, .62, 8), mat(STEEL, { roughness: .25, metalness: .6 }), k * .2, .24, 0, 0, 0, -k * .7); put(a, ball(.017, 12, 8), STEEL, k * .4, .475, 0); }
  g.userData = { id: 'tv' }; return { g, cv, tex, ant: a };
}
export function radio() {
  const g = new T.Group(); g.position.set(-.3, .45, -.12); g.rotation.y = .55;
  put(g, box(.44, .26, .15, .03), '#f1e3c4', 0, .13, 0); put(g, box(.2, .19, .01), '#5b3a28', -.1, .125, .076); for (let i = 0; i < 6; i++) put(g, box(.18, .006, .006, .002), '#c9a77d', -.1, .055 + i * .028, .083);
  put(g, box(.17, .06, .01), '#2d3b35', .11, .185, .076); const n = put(g, box(.005, .055, .006, .001), '#ff6a3d', .11, .185, .084); const k = put(g, cyl(.045, .045, .03), '#5b3a28', .11, .085, .085, Math.PI / 2);
  put(g, tube([[-.18, .25, 0], [-.16, .33, 0], [.16, .33, 0], [.18, .25, 0]], .011), '#5b3a28'); put(g, cyl(.005, .005, .5, 6), STEEL, .2, .48, -.05, 0, 0, -.3);
  g.userData = { id: 'radio' }; return { g, needle: n, knob: k };
}
/* 柱：前の人がはずした数だけ「正」の字のきず */
export function pillar(miss) {
  const g = new T.Group(); g.position.set(.56, 0, -2.93);
  put(g, box(.2, 3.02, .16), '#9b6a41', 0, 1.51, 0);
  const t = paint(96, 256, x => tally(x, miss, 48, 34, 58, '#3a1c0c', 7));
  const p = put(g, new T.PlaneGeometry(.18, .48), new T.MeshBasicMaterial({ map: t, transparent: true }), 0, 1.35, .084); p.castShadow = false;
  g.userData = { id: 'pillar' }; return g;
}
const STROKE = [[-.4, -.42, .4, -.42], [0, -.42, 0, .4], [0, -.02, .36, -.02], [-.26, -.05, -.26, .4], [-.46, .4, .46, .4]];
export function tally(x, n, cx, y, s, col, lw) {
  x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round';
  for (let i = 0; i < n; i++) { const [a, b, c, d] = STROKE[i % 5], cy = y + s * .5 + Math.floor(i / 5) * s * 1.25; x.beginPath(); x.moveTo(cx + a * s, cy + b * s); x.lineTo(cx + c * s, cy + d * s); x.stroke(); }
}
/* 退去票：前の人が、そのまた前の人に押した判子 */
export function slip(react) {
  const g = new T.Group(); g.position.set(1.28, 1.45, -2.985);
  const t = paint(192, 256, (x, w, h) => {
    x.fillStyle = '#fbf6e6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3558a6'; x.fillStyle = '#3558a6'; x.lineWidth = 3; x.strokeRect(12, 12, w - 24, h - 24);
    x.font = '700 30px "BIZ UDPMincho",serif'; x.textAlign = 'center'; x.fillText('退去票', w / 2, 52); x.lineWidth = 2; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(12, 70 + i * 26); x.lineTo(w - 12, 70 + i * 26); x.stroke(); }
    x.strokeStyle = x.fillStyle = '#cf2a1c'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, 188, 42, 0, 7); x.stroke(); x.font = '700 40px "BIZ UDPMincho",serif'; x.fillText(['―', '謝', '恨', '？'][react], w / 2, 203);
  });
  put(g, new T.PlaneGeometry(.34, .45), new T.MeshStandardMaterial({ map: t, roughness: .9 }), 0, 0, .01, 0, 0, -.03); put(g, ball(.018, 12, 8), '#cf2a1c', 0, .2, .02);
  g.userData = { id: 'slip' }; return g;
}
export function door() {
  const g = new T.Group(); g.position.set(2.1, 0, -2.98); const f = '#5a3420';
  for (const s of [-1, 1]) put(g, box(.1, 2.2, .16), f, s * .54, 1.1, .02); put(g, box(1.18, .1, .16), f, 0, 2.2, .02);
  const out = put(g, new T.PlaneGeometry(1, 2.12), new T.MeshBasicMaterial({ color: '#fff3cf' }), 0, 1.08, .012); out.castShadow = false;
  const h = new T.Group(); h.position.set(-.49, 0, .05); g.add(h);
  put(h, box(.98, 2.1, .07), '#7d9aa0', .49, 1.07, 0); put(h, box(.74, .8, .02), '#6b888e', .49, .58, .035); put(h, box(.74, .72, .02), '#e8efe4', .49, 1.58, .035);
  put(h, ball(.045), mat('#d9b24a', { roughness: .25, metalness: .5 }), .87, 1.02, .09); put(h, box(.06, .12, .015), '#d9b24a', .87, 1.0, .04);
  g.userData = { id: 'door' }; return { g, hinge: h };
}
export function key() {
  const g = new T.Group(), m = mat('#f0c23a', { roughness: .22, metalness: .55, emissive: '#6b4300' });
  put(g, new T.TorusGeometry(.075, .02, 10, 28), m, 0, .3, 0); put(g, cyl(.017, .017, .24, 12), m, 0, .11, 0); put(g, box(.07, .03, .025, .006), m, .035, .02, 0); put(g, box(.05, .03, .025, .006), m, .028, .07, 0);
  put(g, tube([[0, .37, 0], [.03, .44, 0], [.09, .43, .02]], .006), '#cf2a1c'); put(g, ball(.035), mat('#d2301f'), .1, .41, .02); return g;
}

/* ---------- 残せるもの ---------- dir: 前（指しているほう）がある物。正面は +z */
export const OBJ = [
  { name: '招き猫', dir: true, say: '招き猫がこちらを見ている' },
  { name: '傘', dir: true }, { name: '大根', dir: true }, { name: '片方だけのくつ', dir: true }, { name: '湯のみ', dir: false }, { name: 'バナナの皮', dir: false }
];
export const POSE = ['ふつうに', 'たおして', 'さかさに'];
const OB = [
  g => { const w = '#fdf9ee'; put(g, lathe([[0, 0], [.13, 0], [.155, .06], [.14, .18], [.09, .26], [0, .28]]), w); const h = put(g, ball(.125), w, 0, .34, .02); h.scale.set(1.1, .92, .95);
    for (const s of [-1, 1]) { put(g, new T.CylinderGeometry(0, .045, .08, 4), w, s * .078, .455, .01, 0, .78, -s * .3); put(g, new T.CylinderGeometry(0, .025, .05, 4), RED, s * .076, .45, .024, 0, .78, -s * .3); put(g, box(.035, .009, .01, .004), '#222', s * .05, .36, .135, 0, 0, s * .35); for (const k of [-1, 1]) put(g, box(.06, .004, .004, .001), '#777', s * .1, .32 + k * .012, .115, 0, s * .5, k * s * .15); }
    put(g, ball(.012), '#d2544a', 0, .335, .142); put(g, new T.TorusGeometry(.1, .014, 8, 28), RED, 0, .25, .008, Math.PI / 2); put(g, ball(.026), mat('#f0c23a', { metalness: .4, roughness: .3 }), 0, .225, .115);
    put(g, new T.CapsuleGeometry(.036, .16, 6, 12), w, .13, .33, .04, 0, 0, -.12); put(g, ball(.045), w, .143, .45, .05); const c = put(g, cyl(.05, .05, .012), '#f0c23a', -.03, .12, .15, Math.PI / 2 - .1); c.scale.x = .75; put(g, ball(.05), '#e08a2e', -.09, .38, -.05); },
  /* 寝かせた傘。先が +z */
  g => { const m = '#5b3f8f'; const u = new T.Group(); u.position.y = .07; u.rotation.x = Math.PI / 2; g.add(u); put(u, lathe([[0, .4], [.018, .38], [.05, .05], [.062, -.2], [.02, -.24]]), m); put(u, cyl(.009, .009, .14, 8), STEEL, 0, .45, 0); put(u, cyl(.012, .012, .2, 10), WOOD2, 0, -.32, 0); put(u, tube([[0, -.4, 0], [0, -.46, 0], [.05, -.5, 0], [.1, -.45, 0]], .015), WOOD2); put(u, new T.TorusGeometry(.058, .008, 8, 20), '#fdf9ee', 0, -.12, 0, Math.PI / 2); },
  g => { const u = new T.Group(); u.position.y = .09; u.rotation.x = Math.PI / 2; g.add(u); put(u, lathe([[0, .42], [.012, .36], [.045, .22], [.082, 0], [.088, -.16], [.06, -.23], [0, -.24]]), '#fbfaf2'); put(u, cyl(.05, .06, .04), '#a9cf6a', 0, -.24, 0); for (let i = 0; i < 7; i++) { const a = i * .9; const l = put(u, ball(.05, 12, 8), i % 2 ? '#4c9a3a' : '#3b8330', Math.cos(a) * .05, -.36 - (i % 3) * .04, Math.sin(a) * .05); l.scale.set(.55, 2.6, .35); l.rotation.set(Math.sin(a) * -.35, -a, Math.cos(a) * .35); } },
  g => { const b = '#2f2a2a'; const f = put(g, ball(.1), b, 0, .06, .12); f.scale.set(.85, .62, 1.35); const h = put(g, ball(.09), b, 0, .075, -.08); h.scale.set(.85, .85, 1.1); put(g, box(.17, .03, .44, .014), '#8b5a35', 0, .015, .03); put(g, box(.1, .02, .1), '#f0e6d2', 0, .125, .0, .35); for (let i = 0; i < 3; i++) put(g, box(.11, .009, .012, .003), '#f7f2e6', 0, .127 - i * .013, .05 + i * .038, .45); put(g, cyl(.062, .062, .006), '#c9a77d', 0, .148, -.085); },
  g => { put(g, lathe([[0, .02], [.06, 0], [.075, .03], [.1, .1], [.1, .24], [.088, .24], [.085, .1], [0, .06]]), mat('#e8e4d4', { roughness: .4, side: T.DoubleSide })); put(g, cyl(.087, .087, .004), '#7d9a3c', 0, .2, 0); put(g, new T.TorusGeometry(.1, .006, 8, 32), '#3558a6', 0, .16, 0, Math.PI / 2); put(g, new T.TorusGeometry(.1, .006, 8, 32), '#3558a6', 0, .18, 0, Math.PI / 2); },
  g => { put(g, cyl(.02, .035, .11, 10), '#d8a30c', 0, .13, 0, .1); for (let i = 0; i < 4; i++) { const p = new T.Group(); p.rotation.y = i * Math.PI / 2 + .3; g.add(p); const a = put(p, tube([[0, .1, .01], [0, .1, .08], [0, .04, .17], [0, .015, .29]], .03, 16), i % 2 ? '#f5cf2e' : '#efc31d'); a.scale.x = 1.4; } put(g, ball(.018), '#4b3512', 0, .19, .006); }
];
/* 外側のグループ＝向き、内側＝姿勢 */
export function obj(i, pose = 0) {
  const g = new T.Group(), p = new T.Group(); g.add(p); OB[i](p);
  if (pose) { const lying = i === 1 || i === 2; p.rotation.x = pose === 1 ? (lying ? -Math.PI / 2 : Math.PI / 2) : Math.PI; g.updateMatrixWorld(true); const b = new T.Box3().setFromObject(p); p.position.y = -b.min.y; if (pose === 1 && !lying) p.position.z = -(b.min.z + b.max.z) / 2; }
  g.scale.setScalar(1.4); g.userData = { id: 'left' }; return g;
}
