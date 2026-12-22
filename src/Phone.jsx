// Telefon görünümü: masa yok. Tek sütun, renkli şeritler ve üstlerinde duran Lokum.
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, RM, useL } from './lib.js';
import { ME, QUICK } from './data.js';
import { ITEMS } from './content.js';
import { artOf, Cat } from './art.jsx';
import { isProject, projectPage, pagesOf } from './Page.jsx';
const T = (tr, en, es) => ({ tr, en, es }), Q = '(max-width:700px),(pointer:coarse) and (max-height:500px)';

export function usePhone() {
  const [on, set] = useState(() => matchMedia(Q).matches);
  useEffect(() => { const m = matchMedia(Q), f = () => set(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return on;
}

const NOTE = T('Burası sitenin telefon hali. Bilgisayardan gelirsen bambaşka: beni sen yönetiyorsun, eşyaları yere itiyoruz.', 'This is the phone version. On a computer it is completely different: you play as me and we push things off the desk.', 'Esta es la versión para móvil. En un ordenador es otra cosa: me controlas a mí y tiramos cosas de la mesa.');

export default function Phone({ inert, status, here, langs, onPage, onScene, onNote, onDiary, onMac }) {
  const L = useL(), root = useRef(), busy = useRef(false), [say, setSay] = useState(-1);
  const work = ITEMS.filter(isProject), rest = ITEMS.filter((i) => !isProject(i));
  useGSAP(() => {
    if (RM) return;
    gsap.from('.tcat svg', { y: -70, duration: 0.7, ease: 'bounce.out' });
    gsap.to('.tcat .tail', { rotation: 9, svgOrigin: '52 190', duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.timeline({ repeat: -1, repeatDelay: 3.4, delay: 2 }).to('.tcat .lid', { attr: { height: 48 }, duration: 0.09, yoyo: true, repeat: 1 });
  }, { scope: root });
  const poke = () => { setSay((s) => (s + 1) % ITEMS.length); if (!RM) gsap.fromTo('.tcat svg', { scaleY: 0.86, transformOrigin: '50% 95%' }, { scaleY: 1, duration: 0.6, ease: 'elastic.out(1.1,.4)' }); };
  // Şeritteki eşya devrilir, sonra sayfası açılır.
  const open = (it, el) => {
    if (busy.current) return; busy.current = true;
    const art = el.querySelector('.tart'), b = el.getBoundingClientRect(), go = () => {
      busy.current = false; gsap.set(art, { clearProps: 'all' });
      if (isProject(it)) onPage(it.id, work.map(projectPage), work.indexOf(it), el);
      else if (pagesOf(it).length) onPage(it.id, pagesOf(it), 0, el);
      else onScene(it.id, { x: b.left + b.width / 2, y: b.top + b.height / 2 });
    };
    if (RM) return go();
    gsap.to(art, { rotation: 96, x: 14, y: 26, duration: 0.3, ease: 'power2.in', transformOrigin: '80% 90%', onComplete: go });
  };
  const rows = (list) => <ul>{list.map((it) => <li key={it.id}><button style={{ '--bg': it.bg, '--fg': it.fg }} onClick={(e) => open(it, e.currentTarget)}><span><b>{L(it.about)}</b>{isProject(it) && it.tags.length > 0 && <i>{it.tags.slice(0, 3).join(', ')}</i>}</span><span className="tart" aria-hidden="true">{artOf(it)}</span></button></li>)}</ul>;
  return (
    <main className="tel" ref={root} inert={inert}>
      <div className="ttop"><p className={here ? 'here' : ''} aria-live="polite">{status}</p>{langs}</div>
      <h1>{ME.name.split(' ')[0]}<br />{ME.name.split(' ').slice(1).join(' ')}</h1>
      <p className="lead">{L(QUICK.lead)}</p>
      <div className="tcat"><p aria-live="polite">{L(say < 0 ? NOTE : ITEMS[say].quip)}</p><button onClick={poke} aria-label={L(T('Lokum’u sev', 'Pet Lokum', 'Acaricia a Lokum'))}><Cat aria-hidden="true" /></button></div>
      <section aria-label={L(T('Projeler', 'Projects', 'Proyectos'))}>{rows(work)}</section>
      <section><h2>{L(T('Melis kim?', 'Who is Melis?', '¿Quién es Melis?'))}</h2>{rows(rest)}</section>
      <footer>
        <h2>{L(T('Yaz bana', 'Write to me', 'Escríbeme'))}</h2>
        <button className="tmain" onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); onNote({ x: b.left + b.width / 2, y: b.top }); }}>{L(T('Not bırak', 'Leave a note', 'Deja una nota'))}</button>
        <p><a href={`mailto:${ME.email}`}>{L(T('E-posta', 'Email', 'Correo'))}</a><a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a></p>
        <p><button onClick={onDiary}>{L(T('Günlüğümü oku', 'Read my diary', 'Lee mi diario'))}</button><button onClick={onMac}>{L(T('Melis girişi', 'Melis sign-in', 'Acceso de Melis'))}</button></p>
      </footer>
    </main>
  );
}
