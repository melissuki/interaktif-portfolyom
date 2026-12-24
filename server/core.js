// Yönetim API'si. Hem geliştirme sunucusunda hem Vercel'de aynı kod çalışır; fark yalnızca "store" (nereye yazıldığı).
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { scrub } from './video.js';

const HOURS = 12, MAX_PHOTO = 3.5 * 1024 * 1024, MAX_VIDEO = 60e6, MAX_LIVE = 4.2e6;
export const json = (status, body, headers = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

export function hashPassword(pw, salt = randomBytes(16).toString('hex')) { return `${salt}:${scryptSync(pw, salt, 64).toString('hex')}`; }
const check = (pw, hash) => same(hashPassword(pw, hash.split(':')[0]), hash);
const sign = (s, secret) => createHmac('sha256', secret).update(s).digest('base64url');
const makeToken = (c) => { const p = Buffer.from(JSON.stringify({ u: c.user, e: Date.now() + HOURS * 36e5 })).toString('base64url'); return `${p}.${sign(p, c.secret)}`; };
export function readToken(req, c) {
  const t = /(?:^|;\s*)lokum=([^;]+)/.exec(req.headers.get('cookie') || '')?.[1]; if (!t || !c) return null;
  const [p, s] = t.split('.'); if (!p || !s || !same(s, sign(p, c.secret))) return null;
  try { const d = JSON.parse(Buffer.from(p, 'base64url')); return d.e > Date.now() && d.u === c.user ? d.u : null; } catch { return null; }
}
const cookie = (v, age, req) => `lokum=${v}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${new URL(req.url).protocol === 'https:' ? '; Secure' : ''}`;

// Yanlış şifre denemeleri: 5 hatadan sonra bir dakika bekletir.
const tries = new Map();
const blocked = (ip) => { const t = tries.get(ip); return t && t.n >= 5 && Date.now() - t.at < 60e3; };
const miss = (ip) => { const t = tries.get(ip); tries.set(ip, { n: t && Date.now() - t.at < 60e3 ? t.n + 1 : 1, at: Date.now() }); };

/* ---- içerik temizliği: yalnızca bilinen alanlar, makul uzunluklar, güvenli adresler ---- */
const LANGS = ['tr', 'en', 'es'];
const loc = (o, max = 4000) => { const r = {}; for (const l of LANGS) if (typeof o?.[l] === 'string' && o[l].trim()) r[l] = o[l].trim().slice(0, max); return Object.keys(r).length ? r : undefined; };
const url = (u) => { try { const x = new URL(u); return ['https:', 'http:', 'mailto:'].includes(x.protocol) ? x.href : undefined; } catch { return undefined; } };
export const PHOTO = /^content\/foto\/[a-z0-9-]{1,60}\.(jpg|png|webp|mp4)$/;
const list = (a, f, n) => { const r = (Array.isArray(a) ? a : []).slice(0, n).map(f).filter(Boolean); return r.length ? r : undefined; };
const fields = (o) => ({
  name: loc(o.name, 60), title: loc(o.title, 160), text: loc(o.text), quip: loc(o.quip, 160),
  links: list(o.links, (l) => { const u = url(l?.url); return u && { label: loc(l.label, 60) || { tr: 'Bağlantı', en: 'Link', es: 'Enlace' }, url: u }; }, 12),
  photos: list(o.photos, (p) => (PHOTO.test(p?.src) ? { src: p.src, poster: PHOTO.test(p.poster) && !p.poster.endsWith('.mp4') ? p.poster : undefined, cap: loc(p.cap, 200) } : null), 24),
  entries: list(o.entries, (e) => { const t = loc(e?.t, 160); return t && { t, s: loc(e.s, 160), x: loc(e.x, 1500), url: url(e.url) }; }, 40),
});
const ID = /^[a-z][a-z0-9-]{1,40}$/;
export function clean(c) {
  const out = { items: {}, added: [] };
  for (const [id, o] of Object.entries(c?.items || {}).slice(0, 60)) if (ID.test(id) && o && !['constructor', 'prototype'].includes(id)) { const f = JSON.parse(JSON.stringify(fields(o))); if (Object.keys(f).length) out.items[id] = f; }
  for (const o of (Array.isArray(c?.added) ? c.added : []).slice(0, 40)) if (/^x-[a-z0-9]{4,20}$/.test(o?.id)) out.added.push({ id: o.id, bg: /^#[0-9a-f]{6}$/i.test(o.bg) ? o.bg : '#c8203f', ...fields(o) });
  // Günlük paylaşımları; "to" bağlı olduğu kartın kimliği, boşsa kişisel.
  const posts = (Array.isArray(c?.posts) ? c.posts : []).filter((o) => /^g-[a-z0-9]{4,20}$/.test(o?.id) && /^\d{4}-\d{2}-\d{2}$/.test(o.at) && !Number.isNaN(Date.parse(o.at))).slice(0, 400);
  if (posts.length) out.posts = posts.map((o) => ({ id: o.id, at: o.at, to: ID.test(o.to) ? o.to : undefined, yerine: /^g-[a-z0-9]{4,20}$/.test(o.yerine) && o.yerine !== o.id ? o.yerine : undefined, title: loc(o.title, 160), text: loc(o.text, 6000), photos: fields(o).photos }));
  return JSON.parse(JSON.stringify(out));
}
export const photosOf = (c) => [...Object.values(c.items || {}), ...(c.added || []), ...(c.posts || [])].flatMap((i) => (i.photos || []).flatMap((p) => [p.src, p.poster]).filter(Boolean));
const kind = (b) => (b[0] === 0xff && b[1] === 0xd8 ? 'jpg' : b.subarray(0, 4).toString('hex') === '89504e47' ? 'png' : b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP' ? 'webp' : null);

// Başka bir siteden gelen istekleri reddet.
export const okOrigin = (req) => { const o = req.headers.get('origin'); try { return req.headers.get('x-lokum') === '1' && !!o && new URL(o).host === req.headers.get('host'); } catch { return false; } };

export async function handle(req, { store, creds, setup, limit, live = false, ip = '?' }) {
  const act = new URL(req.url).searchParams.get('do'), c = creds();
  if (req.method === 'GET' && act === 'session') return json(200, { api: true, live, configured: !!c, canSetup: !c && !!setup, diary: !!store.post, user: readToken(req, c) });
  if (req.method === 'GET' && act === 'content') return readToken(req, c) ? json(200, await store.load()) : json(401, { error: 'login' });
  if (req.method !== 'POST') return json(405, { error: 'method' });
  if (!okOrigin(req)) return json(403, { error: 'origin' });
  if (act === 'video') { // gövde videonun kendisi
    if (!readToken(req, c)) return json(401, { error: 'login' });
    if (store.readOnly) return json(503, { error: 'norepo' });
    const raw = Buffer.from(await req.arrayBuffer());
    if (raw.length > (live ? MAX_LIVE : MAX_VIDEO)) return json(413, { error: live ? 'vlive' : 'vsize' });
    let v; try { v = scrub(raw); } catch { return json(400, { error: 'vtype' }); }
    if (!/^avc/.test(v.codec)) return json(400, { error: 'vtype' }); // her tarayıcıda açılan tek biçim H.264
    const src = `content/foto/${Date.now().toString(36)}-${randomBytes(4).toString('hex')}.mp4`;
    return json(200, { src, ...(await store.photo(src, v.buf)) });
  }
  let body; try { body = await req.json(); } catch { return json(400, { error: 'json' }); }
  if (!body || typeof body !== 'object') return json(400, { error: 'json' });

  if (act === 'setup') {
    if (c || !setup) return json(403, { error: 'configured' });
    const user = String(body.user || '').trim(), pw = String(body.password || '');
    if (!/^[^\s:]{3,40}$/.test(user) || pw.length < 10) return json(400, { error: 'weak' });
    const n = { user, hash: hashPassword(pw), secret: randomBytes(32).toString('hex') }; setup(n);
    return json(200, { user }, { 'set-cookie': cookie(makeToken(n), HOURS * 3600, req) });
  }
  if (act === 'login') {
    if (!c) return json(403, { error: 'unconfigured' });
    if (blocked(ip) || (limit && (await limit(ip)))) return json(429, { error: 'wait' });
    const okPw = check(String(body.password || '').slice(0, 200), c.hash), okUser = same(String(body.user || '').trim(), c.user);
    if (!okPw || !okUser) { miss(ip); return json(401, { error: 'wrong' }); }
    tries.delete(ip);
    return json(200, { user: c.user }, { 'set-cookie': cookie(makeToken(c), HOURS * 3600, req) });
  }
  if (act === 'logout') return json(200, {}, { 'set-cookie': cookie('', 0, req) });
  if (!readToken(req, c)) return json(401, { error: 'login' });
  // Canlı panelden günlük: her yazı tek başına kaydedilir, açık kalmış eski bir sekme ötekileri silemez.
  if (act === 'post' && store.post) {
    if (body.del !== undefined) { if (!/^g-[a-z0-9]{4,20}$/.test(body.del)) return json(400, { error: 'json' }); await store.drop(body.del); return json(200, await store.load()); }
    const p = clean({ posts: [body.post] }).posts?.[0]; if (!p || !(p.text || p.photos)) return json(400, { error: 'json' });
    const old = (await store.load()).posts || []; if (old.length >= 400 && !old.some((x) => x.id === p.id)) return json(503, { error: 'full' });
    await store.post(p); return json(200, await store.load());
  }
  if (store.readOnly && (act === 'photo' || act === 'content')) return json(503, { error: 'norepo' });
  if (act === 'photo') {
    const buf = Buffer.from(String(body.data || ''), 'base64'), ext = kind(buf);
    if (!ext) return json(400, { error: 'type' });
    if (buf.length > MAX_PHOTO) return json(413, { error: 'size' });
    const src = `content/foto/${Date.now().toString(36)}-${randomBytes(4).toString('hex')}.${ext}`;
    return json(200, { src, ...(await store.photo(src, buf)) });
  }
  if (act === 'content') { const next = clean(body.content); await store.save(next, Array.isArray(body.blobs) ? body.blobs : []); return json(200, next); }
  return json(404, { error: 'action' });
}
