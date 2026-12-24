/* まっぷたつの部屋：謎の中身。リンクの合言葉（seed）から、左右どちらのスマホでも同じ答えを作る。
   サーバーには何も送らない。両側のつじつまは、同じ seed から作ることだけで合わせている。 */

/* 左（へん）ごとに、右（つくり）だけちがう漢字。答えは必ず、下の TSUKURI の組にも入っているものから選ぶ */
const HEN = {
  木: ['桐', '桃', '枝', '柱'],
  手: ['持', '挑', '技', '抱'],
  水: ['洞', '清', '注', '泡'],
};
/* 右（つくり）が同じで、左（へん）だけちがう漢字 */
const TSUKURI = [
  ['桐', '銅', '胴', '洞'],
  ['桃', '挑', '眺', '跳'],
  ['枝', '技', '岐', '肢'],
  ['持', '時', '待', '詩'],
  ['清', '晴', '情', '請'],
  ['注', '柱', '住', '駐'],
  ['泡', '抱', '砲', '飽'],
];

/* 半分に切ると、左だけでは 6と8・5と9 が、右だけでは 5と6・8と9 が見分けられない */
const DIGITS = [5, 6, 8, 9];

export const PHASE_MS = 4000;  // 猫のしぐさ1つの長さ
export const PHASES = 8;       // しぐさ8つで1周
export const BEAT_MS = 6000;   // 扉の「せーの」の間隔
export const DARUMA_KINDS = 8;

export function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function newSeed() {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  const n = crypto.getRandomValues(new Uint32Array(5));
  return [...n].map(v => abc[v % abc.length]).join('');
}

/* となり合うしぐさが同じにならない並び（最後と最初も） */
function poses(r) {
  for (;;) {
    const a = Array.from({ length: PHASES }, () => (r() * 4) | 0);
    if (a.every((v, i) => v !== a[(i + 1) % PHASES])) return a;
  }
}

export function makeNazo(seed) {
  const r = rng(seed);
  const shuffle = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // 看板の漢字2つ。へんもつくりも別のものにする
  const hens = shuffle(Object.keys(HEN)).slice(0, 2);
  const first = shuffle(HEN[hens[0]])[0];
  const groupOf = c => TSUKURI.find(g => g.includes(c));
  const second = shuffle(HEN[hens[1]].filter(c => groupOf(c) !== groupOf(first)))[0];
  const kanji = [first, second];
  const drawers = {
    a: shuffle([...HEN[hens[0]], ...HEN[hens[1]]]),
    b: shuffle([...groupOf(first), ...groupOf(second)]),
  };

  // 猫。目をつぶる回（左だけ見える）と、しっぽがふくらむ回（右だけ見える）を3つずつ
  let cat;
  do {
    const order = shuffle([...Array(PHASES).keys()]);
    const shut = order.slice(0, 3).sort((x, y) => x - y);
    const puff = order.slice(3, 6).sort((x, y) => x - y);
    cat = { face: poses(r), tail: poses(r), shut, puff };
    cat.ansA = puff.map(p => cat.face[p]);
    cat.ansB = shut.map(p => cat.tail[p]);
  } while (new Set(cat.ansA).size < 2 || new Set(cat.ansB).size < 2);

  const kinds = [...Array(DARUMA_KINDS).keys()];
  const daruma = { a: shuffle(kinds).slice(0, 3), b: shuffle(kinds).slice(0, 3) };

  let digits;
  do digits = Array.from({ length: 4 }, () => DIGITS[(r() * 4) | 0]);
  while (new Set(digits).size < 3);

  return { kanji, drawers, cat, daruma, digits };
}

/* 猫は止まらず回りつづけるので、3つの答えはどこから数え始めてもよい */
export function sameLoop(input, answer) {
  return answer.some((_, k) => answer.every((_, i) => input[i] === answer[(i + k) % answer.length]));
}

export function catAt(nazo, ms) {
  const x = ms / PHASE_MS, p = Math.floor(x) % PHASES, u = x - Math.floor(x);
  const mid = u > 0.12 && u < 0.88;
  return { p, u, face: nazo.cat.face[p], tail: nazo.cat.tail[p], shut: mid && nazo.cat.shut.includes(p), puff: mid && nazo.cat.puff.includes(p) };
}
