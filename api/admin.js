// Vercel fonksiyonu. Gerekli ortam değişkenleri README'de.
import { handle } from '../server/core.js';
import { github } from '../server/github.js';
const e = process.env;
const creds = () => (e.ADMIN_USER && e.ADMIN_HASH && e.SESSION_SECRET ? { user: e.ADMIN_USER, hash: e.ADMIN_HASH, secret: e.SESSION_SECRET } : null);
// GitHub anahtarı yoksa panel yine açılır: notlar ve durum çalışır, içerik yalnızca okunur.
const store = (req) => (e.GITHUB_TOKEN && e.GITHUB_REPO ? github({ token: e.GITHUB_TOKEN, repo: e.GITHUB_REPO, branch: e.GITHUB_BRANCH || 'main' }) : {
  readOnly: true, load: async () => { const r = await fetch(new URL('/content/custom.json', req.url)); return r.ok ? r.json() : { items: {}, added: [] }; },
});
const run = async (req) => {
  try { return await handle(req, { creds, store: store(req), setup: null, live: true, ip: (req.headers.get('x-forwarded-for') || '?').split(',')[0] }); }
  catch (err) { console.error(err); return new Response('{"error":"server"}', { status: 500, headers: { 'content-type': 'application/json' } }); }
};
export const GET = run, POST = run;
