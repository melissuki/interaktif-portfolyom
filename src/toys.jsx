import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap, useGSAP, Draggable, RM, useL } from './lib.js';
import { FORTUNES, BOOKS, STACK, CITIES, ME } from './data.js';
import { POSTS } from './content.js';
import { CatFace, ART, artOf, Semsettin } from './art.jsx';
import { Photos } from './Photos.jsx';
import { Postcard } from './Page.jsx';
import { MEDIA } from './pages.js';
import { play } from './sound.js';
import lokum from './assets/lokum.jpg';

const b = (tr, en, es) => ({ tr, en, es });
const rnd = gsap.utils.random;
const pop = (el, v = {}) => el && gsap.fromTo(el, { scale: 0.7 }, { scale: 1, duration: 0.45, ease: 'back.out(3)', ...v });
// SVG içindeki tıklanabilir gruplar için klavye desteği
const press = (fn) => ({ role: 'button', tabIndex: 0, onClick: fn, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } } });

/* ---------- Fincan: kahve falı ---------- */
const SHAPES = {
  yol: <path d="M-8 44q-34-22-6-40t2-44h14q22 26-4 44t16 40z" />,
  kapi: <path d="M-22 36v-48q0-24 22-24t22 24v48zM10 4a4 4 0 100 1z" fillRule="evenodd" />,
  dag: <path d="M-46 30L-14-28 2-4 14-20 46 30zM-14-28l-10 18 8-4 6 6 4-8z" fillRule="evenodd" />,
  kedi: <path d="M-24-34l12 12h24l12-12q8 20 2 36-6 22-26 22T-26 2q-6-16 2-36zM-10-6a4 5 0 100 1zM16-6a4 5 0 100 1z" fillRule="evenodd" />,
  kus: <path d="M-44 6q22-4 30-18 4-20 20-22 10 0 14 8l16 4-14 6q2 28-22 36l-20 10 6-12q-18 2-30-12z" />,
};
const POS = { yol: [-4, 74], kapi: [-88, 12], dag: [84, 20], kedi: [6, -12], kus: [-8, -96] };
function Fal() {
  const L = useL(), root = useRef(), [i, setI] = useState(null), [seen, setSeen] = useState([]);
  useGSAP(() => { if (!RM) gsap.from('.cup', { rotation: -160, scale: 0.6, duration: 1.4, ease: 'elastic.out(1,.6)', svgOrigin: '0 0' }); }, { scope: root });
  const pick = (f, e) => { setI(f); setSeen((s) => (s.includes(f.id) ? s : [...s, f.id])); play('pop'); gsap.fromTo(e.currentTarget.firstChild, { rotation: -14 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1.4,.3)', transformOrigin: '50% 50%' }); };
  return (
    <div className="fal" ref={root}>
      <svg viewBox="-210 -210 420 420" aria-label={L(b('Kahve falı', 'Coffee grounds'))}>
        <g className="cup">
          <circle cx="8" cy="12" r="196" fill="#000" opacity=".18" /><circle r="196" fill="#fff6ea" /><circle r="186" fill="none" stroke="#c8203f" strokeWidth="6" />{Array.from({ length: 16 }, (_, k) => <circle key={k} cx="0" cy="-172" r="6" fill="#ffb02e" transform={`rotate(${k * 22.5})`} />)}
          <circle r="156" fill="#ecc9cf" /><path d="M140 40q60 0 58-40t-58-34z" fill="#fff6ea" stroke="#ecc9cf" strokeWidth="6" /><circle r="148" fill="#fff6ea" />
          <path d="M-20-138C40-150 98-118 124-70 150-16 132 40 104 88 66 132 10 142-34 134-96 122-140 70-136 8-134-58-88-128-20-138z" fill="#3b1a14" /><path d="M-96-70q30-50 80-44M92 74q-20 30-56 38" stroke="#6b3524" strokeWidth="8" strokeLinecap="round" fill="none" />
          {FORTUNES.map((f) => <g key={f.id} transform={`translate(${POS[f.id]}) scale(.86)`} className={`omen ${i?.id === f.id ? 'on' : ''}`} aria-label={L(f.label)} {...press((e) => pick(f, e))}><g><circle r="46" fill="transparent" />{SHAPES[f.id]}</g></g>)}
        </g>
      </svg>
      <div className="say" aria-live="polite"><svg viewBox="-90 -80 180 150" aria-hidden="true"><CatFace id="fal" /></svg><p>{i ? L(i.text) : L(b('Falcı Lokum burada. Telvedeki şekillerden birine dokun.', 'Lokum the fortune teller will see you now. Tap a shape in the grounds.'))}{seen.length === FORTUNES.length && <> <b>{L(b('Neyse halin, çıksın falin.', 'May it all come true.'))}</b></>}{i?.id === 'kus' && <> <a href={`mailto:${ME.email}`}>{ME.email}</a></>}</p></div>
    </div>
  );
}

/* ---------- Kitaplar: sırtlar hep aynı yerde durur, seçilen altta açılır ---------- */
function Kitaplar() {
  const L = useL(), [on, setOn] = useState(1), root = useRef(), first = useRef(true), k = BOOKS[on];
  useGSAP(() => {
    if (RM) return;
    if (first.current) { first.current = false; gsap.from('.spine > span', { x: 60, opacity: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' }); return; }
    gsap.fromTo('.leaf', { rotationY: -150 }, { rotationY: 0, duration: 0.55, ease: 'power2.out', transformOrigin: '0% 50%', overwrite: true });
  }, { scope: root, dependencies: [on] });
  return (
    <div className="books" ref={root}>
      <div className="stack">{BOOKS.map((b2, i) => <button key={i} className="spine" aria-pressed={on === i} onClick={() => { setOn(i); play('pop'); }}><span style={{ '--c': b2.c, '--t': i ? '#3a0f22' : '#fff', '--in': `${[4, 0, 6, 2, 5][i]}%` }}><b>{L(b2.t)}</b><i /></span></button>)}</div>
      <div className="open" aria-live="polite" style={{ '--c': k.c }}><div className="sheetl"><h3>{L(k.t)}</h3><p>{L(k.s)}</p></div><div className="leaf"><p>{L(k.d)}</p></div></div>
    </div>
  );
}

/* ---------- Telefon: Catstagram ---------- */
function Telefon() {
  const L = useL(), root = useRef(), log = useRef(), [tab, setTab] = useState('feed'), [likes, setLikes] = useState(0);
  const [msgs, setMsgs] = useState([{ me: 0, t: b('Mama?', 'Food?') }]), [typing, setTyping] = useState(false), tm = useRef();
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { log.current?.scrollTo(0, 9e4); }, [msgs, typing]);
  const like = (e) => {
    setLikes((n) => n + 1); play('pop');
    const box = root.current.querySelector('.photo'), r = box.getBoundingClientRect(), h = document.createElement('span'); h.className = 'heart';
    const byKey = !e.clientX; h.style.left = `${byKey ? r.width / 2 : e.clientX - r.left}px`; h.style.top = `${byKey ? r.height / 2 : e.clientY - r.top}px`; box.append(h);
    gsap.timeline({ onComplete: () => h.remove() }).fromTo(h, { xPercent: -50, yPercent: -50, scale: 0, rotation: rnd(-30, 30) }, { scale: rnd(0.8, 1.5), duration: 0.3, ease: 'back.out(3)' }).to(h, { y: -160, x: rnd(-50, 50), opacity: 0, duration: 0.8, ease: 'power1.in' });
  };
  const ANS = [b('Mrrp.', 'Mrrp.'), b('Hayır.', 'No.'), b('Klavyenin üstündeyim, sonra yaz.', 'Lying on the keyboard, write later.'), b('Önce mama.', 'Food first.')];
  const send = (t) => { if (typing) return; setMsgs((m) => [...m, { me: 1, t }]); setTyping(true); play('pop'); tm.current = setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { me: 0, t: ANS[(m.length >> 1) % 4] }]); play('bell'); }, 1100); };
  return (
    <div className="phone" ref={root}>
      <div className="screen">
        <div className="tabs"><button aria-pressed={tab === 'feed'} onClick={() => setTab('feed')}>{L(b('Akış', 'Feed'))}</button><button aria-pressed={tab === 'dm'} onClick={() => setTab('dm')}>{L(b('Mesajlar', 'Messages'))}</button></div>
        {tab === 'feed' ? <>
          <p className="who"><img src={lokum} alt="" /><b>Lokum</b> @lokum</p>
          <button className="photo" onClick={like} aria-label={L(b('Fotoğrafı beğen', 'Like the photo'))}><img src={lokum} alt={L(b('Lokum kameraya hiç memnun olmayan bir ifadeyle bakıyor', 'Lokum looking deeply unimpressed at the camera'))} /></button>
          <p className="cap"><b>{likes ? L(b(`${likes} beğeni`, `${likes} ${likes === 1 ? 'like' : 'likes'}`, `${likes} me gusta`)) : L(b('Fotoğrafa dokun', 'Tap the photo'))}</b><br />{likes > 9 ? L(b('Yeter. Yüzüm eskidi.', 'Enough. You are wearing out my face.')) : L(b('Bu benim mutlu halim.', 'This is my happy face.'))}</p>
        </> : <>
          <div className="log" ref={log} aria-live="polite">{msgs.map((m, i) => <p key={i} className={m.me ? 'me' : ''}>{L(m.t)}</p>)}{typing && <p className="dots">…</p>}</div>
          <div className="quick">{[b('Pspsps', 'Pspsps'), b('Nasılsın?', 'How are you?'), b('Fincanı sen mi kırdın?', 'Did you break the cup?')].map((t) => <button key={t.en} onClick={() => send(t)}>{L(t)}</button>)}</div>
        </>}
      </div>
    </div>
  );
}

/* ---------- Pizza ---------- */
const ring = (r, c, w) => <circle r={r} fill="none" stroke={c} strokeWidth={w} />;
const TOP = {
  Pepperoni: <><circle r="19" fill="#8e1a20" /><circle r="16" fill="#c8323a" /><g fill="#e8707a"><circle cx="-6" cy="-5" r="2.5" /><circle cx="6" cy="2" r="2" /><circle cx="-3" cy="8" r="2" /></g></>,
  Sucuk: <><ellipse rx="19" ry="13" fill="#5e1c10" /><ellipse rx="16" ry="10" fill="#93351f" /><g fill="#d98a5a"><circle cx="-7" cy="-2" r="2" /><circle cx="5" cy="-4" r="1.8" /><circle cx="3" cy="4" r="2" /></g></>,
  Domates: <><circle r="19" fill="#c42a1c" /><circle r="15.5" fill="#f0604a" />{[0, 90, 180, 270].map((a) => <ellipse key={a} cx="0" cy="-8" rx="4.5" ry="5.5" fill="#ffc39a" transform={`rotate(${a})`} />)}</>,
  Mısır: <g fill="#ffcf1f" stroke="#d99a00" strokeWidth="1.5"><ellipse cx="-8" cy="-3" rx="7" ry="5.5" /><ellipse cx="7" cy="-6" rx="7" ry="5.5" transform="rotate(30 7 -6)" /><ellipse cx="2" cy="8" rx="7" ry="5.5" transform="rotate(-20 2 8)" /></g>,
  Soğan: <>{ring(17, '#8d4a96', 4)}{ring(11, '#fbeefb', 5)}{ring(5, '#c795cc', 2)}</>,
  Jalapeno: <>{ring(13, '#3f7a1c', 6)}{ring(9, '#b9dc7a', 3)}<g fill="#fff6c9"><circle cx="-3" cy="-2" r="2" /><circle cx="4" cy="2" r="2" /></g></>,
  Biber: <path d="M-18 6Q-8-16 16-8" fill="none" stroke="#1f8a3c" strokeWidth="9" strokeLinecap="round" />,
  Tavuk: <><path d="M-18-2Q-16-14-2-12 14-14 18-2 18 12 2 12-16 14-18-2z" fill="#d9964e" /><path d="M-10-8l-4 14M-1-9l-4 17M9-8L5 8" stroke="#8a4c1a" strokeWidth="3" strokeLinecap="round" /></>,
  Sarımsak: <g fill="#fffdf2" stroke="#c9b98c" strokeWidth="2"><path d="M-14 4Q-12-12 0-10-6-2-2 8-10 12-14 4z" /><path d="M4 8Q4-6 16-6 12 2 14 10 8 14 4 8z" /></g>,
  Ananas: <><path d="M-18 12L-6-14 18-6 12 14z" fill="#ffd21f" stroke="#c98a00" strokeWidth="2.5" strokeLinejoin="round" /><path d="M-9 11L-1-10M2 12l7-19" stroke="#e6a800" strokeWidth="2.5" /></>,
  Kabak: <><circle r="18" fill="#3f7f2e" /><circle r="14.5" fill="#dcebb0" /><g fill="#a9c96a"><circle cx="-5" cy="-3" r="2" /><circle cx="5" cy="-3" r="2" /><circle cy="6" r="2" /></g></>,
};
const NAMES = Object.keys(TOP), LIMIT = 10;
// Her malzeme kendi düşüşünü ve kendi çıkışını oynatır; diğerleri yerinden kıpırdamaz.
function Topping({ name, gone, onGone, onPick }) {
  const g = useRef(), k = NAMES.indexOf(name), done = useRef(onGone), goneRef = useRef(gone); done.current = onGone; goneRef.current = gone; // hızlıca geri eklenen malzeme silinmesin
  useGSAP(() => {
    const c = g.current.querySelectorAll('.pc');
    if (gone) gsap.to(c, { y: -40, scale: 0, opacity: 0, duration: RM ? 0.01 : 0.25, stagger: 0.02, ease: 'back.in(2)', overwrite: true, onComplete: () => goneRef.current && done.current(name) });
    else gsap.fromTo(c, { y: -260, scale: 1, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: RM ? 0.01 : 0.45, stagger: 0.03, ease: 'bounce.out', overwrite: true });
  }, { dependencies: [gone] });
  return <g ref={g} className="tp" onClick={() => onPick(name)}>{Array.from({ length: 6 }, (_, j) => { const n = j * 11 + k, a = n * 2.39996, r = 16 + 112 * Math.sqrt((n + 0.5) / 66); return <g key={j} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) rotate(${n * 47})`}><g className="pc">{TOP[name]}</g></g>; })}</g>;
}
const TEN = { Sucuk: 'Turkish sausage', Domates: 'Tomato', Mısır: 'Corn', Soğan: 'Onion', Biber: 'Pepper', Tavuk: 'Chicken', Sarımsak: 'Garlic', Ananas: 'Pineapple', Kabak: 'Courgette' };
const TES = { Sucuk: 'Salchicha turca', Domates: 'Tomate', Mısır: 'Maíz', Soğan: 'Cebolla', Biber: 'Pimiento', Tavuk: 'Pollo', Sarımsak: 'Ajo', Ananas: 'Piña', Kabak: 'Calabacín', Jalapeno: 'Jalapeño' };
function Pizza() {
  const L = useL(), root = useRef(), [on, setOn] = useState(['Pepperoni', 'Mısır']), [shown, setShown] = useState(['Pepperoni', 'Mısır']), [done, setDone] = useState(false);
  const nm = (t) => L(b(t, TEN[t] || t, TES[t] || t));
  const flip = (t) => {
    if (!on.includes(t) && on.length >= LIMIT) return;
    setDone(false); play('pop');
    if (on.includes(t)) setOn(on.filter((x) => x !== t)); else { setOn([...on, t]); setShown((s) => (s.includes(t) ? s : [...s, t])); }
  };
  const order = () => { setDone(true); play('bell'); gsap.fromTo(root.current.querySelector('.pie'), { rotation: 0 }, { rotation: 720, duration: 1.6, ease: 'power3.out', svgOrigin: '0 0' }); };
  const total = (85.5 + on.length * 5).toFixed(2), ok = on.length >= 4;
  return (
    <div className="pizza" ref={root}>
      <svg viewBox="-190 -190 380 380" aria-hidden="true"><ellipse cx="8" cy="14" rx="178" ry="176" fill="#000" opacity=".16" /><g className="pie"><circle r="176" fill="#c97a2c" /><circle r="170" fill="#e8a24a" /><circle r="148" fill="#c3271f" /><path d="M0-142C60-150 128-90 138-20 148 60 84 140 4 140-70 146-140 84-140 6-142-74-74-136 0-142z" fill="#ffd873" /><path d="M-80-70q40-40 90-34M70 60q-20 40-70 44" stroke="#ffe9a8" strokeWidth="10" strokeLinecap="round" fill="none" />
        {shown.map((t) => <Topping key={t} name={t} gone={!on.includes(t)} onPick={flip} onGone={(x) => setShown((s) => s.filter((y) => y !== x))} />)}</g></svg>
      <div className="chips">{NAMES.map((t) => <button key={t} aria-pressed={on.includes(t)} disabled={!on.includes(t) && on.length >= LIMIT} onClick={() => flip(t)}><i aria-hidden="true">{on.includes(t) ? '−' : '+'}</i>{nm(t)}</button>)}</div>
      <div className="bill"><p><b>{total} ₺</b><span aria-live="polite">{done ? (on.includes('Ananas') ? L(b('Sipariş alındı. Ananas için Lokum’a hesap vereceksin.', 'Order placed. You will answer to Lokum for the pineapple.')) : L(b('Sipariş alındı! (Şakacıktan.)', 'Order placed! (Only pretend.)'))) : ok ? L(b(`${on.length} malzeme, en fazla 10`, `${on.length} toppings, 10 at most`, `${on.length} ingredientes, 10 como máximo`)) : L(b(`En az 4 malzeme seç, ${4 - on.length} kaldı`, `Pick at least 4 toppings, ${4 - on.length} to go`, `Elige al menos 4 ingredientes, faltan ${4 - on.length}`))}</span></p><button className="solid" disabled={!ok} onClick={order}>{L(b('Sipariş ver', 'Order'))}</button></div>
    </div>
  );
}

/* ---------- Bavul: kartpostallar; basınca şehrin sayfası açılır ---------- */
function Bavul({ onPage }) {
  const root = useRef();
  useGSAP(() => { if (!RM) gsap.from('.postal', { y: 260, rotation: () => rnd(-24, 24), opacity: 0, duration: 0.8, delay: 0.6, stagger: 0.14, ease: 'back.out(1.5)', clearProps: 'all' }); }, { scope: root });
  return <div className="postals" ref={root}>{CITIES.map((c, i) => <Postcard key={c.id} city={c} onOpen={(el) => { play('pop'); onPage(i, el); }} />)}</div>;
}

/* ---------- Çanta: Redux sepeti ---------- */
const WEAR = [
  { id: 1, n: b('Tişört', 'T-shirt'), p: 12, d: <path d="M30 20l18-8q12 12 24 0l18 8 18 26-18 12-6-8v58H36V50l-6 8-18-12z" fill="#c8203f" /> },
  { id: 2, n: b('Elbise', 'Dress'), p: 30, d: <path d="M42 10h8q10 14 20 0h8l4 34-6 12 24 52H20l24-52-6-12z" fill="#2f57c9" /> },
  { id: 3, n: b('Şapka', 'Hat'), p: 9, d: <><path d="M34 72q-2-46 26-46t26 46z" fill="#ffb02e" /><path d="M33 62h54v12H33z" fill="#c8203f" /><ellipse cx="60" cy="78" rx="52" ry="12" fill="#ffb02e" /></> },
  { id: 4, n: b('Çorap', 'Sock'), p: 5, d: <><path d="M40 12h32v50l22 16q12 12 0 22t-26 2L44 84q-4-6-4-14z" fill="#23856d" /><path d="M40 12h32v14H40z" fill="#fff" /></> },
];
function Canta() {
  const L = useL(), root = useRef(), [cart, setCart] = useState([]), [log, setLog] = useState(['@@INIT']);
  const total = cart.reduce((s, c) => s + c.count * WEAR[c.id - 1].p, 0);
  const add = (w, e) => {
    setCart((c) => (c.some((x) => x.id === w.id) ? c.map((x) => (x.id === w.id ? { ...x, count: x.count + 1 } : x)) : [...c, { id: w.id, count: 1 }]));
    setLog((l) => ['shoppingCart/SET_CART', ...l].slice(0, 4)); play('pop');
    if (RM) return;
    const src = e.currentTarget.querySelector('svg'), a = src.getBoundingClientRect(), t = root.current.querySelector('.bag'), z = t.getBoundingClientRect(), f = src.cloneNode(true);
    f.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;z-index:99;pointer-events:none`; document.body.append(f);
    gsap.timeline({ onComplete: () => f.remove() }).to(f, { x: z.left + z.width / 2 - a.left - a.width / 2, duration: 0.6, ease: 'none' }, 0).to(f, { y: z.top - a.top - 40, duration: 0.6, ease: 'back.in(2.4)' }, 0).to(f, { rotation: rnd(-180, 180), scale: 0.3, duration: 0.6 }, 0).add(() => gsap.fromTo(t, { rotation: 9 }, { rotation: 0, duration: 0.8, ease: 'elastic.out(1.4,.3)' }), 0.55);
  };
  return (
    <div className="shop" ref={root}>
      <div className="rail">{WEAR.map((w) => <button key={w.id} onClick={(e) => add(w, e)}><svg viewBox="0 0 120 120" aria-hidden="true">{w.d}</svg><b>{L(w.n)}</b><span>${w.p}</span></button>)}</div>
      <div className="state">
        <svg className="bag" viewBox="0 0 120 130" aria-hidden="true"><path d="M38 44V30q0-22 22-22t22 22v14" fill="none" stroke="#40121c" strokeWidth="6" /><path d="M12 40h96l8 86H4z" fill="#23856d" /><path d="M84 40h24l8 86H88z" fill="#17604e" /><text x="50" y="96" textAnchor="middle" fontSize="38" fontWeight="800" fill="#fff6ea">{cart.reduce((s, c) => s + c.count, 0)}</text></svg>
        <pre aria-live="polite">{log.map((l, i) => `${i ? ' ' : '>'} ${l}`).join('\n')}{`\n\ncart: [${cart.map((c) => `\n  { id: ${c.id}, count: ${c.count}, checked: true }`).join(',')}${cart.length ? '\n' : ''}]\ntotal: $${total}`}</pre>
      </div>
      <button className="solid" disabled={!cart.length} onClick={() => { setCart([]); setLog((l) => ['shoppingCart/SET_CART', ...l].slice(0, 4)); play('scrape'); }}>{L(b('Sepeti boşalt (Lokum yöntemi)', 'Empty the cart (Lokum’s way)'))}</button>
    </div>
  );
}

/* ---------- Kavanoz: küçük bir daire fiziği ---------- */
function Kavanoz() {
  const L = useL(), box = useRef(), pick = useRef(null), [sel, setSel] = useState(null);
  const all = useMemo(() => Object.entries(STACK).flatMap(([k, g]) => g.items.map((t) => ({ t, k, c: g.c, f: g.f }))), []);
  useEffect(() => { pick.current = sel; }, [sel]);
  useEffect(() => {
    const el = box.current, nodes = [...el.querySelectorAll('.ball')];
    let w = el.clientWidth, h = el.clientHeight, r = w < 480 ? 32 : 41;
    const balls = nodes.map((n, i) => ({ n, k: all[i].k, x: rnd(r, w - r), y: RM ? rnd(r, h - r) : -rnd(40, 1100), vx: rnd(-60, 60), vy: 0, a: rnd(-20, 20) }));
    const size = () => { w = el.clientWidth; h = el.clientHeight; r = w < 480 ? 32 : 41; nodes.forEach((n) => { n.style.width = n.style.height = `${r * 2}px`; }); }; size();
    const ro = new ResizeObserver(size); ro.observe(el);
    let held = null, mx = -999, my = -999, lx = 0, ly = 0, hit = 0;
    const pos = (e) => { const q = el.getBoundingClientRect(); lx = mx; ly = my; mx = e.clientX - q.left; my = e.clientY - q.top; };
    const down = (e) => { pos(e); held = balls.find((o) => Math.hypot(o.x - mx, o.y - my) < r) || null; if (held) { el.setPointerCapture(e.pointerId); play('pop'); } };
    const up = () => { held = null; }, out = () => { if (!held) mx = my = -999; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', pos); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', out);
    const step = (dt) => {
      for (const o of balls) {
        const s = pick.current;
        if (s && o.k === s) { o.vx += (w / 2 - o.x) * 26 * dt; o.vy += (h * 0.32 - o.y) * 26 * dt; o.vx *= 0.94; o.vy *= 0.94; } else o.vy += 1500 * dt;
        if (o === held) { o.vx = (mx - o.x) * 14; o.vy = (my - o.y) * 14; }
        else if (mx > -900) { const dx = o.x - mx, dy = o.y - my, d = Math.hypot(dx, dy) || 1; if (d < r + 14) { o.vx += (dx / d) * 2600 * dt; o.vy += (dy / d) * 2600 * dt; } }
        o.vx *= 0.997; o.x += o.vx * dt; o.y += o.vy * dt;
        if (o.x < r) { o.x = r; o.vx *= -0.5; } if (o.x > w - r) { o.x = w - r; o.vx *= -0.5; }
        if (o.y > h - r) { o.y = h - r; if (o.vy > 260 && performance.now() - hit > 90) { hit = performance.now(); play('tick'); } o.vy *= -0.42; o.vx *= 0.985; }
      }
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const p = balls[i], q = balls[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.01, ov = r * 2 - d;
        if (ov <= 0) continue;
        const nx = dx / d, ny = dy / d, m = ov * 0.48; p.x -= nx * m; p.y -= ny * m; q.x += nx * m; q.y += ny * m;
        const rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; if (rv < 0) { const k = rv * 0.62; p.vx += k * nx; p.vy += k * ny; q.vx -= k * nx; q.vy -= k * ny; }
      }
    };
    const tick = (_, ms) => { const dt = Math.min(ms, 34) / 4000; for (let k = 0; k < 4; k++) step(dt); for (const o of balls) { o.a += o.vx * 0.006; o.n.style.transform = `translate(${o.x - r}px,${o.y - r}px) rotate(${Math.sin(o.a * 0.06) * 24}deg)`; } };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); ro.disconnect(); };
  }, []);
  return (
    <div className="jar"><div className="chips">{Object.entries(STACK).map(([k, g]) => <button key={k} aria-pressed={sel === k} onClick={() => { setSel(sel === k ? null : k); play('pop'); }}><i style={{ background: g.c }} />{L(g.name)}</button>)}</div>
      <div className="balls" ref={box}>{all.map((o) => <div key={o.t} className={`ball ${sel && sel !== o.k ? 'dim' : ''}`} style={{ background: o.c, color: o.f }}>{o.t}</div>)}</div></div>
  );
}

/* ---------- Koli: satış fişi ---------- */
const REASON = [b('Kedi istemedi', 'Cat did not approve'), b('Beden olmadı', 'Wrong size'), b('Vazgeçti', 'Changed mind')];
const SALES = Array.from({ length: 30 }, (_, i) => { const q = 2 + ((i * 7) % 5), k = i % 7 === 3 ? 'iade' : i % 5 === 4 ? 'iptal' : 'satis'; return { day: i + 1, q: k === 'satis' ? q : 1, k, gross: (k === 'satis' ? q : 1) * 249.9, why: REASON[i % 3] }; });
function Koli() {
  const L = useL(), root = useRef(), [days, setDays] = useState(7), rows = SALES.slice(0, days);
  const f = (n) => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const gross = rows.filter((r) => r.k === 'satis').reduce((s, r) => s + r.gross, 0), com = gross * 0.185, ship = rows.filter((r) => r.k !== 'iptal').length * 45, net = gross - com - ship;
  useGSAP(() => { if (!RM) gsap.from('.slip', { yPercent: -100, duration: 1.8, ease: 'steps(16)', delay: 0.7 }); }, { scope: root });
  return (
    <div className="parcel" ref={root}>
      <label>{L(b(`İlk ${days} gün`, `First ${days} days`, `Primeros ${days} días`))}<input type="range" min="3" max="30" value={days} onChange={(e) => { setDays(+e.target.value); play('tick'); }} /></label>
      <div className="slot" /><div className="mask"><div className="slip">
        <p className="top"><b>{L(b('Mağaza raporu', 'Store report'))}</b><span>{L(b('Örnek veri', 'Sample data'))}</span></p>
        <ul>{rows.map((r) => <li key={r.day} className={r.k}><span>{L(b(`${r.day}. gün`, `Day ${r.day}`, `Día ${r.day}`))}</span><span>{r.k === 'satis' ? L(b(`Satış, ${r.q} adet`, `Sale, ${r.q} pcs`, `Venta, ${r.q} uds.`)) : `${r.k === 'iade' ? L(b('İade', 'Return')) : L(b('İptal', 'Cancelled'))}: ${L(r.why)}`}</span><span>{r.k === 'satis' ? f(r.gross) : r.k === 'iade' ? '−45,00' : '0,00'}</span></li>)}</ul>
        <dl><dt>{L(b('Brüt satış', 'Gross sales'))}</dt><dd>{f(gross)} ₺</dd><dt>{L(b('Komisyon, %18,5', 'Commission, 18.5%'))}</dt><dd>−{f(com)} ₺</dd><dt>{L(b('Kargo', 'Shipping'))}</dt><dd>−{f(ship)} ₺</dd><dt className="net">{L(b('Net ciro', 'Net revenue'))}</dt><dd className="net">{f(net)} ₺</dd></dl>
      </div></div>
    </div>
  );
}

/* ---------- Konsol: görev oyunu ---------- */
const PIX = ['.X......X.', '.XX....XX.', '.XXXXXXXX.', '.XOXXXXOX.', '.XXXPPXXX.', '..XXXXXX..', '..XXXXXX.X', '..XXXXXX.X', '..XXXXXXX.', '..X.XX.X..'];
const TASKS = [b('Kahve yap', 'Make coffee'), b('Commit at', 'Make a commit'), b('Kediyi klavyeden indir', 'Move the cat off the keyboard'), b('Bug’ı bul', 'Find the bug'), b('Bug’ı kedi sanma', 'Don’t blame the cat'), b('Deploy et', 'Deploy'), b('Su iç', 'Drink water'), b('Kediyi tekrar indir', 'Move the cat again'), b('Portfolyoya bak', 'Browse a portfolio'), b('Lokum’u sev', 'Pet Lokum')];
function Konsol() {
  const L = useL(), root = useRef(), [xp, setXp] = useState(0), [list, setList] = useState([0, 1, 2, 3]), next = useRef(4);
  const lvl = Math.floor(xp / 100) + 1, pct = xp % 100;
  const done = (k) => {
    const up = (xp + 20) % 100 === 0; setXp(xp + 20); setList((l) => l.map((x) => (x === k ? next.current++ : x))); play(up ? 'bell' : 'pop');
    if (!RM) gsap.timeline().to(root.current.querySelector('.pet'), { y: up ? -46 : -22, duration: 0.18, ease: 'steps(4)' }).to(root.current.querySelector('.pet'), { y: 0, duration: 0.18, ease: 'steps(4)' });
  };
  return (
    <div className="gb" ref={root}>
      <div className="lcd"><svg className="pet" viewBox="0 0 10 10" shapeRendering="crispEdges" style={{ width: `${Math.min(34 + lvl * 8, 70)}%` }} aria-hidden="true">{PIX.flatMap((r, y) => [...r].map((c, x) => c !== '.' && <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={c === 'O' ? '#b9d47c' : c === 'P' ? '#6f8a3a' : '#27310c'} />))}</svg><p aria-live="polite"><b>{L(b(`Seviye ${lvl}`, `Level ${lvl}`, `Nivel ${lvl}`))}</b><span>{pct}/100 XP</span></p><div className="xp"><i style={{ width: `${pct}%` }} /></div></div>
      <ul>{list.map((k) => <li key={k}><button onClick={() => done(k)}><i />{L(TASKS[k % TASKS.length])}<b>+20 XP</b></button></li>)}</ul>
    </div>
  );
}

/* ---------- Bilgisayar: sürüklenen pencereler ---------- */
function Bilgisayar() {
  const L = useL(), root = useRef(), z = useRef(5), [dark, setDark] = useState(false), [en, setEn] = useState(false), [shut, setShut] = useState([]);
  const T = (tr, e) => (en ? e : tr);
  useGSAP(() => {
    Draggable.create('.win', { trigger: undefined, bounds: '.desk', cancel: 'button', edgeResistance: 0.8, inertia: !RM, zIndexBoost: false, allowNativeTouchScrolling: false, onPress() { this.target.style.zIndex = ++z.current; } });
    if (!RM) gsap.from('.win', { scale: 0, duration: 0.5, ease: 'back.out(1.8)', stagger: 0.14, delay: 0.7 });
  }, { scope: root });
  const toggle = (k) => { play('pop'); const el = root.current.querySelector(`[data-w="${k}"]`), off = shut.includes(k); if (off) { setShut((s) => s.filter((x) => x !== k)); gsap.to(el, { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'back.out(1.6)' }); el.style.zIndex = ++z.current; } else { setShut((s) => [...s, k]); gsap.to(el, { scale: 0.05, autoAlpha: 0, transformOrigin: '50% 160%', duration: 0.35, ease: 'power2.in' }); } };
  const W = [
    ['tema', T('Görünüm', 'Appearance'), <><p>{T('Karanlık mod tercihi localStorage’da saklanıyor.', 'The dark mode choice is kept in localStorage.')}</p><button className="solid" aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? T('Aydınlat', 'Lights on') : T('Karart', 'Lights off')}</button></>],
    ['dil', T('Dil', 'Language'), <><p>{T('İki dil, tek içerik dosyası, Context API.', 'Two languages, one content file, Context API.')}</p><button className="solid" onClick={() => setEn(!en)}>{en ? 'Türkçe' : 'English'}</button></>],
    ['test', T('Testler', 'Tests'), <pre>{'✓ useLocalStorage\n✓ AppContext'}</pre>],
    ['lokum', 'lokum.jpg', <img src={lokum} alt="Lokum" draggable="false" />],
  ];
  return (
    <div className={`mac ${dark ? 'dark' : ''}`} ref={root}><div className="desk">
      <p className="bar"><b>Melis</b><span>{T('Dosya', 'File')}</span><span>{T('Düzen', 'Edit')}</span><span>{T('Miyav', 'Meow')}</span></p>
      {W.map(([k, t, body]) => <div key={k} className={`win ${k}`} data-w={k}><p className="tb"><button aria-label={T('Kapat', 'Close')} onClick={() => toggle(k)} />{t}</p><div>{body}</div></div>)}
      <div className="dock">{W.map(([k, t]) => <button key={k} className={shut.includes(k) ? 'off' : ''} onClick={() => toggle(k)}>{t}</button>)}</div>
    </div><div className="chin"><i /><i /><i /></div></div>
  );
}

/* ---------- Anahtar: iki rol ---------- */
function Anahtar() {
  const L = useL(), root = useRef(), [admin, setAdmin] = useState(false), first = useRef(true);
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    play('scrape'); if (RM) return;
    gsap.timeline().fromTo('.key', { x: 130 }, { x: 0, duration: 0.3, ease: 'power2.in' }).fromTo('.key', { rotation: 0 }, { rotation: 26, duration: 0.16, yoyo: true, repeat: 1, svgOrigin: '36 45' }).fromTo('.room', { rotationY: -80, opacity: 0.4 }, { rotationY: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.3)' });
  }, { scope: root, dependencies: [admin] });
  const R = admin ? { t: b('Yönetici odası', 'Admin room'), r: [['/admin/products', b('Ürünleri listele', 'List products')], ['/admin/products/create', b('Ürün ekle', 'Add a product')], ['/admin/products/{id}/edit', b('Ürünü düzenle, sil', 'Edit or delete a product')], ['/admin/orders', b('Siparişleri gör', 'View orders')]] }
    : { t: b('Mağaza', 'Storefront'), r: [['/', b('Ürünlere bak', 'Browse products')], ['/product/{id}', b('Ürün detayı', 'Product detail')], ['/cart', b('Sepet', 'Cart')], ['/checkout', b('Siparişi tamamla', 'Check out')]] };
  return (
    <div className="keys2" ref={root}>
      <div className="chips"><button aria-pressed={!admin} onClick={() => setAdmin(false)}>{L(b('Ziyaretçi anahtarı', 'Visitor key'))}</button><button aria-pressed={admin} onClick={() => setAdmin(true)}>{L(b('Yönetici anahtarı', 'Admin key'))}</button></div>
      <div className="doorway"><div className={`room ${admin ? 'adm' : ''}`} aria-live="polite"><h3>{L(R.t)}</h3><ul>{R.r.map(([p, t]) => <li key={p}><b>{L(t)}</b><code>{p}</code></li>)}</ul></div>
        <svg viewBox="0 0 200 90" aria-hidden="true"><circle cx="36" cy="45" r="32" fill="#4a0f25" /><circle cx="36" cy="45" r="24" fill="#ffd166" /><path d="M31 32h10v26H31z" fill="#4a0f25" /><g className="key" fill="none" stroke={admin ? '#ffd166' : '#fff'} strokeWidth="11"><path d="M36 45h92M52 45v16M68 45v12" /><circle cx="152" cy="45" r="22" /></g></svg></div>
    </div>
  );
}

/* ---------- Konteyner: canlı grafik ---------- */
function Konteyner() {
  const L = useL(), [hist, setHist] = useState(() => Array.from({ length: 24 }, (_, i) => ({ ms: 14 + ((i * 37) % 22), s: 200 }))), [log, setLog] = useState([]), [cat, setCat] = useState(false), n = useRef(0);
  const hit = (path) => {
    const s = path === '/error' ? 500 : path === 'POST /notes' ? 201 : 200, ms = path === '/slow' ? 2000 : Math.round(rnd(12, 40));
    n.current++; setHist((h) => [...h.slice(1), { ms, s }]); setLog((l) => [{ id: n.current, level: s === 500 ? 'error' : 'info', m: `${path.includes(' ') ? path : 'GET ' + path} ${s} ${ms}ms` }, ...l].slice(0, 5)); play(s === 500 ? 'bad' : 'tick');
  };
  const hr = useRef(hit); hr.current = hit;
  useEffect(() => { const t = setInterval(() => hr.current('/health'), 2200); return () => clearInterval(t); }, []);
  useEffect(() => { if (!cat) return; let i = 0; const t = setInterval(() => { hr.current(['/error', '/notes', '/error', '/slow', '/error'][i % 5]); if (++i > 11) setCat(false); }, 170); return () => clearInterval(t); }, [cat]);
  const err = hist.filter((h) => h.s === 500).length;
  return (
    <div className="ops">
      <ol className="pipe">{['git push', 'pytest', 'docker build', 'smoke test', 'GHCR'].map((x) => <li key={x}>{x}</li>)}</ol>
      <div className="graph" role="img" aria-label={L(b(`Son 24 istek, ${err} hata`, `Last 24 requests, ${err} errors`, `Últimas 24 peticiones, ${err} errores`))}>{hist.map((h, i) => <i key={i} className={h.s === 500 ? 'bad' : h.ms > 999 ? 'slow' : ''} style={{ height: `${h.s === 500 ? 70 : Math.min(8 + h.ms * 0.9, 100)}%` }} />)}</div>
      <p className="cap"><b className={err > 5 ? 'bad' : ''}>{Math.round((1 - err / 24) * 100)}%</b> {L(b('başarılı, son 24 istek (simülasyon)', 'successful, last 24 requests (simulated)'))}</p>
      <div className="chips">{['/health', 'POST /notes', '/slow', '/error'].map((p) => <button key={p} onClick={() => hit(p)}>{p}</button>)}<button className="solid" disabled={cat} onClick={() => setCat(true)}>{L(b('Lokum klavyeye çıksın', 'Let Lokum on the keyboard'))}</button></div>
      <pre>{log.length ? log.map((l) => <span key={l.id} className={l.level}>{`{"level":"${l.level}","message":"${l.m}"}\n`}</span>) : L(b('Loglar bekleniyor…', 'Waiting for logs…'))}</pre>
    </div>
  );
}

/* ---------- Evrak çantası: sallanan yaka kartları ---------- */
function Evrak({ item, onPage }) {
  const L = useL(), JOBS = item.list, root = useRef(), said = (i) => POSTS.filter((p) => p.to === `is-${i}`).length;
  useGSAP(() => {
    const swing = (el, from) => gsap.fromTo(el, { rotation: from ?? gsap.getProperty(el, 'rotation') }, { rotation: 0, duration: 3, ease: 'elastic.out(1.2,.18)' });
    gsap.utils.toArray('.badge').forEach((el, i) => {
      gsap.set(el, { transformOrigin: '50% 0%' });
      if (!RM) swing(el, i ? -26 : 26);
      Draggable.create(el, { type: 'rotation', bounds: { minRotation: -35, maxRotation: 35 }, onPress() { gsap.killTweensOf(el); this.update(); }, onRelease() { swing(el); }, onDragEnd() { play('bell'); }, onClick() { play('pop'); onPage(i, el); } });
    });
  }, { scope: root });
  return <div className="badges" ref={root}>{JOBS.map((j, i) => <div className="badge" key={i} role="button" tabIndex={0} aria-label={`${L(j.t)}, ${L(j.o)}. ${L(b('Sayfasını aç', 'Open its page', 'Abrir su página'))}`} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPage(i, e.currentTarget); } }}><i /><div><p className="org">{L(j.o)}</p><h3>{L(j.t)}</h3><p>{L(j.x)}</p><b>{L(j.d)}</b>{said(i) > 0 && <em>{L(b(`${said(i)} günlük yazısı`, `${said(i)} diary ${said(i) > 1 ? 'entries' : 'entry'}`, `${said(i)} ${said(i) > 1 ? 'entradas' : 'entrada'} de diario`))}</em>}<u>{L(b('Sayfasını aç', 'Open its page', 'Abrir su página'))}</u></div></div>)}</div>;
}

/* ---------- Şemsettin'in turuncu kedisi: dil modeli eğitimi ---------- */
const SAY = [
  [0, b('gx ##e tq qq 7 zı ve ve ;; mm', 'gx ##e tq qq 7 zi the the ;; mm')],
  [4, b('kedi kedi ve bir ve gitti gitti bir top ve', 'cat cat and a and went went a ball and')],
  [12, b('Bir gün küçük kedi vardı. Kedi top gördü ve top kedi oldu.', 'One day there was a little cat. The cat saw ball and ball was cat.')],
  [26, b('Bir gün Lokum adında bir kedi vardı. Lokum bir fincan gördü. Fincan çok mutluydu.', 'Once there was a cat named Lokum. Lokum saw a cup. The cup was very happy.')],
  [44, b('Bir gün Lokum adında bir kedi vardı. Masada bir fincan gördü ve onu yavaşça itti. Fincan düştü. Lokum hiç üzülmedi.', 'Once there was a cat named Lokum. He saw a cup on the table and slowly pushed it. The cup fell. Lokum was not sorry.')],
];
const loss = (m) => 1.73 + 7.28 * ((Math.exp(-m / 9) - Math.exp(-6)) / (1 - Math.exp(-6)));
const curve = (to) => Array.from({ length: 55 }, (_, m) => m).filter((m) => m <= to).map((m) => `${m ? 'L' : 'M'}${10 + m * 7} ${150 - loss(m) * 14.5}`).join('');
function Papagan() {
  const L = useL(), root = useRef(), [m, setM] = useState(4), auto = useRef();
  useGSAP(() => { const o = { m: 0 }; auto.current = gsap.to(o, { m: 54, duration: 7, delay: 1, ease: 'none', onUpdate: () => setM(Math.round(o.m)) }); if (RM) auto.current.progress(1); }, { scope: root });
  const line = SAY.filter(([t]) => t <= m).at(-1);
  useGSAP(() => { if (!RM) gsap.fromTo('.semo', { rotation: -7 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1.4,.3)', transformOrigin: '50% 90%' }); }, { scope: root, dependencies: [line] });
  return (
    <div className="llm" ref={root}>
      <div className="talk"><div className="semo"><Semsettin live /></div><p aria-live="off">{L(line[1])}</p></div>
      <label>{L(b(`Eğitim: ${m}. dakika`, `Training: minute ${m}`, `Entrenamiento: minuto ${m}`))}<b>loss {loss(m).toFixed(2)}</b><input type="range" min="0" max="54" value={m} onChange={(e) => { auto.current?.kill(); setM(+e.target.value); }} /></label>
      <svg className="curve" viewBox="0 0 400 160" aria-hidden="true"><path d="M10 150h380" stroke="currentColor" strokeWidth="2" opacity=".5" /><path d={curve(54)} fill="none" stroke="currentColor" strokeWidth="2" opacity=".3" /><path d={curve(m)} fill="none" stroke="#ffd166" strokeWidth="5" strokeLinejoin="round" /><circle cx={10 + m * 7} cy={150 - loss(m) * 14.5} r="8" fill="#ffd166" /></svg>
      <ul className="specs">{[['8.192', b('token', 'tokens')], ['6', b('katman', 'layers')], ['6', b('head', 'heads')], ['384', b('boyut', 'dimensions')]].map(([n, t]) => <li key={t.en}><b>{n}</b>{L(t)}</li>)}</ul>
      <p className="note">{L(b('Başlangıç ve bitiş değerleri gerçek; ara eğri ve cümleler canlandırma.', 'Start and end values are real; the curve between them and the sentences are a dramatisation.'))}</p>
    </div>
  );
}

/* ---------- Megafon ---------- */
function Megafon({ item }) {
  const L = useL(), CLUBS = item.list, root = useRef(), [i, setI] = useState(0), c = CLUBS[i];
  useGSAP(() => {
    if (RM) return;
    gsap.fromTo('.horn', { rotation: -9 }, { rotation: 0, duration: 0.7, ease: 'wobble' });
    gsap.fromTo('.shout > *', { x: -60, scale: 0.4, opacity: 0, transformOrigin: '0% 50%' }, { x: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.8)', stagger: 0.07 });
  }, { scope: root, dependencies: [i] });
  return (
    <div className="mega" ref={root}>
      <div className="chips">{CLUBS.map((k, n) => <button key={n} aria-pressed={i === n} onClick={() => { setI(n); play('bad'); }}>{[b('MLSA', 'MLSA'), b('Yapay zekâ', 'AI'), b('Kalite', 'Quality')].map(L)[n] ?? (L(k.o) || L(k.t))}</button>)}</div>
      <div className="blast"><div className="horn">{ART.megafon}</div><div className="shout" aria-live="polite"><h3>{L(c.t)}</h3><p className="org">{L(c.o)}</p><p>{L(c.x)}</p><p><b>{L(c.d)}</b></p></div></div>
    </div>
  );
}

/* ---------- Çerçeve: sertifika duvarı ---------- */
function Sertifika({ item }) {
  const L = useL(), CERTS = item.list, root = useRef(), [tilt, setTilt] = useState(() => CERTS.map((_, i) => [-6, 4, -3, 7, 5, -7, 3, -4][i % 8])), wait = useRef();
  const ok = tilt.every((t) => !t);
  useEffect(() => { if (ok) { wait.current = setTimeout(() => { play('scrape'); setTilt((t) => t.map((x, i) => (i === 2 ? 9 : x))); }, 1800); return () => clearTimeout(wait.current); } }, [ok]);
  useGSAP(() => { gsap.utils.toArray('.cert').forEach((c, i) => gsap.to(c, { rotation: tilt[i], duration: RM ? 0 : 1.1, ease: 'elastic.out(1.3,.35)', overwrite: true })); }, { scope: root, dependencies: [tilt] });
  return (
    <div className="certs" ref={root}>
      <ul>{CERTS.map((c, i) => <li className="cert" key={i}><button onClick={() => { play('pop'); setTilt((t) => t.map((x, k) => (k === i ? 0 : x))); }}><b>{L(c.t)}</b><span>{L(c.o)}</span><span>{L(c.d)}</span></button>{c.url && <a href={c.url} target="_blank" rel="noreferrer" aria-label={`${L(c.t)}: ${L(b('Belgeyi gör', 'View certificate'))}`}>{L(b('Belgeyi gör', 'View certificate'))}</a>}</li>)}</ul>
      <p className="note" aria-live="polite">{ok ? L(b('Hepsi düz. Lokum bundan hoşlanmadı…', 'All straight. Lokum does not like this…')) : L(b('Düzeltmek için çerçeveye dokun.', 'Tap a frame to straighten it.'))}</p>
    </div>
  );
}

/* ---------- Bilgisayardan eklenen eşyalar: fotoğraf yığını ---------- */
export const Album = ({ item }) => {
  const photos = item.photos || (MEDIA[item.id]?.length ? MEDIA[item.id] : null);
  return photos ? <Photos photos={photos} big /> : <div className="solo">{artOf(item)}</div>;
};

export const TOYS = { evrak: Evrak, papagan: Papagan, megafon: Megafon, sertifika: Sertifika, fincan: Fal, kitaplar: Kitaplar, telefon: Telefon, pizza: Pizza, bavul: Bavul, canta: Canta, kavanoz: Kavanoz, koli: Koli, konsol: Konsol, bilgisayar: Bilgisayar, anahtar: Anahtar, konteyner: Konteyner };
