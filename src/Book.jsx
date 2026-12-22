// Sayfaları kıvrılarak çevrilen defter. Çevrilen yaprak dikey dilimlere bölünür;
// her dilim bir öncekine bağlı döndüğü için kâğıt gerçekten bükülür.
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { gsap, RM, useL } from './lib.js';
import { play } from './sound.js';
const T = (tr, en, es) => ({ tr, en, es }), N = 9;
const fit = () => { const one = innerWidth < 860; return { one, w: Math.floor(one ? Math.min(innerWidth - 34, 460) : Math.min((innerWidth - 90) / 2, 470)), h: Math.floor(Math.max(340, Math.min(innerHeight - (one ? 190 : 170), 660))) }; };

function Strip({ i, w, h, front, back, tops }) {
  const s = w / N, wide = s + (i < N - 1 ? 0.7 : 0);
  return (
    <div className="strip" style={{ left: i ? s : 0, width: s, height: h }}>
      <div className="pface" style={{ width: wide }}><div style={{ width: w, height: h, marginLeft: -i * s }}><div className="bpage r"><div className="bin" style={{ marginTop: -tops[0] }}>{front}</div></div></div><i /></div>
      <div className="pface rear" style={{ width: wide }}><div style={{ width: w, height: h, marginLeft: -(w - (i + 1) * s) }}><div className="bpage l"><div className="bin" style={{ marginTop: -tops[1] }}>{back}</div></div></div><i /></div>
      {i < N - 1 && <Strip {...{ i: i + 1, w, h, front, back, tops }} />}
    </div>
  );
}

// pages: [{ key, label, node }]
export function Book({ ref, pages, onAt }) {
  const L = useL(), box = useRef(), leaf = useRef(), tw = useRef(), swipe = useRef(null), [size, setSize] = useState(fit), [at, setAt] = useState(0), [turn, setTurn] = useState(null);
  const { one, w, h } = size, step = one ? 1 : 2, last = Math.floor((pages.length - 1) / step) * step, cur = Math.min(at - (at % step), last), node = (i) => pages[i]?.node;
  useEffect(() => { const f = () => { tw.current?.progress(1); setSize(fit()); }; addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  const top = (side) => box.current.querySelector(`.bpage.${side}`)?.scrollTop || 0;
  const go = (to) => {
    to = gsap.utils.clamp(0, last, to - (to % step)); if (turn || to === cur) return;
    play('page'); onAt?.(to); if (RM) return setAt(to);
    const fwd = to > cur; setTurn({ from: cur, to, fwd, tops: fwd ? [top('r'), 0] : [0, one ? 0 : top('l')] });
  };
  useImperativeHandle(ref, () => ({ go, next: () => go(cur + step), prev: () => go(cur - step) }));
  useLayoutEffect(() => {
    if (!turn) return;
    const st = [...leaf.current.querySelectorAll('.strip')], sh = [...leaf.current.querySelectorAll('.pface>i')], cast = box.current.querySelector('.cast'), o = { t: 0 };
    const draw = () => {
      const { t } = o, e = turn.fwd ? t : 1 - t, bend = Math.sin(Math.PI * t) * (turn.fwd ? 1 : -1);
      let a = -180 * e; gsap.set(st[0], { rotationY: a, rotationX: 0 });
      st.forEach((s, i) => { if (i) { const r = bend * 13 * Math.sin((Math.PI * (i + 1)) / (N + 2)); a += r; gsap.set(s, { rotationY: r }); } const lit = Math.abs(Math.sin((a * Math.PI) / 180)); sh[i * 2].style.opacity = lit * 0.34; sh[i * 2 + 1].style.opacity = lit * 0.22; });
      cast.style.opacity = Math.sin(Math.PI * t) * 0.5;
    };
    // sh sırası: her dilimin ön ve arka gölgesi
    draw(); tw.current = gsap.to(o, { t: 1, duration: one ? 0.85 : 1.05, ease: 'power2.inOut', onUpdate: draw, onComplete: () => { tw.current = null; setAt(turn.to); setTurn(null); } });
    return () => { tw.current?.kill(); tw.current = null; };
  }, [turn]);
  useLayoutEffect(() => { if (!turn) box.current.querySelectorAll('.bstill .bpage').forEach((p) => { p.scrollTop = 0; }); }, [cur, turn]);

  // Yaprak dönerken altta kalan iki sayfa: ileri giderken sağda yeni sayfa, geri giderken solda yeni sayfa.
  const lo = turn ? Math.min(turn.from, turn.to) : cur, hi = turn ? Math.max(turn.from, turn.to) : cur;
  const left = one ? null : lo, right = one ? hi : hi + 1;
  const side = (i, k) => <div className={`bpage ${k}`} key={`${k}${pages[i]?.key ?? 'bos'}`} tabIndex={pages[i] ? 0 : -1} aria-hidden={!pages[i] || undefined} role="group" aria-label={pages[i] && L(pages[i].label)}><div className="bin">{node(i)}</div></div>;
  const face = turn && (one ? { front: node(lo), back: null } : { front: node(lo + 1), back: node(hi) });
  return (
    <div className="book" ref={box} style={{ '--w': `${w}px`, '--h': `${h}px` }} data-one={one || undefined}
      onPointerDown={(e) => { swipe.current = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY]; }} onPointerUp={(e) => { const s = swipe.current; swipe.current = null; if (!s) return; const x = e.clientX - s[0], y = e.clientY - s[1]; if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.6) go(cur + (x < 0 ? step : -step)); }} onPointerCancel={() => { swipe.current = null; }}>
      <div className="bcover" aria-hidden="true" /><div className="bstill" inert={!!turn}>{!one && side(left, 'l')}{side(right, 'r')}<div className="cast" aria-hidden="true" /></div>
      {turn && <div className="bleaf" ref={leaf} aria-hidden="true" inert><Strip i={0} w={w} h={h} tops={turn.tops} {...face} /></div>}
      <nav className="bnav" aria-label={L(T('Defter sayfaları', 'Diary pages', 'Páginas del diario'))}><button onClick={() => go(cur - step)} aria-disabled={cur === 0}>{L(T('Önceki sayfa', 'Previous page', 'Página anterior'))}</button><span role="status">{one || !pages[cur + 1] ? cur + 1 : `${cur + 1}–${cur + 2}`} / {pages.length}</span><button onClick={() => go(cur + step)} aria-disabled={cur >= last}>{L(T('Sonraki sayfa', 'Next page', 'Página siguiente'))}</button></nav>
    </div>
  );
}
