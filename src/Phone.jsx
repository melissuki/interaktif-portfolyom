// Telefon görünümü: bilgisayarda Lokum eşyaları iter, telefonda kendisi düşer. Kaydırdıkça kat kat iner, her kat bir iş.
import Radio from './Radio.jsx';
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

const NOTE = T('Bu, sitenin telefon hali. Bilgisayarda bambaşka: beni sen yönetiyorsun, eşyaları masadan itiyoruz.', 'This is the phone version. On a computer it is completely different: you play as me and we push things off the desk.', 'Esta es la versión para móvil. En un ordenador es otra cosa: me controlas a mí y tiramos cosas de la mesa.');
const first = (s) => s.split(/(?<=[.!?])\s+(?=\p{Lu})/u)[0];
const clamp = gsap.utils.clamp(0, 1), ease = (p) => p * p * (3 - 2 * p), mix = (a, b, p) => a + (b - a) * p;
// Yığındaki yerler: yatay %, alttan px, açı
const HEAP = [[2, 0, -14], [20, -4, 22], [39, 2, -8], [58, -2, 16], [76, 0, -24], [10, 46, 34], [29, 50, -30], [48, 48, 12], [67, 44, -18], [84, 30, 40], [19, 96, -10], [38, 100, 26], [57, 94, -34], [-6, 34, 18], [30, 138, 8], [47, 140, -16]];

export default function Phone({ radio, inert, status, here, langs, onPage, onScene, onNote, onDiary, onMac }) {
  const L = useL(), root = useRef(), cat = useRef(), pill = useRef(), busy = useRef(false), still = useRef(inert), [say, setSay] = useState(null), [lift, setLift] = useState(false), sayT = useRef();
  still.current = inert || lift;
  const work = ITEMS.filter(isProject), all = [...work, ...ITEMS.filter((i) => !isProject(i))], N = all.length;

  // Düşüş: Lokum'un yeri doğrudan kaydırmadan hesaplanır, yukarı kaydırınca film geri sarar.
  useGSAP(() => {
    const el = root.current, c = cat.current, q = (s) => el.querySelector(s), legs = [...c.querySelectorAll('.leg')], tail = c.querySelector('.tail'), art = c.querySelector('svg'), slabs = [...el.querySelectorAll('.tslab')], arts = [...el.querySelectorAll('.tfloor .tart')];
    let m, last = -1, v = 0, was = 0, landed = false, hint = 0;
    const measure = () => { const r = el.scrollTop, top = (x) => x.getBoundingClientRect().top + r; m = { w: el.clientWidth, vh: el.clientHeight, size: c.offsetWidth, h: c.offsetHeight, desk: top(q('.tdesk')), heap: top(q('.theap')) + 122, floors: [...el.querySelectorAll('.tfloor')].map((f) => ({ t: top(f), z: top(f.querySelector('.ttext')) - top(f) })) }; last = -1; };
    const lane = (i) => (i % 2 ? 10 : m.w - m.size - 10); // yazının karşı tarafı
    const draw = () => {
      const s = el.scrollTop, dv = s - was; was = s; v += (Math.max(-60, Math.min(60, dv)) - v) * 0.18; if (Math.abs(v) < 0.05) v = 0;
      if (s === last && !v && hint > 0) return; last = s; hint = 1;
      const rest = m.vh * 0.34, stand = m.desk - s - m.h + 9, heap = m.heap - s - m.h, fall = Math.max(rest, stand), y = Math.min(fall, heap), mid = s + y + m.h / 2;
      const off = clamp((rest + 70 - stand) / 130), land = clamp((heap - y) / 90), air = RM ? 0 : Math.min(off, land);
      let x = mix(m.w * 0.3, lane(0), ease(off)), turn = 0, side = off > 0.5 ? 1 : 0; // side 1: sola bakar
      m.floors.forEach((f, i) => { if (!i) return; const p = ease(clamp((mid - f.t - m.h * 0.55) / Math.max(60, f.z - m.h * 1.1))); if (p > 0) { x = mix(lane(i - 1), lane(i), p); turn += p * (i % 2 ? -360 : 360); side = (p > 0.5 ? i : i - 1) % 2 ? 0 : 1; } });
      x = mix((m.w - m.size) / 2, x, ease(land));
      const wob = air * Math.sin(s / 95) * 11, st = 1 + air * Math.min(0.22, Math.abs(v) / 190);
      gsap.set(c, { x, y: RM ? stand : y, rotation: RM ? 0 : turn + wob, scaleY: st, scaleX: 1 / st });
      gsap.set(art, { scaleX: side ? -1 : 1 });
      legs.forEach((g, k) => gsap.set(g, { rotation: air * ((k === 0 || k === 2 ? 52 : -52) + Math.sin(s / 34 + k * 1.7) * 16), svgOrigin: `${[81, 191, 59, 211][k]} 206` })); gsap.set(tail, { rotation: air * (26 + Math.sin(s / 50) * 14), svgOrigin: '52 190' });
      const foot = s + y + m.h * 0.8; let now = 0;
      m.floors.forEach((f, i) => {
        if (foot > f.t) now = i + 1; if (RM) return;
        const hit = foot > f.t, b = slabs[i]; if (b.classList.contains('kirik') !== hit) { b.style.setProperty('--x', `${lane(Math.max(0, i - 1)) + m.size / 2}px`); b.classList.toggle('kirik', hit); if (hit && dv > 0 && dv < 400) gsap.fromTo(b.querySelectorAll('i'), { x: 0, y: 0, rotation: 0, opacity: 1 }, { x: () => gsap.utils.random(-70, 70), y: () => gsap.utils.random(70, 190), rotation: () => gsap.utils.random(-260, 260), opacity: 0, duration: 0.8, ease: 'power1.in' }); }
        const p = clamp((foot - f.t - f.z * 0.42) / 90); gsap.set(arts[i], { rotation: ease(p) * (i % 2 ? 24 : -24), y: Math.sin(p * Math.PI) * -12 });
      });
      pill.current.textContent = N + 1 - now; pill.current.parentNode.classList.toggle('gone', !now || heap < m.vh * 0.62);
      if (land === 0 && !landed && !RM) { landed = true; gsap.fromTo(art, { scaleY: 0.7, transformOrigin: '50% 95%' }, { scaleY: 1, duration: 0.7, ease: 'elastic.out(1.1,.35)' }); gsap.from('.theap .tart', { y: () => gsap.utils.random(-26, -6), duration: 0.45, ease: 'bounce.out', stagger: 0.01 }); } else if (land > 0.6) landed = false;
    };
    const tick = () => { if (!still.current) draw(); };
    measure(); draw(); const ro = new ResizeObserver(() => { measure(); draw(); }); ro.observe(el); ro.observe(q('.tin')); gsap.ticker.add(tick);
    if (!RM) gsap.timeline({ repeat: -1, repeatDelay: 3.4, delay: 2 }).to(c.querySelectorAll('.lid'), { attr: { height: 48 }, duration: 0.09, yoyo: true, repeat: 1 });
    return () => { ro.disconnect(); gsap.ticker.remove(tick); };
  }, { scope: root, dependencies: [N, L(NOTE)], revertOnUpdate: true });

  // Lokum'a dokununca o katın eşyası hakkında söylenir.
  const poke = () => { const r = cat.current.getBoundingClientRect(), y = r.top + r.height / 2, f = [...root.current.querySelectorAll('.tfloor')].findIndex((x) => { const b = x.getBoundingClientRect(); return y > b.top && y < b.bottom; }); setSay({ text: f < 0 ? T('Ben yapmadım. Böyle buldum.', 'I did not do it. I found it like this.', 'Yo no fui. Ya estaba así.') : all[f].quip, y: innerHeight - r.top + 8 }); clearTimeout(sayT.current); sayT.current = setTimeout(() => setSay(null), 3200); };
  useEffect(() => () => clearTimeout(sayT.current), []);
  const open = (it, el) => {
    if (busy.current) return; busy.current = true;
    const a = el.querySelector('.tart svg'), b = el.getBoundingClientRect(), go = () => {
      busy.current = false; gsap.set(a, { clearProps: 'all' });
      if (isProject(it)) onPage(it.id, work.map(projectPage), work.indexOf(it), el);
      else if (pagesOf(it).length) onPage(it.id, pagesOf(it), 0, el);
      else onScene(it.id, { x: b.left + b.width / 2, y: b.top + b.height / 2 });
    };
    if (RM) return go();
    gsap.to(a, { rotation: 130, y: 260, duration: 0.42, ease: 'power2.in', onComplete: go });
  };
  // Asansör: seçilen kata iner, Lokum yine düşerek gelir.
  const ride = (i) => { setLift(false); const el = root.current, f = el.querySelectorAll('.tfloor')[i], to = f.offsetTop + f.offsetHeight - el.clientHeight * 0.86, far = Math.abs(to - el.scrollTop); if (RM) el.scrollTop = to; else gsap.to(el, { scrollTop: to, duration: Math.min(1.9, 0.6 + far / 5200), ease: 'power2.inOut' }); };
  return (
    <main className="tel" ref={root} inert={inert}>
      <div className="tin" inert={lift}>
        <header className="thero">
          <div className="ttop"><p className={here ? 'here' : ''} aria-live="polite">{status}</p>{langs}</div>
          <h1>{ME.name.split(' ')[0]}<br />{ME.name.split(' ').slice(1).join(' ')}</h1>
          <p className="lead">{L(QUICK.lead)}</p>
          <p className="tnote">{L(NOTE)}</p>
          <div className="tdesk"><span>{L(T('Kaydır, düşelim', 'Scroll and we fall', 'Desliza y caemos'))}</span></div>
        </header>
        {radio && <Radio radio={radio} className="tradio" />}
        {all.map((it, i) => (
          <section key={it.id} className={`tfloor ${i % 2 ? 'odd' : ''}`} style={{ '--bg': it.bg, '--fg': it.fg }}>
            <div className="tslab" aria-hidden="true"><b /><b />{[0, 1, 2, 3, 4, 5].map((k) => <i key={k} />)}</div>
            <button onClick={(e) => open(it, e.currentTarget)}>
              <span className="tart" aria-hidden="true">{artOf(it)}</span>
              <span className="ttext"><small>{L(T(`${N - i}. kat`, `Floor ${N - i}`, `Piso ${N - i}`))}</small><b>{L(it.about)}</b><span>{first(L(it.text))}</span><u>{L(T('İçeri gir', 'Go in', 'Entrar'))}</u></span>
            </button>
          </section>))}
        <footer className="tend">
          <div className="theap" aria-hidden="true">{all.slice(0, HEAP.length).map((it, i) => <span className="tart" key={it.id} style={{ left: `${HEAP[i][0]}%`, bottom: HEAP[i][1], rotate: `${HEAP[i][2]}deg` }}>{artOf(it)}</span>)}</div>
          <div className="tground">
            <h2>{L(T('Dört ayak üstüne', 'Landed on all fours', 'De pie, como siempre'))}</h2>
            <p>{L(T('Eşyalar için aynı şeyi söyleyemeyiz. Ama Melis’e yazabilirsin.', 'We cannot say the same for the rest. You can write to Melis, though.', 'No podemos decir lo mismo del resto. Pero puedes escribir a Melis.'))}</p>
            <button className="tmain" onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); onNote({ x: b.left + b.width / 2, y: b.top }); }}>{L(T('Melis’e not bırak', 'Leave Melis a note', 'Déjale una nota a Melis'))}</button>
            <p className="tlinks"><a href={`mailto:${ME.email}`}>{L(T('E-posta', 'Email', 'Correo'))}</a><a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a></p>
            <p className="tlinks"><button onClick={onDiary}>{L(T('Günlüğü oku', 'Read the diary', 'Leer el diario'))}</button><button onClick={onMac}>{L(T('Melis girişi', 'Melis sign-in', 'Acceso de Melis'))}</button><button onClick={() => (RM ? (root.current.scrollTop = 0) : gsap.to(root.current, { scrollTop: 0, duration: 2.6, ease: 'power2.inOut' }))}>{L(T('Başa sar', 'Rewind', 'Rebobinar'))}</button></p>
          </div>
        </footer>
      </div>
      <button className="tcat" ref={cat} onClick={poke} inert={lift} aria-label={L(T('Lokum’a dokun', 'Touch Lokum', 'Toca a Lokum'))}><Cat aria-hidden="true" /></button>
      {say && <p className="tsay" role="status" style={{ bottom: say.y }}>{L(say.text)}</p>}
      <button className="tpill gone" aria-label={L(T('Asansör: kat seç', 'Lift: choose a floor', 'Ascensor: elige un piso'))} onClick={() => setLift(true)}><svg viewBox="0 0 18 30" aria-hidden="true"><path d="M9 1l8 11H1zM9 29l8-11H1z" /></svg><b ref={pill} /></button>
      {lift && <Lift all={all} onGo={ride} onClose={() => setLift(false)} />}
    </main>
  );
}

function Lift({ all, onGo, onClose }) {
  const L = useL(), root = useRef(), btn = useRef();
  useGSAP(() => { if (!RM) gsap.from(root.current, { yPercent: 100, duration: 0.4, ease: 'power3.out', clearProps: 'all' }); });
  useEffect(() => { btn.current.focus({ preventScroll: true }); const k = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  return (
    <div className="tlift" ref={root} role="dialog" aria-modal="true" aria-label={L(T('Asansör', 'Lift', 'Ascensor'))}>
      <header><h2>{L(T('Kaçıncı kat?', 'Which floor?', '¿Qué piso?'))}</h2><button ref={btn} onClick={onClose}>{L(T('Kapat', 'Close', 'Cerrar'))}</button></header>
      <ul>{all.map((it, i) => <li key={it.id}><button onClick={() => onGo(i)}><i style={{ background: it.bg, color: it.fg }}>{all.length - i}</i><span>{L(it.about)}</span></button></li>)}</ul>
    </div>
  );
}
