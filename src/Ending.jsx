import { useEffect, useRef } from 'react';
import { gsap, useGSAP, SplitText, RM, useL } from './lib.js';
import { ME } from './data.js';
import { CatFace } from './art.jsx';
import { play } from './sound.js';

export default function Ending({ onReport, onTidy }) {
  const L = useL(), root = useRef();
  useGSAP(() => {
    gsap.set('.iris', { attr: { r: 18 } });
    if (RM) return;
    const s = SplitText.create('h2', { type: 'words,chars' });
    gsap.timeline().from('.beam', { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9, ease: 'power3.inOut' }).add(() => play('meow'))
      .from('.big', { yPercent: 110, duration: 0.8, ease: 'back.out(1.4)' }).from(s.chars, { opacity: 0, y: 40, stagger: 0.03, duration: 0.4, ease: 'back.out(2)' }, '-=.4').from('.end > div > :not(h2)', { opacity: 0, y: 20, stagger: 0.08, duration: 0.4 }, '-=.2');
    gsap.to('.lid', { y: 30, duration: 0.09, yoyo: true, repeat: -1, repeatDelay: 2.2 });
  }, { scope: root });
  useEffect(() => {
    root.current.querySelector('a').focus({ preventScroll: true });
    const p = root.current.querySelectorAll('.pupil'), m = (e) => { const r = root.current.querySelector('.big').getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height * 0.4, e.clientX - r.left - r.width / 2); p.forEach((x) => x.setAttribute('transform', `translate(${Math.cos(a) * 4} ${Math.sin(a) * 4})`)); };
    addEventListener('pointermove', m); return () => removeEventListener('pointermove', m);
  }, []);
  return (
    <section className="ending" ref={root} role="dialog" aria-modal="true" aria-label={L({ tr: 'Final', en: 'Ending' })}>
      <div className="beam" />
      <div className="end"><div>
        <h2>{L({ tr: 'Lokum yaptı.', en: 'Lokum did it.' })}</h2>
        <p className="lead">{L({ tr: 'Masada bir tek Şemsettin kaldı ama artık Melis’i tanıyorsun. Ona yazarsan sağlam bir fincan da önerebilirsin.', en: 'Only Şemsettin is left on the desk, but now you know Melis. Write to her, and maybe suggest a sturdier cup.' })}</p>
        <p className="links"><a className="solid" href={`mailto:${ME.email}`}>{L({ tr: 'Melis’e yaz', en: 'Write to Melis' })}</a><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a>{ME.linkedin && <a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}</p>
        <p className="links"><button onClick={onReport}>{L({ tr: 'Hasar raporunu gör', en: 'See the damage report' })}</button><button onClick={onTidy}>{L({ tr: 'Masayı topla', en: 'Tidy the desk' })}</button></p>
      </div></div>
      <svg className="big" viewBox="-110 -86 220 180" aria-hidden="true"><path d="M-70 100q0-60 70-60t70 60z" fill="#7d6d66" /><path d="M-46 50Q0 78 46 50l4 13Q0 92-50 63z" fill="#c8203f" /><CatFace id="big" /><circle cy="78" r="10" fill="#ffd166" /><path d="M-6 80h12M0 80v6" stroke="#8a5a10" strokeWidth="3" /></svg>
    </section>
  );
}
