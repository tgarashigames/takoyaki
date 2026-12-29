import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { span } from './worker.js';

const file = Uint8Array.from({ length: 1000 }, (_, i) => i % 251);
const env = { ASSETS: { fetch: async r => new URL(r.url).pathname === '/a.mp4'
  ? new Response(r.method === 'HEAD' ? null : file, { headers: { 'content-type': 'video/mp4', etag: '"x"' } }) : new Response('', { status: 404 }) } };
const get = (range, path = '/a.mp4', method = 'GET') => worker.fetch(new Request('https://x.test' + path, { method, headers: range ? { range } : {} }), env);

test('頼まれた範囲の計算', () => {
  assert.deepEqual(span('bytes=0-1', 1000), [0, 1]);
  assert.deepEqual(span('bytes=990-', 1000), [990, 999]);
  assert.deepEqual(span('bytes=0-99999', 1000), [0, 999]);
  assert.deepEqual(span('bytes=-10', 1000), [990, 999]);
  assert.deepEqual(span('bytes=-99999', 1000), [0, 999]);
  assert.equal(span('bytes=1000-', 1000), null);
  assert.equal(span('bytes=-0', 1000), null);
  for (const x of ['', 'bytes=-', 'bytes=5-2', 'bytes=0-1,5-6', 'items=0-1']) assert.equal(span(x, 1000), undefined, x);
});
test('iPhone の頼み方に 206 で答える', async () => {
  const r = await get('bytes=0-1');
  assert.equal(r.status, 206);
  assert.equal(r.headers.get('content-range'), 'bytes 0-1/1000');
  assert.equal(r.headers.get('content-length'), '2');
  assert.equal(r.headers.get('content-type'), 'video/mp4');
  assert.deepEqual(new Uint8Array(await r.arrayBuffer()), file.slice(0, 2));
});
test('続きを頼まれたら、その続きだけを返す', async () => {
  const r = await get('bytes=500-');
  assert.equal(r.headers.get('content-range'), 'bytes 500-999/1000');
  assert.deepEqual(new Uint8Array(await r.arrayBuffer()), file.slice(500));
});
test('範囲の外は 416、分からない書き方と範囲なしは全部', async () => {
  assert.equal((await get('bytes=5000-')).status, 416);
  for (const x of ['bytes=0-1,5-6', null]) { const r = await get(x); assert.equal(r.status, 200); assert.equal((await r.arrayBuffer()).byteLength, 1000); assert.equal(r.headers.get('accept-ranges'), 'bytes'); }
});
test('ない動画は 404 のまま、HEAD は中身なし', async () => {
  assert.equal((await get('bytes=0-1', '/nai.mp4')).status, 404);
  const r = await get('bytes=0-1', '/a.mp4', 'HEAD'); assert.equal(r.status, 200); assert.equal((await r.arrayBuffer()).byteLength, 0);
});
