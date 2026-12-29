/* 動画（img/play/*.mp4）を、頼まれたところだけ切り出して返す。
   iPhone の Safari は動画を「何バイト目から何バイト目まで」と分けて頼む。Cloudflare のファイル置き場は
   この頼み方に答えず、いつも全部を返すので、これがないと iPhone で動画が動かない。
   ここを通るのは wrangler.jsonc の run_worker_first に書いた動画だけ（1日10万回まで無料。
   こえた日は動画が出ず、止まった絵のままになる。ゲームには影響しない）。 */

/* 'bytes=0-99' と全体の長さ → [はじめ, おわり]。範囲の外なら null、分からない書き方なら undefined（全部を返す） */
export function span(h, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(h || '').trim());
  if (!m || (!m[1] && !m[2])) return undefined;
  if (!m[1]) return +m[2] && size ? [Math.max(0, size - +m[2]), size - 1] : null;   // 'bytes=-500' は、おわりの500バイト
  if (m[2] && +m[2] < +m[1]) return undefined;
  if (+m[1] >= size) return null;
  return [+m[1], m[2] ? Math.min(+m[2], size - 1) : size - 1];
}

export default {
  async fetch(req, env) {
    const want = req.method === 'GET' && req.headers.get('range');
    const res = await env.ASSETS.fetch(want ? new Request(req.url) : req);
    if (res.status !== 200) return res;
    const h = new Headers(res.headers);
    h.set('Accept-Ranges', 'bytes');
    if (!want) return new Response(res.body, { status: 200, headers: h });
    const all = await res.arrayBuffer(), size = all.byteLength, r = span(want, size);
    if (r === undefined) return new Response(all, { status: 200, headers: h });
    if (r === null) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    h.set('Content-Range', `bytes ${r[0]}-${r[1]}/${size}`);
    h.set('Content-Length', String(r[1] - r[0] + 1));
    return new Response(all.slice(r[0], r[1] + 1), { status: 206, headers: h });
  }
};
