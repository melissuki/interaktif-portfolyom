// Geliştirme sunucusunda /api/admin: içerik public/content altına yazılır, giriş bilgisi .env.admin dosyasında durur.
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { handle, json, okOrigin, photosOf, PHOTO, readToken } from './core.js';
import { receive } from './video.js';
import { handleNotes } from './notes.js';

export default function admin() {
  return {
    name: 'lokum-admin',
    configureServer(server) {
      const root = server.config.root, pub = join(root, 'public'), file = join(pub, 'content/custom.json'), env = process.env.LOKUM_ENV || join(root, '.env.admin');
      const load = () => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { items: {}, added: [] });
      const creds = () => {
        if (!existsSync(env)) return null;
        const e = Object.fromEntries(readFileSync(env, 'utf8').split('\n').filter((l) => /^\w+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));
        return e.ADMIN_USER && e.ADMIN_HASH && e.SESSION_SECRET ? { user: e.ADMIN_USER, hash: e.ADMIN_HASH, secret: e.SESSION_SECRET } : null;
      };
      const setup = (c) => writeFileSync(env, `# Yönetim girişi. Bu dosyayı kimseyle paylaşma ve GitHub'a yükleme.\nADMIN_USER=${c.user}\nADMIN_HASH=${c.hash}\nSESSION_SECRET=${c.secret}\n`, { mode: 0o600 });
      const fresh = new Set(); // yüklenip henüz kaydedilmemiş fotoğraflar
      const store = {
        load: async () => load(),
        photo: async (src, buf) => { mkdirSync(dirname(join(pub, src)), { recursive: true }); writeFileSync(join(pub, src), buf); fresh.add(src); return {}; },
        save: async (next) => {
          const keep = new Set(photosOf(next)), old = photosOf(load());
          mkdirSync(dirname(file), { recursive: true }); writeFileSync(file + '.tmp', JSON.stringify(next, null, 2) + '\n'); renameSync(file + '.tmp', file);
          for (const p of new Set([...old, ...fresh])) if (!keep.has(p) && PHOTO.test(p)) rmSync(join(pub, p), { force: true });
          fresh.clear();
        },
      };
      // Ziyaretçi notları public dışında durur, tarayıcıya dosya olarak verilmez.
      const nfile = join(root, '.notlar/notlar.json'), nload = () => (existsSync(nfile) ? JSON.parse(readFileSync(nfile, 'utf8')) : []), hits = new Map();
      const nsave = (a) => { mkdirSync(dirname(nfile), { recursive: true }); writeFileSync(nfile + '.tmp', JSON.stringify(a, null, 2)); renameSync(nfile + '.tmp', nfile); };
      const sfile = join(root, '.notlar/durum.json');
      const notes = {
        state: async () => (existsSync(sfile) ? JSON.parse(readFileSync(sfile, 'utf8')) : null), setState: async (s) => { mkdirSync(dirname(sfile), { recursive: true }); writeFileSync(sfile, JSON.stringify(s)); },
        all: async () => nload(), count: async () => nload().length, put: async (n) => nsave([...nload().filter((x) => x.id !== n.id), n]), del: async (id) => nsave(nload().filter((x) => x.id !== id)),
        hit: async (k) => { const h = hits.get(k), v = h && Date.now() - h.at < 36e5 ? { ...h, n: h.n + 1 } : { n: 1, at: Date.now() }; hits.set(k, v); return v.n; },
      };
      const serve = (path, run) => server.middlewares.use(path, async (req, res) => {
        try {
          const headers = new Headers(); for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
          const link = `http://${req.headers.host}${req.originalUrl}`, chunks = []; let size = 0;
          // Video büyük olabilir: önce kimin gönderdiğine bakılır, sonra diske alınır.
          if (path === '/api/admin' && req.method === 'POST' && new URL(link).searchParams.get('do') === 'video') {
            const who = new Request(link, { headers }); let r = null;
            if (!okOrigin(who)) r = json(403, { error: 'origin' }); else if (!readToken(who, creds())) r = json(401, { error: 'login' });
            else try { const v = await receive(req); headers.delete('content-length'); r = await run(new Request(link, { method: 'POST', headers, body: v }), '', true); } catch (e) { if (!['vtype', 'vsize'].includes(e.code)) throw e; r = json(e.code === 'vsize' ? 413 : 400, { error: e.code }); }
            res.statusCode = r.status; res.setHeader('content-type', 'application/json'); if (!req.complete) res.setHeader('connection', 'close'); return res.end(await r.text());
          }
          for await (const c of req) { size += c.length; if (size > 6e6) { res.statusCode = 413; return res.end('{"error":"size"}'); } chunks.push(c); }
          const ip = req.socket.remoteAddress || '?', local = /^(127\.|::1$|::ffff:127\.)/.test(ip);
          const r = await run(new Request(link, { method: req.method, headers, body: chunks.length ? Buffer.concat(chunks) : undefined }), ip, local);
          res.statusCode = r.status; r.headers.forEach((v, k) => res.setHeader(k, v)); res.end(await r.text());
        } catch (e) { server.config.logger.error(String(e?.stack || e)); res.statusCode = 500; res.end('{"error":"server"}'); }
      });
      serve('/api/admin', (q, ip, local) => handle(q, { store, creds, ip, setup: local ? setup : null }));
      // Radyo canlı sitede bağlanır; burada onun herkese açık yanıtı gösterilir.
      server.middlewares.use('/api/radio', async (req, res) => { let b = '{"on":false}'; if (!/do=/.test(req.originalUrl)) try { b = await (await fetch('https://interaktif-portfolyom.vercel.app/api/radio', { signal: AbortSignal.timeout(5000) })).text(); JSON.parse(b); } catch { b = '{"on":false}'; } else { res.statusCode = 503; b = '{"error":"closed"}'; } res.setHeader('content-type', 'application/json'); res.end(b); });
      serve('/api/notes', (q, ip) => handleNotes(q, { notes, creds, ip }));
    },
  };
}
