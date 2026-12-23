// とうがらしGAMES の X（@tgarashigames）自動運用。GitHub Actions から動く。
//   node bot.mjs post     枠の時間なら、queue.json の次の1本を投稿する
//   node bot.mjs metrics  自分の投稿の数字を集める
//   node bot.mjs research ほかの人の伸びた投稿を探し、番号だけ残す
//   node bot.mjs check    queue.json が決まりを守っているか確かめる（通信しない）
//   node bot.mjs verify   鍵が正しいか確かめる（投稿しない）
// 記録は x-log ブランチの log.json。main は変えない。運用の決まりは playbook.md。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as L from './lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const env = process.env;
const API = env.X_API_BASE || 'https://api.x.com';
const GH = env.GITHUB_API_URL || 'https://api.github.com';
const BRANCH = 'x-log';
const now = () => (env.X_NOW ? Date.parse(env.X_NOW) : Date.now());
const readJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const cfg = readJson(env.X_CONFIG || path.join(HERE, 'config.json'));
const queue = readJson(env.X_QUEUE || path.join(HERE, 'queue.json'));
const keys = { apiKey: env.X_API_KEY, apiSecret: env.X_API_SECRET, token: env.X_ACCESS_TOKEN, tokenSecret: env.X_ACCESS_SECRET };
const say = m => {
  console.log(m);
  if (env.GITHUB_STEP_SUMMARY) fs.appendFileSync(env.GITHUB_STEP_SUMMARY, m + '\n\n');
};

class XError extends Error {
  constructor(status, body) {
    const hint = {
      401: '鍵が違うか、作り直されています。GitHub の Secrets を確かめてください',
      402: 'X API のクレジットが足りません。console.x.com で足してください',
      403: 'X に断られました（権限が Read and write でない、同じ文、など）',
      429: '回数の上限です。次の回にやり直します',
    }[status] || 'X から返事がおかしいです';
    super(`${hint}（HTTP ${status}）: ${JSON.stringify(body).slice(0, 400)}`);
    this.status = status;
  }
}

async function x(method, url, { json, form, headers = {} } = {}) {
  const full = API + url;
  const res = await fetch(full, {
    method,
    headers: { Authorization: L.oauthHeader(method, full, keys), ...(json ? { 'Content-Type': 'application/json' } : {}), ...headers },
    body: json ? JSON.stringify(json) : form,
    signal: AbortSignal.timeout(60e3),
  });
  const text = await res.text();
  let body;
  try { body = text ? JSON.parse(text) : {}; } catch { body = { raw: text }; }
  if (!res.ok) throw new XError(res.status, body);
  return body;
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
const shas = {};
async function readFile(name) {
  const f = await gh('GET', `/contents/${name}?ref=${BRANCH}`);
  if (!f) return null;
  shas[name] = f.sha;
  return Buffer.from(f.content, 'base64').toString('utf8');
}
async function writeFile(name, text, message) {
  const r = await gh('PUT', `/contents/${name}`, { branch: BRANCH, message, content: Buffer.from(text).toString('base64'), sha: shas[name] });
  if (!r) throw new Error(`${name} を ${BRANCH} に書けませんでした`);
  shas[name] = r.content.sha;
}
async function loadLog() {
  if (!(await gh('GET', `/git/ref/heads/${BRANCH}`))) {
    const head = await gh('GET', `/git/ref/heads/${env.X_BASE_BRANCH || 'main'}`);
    if (!head || !(await gh('POST', '/git/refs', { ref: `refs/heads/${BRANCH}`, sha: head.object.sha }))) throw new Error(`${BRANCH} ブランチを作れませんでした`);
  }
  const t = await readFile('log.json');
  return t ? JSON.parse(t) : { account: null, pending: null, posts: [], failed: [], costs: {}, metrics: [] };
}
const saveLog = (log, msg) => writeFile('log.json', JSON.stringify(log, null, 1) + '\n', msg);

// ---- X ----
const userId = () => keys.token.split('-')[0];

async function verify(log) {
  const me = await x('GET', '/2/users/me');
  L.addCost(log, now(), cfg.priceUsd.userRead);
  if (me.data.username.toLowerCase() !== cfg.account) throw new Error(`鍵が @${me.data.username} のものです。@${cfg.account} で作り直してください`);
  log.account = me.data.username;
}

/** 自分の投稿。引用・返信・リポストは「1日5本」と「4時間」に数えないので除く。 */
async function ownPosts(log, query) {
  const get = fields => x('GET', `/2/users/${userId()}/tweets?exclude=replies,retweets&${query}&${fields}`);
  const want = 'created_at,referenced_tweets';
  let r;
  try { r = await get(`post.fields=${want}`); } catch (e) {
    if (e.status !== 400) throw e;
    r = await get(`tweet.fields=${want}`);
  }
  const all = r.data || [];
  L.addCost(log, now(), all.length * cfg.priceUsd.read);
  return all.filter(p => !(p.referenced_tweets || p.referenced_posts || []).length);
}

async function upload(file) {
  const buf = fs.readFileSync(path.join(ROOT, file));
  const ext = path.extname(file).toLowerCase();
  const [type, category] = { '.mp4': ['video/mp4', 'tweet_video'], '.png': ['image/png', 'tweet_image'] }[ext] || ['image/jpeg', 'tweet_image'];
  const init = await x('POST', '/2/media/upload/initialize', { json: { media_type: type, media_category: category, total_bytes: buf.length } });
  const id = init.data.id;
  const size = 4 * 1024 * 1024;
  for (let i = 0; i * size < buf.length; i++) {
    const form = new FormData();
    form.append('segment_index', String(i));
    form.append('media', new Blob([buf.subarray(i * size, (i + 1) * size)], { type }), path.basename(file));
    await x('POST', `/2/media/upload/${id}/append`, { form });
  }
  let info = (await x('POST', `/2/media/upload/${id}/finalize`)).data.processing_info;
  for (let n = 0; info && info.state !== 'succeeded'; n++) {
    if (info.state === 'failed' || n > 40) throw new Error(`${file} を X が処理できませんでした: ${JSON.stringify(info)}`);
    await new Promise(r => setTimeout(r, Math.min(info.check_after_secs ?? 3, 15) * 1000));
    info = (await x('GET', `/2/media/upload?command=STATUS&media_id=${id}`)).data.processing_info;
  }
  return id;
}

const record = (item, postId, at, slot) => ({
  id: item.id, postId, at: new Date(at).toISOString(), slot, text: item.text, pattern: item.pattern, audience: item.audience,
  game: item.game || null, media: item.media || null, hook: item.hooks[item.pick], qt: item.qt || null,
});

async function finish(log, message) {
  await saveLog(log, message);
  await readFile('qt.md');
  await writeFile('qt.md', L.qtPage(log, queue.posts, queue.extraQt, cfg), '引用ポストの候補を新しくする');
}

async function post() {
  if (!cfg.enabled) return say('config.json の enabled が false なので止まっています。');
  if (Object.values(keys).some(k => !k)) return say('X の鍵がまだ入っていないので、何もしません（playbook.md の「はじめかた」）。');
  const t = now();
  const slot = L.currentSlot(t, cfg);
  if (!slot) return say('投稿の時間ではありません。');
  const log = await loadLog();
  if (log.posts.some(p => p.slot === slot.key)) return say(`${slot.key} の枠は投稿ずみです。`);
  if (!log.account) await verify(log);

  const own = await ownPosts(log, 'max_results=10');

  // 前の回が「投稿したのに記録できなかった」ときは、タイムラインから拾って記録する
  if (log.pending) {
    const known = new Set(log.posts.map(p => p.postId));
    const from = Date.parse(log.pending.at) - 5e3;
    const hit = own.find(p => !known.has(p.id) && Date.parse(p.created_at) >= from && Date.parse(p.created_at) < from + 10 * 60e3);
    const item = queue.posts.find(p => p.id === log.pending.id);
    const { slot: s } = log.pending;
    log.pending = null;
    if (hit && item) {
      log.posts.push(record(item, hit.id, Date.parse(hit.created_at), s));
      await finish(log, `記録もれを直す: ${item.id}`);
      return say(`${item.id} は前の回に投稿できていたので、記録だけ直しました。`);
    }
  }

  const wait = L.gate({ now: t, slot, own, log, cfg });
  if (wait) return say(`${slot.key}: ${wait}`);
  const item = L.pickNext(queue.posts, log, slot.day);
  if (!item) throw new Error('投稿ストックがなくなりました。queue.json に足してください');
  const price = L.hasUrl(item.text) ? cfg.priceUsd.postWithUrl : cfg.priceUsd.post;
  if (L.monthCost(log, t) + price > cfg.monthlyCapUsd) throw new Error(`今月の見積もりが上限の${cfg.monthlyCapUsd}ドルに届くので止めました`);

  try {
    const mediaId = item.media && (await upload(item.media));
    log.pending = { id: item.id, slot: slot.key, at: new Date(now()).toISOString() };
    await saveLog(log, `これから投稿: ${item.id}`);
    const r = await x('POST', '/2/tweets', {
      headers: { 'Idempotency-Key': `tgarashi-${item.id}` },
      json: {
        text: item.text,
        ...(mediaId ? { media: { media_ids: [mediaId] } } : {}),
        ...(item.poll ? { poll: { options: item.poll, duration_minutes: 1440 } } : {}),
      },
    });
    log.pending = null;
    L.addCost(log, t, price);
    log.posts.push(record(item, r.data.id, now(), slot.key));
    await finish(log, `投稿した: ${item.id}`);
    say(`投稿しました: https://x.com/${cfg.account}/status/${r.data.id}\n\n残りのストック ${L.stockLeft(queue.posts, log)}本、今月の見積もり ${L.monthCost(log, t)}ドル`);
  } catch (e) {
    // 文や素材が断られたときだけ、2回目でその1本をあきらめて次へ進む。鍵・残高・回数の問題では減らさない
    if (e.status === 400 || e.status === 403) {
      log.pending = null;
      log.tries = { ...log.tries, [item.id]: (log.tries?.[item.id] || 0) + 1 };
      if (log.tries[item.id] >= 2) log.failed.push({ id: item.id, at: new Date(t).toISOString(), error: e.message });
      await saveLog(log, `投稿できなかった: ${item.id}`);
    }
    throw e;
  }
}

async function metrics() {
  if (Object.values(keys).some(k => !k)) return say('X の鍵がまだ入っていないので、何もしません。');
  const log = await loadLog();
  const start = new Date(now() - 28 * 86400e3).toISOString().slice(0, 19) + 'Z';
  const get = (param, fields, token) => x('GET', `/2/users/${userId()}/tweets?exclude=retweets&max_results=100&start_time=${start}&${param}=${fields}${token ? `&pagination_token=${token}` : ''}`);
  // 新しい名前（post.fields）と前の名前、非公開の数字（プロフィールを見た数など）が取れるかは、順に試す
  const base = 'created_at,public_metrics,referenced_tweets';
  const tries = [['post.fields', `${base},non_public_metrics`], ['tweet.fields', `${base},non_public_metrics`], ['tweet.fields', base]];
  let page, used;
  for (const t of tries) {
    try { page = await get(...t); used = t; break; } catch (e) { if (![400, 403].includes(e.status) || t === tries.at(-1)) throw e; }
  }
  const rows = [];
  for (let n = 0; ; n++) {
    rows.push(...(page.data || []));
    if (!page.meta?.next_token || n >= 3) break;
    page = await get(...used, page.meta.next_token);
  }
  L.addCost(log, now(), rows.length * cfg.priceUsd.read);
  const by = new Map(log.posts.map(p => [p.postId, p]));
  log.metrics = rows.map(r => ({
    postId: r.id, at: r.created_at, id: by.get(r.id)?.id || null, pattern: by.get(r.id)?.pattern || null,
    kind: (r.referenced_tweets || []).map(q => q.type)[0] || 'post', text: r.text,
    ...r.public_metrics, ...r.non_public_metrics,
  }));
  log.metricsAt = new Date(now()).toISOString();
  await saveLog(log, '数字を集めた');
  const top = [...log.metrics].sort((a, b) => (b.impression_count || 0) - (a.impression_count || 0)).slice(0, 5);
  say(`${rows.length}本の数字を集めました。\n\n` + top.map(m => `- ${m.impression_count}回表示、いいね${m.like_count}：${m.text.split('\n')[0]}`).join('\n'));
}

/**
 * ほかの人の伸びた投稿を公式の検索で読む（1本0.005ドル、直近7日分）。
 * リポジトリは公開で、X の決まりで人に渡してよいのは投稿の番号だけなので、文も数字も残さず、いいねの多い順に番号だけを残す。
 */
async function research() {
  if (Object.values(keys).some(k => !k)) return say('X の鍵がまだ入っていないので、何もしません。');
  const log = await loadLog();
  const { queries, perQuery } = cfg.research;
  const found = {};
  const bad = [];
  for (const [name, q] of Object.entries(queries)) {
    if (L.monthCost(log, now()) + perQuery * cfg.priceUsd.otherRead > cfg.monthlyCapUsd) { bad.push(`${name}: 今月の上限に届くので読みませんでした`); break; }
    const get = f => x('GET', `/2/tweets/search/recent?query=${encodeURIComponent(q)}&max_results=${perQuery}&sort_order=relevancy&${f}=public_metrics`);
    try {
      let r;
      try { r = await get('post.fields'); } catch (e) { if (e.status !== 400) throw e; r = await get('tweet.fields'); }
      const rows = r.data || [];
      L.addCost(log, now(), rows.length * cfg.priceUsd.otherRead);
      found[name] = rows.sort((a, b) => (b.public_metrics?.like_count || 0) - (a.public_metrics?.like_count || 0)).map(p => p.id);
    } catch (e) { bad.push(`${name}: ${e.message}`); }
  }
  log.research = { at: new Date(now()).toISOString(), found };
  await saveLog(log, '伸びた投稿を探した');
  say(Object.entries(found).map(([n, ids]) => `- ${n}: ${ids.length}本`).join('\n') || '見つかりませんでした。');
  if (bad.length) throw new Error(bad.join('\n'));
}

async function main(cmd) {
  if (cmd === 'post') return post();
  if (cmd === 'metrics') return metrics();
  if (cmd === 'research') return research();
  if (cmd === 'verify') {
    if (Object.values(keys).some(k => !k)) throw new Error('GitHub の Secrets に鍵が4つそろっていません');
    const log = await loadLog();
    await verify(log);
    await saveLog(log, '鍵を確かめた');
    return say(`鍵は正しく、@${log.account} につながりました。投稿はしていません。`);
  }
  if (cmd === 'check') {
    const bad = L.check(queue.posts, cfg, ROOT);
    if (bad.length) throw new Error('投稿ストックに直すところがあります\n' + bad.join('\n'));
    return say(`投稿ストック ${queue.posts.length}本、問題ありません。`);
  }
  throw new Error('使い方: node bot.mjs post|metrics|research|check|verify');
}

main(process.argv[2]).catch(e => {
  console.error(e.message);
  if (env.GITHUB_ACTIONS) console.log(`::error::${e.message.replace(/\n/g, '%0A')}`);
  process.exitCode = 1;
});
