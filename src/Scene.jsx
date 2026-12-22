import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, SplitText, RM, useL } from './lib.js';
import { TOYS, Album } from './toys.jsx';
import { Photos } from './Photos.jsx';
import Page, { pagesOf, isProject } from './Page.jsx';

export default function Scene({ item, origin, left, snd, phone, onClose, onReport }) {
  const L = useL(), root = useRef(), btn = useRef(), busy = useRef(false), Toy = TOYS[item.id] || Album, pages = pagesOf(item), [page, setPage] = useState(null);
  const onPage = (at, from) => setPage({ at, from });
  useGSAP(() => {
    const at = `at ${origin.x}px ${origin.y}px`;
    if (RM) return;
    const split = SplitText.create('h2', { type: 'words,chars' });
    gsap.timeline()
      .fromTo(root.current, { clipPath: `circle(0px ${at})` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px ${at})`, duration: 0.75, ease: 'power3.in', clearProps: 'clipPath' })
      .from(split.chars, { yPercent: 90, opacity: 0, rotation: () => gsap.utils.random(-30, 30), duration: 0.5, ease: 'back.out(2)', stagger: 0.018 }, '-=.2')
      .from('.info > :not(h2)', { opacity: 0, y: 22, duration: 0.4, stagger: 0.06 }, '-=.35')
      .from('.toy', { opacity: 0, y: 60, rotation: 2, duration: 0.6, ease: 'back.out(1.5)' }, '<');
  }, { scope: root });
  const leave = (fn) => {
    if (busy.current) return; busy.current = true;
    if (RM) return fn();
    gsap.to(root.current, { yPercent: 100, duration: 0.45, ease: 'power3.in', onComplete: fn });
  };
  useEffect(() => {
    btn.current.focus({ preventScroll: true });
    const k = (e) => e.key === 'Escape' && !document.querySelector('dialog[open], .pg') && leave(onClose);
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  return (
    <section className={`scene ${phone ? 'one' : ''}`} ref={root} role="dialog" aria-modal="true" aria-label={L(item.about)} style={{ '--bg': item.bg, '--fg': item.fg, '--ac': item.ac }}>
      <div className="wrap" inert={!!page}>
        <div className="info">
          <p className="from">{L(item.name)}{!item.added && `: ${L(item.about)}`}</p>
          <h2>{L(item.title)}</h2>
          <p className="lead">{L(item.text)}</p>
          {item.tags.length > 0 && <ul className="tags">{item.tags.map((x) => <li key={x}>{x}</li>)}</ul>}
          {item.list && !['evrak', 'megafon', 'sertifika'].includes(item.id) && <ul className="facts">{item.list.map((e, i) => <li key={i}><b>{L(e.t)}</b>{e.o && <span>{L(e.o)}</span>}{e.x && <p>{L(e.x)}</p>}{e.url && <a href={e.url} target="_blank" rel="noreferrer">{L({ tr: 'Bağlantıyı aç', en: 'Open link', es: 'Abrir enlace' })}</a>}</li>)}</ul>}
          {item.photos && !item.added && <Photos photos={item.photos} />}
          {(item.links.length > 0 || isProject(item)) && <p className="links">{isProject(item) && <button className="topage" onClick={(e) => onPage(0, e.currentTarget)}>{L({ tr: 'Proje sayfası', en: 'Project page', es: 'Página del proyecto' })}</button>}{item.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{L(l.label)}</a>)}</p>}
        </div>
        <div className="toy"><Toy item={item} onReport={onReport} onPage={onPage} /></div>
      </div>
      {page && <Page pages={pages} {...page} onClose={() => setPage(null)} />}
      {snd}
      <button className="back" ref={btn} inert={!!page} onClick={() => leave(onClose)}>{phone ? L({ tr: 'Geri dön', en: 'Go back', es: 'Volver' }) : left > 0 ? L({ tr: `Masaya dön (${left} eşya ayakta)`, en: `Back to the desk (${left} still standing)`, es: `Volver a la mesa (quedan ${left} en pie)` }) : L({ tr: 'Masaya dön', en: 'Back to the desk' })}</button>
    </section>
  );
}
