// Melis'in radyosu. Mac'teki küçük yardımcı (mac/radyo.swift) Spotify'da şarkı değişince buraya imzalı bir haber gönderir.
// Açık anahtar gizli değildir: yalnızca imzayı doğrular. İmzalayan anahtar Melis'in Mac'inden hiç çıkmaz.
import { createPublicKey, verify } from 'node:crypto';
import { json, okOrigin, readToken } from './core.js';
export const MAC = 'WJou4Y64ESoygGHik+GhVLSJmjtYxFeVz0NUsrLirn0=';
const text = (s) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, 300);
const real = (body, sig, pub) => { try { return verify(null, Buffer.from(body), createPublicKey({ key: { kty: 'OKP', crv: 'Ed25519', x: Buffer.from(pub, 'base64').toString('base64url') }, format: 'jwk' }), Buffer.from(sig || '', 'base64')); } catch { return false; } };
// Kapağın adresi Spotify'ın herkese açık önizleme servisinden gelir.
async function cover(url, fetcher) {
  try { const r = await fetcher(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`, { signal: AbortSignal.timeout(4000) }), h = /^https:\/\/[a-z0-9.-]+\/image\/([a-f0-9]{40})$/.exec((await r.json()).thumbnail_url)?.[1]; return h && `https://i.scdn.co/image/${h}`; } catch { return undefined; }
}

export async function handleRadio(req, { db, creds, fetcher = fetch, pub = MAC }) {
  const act = new URL(req.url).searchParams.get('do'), c = creds(), now = Date.now();
  if (req.method === 'GET' && !act) { // herkese açık: şu an ne çalıyor?
    const out = (b) => json(200, b, { 'cache-control': 'public, max-age=0, s-maxage=5' });
    const s = db && await db.get('son'); if (!s?.title || await db.get('kapali')) return out({ on: false });
    const { title, by, url, cover, until } = s;
    return out(until > now ? { on: true, playing: true, now: { title, by, url, cover, left: until - now, at: now } } : { on: true, playing: false, last: { title, by, url, cover } });
  }
  if (req.method === 'POST' && act === 'yayin') { // Mac'ten gelen haber
    if (!db) return json(503, { error: 'closed' });
    const raw = await req.text(); if (raw.length > 4000 || !real(raw, req.headers.get('x-imza'), pub)) return json(401, { error: 'sign' });
    let b; try { b = JSON.parse(raw); } catch { return json(400, { error: 'bad' }); }
    if (!(Math.abs(now - b.t) < 12e4)) return json(401, { error: 'time' });
    if (b.t <= ((await db.get('an')) || 0)) return json(409, { error: 'old' }); // aynı ya da eski haber yeniden gönderilemez
    await db.set('an', b.t); if (await db.get('kapali')) return json(200, {});
    const old = await db.get('son'), m = /^spotify:(track|episode):([A-Za-z0-9]{22})$/.exec(b.id || '');
    if (!b.on || !m || !text(b.title)) { if (old) await db.set('son', { ...old, until: 0 }); return json(200, {}); }
    const url = `https://open.spotify.com/${m[1]}/${m[2]}`, left = Math.min(Math.max(+b.left || 0, 0), 6 * 36e5);
    await db.set('son', { title: text(b.title), by: text(b.by), url, cover: (old?.url === url && old.cover) || await cover(url, fetcher), until: now + left + 4000 });
    return json(200, {});
  }
  // Buradan sonrası yalnızca Melis için.
  if (req.method === 'GET' && act === 'durum') {
    if (!readToken(req, c)) return json(401, { error: 'login' });
    return json(200, { ready: !!db, off: !!(db && await db.get('kapali')), seen: db ? await db.get('an') : null });
  }
  if (req.method !== 'POST') return json(405, { error: 'method' });
  if (!okOrigin(req)) return json(403, { error: 'origin' });
  if (!readToken(req, c)) return json(401, { error: 'login' });
  if (!db) return json(503, { error: 'closed' });
  if (act === 'kapat') { await db.set('kapali', true); await db.del('son'); return json(200, {}); }
  if (act === 'ac') { await db.del('kapali'); return json(200, {}); }
  return json(404, { error: 'action' });
}
export function radioDb(url, token, fetcher = fetch) {
  if (!url || !token) return null;
  const run = async (...cmd) => { const r = await fetcher(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(cmd) }), d = await r.json(); if (!r.ok || d.error) throw new Error(`Redis: ${d.error || r.status}`); return d.result; }, K = (k) => `lokum:radyo:${k}`;
  return { get: async (k) => JSON.parse((await run('GET', K(k))) || 'null'), set: (k, v) => run('SET', K(k), JSON.stringify(v)), del: (k) => run('DEL', K(k)) };
}
