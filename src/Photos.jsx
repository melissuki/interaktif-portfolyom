import { useEffect, useRef, useState } from 'react';
import { duck } from './sound.js';
import { useL } from './lib.js';
// Fotoğraf şeridi; dokununca büyür.
const film = (s) => /\.(mp4|webm|mov)$/i.test(s);
export function Photos({ photos, big, wide }) {
  const L = useL(), dlg = useRef(), [i, setI] = useState(0), [shown, setShown] = useState(false), p = photos[Math.min(i, photos.length - 1)], cap = (x) => (x.cap ? L(x.cap) : '');
  const playing = shown && film(p.src);
  useEffect(() => { if (!playing) return; duck(true); return () => duck(false); }, [playing]);
  const step = (d) => setI((x) => (x + d + photos.length) % photos.length);
  return (
    <>
      <ul className={`photos ${big ? 'big' : ''} ${wide ? 'wide' : ''}`}>{photos.map((x, k) => <li key={x.src}><button onClick={() => { setI(k); setShown(true); dlg.current.showModal(); }}>{film(x.src) ? <span className="film">{x.poster ? <img src={`./${x.poster}`} alt={cap(x) || L({ tr: `Video ${k + 1}`, en: `Video ${k + 1}`, es: `Vídeo ${k + 1}` })} /> : <video src={`./${x.src}#t=0.1`} muted playsInline preload="metadata" aria-label={cap(x) || L({ tr: `Video ${k + 1}`, en: `Video ${k + 1}`, es: `Vídeo ${k + 1}` })} />}<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#1a0810cc" /><path d="M24 18l20 12-20 12z" fill="#fff" /></svg></span> : <img src={`./${x.src}`} alt={cap(x) || L({ tr: `Fotoğraf ${k + 1}`, en: `Photo ${k + 1}`, es: `Foto ${k + 1}` })} loading="lazy" />}{cap(x) && <span>{cap(x)}</span>}</button></li>)}</ul>
      <dialog className="light" ref={dlg} onClose={() => setShown(false)} onClick={(e) => e.target === dlg.current && dlg.current.close()} onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {film(p.src) ? shown && <video key={p.src} src={`./${p.src}`} poster={p.poster && `./${p.poster}`} controls autoPlay playsInline /> : <img src={`./${p.src}`} alt={cap(p)} />}<div><p>{cap(p)}</p>{photos.length > 1 && <button onClick={() => step(1)}>{L({ tr: 'Sonraki', en: 'Next', es: 'Siguiente' })}</button>}<button onClick={() => dlg.current.close()}>{L({ tr: 'Kapat', en: 'Close' })}</button></div>
      </dialog>
    </>
  );
}
