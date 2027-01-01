// 本物の Buffer と GitHub の代わりに、手元の模擬サーバーを相手に動かすテスト。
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
// 本番の設定で止めたり、ゲーム紹介だけにしたりしていても、テストは全部動かした状態で確かめる
const CFG = { ...JSON.parse(fs.readFileSync(path.join(HERE, 'config.json'))), enabled: true, introOnly: false };
const CFG_FILE = path.join(os.tmpdir(), `cfg-on-${process.pid}.json`);
fs.writeFileSync(CFG_FILE, JSON.stringify(CFG));
const jst = s => Date.parse(`${s}:00+09:00`);
const iso = ms => new Date(ms).toISOString();
const item = (id, more = {}) => ({
  id, audience: 'new', pattern: 'セリフ', hooks: [`${id}です`, 'b', 'c', 'd', 'e'], pick: 0, why: '理由', text: `${id}です\n「本文」"x"`, ...more,
});
const many = n => Array.from({ length: n }, (_, i) => item(`p${String(i).padStart(2, '0')}`));

async function world({ posts = many(30), asks = [], channel = {}, fail = {} } = {}) {
  const s = { posts: [], files: {}, branch: false, calls: 0, uploads: [], asked: 0, fail, n: 0 };
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const b = chunks.length ? JSON.parse(Buffer.concat(chunks)) : null;
    const p = new URL(req.url, 'http://x').pathname;
    const out = (code, body) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
    s.calls++;
    if (p.startsWith('/repos/')) {
      const q = p.replace('/repos/o/r', '');
      if (q === '/git/ref/heads/x-log') return s.branch ? out(200, { object: { sha: 'b' } }) : out(404, {});
      if (q === '/git/ref/heads/main') return out(200, { object: { sha: 'm' } });
      if (q === '/git/refs') { s.branch = true; return out(201, {}); }
      const name = q.replace('/contents/', '');
      if (req.method === 'GET') return s.files[name] ? out(200, s.files[name]) : out(404, {});
      if (s.files[name]?.sha !== b.sha) return out(409, { message: 'sha が合わない' });
      if (s.fail.saveAfter && s.posts.length >= s.fail.saveAfter) return out(500, {});
      assert.equal(b.branch, 'x-log');
      s.files[name] = { content: b.content, sha: `s${s.calls}` };
      return out(200, { content: { sha: s.files[name].sha } });
    }
    assert.equal(req.headers.authorization, 'Bearer key');
    if (s.fail.http) return out(s.fail.http, {});
    if (p === '/uploads/url') { s.uploads.push(b.url); return out(202, { id: 'as1', status: 'processing' }); }
    const q = b.query;
    if (q.includes('account {')) return out(200, { data: { account: { organizations: [{ id: 'org1', name: 'o' }] } } });
    if (q.includes('channels(')) return out(200, { data: { channels: [{ id: 'c0', name: 'x', service: 'threads' }, { id: 'c1', name: 'tgarashigames', service: 'twitter', isDisconnected: false, isQueuePaused: false, ...channel }] } });
    if (q.includes('assets(')) { s.asked++; return out(200, { data: { assets: { edges: [{ node: { id: 'as1', status: s.asked > 1 ? 'ready' : 'processing' } }] } } }); }
    if (q.includes('posts(')) {
      assert.match(q, /organizationId: "org1".*channelIds: \["c1"\]/s);
      const sent = q.includes('status: [sent]');
      const nodes = s.posts.filter(x => (Date.parse(x.dueAt) <= s.now) === sent)
        .map(x => ({ ...x, sentAt: sent ? x.dueAt : null, externalLink: sent ? `https://x.com/tgarashigames/status/${x.id}` : null, metrics: [{ type: 'reactions', value: 7 }] }));
      return out(200, { data: { posts: { edges: nodes.map(node => ({ node })), pageInfo: { hasNextPage: false } } } });
    }
    if (q.includes('createPost(')) {
      const quote = q.match(/metadata: \{ twitter: \{ retweet: \{ id: "(\d+)" \} \} \}/)?.[1];
      if (quote && s.fail.quote) return out(200, { data: { createPost: { __typename: 'InvalidInputError', message: '引用はだめ' } } });
      if (s.fail.create) return out(200, { data: { createPost: { __typename: s.fail.create, message: 'だめ' } } });
      assert.match(q, /schedulingType: automatic, mode: customScheduled/);
      if (s.posts.filter(x => Date.parse(x.dueAt) > s.now).length >= 10) return out(200, { data: { createPost: { __typename: 'LimitReachedError', message: 'いっぱい' } } });
      const id = String(1000 + s.n++);
      s.posts.push({ id, text: JSON.parse(q.match(/text: ("(?:[^"\\]|\\.)*")/)[1]), dueAt: q.match(/dueAt: "([^"]+)"/)[1], quote, assets: q.match(/assets: \[(.*?)\]/)?.[1] });
      return out(200, { data: { createPost: { __typename: 'PostActionSuccess', post: { id } } } });
    }
    out(404, {});
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const qf = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'xq-')), 'queue.json');
  fs.writeFileSync(qf, JSON.stringify({ posts, asks }));
  s.file = n => Buffer.from(s.files[n].content, 'base64').toString();
  s.log = () => JSON.parse(s.file('log.json'));
  s.run = (when, cmd = 'fill', env = {}) => new Promise(done => {
    s.now = jst(when);
    const c = spawn(process.execPath, [path.join(HERE, 'bot.mjs'), cmd], {
      env: {
        PATH: process.env.PATH, BUFFER_API_BASE: base, BUFFER_UPLOAD_BASE: base, GITHUB_API_URL: base, GITHUB_REPOSITORY: 'o/r', GITHUB_TOKEN: 't',
        X_QUEUE: qf, X_CONFIG: CFG_FILE, X_NOW: iso(s.now), BUFFER_API_KEY: 'key', NO_PROXY: '*', ...env,
      },
    });
    let o = '';
    c.stdout.on('data', d => { o += d; });
    c.stderr.on('data', d => { o += d; });
    c.on('close', code => done({ code, out: o }));
  });
  s.close = () => server.close();
  return s;
}

test('文字数の数え方', () => {
  assert.equal(L.weight('あいう'), 6);
  assert.equal(L.weight('abc'), 3);
  assert.equal(L.weight('👨‍👩‍👧'), 2);
  assert.equal(L.weight('あ tgarashigames.com/coaster/'), 2 + 1 + 23);
});

test('4日回すと、1日5本・4時間おきで、順番どおりに並ぶ', async () => {
  const w = await world();
  for (let d = 28; d <= 31; d++) for (const h of ['03:23', '10:23', '16:23', '22:23']) {
    const r = await w.run(`2026-12-${d}T${h}`);
    assert.equal(r.code, 0, r.out);
    assert.ok(w.posts.filter(p => Date.parse(p.dueAt) > w.now).length <= 10);
  }
  const at = w.posts.map(p => Date.parse(p.dueAt));
  for (let i = 1; i < at.length; i++) assert.ok(at[i] - at[i - 1] >= 4 * 3600e3);
  for (const d of ['28', '29', '30', '31']) assert.equal(w.log().posts.filter(p => p.slot.startsWith(`2026-12-${d}`)).length, 5);
  assert.deepEqual(w.log().posts.map(p => p.id), many(30).slice(0, w.posts.length).map(p => p.id));
  assert.equal(w.posts[0].text, item('p00').text);
  w.close();
});

test('本人が Buffer に入れた予約の前後4時間は空け、消された枠は埋め直さない', async () => {
  const w = await world();
  w.posts.push({ id: 'mine', text: '手で書いた', dueAt: iso(jst('2026-12-28T13:00')) });
  await w.run('2026-12-28T03:23');
  const slots = w.log().posts.map(p => p.slot);
  assert.ok(!slots.includes('2026-12-28 11:00') && !slots.includes('2026-12-28 15:00'));
  assert.ok(slots.includes('2026-12-28 07:00') && slots.includes('2026-12-28 19:00'));
  const gone = w.log().posts.find(p => p.slot === '2026-12-28 19:00').bufferId;
  w.posts = w.posts.filter(p => p.id !== gone);
  await w.run('2026-12-28T10:23');
  assert.equal(w.posts.filter(p => p.dueAt === iso(jst('2026-12-28T19:00'))).length, 0);
  w.close();
});

test('Buffer で文を差し替えたら記録も合わせ、替えた1本は二度出さず、外した1本はあとで出す', async () => {
  const w = await world({ posts: many(14) });
  await w.run('2026-12-28T03:23');
  w.posts[0].text = item('p12').text;
  w.posts[1].text = '本人が直した文';
  await w.run('2026-12-29T03:23');
  await w.run('2026-12-30T03:23');
  const log = w.log().posts;
  assert.deepEqual([log[0].id, log[0].hook, log[0].slot], ['p12', 'p12です', '2026-12-28 07:00']);
  assert.deepEqual([log[1].id, log[1].text], ['p01', '本人が直した文']);
  assert.equal(log.filter(p => p.id === 'p12').length, 1);
  assert.equal(log[10].id, 'p00');
  w.close();
});

test('鍵がないときと、止めたときは、何もしないで終わる', async () => {
  const w = await world();
  assert.match((await w.run('2026-12-28T07:03', 'fill', { BUFFER_API_KEY: '' })).out, /鍵がまだ/);
  const cf = path.join(os.tmpdir(), `cfg-${process.pid}.json`);
  fs.writeFileSync(cf, JSON.stringify({ ...CFG, enabled: false }));
  assert.match((await w.run('2026-12-28T07:03', 'fill', { X_CONFIG: cf })).out, /入れません/);
  assert.equal(w.calls, 0);
  w.close();
});

test('動画は処理が終わってから付ける', async () => {
  const w = await world({ posts: [item('v', { media: 'img/play/coaster.mp4' })] });
  await w.run('2026-12-28T03:23');
  assert.deepEqual(w.uploads, ['https://tgarashigames.com/img/play/coaster.mp4']);
  assert.equal(w.asked, 2);
  assert.match(w.posts[0].assets, /video: \{ id: "as1" \}/);
  w.close();
});

test('予約のあと記録に失敗しても、同じものを二度予約しない', async () => {
  const w = await world({ fail: { saveAfter: 1 } });
  assert.equal((await w.run('2026-12-28T03:23')).code, 1);
  assert.equal(w.posts.length, 1);
  w.fail.saveAfter = 0;
  const r = await w.run('2026-12-28T03:40');
  assert.equal(r.code, 0, r.out);
  assert.equal(new Set(w.posts.map(p => p.text)).size, w.posts.length);
  assert.deepEqual(w.log().posts.slice(0, 2).map(p => p.id), ['p00', 'p01']);
  w.close();
});

test('断られた投稿は2回であきらめ、鍵や回数の問題ではストックを減らさない', async () => {
  const w = await world({ fail: { create: 'InvalidInputError' } });
  assert.equal((await w.run('2026-12-28T03:23')).code, 1);
  await w.run('2026-12-28T10:23');
  assert.deepEqual(w.log().failed.map(f => f.id), ['p00']);
  w.fail.create = 'LimitReachedError';
  await w.run('2026-12-28T16:23');
  w.fail.http = 429;
  assert.match((await w.run('2026-12-28T16:30')).out, /回数の上限/);
  w.fail.http = 401;
  assert.match((await w.run('2026-12-28T16:40')).out, /鍵が違います/);
  assert.equal(w.log().failed.length, 1);
  w.fail.http = 0; w.fail.create = '';
  await w.run('2026-12-28T22:23');
  assert.equal(w.log().posts[0].id, 'p01');
  w.close();
});

test('別のアカウントや、切れたつながりでは予約しない', async () => {
  const w = await world({ channel: { name: 'someone' } });
  assert.match((await w.run('2026-12-28T03:23')).out, /twitter:someone/);
  const v = await world({ channel: { isDisconnected: true } });
  assert.match((await v.run('2026-12-28T03:23')).out, /つなぎ直して/);
  assert.equal(w.posts.length + v.posts.length, 0);
  w.close(); v.close();
});

test('verify は予約しない', async () => {
  const w = await world();
  assert.match((await w.run('2026-12-28T03:23', 'verify')).out, /つながりました/);
  assert.equal(w.posts.length, 0);
  w.close();
});

test('日付指定の投稿は、その日だけ先に出る', async () => {
  const w = await world({ posts: [...many(12), item('ny', { only: '2026-12-29' }), item('old', { only: '2026-12-01' })] });
  await w.run('2026-12-28T03:23');
  assert.equal(w.log().posts.find(p => p.id === 'ny').slot, '2026-12-29 07:00');
  assert.ok(!w.log().posts.some(p => p.id === 'old'));
  w.close();
});

test('時刻まで指定した投稿は、その枠にだけ出る', async () => {
  const w = await world({ posts: [...many(12), item('t', { only: '2026-12-28 23:00' }), item('gone', { only: '2026-12-28 03:00' })] });
  await w.run('2026-12-28T03:23');
  assert.equal(w.log().posts.find(p => p.id === 't').slot, '2026-12-28 23:00');
  assert.ok(!w.log().posts.some(p => p.id === 'gone'));
  w.close();
});

test('これから出る投稿の一覧に、予約ずみの分と、そのあとの見込みが日時つきで並ぶ', async () => {
  const w = await world({ posts: many(12) });
  await w.run('2026-12-28T03:23');
  w.posts[1].text = '本人が直した文';
  await w.run('2026-12-28T03:40');
  const page = w.file('yotei.md');
  assert.match(page, /12月28日（月）/);
  assert.match(page, /\*\*11時\*\*　予約ずみ\n\n> 本人が直した文/);
  assert.match(page, /12月30日（水）[^#]*\*\*11時\*\*\n\n> p11です/);
  assert.equal(page.match(/予約ずみ/g).length, 10);
  w.close();
});

test('自分の投稿を、出してから20時間以上たってから、13時と21時に1回ずつ引用する', async () => {
  const w = await world({ posts: many(30).map((p, i) => (i % 2 ? p : { ...p, qt: `${p.id}のひとこと` })) });
  for (let d = 28; d <= 31; d++) for (const h of ['03:23', '10:23', '16:23', '22:23']) {
    const r = await w.run(`2026-12-${d}T${h}`);
    assert.equal(r.code, 0, r.out);
    assert.ok(w.posts.filter(p => Date.parse(p.dueAt) > w.now).length <= 10);
  }
  const { quotes, posts } = w.log();
  assert.ok(quotes.length >= 3, `${quotes.length}本`);
  assert.equal(new Set(quotes.map(q => q.of)).size, quotes.length);
  assert.equal(new Set(quotes.map(q => q.slot)).size, quotes.length);
  for (const q of quotes) {
    const src = posts.find(p => p.id === q.of);
    assert.match(q.slot, / (13|21):00$/);
    assert.ok(Date.parse(q.at) - Date.parse(src.at) >= 20 * 3600e3);
    const made = w.posts.find(p => p.id === q.bufferId);
    assert.deepEqual([made.quote, made.text], [src.bufferId, `${src.id}のひとこと`]);
  }
  for (const d of ['28', '29', '30', '31']) assert.equal(posts.filter(p => p.slot.startsWith(`2026-12-${d}`)).length, 5);
  assert.match(w.file('yotei.md'), /自分の投稿「p\d\dです」を引用\n\n> p\d\dのひとこと/);
  w.close();
});

test('ゲーム紹介を毎日21時に出し、引用つきのものは、その投稿が出てから引用する', async () => {
  const asks = [{ id: 'r1', text: '紹介1' }, { id: 'r2', text: 'これ、どう？', quote: 'p06' }, { id: 'r3', text: '紹介3' }, { id: 'r4', text: '大みそか', only: '2026-12-31', media: 'img/play/yuenchi-page.png' }];
  const w = await world({ asks });
  for (let d = 28; d <= 31; d++) for (const h of ['03:23', '10:23', '16:23', '22:23']) assert.equal((await w.run(`2026-12-${d}T${h}`)).code, 0);
  const { quotes, posts } = w.log();
  assert.deepEqual(quotes.map(q => [q.of, q.slot]), [['r1', '2026-12-28 21:00'], ['r3', '2026-12-29 21:00'], ['r2', '2026-12-30 21:00'], ['r4', '2026-12-31 21:00']]);
  const made = quotes.map(q => w.posts.find(p => p.id === q.bufferId).quote);
  assert.deepEqual(made, [undefined, undefined, posts.find(p => p.id === 'p06').bufferId, undefined]);
  for (const d of ['28', '29', '30', '31']) assert.equal(posts.filter(p => p.slot.startsWith(`2026-12-${d}`)).length, 5);
  assert.match(w.posts.find(p => p.id === quotes[3].bufferId).assets, /image: \{ id: "as1" \}/);
  assert.match(L.check([item('a')], CFG, HERE, [{ id: 'x', text: '広告をクリックしてね' }]).join(), /押すお願い/);
  w.close();
});

test('日付と時刻を指定した紹介は、その日の引用の枠に出る。その日の21時は、紹介でなく引用になる', async () => {
  const asks = [{ id: 'r1', text: '紹介1' }, { id: 'r2', text: '昼の紹介', only: '2026-12-30 13:00' }, { id: 'r3', text: '紹介3' }, { id: 'r4', text: '紹介4' }, { id: 'r5', text: '紹介5' }];
  const w = await world({ asks, posts: many(30).map(p => ({ ...p, qt: `${p.id}のひとこと` })) });
  for (let d = 28; d <= 31; d++) for (const h of ['03:23', '10:23', '16:23', '22:23']) assert.equal((await w.run(`2026-12-${d}T${h}`)).code, 0);
  const { quotes } = w.log();
  assert.deepEqual(quotes.filter(q => q.slot.startsWith('2026-12-30')).map(q => [q.kind, q.of, q.slot]), [['ask', 'r2', '2026-12-30 13:00'], ['quote', quotes.find(q => q.slot === '2026-12-30 21:00').of, '2026-12-30 21:00']]);
  assert.equal(quotes.find(q => q.slot === '2026-12-31 13:00').kind, 'quote');
  assert.match(L.check([item('a')], CFG, HERE, [{ id: 'x', text: 'どう？', only: '2026-12-30 14:00' }]).join(), /枠にない/);
  w.close();
});

test('紹介がなくなったら、21時も自分の投稿を引用する。レビュー募集は通さない', async () => {
  const w = await world({ asks: [{ id: 'r1', text: '紹介1' }], posts: many(30).map(p => ({ ...p, qt: `${p.id}のひとこと` })) });
  for (let d = 28; d <= 30; d++) for (const h of ['03:23', '10:23', '16:23', '22:23']) assert.equal((await w.run(`2026-12-${d}T${h}`)).code, 0);
  const { quotes } = w.log();
  assert.deepEqual(quotes.filter(q => q.slot.startsWith('2026-12-30')).map(q => [q.kind, q.slot]), [['quote', '2026-12-30 13:00'], ['quote', '2026-12-30 21:00']]);
  assert.equal(new Set(quotes.map(q => q.of)).size, quotes.length);
  assert.match(L.check([item('a')], CFG, HERE, [{ id: 'x', text: 'レビューください' }]).join(), /レビュー募集はしない/);
  w.close();
});

test('ゲームの紹介は、動画も引用も合わせて1日1本まで', async () => {
  const posts = many(60).map((p, i) => ({ ...p, qt: `${p.id}のひとこと`, ...(i % 2 ? { game: 'g' } : {}), ...(p.id === 'p31' ? { only: '2026-12-31' } : {}) }));
  const w = await world({ posts, asks: [{ id: 'r1', text: '紹介1' }, { id: 'r2', text: '昼の紹介', only: '2026-12-30 13:00' }, { id: 'r3', text: '紹介3' }] });
  for (let d = 28; d <= 31; d++) for (const h of ['03:23', '10:23', '16:23', '22:23']) assert.equal((await w.run(`2026-12-${d}T${h}`)).code, 0);
  const log = w.log();
  const games = new Set(log.posts.filter(p => p.game).map(p => p.id));
  const all = [...log.posts.filter(p => p.game), ...log.quotes.filter(q => q.kind === 'ask' || games.has(q.of))];
  for (const d of ['28', '29', '30', '31']) {
    assert.equal(log.posts.filter(p => p.slot.startsWith(`2026-12-${d}`)).length, 5);
    assert.equal(all.filter(p => p.slot.startsWith(`2026-12-${d}`)).length, 1, d);
  }
  assert.ok(log.quotes.some(q => q.of === 'r2'));
  assert.ok(log.posts.some(p => p.id === 'p31' && p.slot.startsWith('2026-12-31')));
  assert.match(L.check([item('a', { game: 'g', only: '2026-12-30' })], CFG, HERE, [{ id: 'x', text: '紹介', only: '2026-12-30 13:00' }]).join(), /1日1本まで/);
  w.close();
});

test('予約ずみの紹介を Buffer で自分の投稿の引用に替えたら、記録も替わり、紹介はまた出せる', async () => {
  const w = await world({ posts: many(30).map((p, i) => (i ? p : { ...p, qt: 'ひとこと0' })), asks: [{ id: 'r1', text: '紹介1' }] });
  await w.run('2026-12-28T03:23');
  w.posts.find(p => p.text === '紹介1').text = 'ひとこと0';
  await w.run('2026-12-28T10:23');
  assert.deepEqual(w.log().quotes.slice(0, 1).map(q => [q.of, q.kind, q.text]), [['p00', 'quote', 'ひとこと0']]);
  await w.run('2026-12-29T03:23');
  assert.deepEqual(w.log().quotes.slice(1).map(q => [q.of, q.slot]), [['r1', '2026-12-29 21:00']]);
  w.close();
});

test('ゲームの紹介には動画がいる。動画のないゲームの投稿は引用しない', async () => {
  const need = /動画（mp4）を付ける/;
  assert.match(L.check([item('a', { game: 'g' })], CFG, HERE).join(), need);
  assert.match(L.check([item('a')], CFG, HERE, [{ id: 'x', text: '紹介', media: 'img/a.png' }]).join(), need);
  assert.doesNotMatch(L.check([item('a', { game: 'g', media: 'img/a.mp4' })], CFG, HERE, [{ id: 'x', text: '紹介', media: 'img/a.mp4' }]).join(), need);
  const log = { posts: [{ id: 'a', at: '2026-12-28', game: 'g', qt: 'x' }, { id: 'b', at: '2026-12-28', game: 'g', media: 'img/a.mp4', qt: 'x' }, { id: 'c', at: '2026-12-28', qt: 'x' }] };
  assert.deepEqual(L.quotable([], log).map(p => p.qt), [null, 'x', 'x']);
});

test('呼びかけと問いかけは、続けて出さない', () => {
  assert.ok(L.isCall('今年作ったやつ見せて。動かなくてもいい') && L.isCall('ここに貼ってっていいよ'));
  assert.ok(!L.isCall('いつ完成なのか誰も教えてくれない') && !L.isCall('家族に見せてる人いる？'));
  const cfg = { rules: { callGapHours: 240, questionGapHours: 44 } };
  const slot = { key: '2027-01-02 11:00', day: '2027-01-02', at: Date.parse('2027-01-02T02:00:00Z') };
  const posts = [{ id: 'a', text: '作ったやつ見せて' }, { id: 'b', text: 'どう？\n\n#個人開発' }, { id: 'c', text: 'できました' }];
  const log = h => ({ posts: [{ id: 'z', text: '名前だけ教えて', at: new Date(slot.at - h * 3600e3).toISOString() }], quotes: [], failed: [] });
  assert.deepEqual([5, 50, 250].map(h => L.pickNext(posts, log(h), slot, [], cfg).id), ['c', 'b', 'a']);
});

test('引用が断られても、ふだんの投稿は予約する', async () => {
  const w = await world({ posts: many(20).map(p => ({ ...p, qt: 'ひとこと' })), fail: { quote: true } });
  await w.run('2026-12-28T03:23');
  const r = await w.run('2026-12-28T22:23');
  assert.match(r.out, /qt:p00/);
  assert.equal(w.log().quotes.length, 0);
  assert.equal(w.posts.filter(p => Date.parse(p.dueAt) > w.now).length, 10);
  w.close();
});

test('引用の予約のあと記録に失敗しても、二度引用しない', async () => {
  const w = await world({ posts: many(20).map(p => ({ ...p, qt: `${p.id}のひとこと` })) });
  await w.run('2026-12-28T03:23');
  w.fail.saveAfter = 11;
  assert.equal((await w.run('2026-12-28T22:23')).code, 1);
  assert.equal(w.posts.filter(p => p.quote).length, 1);
  w.fail.saveAfter = 0;
  await w.run('2026-12-28T22:30');
  assert.equal(new Set(w.posts.map(p => p.text)).size, w.posts.length);
  assert.equal(w.log().quotes[0].of, 'p00');
  w.close();
});

test('数字を集める', async () => {
  const w = await world({ posts: [item('a')] });
  await w.run('2026-12-28T03:23');
  const r = await w.run('2027-01-03T04:41', 'metrics');
  assert.equal(r.code, 0, r.out);
  assert.deepEqual([w.log().metrics[0].id, w.log().metrics[0].reactions], ['a', 7]);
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
  assert.match(bad({ only: '2026-12-28 08:00' }), /枠にない/);
  assert.match(bad({ poll: ['a', 'b'] }), /投票/);
  assert.match(bad({ media: '../secret.mp4' }), /がない/);
});

test('introOnly のときは、日時を決めたゲーム紹介だけを予約する。つぶやきと引用は入れない', async () => {
  const f = path.join(os.tmpdir(), `cfg-intro-${process.pid}.json`);
  fs.writeFileSync(f, JSON.stringify({ ...CFG, introOnly: true }));
  const asks = [{ id: 'r1', text: '紹介1', only: '2026-12-28 21:00' }, { id: 'r2', text: '紹介2', only: '2026-12-29 13:00' }, { id: 'r3', text: '紹介3', only: '2026-12-31 13:00' }];
  const w = await world({ asks, posts: many(30).map(p => ({ ...p, qt: `${p.id}のひとこと` })) });
  await w.run('2026-12-27T10:23'); // ふつうの動きで、引用できるつぶやきを先に入れておく
  const before = w.log().posts.length;
  for (let d = 28; d <= 30; d++) for (const h of ['03:23', '16:23']) assert.equal((await w.run(`2026-12-${d}T${h}`, 'fill', { X_CONFIG: f })).code, 0);
  const log = w.log();
  assert.equal(log.posts.length, before);
  assert.deepEqual(log.quotes.filter(q => q.slot >= '2026-12-28 21').map(q => [q.kind, q.of, q.slot]), [['ask', 'r1', '2026-12-28 21:00'], ['ask', 'r2', '2026-12-29 13:00'], ['ask', 'r3', '2026-12-31 13:00']]);
  w.close();
});
