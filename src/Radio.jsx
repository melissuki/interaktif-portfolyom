// Melis'in radyosu: Spotify'da o an çalan şarkı. Haberi Melis'in Mac'i gönderir (server/radio.js). Yayın yoksa radyo hiç görünmez.
import { useEffect, useState } from 'react';
import { useL } from './lib.js';
const T = (tr, en, es) => ({ tr, en, es });
export async function radioApi(act, post) {
  let r, d = null; try { r = await fetch(`./api/radio${act ? `?do=${act}` : ''}`, post ? { method: 'POST', headers: { 'content-type': 'application/json', 'x-lokum': '1' }, body: '{}' } : undefined); d = await r.json(); } catch { /* d boş kalır */ }
  if (!d || !r.ok) throw { code: d?.error || 'server' };
  return d;
}
// Sayfa açıkken 10 saniyede bir, şarkı biterken de hemen sorar. Radyo kapalıysa 5 dakikada bir.
export function useRadio() {
  const [s, setS] = useState(null);
  useEffect(() => {
    let t, dead = false;
    const load = async () => {
      clearTimeout(t); if (document.hidden) return;
      let d = null; try { d = await radioApi(); } catch { /* bir sonrakinde yeniden dener */ }
      if (dead) return; if (d) setS(d.on ? d : null);
      const end = d?.now ? d.now.at + d.now.left - Date.now() + 1500 : Infinity;
      clearTimeout(t); t = setTimeout(load, !d ? 60000 : !d.on ? 300000 : end > 1500 ? Math.min(10000, end) : 10000);
    };
    load(); document.addEventListener('visibilitychange', load); addEventListener('lokum-radyo', load);
    return () => { dead = true; clearTimeout(t); document.removeEventListener('visibilitychange', load); removeEventListener('lokum-radyo', load); };
  }, []);
  return s;
}
export const Spotify = () => <svg className="spo" viewBox="0 0 24 24" role="img" aria-label="Spotify"><path fill="#1ed760" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0z" /><path fill="#000" d="M17.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" /></svg>;
const Box = () => (
  <svg className="rset" viewBox="0 0 170 128" aria-hidden="true">
    <ellipse cx="88" cy="121" rx="80" ry="7" fill="#3b1530" opacity=".25" /><path d="M118 26L156-8" stroke="#9b6f22" strokeWidth="4" strokeLinecap="round" /><circle cx="156" cy="-8" r="5" fill="#f3d58c" />
    <path d="M40 30Q40 8 62 8h36q22 0 22 22" fill="none" stroke="#7a5138" strokeWidth="8" /><rect x="26" y="112" width="16" height="9" rx="3" fill="#4a2338" /><rect x="124" y="112" width="16" height="9" rx="3" fill="#4a2338" />
    <rect x="8" y="26" width="154" height="90" rx="16" fill="#c8203f" /><path d="M146 26q16 0 16 16v58q0 16-16 16h-14V26z" fill="#8f1530" opacity=".55" /><path d="M16 40q0-8 10-8h100" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".45" />
    <circle className="cone" cx="54" cy="72" r="31" fill="#4a2338" /><g className="cone" fill="none" stroke="#e8b79a" strokeWidth="3"><circle cx="54" cy="72" r="24" /><circle cx="54" cy="72" r="15" /><circle cx="54" cy="72" r="6" fill="#e8b79a" /></g>
    <rect x="94" y="44" width="58" height="26" rx="5" fill="#fff3cf" /><path d="M100 62h46M104 62v-6M114 62v-9M124 62v-6M134 62v-9M144 62v-6" stroke="#4a2338" strokeWidth="2" /><path className="needle" d="M110 47v20" stroke="#c8203f" strokeWidth="3" />
    <circle cx="106" cy="92" r="10" fill="#f3d58c" /><path d="M106 92l5-7" stroke="#7a5138" strokeWidth="3" strokeLinecap="round" /><circle cx="138" cy="92" r="10" fill="#f3d58c" /><path d="M138 92l-6-5" stroke="#7a5138" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
const Notes = () => [0, 1, 2].map((i) => <i key={i} aria-hidden="true">{i % 2 ? '♫' : '♪'}</i>);
const useSong = (radio) => {
  const L = useL(), on = radio.playing, s = on ? radio.now : radio.last, head = on ? L(T('Melis şu an dinliyor', 'Melis is listening to', 'Melis está escuchando')) : L(T('Melis en son dinledi', 'Melis last listened to', 'Lo último que escuchó Melis'));
  return s && { s, on, head, link: { href: s.url, target: '_blank', rel: 'noreferrer', title: `${s.title}, ${s.by}`, 'aria-label': `${head}: ${s.title}, ${s.by}. ${L(T('Spotify’da aç', 'Open in Spotify', 'Abrir en Spotify'))}` } };
};
const Card = ({ s, head }) => <>{s.cover && <img key={s.cover} src={s.cover} alt="" width="76" height="76" />}<span className="rtxt"><small>{head}</small><b>{s.title}</b><span>{s.by}</span></span><Spotify /></>;
// Bilgisayarda radyo masanın üstünde durur, şarkı saatin yanında yazar.
export function RadioBox({ radio, x }) { return <div className={`radio ${radio.playing ? 'on' : ''}`} style={{ left: x }} aria-hidden="true"><span className="rbox"><Box />{radio.playing && <Notes />}</span></div>; }
export function RadioCard({ radio }) { const r = useSong(radio); return r && <a className="rcard" {...r.link}><Card {...r} /></a>; }
// Telefonda radyo ve şarkı birlikte durur.
export default function Radio({ radio }) {
  const r = useSong(radio); if (!r) return null;
  return <a className={`radio tradio ${r.on ? 'on' : ''}`} {...r.link}><span className="rbox"><Box />{r.on && <Notes />}</span><span className="rcard"><Card {...r} /></span></a>;
}
