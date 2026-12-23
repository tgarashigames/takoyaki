// Xの自動投稿で使う、通信をしない部品。bot.mjs と bot.test.mjs から使う。
import fs from 'node:fs';
import path from 'node:path';

const JST = 9 * 3600e3;
const DAY = 86400e3;
export const URL_RE = /(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:com|net|org|jp|io|dev|me|app)(?:\/[\w\-./?=&%#]*)?/gi;
const TAG_RE = /[#＃][^\s#＃]+/g;

export const PATTERNS = ['一文ゲーム', '静かに困る', '選ばせる', '中の人', '数字の落差', 'セリフ', '作りました', '季節', 'あるある', '作らないゲーム', 'ぼやき', 'ぶっちゃけ', 'ふざけ'];

export const hasUrl = t => (t.match(URL_RE) || []).length > 0;

/** Xの数え方での文字数。日本語と絵文字は2、英数字は1、URLは23。上限は280。 */
export function weight(text) {
  const urls = text.match(URL_RE) || [];
  const seg = new Intl.Segmenter('ja', { granularity: 'grapheme' });
  let n = urls.length * 23;
  for (const { segment } of seg.segment(text.replace(URL_RE, ''))) {
    if (/\p{Extended_Pictographic}/u.test(segment)) { n += 2; continue; }
    for (const ch of segment) {
      const c = ch.codePointAt(0);
      n += c <= 4351 || (c >= 8192 && c <= 8205) || (c >= 8208 && c <= 8223) || (c >= 8242 && c <= 8247) ? 1 : 2;
    }
  }
  return n;
}

/** 2文字ずつの重なりで見る似ている度合い（0〜1） */
export function similarity(a, b) {
  const grams = s => {
    const t = s.replace(URL_RE, '').replace(TAG_RE, '').replace(/\s/g, '');
    return new Set(Array.from({ length: Math.max(0, t.length - 1) }, (_, i) => t.slice(i, i + 2)));
  };
  const A = grams(a), B = grams(b);
  if (!A.size || !B.size) return 0;
  const both = [...A].filter(x => B.has(x)).length;
  return both / (A.size + B.size - both);
}

export const jstDate = ms => new Date(ms + JST).toISOString().slice(0, 10);

/** これから先の枠を、早い順に返す */
export function nextSlots(now, cfg) {
  const out = [];
  for (let d = 0; d <= cfg.lookaheadDays; d++) {
    const day = jstDate(now + d * DAY);
    for (const time of cfg.slots) {
      const at = Date.parse(`${day}T${time}:00+09:00`);
      if (at >= now + cfg.leadMinutes * 60e3 && at <= now + cfg.lookaheadDays * DAY) out.push({ key: `${day} ${time}`, day, at });
    }
  }
  return out;
}

/** 予約ずみ・投稿ずみのどれとも4時間以上あいているか */
export const isFree = (at, times, cfg) => times.every(t => Math.abs(at - t) >= cfg.minGapMinutes * 60e3);

/** 次に出す投稿。only（日付の指定）が今日のものを先に出し、日付が違うものは出さない。 */
export function pickNext(posts, log, day) {
  const used = new Set([...log.posts.map(p => p.id), ...log.failed.map(f => f.id)]);
  const left = posts.filter(p => !used.has(p.id));
  return left.find(p => p.only === day) || left.find(p => !p.only) || null;
}

export const stockLeft = (posts, log) => {
  const used = new Set([...log.posts.map(p => p.id), ...log.failed.map(f => f.id)]);
  return posts.filter(p => !used.has(p.id) && !p.only).length;
};

/** 投稿ストックが決まりを守っているか。だめな点を文の配列で返す。 */
export function check(posts, cfg, root) {
  const bad = [];
  const seen = new Set();
  posts.forEach((p, i) => {
    const no = msg => bad.push(`${p.id || `${i + 1}本目`}: ${msg}`);
    if (!p.id || seen.has(p.id)) no('id がないか、重なっている');
    seen.add(p.id);
    if (!['new', 'fan'].includes(p.audience)) no('audience は new か fan');
    if (!PATTERNS.includes(p.pattern)) no(`pattern「${p.pattern}」は型の一覧にない`);
    if (!Array.isArray(p.hooks) || new Set(p.hooks).size !== 5) no('フックは違うものを5つ書く');
    else if (!Number.isInteger(p.pick) || !p.hooks[p.pick]) no('pick は 0〜4');
    else if (!p.text.startsWith(p.hooks[p.pick])) no('本文が、選んだフックで始まっていない');
    if (!p.why) no('フックを選んだ理由（why）がない');
    const w = weight(p.text || '');
    if (!w || w > 280) no(`文字数が ${w}/280`);
    if (/[@＠]/.test(p.text)) no('ほかの人への @ は入れない');
    const tags = (p.text.match(TAG_RE) || []).length;
    if (tags > cfg.rules.maxHashtags) no(`ハッシュタグが${tags}個`);
    if (p.only && !/^\d{4}-\d\d-\d\d$/.test(p.only)) no('only は 2027-01-01 の形');
    if (p.poll) no('投票は Buffer から出せないので、本文に選択肢を書く');
    if (p.media) {
      const f = path.resolve(root, p.media);
      if (!f.startsWith(path.resolve(root) + path.sep) || !fs.existsSync(f)) no(`${p.media} がない`);
      else if (!/\.(mp4|jpe?g|png)$/i.test(p.media)) no('付けられるのは mp4・jpg・png');
      if (posts.slice(Math.max(0, i - cfg.rules.mediaReuseGap), i).some(q => q.media === p.media)) no(`${p.media} の使い回しが近すぎる`);
    }
    if (p.qt && weight(p.qt) > 250) no('引用用のひとことが長い');
    for (const q of posts.slice(0, i)) if (similarity(p.text, q.text) > 0.5) no(`${q.id} とほぼ同じ文`);
  });
  for (let s = 0; s < posts.length; s += 35) {
    const week = posts.slice(s, s + 35);
    const share = week.filter(p => p.audience === 'new').length / week.length;
    if (share < cfg.rules.newShare) bad.push(`${s + 1}本目からの週: 新規向けが${Math.round(share * 100)}%しかない`);
    const urls = week.filter(p => hasUrl(p.text)).length;
    if (urls > cfg.rules.maxUrlPostsPer35) bad.push(`${s + 1}本目からの週: リンク付きが${urls}本（${cfg.rules.maxUrlPostsPer35}本まで）`);
  }
  return bad;
}

/** 引用ポストの候補ページ（Markdown）。リンクを押すとXの投稿画面が開く。 */
export function qtPage(log, extra) {
  const one = q => `- [引用する](https://x.com/intent/post?text=${encodeURIComponent(q.text)}&url=${encodeURIComponent(q.link)})　${q.text.replace(/\n/g, ' ')}\n  （元の投稿：${q.of}）`;
  const recent = log.posts.filter(p => p.qt && p.link).slice(-6).reverse().map(p => ({ link: p.link, text: p.qt, of: p.text.split('\n')[0] }));
  return ['# 今日の引用ポスト', '', '1日2回、下から選んで押してください。Xの投稿画面が開くので、そのまま投稿できます。', '',
    '## 新しい投稿から', '', recent.map(one).join('\n') || 'まだありません。', '',
    '## 伸びた投稿をもう一度', '', (extra || []).map(one).join('\n') || '数字が集まると、ここに出ます。', ''].join('\n');
}
