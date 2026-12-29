import test from 'node:test';
import assert from 'node:assert/strict';
import { own, plan } from './upload.mjs';

const now = Date.parse('2027-01-01T00:00:00Z');
const ok = { VIDEO_URL: 'https://buffer-media-uploads.s3.amazonaws.com/a/b', TITLE: '題名', DESCRIPTION: '1行目\\n2行目', PUBLISH_AT: '2027-01-01T19:18:00+09:00' };

test('日本時間の予約になり、公開までは非公開', () => {
  const { body } = plan(ok, now);
  assert.equal(body.status.publishAt, '2027-01-01T10:18:00.000Z');
  assert.equal(body.status.privacyStatus, 'private');
  assert.equal(body.snippet.description, '1行目\n2行目');
});

for (const [name, bad] of Object.entries({
  '知らない置き場所': { VIDEO_URL: 'https://example.com/a.mp4' },
  '長い題名': { TITLE: 'あ'.repeat(101) },
  '時差なし': { PUBLISH_AT: '2027-01-01T19:18:00' },
  '過ぎた日時': { PUBLISH_AT: '2026-12-31T19:18:00+09:00' },
})) test(`${name}は断る`, () => assert.throws(() => plan({ ...ok, ...bad }, now)));

test('違うチャンネルなら、名前を出さずに止める', () => {
  assert.throws(() => own({ id: 'UCother', snippet: { title: '別の名前' } }), e => !e.message.includes('別の名前'));
  assert.ok(own({ id: 'UChjaoxZcGVVw0aqgclSEx4A' }));
});
