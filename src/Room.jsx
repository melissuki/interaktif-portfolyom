// Melis'in odası: duvardaki ve yerdeki her şey. Oyun nesneleri World.jsx'te.
import { CatFace } from './art.jsx';

const G = ({ id, a, x2 = 0, y2 = 1 }) => <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{a.map(([o, c, p = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={p} />)}</linearGradient>;
// Bütün çizimlerin ortak ışığı: soldan yumuşak aydınlık, sağ altta gölge.
export const Light = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs>
    <filter id="soft" x="-15%" y="-15%" width="140%" height="140%" colorInterpolationFilters="sRGB">
      <feOffset in="SourceAlpha" dx="-9" dy="-8" /><feGaussianBlur stdDeviation="8" result="o" /><feComposite in="SourceAlpha" in2="o" operator="out" result="e" /><feFlood floodColor="#3b1530" floodOpacity=".42" /><feComposite in2="e" operator="in" result="dark" />
      <feOffset in="SourceAlpha" dx="6" dy="6" /><feGaussianBlur stdDeviation="5" result="o2" /><feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" /><feFlood floodColor="#fff" floodOpacity=".5" /><feComposite in2="e2" operator="in" result="lite" />
      <feOffset in="SourceAlpha" dx="7" dy="5" /><feGaussianBlur stdDeviation="6" result="s" /><feFlood floodColor="#3b1530" floodOpacity=".28" /><feComposite in2="s" operator="in" result="cast" />
      <feMerge><feMergeNode in="cast" /><feMergeNode in="SourceGraphic" /><feMergeNode in="dark" /><feMergeNode in="lite" /></feMerge>
    </filter>
    <G id="sfur" x2={0.7} a={[[0, '#fbb066'], [0.5, '#f0923e'], [1, '#d9741f']]} /><radialGradient id="seye" cx=".4" cy=".35"><stop offset="0" stopColor="#c4e08a" /><stop offset="1" stopColor="#6d9c3c" /></radialGradient>
    <G id="fur" x2={0.7} a={[[0, '#988780'], [0.5, '#7f6f68'], [1, '#5f514c']]} /><G id="furD" x2={0.7} a={[[0, '#6d5e58'], [1, '#4c403c']]} /><G id="leg" a={[[0, '#7f6f68'], [0.7, '#8b7b73'], [1, '#6d5e58']]} />
    <G id="cream" a={[[0, '#eadbd1'], [1, '#c6aea2']]} /><radialGradient id="eye" cx=".4" cy=".35"><stop offset="0" stopColor="#ffd27a" /><stop offset="1" stopColor="#dd8a1e" /></radialGradient>
    <G id="oak" x2={1} y2={0.3} a={[[0, '#dcb891'], [0.5, '#c99f77'], [1, '#a97c57']]} /><G id="oakD" a={[[0, '#8f6547'], [1, '#6f4a33']]} /><G id="linen" x2={1} y2={0} a={[[0, '#fffdf8'], [0.35, '#efe4da'], [0.6, '#fffaf3'], [1, '#dccbc3']]} />
    <G id="leaf" x2={1} a={[[0, '#a3c08a'], [1, '#5f8762']]} /><G id="pot" x2={1} y2={0.2} a={[[0, '#fffaf4'], [0.6, '#eddcd2'], [1, '#cbb1a7']]} />
    <radialGradient id="shade0"><stop offset="0" stopColor="#3b1530" stopOpacity=".3" /><stop offset="1" stopColor="#3b1530" stopOpacity="0" /></radialGradient><radialGradient id="glow0"><stop offset="0" stopColor="#ffe2a0" stopOpacity=".85" /><stop offset=".3" stopColor="#ffcf85" stopOpacity=".35" /><stop offset="1" stopColor="#ffcf85" stopOpacity="0" /></radialGradient>
  </defs></svg>
);

const Books = ({ x, y, set }) => { let cx = x; return <g>{set.map(([w, h, c, r = 0], i) => { const X = cx; cx += w + 1.5 + (r ? 9 : 0); return <g key={i} transform={r ? `rotate(${r} ${X} ${y})` : undefined}><rect x={X} y={y - h} width={w} height={h} rx="2" fill={c} /><rect x={X + w * 0.68} y={y - h} width={w * 0.32} height={h} rx="1.5" fill="#3b1530" opacity=".16" /><path d={`M${X + 3} ${y - h + 10}h${w - 6}M${X + 3} ${y - 10}h${w - 6}`} stroke="#fff" strokeWidth="1.6" opacity=".55" /></g>; })}</g>; };
const Leafy = ({ pts, r = 13 }) => <g fill="url(#leaf)">{pts.map(([x, y, a], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 13})`} d="M0 0C-14-6-13-22 0-30 13-22 14-6 0 0z" />)}</g>;

const Curtain = ({ flip }) => (
  <svg viewBox="0 0 130 440" preserveAspectRatio="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}><path d="M0 0h118q6 120-4 220-10 90-44 110 26 50 22 104-46 10-92 0z" fill="url(#linen)" /><g fill="none" stroke="#b79d98" strokeWidth="5" opacity=".28"><path d="M22 0q8 200-2 436M48 0q10 180-6 320 14 60 10 116M76 0q8 190-16 326M100 0q6 170-26 310" /></g><path d="M0 318q44 18 72 8l2 12q-34 12-74-6z" fill="#d9a3a8" /></svg>
);
const Cloud = ({ x, y, k = 1, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}><path d="M-92 26q-24-2-22-22 4-20 28-18 6-30 38-30 20-22 48-6 30-10 42 18 34-2 36 26 0 30-30 32z" fill="#fff" /><path d="M-92 26q-24-2-22-22 40 16 90 8t102 4q-2 10-8 10z" fill="#9aa3bd" opacity=".35" /></g>;
const Tree = ({ x, y, k = 1, c = '#7fa27a' }) => <g transform={`translate(${x} ${y}) scale(${k})`}><ellipse cx="14" cy="2" rx="70" ry="9" fill="#24402f" opacity=".25" /><path d="M-7 0q6-50 2-90h12q-2 50 6 90z" fill="#80604f" /><g fill={c}><circle cx="-34" cy="-104" r="36" /><circle cx="30" cy="-108" r="40" /><circle cx="0" cy="-140" r="44" /></g><path d="M64-92a40 40 0 0 1-96 10q50 10 72-28 18-30 4-60a44 44 0 0 1 20 78z" fill="#24402f" opacity=".2" /><g className="snowy" fill="#fff"><path d="M-44-142q16-44 48-42 34 4 40 40-20-14-40-4-26-16-48 6zM36-138q30 0 34 26-18-12-34-6zM-68-112q8-22 28-24-4 18-28 24z" /></g></g>;
const Bloom = ({ x, y, c, h = 40 }) => <g transform={`translate(${x} ${y})`}><path d={`M0 0Q4 ${-h / 2} 0 ${-h}`} stroke="#5f8762" strokeWidth="3" fill="none" /><g transform={`translate(0 ${-h})`} fill={c}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-7" rx="5.5" ry="8" transform={`rotate(${a})`} />)}<circle r="4.5" fill="#ffe2a0" /></g></g>;
// Bahçe, deniz ve karşı kıyı. Gökyüzü renkleri saatten, gerisi havadan gelir.
const View = ({ hava }) => {
  const gray = ['clouds', 'rain', 'snow', 'storm', 'fog'].includes(hava);
  return (
    <svg className="view" viewBox="0 0 960 570" preserveAspectRatio="xMidYMax slice">
      <defs><G id="haze" a={[[0, '#fff', 0], [1, '#fff', 0.55]]} /><G id="lawn" a={[[0, '#b5cf9c'], [1, '#7fa678']]} /></defs>
      <rect width="960" height="330" fill="var(--sky)" /><rect y="100" width="960" height="210" fill="url(#haze)" style={{ opacity: 'calc(1 - .8*var(--stars))' }} />
      <g style={{ opacity: gray ? 0.12 : 1 }}><g className="stars" fill="#fff6ea">{[[70, 60], [160, 120], [250, 48], [340, 96], [420, 30], [520, 110], [600, 56], [820, 40], [900, 130], [860, 200], [120, 200], [460, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 2 : 3.4} />)}</g><g className="sunset"><circle className="day" cx="620" cy="92" r="92" fill="url(#glow0)" /><circle cx="620" cy="92" r="42" fill="var(--sun)" /><circle className="crater" cx="636" cy="84" r="39" fill="var(--sky)" /></g></g>
      {gray && <rect width="960" height="320" fill={hava === 'storm' ? '#4d5470' : hava === 'rain' ? '#77809a' : '#b4bccd'} style={{ opacity: 'calc(.72 - .34*var(--stars))' }} />}
      <g className="drift"><Cloud x={180} y={120} k={0.9} o={0.9} /><Cloud x={760} y={150} k={0.7} o={0.85} />{gray && <><Cloud x={440} y={84} k={1.5} o={0.8} /><Cloud x={60} y={60} k={1.3} o={0.7} /><Cloud x={880} y={66} k={1.4} o={0.8} /></>}</g>
      <path d="M0 306V276q90-34 190-14t170-12 190 10 180-16 230 22v40z" fill="var(--far)" />
      <path d="M150 300v-46q0-5 4-5v-26l12-26 12 26v26q4 0 4 5v46zM330 300v-22h24q0-28 32-28t32 28h12v-52l4-14 4 14v52h16v22zM700 300v-14h20v-10h18v24zM770 300v-22h26v22zM40 300v-18h28v18z" fill="var(--near)" opacity=".62" />
      <path d="M500 268q120 44 240 0" fill="none" stroke="var(--near)" strokeWidth="3" opacity=".5" /><path d="M520 240v62M720 240v62" stroke="var(--near)" strokeWidth="6" opacity=".5" />
      <rect y="298" width="960" height="140" fill="var(--sky)" /><rect y="298" width="960" height="140" fill="var(--near)" opacity=".42" /><g className="glint" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".5"><path d="M60 322h50M190 344h36M330 326h44M470 360h60M800 330h54M880 358h40M250 376h52M690 380h44" /></g><g className="glint g2" stroke="var(--sun)" strokeWidth="4" strokeLinecap="round" style={{ opacity: gray ? 0 : 0.8 }}><path d="M590 312h60M600 326h40M582 340h74M604 356h34M590 372h58" /></g>
      <g className="ferry"><path d="M0 330h108l-12 18H14z" fill="#fffaf4" /><path d="M10 338h90l-5 10H14z" fill="#4a2338" opacity=".55" /><path d="M18 314h72v16H18z" fill="#fffaf4" /><path d="M24 318h60v7H24z" fill="#6d9a9e" /><path d="M46 300h14v14H46z" fill="#e8b04a" /><path d="M46 300h14v5H46z" fill="#4a2338" /></g>
      {/* bahçe */}
      <path d="M0 412q160-34 340-14t320-6 300 6v172H0z" fill="url(#lawn)" /><path d="M0 402q60-26 120 0 50-24 104-2 60-22 116 2 56-18 110 0v26H0zM640 396q50-24 104 0 56-22 112 2 50-20 104 0v30H640z" fill="#6f9a72" /><path d="M0 416q160-10 450 2v12H0zM640 418q160-12 320 0v10H640z" fill="#24402f" opacity=".2" />
      <path d="M520 402q-10 70-120 168h190q40-90-20-168z" fill="#efdcc8" /><path d="M556 402q50 80 14 168h20q40-90-20-168z" fill="#b99c8a" opacity=".5" /><path className="snowy" d="M0 412q160-34 340-14t320-6 300 6v172H0z" fill="#f4f7ff" />
      <g className="snowy" fill="#fff"><path d="M0 402q60-26 120 0 50-24 104-2 60-22 116 2 56-18 110 0-60-4-110 6-60-6-116 2-60-8-104 0-60-6-120 0zM640 396q50-24 104 0 56-22 112 2 50-20 104 0-60-2-104 8-50-8-112 0-60-6-104-2z" /></g>
      <Tree x={96} y={470} k={1.35} /><Tree x={860} y={456} k={1.15} c="#e3b3b8" /><Tree x={330} y={424} k={0.6} c="#92b387" /><Tree x={690} y={420} k={0.5} c="#d9a3a8" />
      <g className="blooms">{Array.from({ length: 13 }, (_, i) => <g key={i} transform={`translate(${178 + i * 17} ${486 + (i % 3) * 7})`}><path d="M0 0v-34" stroke="#6f9a72" strokeWidth="3" /><path d="M0-58q8 6 5 26h-10q-3-20 5-26z" fill="#9f8cc4" /></g>)}{[[620, 500, '#fff'], [652, 512, '#e58b95'], [690, 496, '#ffd9a0'], [724, 510, '#fff'], [758, 498, '#e58b95'], [796, 512, '#ffd9a0'], [930, 500, '#fff'], [24, 512, '#e58b95'], [56, 526, '#fff'], [430, 500, '#ffd9a0'], [396, 512, '#e58b95']].map(([x, y, c], i) => <Bloom key={i} x={x} y={y} c={c} h={34 + (i % 3) * 7} />)}</g>
      <rect y="298" width="960" height="272" fill="#1a1740" style={{ opacity: 'calc(.5*var(--stars))' }} />{hava === 'fog' && <rect width="960" height="570" fill="#dfe3ec" style={{ opacity: 'calc(.72 - .3*var(--stars))' }} />}
    </svg>
  );
};
export const Window = ({ hava }) => (
  <div className="window">
    <div className="pane"><View hava={hava} />{['rain', 'storm'].includes(hava) && <><i className="rain" /><i className="rain far" /><i className="drops" /></>}{hava === 'snow' && <><i className="flakes" /><i className="flakes far" /></>}{hava === 'storm' && <i className="flash" />}<b className="bars" /></div>
    <div className="curt l"><Curtain /></div><div className="curt r"><Curtain flip /></div>
    <svg className="rod" viewBox="0 0 1000 30"><path d="M14 14h972" stroke="url(#oakD)" strokeWidth="9" strokeLinecap="round" /><circle cx="12" cy="14" r="11" fill="#a97c57" /><circle cx="988" cy="14" r="11" fill="#8f6547" /></svg>
  </div>
);

export function Print({ kind }) {
  return (
    <svg viewBox="0 0 200 240"><rect x="8" y="12" width="196" height="234" rx="4" fill="#3b1530" opacity=".16" /><rect width="196" height="236" rx="3" fill="url(#oak)" /><rect x="9" y="9" width="178" height="218" fill="#fffaf4" /><path d="M9 9h178v5H14v213H9z" fill="#3b1530" opacity=".13" />
      {kind === 'fish' && <g><rect x="30" y="32" width="136" height="172" fill="#d5e4ea" /><path d="M52 118q38-40 78 0-40 40-78 0z" fill="#eda787" /><path d="M126 118l26-20v40z" fill="#d9808a" /><circle cx="72" cy="112" r="4" fill="#4a2338" /><g fill="none" stroke="#fff" strokeWidth="3"><circle cx="50" cy="84" r="6" /><circle cx="60" cy="64" r="4" /></g></g>}
      {kind === 'react' && <g><rect x="30" y="32" width="136" height="172" fill="#f0d5d6" /><g fill="none" stroke="#7d6aa8" strokeWidth="5"><circle cx="98" cy="118" r="6" fill="#7d6aa8" />{[0, 60, 120].map((r) => <ellipse key={r} cx="98" cy="118" rx="50" ry="18" transform={`rotate(${r} 98 118)`} />)}</g></g>}
      {kind === 'cat' && <g><rect x="30" y="32" width="136" height="172" fill="#dfe6d2" /><g transform="translate(98 128) scale(.7)"><CatFace id="fr" /></g></g>}
      {kind === 'kule' && <g><rect x="30" y="32" width="136" height="172" fill="#f6dfc4" /><circle cx="130" cy="72" r="17" fill="#fff3d2" /><path d="M30 176q40-24 70-10t66-8v46H30z" fill="#c9a3b4" /><path d="M78 204V112h-5v-9h7L98 66l18 37h7v9h-5v92z" fill="#8d6a8c" /><path d="M104 204V78l12 25h7v9h-5v92z" fill="#6f5075" /><path d="M92 124h12v14H92z" fill="#fff3d2" /></g>}
      <path d="M20 9h44L9 118V24z" fill="#fff" opacity=".22" /></svg>
  );
}
export const Shelf = () => (
  <svg viewBox="0 0 380 170"><path d="M16 128h352l10 34H30z" fill="url(#shade0)" /><Books x={40} y={120} set={[[20, 74, '#d9a3a8'], [16, 86, '#8fa8b8'], [24, 68, '#f0d9b8'], [15, 80, '#9a86b0'], [20, 72, '#a9bf9a'], [16, 78, '#e8b79a', -11]]} />
    <path d="M196 120v-28q0-10 11-10h14q11 0 11 10v28z" fill="#fffaf4" /><path d="M222 82q10 0 10 10v28h-9z" fill="#cbb1a7" /><path d="M214 82v-9" stroke="#4a2338" strokeWidth="2" /><path d="M214 56q8 11 0 18-8-7 0-18z" fill="#ffc46b" /><circle className="warm" cx="214" cy="66" r="46" fill="url(#glow0)" />
    <path d="M272 84h52l-7 36h-38z" fill="url(#pot)" /><Leafy pts={[[290, 86, -46], [298, 84, -12], [306, 86, 26], [282, 90, -84], [316, 90, 70]]} /><path d="M318 92q30 10 26 66M280 92q-18 20-12 58" fill="none" stroke="#7fa077" strokeWidth="3" /><Leafy r={8} pts={[[338, 108, 120], [344, 126, 60], [343, 146, 130], [342, 162, 180], [270, 116, 240], [268, 136, 150], [268, 152, 190]]} />
    <rect x="6" y="120" width="368" height="12" rx="2" fill="url(#oak)" /><path d="M6 129h368v3H6z" fill="#6f4a33" opacity=".5" /></svg>
);
export const Hanging = () => (
  <svg viewBox="0 0 170 330"><g stroke="#e9dccf" strokeWidth="3" fill="none"><path d="M85-60V40M85 40L42 122M85 40l43 82M85 40v90" /></g><circle cx="85" cy="40" r="6" fill="#c99f77" /><path d="M38 118h94q-4 56-47 58-43-2-47-58z" fill="url(#pot)" /><Leafy r={14} pts={[[56, 122, -60], [70, 120, -26], [86, 120, 4], [102, 120, 34], [116, 122, 62]]} /><g fill="none" stroke="#7fa077" strokeWidth="3"><path d="M44 124Q14 160 28 262M70 126Q58 200 66 296M124 124q34 50 14 140" /></g>
    <Leafy r={10} pts={[[30, 152, 230], [24, 176, 140], [24, 204, 220], [27, 232, 150], [28, 262, 185], [64, 190, 220], [63, 216, 140], [64, 246, 215], [65, 272, 145], [66, 298, 180], [142, 156, 130], [147, 184, 215], [146, 212, 140], [142, 240, 215], [138, 266, 185]]} /><path d="M85 176v26M78 176v18M92 176v18" stroke="#e9dccf" strokeWidth="3" /></svg>
);
// Sarkan ışıklar; akşam olunca yanar.
const CURVE = Array.from({ length: 17 }, (_, i) => { const t = i / 16, k = (t * 2) % 1; return [20 + t * 860, 14 + 4 * 44 * k * (1 - k)]; });
export const Fairy = () => <svg viewBox="0 0 900 90"><path d="M20 14Q235 102 450 14T880 14" fill="none" stroke="#8a6b6b" strokeWidth="2.5" /><path d="M450 14Q665 102 880 14" fill="none" stroke="#8a6b6b" strokeWidth="2.5" />{CURVE.map(([x, y], i) => <g key={i}><circle className="warm" cx={x} cy={y + 9} r="30" fill="url(#glow0)" /><path d={`M${x} ${y}v5`} stroke="#8a6b6b" strokeWidth="4" /><ellipse cx={x} cy={y + 10} rx="5" ry="7" fill="#fff0c4" /></g>)}</svg>;
export const Sunlight = () => <svg className="sunlight" viewBox="0 0 460 380"><defs><G id="ray" a={[[0, '#fff6d6', 0.75], [1, '#fff6d6', 0.12]]} /></defs><g fill="url(#ray)"><path d="M10 0l170 26 70 150-170-26zM196 28l170 26 70 150-170-26zM88 166l170 26 70 150-170-26zM274 194l170 26 16 160-116-10z" /></g></svg>;
export const Rug = () => (
  <svg viewBox="0 0 1000 110"><ellipse cx="506" cy="60" rx="492" ry="48" fill="#3b1530" opacity=".18" /><ellipse cx="500" cy="52" rx="490" ry="48" fill="#f4e4da" /><ellipse cx="500" cy="52" rx="452" ry="41" fill="none" stroke="#d9a3a8" strokeWidth="9" /><ellipse cx="500" cy="52" rx="390" ry="32" fill="#ecd3cd" /><ellipse cx="500" cy="52" rx="390" ry="32" fill="none" stroke="#fffaf4" strokeWidth="4" strokeDasharray="14 10" /></svg>
);
export const Yarn = () => <svg viewBox="0 0 130 70"><ellipse cx="42" cy="62" rx="38" ry="7" fill="#3b1530" opacity=".22" /><path d="M60 58q30 14 66-2" fill="none" stroke="#9a86b0" strokeWidth="3.5" strokeLinecap="round" /><circle cx="40" cy="34" r="29" fill="#a896c0" /><path d="M60 14a29 29 0 0 1-38 43A34 34 0 0 0 60 14z" fill="#7b6694" opacity=".6" /><g fill="none" stroke="#d3c6e2" strokeWidth="3" strokeLinecap="round"><path d="M16 24q24-14 44 0M14 36q26-14 52-2M20 50q18-14 40-6M30 8q-10 24 0 50M46 8q10 24 0 50" /></g></svg>;

export const PERIOD = 1700;
export function Wall({ from, width, wide, hava }) {
  return (
    <>
      {Array.from({ length: Math.ceil((width * 0.8 - from) / PERIOD) }, (_, i) => {
        const o = from + i * PERIOD, k = ['cat', 'react', 'fish', 'kule'], at = (left, top, w, c) => <div className="deco" style={{ left: o + left, top, width: w }}>{c}</div>;
        return <div key={i}>{at(1000, 190, 440, <Sunlight />)}{at(0, 0, 1000, <Window hava={hava} />)}{at(1005, 6, 690, <Fairy />)}{at(1046, 120, 118, <Print kind={k[i % 4]} />)}{at(1184, 96, 142, <Print kind={k[(i + 1) % 4]} />)}{at(1346, 120, 118, <Print kind={k[(i + 3) % 4]} />)}{at(1070, 270, 370, <Shelf />)}{at(1500, -10, 160, <Hanging />)}</div>;
      })}
    </>
  );
}
