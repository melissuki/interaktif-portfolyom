import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, Lang, RM, pick } from './lib.js';
import { now, palette, isNight, VARS } from './time.js';
import { ITEMS } from './content.js';
import Mac from './Mac.jsx';
import { Clock } from './art.jsx';
import World from './World.jsx';
import { Light } from './Room.jsx';
import Scene from './Scene.jsx';
import Report from './Report.jsx';
import Ending from './Ending.jsx';
import { play, setSound, setRain } from './sound.js';
import { useWeather, weatherLine } from './weather.js';
import Diary from './Diary.jsx';
import { useStatus, whereNow } from './status.js';
import Quick from './Quick.jsx';
import Phone, { usePhone } from './Phone.jsx';
import Page from './Page.jsx';
import Notes, { NoteIcon } from './Notes.jsx';
import { notesApi } from './notesApi.js';
import { useRadio } from './Radio.jsx';

const LANGS = [['tr', 'Türkçe'], ['en', 'English'], ['es', 'Español']];
const start = () => { const s = localStorage.getItem('dil'), n = navigator.language?.slice(0, 2); return s || (LANGS.some(([k]) => k === n) ? n : 'en'); };

export default function App() {
  const [lang, setLang] = useState(start);
  const [time, setTime] = useState(now);
  const [shout, setShout] = useState(null);
  const [fallen, setFallen] = useState([]);
  const [open, setOpen] = useState(null); // {id, origin}
  const [report, setReport] = useState(false);
  const [ending, setEnding] = useState(false);
  const [sound, setSnd] = useState(false);
  const [ended, setEnded] = useState(false);
  const world = useRef(), hands = useRef(), colors = useRef(null), shoutT = useRef();
  const t = (tr, en) => pick(lang, { tr, en });
  const phone = usePhone(), [page, setPage] = useState(null);
  const [mac, setMac] = useState(null), [, refresh] = useState(0);
  const n = fallen.filter((f) => ITEMS.some((i) => i.id === f)).length, total = ITEMS.length;

  useEffect(() => { document.documentElement.lang = lang; localStorage.setItem('dil', lang); }, [lang]);
  // Saat her saniye yoklanır, yalnızca dakika değişince ekran güncellenir.
  useEffect(() => { const i = setInterval(() => setTime((o) => { const n = now(); return n.text === o.text ? o : n; }), 1000); return () => clearInterval(i); }, []);
  useGSAP(() => {
    const to = palette(time), from = colors.current || to, s = document.documentElement.style, mix = to.map((c, i) => gsap.utils.interpolate(from[i], c)), night = isNight(time);
    const noon = (time.rise + time.set) / 2, low = night ? 0.15 : Math.min(1, Math.abs(time.h - noon) / (time.set - noon));
    s.setProperty('--low', low); s.setProperty('--stars', night ? 1 : 0);
    gsap.to({}, { duration: colors.current && !RM ? 2 : 0.01, onUpdate() { const p = this.progress(); VARS.forEach((k, i) => s.setProperty(k, mix[i](p))); } });
    colors.current = to;
    if (!hands.current) return;
    hands.current.querySelector('.hh').setAttribute('transform', `rotate(${time.h * 30} 50 50)`);
    hands.current.querySelector('.mh').setAttribute('transform', `rotate(${(time.h % 1) * 360} 50 50)`);
  }, [time, phone]);
  const [note, setNote] = useState(null), [notes, setNotes] = useState([]);
  const loadNotes = () => notesApi('list').then((r) => setNotes(r.notes)).catch(() => {});
  useEffect(() => { loadNotes(); }, []);
  useEffect(() => { const f = () => refresh((x) => x + 1); addEventListener('gunluk', f); return () => removeEventListener('gunluk', f); }, []);
  const closeNote = () => setNote(null), [quick, setQuick] = useState(false);
  const radio = useRadio(), [back, setBack] = useState(null);
  // Spotify izninden dönünce Melis'in bilgisayarı radyo penceresiyle açılır.
  useEffect(() => { const r = new URLSearchParams(location.search).get('radyo'); if (!r) return; history.replaceState(null, '', location.pathname); setBack(r); setMac({ x: innerWidth / 2, y: innerHeight / 2 }); }, []);
  const state = useStatus(), { where, real, note: said } = whereNow(state, time), [diary, setDiary] = useState(null);
  const weather = useWeather(), hava = weather?.kind;
  useEffect(() => { setRain(hava === 'rain' || hava === 'storm'); }, [hava]);
  const flipSound = () => { const v = !sound; setSnd(v); localStorage.setItem('ses', v ? '1' : '0'); setSound(v).then(() => v && play('meow')); };
  // Geçen sefer açık bıraktıysa ilk dokunuşta geri gelir (tarayıcılar kendiliğinden ses çalmaya izin vermez).
  useEffect(() => {
    if (phone || localStorage.getItem('ses') !== '1') return; // telefonda ses düğmesi yok
    const go = (e) => { stop(); if (!e.target.closest?.('.snd[aria-pressed]')) { setSnd(true); setSound(true); } }, stop = () => { removeEventListener('click', go, true); removeEventListener('keydown', go, true); };
    addEventListener('click', go, true); addEventListener('keydown', go, true); return stop;
  }, []);
  const sndBtn = <button onClick={flipSound} className="snd" aria-label={t('Müzik ve sesler', 'Music and sounds')} aria-pressed={sound}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" /><path d={sound ? 'M16 9q2 3 0 6M19 6q4 6 0 12' : 'M16.5 9.5l5 5M21.5 9.5l-5 5'} /></svg><span>{sound ? t('Müzik açık', 'Music on') : t('Müzik kapalı', 'Music off')}</span></button>;
  const SHOUT = { home: [['Lokum!!', 'Lokum!!'], ['Lokum, hayır!', 'Lokum, no!'], ['Yine mi?!', 'Not again?!'], ['Onu yeni almıştım!', 'I just bought that!']], out: [['Komşular duydu.', 'The neighbours heard that.'], ['Melis bunu görünce…', 'Wait until Melis sees this…']], sleep: [['Melis öbür tarafa döndü.', 'Melis rolled over.'], ['Şşş! Melis uyuyor.', 'Shh! Melis is asleep.']] }[where];
  const status = shout !== null ? t(...SHOUT[shout % SHOUT.length]) : { home: real ? pick(lang, { tr: 'Melis şu an masada', en: 'Melis is here now', es: 'Melis está aquí ahora' }) : t('Melis kod yazıyor', 'Melis is coding'), out: real || state?.mode === 'home' ? pick(lang, { tr: 'Melis dışarıda', en: 'Melis is out', es: 'Melis está fuera' }) : t('Melis kahvede', 'Melis is out for coffee'), sleep: t('Melis uyuyor', 'Melis is asleep') }[where];

  const close = () => {
    setOpen(null);
    if (n === total && !ended) { setEnded(true); gsap.delayedCall(0.8, () => setEnding(true)); }
  };

  const busy = !!open || report || quick || ending || !!mac || !!diary;
  const langs = <div className="langs" role="group" aria-label={t('Dil', 'Language')}>{LANGS.map(([k, name]) => <button key={k} lang={k} aria-label={name} aria-pressed={lang === k} onClick={() => setLang(k)}>{k.toUpperCase()}</button>)}</div>;
  return (
    <Lang.Provider value={lang}>
      <Light />
      {phone ? <Phone radio={radio} inert={busy || !!page} status={status} here={real && where === 'home'} langs={langs} onNote={setNote} onDiary={() => setDiary({ x: innerWidth / 2 })} onMac={() => setMac({ x: innerWidth / 2, y: innerHeight })}
        onPage={(id, pages, at, from) => setPage({ pages, at, from })} onScene={(id, origin) => setOpen({ id, origin })} /> : <>
      <World ref={world} radio={radio} where={where} real={real} said={said} away={state?.mode === 'home' && !real} onDiary={(o) => { setNote(null); setDiary(o); }} hava={hava} note={weatherLine(weather, isNight(time))} onShout={() => { setShout(n); clearTimeout(shoutT.current); shoutT.current = setTimeout(() => setShout(null), 6000); }} fallen={fallen} locked={!!open || report || quick || ending || !!mac || !!diary} onMac={(o) => { setNote(null); setMac(o); }} notes={notes} onNote={setNote} onQuick={() => { setNote(null); setQuick(true); }}
        onFall={(id, origin) => { setNote(null); setFallen((f) => (f.includes(id) ? f : [...f, id])); setOpen({ id, origin }); }}
        onOpen={(id, origin) => { setNote(null); setOpen({ id, origin }); }} />
      <header className="hud" inert={!!open || report || quick || ending || !!mac || !!diary}>
        <div className="clock"><Clock handsRef={hands} /><p><b><time>{time.text}</time></b><span aria-live="polite" className={real && where === 'home' && shout === null ? 'here' : ''}>{status}</span></p></div>
        <nav>
          <button className="snd wr" onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setNote({ x: b.left + b.width / 2, y: b.bottom }); }} aria-label={t('Melis’e not bırak', 'Leave Melis a note')}><NoteIcon /></button>
          {sndBtn}
          {langs}
          <button className="main" onClick={() => setReport(true)}>{t('Hasar raporu', 'Damage report')}<i>{n}/{total}</i></button>
        </nav>
      </header>
      </>}
      {page && <Page {...page} onClose={() => setPage(null)} />}
      {open && <Scene key={open.id} item={ITEMS.find((i) => i.id === open.id)} origin={open.origin} left={total - n} snd={phone ? null : sndBtn} phone={phone} onClose={phone ? () => setOpen(null) : close} onReport={() => { setOpen(null); setReport(true); }} />}
      {diary && <Diary from={diary} onClose={() => setDiary(null)} />}
      {note && !open && !report && !quick && !ending && !mac && <Notes list={notes} from={note} onClose={closeNote} />}
      {mac && <Mac radyo={back} onDiary={() => { setMac(null); setDiary({ x: innerWidth / 2 }); }} onBoard={() => { setMac(null); world.current?.board(); }} origin={mac} time={time.text} onClose={() => { setMac(null); setBack(null); }} onChange={() => { refresh((x) => x + 1); loadNotes(); }} onShow={(id) => { setMac(null); setOpen({ id, origin: { x: innerWidth / 2, y: innerHeight / 2 } }); }} />}
      {quick && <Quick onClose={() => setQuick(false)} onReport={() => { setQuick(false); setReport(true); }} />}
      {report && <Report fallen={fallen} onClose={() => setReport(false)} onOpen={(id) => { setReport(false); setOpen({ id, origin: { x: innerWidth / 2, y: innerHeight / 2 } }); }} />}
      {ending && <Ending onReport={() => { setEnding(false); setReport(true); }} onTidy={() => { setEnding(false); setEnded(false); setFallen([]); world.current?.tidy(); }} />}
    </Lang.Provider>
  );
}
