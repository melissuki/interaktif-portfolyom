import { useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap, useGSAP, Observer, SplitText, RM, useL } from './lib.js';
import { ME } from './data.js';
import { ITEMS } from './content.js';
import { artOf, Cat, Semsettin, PAWS } from './art.jsx';
import { Wall, Rug, Yarn, PERIOD } from './Room.jsx';
import { Melis, Laptop, Lamp } from './Melis.jsx';
import { play } from './sound.js';
import { NoteIcon } from './Notes.jsx';
import { RadioBox } from './Radio.jsx';

// Dünya 900 birim yüksekliğinde; ekran yüksekliğine göre ölçeklenir.
const H = 900, BASE = 624, FLOOR = 862, STEP = 370, CAT_W = 300, ROOM = 120;
const REACH = 168; // Lokum eşyanın bu kadar solunda durur
// Dar ekranda (telefon, tablet) duvarın üstüne başlık için fazladan yer açılır.
const fit = () => { const wide = (innerWidth / innerHeight) * H > 1400, top = wide ? 0 : 180, s = innerHeight / (H + top); return { s, top, wide, vis: innerWidth / s }; };

// Lokum'un keyfine göre söyledikleri
const T = (tr, en, es) => ({ tr, en, es });
const SAY = {
  joy: [T('Dur. …Tamam, biraz daha.', 'Stop. …Fine, a little more.', 'Para. …Vale, un poco más.'), T('Mırlamıyorum. Motor sesi o.', 'I am not purring. That is an engine.', 'No ronroneo. Es un motor.'), T('Bunu kimseye anlatma.', 'Tell no one about this.', 'No se lo cuentes a nadie.')],
  enough: [T('Yeter. Bugünlük hakkın doldu.', 'Enough. That was your daily limit.', 'Basta. Ya gastaste tu cuota de hoy.')],
  nap: [T('Zzz…', 'Zzz…', 'Zzz…')],
  rain: [T('Damlaları sayıyorum. Rahatsız etme.', 'I am counting raindrops. Do not disturb.', 'Estoy contando gotas. No molestes.')],
  snow: [T('Gökten bir şeyler düşüyor. Ben itmedim.', 'Things are falling from the sky. I did not push them.', 'Caen cosas del cielo. Yo no las empujé.')],
  duo: [T('Bunu kimseye söyleme. Eğleniyorum.', 'Tell no one. I am having fun.', 'No se lo digas a nadie. Me lo estoy pasando bien.')],
  again: [T('Bir el daha oynarız. Belki.', 'We may play again. Maybe.', 'Quizá juguemos otra. Quizá.')],
  yarn: [T('Yumak bana saldırdı. Hepiniz gördünüz.', 'The yarn attacked me. You all saw it.', 'El ovillo me atacó. Todos lo vieron.')],
};

const PLAY = T('Oyna!', 'Play!', '¡Juega!');
const NOTE = T('Melis’e not bırak', 'Leave Melis a note', 'Deja una nota a Melis');

export default function World({ ref, fallen, onFall, onOpen, locked, where, real, said: words, away, onDiary, radio, hava, note, notes, onNote, onQuick, onShout, onMac }) {
  const L = useL();
  const root = useRef(), world = useRef(), wall = useRef(), paper = useRef(), floor = useRef(), cat = useRef(), arm = useRef(), bubble = useRef(), els = useRef({});
  const [view, setView] = useState(fit);

  const wide = view.wide;
  // Dar ekranda oyun Melis'in yanında (durak -1) başlar; geniş ekranda Melis zaten ilk karede.
  const first = wide ? 0 : -1, home = view.vis - 130;
  const [at, setAt] = useState(first);
  const start = wide ? Math.max(view.vis * 0.66, 1156) : view.vis + REACH + 130;
  const pal = ITEMS.findIndex((it) => it.friend); // Şemsettin'in solunda oyun için fazladan yer var
  const xs = useMemo(() => Object.fromEntries(ITEMS.map((it, i) => [it.id, start + i * STEP + (i >= pal ? ROOM : 0)])), [start, ITEMS]);
  // Pano her ekranda duvarda asılı: genişte Melis'in sağında, tablette zilin üstünde, telefonda Melis'in üstünde. Pencere onun bittiği yerde başlar.
  const small = view.vis < 950;
  const boardX = wide ? 424 : small ? 18 : 272, bellX = wide ? 672 : small ? 242 : 310, wallAt = wide ? 744 : small ? 222 : 536;
  const end = start + (ITEMS.length - 1) * STEP + ROOM;
  const width = end + Math.max(view.vis * 0.5, 420);

  // Oyun durumu React dışında: her karede değişiyor.
  const g = useRef({ x: 0, tx: 0, cam: 0, phase: 0, dir: 1, busy: false, arrive: null, look: 0, mode: 'look', px: 0, py: 0, at: first, t: 0, last: 0, mood: null, loaf: 0, pet: 0, pets: 0, rub: 0, purr: 0, z: 0 }).current;
  const live = useRef(); live.current = { xs, wallAt, width, view, fallen, locked, onFall, onOpen, onShout, start, end, first, home, hava };
  const [mood, showMood] = useState(null); // {k, i}: baloncukta görünen keyif

  useEffect(() => { const f = () => setView(fit()); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  useLayoutEffect(() => { // ilk yerleşim ve yeniden boyutlanma
    const i = gsap.utils.clamp(first, ITEMS.length - 1, g.at); g.at = i; setAt(i);
    g.x = g.tx = stopX(i); g.look = 0; g.cam = camFor(g.x); g.arrive = null;
  }, [xs]);

  function stopX(i) { return i < 0 ? live.current.home : live.current.xs[ITEMS[i].id] - (ITEMS[i].friend ? 255 : REACH); }
  function camFor(x) {
    const { view: v, width: w, home: hm } = live.current;
    const c = !v.wide && x <= hm + 1 ? 0 : v.wide ? x + REACH - live.current.start : x + REACH - v.vis * 0.5 - 75;
    return gsap.utils.clamp(0, Math.max(0, w - v.vis), c + g.look);
  }
  // Lokum yalnızca buradan yürür: ok düğmeleri, klavye okları ya da bir eşyaya dokunmak.
  function goTo(i, then) {
    if (g.busy || live.current.locked) return;
    wake(); i = gsap.utils.clamp(live.current.first, ITEMS.length - 1, i);
    g.at = i; setAt(i); g.look = 0; g.tx = stopX(i); g.arrive = then || null;
  }

  /* ---- Lokum'un keyfi: sevilmek, uyumak, camdan bakmak, yumak ---- */
  function face(k) {
    const q = gsap.utils.selector(cat), shut = k === 'nap' || k === 'joy', o = { duration: 0.15, overwrite: true };
    if (k) g.blink?.pause(0); else g.blink?.restart(true);
    gsap.to(q('.lid'), { y: shut ? 24 : 0, attr: { height: shut ? 48 : 24 }, ...o });
    gsap.to(q('.nap'), { opacity: k === 'nap' ? 1 : 0, ...o }); gsap.to(q('.joy'), { opacity: k === 'joy' ? 1 : 0, ...o });
    gsap.to(q('.iris'), { attr: { r: k === 'yarn' || k === 'duo' || k === 'rain' || k === 'snow' ? 17 : 13 }, ...o });
    gsap.to(q('.mouth'), { attr: { d: k === 'joy' ? 'M0 22v20M-22 32Q-12 42 0 42T22 32' : 'M0 22v8M-22 46Q-12 30 0 30T22 46' }, ...o, duration: 0.25 });
  }
  function setMood(k, i = 0) { if (g.mood === k && !i) return; if (g.mood !== k) face(k === 'enough' ? null : k); g.mood = k; showMood(k && { k, i }); }
  function wake() { g.last = g.t; g.pet = 0; setMood(null); }
  // Kalp ve z harfleri Lokum'un başından yükselir.
  function float(cls, text, n = 1, at = g.x) {
    if (RM) n = Math.min(n, 1);
    for (let i = 0; i < n; i++) {
      const e = document.createElement('b'); e.className = cls; e.textContent = text; e.style.cssText = `left:${at + gsap.utils.random(20, 100)}px;top:${cls === 'zz' ? 420 : 380}px`; world.current.querySelector('.shards').append(e);
      gsap.timeline({ onComplete: () => e.remove() }).fromTo(e, { scale: 0.3, opacity: 0 }, { scale: gsap.utils.random(0.8, 1.2), opacity: 1, duration: 0.3, delay: i * 0.12 }).to(e, { y: -100, x: gsap.utils.random(-30, 50), rotation: gsap.utils.random(-20, 20), opacity: 0, duration: cls === 'zz' ? 2.4 : 1.3, ease: 'power1.in' });
    }
  }
  function pet() {
    if (g.busy || live.current.locked || Math.abs(g.tx - g.x) > 2 || g.mood === 'enough') return;
    g.pets = g.mood === 'joy' ? g.pets + 1 : 1; g.last = g.t;
    if (g.pets > 8) { g.pet = 3.5; setMood('enough'); play('bad'); return; }
    g.pet = 2.6; setMood('joy', Math.floor((g.pets - 1) / 3)); float('heart2', '♥', 2);
    if (g.t - g.purr > 1.3) { g.purr = g.t; play('purr'); }
  }
  function throwYarn(e) {
    if (g.busy || live.current.locked || Math.abs(g.tx - g.x) > 2) return;
    const el = e.currentTarget, ball = el.firstChild, s = live.current.view.s, r = el.getBoundingClientRect();
    wake(); g.look = 0; g.busy = true; setMood('yarn'); play('whistle');
    // Yumağın dünyadaki yeri → Lokum'un patisinin önü
    const x0 = r.left / s + g.cam + 40, y0 = r.top / s - live.current.view.top + 28, dx = g.x + 118 - x0, dy = 588 - y0;
    const sx = g.x + 62, sy = 545, p = { x: sx, y: sy }, path = arm.current.querySelector('path'), paw = arm.current.querySelector('g');
    const draw = () => { path.setAttribute('d', `M${sx} ${sy}Q${(sx + p.x) / 2} ${Math.min(sy, p.y) - 30} ${p.x} ${p.y}`); paw.setAttribute('transform', `translate(${p.x} ${p.y})`); };
    const bat = (tl, at) => tl.to(p, { x: g.x + 104, y: 572, duration: 0.1, ease: 'power3.in' }, at).add(() => play('pop')).to(p, { x: sx + 14, y: sy + 6, duration: 0.18 });
    el.style.zIndex = 5; draw();
    const tl = gsap.timeline({ onUpdate: draw, onComplete: () => { el.style.zIndex = ''; gsap.set([el, ball], { clearProps: 'transform' }); g.busy = false; g.pet = 2.5; } });
    tl.to(el, { x: dx, duration: 0.8, ease: 'none' }, 0).to(ball, { rotation: 540 * Math.sign(dx || 1), transformOrigin: '31% 50%', duration: 0.8, ease: 'none' }, 0)
      .to(el, { y: dy - 150, duration: 0.45, ease: 'power2.out' }, 0).to(el, { y: dy, duration: 0.35, ease: 'power2.in' }, 0.45).set(arm.current, { autoAlpha: 1 }, 0.75);
    bat(tl, 0.8); tl.to(el, { y: dy - 80, duration: 0.24, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.9).to(ball, { rotation: '+=200', duration: 0.48, ease: 'none' }, 0.9);
    bat(tl, 1.36); tl.to(el, { y: dy - 110, duration: 0.27, yoyo: true, repeat: 1, ease: 'power2.out' }, 1.46).to(ball, { rotation: '-=260', duration: 0.54, ease: 'none' }, 1.46);
    bat(tl, 1.98); tl.set(arm.current, { autoAlpha: 0 }, 2.28)
      .to(el, { x: 0, duration: 0.85, ease: 'power1.out' }, 2.08).to(ball, { rotation: 0, duration: 0.95, ease: 'power1.out' }, 2.08).to(el, { y: 0, duration: 0.85, ease: 'bounce.out' }, 2.08);
  }
  const mid = (e) => { const b = e.currentTarget.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
  function ring(e) {
    play('bell'); const d = e.currentTarget.querySelector('.dome'); if (RM || !d) return onQuick();
    gsap.timeline({ onComplete: onQuick }).fromTo(d, { scaleY: 0.86 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.45, ease: 'elastic.out(1.2,.3)' });
  }
  const petBtn = useRef();
  useEffect(() => { // imleci üstünde gezdirmek ya da parmakla okşamak
    const b = petBtn.current, stop = (e) => e.stopPropagation();
    const rub = (e) => { g.rub += Math.hypot(e.movementX, e.movementY); if (g.rub > 170) { g.rub = 0; pet(); } };
    const evs = ['pointerdown', 'touchstart', 'mousedown']; evs.forEach((n) => b.addEventListener(n, stop)); b.addEventListener('pointermove', rub);
    return () => { evs.forEach((n) => b.removeEventListener(n, stop)); b.removeEventListener('pointermove', rub); };
  }, []);

  /* ---- kare döngüsü: yürüyüş, kamera, bakış ---- */
  useGSAP(() => {
    const q = gsap.utils.selector(cat);
    const legs = [0, 1, 2, 3].map((i) => q('.l' + i)[0]);
    const tail = q('.tail')[0], head = q('.head')[0], body = q('.body')[0], bell = q('.bell')[0], pupils = q('.pupil');
    let bubbleX = 0;
    const tick = (t, dms) => {
      const dt = Math.min(dms, 50) / 1000, { xs, view, hava, locked } = live.current; g.t = t;
      const d = g.tx - g.x, moving = Math.abs(d) > 1.5;
      if (moving) {
        const v = Math.sign(d) * Math.min(Math.abs(d) * 6 + 60, 1500) * dt;
        const m = Math.abs(v) > Math.abs(d) ? d : v;
        g.x += m; g.phase += Math.abs(m) / 38; g.dir = Math.sign(d);
      } else { g.x = g.tx; g.dir = 1; if (g.arrive) { const f = g.arrive; g.arrive = null; f(); } }
      if (locked || g.busy || moving) g.last = t;
      else if (g.pet > 0) { g.pet -= dt; if (g.pet <= 0) wake(); }
      else { // boşta: önce camı izler (yağış varsa), sonra uyur
        const idle = t - g.last, wet = hava === 'snow' ? 'snow' : hava === 'rain' || hava === 'storm' ? 'rain' : null;
        if (idle > (wet ? 36 : 24)) setMood('nap'); else if (wet && idle > 8) setMood(wet); else if (g.mood && g.mood !== 'nap') setMood(null);
      }
      const nap = g.mood === 'nap', watch = g.mood === 'rain' || g.mood === 'snow', joy = g.mood === 'joy';
      g.loaf += ((nap ? 1 : 0) - g.loaf) * (1 - Math.exp(-dt * (moving ? 14 : 3.5))); const lo = g.loaf;
      if (nap && t > g.z) { g.z = t + 1.7; float('zz', 'z'); }
      g.cam += (camFor(g.x) - g.cam) * (1 - Math.exp(-dt * 6));
      world.current.style.transform = `translate3d(${-g.cam}px,0,0)`;
      wall.current.style.transform = `translate3d(${-g.cam * 0.8}px,0,0)`;
      // Desenler ekran boyunda; konum yerine faz kayar, böylece dev katman boyanmaz.
      paper.current.style.transform = `translate3d(${-((g.cam * 0.8) % 420)}px,0,0)`;
      floor.current.style.transform = `translate3d(${-(g.cam % 640)}px,0,0)`;
      for (const it of ITEMS) { const v = Math.abs(xs[it.id] - g.cam - view.vis / 2) < view.vis / 2 + 200, e = els.current[it.id]; if (e && e._v !== v) { e._v = v; e.style.visibility = v ? 'visible' : 'hidden'; } }
      const k = moving ? 1 : 0, bob = moving ? Math.sin(g.phase * 2) * 4 : RM ? 0 : joy ? Math.sin(t * 60) * 0.8 : Math.sin(t * (nap ? 1.3 : 2)) * (nap ? 2.6 : 1.5);
      cat.current.style.transform = `translate3d(${g.x - CAT_W / 2}px,0,0) scaleX(${g.dir})`;
      legs.forEach((l, i) => { l.setAttribute('transform', `rotate(${k * Math.sin(g.phase + [0, Math.PI, Math.PI, 0][i]) * 24} ${[81, 59, 191, 211][i]} 205) translate(0 ${268 * 0.65 * lo}) scale(1 ${1 - 0.65 * lo})`); });
      const sw = RM ? 0 : Math.sin(t * (g.mode === 'stare' || g.mood === 'yarn' ? 7 : watch ? 4 : nap ? 0.6 : 1.7)), mix = (a, b) => a + (b - a) * lo;
      tail.setAttribute('d', `M52 ${mix(190, 214)}Q${mix(6 + sw * 8, -6)} ${mix(180, 206)} ${mix(14 - sw * 10, 4)} ${mix(120, 236)}T${mix(34 + sw * 30, 58 + sw * 6)} ${mix(62 + Math.abs(sw) * 10, 262)}`);
      body.setAttribute('transform', `translate(0 ${bob + 25 * lo})`);
      head.setAttribute('transform', `translate(${joy ? Math.sin(t * 3) * 3 : 0} ${bob * 1.4 + 58 * lo}) rotate(${moving ? 3 : joy ? Math.sin(t * 3) * 5 : watch ? -7 : 7 * lo} 212 160)`);
      bell.setAttribute('transform', `rotate(${moving ? Math.sin(g.phase * 2) * 18 : 0} 0 68)`);
      // Gözler imleci izler; itme anında doğrudan ziyaretçiye bakar.
      const r = view.s, hx = (g.x + 57 - g.cam) * r, hy = (440 + view.top) * r;
      const ang = Math.atan2(g.py - hy, g.px - hx), len = g.mode === 'stare' ? 0 : Math.min(Math.hypot(g.px - hx, g.py - hy) / 30, 7);
      let ex = Math.cos(ang) * len * g.dir, ey = Math.sin(ang) * len;
      if (watch) { // düşen damlayı yukarıdan aşağı izler; başını en yakın cama çevirir
        const from = live.current.wallAt + 500, me = g.x - g.cam, mid = from + Math.max(0, Math.round((me + g.cam * 0.8 - from) / PERIOD)) * PERIOD - g.cam * 0.8;
        g.dir = mid < me - 60 ? -1 : 1; ex = 6; ey = -7 + ((t * (g.mood === 'snow' ? 0.35 : 0.8)) % 1) * 13;
      }
      pupils.forEach((p) => p.setAttribute('transform', `translate(${ex} ${ey})`));
      const half = g.bw / 2 + 12; // baloncuk ekrandan taşmasın
      bubbleX = gsap.utils.clamp(g.cam + half, g.cam + view.vis - half, g.x + 50);
      // Kaydırınca Lokum ekrandan çıktıysa sözü de onunla gider.
      const seen = g.x + 57 > g.cam && g.x + 57 < g.cam + view.vis; bubble.current.classList.toggle('away', !seen);
      bubble.current.style.transform = `translate(${bubbleX}px,0) translate(-50%,-100%)`;
    };
    const ro = new ResizeObserver(() => { g.bw = bubble.current.offsetWidth; }); ro.observe(bubble.current); g.bw = bubble.current.offsetWidth;
    gsap.ticker.add(tick);
    const blink = RM ? null : gsap.timeline({ repeat: -1, repeatDelay: 3.4 }).to(q('.lid'), { y: 30, duration: 0.08, yoyo: true, repeat: 1 });
    g.blink = blink; const move = (e) => { g.px = e.clientX; g.py = e.clientY; if (g.mood !== 'nap') g.last = g.t; };
    addEventListener('pointermove', move);
    return () => { gsap.ticker.remove(tick); ro.disconnect(); blink?.kill(); removeEventListener('pointermove', move); };
  }, []);

  /* ---- girdi: oklar yürütür, kaydırma ve sürükleme yalnızca etrafa bakar ---- */
  useEffect(() => {
    let dragged = false;
    const look = (d) => {
      const l = live.current; if (g.busy || l.locked) return; if (g.mood !== 'nap') g.last = g.t;
      const keep = g.look; g.look = 0; const base = camFor(g.x); g.look = keep;
      g.look = gsap.utils.clamp(-base, Math.max(0, l.width - l.view.vis) - base, g.look + d);
    };
    const el = root.current;
    const w = Observer.create({ target: el, type: 'wheel', preventDefault: true, onWheel: (s) => look(Math.abs(s.deltaX) > Math.abs(s.deltaY) ? s.deltaX : s.deltaY) });
    // Burada preventDefault + allowClicks kullanma: Observer o zaman masanın dışındaki düğmelere de ikinci kez basıyor (ses kapanıp açılıyordu).
    const o = Observer.create({
      target: el, type: 'touch,pointer', dragMinimum: 8,
      onPress: () => { dragged = false; }, onDragStart: () => { dragged = true; }, onDrag: (s) => look(-s.deltaX / live.current.view.s),
    });
    const swallow = (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } };
    el.addEventListener('click', swallow, true);
    const key = (e) => {
      if (live.current.locked || e.target.closest?.('.postit') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(g.at + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(g.at - 1); }
      else if (e.key === ' ' && !e.repeat && e.target === document.body) { e.preventDefault(); act(g.at); }
    };
    addEventListener('keydown', key);
    return () => { w.kill(); o.kill(); el.removeEventListener('click', swallow, true); removeEventListener('keydown', key); };
  }, []);
  const pushBtn = useRef(), was = useRef(false);
  useEffect(() => { if (was.current && !locked) pushBtn.current?.focus({ preventScroll: true }); was.current = locked; }, [locked]);

  /* ---- itme ---- */
  function act(i) {
    if (i < 0) return goTo(0);
    const id = ITEMS[i].id;
    goTo(i, () => (live.current.fallen.includes(id) ? live.current.onOpen(id, originOf(id)) : ITEMS[i].friend ? playWith(id) : push(id)));
  }
  function originOf(id) { const r = els.current[id].getBoundingClientRect(); return { x: r.left + r.width / 2, y: Math.min(r.top + r.height / 2, innerHeight - 40) }; }

  /* ---- Şemsettin'le oyun: yumağı birbirlerine atarlar, kimse düşmez ---- */
  const sems = useRef();
  function playWith(id) {
    const x = live.current.xs[id], el = els.current[id], q = gsap.utils.selector(el), mate = sems.current;
    const done = () => { gsap.set(arm.current, { autoAlpha: 0 }); setMood(null); mate?.lick.restart(true); live.current.onFall(id, originOf(id)); g.busy = false; };
    g.busy = true; setMood('duo');
    if (RM) return done();
    mate?.lick.pause(0);
    const sx = g.x + 62, sy = 545, p = { x: sx, y: sy }, path = arm.current.querySelector('path'), paw = arm.current.querySelector('g');
    const draw = () => { path.setAttribute('d', `M${sx} ${sy}Q${(sx + p.x) / 2} ${Math.min(sy, p.y) - 30} ${p.x} ${p.y}`); paw.setAttribute('transform', `translate(${p.x} ${p.y})`); };
    const ball = document.createElement('i'); ball.className = 'ball2'; world.current.querySelector('.shards').append(ball);
    const L0 = x - 158, R0 = x - 96, Y = 566; draw(); gsap.set(ball, { x: L0, y: Y - 230, xPercent: -50, yPercent: -50 });
    const tl = gsap.timeline({ onUpdate: draw, onComplete: () => { ball.remove(); done(); } });
    tl.set(arm.current, { autoAlpha: 1 }).to(ball, { y: Y, duration: 0.45, ease: 'bounce.out' });
    const fly = (to, up, d) => tl.to(ball, { x: to, rotation: to > L0 ? '+=260' : '-=260', duration: d, ease: 'none' }).to(ball, { y: Y - up, duration: d / 2, ease: 'power2.out' }, '<').to(ball, { y: Y, duration: d / 2, ease: 'power2.in' }, `<${d / 2}`);
    const lokum = () => tl.to(p, { x: L0 - 14, y: Y - 8, duration: 0.1, ease: 'power3.in' }).add(() => play('pop')).to(p, { x: sx + 12, y: sy + 4, duration: 0.2 }, '>');
    const semo = () => tl.to(q('.pa path'), { attr: { d: PAWS.a[1] }, duration: 0.1, ease: 'power3.in' }).to(q('.pa ellipse'), { attr: { cx: 20, cy: 174 }, duration: 0.1, ease: 'power3.in' }, '<').add(() => play('pop'))
      .to(q('.pa path'), { attr: { d: PAWS.a[0] }, duration: 0.24 }).to(q('.pa ellipse'), { attr: { cx: 70, cy: 256 }, duration: 0.24 }, '<').to(q('.shead'), { rotation: -7, svgOrigin: '98 130', duration: 0.12, yoyo: true, repeat: 1 }, '<');
    for (const up of [120, 170, 230]) { lokum(); fly(R0, up, 0.42 + up / 1000); semo(); fly(L0, up, 0.42 + up / 1000); }
    tl.add(() => { face('joy'); play('purr'); float('heart2', '♥', 4, g.x); float('heart2', '♥', 4, x - 60); })
      .to(q('.lid'), { y: 24, attr: { height: 48 }, duration: 0.15 }).to(q('.joy'), { opacity: 1, duration: 0.15 }, '<').to(ball, { scale: 0, duration: 0.25 }, '<').to({}, { duration: 1.1 })
      .to(q('.lid'), { y: 0, attr: { height: 24 }, duration: 0.1 }).to(q('.joy'), { opacity: 0, duration: 0.1 }, '<');
  }

  function push(id) {
    const it = ITEMS.find((x) => x.id === id), el = els.current[id].querySelector('.obj'), x = live.current.xs[id];
    const sx = g.x + 62, sy = 545, hx = x - it.w * 0.34, hy = BASE - it.h * 0.62;
    const p = { x: sx, y: sy }, path = arm.current.querySelector('path'), paw = arm.current.querySelector('g');
    const draw = () => { path.setAttribute('d', `M${sx} ${sy}Q${(sx + p.x) / 2} ${Math.min(sy, p.y) - 34} ${p.x} ${p.y}`); paw.setAttribute('transform', `translate(${p.x} ${p.y})`); };
    const lids = cat.current.querySelectorAll('.lid'), iris = cat.current.querySelectorAll('.iris');
    g.busy = true; g.mode = 'stare'; draw();
    const tl = gsap.timeline({ onUpdate: draw });
    tl.set(arm.current, { autoAlpha: 1 })
      .to(lids, { y: 15, duration: 0.2 }, 0)
      .to(iris, { attr: { r: 17 }, duration: 0.3 }, 0)
      .to(p, { x: hx - 26, y: hy, duration: 0.35, ease: 'power2.out' }, 0)
      .to({}, { duration: 0.25 }); // göz teması
    const rest = () => { gsap.to(lids, { y: 0, duration: 0.2 }); gsap.to(iris, { attr: { r: 13 }, duration: 0.3 }); g.mode = 'look'; };
    // Önce küçük bir dürtme, sonra asıl itiş: tek dokunuş ikisini de yapar.
    tl.add(() => play('scrape')).to(p, { x: hx + 4, y: hy + 14, duration: 0.16, ease: 'power3.in' })
      .to(el, { y: 20, duration: 0.16, ease: 'power3.in' }, '<').to(el, { rotation: 8, duration: 0.55, ease: 'wobble' });
    const spin = gsap.utils.random([-1, 1]) * gsap.utils.random(70, 112);
    tl.add(() => play('scrape')).to(p, { x: hx + 12, y: hy + 34, duration: 0.2, ease: 'power3.in' })
      .to(el, { y: 44, scale: 1.05, duration: 0.2, ease: 'power3.in' }, '<')
      .to(el, { rotation: spin * 0.16, duration: 0.5, ease: 'power1.in' })
      .add(() => play('whistle'), '<')
      .to(el, { y: FLOOR - BASE - 8, rotation: spin, scale: 1.12, duration: 0.42, ease: 'power2.in' })
      .add(() => impact(it, x))
      .to(p, { x: sx, y: sy, duration: 0.3 }, '<').set(arm.current, { autoAlpha: 0 })
      .to(el, { scaleY: 0.72, duration: 0.07, yoyo: true, repeat: 1 }, '-=.3')
      .to(el, { y: '-=26', duration: 0.13, yoyo: true, repeat: 1, ease: 'power2.out' }, '<.1')
      .add(() => { rest(); live.current.onFall(id, originOf(id)); g.busy = false; }, '+=.55');
  }

  function impact(it, x) {
    play('crash'); if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(40);
    live.current.onShout();
    if (!RM) gsap.fromTo(root.current, { y: 0 }, { y: 16, duration: 0.5, ease: 'wobble', clearProps: 'transform' });
    const layer = world.current.querySelector('.shards');
    const boom = document.createElement('div'); boom.className = 'boom'; boom.textContent = L(it.boom); boom.style.cssText = `left:${x}px;top:${FLOOR - 150}px;color:${it.bg}`; layer.append(boom);
    gsap.timeline({ onComplete: () => boom.remove() }).fromTo(boom, { scale: 0, rotation: -14, xPercent: -50 }, { scale: 1, rotation: -5, duration: 0.35, ease: 'back.out(3)' }).to(boom, { opacity: 0, y: -40, duration: 0.3, delay: 1 });
    const n = RM ? 4 : 18;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i'), z = gsap.utils.random(8, 26);
      s.style.cssText = `left:${x}px;top:${FLOOR - 24}px;width:${z}px;height:${z}px;background:${[it.bg, it.ac, '#fff6ea'][i % 3]};clip-path:polygon(${gsap.utils.random(0, 40)}% 0,100% ${gsap.utils.random(20, 60)}%,${gsap.utils.random(20, 70)}% 100%,0 60%)`;
      layer.append(s);
      gsap.to(s, { duration: 0.75, physics2D: { velocity: gsap.utils.random(220, 620), angle: gsap.utils.random(-165, -15), gravity: 1500 }, rotation: gsap.utils.random(-500, 500),
        // Birkaç kırık yerde kalır: masa topladıkça silinir.
        onComplete: () => (i < 6 ? gsap.set(s, { y: gsap.utils.random(4, 26) }) : s.remove()) });
    }
  }

  useImperativeHandle(ref, () => ({
    board() { // onaylanan notu göstermek için panoya döner
      g.look = 0; g.look = -camFor(g.x);
      if (!RM) gsap.fromTo(world.current.querySelector('.board'), { rotation: -3 }, { rotation: 0, duration: 1, delay: 0.5, ease: 'wobble', transformOrigin: '50% 90%' });
    },
    tidy() { // her şey masaya geri uçar
      world.current.querySelector('.shards').replaceChildren();
      gsap.to(Object.values(els.current).filter(Boolean).map((e) => e.querySelector('.obj')), { y: 0, rotation: 0, scale: 1, duration: 0.9, ease: 'back.out(1.3)', stagger: 0.06 });
      g.at = live.current.first; setAt(g.at); g.look = 0; g.arrive = null; g.tx = stopX(g.at);
    },
  }));

  /* ---- açılış ---- */
  useGSAP(() => {
    const split = SplitText.create('.title h1', { type: 'words,chars' });
    if (RM) return;
    gsap.timeline()
      .from(split.chars, { y: -520, rotation: () => gsap.utils.random(-50, 50), duration: 0.8, ease: 'bounce.out', stagger: 0.045 })
      .from('.title p', { opacity: 0, y: 24, duration: 0.5 }, '-=.35')
      .from('.obj', { y: -700, duration: 0.75, ease: 'bounce.out', stagger: 0.08 }, 0.25)
      .from('.steam path', { drawSVG: '100% 100%', duration: 1.6, repeat: -1, ease: 'sine.inOut' }, 1.2);
  }, { scope: root });

  const cur = ITEMS[at], down = cur && fallen.includes(cur.id);
  // Düşmüş eşyanın yanındayken ana düğme, ayakta kalan bir sonrakine götürür.
  const next = down ? [...ITEMS.keys()].map((k) => (at + k) % ITEMS.length).find((k) => !fallen.includes(ITEMS[k].id)) ?? -1 : -1;
  const REST = T(' Sen kedisi Lokum’sun: bir eşya seç ve it.', ' You are Lokum, her cat: pick an item and push it.', ' Eres Lokum, su gato: elige un objeto y empújalo.');
  const join = (o) => ({ tr: o.tr + REST.tr, en: o.en + REST.en, es: o.es + REST.es });
  const intro = real && where === 'home' ? join(words ? T(`Melis şu an gerçekten masada: “${words}”.`, `Melis is really at her desk right now: “${words}”.`, `Melis está de verdad en su mesa ahora: “${words}”.`) : T('Melis şu an gerçekten masada, çalışıyor.', 'Melis is really at her desk right now, working.', 'Melis está de verdad en su mesa ahora, trabajando.')) : where === 'out' && (real || away) ? join(T('Melis dışarıda.', 'Melis is out.', 'Melis está fuera.')) : {
    home: { tr: 'Melis masada, kod yazıyor. Sen Lokum’sun, kedisi. Her eşya bir hikâye saklıyor: birini seç ve it.', en: 'Melis is at her desk, writing code. You are Lokum, her cat. Every item hides a story: pick one and push it.' },
    out: { tr: 'Melis kahve almaya çıktı. Sen Lokum’sun, kedisi. Her eşya bir hikâye saklıyor: birini seç ve it.', en: 'Melis went out for coffee. You are Lokum, her cat. Every item hides a story: pick one and push it.' },
    sleep: { tr: 'Melis uyuyor. Sen Lokum’sun, kedisi. Her eşya bir hikâye saklıyor: birini seç ve it.', en: 'Melis is asleep. You are Lokum, her cat. Every item hides a story: pick one and push it.' },
  }[where];
  const said = mood && SAY[mood.k];
  const line = said ? L(said[Math.min(mood.i, said.length - 1)]) : !cur ? L({ tr: 'Masa fazla düzenli.', en: 'This desk is far too tidy.' }) : down && cur.friend ? L(SAY.again[0]) : down ? L({ tr: 'Ben yapmadım. Böyle buldum.', en: 'Wasn’t me. I found it like this.' }) : L(cur.quip);

  return (
    <div className={`stage ${wide ? '' : 'narrow'} hava-${hava || 'clear'}`} ref={root} inert={locked}>
      <div className="scaler" style={{ transform: `translateY(${view.top * view.s}px) scale(${view.s})`, width: view.vis }}>
        <div className="paper" ref={paper} aria-hidden="true" /><div className="floor" aria-hidden="true"><div ref={floor} /></div>
        <div className="layer" ref={wall} aria-hidden="true">
          <Wall from={wallAt} width={width} wide={wide} hava={hava} />
        </div>
        <div className="layer" ref={world}>
          {Array.from({ length: Math.ceil(width / 2200) }, (_, i) => <div key={i} className="rug" style={{ left: 260 + i * 2200 }} aria-hidden="true"><Rug /></div>)}
          {Array.from({ length: Math.ceil(width / 2200) }, (_, i) => <button key={i} className="yarn" style={{ left: (wide ? 1060 : small ? 560 : 330) + i * 2200, top: wide ? 806 : 738 }} onClick={throwYarn} aria-label={L(T('Yumağı Lokum’a at', 'Throw the yarn to Lokum', 'Lanza el ovillo a Lokum'))}><Yarn /></button>)}
                    <div className={`title ${wide ? '' : 'slim'}`} style={{ width: wide ? start - 300 : view.vis - 40 }}>
            <h1>{ME.name}</h1>
            <p>{L(intro)}{note && !(real && where === 'home') && ` ${L(note)}`}</p>
          </div>
          <div className={`seat ${wide ? '' : 'slim'}`} aria-hidden="true"><Melis where={where} /></div>
          <div className="shelf" style={{ width: width - 60 }}>{ITEMS.map((it) => <span key={it.id} style={{ left: xs[it.id] }}>{L(it.about)}</span>)}</div>
          <div className={`drawers ${wide ? '' : 'slim'}`} aria-hidden="true"><i /><i /><i /></div>
          <button className={`drawer ${wide ? '' : 'slim'} ${small ? 'low' : ''}`} onClick={(e) => onDiary(mid(e))} aria-label={L(T('Çekmecedeki günlüğü aç', 'Open the diary in the drawer', 'Abrir el diario del cajón'))}>
            {<svg viewBox="0 0 340 66" aria-hidden="true"><path d="M10 0h320v66H10z" fill="#4a2c2e" /><path d="M10 0h320v16H10z" fill="#2c1519" opacity=".6" /><g className="nb"><path d="M62 66l-8-50 104-14 9 64z" fill="#a83248" /><path d="M66 20l10-1.4 6 47.4H72z" fill="#7d1f33" /><path d="M88 30l58-8 3 20-58 8z" fill="#fff6ea" /><path d="M97 37l38-5M98 43l26-3.5" stroke="#a83248" strokeWidth="2.6" strokeLinecap="round" /><path d="M140 4l9-1.2V-8l-5 4-5-3z" fill="#ffd166" /></g><path d="M186 66l5-44 62 7-4 37z" fill="#f1e3d2" /><path d="M200 34l42 5M199 43l34 4" stroke="#c9b29d" strokeWidth="2.4" strokeLinecap="round" /><path d="M262 66l20-50 7 3-17 47z" fill="#3f7f78" /><path d="M282 16l5-9 2 12z" fill="#ffd9a8" /></svg>}
            <b>{L(T('Günlük', 'Diary', 'Diario'))}</b>
          </button>
          <button className={`board ${wide ? '' : small ? 'mini' : 'high'}`} style={{ left: boardX }} onClick={(e) => onNote(mid(e))} aria-label={`${L(NOTE)}. ${L(T(`Panoda ${notes.length} not var`, `${notes.length} notes on the board`, `${notes.length} notas en el tablero`))}`}>
            {<><svg className="cord" viewBox="0 0 240 56" aria-hidden="true"><path d="M22 54L120 10l98 44" fill="none" stroke="#7a5138" strokeWidth="4" strokeLinejoin="round" /><circle cx="120" cy="9" r="7" fill="#c8963a" /><circle cx="118" cy="7" r="2.4" fill="#fff3cf" /></svg><span className="cork">{[0, 1, 2].map((k) => notes[k] ? <em key={k} style={{ background: notes[k].color }}>{notes[k].text}</em> : <em key={k} className="blank" style={{ background: ['#ffe08a', '#ffc9d3', '#c9e6d2'][k] }}>{k === notes.length && <NoteIcon />}</em>)}</span><b>{L(NOTE)}</b></>}
          </button>
          <button className={`bellhop ${small ? 'mini' : ''}`} style={{ left: bellX }} onClick={ring} aria-label={L(T('Vaktim yok: kısa özeti aç', 'No time: open the short version', 'Sin tiempo: abrir la versión corta'))}>
            {<>{wide && <span className="card">{L(T('Acelen mi var? Zile bas.', 'In a hurry? Ring the bell.', '¿Con prisa? Toca el timbre.'))}</span>}
              <svg viewBox="0 0 150 92" aria-hidden="true"><ellipse cx="75" cy="85" rx="70" ry="7" fill="#3b1530" opacity=".25" /><path d="M12 74h126v9q0 5-6 5H18q-6 0-6-5z" fill="#4a2338" /><g className="dome"><path d="M22 74q2-50 53-50t53 50z" fill="#e2b04f" /><path d="M36 68q5-34 32-38-14 12-18 38z" fill="#fff3cf" opacity=".75" /><path d="M100 30q24 12 28 44h-15q0-28-13-44z" fill="#9b6f22" opacity=".45" /><path d="M20 70h110v6H20z" fill="#b98630" /><path d="M71 12h8v14h-8z" fill="#9b6f22" /><ellipse cx="75" cy="11" rx="13" ry="6" fill="#f3d58c" /></g></svg></>}
            <b>{L(T('Vaktim yok', 'No time', 'Sin tiempo'))}</b>
          </button>
          {radio && !small && <RadioBox radio={radio} x={wide ? 492 : 470} />}
          {wide && <div className="lamp" aria-hidden="true"><Lamp /></div>}
          <div className={`seat top ${wide ? '' : 'slim'}`} aria-hidden="true"><Laptop where={where} note={real && words ? words : where === 'sleep' ? L({ tr: 'Uyuyorum. Lokum, uslu dur.', en: 'Sleeping. Lokum, be good.' }) : real || away ? L(T('Dışarıdayım. Lokum, uslu dur.', 'I am out. Lokum, be good.', 'Estoy fuera. Lokum, pórtate bien.')) : L({ tr: 'Kahvedeyim. Lokum, uslu dur.', en: 'Out for coffee. Lokum, be good.' })} /></div>
          <button className={`tomac ${wide ? '' : 'slim'}`} onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); onMac({ x: r.left + r.width / 2, y: r.top + r.height * 0.75 }); }}><span>{L({ tr: 'Melis’in bilgisayarı', en: 'Melis’s computer', es: 'El ordenador de Melis' })}</span></button>
          <div className="cat" ref={cat}><Cat width={CAT_W} aria-hidden="true" /><button className="petme" ref={petBtn} onClick={pet} aria-label={L(T('Lokum’u sev', 'Pet Lokum', 'Acaricia a Lokum'))} /></div>
          {ITEMS.map((it, i) => {
            const met = fallen.includes(it.id), down = met && !it.friend;
            return (
              <button key={it.id} ref={(e) => { els.current[it.id] = e; }} className={`item ${at === i ? 'near' : ''} ${down ? 'down' : ''} ${it.friend ? 'pal' : ''}`} style={{ left: xs[it.id] - it.w / 2, top: BASE - it.h, width: it.w, height: it.h }}
                onClick={() => act(i)} aria-label={`${L(it.name)}${it.added ? '' : `: ${L(it.about)}`}. ${met ? L({ tr: 'Yeniden aç', en: 'Open again' }) : it.friend ? L(PLAY) : L({ tr: 'İt', en: 'Push' })}`}>
                <span className="obj">{it.friend ? <Semsettin live api={sems} /> : artOf(it)}</span>
              </button>
            );
          })}
          <svg className="arm" ref={arm} width="1" height="1" aria-hidden="true"><path fill="none" stroke="#7d6d66" strokeWidth="32" strokeLinecap="round" /><g><ellipse rx="25" ry="20" fill="#d9c2b6" /><path d="M8-10v8M14 0H6M8 10V3" stroke="#a88d80" strokeWidth="3" strokeLinecap="round" /></g></svg>
          <div className="shards" aria-hidden="true" />
          <div className="bubble" ref={bubble} aria-live="polite">
            <p>{line}</p>
          </div>
        </div>
      </div>
      <div className="mood" aria-hidden="true" />
      <div className="pad" onPointerDown={(e) => e.stopPropagation()}>
        <button aria-label={L({ tr: 'Önceki eşya', en: 'Previous item' })} aria-disabled={at <= first} onClick={() => goTo(g.at - 1)}><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" /></svg></button>
        <button className="push" ref={pushBtn} onClick={() => (next >= 0 ? goTo(next) : act(g.at))}><b>{!cur ? L({ tr: 'Başla', en: 'Start' }) : next >= 0 ? L({ tr: 'Sıradaki', en: 'Next up' }) : down ? L({ tr: 'Yeniden bak', en: 'Look again' }) : cur.friend ? L(PLAY) : L({ tr: 'İt!', en: 'Push!' })}</b><span>{next >= 0 ? L(ITEMS[next].name) : cur ? L(cur.name) : L({ tr: 'İlk eşyaya git', en: 'Go to the first item' })}</span></button>
        <button aria-label={L({ tr: 'Sonraki eşya', en: 'Next item' })} aria-disabled={at >= ITEMS.length - 1} onClick={() => goTo(g.at + 1)}><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" /></svg></button>
      </div>
    </div>
  );
}
