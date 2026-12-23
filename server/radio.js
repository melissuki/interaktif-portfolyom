// Melis'in radyosu: Spotify'da o an ne çaldığını okur. Yalnızca "şu an çalan" izni istenir; siteden hiçbir şey çalınamaz ya da değiştirilemez.
// PKCE kullanıldığı için gizli anahtar yoktur. Yenileme anahtarı yalnızca veritabanında durur, tarayıcıya hiç gitmez.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { json, okOrigin, readToken } from './core.js';
const SCOPE = 'user-read-currently-playing', MONTHS6 = 180 * 864e5, FRESH = 8;
const sign = (s, secret) => createHmac('sha256', secret).update(`radyo:${s}`).digest('base64url');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && timingSafeEqual(x, y); };
const cookie = (v, age) => `lokum_radyo=${v}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=${age}`; // Lax: Spotify'dan dönüşte de gelsin
const text = (s) => String(s ?? '').slice(0, 300);
const from = (u, start) => (typeof u === 'string' && u.startsWith(start) ? u : undefined);

// Spotify'ın yanıtından yalnızca ekranda görünen alanlar alınır.
export function song(d, now = Date.now()) {
  const i = d?.item; if (!i?.name) return null;
  const pics = [...((i.album || i.show)?.images || i.images || [])].sort((a, b) => (a.width || 0) - (b.width || 0)), pic = pics.find((p) => p.width >= 160) || pics.at(-1);
  const url = from(i.external_urls?.spotify, 'https://open.spotify.com/'); if (!url) return null;
  return { title: text(i.name), by: text((i.artists || []).map((a) => a.name).join(', ') || i.show?.name), url, cover: from(pic?.url, 'https://i.scdn.co/'), left: Math.max(0, (i.duration_ms || 0) - (d.progress_ms || 0)), at: now };
}

export async function handleRadio(req, { db, creds, client, site, fetcher = fetch }) {
  const u = new URL(req.url), act = u.pathname.endsWith('/radyo-donus') ? 'donus' : u.searchParams.get('do'), c = creds();
  const back = `${site}/api/radyo-donus`, ready = !!(db && client && c);
  const form = (b) => fetcher('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: client, ...b }), signal: AbortSignal.timeout(6000) });

  if (req.method === 'GET' && !act) { // herkese açık: şu an ne çalıyor?
    const pub = (b) => json(200, b, { 'cache-control': 'public, max-age=0, s-maxage=5' });
    if (!ready) return pub({ on: false });
    const cached = await db.get('simdi'); if (cached) return pub(cached);
    const link = await db.get('bag'); if (!link?.refresh) return pub({ on: false });
    const last = await db.get('son'), off = { on: !!last, playing: false, ...(last ? { last } : {}) };
    const keep = async (b, sec) => { await db.set('simdi', b, sec); await db.set('yedek', b, sec + 20); return pub(b); };
    if (!(await db.lock('kilit', 10))) return pub((await db.get('yedek')) || off); // aynı anda tek istek Spotify'a gider
    try {
      let access = await db.get('erisim');
      if (!access) {
        const r = await form({ grant_type: 'refresh_token', refresh_token: link.refresh }), d = await r.json().catch(() => ({}));
        if (d.error === 'invalid_grant') { await db.set('bag', { expired: true }); return keep(off, 60); }
        if (!r.ok || !d.access_token) return keep(off, 30);
        if (d.refresh_token) await db.set('bag', { ...link, refresh: d.refresh_token });
        access = d.access_token; await db.set('erisim', access, Math.max(60, (d.expires_in || 3600) - 120));
      }
      const r = await fetcher('https://api.spotify.com/v1/me/player/currently-playing?additional_types=track,episode', { headers: { authorization: `Bearer ${access}` }, signal: AbortSignal.timeout(6000) });
      if (r.status === 204) return keep(off, FRESH);
      if (r.status === 401) { await db.del('erisim'); return keep(off, FRESH); }
      if (!r.ok) return keep(off, Math.min(3600, Math.max(30, +r.headers.get('retry-after') || 0)));
      const d = await r.json(), s = song(d);
      if (!s || !d.is_playing) return keep(off, FRESH);
      await db.set('son', { title: s.title, by: s.by, url: s.url, cover: s.cover });
      return keep({ on: true, playing: true, now: s }, FRESH);
    } catch (e) { console.error('radyo', e?.name); return keep(off, 30); } finally { await db.del('kilit'); }
  }

  if (req.method === 'GET' && act === 'donus') { // Spotify'dan dönüş
    const go = (r) => new Response(null, { status: 303, headers: { location: `${site}/?radyo=${r}`, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'set-cookie': cookie('', 0) } });
    if (!ready) return go('hata');
    const box = /(?:^|;\s*)lokum_radyo=([^;]+)/.exec(req.headers.get('cookie') || '')?.[1] || '', [state, verifier, until, sig] = box.split('.');
    if (!sig || !same(sig, sign(`${state}.${verifier}.${until}`, c.secret)) || +until < Date.now() || !same(state, u.searchParams.get('state') || '')) return go('hata');
    if (u.searchParams.get('error') || !u.searchParams.get('code')) return go('vazgecti');
    try {
      const r = await form({ grant_type: 'authorization_code', code: u.searchParams.get('code'), redirect_uri: back, code_verifier: verifier }), d = await r.json();
      if (!r.ok || !d.refresh_token) return go('hata');
      await db.set('bag', { refresh: d.refresh_token, until: Date.now() + MONTHS6 }); await db.set('erisim', d.access_token, Math.max(60, (d.expires_in || 3600) - 120)); await db.del('simdi');
      return go('tamam');
    } catch (e) { console.error('radyo', e?.name); return go('hata'); }
  }

  // Buradan sonrası yalnızca Melis için.
  if (req.method === 'GET' && act === 'durum') {
    if (!readToken(req, c)) return json(401, { error: 'login' });
    const b = ready ? await db.get('bag') : null; return json(200, { ready, back, connected: !!b?.refresh, expired: !!b?.expired, until: b?.until });
  }
  if (req.method !== 'POST') return json(405, { error: 'method' });
  if (!okOrigin(req)) return json(403, { error: 'origin' });
  if (!readToken(req, c)) return json(401, { error: 'login' });
  if (!ready) return json(503, { error: 'closed' });
  if (act === 'bagla') {
    if (new URL(site).host !== req.headers.get('host')) return json(409, { error: 'host', site });
    const state = randomBytes(18).toString('base64url'), verifier = randomBytes(48).toString('base64url'), p = `${state}.${verifier}.${Date.now() + 6e5}`;
    const q = new URLSearchParams({ client_id: client, response_type: 'code', redirect_uri: back, scope: SCOPE, state, code_challenge_method: 'S256', code_challenge: createHash('sha256').update(verifier).digest('base64url') });
    return json(200, { url: `https://accounts.spotify.com/authorize?${q}` }, { 'set-cookie': cookie(`${p}.${sign(p, c.secret)}`, 600) });
  }
  if (act === 'kopar') { for (const k of ['bag', 'erisim', 'simdi', 'yedek', 'son']) await db.del(k); return json(200, {}); }
  return json(404, { error: 'action' });
}
export function radioDb(url, token, fetcher = fetch) {
  if (!url || !token) return null;
  const run = async (...cmd) => { const r = await fetcher(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(cmd) }), d = await r.json(); if (!r.ok || d.error) throw new Error(`Redis: ${d.error || r.status}`); return d.result; }, K = (k) => `lokum:radyo:${k}`;
  return { get: async (k) => JSON.parse((await run('GET', K(k))) || 'null'), set: (k, v, sec) => run('SET', K(k), JSON.stringify(v), ...(sec ? ['EX', sec] : [])), del: (k) => run('DEL', K(k)), lock: async (k, sec) => (await run('SET', K(k), '1', 'EX', sec, 'NX')) === 'OK' };
}
