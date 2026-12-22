// Ziyaretçi notları. Notlar önce yalnızca Melis'e görünür; onaylananlar masada herkese açılır.
import { createHash, randomBytes } from 'node:crypto';
import { json, okOrigin, readToken } from './core.js';
const COLORS = ['#ffe08a', '#ffc9d3', '#c9e6d2', '#cfdcf7'], MAX = 500, PER_HOUR = 5;
const line = (s, n) => String(s ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, n);

export async function handleNotes(req, { notes, creds, ip = '?' }) {
  const act = new URL(req.url).searchParams.get('do');
  if (req.method === 'GET' && act === 'durum') return json(200, { open: !!notes, state: (notes && (await notes.state())) || { mode: 'auto' } });
  if (!notes) return json(503, { error: 'closed' });
  if (req.method === 'GET' && act === 'list') return json(200, { notes: (await notes.all()).filter((n) => n.ok && n.show).sort((a, b) => b.at - a.at).slice(0, 40).map(({ id, name, text, color, at }) => ({ id, name, text, color, at })) });
  if (req.method === 'GET' && act === 'gunluk') return json(200, { posts: notes.posts ? await notes.posts() : [] });
  if (req.method === 'GET' && act === 'all') return readToken(req, creds()) ? json(200, { notes: (await notes.all()).sort((a, b) => b.at - a.at) }) : json(401, { error: 'login' });
  if (req.method !== 'POST') return json(405, { error: 'method' });
  if (!okOrigin(req)) return json(403, { error: 'origin' });
  let b; try { b = await req.json(); } catch { return json(400, { error: 'json' }); }
  if (!b || typeof b !== 'object') return json(400, { error: 'json' });
  if (act === 'add') {
    if (b.site) return json(200, {}); // yalnızca robotların doldurduğu gizli alan
    const text = line(b.text, 280), name = line(b.name, 40).replace(/\n/g, ' ');
    if (text.length < 2) return json(400, { error: 'empty' });
    // Adres saklanmaz; yalnızca saatlik sınır için özeti kullanılır.
    if ((await notes.hit(createHash('sha256').update(`lokum:${ip}`).digest('hex').slice(0, 20))) > PER_HOUR) return json(429, { error: 'many' });
    if ((await notes.count()) >= MAX) return json(503, { error: 'closed' });
    const id = Date.now().toString(36) + randomBytes(4).toString('hex');
    await notes.put({ id, name, text, color: COLORS.includes(b.color) ? b.color : COLORS[0], show: b.show !== false, ok: false, at: Date.now() });
    return json(200, { id });
  }
  if (!readToken(req, creds())) return json(401, { error: 'login' });
  if (act === 'durum') {
    const mode = ['home', 'out', 'sleep'].includes(b.mode) ? b.mode : 'auto', state = { mode };
    if (mode !== 'auto') state.note = line(b.note, 60).replace(/\n/g, ' ');
    if (mode === 'home') state.until = Date.now() + Math.min(12, Math.max(1, +b.hours || 2)) * 36e5;
    await notes.setState(state); return json(200, { open: true, state });
  }
  const n = (await notes.all()).find((x) => x.id === b.id); if (!n) return json(404, { error: 'missing' });
  if (act === 'set') { await notes.put({ ...n, ok: !!b.ok }); return json(200, {}); }
  if (act === 'delete') { await notes.del(n.id); return json(200, {}); }
  return json(404, { error: 'action' });
}
// Canlı site: Upstash Redis (Vercel Marketplace). Ayar yoksa notlar kapalıdır, ziyaretçiye e-posta önerilir.
export function redis(url, token, fetcher = fetch) {
  if (!url || !token) return null;
  const run = async (...cmd) => { const r = await fetcher(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(cmd) }), d = await r.json(); if (!r.ok || d.error) throw new Error(`Redis: ${d.error || r.status}`); return d.result; };
  return {
    all: async () => (await run('HVALS', 'lokum:notlar')).map((s) => JSON.parse(s)), count: () => run('HLEN', 'lokum:notlar'),
    put: (n) => run('HSET', 'lokum:notlar', n.id, JSON.stringify(n)), del: (id) => run('HDEL', 'lokum:notlar', id),
    posts: async () => (await run('HVALS', 'lokum:gunluk')).map((s) => JSON.parse(s)), post: (p) => run('HSET', 'lokum:gunluk', p.id, JSON.stringify(p)), unpost: (id) => run('HDEL', 'lokum:gunluk', id),
    state: async () => JSON.parse((await run('GET', 'lokum:durum')) || 'null'), setState: (s) => run('SET', 'lokum:durum', JSON.stringify(s)),
    hit: async (k, sec = 3600) => { await run('SET', `lokum:sinir:${k}`, 0, 'EX', sec, 'NX'); return run('INCR', `lokum:sinir:${k}`); },
  };
}
