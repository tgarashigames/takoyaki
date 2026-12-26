// 全ページの確認。ゲームの中身は遊ばず、「開けるか」「入れ忘れがないか」だけを見る。
//   node .github/pages/check.mjs            ファイルの確認だけ（何も入れなくてよい）
//   node .github/pages/check.mjs --browser  ブラウザでも全ページをひらく（playwright-core が必要）
// 使うブラウザは PW_CHANNEL（chrome / msedge）。省略すると chrome。
// 広告・解析・Firebase への通信は止めるので、本番のランキングや部屋には何も書かない。
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SITE = 'https://tgarashigames.com';
const bad = [];
const ng = (where, what) => bad.push(`${where}: ${what}`);
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

function walk(dir = '') {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(e => {
    if (e.name.startsWith('.') || e.name === 'node_modules') return [];
    const f = path.posix.join(dir, e.name);
    return e.isDirectory() ? walk(f) : e.name.endsWith('.html') ? [f] : [];
  });
}
/** サイトの中の住所 → ファイル。外のサイトなら null */
function toFile(url, from) {
  const u = new URL(url, `${SITE}/${from}`);
  if (u.origin !== SITE) return null;
  const p = decodeURIComponent(u.pathname).slice(1);
  return p === '' || p.endsWith('/') ? p + 'index.html' : p;
}
const isFile = f => fs.existsSync(path.join(ROOT, f)) && fs.statSync(path.join(ROOT, f)).isFile();

// ---- 1. ファイルの確認 ----
const pages = walk();
const isPrivate = html => /<meta[^>]+name="robots"[^>]+noindex/.test(html);
for (const f of pages) {
  const html = read(f);
  if (!/<title>[^<]+<\/title>/.test(html)) ng(f, '<title> がない');
  if (!isPrivate(html) && !/<meta[^>]+name="description"[^>]+content="[^"]+"/.test(html)) ng(f, 'description がない');
  // スクリプトの中で組み立てる住所は見ない
  const plain = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, s => s.slice(0, s.indexOf('>') + 1)).replace(/<style\b[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  const urls = [...plain.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map(m => m[1]);
  const at = (html.match(/<base[^>]+href="([^"]+)"/) || [])[1]; // <base> があるページは、そこから数える
  const from = at ? new URL(at, `${SITE}/${f}`).pathname.slice(1) : f;
  const og = plain.match(/property="og:image" content="([^"]+)"/);
  if (og) urls.push(og[1]);
  for (const u of urls) {
    if (/^(#|data:|mailto:|tel:|javascript:)/.test(u)) continue;
    const t = toFile(u.replace(/&amp;/g, '&'), from);
    if (t && !isFile(t)) ng(f, `リンク先のファイルがない → ${u}`);
  }
}

const inMap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => toFile(m[1], ''));
for (const f of inMap) {
  if (!f || !isFile(f)) ng('sitemap.xml', `ページがない → ${f}`);
  else if (isPrivate(read(f))) ng('sitemap.xml', `noindex のページが載っている → ${f}`);
}

const win = {};
new Function('window', read('games.js'))(win);
for (const g of win.TG_GAMES.filter(x => x.live).flatMap(x => [x, ...(x.items || [])])) {
  const f = toFile(g.url, '');
  if (f && !isFile(f)) { ng('games.js', `${g.id} のページがない → ${g.url}`); continue; }
  if (f && isPrivate(read(f))) ng('games.js', `${g.id} はトップに出ているのに noindex`);
  if (f && !inMap.includes(f)) ng('games.js', `${g.id} が sitemap.xml にない`);
  for (const k of ['icon', 'thumb']) if (g[k] && !isFile(g[k])) ng('games.js', `${g.id} の ${k} がない → ${g[k]}`);
  if (g.clip) for (const x of ['mp4', 'webp']) if (!isFile(`img/play/${g.id}.${x}`)) ng('games.js', `${g.id} の映像がない → img/play/${g.id}.${x}`);
}
console.log(`ファイルの確認: ${pages.length}ページ、サイトマップ ${inMap.length}件`);

// ---- 2. ブラウザで全ページをひらく ----
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', mp3: 'audio/mpeg', mp4: 'video/mp4', xml: 'text/xml' };
const PASS = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)\//; // ページを動かすのに要るものだけ通す

async function browse() {
  const req = createRequire(process.env.PW_DIR ? pathToFileURL(path.join(process.env.PW_DIR, 'x.js')) : import.meta.url);
  const { chromium } = req('playwright-core');
  const server = http.createServer((q, s) => {
    const f = toFile(q.url, '');
    if (!f || f.split('/').includes('..') || !isFile(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': TYPE[f.split('.').pop()] || 'application/octet-stream' });
    fs.createReadStream(path.join(ROOT, f)).pipe(s);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome', args: ['--enable-unsafe-swiftshader'] });

  async function open(f) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await ctx.newPage(), seen = new Set();
    await page.route('**/*', r => {
      const u = r.request().url();
      return u.startsWith(base) || PASS.test(u) || /^(data|blob):/.test(u) ? r.continue() : r.abort();
    });
    page.on('pageerror', e => seen.add(`エラー → ${String(e.message).split('\n')[0]}`));
    page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400 && !r.url().endsWith('/favicon.ico')) seen.add(`読み込めない → ${r.url().slice(base.length)}`); });
    try {
      await page.goto(base + f.replace(/index\.html$/, ''), { waitUntil: 'load', timeout: 45e3 });
      await page.waitForTimeout(2000);
      if (!(await page.evaluate(() => document.body && (document.body.innerText.trim() || document.querySelector('canvas,svg,img,iframe'))))) seen.add('何も表示されていない');
    } catch (e) { seen.add(`ひらけない → ${String(e.message).split('\n')[0]}`); }
    await ctx.close();
    return [...seen];
  }
  const list = [...pages];
  await Promise.all([0, 1, 2].map(async () => {
    for (let f; (f = list.shift());) {
      let r = await open(f);
      if (r.length) r = await open(f); // 外の回線のゆらぎで落とさないよう、もう一度だけ
      r.forEach(x => ng(f, x));
    }
  }));
  await browser.close();
  server.close();
  console.log(`画面の確認: ${pages.length}ページ`);
}
if (process.argv.includes('--browser')) await browse();

if (bad.length) {
  for (const b of bad) console.log(process.env.GITHUB_ACTIONS ? `::error::${b}` : `NG ${b}`);
  console.log(`${bad.length}件、直すところがあります`);
  process.exit(1);
}
console.log('問題ありません');
