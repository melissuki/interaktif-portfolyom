import { useContext, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, RM, useL, Lang } from './lib.js';
import { ITEMS, POSTS } from './content.js';
import { CITIES } from './data.js';
import { POINTS } from './pages.js';
import { CatFace } from './art.jsx';
import { Book } from './Book.jsx';
import { Photos } from './Photos.jsx';
const T = (tr, en, es) => ({ tr, en, es }), LOC = { tr: 'tr-TR', en: 'en-GB', es: 'es-ES' };
const day = (s) => new Date(`${s}T12:00:00Z`);

// Bir paylaşımın bağlanabileceği kartlar
export const places = () => [
  { name: T('Deneyim', 'Experience', 'Experiencia'), items: ITEMS.find((i) => i.id === 'evrak').list.map((j, i) => ({ id: `is-${i}`, name: j.o || j.t, role: j.o ? j.t : null })) },
  { name: T('Projeler', 'Projects', 'Proyectos'), items: ITEMS.filter((i) => POINTS[i.id] || i.added).map((i) => ({ id: i.id, name: i.about })) },
  { name: 'Erasmus+', items: CITIES.map((c) => ({ id: c.id, name: c.name })) },
];
export const HOME_NAME = T('Kişisel', 'Personal', 'Personal');
export const placeName = (id) => places().flatMap((p) => p.items).find((p) => p.id === id)?.name || HOME_NAME;

/* Haftalara ayrılmış paylaşımlar */
export function Posts({ list, tag }) {
  const L = useL(), loc = LOC[useContext(Lang)] || 'en-GB', week = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), one = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  const groups = [];
  for (const p of list) { const d = day(p.at), a = new Date(d - ((d.getUTCDay() + 6) % 7) * 864e5), k = +a; if (groups.at(-1)?.k !== k) groups.push({ k, label: week.formatRange(a, new Date(k + 6 * 864e5)), posts: [] }); groups.at(-1).posts.push(p); }
  return groups.map((g) => (
    <section className="week" key={g.k}><h4>{g.label}</h4>{g.posts.map((p) => (
      <article key={p.id}><p className="when"><time dateTime={p.at}>{one.format(day(p.at))}</time>{tag && <span>{L(placeName(p.to))}</span>}</p>
        {p.title && <h5>{L(p.title)}</h5>}{p.text && <p className="body">{L(p.text)}</p>}{p.photos?.length > 0 && <Photos photos={p.photos} />}</article>))}</section>));
}

/* Bir paylaşım, bir sayfa */
function Entry({ p, n }) {
  const L = useL(), loc = LOC[useContext(Lang)] || 'en-GB';
  return (
    <article className="entry"><p className="when"><time dateTime={p.at}>{new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(day(p.at))}</time><span>{L(placeName(p.to))}</span></p>
      {p.title && <h3>{L(p.title)}</h3>}{p.photos?.length > 0 && <Photos photos={p.photos} />}{p.text && <p className="body">{L(p.text)}</p>}<i className="pno">{n}</i></article>
  );
}

/* Çekmecedeki defter: ilk sayfa içindekiler, sonra her paylaşım kendi sayfasında */
export default function Diary({ from, onClose }) {
  const L = useL(), loc = LOC[useContext(Lang)] || 'en-GB', root = useRef(), btn = useRef(), book = useRef(), busy = useRef(false), [f, setF] = useState('*');
  const ids = [...new Set(POSTS.map((p) => p.to || ''))], list = POSTS.filter((p) => f === '*' || (p.to || '') === f), short = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  useGSAP(() => { if (RM) return; gsap.from(root.current, { opacity: 0, duration: 0.25 }); gsap.from('.dwrap', { x: from.x - innerWidth / 2, y: innerHeight * 0.8, rotation: -9, scale: 0.4, duration: 0.65, ease: 'power3.out', clearProps: 'all' }); gsap.from('.dcat', { y: 90, duration: 0.6, delay: 0.55, ease: 'back.out(1.6)' }); }, { scope: root });
  const close = () => { if (busy.current) return; busy.current = true; if (RM) return onClose(); gsap.to(root.current, { opacity: 0, duration: 0.22, onComplete: onClose }); };
  useEffect(() => {
    btn.current.focus({ preventScroll: true });
    const k = (e) => { if (document.querySelector('dialog[open]')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') book.current.next(); if (e.key === 'ArrowLeft') book.current.prev(); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  const first = (
    <div className="contents"><h2>{L(T('Günlük', 'Diary', 'Diario'))}</h2>
      <p className="lead">{L(T('Atölyeden, projelerden ve hayattan haftalık notlar.', 'Weekly notes from the workshop, the projects and life.', 'Notas semanales del taller, los proyectos y la vida.'))}</p>
      {ids.length > 1 && <div className="chips">{['*', ...ids].map((i) => <button key={i} aria-pressed={f === i} onClick={() => setF(i)}>{i === '*' ? L(T('Hepsi', 'All', 'Todo')) : L(placeName(i))}</button>)}</div>}
      {list.length ? <ol>{list.map((p, i) => <li key={p.id}><button onClick={() => book.current.go(i + 1)}><time dateTime={p.at}>{short.format(day(p.at))}</time><b>{p.title ? L(p.title) : p.text ? L(p.text).slice(0, 48) : L(T('Görüntü', 'Picture', 'Imagen'))}</b><i>{i + 2}</i></button></li>)}</ol> : <p className="dempty">{L(T('İlk sayfa henüz boş. Melis kalemi arıyor, kalem Lokum’un altında.', 'The first page is still empty. Melis is looking for the pen; Lokum is sitting on it.', 'La primera página sigue vacía. Melis busca el bolígrafo; Lokum está sentado encima.'))}</p>}</div>
  );
  const pages = [{ key: 'ilk', label: T('İçindekiler', 'Contents', 'Índice'), node: first }, ...list.map((p, i) => ({ key: p.id, label: p.title || HOME_NAME, node: <Entry p={p} n={i + 2} /> }))];
  return (
    <section className="diary" ref={root} role="dialog" aria-modal="true" aria-label={L(T('Melis’in günlüğü', 'Melis’s diary', 'El diario de Melis'))} onClick={(e) => e.target === root.current && close()}>
      <button className="x" ref={btn} onClick={close}>{L(T('Defteri kapat', 'Close the diary', 'Cerrar el diario'))}</button>
      <div className="dwrap"><svg className="dcat" viewBox="-100 -84 200 120" aria-hidden="true"><CatFace id="gunluk" /></svg><Book ref={book} pages={pages} /></div>
    </section>
  );
}
