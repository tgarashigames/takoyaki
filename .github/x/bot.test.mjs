// 本物のXとGitHubの代わりに、手元の模擬サーバーを相手に動かすテスト。
//   node --test .github/x/bot.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as L from './lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CFG = JSON.parse(fs.readFileSync(path.join(HERE, 'config.json')));
const jst = s => Date.parse(`${s}:00+09:00`);
const iso = ms => new Date(ms).toISOString();
const item = (id, more = {}) => ({
  id, audience: 'new', pattern: 'セリフ', hooks: [`${id}です`, 'b', 'c', 'd', 'e'], pick: 0, why: '理由', text: `${id}です\n本文`, ...more,
});

async function world({ own = [], posts, username = 'tgarashigames', fail = {} }) {
  const s = { own, files: {}, branch: false, tweets: [], calls: [], uploads: 0, statusAsked: 0, fail };
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks);
    const url = new URL(req.url, 'http://x');
    const p = url.pathname;
    const out = (code, body) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
    s.calls.push(`${req.method} ${p}`);
    if (p.startsWith('/repos/')) {
      const q = p.replace('/repos/o/r', '');
      if (q === '/git/ref/heads/x-log') return s.branch ? out(200, { object: { sha: 'b' } }) : out(404, {});
      if (q === '/git/ref/heads/main') return out(200, { object: { sha: 'm' } });
      if (q === '/git/refs') { s.branch = true; return out(201, {}); }
      const name = q.replace('/contents/', '');
      if (req.method === 'GET') return s.files[name] ? out(200, s.files[name]) : out(404, {});
      const b = JSON.parse(raw);
      if ((s.files[name]?.sha) !== b.sha) return out(409, { message: 'sha が合わない' });
      if (s.fail.saveAfterPost && s.tweets.length) return out(500, {});
      assert.equal(b.branch, 'x-log');
      s.files[name] = { content: b.content, sha: `s${s.calls.length}` };
      return out(200, { content: { sha: s.files[name].sha } });
    }
    assert.match(req.headers.authorization, /^OAuth .*oauth_signature="/);
    if (p === '/2/users/me') return out(200, { data: { id: '1', username } });
    if (p === '/2/users/1/tweets') {
      if (s.fail.postFields && url.searchParams.has('post.fields')) return out(400, {});
      if (s.fail.nonPublic && /non_public/.test(req.url)) return out(403, {});
      return out(200, { data: s.own.length ? s.own : undefined, meta: {} });
    }
    if (p === '/2/tweets/search/recent') {
      s.queries = [...(s.queries || []), url.searchParams.get('query')];
      return out(200, { data: [{ id: '51', text: 'ひみつの文', public_metrics: { like_count: 5 } }, { id: '52', text: 'もう1本', public_metrics: { like_count: 9 } }] });
    }
    if (p === '/2/media/upload/initialize') { s.init = JSON.parse(raw); return out(200, { data: { id: '77' } }); }
    if (p === '/2/media/upload/77/append') { s.uploads += raw.length; assert.match(raw.toString('latin1'), /name="segment_index"/); return out(200, {}); }
    if (p === '/2/media/upload/77/finalize') return out(200, { data: { id: '77', processing_info: { state: 'pending', check_after_secs: 0 } } });
    if (p === '/2/media/upload') { s.statusAsked++; return out(200, { data: { processing_info: { state: 'succeeded' } } }); }
    if (p === '/2/tweets') {
      if (s.fail.tweet) return out(s.fail.tweet, { detail: 'だめ' });
      const b = JSON.parse(raw);
      const id = String(1000 + s.tweets.length);
      s.tweets.push({ ...b, key: req.headers['idempotency-key'] });
      s.own.unshift({ id, created_at: iso(s.now + 1000), text: b.text });
      return out(201, { data: { id } });
    }
    out(404, { p });
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const qf = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'xq-')), 'queue.json');
  fs.writeFileSync(qf, JSON.stringify({ posts: posts || [item('a'), item('b'), item('c'), item('d'), item('e'), item('f'), item('g')], extraQt: [] }));
  s.log = () => JSON.parse(Buffer.from(s.files['log.json'].content, 'base64'));
  s.run = (when, cmd = 'post', env = {}) => new Promise(done => {
    s.now = jst(when);
    const c = spawn(process.execPath, [path.join(HERE, 'bot.mjs'), cmd], {
      env: {
        PATH: process.env.PATH, X_API_BASE: base, GITHUB_API_URL: base, GITHUB_REPOSITORY: 'o/r', GITHUB_TOKEN: 't', X_QUEUE: qf, X_NOW: iso(s.now),
        X_API_KEY: 'k', X_API_SECRET: 's', X_ACCESS_TOKEN: '1-abc', X_ACCESS_SECRET: 'z', NO_PROXY: '*', ...env,
      },
    });
    let out = '';
    c.stdout.on('data', d => { out += d; });
    c.stderr.on('data', d => { out += d; });
    c.on('close', code => done({ code, out }));
  });
  s.close = () => server.close();
  return s;
}

test('署名が OAuth 1.0a の仕様どおり', () => {
  // X の公式説明にある例（鍵は公開されている見本）
  const h = L.oauthHeader('POST', 'https://api.twitter.com/1.1/statuses/update.json?include_entities=true&status=Hello%20Ladies%20%2B%20Gentlemen%2C%20a%20signed%20OAuth%20request%21', {
    apiKey: 'xvz1evFS4wEEPTGEFPHBog', apiSecret: 'kAcSOqF21Fu85e7zjz7ZN2U4ZRhfV3WpwPAoE3Z7kBw',
    token: '370773112-GmHxMAgYyLbNEtIKZeRNFsMKPR9EyMZeS9weJAEb', tokenSecret: 'LswwdoUaIvS8ltyTt5jkRh4J50vUPVVHtR2YPi5kE',
  }, 'kYjzVBB8Y0ZFabxSWbWovY3uYSQ2pTgmZeNu2VS4cg', 1318622958);
  assert.match(h, /oauth_signature="hCtSmYh%2BiHYCEqBWrE7C7hYmtUk%3D"/);
});

test('文字数の数え方', () => {
  assert.equal(L.weight('あいう'), 6);
  assert.equal(L.weight('abc'), 3);
  assert.equal(L.weight('👨‍👩‍👧'), 2);
  assert.equal(L.weight('あ tgarashigames.com/coaster/'), 2 + 1 + 23);
});

test('1日5本、4時間おき。15分おきに起きても枠に1本だけ', async () => {
  const w = await world({});
  for (const h of ['07', '08', '11', '12', '15', '16', '19', '20', '23']) {
    for (const m of ['03', '18', '33', '48']) await w.run(`2026-12-28T${h}:${m}`);
  }
  await w.run('2026-12-29T00:18');
  assert.deepEqual(w.log().posts.map(p => p.id), ['a', 'b', 'c', 'd', 'e']);
  const at = w.log().posts.map(p => Date.parse(p.at));
  for (let i = 1; i < 5; i++) assert.ok(at[i] - at[i - 1] >= 4 * 3600e3 - 1000);
  assert.equal(w.tweets[0].key, 'tgarashi-a');
  w.close();
});

test('枠の外では、Xに何も送らない', async () => {
  const w = await world({});
  const r = await w.run('2026-12-28T09:30');
  assert.equal(r.code, 0);
  assert.equal(w.calls.length, 0);
  w.close();
});

test('鍵がないときと、止めたときは、何もしないで終わる', async () => {
  const w = await world({});
  assert.match((await w.run('2026-12-28T07:03', 'post', { X_API_KEY: '' })).out, /鍵がまだ/);
  const cf = path.join(os.tmpdir(), `cfg-${process.pid}.json`);
  fs.writeFileSync(cf, JSON.stringify({ ...CFG, enabled: false }));
  assert.match((await w.run('2026-12-28T07:03', 'post', { X_CONFIG: cf })).out, /止まっています/);
  assert.equal(w.calls.length, 0);
  w.close();
});

test('本人が投稿した日は当日枠を見送り、引用ポストは数えない', async () => {
  const quote = { id: '9', created_at: iso(jst('2026-12-28T14:50')), referenced_tweets: [{ type: 'quoted', id: '1' }] };
  const w = await world({ own: [quote] });
  await w.run('2026-12-28T15:03');
  assert.equal(w.tweets.length, 1);
  const v = await world({ own: [{ id: '8', created_at: iso(jst('2026-12-28T08:40')) }] });
  assert.match((await v.run('2026-12-28T15:03')).out, /当日枠は見送り/);
  assert.match((await v.run('2026-12-28T11:03')).out, /4時間たっていない/);
  assert.equal(v.tweets.length, 0);
  w.close(); v.close();
});

test('動画を分けて送り、処理が終わってから投稿する', async () => {
  const w = await world({ posts: [item('v', { media: 'img/play/coaster.mp4' }), item('q', { poll: ['はい', 'いいえ'] })], fail: { postFields: true } });
  const r = await w.run('2026-12-28T07:03');
  assert.equal(r.code, 0, r.out);
  assert.equal(w.init.media_category, 'tweet_video');
  assert.ok(w.uploads > w.init.total_bytes);
  assert.equal(w.statusAsked, 1);
  assert.deepEqual(w.tweets[0].media, { media_ids: ['77'] });
  await w.run('2026-12-28T11:18');
  assert.deepEqual(w.tweets[1].poll, { options: ['はい', 'いいえ'], duration_minutes: 1440 });
  w.close();
});

test('投稿のあと記録に失敗しても、同じものを二度出さない', async () => {
  const w = await world({ fail: { saveAfterPost: true } });
  assert.equal((await w.run('2026-12-28T07:03')).code, 1);
  w.fail.saveAfterPost = false;
  assert.match((await w.run('2026-12-28T07:18')).out, /記録だけ直しました/);
  await w.run('2026-12-28T11:18');
  assert.deepEqual(w.log().posts.map(p => p.id), ['a', 'b']);
  assert.equal(w.tweets.length, 2);
  w.close();
});

test('断られた投稿は2回であきらめ、残高切れではストックを減らさない', async () => {
  const w = await world({ fail: { tweet: 403 } });
  assert.equal((await w.run('2026-12-28T07:03')).code, 1);
  await w.run('2026-12-28T07:18');
  assert.deepEqual(w.log().failed.map(f => f.id), ['a']);
  w.fail.tweet = 402;
  assert.match((await w.run('2026-12-28T07:33')).out, /クレジット/);
  await w.run('2026-12-28T07:48');
  assert.equal(w.log().failed.length, 1);
  w.fail.tweet = 0;
  await w.run('2026-12-28T11:03');
  assert.deepEqual(w.log().posts.map(p => p.id), ['b']);
  w.close();
});

test('別のアカウントの鍵なら投稿しない', async () => {
  const w = await world({ username: 'someone' });
  assert.match((await w.run('2026-12-28T07:03')).out, /@someone のもの/);
  assert.equal(w.tweets.length, 0);
  w.close();
});

test('月の上限で止まる', async () => {
  const w = await world({});
  const cf = path.join(os.tmpdir(), `cap-${process.pid}.json`);
  fs.writeFileSync(cf, JSON.stringify({ ...CFG, monthlyCapUsd: 0.02 }));
  assert.match((await w.run('2026-12-28T07:03', 'post', { X_CONFIG: cf })).out, /上限/);
  assert.equal(w.tweets.length, 0);
  w.close();
});

test('日付指定の投稿は、その日だけ先に出る', () => {
  const log = { posts: [], failed: [] };
  const posts = [item('a'), item('ny', { only: '2027-01-01' })];
  assert.equal(L.pickNext(posts, log, '2027-01-01').id, 'ny');
  assert.equal(L.pickNext(posts, log, '2027-01-02').id, 'a');
  assert.equal(L.currentSlot(jst('2027-01-02T00:10'), CFG).key, '2027-01-01 23:00');
});

test('数字を集めて、引用ポストのリンクを作る', async () => {
  const w = await world({ posts: [item('a', { qt: 'ひとこと' })], fail: { nonPublic: true } });
  await w.run('2026-12-28T07:03');
  assert.match(Buffer.from(w.files['qt.md'].content, 'base64').toString(), /intent\/post\?text=.*status%2F1000/);
  w.own[0].public_metrics = { impression_count: 500, like_count: 9 };
  const r = await w.run('2027-01-03T04:41', 'metrics');
  assert.equal(r.code, 0, r.out);
  assert.deepEqual([w.log().metrics[0].id, w.log().metrics[0].impression_count], ['a', 500]);
  w.close();
});

test('ほかの人の伸びた投稿は、いいね順の番号だけを残す', async () => {
  const w = await world({});
  const r = await w.run('2027-01-03T04:41', 'research');
  assert.equal(r.code, 0, r.out);
  assert.deepEqual(w.queries, Object.values(CFG.research.queries));
  assert.deepEqual(Object.values(w.log().research.found)[0], ['52', '51']);
  assert.doesNotMatch(JSON.stringify(w.log()), /ひみつの文|like_count/);
  assert.equal(w.log().costs['2027-01'], 0.03);
  w.close();
});

test('決まりを破ったストックを見つける', () => {
  const root = path.resolve(HERE, '../..');
  const bad = more => L.check([item('a', more)], CFG, root).join();
  assert.equal(bad({}), '');
  assert.match(bad({ hooks: ['aです', 'b'] }), /5つ/);
  assert.match(bad({ text: 'aです @someone' }), /@/);
  assert.match(bad({ text: 'aです' + 'あ'.repeat(140) }), /文字数/);
  assert.match(bad({ audience: 'fan' }), /新規向け/);
  assert.match(bad({ media: '../secret.mp4' }), /がない/);
});
