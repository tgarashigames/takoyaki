import test from 'node:test';
import assert from 'node:assert/strict';
import { boards, plain, collect } from './backup.mjs';

const doc = { fields: { asc: { booleanValue: true }, p: { integerValue: '0' }, top: { arrayValue: { values: [{ mapValue: { fields: { i: { stringValue: 'a1' }, n: { stringValue: 'とみ' }, s: { integerValue: '31' } } } }] } } } };

test('順位表の名前を、ゲームの一覧とルールから集める', () => {
  assert.deepEqual(boards("{id:'wrap',x:1},{ id: 'kotatsu'}", "'mg_wrap': [1,2], 'mg_smartball2': [1,2]"), ['mg_kotatsu', 'mg_smartball2', 'mg_wrap']);
});
test('まとめを、読める形にする', () => {
  assert.deepEqual(plain(doc), { asc: true, top: [{ i: 'a1', n: 'とみ', s: 31 }] });
  assert.deepEqual(plain({}), { asc: false, top: [] });
});
test('ない順位表はとばし、読めないものは知らせる', async () => {
  const get = async u => u.includes('/mg_a?') ? new Response(JSON.stringify(doc)) : new Response('', { status: u.includes('/mg_b?') ? 404 : 429 });
  const r = await collect(['mg_a', 'mg_b', 'mg_c'], 'k', get);
  assert.deepEqual(Object.keys(r.out), ['mg_a']);
  assert.deepEqual(r.ng, ['mg_c: HTTP 429']);
});
