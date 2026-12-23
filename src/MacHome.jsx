// Melis'in bilgisayarındaki iki kişisel pencere: Durumum ve Günlük.
import { radioApi } from './Radio.jsx';
import { useEffect, useRef, useState } from 'react';
import { useL } from './lib.js';
import { full } from './content.js';
import { notesApi } from './notesApi.js';
import { places, placeName, HOME_NAME } from './Diary.jsx';
import { play } from './sound.js';
const T = (tr, en, es) => ({ tr, en, es });
const film = (n) => /\.(mp4|mov|m4v)$/i.test(n);
export const loading = (f, i, n) => (film(f.name) ? T(`Video hazırlanıyor ${i + 1}/${n}. Uzunsa bir iki dakika sürebilir.`, `Preparing video ${i + 1}/${n}. Long ones can take a minute or two.`, `Preparando vídeo ${i + 1}/${n}. Si es largo puede tardar un poco.`) : T(`Yükleniyor ${i + 1}/${n}`, `Uploading ${i + 1}/${n}`, `Subiendo ${i + 1}/${n}`));
export const Thumb = ({ p, src }) => <span className="thumb">{film(p.src) && !p.poster ? <video src={`${src(p.src)}#t=0.1`} muted preload="metadata" /> : <img src={src(p.poster || p.src)} alt="" />}{film(p.src) && <i>▶</i>}</span>;
const Head = ({ title, onClose, children }) => { const L = useL(); return <header><button type="button" className="red" onClick={onClose} aria-label={L(T('Pencereyi kapat', 'Close window', 'Cerrar ventana'))} /><b>{title}</b>{children}</header>; };
export const StateIcon = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></svg>;
export const DiaryIcon = () => <svg viewBox="0 0 24 24"><path d="M6 3h12v18H6zM9.5 3v18M12.5 8h3M12.5 11.5h3" /></svg>;

export const RadioIcon = () => <svg viewBox="0 0 24 24"><path d="M3 9h18v11H3zM7 9l9-5M15 13h3M15 16h3" /><circle cx="8.5" cy="14.5" r="2.8" /></svg>;
const BACK = {
  tamam: T('Radyo bağlandı. Spotify’da bir şarkı aç, birkaç saniye içinde odada görünür.', 'The radio is connected. Play a song on Spotify and it shows up within seconds.', 'La radio está conectada. Pon una canción en Spotify y aparecerá en segundos.'),
  vazgecti: T('Spotify izni verilmedi, radyo bağlanmadı.', 'Spotify access was not granted, so the radio is not connected.', 'No se dio permiso en Spotify; la radio no está conectada.'),
  hata: T('Bağlantı tamamlanamadı. Yeniden dene.', 'The connection did not finish. Try again.', 'La conexión no se completó. Inténtalo de nuevo.'),
};
export function RadioWin({ back, fail, onClose }) {
  const L = useL(), [s, setS] = useState(null), [msg, setMsg] = useState(BACK[back] ? L(BACK[back]) : ''), [wait, setWait] = useState(false);
  const load = () => radioApi('durum').then(setS).catch((e) => (e.code === 'login' ? fail(e) : setS({ closed: true })));
  useEffect(() => { load(); }, []);
  const go = async (act) => {
    setWait(true); setMsg('');
    try { const r = await radioApi(act, true); if (r.url) { location.href = r.url; return; } dispatchEvent(new Event('lokum-radyo')); play('pop'); setMsg(L(T('Radyo kaldırıldı, dinlediklerin artık görünmüyor.', 'The radio is gone; your music is no longer shown.', 'La radio se quitó; tu música ya no se ve.'))); await load(); }
    catch (e) { if (e.code === 'login') fail(e); else setMsg(e.code === 'host' ? L(T(`Bunu ${e.site} adresinden yap.`, `Do this from ${e.site}.`, `Hazlo desde ${e.site}.`)) : L(BACK.hata)); }
    setWait(false);
  };
  const until = s?.until && new Date(s.until).toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <form className="mbwin" onSubmit={(e) => { e.preventDefault(); go('bagla'); }}><Head title={L(T('Radyo', 'Radio', 'Radio'))} onClose={onClose} />
      <div className="mbbody">{!s ? <p>…</p> : s.closed ? <p>{L(T('Radyo yalnızca canlı siteden bağlanır. Melis’in bilgisayarını orada aç.', 'The radio is connected from the live site. Open Melis’s computer there.', 'La radio se conecta desde el sitio publicado. Abre allí el ordenador de Melis.'))}</p> : !s.ready ? <p>{L(T('Spotify uygulama kimliği henüz ayarlanmadı. Adımlar README’de.', 'The Spotify client ID is not set yet. See the README.', 'Falta el ID de cliente de Spotify. Mira el README.'))}</p> : <>
        <p className="hint" role="status">{s.expired ? L(T('Spotify izninin süresi doldu. Yeniden bağla.', 'Spotify access has expired. Connect again.', 'El permiso de Spotify caducó. Conéctala otra vez.')) : s.connected ? L(T(`Radyo bağlı. İzin yaklaşık ${until} tarihinde dolar, o zaman yeniden bağlarsın.`, `The radio is connected. Access runs out around ${until}; connect again then.`, `La radio está conectada. El permiso caduca hacia el ${until}; entonces conéctala de nuevo.`)) : L(T('Radyo bağlı değil, odada görünmüyor.', 'The radio is not connected and not shown in the room.', 'La radio no está conectada ni se ve en la habitación.'))}</p>
        <p>{L(T('Ziyaretçiler o an çalan şarkının adını, sanatçısını ve kapağını görür. Çalmıyorsa son şarkın görünür. Site hesabında hiçbir şeyi değiştiremez.', 'Visitors see the title, artist and cover of the current song, or your last one. The site cannot change anything in your account.', 'Se ve el título, artista y portada de la canción actual, o la última. El sitio no puede cambiar nada en tu cuenta.'))}</p>
        <p>{L(T('Bir şarkıyı göstermek istemiyorsan Spotify’da gizli oturum aç ya da radyoyu buradan kaldır.', 'To keep a song to yourself, start a private session in Spotify or remove the radio here.', 'Para no mostrar una canción, usa una sesión privada en Spotify o quita la radio aquí.'))}</p></>}
      </div>
      <footer><p role="status">{msg}</p>{s?.connected && <button type="button" className="ghost" disabled={wait} onClick={() => go('kopar')}>{L(T('Radyoyu kaldır', 'Remove the radio', 'Quitar la radio'))}</button>}{s?.ready && <button disabled={wait}>{s.connected ? L(T('İzni yenile', 'Renew access', 'Renovar permiso')) : L(T('Spotify’a bağla', 'Connect Spotify', 'Conectar Spotify'))}</button>}</footer>
    </form>
  );
}

const MODES = [
  ['home', T('Masa başındayım', 'At my desk', 'En mi mesa'), T('Ziyaretçi seni şu an çalışırken görür.', 'Visitors see you working right now.', 'Los visitantes te ven trabajando.')],
  ['out', T('Dışarıdayım', 'Out', 'Fuera'), T('Sandalye boş, notun bilgisayarın üstünde.', 'Empty chair, your note on the laptop.', 'Silla vacía y tu nota en el portátil.')],
  ['sleep', T('Uyuyorum', 'Asleep', 'Durmiendo'), T('Lokum’a sessiz olması söylenir.', 'Lokum is told to be quiet.', 'Se le pide silencio a Lokum.')],
  ['auto', T('Saate göre', 'By the clock', 'Según la hora'), T('Gerçek durumun değil, günlük düzenin görünür.', 'Shows your usual routine, not your real status.', 'Muestra tu rutina, no tu estado real.')],
];
export function StatusWin({ fail, onClose }) {
  const L = useL(), [s, setS] = useState(null), [closed, setClosed] = useState(false), [mode, setMode] = useState('auto'), [note, setNote] = useState(''), [hours, setHours] = useState(2), [msg, setMsg] = useState(''), [wait, setWait] = useState(false);
  const load = () => notesApi('durum').then(({ state, open }) => { setClosed(!open); setS(state); setMode(state.mode); setNote(state.note || ''); }).catch(() => setClosed(true));
  useEffect(() => { load(); }, []);
  const save = async (e) => { e.preventDefault(); setWait(true); setMsg(''); try { const r = await notesApi('durum', { mode, note, hours }); setS(r.state); dispatchEvent(new Event('lokum-durum')); play('pop'); setMsg(L(T('Kaydedildi. Ziyaretçiler en geç bir dakika içinde görür.', 'Saved. Visitors see it within a minute.', 'Guardado. Los visitantes lo ven en un minuto.'))); } catch (x) { fail({ code: x.code === 'login' ? 'login' : 'server' }); } setWait(false); };
  const over = s?.mode === 'home' && s.until < Date.now(), until = s?.mode === 'home' && new Date(s.until).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <form className="mbwin" onSubmit={save}><Head title={L(T('Durumum', 'My status', 'Mi estado'))} onClose={onClose} />
      <div className="mbbody">{closed ? <p>{L(T('Durum bu adreste kaydedilemiyor. Canlı sitede not kutusuyla aynı veritabanını kullanır; adımlar README’de.', 'Status cannot be saved here. It uses the same database as the note box; see the README.', 'El estado no se puede guardar aquí. Usa la misma base de datos que el buzón; mira el README.'))}</p> : !s ? <p>…</p> : <>
        <p className="hint" role="status">{over ? L(T('Masa başı süren doldu, ziyaretçiler seni artık çalışıyor görmüyor.', 'Your desk time ran out; visitors no longer see you working.', 'Tu tiempo en la mesa terminó; ya no apareces trabajando.')) : s.mode === 'home' ? L(T(`Şu an masa başında görünüyorsun. Bitiş saati: ${until}.`, `You appear at your desk until ${until}.`, `Apareces en tu mesa hasta las ${until}.`)) : L(T(`Şu anki durumun: ${MODES.find((m) => m[0] === s.mode)[1].tr}`, `Current status: ${MODES.find((m) => m[0] === s.mode)[1].en}`, `Estado actual: ${MODES.find((m) => m[0] === s.mode)[1].es}`))}</p>
        <fieldset className="modes"><legend>{L(T('Şu an neredesin?', 'Where are you right now?', '¿Dónde estás ahora?'))}</legend>{MODES.map(([k, n, d]) => <label key={k}><input type="radio" name="mode" value={k} checked={mode === k} onChange={() => { setMode(k); setMsg(''); }} /><span><b>{L(n)}</b>{L(d)}</span></label>)}</fieldset>
        {mode === 'home' && <label>{L(T('Ne kadar çalışacaksın? Süre dolunca masadan kalkmış görünürsün.', 'How long will you work? After that you appear to have left.', '¿Cuánto trabajarás? Después aparecerás fuera de la mesa.'))}<select value={hours} onChange={(e) => setHours(+e.target.value)}>{[1, 2, 4, 8].map((h) => <option key={h} value={h}>{L(T(`${h} saat`, `${h} h`, `${h} h`))}</option>)}</select></label>}
        {mode !== 'auto' && <label>{mode === 'home' ? L(T('Ne üzerinde çalışıyorsun? (istersen)', 'What are you working on? (optional)', '¿En qué trabajas? (opcional)')) : L(T('Bilgisayarın üstündeki not', 'Note on the laptop', 'Nota en el portátil'))}<input value={note} maxLength="60" onChange={(e) => setNote(e.target.value)} placeholder={mode === 'home' ? L(T('Şemsettin’i eğitiyorum', 'Training Şemsettin', 'Entrenando a Şemsettin')) : L(T('Markete indim, geliyorum. Lokum, uslu dur.', 'At the shop, back soon. Lokum, be good.', 'En la tienda, ya vuelvo. Lokum, pórtate bien.'))} /></label>}</>}
      </div>
      <footer><p role="status">{msg}</p>{!closed && <button disabled={wait || !s}>{L(T('Durumu değiştir', 'Update status', 'Cambiar estado'))}</button>}</footer>
    </form>
  );
}

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
export function DiaryWin({ data, dirty, save, post, upload, src, fail, live, guard, onClose, onSee }) {
  const L = useL(), [d, setD] = useState(null), [msg, setMsg] = useState(''), [lang, setLang] = useState('tr'), [sure, setSure] = useState(false), pick = useRef(), posts = [...(data.posts || [])].sort((a, b) => b.at.localeCompare(a.at));
  const set = (v) => { dirty.current = true; setMsg(''); setD((o) => ({ ...o, ...v })); };
  const open = (p) => { setMsg(''); setSure(false); setD(p ? { ...p, to: p.to || '', title: full(p.title), text: full(p.text), photos: (p.photos || []).map((x) => ({ src: x.src, poster: x.poster, cap: full(x.cap) })) } : { id: '', at: today(), to: '', title: full(), text: full(), photos: [] }); };
  const back = () => guard(() => { dirty.current = false; setD(null); setMsg(''); });
  const add = async (files) => { files = [...files]; for (const [i, f] of files.entries()) { setMsg(L(loading(f, i, files.length))); try { const s = await upload(f); dirty.current = true; setD((o) => ({ ...o, photos: [...o.photos, { ...s, cap: full() }] })); } catch (e) { fail(e); break; } } setMsg(''); };
  const commit = async (list, op) => { setMsg(L(T('Kaydediliyor', 'Saving', 'Guardando'))); try { await (post ? post(op) : save({ ...structuredClone(data), posts: list })); play('pop'); setD(null); setMsg(L(post ? T('Yayında. Ziyaretçiler sayfayı yenileyince görür.', 'Published. Visitors see it when they reload.', 'Publicado. Los visitantes lo ven al recargar.') : live ? T('Kaydedildi. Canlı sitede bir iki dakika içinde görünür.', 'Saved. Live in a minute or two.', 'Guardado. Visible en un par de minutos.') : T('Kaydedildi. Günlüğünde görünüyor.', 'Saved. It is in your diary.', 'Guardado. Ya está en tu diario.'))); } catch (e) { setMsg(''); fail(e); } };
  const has = (o) => Object.values(o).some((x) => x.trim());
  const submit = (e) => { e.preventDefault(); if (!has(d.text) && !d.photos.length) return setMsg(L(T('Bir şeyler yaz ya da fotoğraf, video ekle.', 'Write something or add a photo or video.', 'Escribe algo o añade una foto o un vídeo.'))); const p = { ...d, id: d.id || `g-${Date.now().toString(36)}` }; commit([...(data.posts || []).filter((x) => x.id !== p.id), p], { post: p }); };
  const F = (label, k, area) => { const p = { value: d[k][lang], lang, placeholder: d[k].tr || d[k].en, onChange: (e) => set({ [k]: { ...d[k], [lang]: e.target.value } }) }; return <label>{label}{area ? <textarea rows="8" {...p} /> : <input {...p} />}</label>; };
  if (!d) return (
    <div className="mbwin"><Head title={L(T('Günlük', 'Diary', 'Diario'))} onClose={onClose} />
      <div className="mbbody"><button type="button" className="newpost" onClick={() => open()}>{L(T('Yeni paylaşım yaz', 'Write a new post', 'Escribir una entrada'))}</button>
        {posts.length === 0 && <p>{L(T('Henüz paylaşım yok. Yazdıkların masadaki çekmecede ve bağladığın kartın sayfasında görünür.', 'No posts yet. They show in the desk drawer and on the page of the card you link.', 'Aún no hay entradas. Aparecen en el cajón y en la página de la tarjeta que elijas.'))}</p>}
        <ul className="plist">{posts.map((p) => <li key={p.id}><button type="button" onClick={() => open(p)}><b>{p.title ? L(p.title) : p.text ? L(p.text).slice(0, 60) : L(T('Görüntü', 'Picture', 'Imagen'))}</b><span>{p.at.split('-').reverse().join('.')}, {L(placeName(p.to))}</span></button></li>)}</ul></div>
      <footer><p role="status">{msg}</p>{posts.length > 0 && <button type="button" className="ghost" onClick={onSee}>{L(T('Günlükte gör', 'See it in the diary', 'Ver en el diario'))}</button>}</footer></div>);
  const [jobs, ...others] = places();
  return (
    <form className="mbwin" onSubmit={submit}><Head title={d.id ? L(T('Paylaşımı düzenle', 'Edit post', 'Editar entrada')) : L(T('Yeni paylaşım', 'New post', 'Nueva entrada'))} onClose={back}><div role="group" aria-label={L(T('Yazdığın dil', 'Editing language', 'Idioma'))}>{['tr', 'en', 'es'].map((k) => <button type="button" key={k} aria-pressed={lang === k} onClick={() => setLang(k)}>{k.toUpperCase()}</button>)}</div></Head>
      <div className="mbbody">
        <fieldset className="jobpick"><legend>{L(T('Hangi deneyiminle ilgili? (istersen)', 'Which experience is it about? (optional)', '¿Sobre qué experiencia es? (opcional)'))}</legend>
          <div>{[...jobs.items, { id: '', name: T('Hiçbiri, kişisel', 'None, personal', 'Ninguna, personal') }].map((p) => <button type="button" key={p.id} aria-pressed={d.to === p.id} onClick={() => set({ to: p.id })}><b>{L(p.name)}</b>{p.role && <span>{L(p.role)}</span>}</button>)}</div>
          <p>{d.to ? <>{L(T('Günlüğünde ve şu sayfada görünecek: ', 'It will show in your diary and on this page: ', 'Aparecerá en tu diario y en esta página: '))}<b>{L(placeName(d.to))}</b></> : L(T('Yalnızca günlüğünde görünecek.', 'It will show only in your diary.', 'Aparecerá solo en tu diario.'))}</p></fieldset>
        <div className="two"><label>{L(T('Ya da bir proje, Erasmus+ şehri', 'Or a project, an Erasmus+ city', 'O un proyecto, una ciudad Erasmus+'))}<select value={jobs.items.some((p) => p.id === d.to) ? '' : d.to} onChange={(e) => set({ to: e.target.value })}><option value="">{L(T('Seçilmedi', 'Not selected', 'Sin elegir'))}</option>{others.map((g, k) => <optgroup key={k} label={L(g.name)}>{g.items.map((p) => <option key={p.id} value={p.id}>{L(p.name)}</option>)}</optgroup>)}</select></label>
          <label>{L(T('Tarih', 'Date', 'Fecha'))}<input type="date" required value={d.at} onChange={(e) => set({ at: e.target.value })} /></label></div>
        {F(L(T('Başlık (istersen)', 'Title (optional)', 'Título (opcional)')), 'title')}
        {F(L(T('Bu hafta ne oldu?', 'What happened this week?', '¿Qué pasó esta semana?')), 'text', true)}
        {post ? <p className="hint">{L(T('Fotoğraflı ya da videolu yazıları kendi bilgisayarındaki siteden ekle.', 'Add posts with photos or videos from the site on your own computer.', 'Añade las entradas con fotos o vídeos desde el sitio en tu ordenador.'))}</p> : <button type="button" className="dropz" onClick={() => pick.current.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); add(e.dataTransfer.files); }}>{L(T('Fotoğraf ya da video seç, istersen buraya sürükle', 'Choose photos or videos, or drop them here', 'Elige fotos o vídeos, o suéltalos aquí'))}</button>}
        <input ref={pick} type="file" accept="image/*,video/mp4,video/quicktime,.mov,.m4v" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
        {d.photos.map((p, i) => <div className="mbrow pic" key={p.src}><Thumb p={p} src={src} /><label>{L(T('Açıklama', 'Caption', 'Descripción'))}<input value={p.cap[lang]} onChange={(e) => set({ photos: d.photos.map((x, n) => (n === i ? { ...x, cap: { ...x.cap, [lang]: e.target.value } } : x)) })} /></label><button type="button" className="ghost" onClick={() => set({ photos: d.photos.filter((_, n) => n !== i) })}>{L(T('Sil', 'Remove', 'Quitar'))}</button></div>)}
        {d.id && <div className="danger"><button type="button" className="ghost" onClick={() => (sure ? commit(data.posts.filter((x) => x.id !== d.id), { del: d.id }) : setSure(true))}>{sure ? L(T('Evet, bu paylaşımı sil', 'Yes, delete this post', 'Sí, borrar esta entrada')) : L(T('Bu paylaşımı sil', 'Delete this post', 'Borrar esta entrada'))}</button></div>}
      </div>
      <footer><p role="status">{msg}</p><button type="button" className="ghost" onClick={back}>{L(T('Vazgeç', 'Cancel', 'Cancelar'))}</button><button>{L(T('Paylaş', 'Publish', 'Publicar'))}</button></footer>
    </form>
  );
}
