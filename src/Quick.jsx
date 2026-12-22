import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, RM, useL } from './lib.js';
import { ME, JOBS, STACK, QUICK, CERTS } from './data.js';
import { ITEMS } from './content.js';
import Page, { projectPage } from './Page.jsx';
const T = (tr, en, es) => ({ tr, en, es });
const brief = (s) => s.split(/(?<=[.!?])\s+(?=\p{Lu})/u).slice(0, 2).join(' ');

// Vakti olmayanlar için: oyunsuz, tek sayfa özet. Yazdırılabilir.
export default function Quick({ onClose, onReport }) {
  const L = useL(), root = useRef(), btn = useRef(), [page, setPage] = useState(null);
  useGSAP(() => { if (!RM) gsap.from('.sheet', { y: 60, opacity: 0, duration: 0.4, ease: 'power3.out', clearProps: 'all' }); }, { scope: root });
  useEffect(() => { btn.current.focus({ preventScroll: true }); const k = (e) => e.key === 'Escape' && !document.querySelector('.pg') && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const work = [...QUICK.projects.map((id) => ITEMS.find((i) => i.id === id)), ...ITEMS.filter((i) => i.added)].filter(Boolean);
  return (
    <section className="report brief" ref={root} role="dialog" aria-modal="true" aria-label={L(T('Kısa özet', 'Short version', 'Versión corta'))} onClick={(e) => e.target === root.current && onClose()}>
      <div className="sheet" inert={!!page}>
        <button className="x" ref={btn} onClick={onClose}>{L(T('Masaya dön', 'Back to the desk', 'Volver a la mesa'))}</button>
        <h2>{ME.name}</h2>
        <p className="lead">{L(QUICK.lead)}</p>
        <p className="links"><a href={`mailto:${ME.email}`}>{ME.email}</a><a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a></p>
        <h3>{L(T('Seçme projeler', 'Selected projects', 'Proyectos destacados'))}</h3>
        <ul className="qwork">{work.map((i) => <li key={i.id} style={{ '--c': i.bg }}><h4>{L(i.about)}</h4><p>{brief(L(i.text))}</p>{i.tags.length > 0 && <p className="tg">{i.tags.join(', ')}</p>}{<p className="ql"><button onClick={(e) => setPage({ at: work.indexOf(i), from: e.currentTarget.closest('li') })}>{L(T('Proje sayfası', 'Project page', 'Página del proyecto'))}</button>{i.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{L(l.label)}</a>)}</p>}</li>)}</ul>
        <div className="qcols">
          <div><h3>{L(T('Deneyim', 'Experience', 'Experiencia'))}</h3>{JOBS.map((j, k) => <div className="qrow" key={k}><h4>{L(j.t)}</h4><p className="qd">{L(j.o)}, {L(j.d)}</p><p>{L(j.x)}</p></div>)}</div>
          <div><h3>{L(T('Eğitim', 'Education', 'Formación'))}</h3>{QUICK.edu.map((j, k) => <div className="qrow" key={k}><h4>{L(j.t)}</h4><p className="qd">{L(j.o)}, {L(j.d)}</p></div>)}<div className="qrow"><h4>{L(T(`${CERTS.length} sertifika ve katılım belgesi`, `${CERTS.length} certificates`, `${CERTS.length} certificados`))}</h4><p className="qd">{L(T('Hepsi hasar raporunda', 'All in the damage report', 'Todos en el informe de daños'))}</p></div></div>
          <div><h3>{L(T('Kullandıkları', 'Tools', 'Herramientas'))}</h3>{Object.values(STACK).map((s) => <p className="qrow" key={s.c}><b>{L(s.name)}:</b> {s.items.join(', ')}</p>)}</div>
          <div><h3>{L(T('Konuştuğu diller', 'Languages', 'Idiomas'))}</h3><p className="qrow">{L(QUICK.langs)}</p></div>
        </div>
        <p className="links qend"><button onClick={() => print()}>{L(T('Yazdır ya da PDF kaydet', 'Print or save as PDF', 'Imprimir o guardar en PDF'))}</button><button onClick={onReport}>{L(T('Bütün işlerini gör', 'See all her work', 'Ver todo su trabajo'))}</button></p>
      </div>
      {page && <Page pages={work.map(projectPage)} {...page} onClose={() => setPage(null)} />}
    </section>
  );
}
