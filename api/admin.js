// Vercel fonksiyonu. Gerekli ortam değişkenleri README'de.
import { handle } from '../server/core.js';
import { github } from '../server/github.js';
import { redis } from '../server/notes.js';
import { mergePosts } from '../src/posts.js';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
const e = process.env;
const creds = () => (e.ADMIN_USER && e.ADMIN_HASH && e.SESSION_SECRET ? { user: e.ADMIN_USER, hash: e.ADMIN_HASH, secret: e.SESSION_SECRET } : null);
const database = () => redis(e.KV_REST_API_URL || e.UPSTASH_REDIS_REST_URL, e.KV_REST_API_TOKEN || e.UPSTASH_REDIS_REST_TOKEN);
// GitHub anahtarı yoksa panel yine açılır: notlar, durum ve günlük çalışır, eşyalar yalnızca okunur.
// İçerik fonksiyonla birlikte paketlenen dosyadan okunur (vercel.json, includeFiles); böylece hangi adresten girildiği fark etmez.
const store = () => {
  if (e.GITHUB_TOKEN && e.GITHUB_REPO) return github({ token: e.GITHUB_TOKEN, repo: e.GITHUB_REPO, branch: e.GITHUB_BRANCH || 'main' });
  const db = database(), file = async () => JSON.parse(await readFile('public/content/custom.json', 'utf8'));
  if (!db) return { readOnly: true, load: file };
  return {
    readOnly: true, load: async () => { const [c, posts] = await Promise.all([file(), db.posts()]); return { ...c, posts: mergePosts(c.posts, posts) }; },
    post: db.post, drop: async (id) => ((await file()).posts?.some((p) => p.id === id) ? db.post({ id, gone: true }) : db.unpost(id)),
  };
};
// Şifre denemeleri veritabanında sayılır: sunucunun kaç kopyası çalışırsa çalışsın 15 dakikada en fazla 10. Adresin kendisi saklanmaz.
const limit = async (ip) => {
  const db = database(); if (!db) return false;
  try { return (await db.hit('giris:' + createHash('sha256').update(`lokum:${ip}`).digest('hex').slice(0, 20), 900)) > 10; } catch (err) { console.error(err); return false; }
};
const run = async (req) => {
  try { return await handle(req, { creds, store: store(), setup: null, limit, live: true, ip: (req.headers.get('x-forwarded-for') || '?').split(',')[0] }); }
  catch (err) { console.error(err); return new Response('{"error":"server"}', { status: 500, headers: { 'content-type': 'application/json' } }); }
};
export const GET = run, POST = run;
