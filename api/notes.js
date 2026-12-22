// Vercel fonksiyonu: ziyaretçi notları.
import { handleNotes, redis } from '../server/notes.js';
const e = process.env;
const creds = () => (e.ADMIN_USER && e.ADMIN_HASH && e.SESSION_SECRET ? { user: e.ADMIN_USER, hash: e.ADMIN_HASH, secret: e.SESSION_SECRET } : null);
const run = async (req) => {
  try { return await handleNotes(req, { creds, notes: redis(e.KV_REST_API_URL || e.UPSTASH_REDIS_REST_URL, e.KV_REST_API_TOKEN || e.UPSTASH_REDIS_REST_TOKEN), ip: (req.headers.get('x-forwarded-for') || '?').split(',')[0] }); }
  catch (err) { console.error(err); return new Response('{"error":"server"}', { status: 500, headers: { 'content-type': 'application/json' } }); }
};
export const GET = run, POST = run;
