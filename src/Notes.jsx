import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, RM, useL } from './lib.js';
import { ME } from './data.js';
import { play } from './sound.js';
import { notesApi } from './notesApi.js';
const T = (tr, en, es) => ({ tr, en, es }), COLORS = [['#ffe08a', T('Sarı', 'Yellow', 'Amarillo')], ['#ffc9d3', T('Pembe', 'Pink', 'Rosa')], ['#c9e6d2', T('Yeşil', 'Green', 'Verde')], ['#cfdcf7', T('Mavi', 'Blue', 'Azul')]];
const ERR = {
  many: T('Bugün çok yazdın. Bir saat sonra yine gel.', 'That is a lot of notes. Come back in an hour.', 'Son muchas notas. Vuelve en una hora.'),
  empty: T('Not boş kalmış.', 'The note is empty.', 'La nota está vacía.'), server: T('Not bırakılamadı. Yazdığın burada duruyor, yeniden dene.', 'The note did not go through. Your text is still here, try again.', 'La nota no se envió. Tu texto sigue aquí, inténtalo de nuevo.'),
};
export const NoteIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v10l-6 6H4zM14 20v-6h6M8 9h8M8 13h3" /></svg>;

// Masadaki panodan büyüyerek açılır; oyunu durdurmaz.
export default function Notes({ list, from, onClose }) {
  const L = useL(), root = useRef(), [d, setD] = useState({ name: '', text: '', color: COLORS[0][0], show: true, site: '' }), [state, setState] = useState(''), [err, setErr] = useState(null), box = useRef();
  const put = (k) => (e) => { setErr(null); setD({ ...d, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); };
  useGSAP(() => { if (!RM) { const b = root.current.getBoundingClientRect(); gsap.from(root.current, { x: from.x - b.left - b.width / 2, y: from.y - b.top - b.height / 2, scale: 0.2, rotation: -6, duration: 0.5, ease: 'back.out(1.2)', clearProps: 'transform' }); } });
  useEffect(() => { box.current?.focus({ preventScroll: true }); const k = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const send = async (e) => {
    e.preventDefault(); if (state) return; if (d.text.trim().length < 2) return setErr('empty'); setState('wait');
    try { await notesApi('add', d); setState('done'); play('meow'); } catch (x) { setErr(ERR[x.code] ? x.code : x.code === 'closed' ? 'closed' : 'server'); setState(''); }
  };
  const mail = `mailto:${ME.email}?subject=${encodeURIComponent(L(T('Portfolyondan bir not', 'A note from your portfolio', 'Una nota desde tu portafolio')))}&body=${encodeURIComponent(d.text)}`;
  return (
    <section className="postit" ref={root} role="dialog" aria-label={L(T('Melis’e not bırak', 'Leave Melis a note', 'Déjale una nota a Melis'))} style={{ '--p': d.color, '--l': `${gsap.utils.clamp(16, Math.max(16, innerWidth - 376), from.x - 180)}px` }}>
      <button type="button" className="nx" onClick={onClose} aria-label={L(T('Kapat', 'Close', 'Cerrar'))}>×</button>
      {state === 'done' ? <div className="thanks" role="status"><h2>{L(T('Not masada.', 'It is on the desk.', 'Ya está en la mesa.'))}</h2><p>{L(d.show ? T('Melis okuyup onaylayınca herkes görebilecek. Lokum şimdilik üstüne oturdu.', 'Everyone can see it once Melis reads and approves it. Lokum is sitting on it for now.', 'Todos la verán cuando Melis la lea y la apruebe. Por ahora Lokum está sentado encima.') : T('Bunu yalnızca Melis okuyacak.', 'Only Melis will read this one.', 'Solo Melis la leerá.'))}</p><button type="button" className="go" onClick={onClose}>{L(T('Masaya dön', 'Back to the desk', 'Volver a la mesa'))}</button></div> : (
        <form onSubmit={send}>
          <h2>{L(T('Melis’e not bırak', 'Leave Melis a note', 'Déjale una nota a Melis'))}</h2>
          <label>{L(T('Notun', 'Your note', 'Tu nota'))}<textarea ref={box} rows="4" maxLength="280" value={d.text} onChange={put('text')} placeholder={L(T('Merhaba Melis…', 'Hi Melis…', 'Hola, Melis…'))} /></label>
          <label>{L(T('Adın (istersen)', 'Your name (optional)', 'Tu nombre (opcional)'))}<input value={d.name} maxLength="40" autoComplete="given-name" onChange={put('name')} /></label>
          <input className="hp" value={d.site} onChange={put('site')} tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <div className="nrow"><div className="ncols" role="group" aria-label={L(T('Kâğıdın rengi', 'Paper colour', 'Color del papel'))}>{COLORS.map(([c, n]) => <button type="button" key={c} style={{ background: c }} aria-label={L(n)} aria-pressed={d.color === c} onClick={() => setD({ ...d, color: c })} />)}</div><span>{d.text.length}/280</span></div>
          <label className="chk"><input type="checkbox" checked={d.show} onChange={put('show')} />{L(T('Melis onaylarsa masada herkes görsün', 'Show it on the desk if Melis approves', 'Mostrarla en la mesa si Melis la aprueba'))}</label>
          <p className="nerr" role="alert">{err === 'closed' ? <>{L(T('Not kutusu şu an kapalı.', 'The note box is closed right now.', 'El buzón está cerrado ahora.'))} <a href={mail}>{L(T('E-postayla gönder', 'Send it by email', 'Envíala por correo'))}</a></> : err && L(ERR[err])}</p>
          <div className="nrow"><button className="go" disabled={!!state}>{L(T('Notu bırak', 'Leave the note', 'Dejar la nota'))}</button><button type="button" className="later" onClick={onClose}>{L(T('Vazgeç', 'Cancel', 'Cancelar'))}</button></div>
        </form>)}
      {list.length > 0 && <div className="nlist"><h3>{L(T('Masadaki notlar', 'Notes on the desk', 'Notas en la mesa'))}</h3><ul>{list.map((n) => <li key={n.id} style={{ background: n.color }}><p>{n.text}</p>{n.name && <b>{n.name}</b>}</li>)}</ul></div>}
    </section>
  );
}
