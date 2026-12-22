import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, RM, useL } from './lib.js';
import { CITIES } from './data.js';
import { CITY, JOB_LOOK, MEDIA, POINTS } from './pages.js';
import { artOf, ART, CatFace } from './art.jsx';
import { Photos } from './Photos.jsx';
import { POSTS } from './content.js';
import { Posts } from './Diary.jsx';
import { play } from './sound.js';
const T = (tr, en, es) => ({ tr, en, es });

export const VIEWS = {
  istanbul: <><rect width="300" height="200" fill="#ff9d7a" /><rect width="300" height="80" fill="#ffb98f" /><circle cx="222" cy="62" r="26" fill="#fff3b0" /><path d="M0 128q80-28 150-10t150-10v92H0z" fill="#d65a6b" /><path d="M20 176v-22h20q2-22 26-22t26 22h12V84l5-15 5 15v36h16q4-36 42-36t42 36h16V84l5-15 5 15v70h12q2-16 18-16t18 16h12v22z" fill="#5b1f4a" /><path d="M170 84V72" stroke="#5b1f4a" strokeWidth="3" /><path d="M0 170q75-8 150 0t150 0v30H0z" fill="#33507f" /><path d="M20 184h40M96 190h52M190 182h44" stroke="#ffd9a8" strokeWidth="2.5" strokeLinecap="round" opacity=".7" /><path d="M58 174h66l-8 12H68z" fill="#fff6ea" /><path d="M72 174v-9h36v9z" fill="#fff" /><path d="M86 165v-9h8v9z" fill="#c8203f" /><path d="M236 40q5-5 9 0 4-5 9 0M256 54q4-4 7 0 3-4 7 0" fill="none" stroke="#7a2c52" strokeWidth="2" strokeLinecap="round" /></>,
  guarda: <><rect width="300" height="200" fill="#9fd4ea" /><circle cx="246" cy="40" r="18" fill="#fff6cf" /><path d="M28 46q4-14 18-10 8-12 22-2 14-2 12 12z" fill="#fff" opacity=".9" /><path d="M0 140L52 84l40 34 58-60 66 62 34-28 50 44v64H0z" fill="#6d9bb8" /><path d="M150 58l-22 23 14-3 8 9 10-10 14 4z" fill="#f4fbff" /><path d="M0 162q150-34 300 0v38H0z" fill="#8fb35a" /><path d="M92 176v-66h8v-8h8v8h10v-8h8v8h48v-8h8v8h10v-8h8v8h8v66z" fill="#d9cbb5" /><path d="M92 176V84h8v-8h7v8h7v-8h8v8h8v92zM170 176V84h8v-8h7v8h7v-8h8v8h8v92z" fill="#ece0cf" /><path d="M130 118l20-22 20 22z" fill="#c8b69c" /><circle cx="150" cy="130" r="11" fill="#7d6a5c" /><path d="M150 119v22M139 130h22" stroke="#d9cbb5" strokeWidth="2" /><path d="M138 176v-16q0-12 12-12t12 12v16z" fill="#5d4f4a" /><path d="M108 104v14M192 104v14" stroke="#7d6a5c" strokeWidth="6" strokeLinecap="round" /><g fill="#4f7a3f"><path d="M46 178l12-38 12 38zM232 178l12-42 12 42zM258 182l9-30 9 30z" /></g></>,
  czestochowa: <><rect width="300" height="200" fill="#f6dfa4" /><circle cx="60" cy="48" r="20" fill="#fff6d8" /><path d="M0 146q80-20 160-6t140-8v68H0z" fill="#7fae6a" /><path d="M66 166v-42h168v42z" fill="#fff6ea" /><path d="M58 126l20-22h144l20 22z" fill="#a8562f" /><path d="M134 166V74l5-8V52l11-38 11 38v14l5 8v92z" fill="#b83a48" /><path d="M150 14l11 38v14l5 8v92h-16z" fill="#8e1f33" /><circle cx="150" cy="84" r="8" fill="#fff6ea" /><path d="M150 79v5l4 3" stroke="#5d4f4a" strokeWidth="1.8" fill="none" strokeLinecap="round" /><path d="M150 14V4M146 8h8" stroke="#8e1f33" strokeWidth="2.4" strokeLinecap="round" /><g fill="#5d4f4a">{[82, 106, 184, 208].map((x) => <path key={x} d={`M${x} 154v-12q0-6 6-6t6 6v12z`} />)}<path d="M142 166v-14q0-8 8-8t8 8v14z" /></g><g fill="#5c8c4a"><circle cx="38" cy="150" r="15" /><circle cx="262" cy="148" r="17" /></g><path d="M38 164v14M262 164v14" stroke="#7a5538" strokeWidth="4" /></>,
};
const JOB_ART = [
  <svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#dfe7fb" /><ellipse cx="150" cy="184" rx="104" ry="8" fill="#b9c7ec" /><path d="M136 150h28l6 32h-40z" fill="#9aa9d4" /><rect x="52" y="24" width="196" height="130" rx="10" fill="#22304f" /><rect x="60" y="32" width="180" height="114" rx="5" fill="#fff" /><path d="M72 44h50" stroke="#22304f" strokeWidth="7" strokeLinecap="round" /><path d="M72 58h32" stroke="#b9c7ec" strokeWidth="5" strokeLinecap="round" /><g className="bars">{[34, 52, 40, 66, 58].map((h, i) => <rect key={i} x={74 + i * 18} y={136 - h} width="12" height={h} rx="2" fill={['#2f57c9', '#ffb02e', '#2f57c9', '#c8203f', '#23856d'][i]} />)}</g><g fill="#eef2fd"><rect x="172" y="44" width="58" height="26" rx="4" /><rect x="172" y="76" width="58" height="26" rx="4" /><rect x="172" y="108" width="58" height="26" rx="4" /></g><g strokeWidth="5" strokeLinecap="round"><path d="M180 57h28" stroke="#23856d" /><path d="M180 89h38" stroke="#2f57c9" /><path d="M180 121h20" stroke="#c8203f" /></g></svg>,
  <svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#fbe3da" /><rect x="0" y="150" width="300" height="50" fill="#dba67d" /><rect x="0" y="150" width="300" height="7" fill="#c78f66" /><ellipse cx="112" cy="162" rx="52" ry="7" fill="#b97f58" /><g><rect x="80" y="92" width="64" height="54" rx="10" fill="#2f8f8a" /><rect x="70" y="36" width="84" height="54" rx="14" fill="#3fb0a9" /><circle cx="95" cy="62" r="9" fill="#fff" /><circle cx="129" cy="62" r="9" fill="#fff" /><circle cx="96" cy="63" r="4" fill="#22304f" /><circle cx="130" cy="63" r="4" fill="#22304f" /><path d="M100 78q12 7 24 0" stroke="#22304f" strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M112 36V22" stroke="#22304f" strokeWidth="4" /><circle cx="112" cy="18" r="6" fill="#c8203f" /><path d="M80 104L58 122M144 104l22-14" stroke="#2f8f8a" strokeWidth="10" strokeLinecap="round" /><circle cx="94" cy="152" r="11" fill="#22304f" /><circle cx="130" cy="152" r="11" fill="#22304f" /><rect x="96" y="106" width="32" height="20" rx="4" fill="#ffd166" /></g><g><rect x="186" y="98" width="86" height="54" rx="5" fill="#22304f" /><path d="M200 114h26M208 125h34M200 136h20" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" /><path d="M178 152h102l6 8H172z" fill="#8c97b5" /></g><path d="M226 30l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#ffb02e" /></svg>,
];

/* Kartpostal: resim, pul ve damga. */
export function Postcard({ city, onOpen }) {
  const L = useL();
  return (
    <button className="postal" onClick={(e) => onOpen(e.currentTarget)} aria-label={`${city.name}, ${L(city.stamp)}. ${L(T('Sayfasını aç', 'Open its page', 'Abrir su página'))}`}>
      <span className="pic2"><svg className="view" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{VIEWS[city.id]}</svg>
        <svg className="pul" viewBox="0 0 130 100" aria-hidden="true"><rect x="58" y="8" width="60" height="74" fill="#fff6ea" stroke="#fff6ea" strokeWidth="8" strokeLinecap="round" strokeDasharray="0 9.6" /><rect x="58" y="8" width="60" height="74" fill="#fff6ea" /><rect x="64" y="14" width="48" height="62" fill={CITY[city.id].bg} /><g transform="translate(88 47) scale(.25)"><CatFace id={`pul${city.id}`} /></g><g fill="none" stroke="#3a0f22" strokeWidth="2.4" opacity=".72"><circle cx="42" cy="56" r="27" /><circle cx="42" cy="56" r="19" /><path d="M68 46q9-7 18 0t18 0 18 0M69 56q9-7 18 0t18 0 18 0M68 66q9-7 18 0t18 0 18 0" /></g></svg></span>
      <span className="cap2"><b>{city.name}</b><i>{L(city.stamp)}</i></span>
    </button>
  );
}

const PROJECTS = Object.keys(POINTS);
export const isProject = (it) => PROJECTS.includes(it.id) || !!it.added;
export const projectPage = (it) => ({ id: it.id, bg: it.bg, fg: it.fg, title: it.about, kicker: T('Proje', 'Project', 'Proyecto'), text: it.text, points: POINTS[it.id], tags: it.tags, links: it.links, photos: it.photos, art: <div className="stillife">{artOf(it)}</div>, plain: true });
export function pagesOf(it) {
  if (it.id === 'bavul') return CITIES.map((c) => ({ ...CITY[c.id], id: c.id, title: c.name, kicker: c.stamp, text: c.text, art: <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice">{VIEWS[c.id]}</svg> }));
  if (it.id === 'evrak') return it.list.map((j, i) => ({ ...JOB_LOOK[i % 2], id: `is-${i}`, title: j.t, kicker: j.o, facts: j.d ? [[T('Yer', 'Where', 'Dónde'), j.o], [T('Dönem', 'Dates', 'Fechas'), j.d]] : [], text: j.x, links: j.url ? [{ label: T('Bağlantıyı aç', 'Open link', 'Abrir enlace'), url: j.url }] : [], art: JOB_ART[i] || <div className="stillife">{ART.evrak}</div>, plain: !JOB_ART[i] }));
  return isProject(it) ? [projectPage(it)] : [];
}

/* Kartın kendi sayfası: karttan büyüyerek açılır, kapanınca karta döner. */
export default function Page({ pages, at = 0, from, onClose }) {
  const L = useL(), root = useRef(), btn = useRef(), busy = useRef(false), first = useRef(true), [i, setI] = useState(at), p = pages[i], n = pages.length;
  const posts = POSTS.filter((x) => x.to === p.id), media = [...(MEDIA[p.id] || []), ...(p.photos || [])];
  const clip = () => { const r = from?.getBoundingClientRect(); return r && r.width ? `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round 14px)` : 'inset(100% 0px 0px 0px round 14px)'; };
  useGSAP(() => {
    if (RM) return;
    if (first.current) gsap.fromTo(root.current, { clipPath: clip() }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.6, ease: 'power3.inOut', clearProps: 'clipPath' });
    const d = first.current ? 0.35 : 0; first.current = false;
    gsap.from('.pgart', { scale: 0.92, opacity: 0, duration: 0.6, delay: d, ease: 'power3.out' });
    gsap.from('.pgtext > *', { y: 26, opacity: 0, duration: 0.45, delay: d + 0.08, stagger: 0.06, ease: 'power3.out' });
  }, { scope: root, dependencies: [i], revertOnUpdate: true });
  const close = () => {
    if (busy.current) return; busy.current = true;
    if (RM) return onClose();
    gsap.fromTo(root.current, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }, { clipPath: i === at ? clip() : 'inset(100% 0px 0px 0px round 14px)', duration: 0.42, ease: 'power3.inOut', onComplete: onClose });
  };
  useEffect(() => {
    btn.current.focus({ preventScroll: true });
    const k = (e) => e.key === 'Escape' && !document.querySelector('dialog[open]') && close();
    addEventListener('keydown', k); return () => { removeEventListener('keydown', k); setTimeout(() => from?.isConnected && from.focus?.({ preventScroll: true })); };
  }, [i]);
  const go = (d) => { play('pop'); setI((x) => (x + d + n) % n); root.current.scrollTop = 0; };
  return (
    <section className="pg" ref={root} role="dialog" aria-modal="true" aria-label={L(p.title)} style={{ '--bg': p.bg, '--fg': p.fg }}>
      <button className="pgback" ref={btn} onClick={close}>{L(T('Geri dön', 'Go back', 'Volver'))}</button>
      <div className="pgin" key={p.id}>
        <div className={`pgart ${p.plain ? 'plain' : ''}`} aria-hidden="true">{p.art}</div>
        <div className="pgtext">
          <p className="from">{L(p.kicker)}</p>
          <h2>{L(p.title)}</h2>
          <p className="lead">{L(p.text)}</p>
          {p.facts?.length > 0 && <dl className="pgfacts">{p.facts.map(([k, v], x) => <div key={x}><dt>{L(k)}</dt><dd>{L(v)}</dd></div>)}</dl>}
          {p.points && <ul className="pgpoints">{p.points.map((x, k) => <li key={k}>{L(x)}</li>)}</ul>}
          {p.tags?.length > 0 && <ul className="tags">{p.tags.map((x) => <li key={x}>{x}</li>)}</ul>}
          {p.links?.length > 0 && <p className="links">{p.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{L(l.label)}</a>)}</p>}
        </div>
        {media.length > 0 && <div className="pgmedia"><h3>{L(T('Fotoğraf ve videolar', 'Photos and videos', 'Fotos y vídeos'))}</h3><Photos photos={media} wide /></div>}
        {posts.length > 0 && <div className="pgposts"><h3>{L(T('Haftalık günlük', 'Weekly diary', 'Diario semanal'))}</h3><Posts list={posts} /></div>}
        {n > 1 && <nav className="pgnav">{[-1, 1].slice(n === 2 ? 1 : 0).map((d) => <button key={d} onClick={() => go(d)}><span>{d < 0 ? L(T('Önceki', 'Previous', 'Anterior')) : L(T('Sıradaki', 'Next', 'Siguiente'))}</span><b>{L(pages[(i + d + n) % n].title)}</b></button>)}</nav>}
      </div>
    </section>
  );
}
