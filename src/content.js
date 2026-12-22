// Koddaki içerik (data.js) ile bilgisayardan eklenen içeriği (public/content/custom.json) birleştirir.
import { BASE_ITEMS } from './data.js';
import { ES } from './es.js';
import { mergePosts } from './posts.js';

export let CUSTOM = { items: {}, added: [] };
export let ITEMS = BASE_ITEMS;
export let POSTS = []; // günlük, yeniden eskiye
export const full = (o) => (typeof o === 'string' ? { tr: o, en: o, es: o } : o ? { tr: o.tr ?? '', en: o.en ?? '', es: o.es ?? ES[o.en] ?? '' } : { tr: '', en: '', es: '' });
const entry = (e) => ({ t: e.t, o: e.s || '', d: '', x: e.x || '', url: e.url });
const dark = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r * 0.3 + g * 0.59 + b * 0.11 < 150; };

const sorted = (a) => [...a].sort((x, y) => y.at.localeCompare(x.at) || y.id.localeCompare(x.id));
export const addPosts = (db) => { POSTS = sorted(mergePosts(POSTS, db)); };
export function applyCustom(c) {
  CUSTOM = { items: c?.items || {}, added: c?.added || [] };
  POSTS = sorted(c?.posts || []);
  const old = BASE_ITEMS.map((it) => {
    const o = CUSTOM.items[it.id]; if (!o) return it;
    const list = [...(it.list || []), ...(o.entries || []).map(entry)];
    return { ...it, title: o.title || it.title, text: o.text || it.text, quip: o.quip || it.quip, links: [...it.links, ...(o.links || [])], photos: o.photos, list: list.length ? list : undefined };
  });
  const neu = CUSTOM.added.map((o) => {
    const name = o.name || o.title || { tr: 'Yeni dosya', en: 'New file', es: 'Archivo nuevo' }, fg = dark(o.bg) ? '#fff6ea' : '#2e0a14';
    return { id: o.id, added: true, w: 170, h: 180, bg: o.bg, fg, ac: '#ffd166', boom: { tr: 'TAK!', en: 'BONK!', es: '¡PLOC!' }, name, about: name, quip: o.quip || { tr: 'Bu yeni. Demek ki itilecek.', en: 'This is new. So it goes.', es: 'Esto es nuevo. Así que al suelo.' },
      title: o.title || name, text: o.text || '', damage: { tr: '1 yeni eşya, ömrü kısa sürdü', en: '1 new item, short-lived', es: '1 objeto nuevo, duró poco' }, tags: [], links: o.links || [], photos: o.photos, list: o.entries?.map(entry) };
  });
  ITEMS = [...old, ...neu];
}
