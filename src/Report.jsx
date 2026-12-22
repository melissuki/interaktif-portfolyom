import { useEffect, useRef } from 'react';
import { gsap, useGSAP, RM, useL } from './lib.js';
import { ME, STACK } from './data.js';
import { ITEMS } from './content.js';

// Acelesi olanlar için: bütün portfolyo tek sayfada.
export default function Report({ fallen, onClose, onOpen }) {
  const L = useL(), root = useRef(), btn = useRef();
  useGSAP(() => { if (!RM) gsap.timeline().from('.sheet', { yPercent: -110, rotation: -4, duration: 0.7, ease: 'back.out(1.1)' }).from('.paw', { scale: 3, opacity: 0, duration: 0.25, ease: 'power3.in' }); }, { scope: root });
  useEffect(() => { btn.current.focus({ preventScroll: true }); const k = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  return (
    <section className="report" ref={root} role="dialog" aria-modal="true" aria-label={L({ tr: 'Hasar raporu', en: 'Damage report' })} onClick={(e) => e.target === root.current && onClose()}>
      <div className="sheet">
        <button className="x" ref={btn} onClick={onClose}>{L({ tr: 'Kapat', en: 'Close' })}</button>
        <h2>{L({ tr: 'Hasar raporu', en: 'Damage report' })}</h2>
        <p className="lead">{L({ tr: 'Melis Su Kaya, full-stack geliştirici ve yazılım mühendisliği öğrencisi, İstanbul. Aşağıda masasındaki her şeyin dökümü var; kırılmış olsun olmasın.', en: 'Melis Su Kaya, full-stack developer and software engineering student, İstanbul. Below is everything on her desk, broken or not.' })}</p>
        <p className="links"><a href={`mailto:${ME.email}`}>{ME.email}</a><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a>{ME.linkedin && <a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}</p>
        <ul className="rows">{ITEMS.map((i) => (
          <li key={i.id}><i style={{ background: i.bg }} /><div><h3>{L(i.about)}</h3><p>{L(i.text)}</p>{i.id === 'kavanoz' && <p>{Object.values(STACK).flatMap((s) => s.items).join(', ')}</p>}{i.list && <ul className="sub">{i.list.map((e, k) => <li key={k}><b>{L(e.t)}</b>{e.o && <>, {L(e.o)}</>}{e.d && ` (${L(e.d)})`}{e.x && <>. {L(e.x)}</>} {e.url && <a href={e.url} target="_blank" rel="noreferrer">{L({ tr: 'Belgeyi gör', en: 'View certificate' })}</a>}</li>)}</ul>}{i.tags.length > 0 && <p className="tg">{i.tags.join(', ')}</p>}
            <p className="links"><button onClick={() => onOpen(i.id)}>{L({ tr: 'Sahneyi aç', en: 'Open the scene' })}</button>{i.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{L(l.label)}</a>)}</p></div>
            <p className="dmg">{fallen.includes(i.id) ? L(i.damage) : L({ tr: 'Hâlâ masada', en: 'Still on the desk' })}</p></li>
        ))}</ul>
        <p className="sign">{L({ tr: 'Tutanağı tutan: Lokum. Şüpheli: bilinmiyor.', en: 'Filed by: Lokum. Suspect: unknown.' })}<svg className="paw" viewBox="0 0 80 80" aria-hidden="true"><g fill="#c8203f"><path d="M40 36q18 6 16 22-2 12-16 10-14 2-16-10-2-16 16-22z" /><ellipse cx="16" cy="36" rx="8" ry="11" /><ellipse cx="32" cy="20" rx="8" ry="12" /><ellipse cx="50" cy="20" rx="8" ry="12" /><ellipse cx="65" cy="36" rx="8" ry="11" /></g></svg></p>
        <p className="credit">{L({ tr: 'Hava durumu:', en: 'Weather data:', es: 'Datos del tiempo:' })} <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></p>
      </div>
    </section>
  );
}
