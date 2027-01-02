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

/** その日に、ゲームの紹介をもう1本出してよいか。紹介に数えるのは、game が付いた投稿、asks の文、ゲームの投稿の引用。only でその日に決めてある紹介の分は、先に空けておく */
export function introOk(day, only, posts, asks, log, cfg) {
  const max = cfg.maxIntrosPerDay ?? Infinity;
  const quotes = log.quotes || [];
  const used = new Set([...log.posts.map(p => p.id), ...quotes.map(q => q.of), ...log.failed.map(f => f.id.replace(/^qt:/, ''))]);
  const games = new Set(log.posts.filter(p => p.game).map(p => p.id));
  const done = log.posts.filter(p => p.game && p.slot?.startsWith(day)).length
    + quotes.filter(q => q.slot?.startsWith(day) && (q.kind === 'ask' || games.has(q.of))).length;
  if (only?.startsWith(day)) return done < max;
  const held = [...posts.filter(p => p.game), ...asks].filter(p => p.only?.startsWith(day) && !used.has(p.id)).length;
  return done + held < max;
}

/** 作ったものを見せて、貼って、教えて、と呼びかける文か（「誰も教えてくれない」は入れない） */
export const isCall = t => /見せて(?!る|た|も)|貼って|置いて(って|いって)|宣伝して|教えて(?!く|る|も)/.test(t);
/** 読んだ人への問いかけで終わる行がある文か。呼びかけも含む */
export const isQuestion = t => isCall(t) || /(？|\?|ですか|ますか|てんの|なの|いいの)$/m.test(t);

/** 呼びかけと問いかけが続かないか。ほかの同じ型の投稿（予約ずみも含む）から、決めた時間だけ離す */
export function talkOk(p, at, log, cfg) {
  const near = (test, hours) => hours && test(p.text) && log.posts.some(o => test(o.text || '') && Math.abs(new Date(o.at) - at) < hours * 3600e3);
  return !near(isCall, cfg.rules?.callGapHours) && !near(isQuestion, cfg.rules?.questionGapHours);
}

/** 次に出す投稿。日付と時刻まで指定した投稿は、本人が決めた順番なので、呼びかけの間隔では飛ばさない。only（日付か、日付と時刻の指定）が合うものを先に出し、合わないものは出さない。ゲームの紹介は、1日の本数を超えたら飛ばす。 */
export function pickNext(posts, log, slot, asks, cfg) {
  const used = new Set([...log.posts.map(p => p.id), ...log.failed.map(f => f.id)]);
  const left = posts.filter(p => !used.has(p.id) && (!p.game || introOk(slot.day, p.only, posts, asks, log, cfg)) && (p.only === slot.key || talkOk(p, slot.at, log, cfg)));
  return left.find(p => p.only === slot.key) || left.find(p => p.only === slot.day) || left.find(p => !p.only) || null;
}

export const stockLeft = (posts, log) => {
  const used = new Set([...log.posts.map(p => p.id), ...log.failed.map(f => f.id)]);
  return posts.filter(p => !used.has(p.id) && !p.only).length;
};

/** 引用（quote）とゲーム紹介（ask）の枠を、早い順に返す */
export const quoteSlots = (now, cfg, days = cfg.lookaheadDays) => ['quote', 'ask']
  .flatMap(kind => (cfg[kind] ? nextSlots(now, { ...cfg, slots: cfg[kind].slots, lookaheadDays: days })
    .filter(s => s.day >= cfg[kind].from).map(s => ({ ...s, kind })) : []))
  .sort((a, b) => a.at - b.at);

/** その枠に出すもの。ask は紹介の文を上から順に、quote は自分の投稿へのひとことを返す。日付と時刻を指定した紹介（only が 2027-01-01 13:00 の形）は、引用の枠でも先に出す。紹介がない日は、紹介の枠でも引用を出す。src は引用する投稿（なければ、ふつうの投稿） */
export function pickExtra(slot, posts, asks, sent, log, cfg) {
  const used = new Set([...(log.quotes || []).map(q => q.of), ...log.failed.map(f => f.id)]);
  const ready = asks.filter(a => !used.has(a.id) && !used.has(`qt:${a.id}`) && (!a.only || a.only === slot.day || a.only === slot.key) && introOk(slot.day, a.only, posts, asks, log, cfg))
    .map(a => ({ kind: 'ask', of: a.id, text: a.text, media: a.media, only: a.only, wants: a.quote, src: a.quote ? sent.find(p => p.id === a.quote && p.link && p.at < slot.at - 20 * 3600e3) : null }))
    .filter(a => !a.wants || a.src);
  const timed = ready.find(a => a.only === slot.key);
  if (timed) return timed;
  const intro = slot.kind === 'ask' && (ready.find(a => a.only) || ready[0]);
  if (intro) return intro;
  if (cfg.introOnly) return null;
  const src = pickQuote(introOk(slot.day, null, posts, asks, log, cfg) ? sent : sent.filter(p => !p.game), log, slot.at, cfg);
  return src && { kind: 'quote', of: src.id, text: src.qt, src };
}

/** 次に引用する自分の投稿。qt（ひとこと）があり、出してから minAgeHours〜maxAgeDays で、まだ引用していないものを古い順に選ぶ */
export function pickQuote(sent, log, at, cfg) {
  const used = new Set([...(log.quotes || []).map(q => q.of), ...log.failed.map(f => f.id)]);
  return sent.filter(p => p.qt && p.link && !used.has(p.id) && !used.has(`qt:${p.id}`)
    && at - p.at >= cfg.quote.minAgeHours * 3600e3 && at - p.at <= cfg.quote.maxAgeDays * DAY)
    .sort((a, b) => a.at - b.at)[0] || null;
}

/** 6秒くらいの動画か。ゲームの紹介には必ず付ける（本人が 2026-12-30 に決めた） */
export const isVideo = file => /\.mp4$/i.test(file || '');

/** 記録の投稿に、いまのストックのひとことを合わせる。ひとことは、投稿が出たあとからでも足せる。動画のないゲームの投稿は引用しない */
export function quotable(posts, log) {
  const by = new Map(posts.map(p => [p.id, p]));
  return log.posts.map(p => ({ id: p.id, at: Date.parse(p.at), link: p.link, text: p.text, game: p.game, qt: p.game && !isVideo(p.media) ? null : by.has(p.id) ? by.get(p.id).qt : p.qt }));
}

/** これから出る投稿の一覧（Markdown）。前半は Buffer にある予約、後半はストックを順に当てはめた見込み。 */
export function schedulePage(posts, log, scheduled, now, cfg, asks = []) {
  const names = new Map(log.posts.map(p => [p.bufferId, p]));
  const quotes = new Map((log.quotes || []).map(q => [q.bufferId, q]));
  const first = t => t.split('\n')[0];
  const rows = scheduled.filter(p => p.dueAt).map(p => ({
    at: Date.parse(p.dueAt), text: p.text, media: (names.get(p.id) || quotes.get(p.id))?.media, booked: true, ask: quotes.get(p.id)?.kind === 'ask', quoted: quotes.has(p.id) ? first(quotes.get(p.id).ofText) : null,
  }));
  const times = rows.filter(r => r.quoted === null).map(r => r.at);
  const taken = new Set(log.posts.map(p => p.slot));
  const plan = { posts: [...log.posts], quotes: [...(log.quotes || [])], failed: log.failed };
  const later = [];
  for (const slot of cfg.introOnly ? [] : nextSlots(now, { ...cfg, lookaheadDays: 60 })) {
    if (taken.has(slot.key) || !isFree(slot.at, times, cfg)) continue;
    const item = pickNext(posts, plan, slot, asks, cfg);
    if (!item) break;
    plan.posts.push({ ...item, slot: slot.key, at: slot.at });
    times.push(slot.at);
    rows.push({ at: slot.at, text: item.text, media: item.media, quoted: null });
    later.push({ id: item.id, at: slot.at, link: '予定', text: item.text, game: item.game, qt: item.game && !isVideo(item.media) ? null : item.qt });
  }
  const last = cfg.introOnly ? Infinity : Math.max(0, ...rows.map(r => r.at));
  const booked = new Set(plan.quotes.map(q => q.slot));
  const sources = [...quotable(posts, log).map(p => ({ ...p, link: p.link || '予定' })), ...later];
  for (const slot of quoteSlots(now, cfg, 60)) {
    if (slot.at > last) break;
    if (booked.has(slot.key) || !isFree(slot.at, times, { minGapMinutes: cfg.quote.gapMinutes })) continue;
    const x = pickExtra(slot, posts, asks, sources, plan, cfg);
    if (!x) continue;
    plan.quotes.push({ of: x.of, kind: x.kind, slot: slot.key });
    rows.push({ at: slot.at, text: x.text, media: x.media, ask: x.kind === 'ask', quoted: first(x.src?.text || '') });
  }
  rows.sort((a, b) => a.at - b.at);
  const out = ['# これから出る投稿', '', '何もしなければ、このまま出ます。変えたいものは「26日の19時のやつ、変えて」のように、プロジェクトのスレッドに書いてください。', ''];
  let day = '';
  for (const r of rows) {
    const t = new Date(r.at + JST);
    const d = `${t.getUTCMonth() + 1}月${t.getUTCDate()}日（${'日月火水木金土'[t.getUTCDay()]}）`;
    if (d !== day) out.push(`## ${day = d}`, '');
    const min = t.getUTCMinutes();
    out.push(`**${t.getUTCHours()}時${min ? `${min}分` : ''}**${r.booked ? '　予約ずみ' : ''}${r.media ? (/\.mp4$/i.test(r.media) ? '　動画つき' : '　画像つき') : ''}${r.ask ? '　ゲーム紹介' : ''}${r.quoted ? `　自分の投稿「${r.quoted}」を引用` : ''}`, '', ...r.text.split('\n').map(l => (l ? `> ${l}  ` : '>')), '');
  }
  return out.join('\n');
}

/** 投稿ストックが決まりを守っているか。だめな点を文の配列で返す。 */
export function check(posts, cfg, root, asks = []) {
  const bad = [];
  const seen = new Set();
  asks.forEach((a, i) => {
    const no = msg => bad.push(`紹介 ${a.id || i + 1}: ${msg}`);
    if (!a.id || seen.has(a.id)) no('id がないか、重なっている');
    seen.add(a.id);
    const w = weight(a.text || '');
    if (!w || w > 280) no(`文字数が ${w}/280`);
    if (/[@＠]/.test(a.text)) no('ほかの人への @ は入れない');
    if (/レビュー|ダメ出し/.test(a.text)) no('レビュー募集はしない（本人が 2026-12-25 にやめると決めた）');
    if (/広告.{0,8}(押し|クリック|タップ)/.test(a.text)) no('広告を押すお願いは書かない');
    if ((a.text.match(TAG_RE) || []).length > cfg.rules.maxHashtags) no('ハッシュタグが多い');
    if (a.only && !/^\d{4}-\d\d-\d\d( \d\d:\d\d)?$/.test(a.only)) no('only は 2027-01-01 か 2027-01-01 13:00 の形');
    if (a.only?.includes(' ') && ![...(cfg.quote?.slots || []), ...(cfg.ask?.slots || [])].includes(a.only.slice(11))) no('only の時刻が、引用と紹介の枠にない');
    if (a.only && asks.slice(0, i).some(b => b.only === a.only)) no(`${a.only} の紹介が、もう1本ある`);
    if (a.media && (!/^img\/.+\.(mp4|jpe?g|png)$/i.test(a.media) || !fs.existsSync(path.resolve(root, a.media)))) no(`${a.media} がないか、付けられない形`);
    if (!isVideo(a.media)) no('ゲームの紹介には、6秒くらいの動画（mp4）を付ける');
    if (a.media && a.quote) no('引用に画像や動画は付けない');
    if (a.quote && !posts.some(p => p.id === a.quote)) no(`引用する ${a.quote} がストックにない`);
    for (const b of asks.slice(0, i)) if (similarity(a.text, b.text) > 0.5) no(`${b.id} とほぼ同じ文`);
  });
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
    if (p.only && !/^\d{4}-\d\d-\d\d( \d\d:\d\d)?$/.test(p.only)) no('only は 2027-01-01 か 2027-01-01 07:00 の形');
    if (p.only?.includes(' ') && !cfg.slots.includes(p.only.slice(11))) no('only の時刻が、投稿の枠にない');
    if (p.game && !isVideo(p.media)) no('ゲームの紹介には、6秒くらいの動画（mp4）を付ける');
    if (p.poll) no('投票は Buffer から出せないので、本文に選択肢を書く');
    if (p.media) {
      const f = path.resolve(root, p.media);
      if (!f.startsWith(path.resolve(root) + path.sep) || !fs.existsSync(f)) no(`${p.media} がない`);
      else if (!/\.(mp4|jpe?g|png)$/i.test(p.media)) no('付けられるのは mp4・jpg・png');
      if (posts.slice(Math.max(0, i - cfg.rules.mediaReuseGap), i).some(q => q.media === p.media)) no(`${p.media} の使い回しが近すぎる`);
    }
    if (p.qt && weight(p.qt) > 280) no('引用のひとことが長い');
    if (p.qt && /[@＠]/.test(p.qt)) no('引用のひとことに、ほかの人への @ は入れない');
    for (const q of posts.slice(0, i)) if (similarity(p.text, q.text) > 0.5) no(`${q.id} とほぼ同じ文`);
  });
  const days = [...posts.filter(p => p.game), ...asks].map(p => p.only?.slice(0, 10)).filter(Boolean);
  for (const d of new Set(days)) if (days.filter(x => x === d).length > cfg.maxIntrosPerDay) bad.push(`${d}: ゲームの紹介は1日${cfg.maxIntrosPerDay}本まで`);
  for (let s = 0; s < posts.length; s += 35) {
    const week = posts.slice(s, s + 35);
    const share = week.filter(p => p.audience === 'new').length / week.length;
    if (share < cfg.rules.newShare) bad.push(`${s + 1}本目からの週: 新規向けが${Math.round(share * 100)}%しかない`);
    const urls = week.filter(p => hasUrl(p.text)).length;
    if (urls > cfg.rules.maxUrlPostsPer35) bad.push(`${s + 1}本目からの週: リンク付きが${urls}本（${cfg.rules.maxUrlPostsPer35}本まで）`);
  }
  return bad;
}
