// Canlı sitede kayıt: değişiklikler GitHub reposuna tek commit olarak yazılır, Vercel siteyi kendiliğinden yeniden yayınlar.
import { photosOf, PHOTO } from './core.js';
const FILE = 'public/content/custom.json';

export function github({ token, repo, branch = 'main', fetcher = fetch }) {
  const api = async (path, body, method = body ? 'POST' : 'GET') => {
    const r = await fetcher(`https://api.github.com/repos/${repo}/${path}`, { method, headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'portfolio-admin' }, body: body && JSON.stringify(body) });
    if (r.status === 404 && method === 'GET') return null;
    if (!r.ok) throw new Error(`GitHub ${r.status}: ${path}`);
    return r.json();
  };
  const load = async () => { const f = await api(`contents/${FILE}?ref=${branch}`); return f ? JSON.parse(Buffer.from(f.content, 'base64').toString('utf8')) : { items: {}, added: [] }; };
  return {
    load,
    photo: async (src, buf) => ({ sha: (await api('git/blobs', { content: buf.toString('base64'), encoding: 'base64' })).sha }),
    save: async (next, blobs) => {
      const old = photosOf(await load()), keep = new Set(photosOf(next));
      const head = (await api(`git/ref/heads/${branch}`)).object.sha, base = (await api(`git/commits/${head}`)).tree.sha;
      const tree = [{ path: FILE, mode: '100644', type: 'blob', content: JSON.stringify(next, null, 2) + '\n' }];
      for (const b of blobs) if (PHOTO.test(b?.src) && keep.has(b.src) && !old.includes(b.src) && /^[0-9a-f]{40}$/.test(b.sha)) tree.push({ path: `public/${b.src}`, mode: '100644', type: 'blob', sha: b.sha });
      for (const p of old) if (!keep.has(p)) tree.push({ path: `public/${p}`, mode: '100644', type: 'blob', sha: null });
      const t = await api('git/trees', { base_tree: base, tree }), c = await api('git/commits', { message: 'Portfolyo içeriği güncellendi', tree: t.sha, parents: [head] });
      await api(`git/refs/heads/${branch}`, { sha: c.sha }, 'PATCH');
    },
  };
}
