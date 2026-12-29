// YouTube に動画を上げて、公開日時を予約する。外の部品は使わない。
//   node upload.mjs verify   つながるか、どのチャンネルかを見るだけ
//   node upload.mjs list     上げた動画の最新10本と、公開の状態を見る
//   node upload.mjs upload   環境変数 VIDEO_URL / TITLE / DESCRIPTION / PUBLISH_AT で1本予約する
// 鍵：YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN（GitHub の Secrets）
import { pathToFileURL } from 'node:url';

const API = 'https://www.googleapis.com/youtube/v3';
const CHANNEL = 'UC3qL6yvL6W8fbk2gBosHPVA'; // とうがらしGAMES🌶️。ほかのチャンネルにつながったら止める
const HOSTS = ['buffer-media-uploads.s3.amazonaws.com', 'tgarashigames.com'];

/** 入力を確かめて、YouTube に渡す形にする。おかしければ止める。 */
export function plan({ VIDEO_URL, TITLE, DESCRIPTION = '', PUBLISH_AT }, now = Date.now()) {
  const url = new URL(VIDEO_URL);
  if (url.protocol !== 'https:' || !HOSTS.includes(url.hostname)) throw Error('動画の置き場所が決めた所ではない');
  const title = (TITLE || '').trim();
  if (!title || [...title].length > 100 || /[<>]/.test(title)) throw Error('タイトルは1〜100文字で、<>は使えない');
  const description = DESCRIPTION.replaceAll('\\n', '\n').trim();
  if (Buffer.byteLength(description) > 5000 || /[<>]/.test(description)) throw Error('説明が長すぎるか、<>が入っている');
  if (!/(Z|[+-]\d\d:\d\d)$/.test(PUBLISH_AT || '')) throw Error('公開日時には +09:00 のような時差を付ける');
  const at = Date.parse(PUBLISH_AT);
  if (!(at > now + 15 * 60e3)) throw Error('公開日時は15分以上先にする');
  return {
    url: url.href,
    body: {
      snippet: { title, description, categoryId: '20', defaultLanguage: 'ja', defaultAudioLanguage: 'ja' },
      status: { privacyStatus: 'private', publishAt: new Date(at).toISOString(), selfDeclaredMadeForKids: false },
    },
  };
}

async function call(url, opt = {}, token) {
  const r = await fetch(url, { ...opt, headers: { ...opt.headers, ...(token && { authorization: `Bearer ${token}` }) } });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw Error(`${r.status} ${typeof e.error === 'string' ? e.error : ''} ${e.error_description || e.error?.message || ''}`);
  }
  return r;
}

async function login(env) {
  for (const k of ['YT_CLIENT_ID', 'YT_CLIENT_SECRET', 'YT_REFRESH_TOKEN']) if (!env[k]) throw Error(`${k} がまだない`);
  // 貼り間違いに気づけるように、形だけ見る（中身は書かない）
  if (!env.YT_CLIENT_ID.trim().endsWith('.apps.googleusercontent.com')) throw Error('YT_CLIENT_ID の形が違う');
  if (!env.YT_CLIENT_SECRET.trim().startsWith('GOCSPX-')) throw Error('YT_CLIENT_SECRET の形が違う');
  if (!env.YT_REFRESH_TOKEN.trim().startsWith('1//')) throw Error('YT_REFRESH_TOKEN の形が違う（Access token ではなく Refresh token を入れる）');
  const r = await call('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ client_id: env.YT_CLIENT_ID.trim(), client_secret: env.YT_CLIENT_SECRET.trim(), refresh_token: env.YT_REFRESH_TOKEN.trim(), grant_type: 'refresh_token' }),
  });
  return (await r.json()).access_token;
}

const get = async (path, token) => (await call(`${API}/${path}`, {}, token)).json();

/** 記録はだれでも見られるので、違うチャンネルの名前や動画は書かずに止める。 */
export function own(c) {
  if (c.id !== CHANNEL) throw Error(/とうがらし/.test(c.snippet?.title) ? `名前は合うが、別のチャンネル（${c.id}）につながっている` : 'とうがらしGAMES🌶️ではないチャンネルにつながっている');
  return c;
}

async function channel(token) {
  const c = (await get('channels?part=snippet,contentDetails&mine=true', token)).items?.[0];
  if (!c) throw Error('このアカウントにチャンネルがない');
  return own(c);
}

async function recent(token, c, n) {
  const l = await get(`playlistItems?part=contentDetails&maxResults=${n}&playlistId=${c.contentDetails.relatedPlaylists.uploads}`, token);
  const ids = l.items.map(i => i.contentDetails.videoId);
  return ids.length ? (await get(`videos?part=snippet,status&id=${ids.join()}`, token)).items : [];
}

const line = v => `${v.id} ${v.status.privacyStatus} ${v.status.publishAt || ''} ${v.snippet.title}`;

async function main(cmd, env) {
  const p = cmd === 'upload' ? plan(env) : null;
  const token = await login(env);
  const c = await channel(token);
  console.log('チャンネル：', c.snippet.title);
  if (cmd === 'verify') return;
  if (cmd === 'list') return (await recent(token, c, 10)).forEach(v => console.log(line(v)));
  if (cmd !== 'upload') throw Error('verify / list / upload のどれか');
  const same = (await recent(token, c, 50)).find(v => v.snippet.title === p.body.snippet.title);
  if (same) throw Error(`同じ題名の動画がもうある：${line(same)}`);
  const video = Buffer.from(await (await call(p.url)).arrayBuffer());
  if (video.toString('latin1', 4, 8) !== 'ftyp') throw Error('mp4 ではない');
  const start = await call('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=UTF-8', 'x-upload-content-type': 'video/mp4', 'x-upload-content-length': String(video.length) },
    body: JSON.stringify(p.body),
  }, token);
  const v = await (await call(start.headers.get('location'), { method: 'PUT', headers: { 'content-type': 'video/mp4' }, body: video }, token)).json();
  console.log('予約した：', line(v));
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href)
  main(process.argv[2], process.env).catch(e => { console.error(`失敗：${e.message}`); process.exit(1); });
