// Vercel fonksiyonu: Melis'in radyosu.
import { handleRadio, radioDb } from '../server/radio.js';
const e = process.env;
const creds = () => (e.ADMIN_USER && e.ADMIN_HASH && e.SESSION_SECRET ? { user: e.ADMIN_USER, hash: e.ADMIN_HASH, secret: e.SESSION_SECRET } : null);
const run = async (req) => {
  try { return await handleRadio(req, { creds, db: radioDb(e.KV_REST_API_URL || e.UPSTASH_REDIS_REST_URL, e.KV_REST_API_TOKEN || e.UPSTASH_REDIS_REST_TOKEN) }); }
  catch (err) { console.error(err); return new Response('{"error":"server"}', { status: 500, headers: { 'content-type': 'application/json' } }); }
};
export const GET = run, POST = run;
