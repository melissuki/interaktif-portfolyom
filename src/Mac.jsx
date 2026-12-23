import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, RM, useL } from './lib.js';
import { BASE_ITEMS, ME } from './data.js';
import { ITEMS, applyCustom, full } from './content.js';
import { artOf } from './art.jsx';
import { Apple } from './Melis.jsx';
import { play } from './sound.js';
import { NoteIcon } from './Notes.jsx';
import { StatusWin, RadioWin, RadioIcon, DiaryWin, Thumb, loading, StateIcon, DiaryIcon } from './MacHome.jsx';
import { notesApi } from './notesApi.js';

const LANGS = [['tr', 'Türkçe'], ['en', 'English'], ['es', 'Español']];
const COLORS = ['#c8203f', '#2f57c9', '#23856d', '#ffb02e', '#6b3fa0', '#2b2320'];
const T = (tr, en, es) => ({ tr, en, es });
const ERR = {
  offline: T('Yönetim paneli bu adreste çalışmıyor.', 'The admin panel is not running at this address.', 'El panel no está activo en esta dirección.'),
  wrong: T('Kullanıcı adı ya da şifre yanlış.', 'Wrong username or password.', 'Usuario o contraseña incorrectos.'),
  wait: T('Çok fazla deneme oldu. Biraz bekleyip yeniden dene.', 'Too many tries. Wait a while and try again.', 'Demasiados intentos. Espera un poco y vuelve a probar.'),
  weak: T('Kullanıcı adı en az 3 harf ve boşluksuz, şifre en az 10 karakter olmalı.', 'The username needs 3+ characters without spaces, the password 10+.', 'Usuario de 3+ caracteres sin espacios y contraseña de 10+.'),
  match: T('İki şifre aynı değil.', 'The passwords do not match.', 'Las contraseñas no coinciden.'),
  login: T('Oturumun süresi doldu. Yeniden gir, yazdıkların duruyor.', 'Your session expired. Sign in again, your edits are kept.', 'La sesión caducó. Entra de nuevo, tus cambios siguen aquí.'),
  type: T('Bu dosya bir fotoğraf olarak açılamadı. JPG ya da PNG dene.', 'This file could not be opened as a photo. Try JPG or PNG.', 'No se pudo abrir como foto. Prueba con JPG o PNG.'),
  size: T('Fotoğraf çok büyük.', 'The photo is too large.', 'La foto es demasiado grande.'),
  vtype: T('Bu video açılamadı. MP4 (H.264) olarak kaydedip yeniden dene.', 'This video could not be opened. Save it as MP4 (H.264) and try again.', 'No se pudo abrir el vídeo. Guárdalo como MP4 (H.264) e inténtalo de nuevo.'),
  vsize: T('Video çok uzun. Bir dakikadan kısa bir bölümünü dene.', 'The video is too long. Try a clip under a minute.', 'El vídeo es demasiado largo. Prueba con menos de un minuto.'),
  vlive: T('Canlı siteden en fazla 4 MB video yüklenir. Daha büyüğünü kendi bilgisayarındaki siteden ekle.', 'The live site takes videos up to 4 MB. Add larger ones from the site on your own computer.', 'El sitio publicado acepta vídeos de hasta 4 MB. Añade los más grandes desde tu ordenador.'),
  norepo: T('Canlı panelden günlük yazabilir, notları ve durumunu yönetebilirsin. Bunu kendi bilgisayarındaki siteden ekle.', 'From the live site you can write diary posts and manage notes and your status. Add this from the site on your own computer.', 'Desde el sitio publicado puedes escribir en el diario y gestionar las notas y tu estado. Añade esto desde tu ordenador.'),
  server: T('Kaydedilemedi. Yazdıkların burada duruyor, biraz sonra yeniden dene.', 'Could not save. Your edits are still here, try again shortly.', 'No se pudo guardar. Tus cambios siguen aquí, inténtalo de nuevo.'),
};
async function api(act, body) {
  let r, d = null; const file = body instanceof Blob;
  try { r = await fetch(`./api/admin?do=${act}`, { method: body ? 'POST' : 'GET', headers: body ? { 'content-type': file ? 'application/octet-stream' : 'application/json', 'x-lokum': '1' } : {}, body: file ? body : body && JSON.stringify(body) }); d = await r.json(); } catch { /* d boş kalır */ }
  if (!d) throw { code: r && r.status >= 500 ? 'server' : 'offline' };
  if (!r.ok) throw { code: ERR[d.error] ? d.error : 'server' };
  return d;
}
// Fotoğraf tarayıcıda küçültülür. Yeniden kaydedildiği için içindeki konum bilgisi de silinir.
async function shrink(file) {
  const img = new Image(), u = URL.createObjectURL(file);
  try { img.src = u; await img.decode(); } catch { throw { code: 'type' }; } finally { URL.revokeObjectURL(u); }
  const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.86);
}

const isFilm = (f) => /^video\//.test(f.type) || /\.(mp4|mov|m4v)$/i.test(f.name);
// Videonun başlarından bir kare: listede video indirilmeden bu görünür. Alınamazsa video kapaksız kalır.
const frame = (url) => new Promise((ok) => {
  const v = document.createElement('video'), t = setTimeout(() => ok(null), 9000), end = (x) => { clearTimeout(t); ok(x); };
  v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onerror = () => end(null);
  v.onloadeddata = () => { v.currentTime = Math.min(1, (v.duration || 2) / 3); };
  v.onseeked = () => { try { const k = Math.min(1, 1000 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas'); c.width = v.videoWidth * k; c.height = v.videoHeight * k; c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); end(c.toDataURL('image/jpeg', 0.82)); } catch { end(null); } };
  v.src = url;
});

export default function Mac({ radyo, origin, time, onClose, onChange, onShow, onBoard, onDiary }) {
  const L = useL(), root = useRef(), busy = useRef(false);
  const [ses, setSes] = useState(null), [user, setUser] = useState(null), [data, setData] = useState(null), [err, setErr] = useState(null);
  const [file, setFile] = useState(radyo ? 'radio' : null), [notes, setNotes] = useState([]), dirty = useRef(false), flash = useRef(null), [ask, setAsk] = useState(null), shas = useRef({}), [local, setLocal] = useState({});

  useGSAP(() => { if (!RM) gsap.from('.mb', { x: origin.x - innerWidth / 2, y: origin.y - innerHeight / 2, scale: 0.12, duration: 0.6, ease: 'power3.inOut', clearProps: 'all' }); if (!RM) gsap.from(root.current, { backgroundColor: 'rgba(20,8,16,0)', duration: 0.5 }); }, { scope: root });
  const enter = async (u) => { setErr(null); setUser(u); setSes((x) => ({ ...x, configured: true, canSetup: false })); if (!data) { const c = await api('content'); applyCustom(c); setData(c); onChange(); } loadNotes(); };
  const loadNotes = () => notesApi('all').then((r) => setNotes(r.notes)).catch(() => setNotes(null));
  const fresh = notes?.filter((n) => !n.ok && n.show).length;
  useEffect(() => { api('session').then(async (s) => { setSes(s); if (s.user) await enter(s.user); }).catch((e) => { setSes((s) => s || { api: false }); setErr(e.code); }); }, []);
  const leave = () => {
    if (busy.current) return; busy.current = true;
    if (RM) return onClose();
    gsap.to(root.current, { opacity: 0, duration: 0.25, onComplete: onClose });
  };
  // Kaydedilmemiş değişiklik varsa önce sorar.
  const guard = (fn) => (dirty.current ? setAsk(() => fn) : fn());
  const openFile = (id) => guard(() => { play('pop'); dirty.current = false; setFile(id); });
  useEffect(() => {
    const k = (e) => { if (e.key !== 'Escape') return; if (ask) setAsk(null); else if (user && file) guard(() => setFile(null)); else guard(leave); };
    const b = (e) => { if (dirty.current) e.preventDefault(); };
    addEventListener('keydown', k); addEventListener('beforeunload', b); return () => { removeEventListener('keydown', k); removeEventListener('beforeunload', b); };
  });
  const fail = (e) => { if (e.code === 'login') setUser(null); setErr(e.code || 'server'); };
  const logout = () => guard(async () => { dirty.current = false; await api('logout', {}).catch(() => {}); setUser(null); setData(null); setFile(null); setErr(null); });
  const save = async (next) => {
    const c = await api('content', { content: next, blobs: Object.entries(shas.current).map(([src, sha]) => ({ src, sha })) });
    applyCustom(c); setData(c); onChange(); dirty.current = false;
  };
  const post = ses?.diary ? async (op) => { const c = await api('post', op); applyCustom(c); setData(c); onChange(); dirty.current = false; } : null;
  const image = async (url) => { const r = await api('photo', { data: url.slice(url.indexOf(',') + 1) }); if (r.sha) shas.current[r.src] = r.sha; setLocal((o) => ({ ...o, [r.src]: url })); return r.src; };
  const upload = async (f) => {
    if (!isFilm(f)) return { src: await image(await shrink(f)) };
    if (ses.live && f.size > 4.2e6) throw { code: 'vlive' };
    const r = await api('video', f), own = URL.createObjectURL(f); if (r.sha) shas.current[r.src] = r.sha;
    const pic = (await frame(own)) || (!ses.live && (await frame(`./${r.src}`))); URL.revokeObjectURL(own);
    return { src: r.src, poster: pic ? await image(pic) : undefined };
  };
  const src = (s) => local[s] || `./${s}`;

  return (
    <section className="mbwrap" ref={root} role="dialog" aria-modal="true" aria-label={L(T('Melis’in bilgisayarı', 'Melis’s computer', 'El ordenador de Melis'))}>
      <div className="mb">
        <div className="mbscreen">
          <div className="mbbar"><Apple /><b>{user ? 'Finder' : 'MacBook'}</b><span />{user && <button onClick={logout}>{L(T('Oturumu kapat', 'Sign out', 'Cerrar sesión'))}</button>}<button onClick={() => guard(leave)}>{L(T('Masaya dön', 'Back to the desk', 'Volver a la mesa'))}</button><time>{time}</time></div>
          {data && (
            <div className="mbdesk" inert={!user}>
              <ul className={file ? 'files side' : 'files'}>
                <li><button aria-pressed={file === 'state'} onClick={() => openFile('state')}><span className="doc memo st"><StateIcon /></span><span>{L(T('Durumum', 'My status', 'Mi estado'))}</span></button></li>
                <li><button aria-pressed={file === 'radio'} onClick={() => openFile('radio')}><span className="doc memo ra"><RadioIcon /></span><span>{L(T('Radyo', 'Radio', 'Radio'))}</span></button></li>
                <li><button aria-pressed={file === 'diary'} onClick={() => openFile('diary')}><span className="doc memo di"><DiaryIcon /></span><span>{L(T('Günlük', 'Diary', 'Diario'))}</span></button></li>
                <li><button aria-pressed={file === 'notes'} onClick={() => openFile('notes')}><span className="doc memo"><NoteIcon /></span><span>{L(T('Notlar', 'Notes', 'Notas'))}</span>{fresh > 0 && <i className="cnt">{fresh}</i>}</button></li>
                {ITEMS.map((it) => <li key={it.id}><button aria-pressed={file === it.id} onClick={() => openFile(it.id)}><span className="doc" style={{ '--c': it.bg }}>{artOf(it)}</span><span>{L(it.added ? it.name : it.about)}</span>{(it.added || data.items[it.id]) && <i title={L(T('Senin eklediklerin var', 'Has your additions', 'Tiene cambios tuyos'))} />}</button></li>)}
                <li><button aria-pressed={file === 'new'} onClick={() => openFile('new')}><span className="doc plus"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span><span>{L(T('Yeni eşya', 'New item', 'Objeto nuevo'))}</span></button></li>
              </ul>
              {file === 'state' ? <StatusWin fail={fail} onClose={() => setFile(null)} /> : file === 'radio' ? <RadioWin back={radyo} fail={fail} onClose={() => setFile(null)} /> : file === 'diary' ? <DiaryWin {...{ data, dirty, save, post, upload, src, fail, guard }} live={ses.live} onSee={onDiary} onClose={() => setFile(null)} /> : file === 'notes' ? <Inbox notes={notes} reload={() => { onChange(); return loadNotes(); }} fail={fail} onBoard={onBoard} onClose={() => setFile(null)} /> : file ? <Editor key={file} id={file} data={data} live={ses.live} {...{ dirty, flash, save, upload, src, fail, onShow }} onSaved={(id) => { setErr(null); setFile(id); }} onClose={() => guard(() => setFile(null))} />
                : <p className="tip">{L(T('Bir dosyaya bas: yazısını değiştir, bilgi, bağlantı ya da görsel ekle. Yeni eşya masanın sonuna konur.', 'Open a file to change its text or add details, links and pictures. New items go to the end of the desk.', 'Abre un archivo para cambiar el texto o añadir datos, enlaces e imágenes. Los objetos nuevos van al final de la mesa.'))}</p>}
              {err && user && <p className="mberr" role="alert">{L(ERR[err])}<button onClick={() => setErr(null)}>{L(T('Tamam', 'OK', 'Vale'))}</button></p>}
            </div>
          )}
          {user && !data && err && <p className="mberr" role="alert" style={{ top: 60 }}>{L(T('Dosyalar yüklenemedi.', 'The files could not be loaded.', 'No se pudieron cargar los archivos.'))}<button onClick={() => enter(user).catch(fail)}>{L(T('Yeniden dene', 'Try again', 'Reintentar'))}</button></p>}
          {!user && <Lock ses={ses} err={err} setErr={setErr} time={time} onIn={(u) => enter(u).catch(fail)} />}
          {ask && <div className="mbask" role="alertdialog" aria-label={L(T('Kaydedilmemiş değişiklik', 'Unsaved changes', 'Cambios sin guardar'))}><div><p>{L(T('Kaydetmediğin değişiklikler silinecek.', 'Your unsaved changes will be lost.', 'Se perderán los cambios sin guardar.'))}</p><button autoFocus onClick={() => setAsk(null)}>{L(T('Düzenlemeye dön', 'Keep editing', 'Seguir editando'))}</button><button className="ghost" onClick={() => { const f = ask; dirty.current = false; setAsk(null); f(); }}>{L(T('Kaydetmeden çık', 'Discard', 'Descartar'))}</button></div></div>}
        </div>
        <div className="mbchin" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

/* ---------- Giriş ekranı ---------- */
function Lock({ ses, err, setErr, time, onIn }) {
  const L = useL(), form = useRef(), [wait, setWait] = useState(false), setup = ses?.canSetup;
  const go = async (e) => {
    e.preventDefault(); const f = new FormData(e.target), user = f.get('username').trim(), password = f.get('password');
    if (setup && password !== f.get('again')) return setErr('match');
    setWait(true); setErr(null);
    try { const r = await api(setup ? 'setup' : 'login', { user, password }); play('pop'); await onIn(r.user); }
    catch (x) { setErr(x.code); if (!RM) gsap.fromTo(form.current, { x: 0 }, { x: 14, duration: 0.45, ease: 'wobble', clearProps: 'x' }); }
    setWait(false);
  };
  return (
    <div className="lock">
      <p className="big-time">{time}</p>
      <div className="face" aria-hidden="true">M</div><h2>{ME.name}</h2>
      {!ses ? <p>…</p> : ses.configured || setup ? (
        <form ref={form} onSubmit={go}>
          {setup && <p>{L(T('İlk giriş: kendine bir kullanıcı adı ve şifre belirle.', 'First sign-in: choose a username and password.', 'Primer acceso: elige usuario y contraseña.'))}</p>}
          <label>{L(T('Kullanıcı adı', 'Username', 'Usuario'))}<input name="username" autoComplete="username" autoCapitalize="none" spellCheck="false" required autoFocus /></label>
          <label>{L(T('Şifre', 'Password', 'Contraseña'))}<input name="password" type="password" autoComplete={setup ? 'new-password' : 'current-password'} minLength={setup ? 10 : undefined} required /></label>
          {setup && <label>{L(T('Şifre, bir daha', 'Password again', 'Repite la contraseña'))}<input name="again" type="password" autoComplete="new-password" required /></label>}
          <button disabled={wait}>{setup ? L(T('Şifreyi kaydet ve gir', 'Save and sign in', 'Guardar y entrar')) : L(T('Giriş yap', 'Sign in', 'Entrar'))}</button>
          <p className="msg" role="alert">{err && L(ERR[err])}</p>
          {!setup && <p className="msg">{L(T('Yalnızca Melis girebilir. Lokum denedi, patisi iki tuşa birden bastı.', 'Melis only. Lokum tried, but his paw hits two keys at once.', 'Solo Melis. Lokum lo intentó, pero su pata pulsa dos teclas a la vez.'))}</p>}
        </form>
      ) : <p className="msg">{L(T('Bilgisayar kilitli. Melis gelince açar.', 'The computer is locked. Melis will open it.', 'El ordenador está bloqueado. Melis lo abrirá.'))}</p>}
    </div>
  );
}

/* ---------- Ziyaretçi notları ---------- */
function Inbox({ notes, reload, fail, onBoard, onClose }) {
  const L = useL(), [sure, setSure] = useState(null), [wait, setWait] = useState(false);
  const act = async (a, b) => { setWait(true); setSure(null); try { await notesApi(a, b); await reload(); } catch (e) { fail({ code: e.code === 'login' ? 'login' : 'server' }); } setWait(false); };
  return (
    <div className="mbwin"><header><button type="button" className="red" onClick={onClose} aria-label={L(T('Pencereyi kapat', 'Close window', 'Cerrar ventana'))} /><b>{L(T('Ziyaretçi notları', 'Visitor notes', 'Notas de visitantes'))}</b></header>
      <div className="mbbody">{!notes ? <p>{L(T('Not kutusu bu adreste kurulu değil. Adımlar README’de.', 'The note box is not set up here. See the README.', 'El buzón no está configurado aquí. Mira el README.'))}</p> : notes.length === 0 ? <p>{L(T('Henüz not yok. Gelen notlar burada bekler, onayladıkların masada görünür.', 'No notes yet. New notes wait here, and the ones you approve show on the desk.', 'Aún no hay notas. Las nuevas esperan aquí y las aprobadas salen en la mesa.'))}</p> : (
        <ul className="inbox">{notes.map((n) => <li key={n.id} style={{ '--p': n.color }}><p>{n.text}</p><span role="status" className={n.ok ? 'live' : ''}>{n.name || L(T('İsimsiz', 'No name', 'Sin nombre'))}, {new Date(n.at).toLocaleDateString()}. {n.ok ? L(T('✓ Panoda, herkes görüyor.', '✓ On the board, everyone can see it.', '✓ En el tablero, todos la ven.')) : n.show ? L(T('Şu an yalnızca sen görüyorsun.', 'Only you can see it for now.', 'Por ahora solo la ves tú.')) : L(T('Yalnızca sana yazılmış.', 'Written only for you.', 'Solo para ti.'))}</span>
          <div>{n.show && <span className="seg" role="group" aria-label={L(T('Bu notu kim görsün?', 'Who can see this note?', '¿Quién ve esta nota?'))}>{[[false, T('Yalnızca ben', 'Only me', 'Solo yo')], [true, T('Masada herkes', 'Everyone, on the desk', 'Todos, en la mesa')]].map(([v, t]) => <button key={String(v)} disabled={wait} aria-pressed={n.ok === v} onClick={() => n.ok !== v && act('set', { id: n.id, ok: v })}>{L(t)}</button>)}</span>}{n.ok && <button className="see" onClick={onBoard}>{L(T('Panoda gör', 'See it on the board', 'Verla en el tablero'))}</button>}<button disabled={wait} className="ghost" onClick={() => (sure === n.id ? act('delete', { id: n.id }) : setSure(n.id))}>{sure === n.id ? L(T('Evet, sil', 'Yes, delete', 'Sí, borrar')) : L(T('Sil', 'Delete', 'Borrar'))}</button></div></li>)}</ul>)}</div></div>
  );
}

/* ---------- Dosya penceresi ---------- */
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const has = (o) => LANGS.some(([k]) => o[k]?.trim());
const fixUrl = (u) => { u = u.trim(); if (!u) return ''; if (!/^(https?:|mailto:)/i.test(u)) u = u.includes('@') && !u.includes('/') ? `mailto:${u}` : `https://${u}`; try { const x = new URL(u); return x.protocol === 'mailto:' || x.hostname.includes('.') ? x.href : null; } catch { return null; } };

function Editor({ id, data, live, dirty, flash, save, upload, src, fail, onSaved, onClose, onShow }) {
  const L = useL(), base = BASE_ITEMS.find((i) => i.id === id), isNew = id === 'new';
  const mine = base ? data.items[id] || {} : data.added.find((a) => a.id === id) || { bg: COLORS[data.added.length % COLORS.length] };
  const [d, setD] = useState(() => ({
    name: full(mine.name), title: full(mine.title || base?.title), text: full(mine.text || base?.text), quip: full(mine.quip || base?.quip), bg: mine.bg,
    photos: (mine.photos || []).map((p) => ({ src: p.src, poster: p.poster, cap: full(p.cap) })), entries: (mine.entries || []).map((e) => ({ t: full(e.t), s: full(e.s), x: full(e.x), url: e.url || '' })), links: (mine.links || []).map((l) => ({ label: full(l.label), url: l.url })),
  }));
  const [lang, setLang] = useState('tr'), [state, setState] = useState(''), [note, setNote] = useState(() => { const n = flash.current; flash.current = null; return n; }), [sure, setSure] = useState(false), [over, setOver] = useState(false), pick = useRef();
  const set = (f) => { dirty.current = true; setNote(null); setD(f); };
  const put = (k, v) => set((o) => ({ ...o, [k]: v }));
  const row = (k, i, v) => set((o) => ({ ...o, [k]: o[k].map((r, n) => (n === i ? { ...r, ...v } : r)) }));
  const drop = (k, i) => set((o) => ({ ...o, [k]: o[k].filter((_, n) => n !== i) }));
  // Dile göre değişen alan. Boş kalan dillerde öteki dildeki metin görünür.
  const F = ({ label, v, on, area }) => { const p = { value: v[lang], onChange: (e) => on({ ...v, [lang]: e.target.value }), lang, placeholder: v.tr || v.en }; return <label>{label}{area ? <textarea rows={area} {...p} /> : <input {...p} />}</label>; };
  const add = async (files) => {
    files = [...files]; if (!files.length) return; setNote(null);
    for (const [i, f] of files.entries()) {
      setState(L(loading(f, i, files.length)));
      try { const s = await upload(f); set((o) => ({ ...o, photos: [...o.photos, { ...s, cap: full() }] })); } catch (e) { fail(e); break; }
    }
    setState('');
  };
  const submit = async (e) => {
    e.preventDefault(); if (state) return;
    if (!base && !has(d.name)) return setNote(T('Eşyaya bir ad ver.', 'Give the item a name.', 'Ponle un nombre al objeto.'));
    if (d.entries.some((x) => !has(x.t))) return setNote(T('Her bilginin bir başlığı olmalı.', 'Every detail needs a heading.', 'Cada dato necesita un título.'));
    const links = d.links.map((l) => ({ ...l, url: fixUrl(l.url) })), entries = d.entries.map((x) => ({ ...x, url: fixUrl(x.url) }));
    if (links.some((l) => !l.url) || entries.some((x) => x.url === null)) return setNote(T('Bir bağlantının adresi eksik ya da hatalı.', 'A link address is missing or wrong.', 'Falta una dirección o es incorrecta.'));
    const rest = { photos: d.photos, entries, links }, key = isNew ? `x-${Date.now().toString(36)}` : id, next = structuredClone(data);
    if (base) { const o = { ...rest }; for (const k of ['title', 'text', 'quip']) if (!eq(d[k], full(base[k]))) o[k] = d[k]; next.items[id] = o; }
    else { const o = { id: key, name: d.name, title: d.title, text: d.text, quip: d.quip, bg: d.bg, ...rest }, i = next.added.findIndex((a) => a.id === id); if (i < 0) next.added.push(o); else next.added[i] = o; }
    await commit(next, () => { setD((o) => ({ ...o, links, entries })); const ok = live ? T('Kaydedildi. Canlı sitede bir iki dakika içinde görünür.', 'Saved. Live in a minute or two.', 'Guardado. Visible en un par de minutos.') : T('Kaydedildi. Portfolyonda görünüyor.', 'Saved. It is in your portfolio.', 'Guardado. Ya está en tu portafolio.'); setNote(ok); if (isNew) { flash.current = ok; onSaved(key); } });
  };
  const commit = async (next, ok) => { setState(L(T('Kaydediliyor', 'Saving', 'Guardando'))); try { await save(next); play('pop'); ok(); } catch (e) { fail(e); } setState(''); };
  const remove = () => { if (!sure) return setSure(true); const next = structuredClone(data); if (base) delete next.items[id]; else next.added = next.added.filter((a) => a.id !== id); commit(next, () => onSaved(null)); };
  const touched = !isNew && (!base || data.items[id]), X = ({ on, what }) => <button type="button" className="ghost" onClick={on} aria-label={what}>{L(T('Sil', 'Remove', 'Quitar'))}</button>;

  return (
    <form className="mbwin" onSubmit={submit}>
      <header><button type="button" className="red" onClick={onClose} aria-label={L(T('Pencereyi kapat', 'Close window', 'Cerrar ventana'))} /><b>{isNew ? L(T('Yeni eşya', 'New item', 'Objeto nuevo')) : L(base ? base.about : mine.name || mine.title)}</b>
        <div role="group" aria-label={L(T('Yazdığın dil', 'Editing language', 'Idioma'))}>{LANGS.map(([k, n]) => <button type="button" key={k} aria-label={n} aria-pressed={lang === k} onClick={() => setLang(k)}>{k.toUpperCase()}</button>)}</div></header>
      <div className="mbbody">
        <p className="hint">{L(T('Sağ üstten dil seç; her dilin yazısı ayrı. Boş bıraktığın dilde öteki dildeki yazı görünür.', 'Pick a language at the top right; each has its own text. Empty languages show another one.', 'Elige idioma arriba a la derecha; cada uno tiene su texto.'))}</p>
        {!base && <>{F({ label: L(T('Eşyanın adı', 'Item name', 'Nombre del objeto')), v: d.name, on: (v) => put('name', v) })}
          <fieldset><legend>{L(T('Renk', 'Colour', 'Color'))}</legend><div className="cols">{COLORS.map((c) => <label key={c} style={{ background: c }}><input type="radio" name="bg" checked={d.bg === c} onChange={() => put('bg', c)} aria-label={c} /></label>)}</div></fieldset></>}
        {F({ label: L(T('Başlık', 'Title', 'Título')), v: d.title, on: (v) => put('title', v) })}
        {F({ label: L(T('Yazı', 'Text', 'Texto')), v: d.text, on: (v) => put('text', v), area: 4 })}
        {F({ label: L(T('Lokum ne diyor?', 'What does Lokum say?', '¿Qué dice Lokum?')), v: d.quip, on: (v) => put('quip', v) })}

        <h3>{L(T('Görseller', 'Pictures', 'Imágenes'))}</h3>
        <button type="button" className={`dropz ${over ? 'over' : ''}`} onClick={() => pick.current.click()} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>{L(T('Fotoğraf ya da video seç, istersen buraya sürükle', 'Choose photos or videos, or drop them here', 'Elige fotos o vídeos, o suéltalos aquí'))}</button>
        <input ref={pick} type="file" accept="image/*,video/mp4,video/quicktime,.mov,.m4v" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
        {d.photos.map((p, i) => <div className="mbrow pic" key={p.src}><Thumb p={p} src={src} />{F({ label: L(T('Açıklama', 'Caption', 'Descripción')), v: p.cap, on: (cap) => row('photos', i, { cap }) })}{X({ on: () => drop('photos', i), what: L(T('Görseli sil', 'Remove picture', 'Quitar imagen')) })}</div>)}

        <h3>{L(T('Bilgiler', 'Details', 'Datos'))}</h3>
        {base?.list && <p className="hint">{L(T('Yeni iş, kulüp ya da sertifika buradan eklenir.', 'Add a new job, club or certificate here.', 'Añade aquí un empleo, club o certificado.'))}</p>}
        {d.entries.map((e, i) => <div className="mbrow" key={i}>{F({ label: L(T('Başlık', 'Heading', 'Título')), v: e.t, on: (t) => row('entries', i, { t }) })}{F({ label: L(T('Yer ya da tarih', 'Place or date', 'Lugar o fecha')), v: e.s, on: (s) => row('entries', i, { s }) })}{F({ label: L(T('Açıklama', 'Description', 'Descripción')), v: e.x, on: (x) => row('entries', i, { x }), area: 2 })}<label>{L(T('Bağlantı (istersen)', 'Link (optional)', 'Enlace (opcional)'))}<input value={e.url} inputMode="url" onChange={(ev) => row('entries', i, { url: ev.target.value })} /></label>{X({ on: () => drop('entries', i), what: L(T('Bilgiyi sil', 'Remove detail', 'Quitar dato')) })}</div>)}
        <button type="button" className="ghost" onClick={() => put('entries', [...d.entries, { t: full(), s: full(), x: full(), url: '' }])}>{L(T('Bilgi ekle', 'Add detail', 'Añadir dato'))}</button>

        <h3>{L(T('Bağlantılar', 'Links', 'Enlaces'))}</h3>
        {d.links.map((l, i) => <div className="mbrow" key={i}>{F({ label: L(T('Düğmede yazan', 'Button text', 'Texto del botón')), v: l.label, on: (label) => row('links', i, { label }) })}<label>{L(T('Adres', 'Address', 'Dirección'))}<input value={l.url} inputMode="url" placeholder="https://" onChange={(e) => row('links', i, { url: e.target.value })} /></label>{X({ on: () => drop('links', i), what: L(T('Bağlantıyı sil', 'Remove link', 'Quitar enlace')) })}</div>)}
        <button type="button" className="ghost" onClick={() => put('links', [...d.links, { label: full(), url: '' }])}>{L(T('Bağlantı ekle', 'Add link', 'Añadir enlace'))}</button>

        {touched && <div className="danger"><button type="button" className="ghost" onClick={remove}>{sure ? L(T('Evet, görselleriyle birlikte sil', 'Yes, delete it with its pictures', 'Sí, borrar con sus imágenes')) : base ? L(T('Eklediklerimin hepsini sil', 'Delete everything I added', 'Borrar todo lo añadido')) : L(T('Bu eşyayı sil', 'Delete this item', 'Borrar este objeto'))}</button>{sure && <button type="button" className="ghost" onClick={() => setSure(false)}>{L(T('Vazgeç', 'Cancel', 'Cancelar'))}</button>}</div>}
      </div>
      <footer><p role="status">{state || (note && L(note))}</p>{!isNew && <button type="button" className="ghost" onClick={() => (dirty.current ? setNote(T('Önce kaydet, sonra bak.', 'Save first, then look.', 'Guarda primero.')) : onShow(id))}>{L(T('Portfolyoda gör', 'View in portfolio', 'Ver en el portafolio'))}</button>}<button disabled={!!state}>{L(T('Kaydet', 'Save', 'Guardar'))}</button></footer>
    </form>
  );
}
