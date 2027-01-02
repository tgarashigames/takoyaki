// とうがらしGAMES の X（@tgarashigames）自動運用。GitHub Actions から動く。
//   node bot.mjs fill     queue.json の次の投稿を、Buffer（無料）の予約に入れる
//   node bot.mjs metrics  投稿の数字を Buffer から集める
//   node bot.mjs check    queue.json が決まりを守っているか確かめる（通信しない）
//   node bot.mjs verify   鍵とXのつながりを確かめる（予約しない）
// Xへの投稿は、予約の時刻に Buffer がする。無料プランで予約しておけるのは10本までなので、1日に何度か足す。
// 記録は x-log ブランチの log.json。main は変えない。運用の決まりは playbook.md。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as L from './lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const env = process.env;
const API = env.BUFFER_API_BASE || 'https://api.buffer.com';
const UPLOAD = env.BUFFER_UPLOAD_BASE || 'https://uploads.buffer.com';
const GH = env.GITHUB_API_URL || 'https://api.github.com';
const BRANCH = 'x-log';
const KEY = env.BUFFER_API_KEY;
const now = () => (env.X_NOW ? Date.parse(env.X_NOW) : Date.now());
const readJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const cfg = readJson(env.X_CONFIG || path.join(HERE, 'config.json'));
const queue = readJson(env.X_QUEUE || path.join(HERE, 'queue.json'));
const wait = ms => new Promise(r => setTimeout(r, env.X_NOW ? 0 : ms));
const say = m => {
  console.log(m);
  if (env.GITHUB_STEP_SUMMARY) fs.appendFileSync(env.GITHUB_STEP_SUMMARY, m + '\n\n');
};

// ---- Buffer ----
class Refused extends Error {} // 文や素材が断られた（鍵や回数の問題ではない）

async function call(url, body, headers = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(90e3),
  });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { raw: text.slice(0, 300) }; }
  if (res.status === 401) throw new Error('Buffer の鍵が違います。作り直して、GitHub の Secrets の BUFFER_API_KEY を入れ替えてください');
  if (res.status === 429) throw new Error('Buffer の回数の上限です。次の回にやり直します');
  if (res.status === 422) throw new Refused(`Buffer が素材を受け取れませんでした: ${JSON.stringify(data).slice(0, 300)}`);
  if (!res.ok) throw new Error(`Buffer の返事がおかしいです（HTTP ${res.status}）: ${JSON.stringify(data).slice(0, 300)}`);
  return data;
}

/** GraphQL の値の書き方にする。型の名前を書かずに済むよう、変数は使わない。e() は enum。 */
const e = name => ({ enum: name });
function lit(v) {
  if (v?.enum) return v.enum;
  if (Array.isArray(v)) return `[${v.map(lit).join(', ')}]`;
  if (v && typeof v === 'object') return `{ ${Object.entries(v).map(([k, x]) => `${k}: ${lit(x)}`).join(', ')} }`;
  return JSON.stringify(v);
}

async function gql(query) {
  const r = await call(API, { query });
  if (r.errors?.length) {
    const err = r.errors[0];
    const hint = { UNAUTHORIZED: 'Buffer の鍵が違います', FORBIDDEN: 'Buffer の鍵に権限が足りません。権限を全部付けて作り直してください' }[err.extensions?.code] || 'Buffer に断られました';
    throw new Error(`${hint}: ${err.message}`);
  }
  return r.data;
}

/** Buffer につないだ @tgarashigames を探す */
async function findChannel() {
  const { account } = await gql('query { account { organizations { id name } } }');
  const seen = [];
  for (const org of account.organizations) {
    const { channels } = await gql(`query { channels(input: ${lit({ organizationId: org.id })}) { id name service isDisconnected isQueuePaused } }`);
    for (const c of channels) {
      seen.push(`${c.service}:${c.name}`);
      if (!['twitter', 'x'].includes(c.service) || c.name.replace(/^@/, '').toLowerCase() !== cfg.account) continue;
      if (c.isDisconnected) throw new Error('Buffer と X のつながりが切れています。Buffer でつなぎ直してください');
      if (c.isQueuePaused) throw new Error('Buffer の予約が一時停止になっています');
      return { id: c.id, org: org.id };
    }
  }
  throw new Error(`Buffer に X の @${cfg.account} が見つかりません（あるもの: ${seen.join('、') || 'なし'}）`);
}

async function listPosts(ch, status, { pages = 1, metrics = false } = {}) {
  const out = [];
  let after = null;
  for (let n = 0; n < pages; n++) {
    const input = { organizationId: ch.org, sort: [{ field: e('dueAt'), direction: e(status === 'scheduled' ? 'asc' : 'desc') }], filter: { status: [e(status)], channelIds: [ch.id] } };
    const { posts } = await gql(`query { posts(first: 50, ${after ? `after: ${lit(after)}, ` : ''}input: ${lit(input)}) {
      edges { node { id text dueAt sentAt externalLink ${metrics ? 'metrics { type value }' : ''} } }
      pageInfo { endCursor hasNextPage } } }`);
    out.push(...posts.edges.map(x => x.node));
    if (!posts.pageInfo.hasNextPage) break;
    after = posts.pageInfo.endCursor;
  }
  return out;
}

/** 公開中のサイトにある動画・画像を Buffer に渡して、使えるようになるまで待つ */
async function asset(ch, file) {
  const a = await call(`${UPLOAD}/uploads/url`, { url: new URL(file, cfg.mediaBase).href, metadata: { filename: path.basename(file), organizationId: ch.org } }, { Prefer: 'wait=60' });
  let { status } = a;
  for (let n = 0, ms = 5000; status !== 'ready'; n++, ms = Math.min(ms * 2, 60e3)) {
    if (status === 'failed') throw new Refused(`${file} を Buffer が処理できませんでした`);
    if (n > 6) throw new Error(`${file} の処理が終わりません。次の回にやり直します`);
    await wait(ms);
    const { assets } = await gql(`query { assets(input: ${lit({ organizationId: ch.org, ids: [a.id] })}) { edges { node { id status } } } }`);
    status = assets.edges.find(x => x.node.id === a.id)?.node.status;
  }
  return { [/\.mp4$/i.test(file) ? 'video' : 'image']: { id: a.id } };
}

/** quote があれば、その番号の自分の投稿を引用する */
async function schedule(ch, item, at, quote) {
  const input = {
    channelId: ch.id, text: item.text, schedulingType: e('automatic'), mode: e('customScheduled'), dueAt: new Date(at).toISOString(),
    ...(quote ? { metadata: { twitter: { retweet: { id: quote } } } } : {}),
    ...(item.media ? { assets: [await asset(ch, item.media)] } : {}),
  };
  const { createPost: r } = await gql(`mutation { createPost(input: ${lit(input)}) {
    __typename ... on PostActionSuccess { post { id } } ... on MutationError { message } } }`);
  if (r.post) return r.post.id;
  if (r.__typename === 'LimitReachedError') throw new Error(`Buffer の予約がいっぱいです: ${r.message}`);
  throw new Refused(`Buffer に断られました: ${r.message}`);
}

// ---- 記録（x-log ブランチ） ----
async function gh(method, url, json) {
  const res = await fetch(`${GH}/repos/${env.GITHUB_REPOSITORY}${url}`, {
    method,
    headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
    body: json && JSON.stringify(json),
    signal: AbortSignal.timeout(30e3),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${method} ${url}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res.json();
}
const files = {};
async function readFile(name) {
  const f = await gh('GET', `/contents/${name}?ref=${BRANCH}`);
  if (!f) return null;
  files[name] = { sha: f.sha, text: Buffer.from(f.content, 'base64').toString('utf8') };
  return files[name].text;
}
async function writeFile(name, text, message) {
  if (files[name]?.text === text) return;
  const r = await gh('PUT', `/contents/${name}`, { branch: BRANCH, message, content: Buffer.from(text).toString('base64'), sha: files[name]?.sha });
  if (!r) throw new Error(`${name} を ${BRANCH} に書けませんでした`);
  files[name] = { sha: r.content.sha, text };
}
async function loadLog() {
  if (!(await gh('GET', `/git/ref/heads/${BRANCH}`))) {
    const head = await gh('GET', '/git/ref/heads/main');
    if (!head || !(await gh('POST', '/git/refs', { ref: `refs/heads/${BRANCH}`, sha: head.object.sha }))) throw new Error(`${BRANCH} ブランチを作れませんでした`);
  }
  const t = await readFile('log.json');
  return t ? JSON.parse(t) : { pending: null, posts: [], failed: [], tries: {}, metrics: [] };
}
const saveLog = (log, msg) => writeFile('log.json', JSON.stringify(log, null, 1) + '\n', msg);
async function saveSchedule(log, scheduled) {
  await readFile('yotei.md');
  await writeFile('yotei.md', L.schedulePage(queue.posts, log, scheduled, now(), cfg, queue.asks), 'これから出る投稿の一覧を新しくする');
}

const record = (item, bufferId, slot, at) => ({
  id: item.id, bufferId, slot, at: new Date(at).toISOString(), link: null, text: item.text, pattern: item.pattern, audience: item.audience,
  game: item.game || null, media: item.media || null, hook: item.hooks[item.pick], qt: item.qt || null,
});

/** 投稿が出たものに、Xでのリンクを付ける */
function addLinks(log, sent) {
  const by = new Map(sent.map(p => [p.id, p]));
  for (const p of [...log.posts, ...log.quotes]) p.link ||= by.get(p.bufferId)?.externalLink || null;
}

/** Buffer で文を差し替えた予約を、記録に合わせる。ストックの別の1本に替えたときは、その1本を出したことにする */
function followEdits(log, live) {
  const by = new Map(live.map(p => [p.id, p]));
  for (const [i, p] of log.posts.entries()) {
    const text = by.get(p.bufferId)?.text;
    if (!text || text === p.text) continue;
    const item = queue.posts.find(q => q.text === text && !log.posts.some(o => o.id === q.id));
    log.posts[i] = item ? { ...record(item, p.bufferId, p.slot, p.at), link: p.link } : { ...p, text };
  }
  for (const q of log.quotes) {
    const text = by.get(q.bufferId)?.text;
    if (!text || text === q.text) continue;
    q.text = text;
    // 紹介を、自分の投稿の引用に替えたとき
    const src = L.quotable(queue.posts, log).find(p => p.qt === text && !log.quotes.some(o => o.of === p.id));
    if (src) Object.assign(q, { of: src.id, kind: 'quote', media: null, ofText: src.text });
  }
}

/** 自分の投稿の引用と、ゲーム紹介の予約を入れて、入れた本数を返す。だめでも、ふだんの予約は止めない */
async function fillQuotes(ch, log, times, room, added, errors) {
  const taken = new Set(log.quotes.map(q => q.slot));
  let n = 0;
  for (const slot of L.quoteSlots(now(), cfg)) {
    if (n >= room || slot.at > now() + cfg.quote.aheadHours * 3600e3) break;
    if (taken.has(slot.key) || !L.isFree(slot.at, times, { minGapMinutes: cfg.quote.gapMinutes })) continue;
    const x = L.pickExtra(slot, queue.posts, queue.asks || [], L.quotable(queue.posts, log), log, cfg);
    if (!x) continue;
    const target = x.src?.link.match(/status\/(\d+)/)?.[1];
    if (x.src && !target) continue;
    const id = `qt:${x.of}`;
    const quote = { of: x.of, kind: x.kind, slot: slot.key, at: new Date(slot.at).toISOString(), link: null, text: x.text, media: x.media || null, ofText: x.src?.text || '' };
    log.pending = { id, slot: slot.key, at: quote.at, quote };
    await saveLog(log, `これから予約: ${id}`);
    try {
      log.quotes.push({ ...quote, bufferId: await schedule(ch, quote, slot.at, target) });
      n++;
      added.push(`${slot.key}　${x.kind === 'ask' ? 'ゲーム紹介' : '引用'}：${x.text.split('\n')[0]}`);
    } catch (e) {
      if (!(e instanceof Refused)) throw e;
      log.tries[id] = (log.tries[id] || 0) + 1;
      if (log.tries[id] >= 2) log.failed.push({ id, at: new Date(now()).toISOString(), error: e.message });
      errors.push(`${id}: ${e.message}`);
    }
    log.pending = null;
    await saveLog(log, `引用と紹介の予約: ${id}`);
    if (errors.length) break;
  }
  return n;
}

async function fill() {
  if (!cfg.enabled) return say('config.json の enabled が false なので、新しい予約は入れません。');
  const t = now();
  const ch = await findChannel();
  const log = await loadLog();
  log.quotes ||= [];
  const scheduled = await listPosts(ch, 'scheduled');
  const sent = await listPosts(ch, 'sent');
  addLinks(log, sent);
  followEdits(log, [...scheduled, ...sent]);

  // 前の回が「予約したのに記録できなかった」ときは、同じ時刻と文の予約を探して記録する
  if (log.pending) {
    const { id, slot, at, quote } = log.pending;
    const item = quote || queue.posts.find(p => p.id === id);
    const known = new Set([...log.posts, ...log.quotes].map(p => p.bufferId));
    const hit = [...scheduled, ...sent].find(p => !known.has(p.id) && p.text === item?.text && Date.parse(p.dueAt) === Date.parse(at));
    if (hit && quote) log.quotes.push({ ...quote, bufferId: hit.id });
    else if (hit) log.posts.push(record(item, hit.id, slot, at));
    log.pending = null;
  }

  const quoteIds = new Set(log.quotes.map(q => q.bufferId)); // 引用は、4時間の間隔に数えない
  const times = [...scheduled, ...sent].filter(p => !quoteIds.has(p.id)).map(p => Date.parse(p.sentAt || p.dueAt)).filter(Boolean);
  const taken = new Set(log.posts.map(p => p.slot)); // Buffer で本人が消した枠は、埋め直さない
  let room = cfg.maxQueued - scheduled.length;
  const added = [];
  const errors = [];
  room -= await fillQuotes(ch, log, times, room, added, errors);
  // introOnly のあいだは、ゲーム紹介だけを予約する。つぶやきと引用は本人が手で出す
  for (const slot of cfg.introOnly ? [] : L.nextSlots(t, cfg)) {
    if (room <= 0) break;
    if (taken.has(slot.key) || !L.isFree(slot.at, times, cfg)) continue;
    const item = L.pickNext(queue.posts, log, slot, queue.asks || [], cfg);
    if (!item) { errors.push('出せる投稿がなくなりました。ゲームの紹介でない投稿を queue.json に足してください'); break; }
    log.pending = { id: item.id, slot: slot.key, at: new Date(slot.at).toISOString() };
    await saveLog(log, `これから予約: ${item.id}`);
    try {
      log.posts.push(record(item, await schedule(ch, item, slot.at), slot.key, slot.at));
      log.pending = null;
      times.push(slot.at);
      room--;
      added.push(`${slot.key}　${item.hooks[item.pick]}`);
      await saveLog(log, `予約した: ${item.id}`);
    } catch (e) {
      if (!(e instanceof Refused)) throw e;
      // 2回断られたら、その1本をあきらめて次へ進む
      log.pending = null;
      log.tries[item.id] = (log.tries[item.id] || 0) + 1;
      if (log.tries[item.id] >= 2) log.failed.push({ id: item.id, at: new Date(t).toISOString(), error: e.message });
      errors.push(`${item.id}: ${e.message}`);
      await saveLog(log, `予約できなかった: ${item.id}`);
      break;
    }
  }
  await saveLog(log, '記録を新しくする');
  await saveSchedule(log, await listPosts(ch, 'scheduled'));
  say(added.length ? `${added.length}本を予約しました。\n\n${added.map(a => `- ${a}`).join('\n')}` : '新しい予約はありません。');
  const asked = new Set(log.quotes.map(q => q.of));
  say(`残りのストック: ${L.stockLeft(queue.posts, log)}本、ゲーム紹介: ${(queue.asks || []).filter(a => !asked.has(a.id)).length}本`);
  if (errors.length) throw new Error(errors.join('\n'));
}

async function metrics() {
  const ch = await findChannel();
  const log = await loadLog();
  log.quotes ||= [];
  const sent = await listPosts(ch, 'sent', { pages: 4, metrics: true });
  addLinks(log, sent);
  const by = new Map([...log.posts, ...log.quotes.map(q => ({ ...q, id: `qt:${q.of}`, pattern: q.of === 'r-01' ? 'レビュー募集' : q.kind === 'ask' ? 'ゲーム紹介' : '引用' }))].map(p => [p.bufferId, p]));
  log.metrics = sent.map(p => ({
    id: by.get(p.id)?.id || null, pattern: by.get(p.id)?.pattern || null, at: p.sentAt || p.dueAt, link: p.externalLink, text: p.text,
    ...Object.fromEntries((p.metrics || []).map(m => [m.type, m.value])),
  }));
  log.metricsAt = new Date(now()).toISOString();
  await saveLog(log, '数字を集めた');
  const top = [...log.metrics].sort((a, b) => (b.reactions || 0) - (a.reactions || 0)).slice(0, 5);
  say(`${sent.length}本の数字を集めました。\n\n${top.map(m => `- いいね${m.reactions ?? '?'}、リポスト${m.reposts ?? '?'}：${m.text.split('\n')[0]}`).join('\n')}`);
}

async function main(cmd) {
  if (cmd === 'check') {
    const bad = L.check(queue.posts, cfg, ROOT, queue.asks);
    if (bad.length) throw new Error('投稿ストックに直すところがあります\n' + bad.join('\n'));
    return say(`投稿ストック ${queue.posts.length}本と、ゲーム紹介 ${queue.asks?.length || 0}本、問題ありません。`);
  }
  if (!['fill', 'metrics', 'verify'].includes(cmd)) throw new Error('使い方: node bot.mjs fill|metrics|check|verify');
  if (!KEY) {
    if (cmd === 'verify') throw new Error('GitHub の Secrets に BUFFER_API_KEY がありません');
    return say('Buffer の鍵がまだ入っていないので、何もしません（playbook.md の「はじめかた」）。');
  }
  if (cmd === 'fill') return fill();
  if (cmd === 'metrics') return metrics();
  const ch = await findChannel();
  const n = (await listPosts(ch, 'scheduled')).length;
  await listPosts(ch, 'sent', { metrics: true }); // 数字も読めるか
  return say(`鍵は正しく、Buffer の @${cfg.account} につながりました。いまの予約は${n}本です。新しい予約はしていません。`);
}

main(process.argv[2]).catch(e => {
  console.error(e.message);
  if (env.GITHUB_ACTIONS) console.log(`::error::${e.message.replace(/\n/g, '%0A')}`);
  process.exitCode = 1;
});
