import { useRef } from 'react';
import { gsap, useGSAP, RM } from './lib.js';

const G = ({ id, a, x2 = 0, y2 = 1 }) => <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{a.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>;
export const Apple = () => <svg className="apple" viewBox="0 0 24 28" aria-hidden="true"><path d="M16.5 0q.4 3.6-1.7 5.5-1.6 1.5-3.3 1.3Q11.2 4 13 2.1 14.5.5 16.5 0zM21.8 9.6q-3 1.9-2.9 5.1.1 3.9 3.7 5.3-.8 2.5-2.4 4.7-1.5 2.2-3.2 2.2-1 0-2.2-.6-1.1-.5-2.3-.5t-2.4.6q-1.2.5-2 .5-1.9 0-4-3.3Q1.6 19.7 1.6 15.6q0-3.8 2-6Q5.4 7.5 7.9 7.5q1.2 0 2.7.6 1.3.5 1.9.5t2-.6q1.6-.6 2.8-.5 3 .2 4.5 2.1z" fill="currentColor" /></svg>;

/* Melis, masanın arkasında. where: home (kod yazar), out / sleep (boş sandalye ve not) */
export function Melis({ where }) {
  const root = useRef();
  useGSAP(() => {
    if (where !== 'home' || RM) return;
    gsap.to('.mh1', { y: -4, duration: 0.14, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.mh2', { y: -4, duration: 0.18, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.06 });
    gsap.to('.mbody', { scaleY: 1.012, svgOrigin: '170 320', duration: 2.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.mhead', { rotation: 2, y: 1.5, svgOrigin: '170 160', duration: 2.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.timeline({ repeat: -1 }).to('.meye', { x: 2.4, duration: 1, ease: 'none' }).to('.meye', { x: -2.4, duration: 0.12 }).to('.meye', { x: 2.4, duration: 1, ease: 'none' }).to('.meye', { x: 0, duration: 0.12 }).to('.mlid', { opacity: 1, duration: 0.05, yoyo: true, repeat: 1, repeatDelay: 0.06 });
  }, { scope: root, dependencies: [where], revertOnUpdate: true });
  return (
    <svg ref={root} viewBox="0 0 340 320" className="melis">
      <defs>
        <G id="skin" a={[[0, '#fbdcc6'], [0.6, '#f6cbb0'], [1, '#edb798']]} /><G id="neck" a={[[0, '#d99f82'], [0.6, '#eebc9f'], [1, '#f3c8ad']]} />
        <G id="hair" a={[[0, '#3f2a25'], [0.5, '#30201d'], [1, '#241715']]} /><G id="hairL" x2={0.35} a={[[0, '#6a473b'], [0.4, '#4c3229'], [1, '#3a2520']]} />
        <G id="knit" a={[[0, '#8fd0e6'], [0.6, '#66b6d6'], [1, '#4797bb']]} /><G id="slvL" x2={1} y2={0.3} a={[[0, '#62b2d2'], [0.5, '#93d4e8'], [1, '#6cbbd9']]} /><G id="slvR" x2={1} y2={0.3} a={[[0, '#7ac4de'], [0.5, '#74bfdb'], [1, '#4a9abd']]} />
        <G id="iris" a={[[0, '#4d5a48'], [0.5, '#7f9476'], [1, '#b9c9a4']]} />
        <G id="chair" x2={1} y2={0} a={[[0, '#efe3dc'], [0.5, '#e2cfc8'], [1, '#b99f9b']]} /><radialGradient id="cheek"><stop offset="0" stopColor="#f08c8c" stopOpacity=".6" /><stop offset="1" stopColor="#f08c8c" stopOpacity="0" /></radialGradient>
        <radialGradient id="glow" cx=".5" cy="1" r=".9"><stop offset="0" stopColor="#bfe0ff" stopOpacity=".32" /><stop offset="1" stopColor="#bfe0ff" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="200" cy="215" rx="185" ry="190" opacity=".6" fill="url(#shade0)" />
      {/* ofis sandalyesi */}
      <path d="M160 270h20v50h-20z" fill="#8f7672" /><path d="M84 172q0-34 36-36 50-4 100 0 36 2 36 36l-8 104q-3 22-26 23-52 4-104 0-23-1-26-23z" fill="url(#chair)" />
      <path d="M98 176q0-24 26-26 46-3 92 0 26 2 26 26l-7 92q-2 16-18 17-47 3-94 0-16-1-18-17z" fill="#cdb4b0" /><g stroke="#b2958f" strokeWidth="1.5" opacity=".7">{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${101 + i * 0.7} ${166 + i * 11}h${138 - i * 1.4}`} />)}</g>
      {where === 'home' && (
        <g>
          {/* arkadaki saç */}
          <path d="M170 12c-54 0-80 38-80 88 0 32-3 52-12 76-9 24-6 48 8 64 14 14 38 12 52 2h64c14 10 38 12 52-2 14-16 17-40 8-64-9-24-12-44-12-76 0-50-26-88-80-88z" fill="url(#hair)" />
          <g className="mbody">
            <path d="M62 320q-4-84 30-110 22-15 52-24 26 18 52 0 30 9 52 24 34 26 30 110z" fill="url(#knit)" />
            <path d="M143 184q27 14 54 0l-5 46-22 90-22-90z" fill="#fff7ee" /><path d="M153 146h34v34q6 5 8 7-25 18-50 0 2-2 8-7z" fill="url(#neck)" /><path d="M153 152q17 18 34 0v14q-17 14-34 0z" fill="#c4866a" opacity=".35" /><path d="M144 186q26 20 52 0" fill="none" stroke="#fffdf9" strokeWidth="5" strokeLinecap="round" /><path d="M145 190q25 18 50 0" fill="none" stroke="#e3cfc0" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M144 185q-12 5-15 16 14 40 34 90M196 185q12 5 15 16-14 40-34 90" fill="none" stroke="#4797bb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* kollar bilgisayarın arkasına, klavyeye uzanır */}
          <g className="mh1"><path d="M94 206q-36 20-42 78-1 26 24 30 32 3 62-10l-6-32q-20 6-32 4 4-28 14-44z" fill="url(#slvL)" /><path d="M100 276q-12 0-20 7" stroke="#3a86a8" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity=".5" /></g>
          <g className="mh2"><path d="M246 206q36 20 42 78 1 26-24 30-32 3-62-10l6-32q20 6 32 4-4-28-14-44z" fill="url(#slvR)" /><path d="M240 276q12 0 20 7" stroke="#2f7596" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity=".5" /></g>
          <g className="mhead">
            <path d="M170 40c-37 0-56 25-56 60 0 23 8 38 22 50 11 9 23 14 34 14s23-5 34-14c14-12 22-27 22-50 0-35-19-60-56-60z" fill="url(#skin)" />
            <path d="M116 88q14-34 46-42 34 6 60 44-2-52-52-52-50 0-54 50z" fill="#c98767" opacity=".28" />
            <ellipse cx="134" cy="127" rx="16" ry="10.5" fill="url(#cheek)" /><ellipse cx="206" cy="127" rx="16" ry="10.5" fill="url(#cheek)" />
            <path d="M133 84q10-7 22-3.500M207 84q-10-7-22-3.5" stroke="#5a3a30" strokeWidth="4" strokeLinecap="round" fill="none" />
            {[147, 193].map((x, i) => (
              <g key={x}>
                <ellipse cx={x} cy="107" rx="12.5" ry="13.5" fill="#fffdfa" />
                <g className="meye"><ellipse cx={x} cy="107.5" rx="9.6" ry="11.2" fill="#39422f" /><ellipse cx={x} cy="108.3" rx="8.5" ry="10" fill="url(#iris)" /><ellipse cx={x} cy="107.5" rx="4.6" ry="5.8" fill="#1d1613" /><circle cx={x + 3.4} cy="102.6" r="3.3" fill="#fff" /><circle cx={x - 3.2} cy="112.6" r="1.7" fill="#fff" opacity=".9" /></g>
                <g className="mlid" opacity="0"><ellipse cx={x} cy="107" rx="14" ry="15" fill="#f8d2b9" /><path d={`M${x - 12} 109q12 8 24 0`} stroke="#33201b" strokeWidth="3.2" strokeLinecap="round" fill="none" /></g>
                <path className="mlash" d={i ? `M${x - 12} 101q9-11 21-3 4 3 7 1-1 5-5 5-10-10-23-3z` : `M${x + 12} 101q-9-11-21-3-4 3-7 1 1 5 5 5 10-10 23-3z`} fill="#33201b" />
              </g>
            ))}
            <path d="M167.5 125q2.5 2.2 5 0" stroke="#c47c61" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M157 137q13 3 26 0-3 11-13 11t-13-11z" fill="#c9525f" /><path d="M161 138q9 2 18 0l-1.5 3q-7.5 1.5-15 0z" fill="#fff" /><path d="M156 136.500q14 4 28 0" stroke="#9d3f4b" strokeWidth="2" strokeLinecap="round" fill="none" />
            <circle cx="192" cy="136" r="1.2" fill="#9a5d47" />
            <path d="M170 40c-37 0-56 25-56 60 0 23 8 38 22 50 11 9 23 14 34 14s23-5 34-14c14-12 22-27 22-50 0-35-19-60-56-60z" fill="url(#glow)" style={{ opacity: 'var(--stars)' }} />
            <circle cx="115" cy="133" r="4" fill="#fff" stroke="#d8dfe6" /><circle cx="225" cy="133" r="4" fill="#fff" stroke="#d8dfe6" />
            {/* yandan ayrılmış, dalgalı koyu saç */}
            <path d="M156 14c-46 4-68 40-66 88 1 32-4 52-12 76-7 24-2 46 10 60 5 4 10 0 15-5 6 7 15 5 19-3 6-6 3-12 0-18-3-26-16-42-13-74 3-34 22-66 51-88 6-12 4-26-4-36z" fill="url(#hairL)" />
            <path d="M154 15c62-12 98 32 96 87-1 32 4 52 12 76 7 24 2 46-10 60-5 4-10 0-15-5-6 7-15 5-19-3-6-6-3-12 0-18 3-26 16-42 13-74-4-36-32-68-73-86-8-12-10-26-4-37z" fill="url(#hairL)" />
            <path d="M103 78c5-24 18-40 36-48-13 14-23 28-28 49-2 5-7 4-8-1zM184 27c24 8 41 26 48 51-1 5-6 5-8 1-7-22-20-39-40-52z" fill="#b48873" opacity=".45" />
            <g fill="none" stroke="#2a1a16" strokeWidth="1.8" strokeLinecap="round" opacity=".4"><path d="M150 28q-38 22-46 74 0 40-12 76-6 22 4 42M160 27q62 14 74 74 2 42 14 78 6 22-4 42M104 150q4 28 10 48M236 150q-4 28-10 48" /></g>
          </g>
        </g>
      )}
    </svg>
  );
}

/* MacBook'un arkası, masa lambası ve defter */
export function Laptop({ where, note }) {
  return (
    <div className="laptop">
      <svg viewBox="0 0 200 132">
        <defs><G id="alu" x2={1} y2={1} a={[[0, '#eceef1'], [0.42, '#c9cdd3'], [0.55, '#dfe2e6'], [1, '#a4a9b1']]} /><G id="edge" a={[[0, '#d9dce1'], [1, '#7d828b']]} /></defs>
        <ellipse cx="100" cy="126" rx="104" ry="6" fill="#1d0a05" opacity=".35" />
        <path d="M22 2h156q10 0 10 10v106H12V12Q12 2 22 2z" fill="url(#alu)" /><path d="M22 2.7h156q9.3 0 9.3 9.3" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".9" />
        <path d="M12 113h176v5H12z" fill="#5d626b" /><path d="M2 118h196v3q0 4-6 4H8q-6 0-6-4z" fill="url(#edge)" />
        <svg x="86" y="40" width="28" height="33" style={{ color: '#6f757e' }}><Apple /></svg>
      </svg>
      {where !== 'home' && <p className={note.length > 38 ? 'long' : ''}>{note}</p>}
    </div>
  );
}
export const Lamp = () => (
  <svg viewBox="0 0 150 230"><defs><G id="brass" x2={1} y2={0} a={[[0, '#8c6420'], [0.4, '#f0cd7a'], [1, '#8a5f1c']]} /><G id="shade" x2={1} y2={0.4} a={[[0, '#d9a3a8'], [0.4, '#efc4c4'], [1, '#b57a84']]} /><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".55" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></linearGradient></defs>
    <path d="M52 66l-46 158h150L122 66z" fill="url(#cone)" style={{ opacity: 'var(--stars)' }} />
    <circle className="warm" cx="87" cy="90" r="190" fill="url(#glow0)" />
    <ellipse cx="46" cy="222" rx="40" ry="7" fill="#1d0a05" opacity=".35" /><path d="M12 214q0-10 34-10t34 10v5H12z" fill="url(#brass)" /><path d="M46 206Q44 90 58 52q8-20 26-18" fill="none" stroke="url(#brass)" strokeWidth="6" strokeLinecap="round" />
    <path d="M58 40q10-16 28-16t30 16l12 28H46z" fill="url(#shade)" /><ellipse cx="87" cy="68" rx="41" ry="6" fill="#8f5a66" /><ellipse cx="87" cy="69" rx="16" ry="4" fill="#ffe9a8" /></svg>
);
