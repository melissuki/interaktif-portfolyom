import { useId, useRef } from 'react';
import { gsap, useGSAP, RM } from './lib.js';
// Eşya çizimleri. Işık soldan gelir: açık kenar solda, gölge yüzü sağda.
const W = '#fff6ea', K = '#3a0f22';
export const ART = {
  fincan: (
    <svg viewBox="0 0 170 150">
      <ellipse cx="82" cy="136" rx="78" ry="13" fill="#d8b9c0" /><ellipse cx="82" cy="131" rx="78" ry="13" fill={W} /><ellipse cx="82" cy="130" rx="46" ry="6" fill="#ecc9cf" />
      <path d="M122 66q38-6 34 20-4 24-44 26" fill="none" stroke="#e8cdd1" strokeWidth="11" />
      <path d="M28 52h104q0 74-52 78-52-4-52-78z" fill={W} /><path d="M96 52h36q0 74-52 78 26-22 16-78z" fill="#ecc9cf" />
      <path d="M31 78q49 14 98 0l-3 13q-46 13-92 0z" fill="#c8203f" /><g fill="#ffd166">{[48, 66, 84, 102].map((x) => <circle key={x} cx={x} cy="90" r="4" />)}</g>
      <ellipse cx="80" cy="52" rx="52" ry="11" fill="#fff" /><ellipse cx="80" cy="53" rx="45" ry="8" fill="#3b1a14" /><path d="M46 51q20-6 40-4" stroke="#7a4630" strokeWidth="3" fill="none" />
      <g className="steam" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".75"><path d="M64 34q-10-10 0-18t0-14" /><path d="M94 34q-10-10 0-18t0-14" /></g>
    </svg>
  ),
  evrak: (
    <svg viewBox="0 0 200 165">
      <path d="M72 40V18q0-10 10-10h36q10 0 10 10v22" fill="none" stroke={K} strokeWidth="10" /><rect x="6" y="36" width="188" height="126" rx="14" fill="#8c4a2f" /><path d="M158 36h22q14 0 14 14v98q0 14-14 14h-22z" fill="#65301d" /><path d="M6 50q0-14 14-14h160q14 0 14 14v34q-94 34-188 0z" fill="#a85f3d" /><path d="M20 46h110" stroke="#cf8a62" strokeWidth="5" strokeLinecap="round" /><rect x="86" y="84" width="28" height="30" rx="5" fill="#ffd166" /><circle cx="100" cy="98" r="5" fill={K} />
      <path d="M150 88q16-4 14 20" fill="none" stroke="#2f57c9" strokeWidth="6" /><rect x="142" y="106" width="38" height="46" rx="5" fill={W} /><rect x="142" y="106" width="38" height="12" rx="4" fill="#2f57c9" /><circle cx="161" cy="129" r="7" fill="#ecc9cf" /><rect x="150" y="141" width="22" height="4" fill={K} opacity=".5" />
    </svg>
  ),
  papagan: <Semsettin />,
  megafon: (
    <svg viewBox="0 0 200 170">
      <path d="M70 104l18 58q2 6 8 6h12q8 0 6-8l-16-58z" fill="#961530" /><path d="M44 58h40v58H44q-26 0-26-29t26-29z" fill="#c8203f" /><path d="M80 58L172 16v142L80 116z" fill={W} /><path d="M80 98l92 30v30l-92-42z" fill="#e8cdbb" /><path d="M96 51l16-7v86l-16-7z" fill="#ffb02e" /><ellipse cx="172" cy="87" rx="17" ry="71" fill="#c8203f" /><ellipse cx="175" cy="87" rx="10" ry="56" fill="#5b1020" /><ellipse cx="172" cy="87" rx="6" ry="16" fill="#ffd166" /><path d="M34 70q-8 6-8 18" stroke="#f08a9b" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  ),
  sertifika: (
    <svg viewBox="0 0 170 180">
      <path d="M96 120l50 58h-18l-42-46z" fill="#65301d" /><rect x="8" y="4" width="150" height="170" rx="6" fill="#ffb02e" /><path d="M140 4h12q6 0 6 6v158q0 6-6 6h-12z" fill="#d98a12" /><rect x="24" y="20" width="116" height="138" fill={W} /><rect x="46" y="38" width="72" height="9" rx="3" fill={K} /><g fill={K} opacity=".35"><rect x="38" y="58" width="88" height="5" /><rect x="38" y="70" width="88" height="5" /><rect x="50" y="82" width="64" height="5" /></g>
      <path d="M70 124l-8 30 20-8 20 8-8-30z" fill="#961530" /><circle cx="82" cy="116" r="19" fill="#c8203f" /><path d="M82 104l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#ffd166" />
    </svg>
  ),
  kitaplar: (
    <svg viewBox="0 0 190 190">
      {[[10, 152, 172, 38, '#c8203f'], [22, 118, 150, 34, '#1f6f6b'], [8, 88, 158, 30, '#ffd166'], [30, 56, 140, 32, '#2f57c9'], [18, 30, 132, 26, '#f27a1a']].map(([x, y, w, h, c], i) => (
        <g key={i}><rect x={x} y={y} width={w} height={h} rx="5" fill={c} /><rect x={x + w - 16} y={y + 5} width="16" height={h - 10} fill={W} /><path d={`M${x + w - 16} ${y + h / 2}h16`} stroke="#d9c3b4" strokeWidth="2" /><rect x={x} y={y + h - 7} width={w - 16} height="7" rx="3" fill={K} opacity=".18" /><rect x={x + 16} y={y + 9} width={w * 0.42} height="5" rx="2" fill={i === 2 ? K : W} opacity=".85" /></g>
      ))}
      <path d="M112 30V9l7 6 7-6v21z" fill="#c8203f" />
    </svg>
  ),
  telefon: (
    <svg viewBox="0 0 120 190">
      <path d="M36 176h62l14 12H24z" fill="#a31a35" /><rect x="14" y="4" width="92" height="176" rx="16" fill={K} /><rect x="14" y="4" width="8" height="176" rx="4" fill="#7b3a55" /><rect x="22" y="13" width="76" height="158" rx="8" fill="#fff" />
      <rect x="22" y="36" width="76" height="80" fill="#ffc2d1" /><path d="M36 116q0-30 6-34-10-20 4-20l8 6h12l8-6q14 0 4 20 6 4 6 34z" fill="#7d6d66" /><circle cx="51" cy="84" r="6" fill="#f0a02c" /><circle cx="69" cy="84" r="6" fill="#f0a02c" /><circle cx="51" cy="84" r="4" fill="#1d1216" /><circle cx="69" cy="84" r="4" fill="#1d1216" /><path d="M54 101q6-6 12 0" stroke={K} strokeWidth="2.5" fill="none" />
      <circle cx="32" cy="25" r="6" fill="#ff6f91" /><rect x="42" y="22" width="30" height="5" rx="2" fill={K} opacity=".4" /><path d="M38 137q-10-7-10-13 6-7 10 0 4-7 10 0 0 6-10 13z" fill="#e5284d" /><rect x="30" y="146" width="56" height="5" rx="2" fill={K} opacity=".3" /><rect x="30" y="156" width="36" height="5" rx="2" fill={K} opacity=".2" />
    </svg>
  ),
  pizza: (
    <svg viewBox="0 0 230 90">
      <path d="M18 22h194l14 14H4z" fill="#fffaf2" /><rect x="4" y="34" width="222" height="54" rx="4" fill={W} /><path d="M180 34h42q4 0 4 4v46q0 4-4 4h-42z" fill="#e8cdbb" /><rect x="4" y="46" width="222" height="9" fill="#ce2829" /><rect x="86" y="34" width="54" height="16" rx="3" fill="#e8cdbb" />
      <path d="M58 60l30 0-13 24z" fill="#fdc913" /><path d="M56 58h34v6H56z" fill="#c26a22" /><circle cx="72" cy="69" r="3.5" fill="#ce2829" /><circle cx="79" cy="68" r="3" fill="#ce2829" /><rect x="104" y="64" width="62" height="6" rx="3" fill="#ce2829" /><rect x="104" y="75" width="40" height="5" rx="2" fill="#ce2829" opacity=".5" />
    </svg>
  ),
  bavul: (
    <svg viewBox="0 0 200 180">
      <path d="M70 36V12q0-8 8-8h44q8 0 8 8v24" fill="none" stroke={K} strokeWidth="9" /><rect x="6" y="32" width="188" height="140" rx="18" fill="#2f57c9" /><path d="M150 32h26q18 0 18 18v104q0 18-18 18h-26z" fill="#2140a0" /><path d="M20 36q-10 4-10 16v60" stroke="#7d9bf0" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="34" y="32" width="16" height="140" fill="#ffd166" /><rect x="146" y="32" width="16" height="140" fill="#dca93d" /><rect x="30" y="84" width="24" height="18" rx="3" fill={W} /><rect x="142" y="84" width="24" height="18" rx="3" fill={W} />
      <circle cx="96" cy="72" r="22" fill="#c8203f" /><path d="M84 80l12-18 12 18z" fill={W} /><rect x="68" y="106" width="54" height="34" rx="4" fill="#b9d47c" transform="rotate(-9 95 123)" /><path d="M80 126l10-10 8 8 12-10" stroke={K} strokeWidth="4" fill="none" /><circle cx="30" cy="174" r="6" fill={K} /><circle cx="170" cy="174" r="6" fill={K} />
    </svg>
  ),
  canta: (
    <svg viewBox="0 0 170 200">
      <path d="M50 66V38q0-32 32-32t32 32v28" fill="none" stroke={K} strokeWidth="7" /><path d="M16 60h132l10 138H6z" fill="#23856d" /><path d="M116 60h32l10 138h-38z" fill="#17604e" /><path d="M20 60h8L20 198H6z" fill="#54b79c" />
      <path d="M30 60q6-26 20-14 8-18 22-4 14-14 24 2 18-10 22 16z" fill="#ffc9b5" /><path d="M16 60h132l1 9H15z" fill="#17604e" /><circle cx="52" cy="82" r="5" fill={W} /><circle cx="112" cy="82" r="5" fill={W} />
      <g transform="rotate(-38 76 134)"><rect x="34" y="117" width="84" height="34" rx="17" fill="#ffc9b5" /><rect x="60" y="117" width="32" height="34" fill={W} /><g fill="#d98e74">{[[69, 127], [83, 127], [69, 141], [83, 141], [76, 134]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" />)}</g></g>
    </svg>
  ),
  kavanoz: (
    <svg viewBox="0 0 140 185">
      <path d="M22 34h96q14 18 14 40v92q0 17-17 17H25q-17 0-17-17V74q0-22 14-40z" fill="#fff" opacity=".55" />
      {[[30, 166, 'c8203f'], [58, 168, '2f57c9'], [86, 166, 'ffb02e'], [112, 168, 'fff6ea'], [26, 140, 'ffb02e'], [50, 143, 'fff6ea'], [76, 142, 'c8203f'], [104, 142, '2f57c9'], [36, 116, '2f57c9'], [62, 118, 'ffb02e'], [90, 116, 'fff6ea'], [114, 117, 'c8203f'], [28, 92, 'fff6ea'], [52, 94, 'c8203f'], [80, 92, '2f57c9'], [106, 93, 'ffb02e']].map(([x, y, c], i) => <g key={i}><circle cx={x} cy={y} r="14" fill={'#' + c} /><circle cx={x - 5} cy={y - 5} r="3.4" fill="#fff" opacity=".7" /></g>)}
      <path d="M24 60q-8 10-8 30v60" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" /><rect x="16" y="10" width="108" height="26" rx="6" fill="#c8203f" /><path d="M92 10h26q6 0 6 6v14q0 6-6 6H92z" fill="#961530" /><rect x="58" y="0" width="24" height="12" rx="5" fill="#961530" />
    </svg>
  ),
  koli: (
    <svg viewBox="0 0 200 150">
      <path d="M22 8h156l18 26H4z" fill="#e2ad74" /><rect x="4" y="34" width="192" height="114" rx="3" fill="#cc8f52" /><path d="M150 34h46v112h-46z" fill="#aa713a" /><path d="M86 8h28l4 26H82z" fill="#f5dcb8" /><path d="M82 34h36v38l-6-5-6 5-6-5-6 5-6-5-6 5z" fill="#ead0a8" />
      <rect x="18" y="86" width="56" height="44" rx="2" fill={W} /><g fill={K}>{[24, 30, 34, 41, 46, 52, 56, 63].map((x, i) => <rect key={x} x={x} y="92" width={i % 2 ? 2 : 4} height="22" />)}</g><rect x="24" y="119" width="36" height="4" fill={K} opacity=".5" /><path d="M134 106v24M126 114l8-9 8 9" stroke={K} strokeWidth="4" fill="none" />
    </svg>
  ),
  konsol: (
    <svg viewBox="0 0 130 195">
      <path d="M8 14Q8 4 18 4h94q10 0 10 10v144q0 34-34 34H18q-10 0-10-10z" fill="#ff6b6b" /><path d="M106 4h6q10 0 10 10v144q0 34-34 34h-8q26-6 26-40z" fill="#d6454f" /><rect x="20" y="18" width="80" height="78" rx="8" fill={K} /><rect x="30" y="28" width="60" height="56" fill="#b9d47c" />
      <path d="M42 72V48h6v6h20v-6h6v24h-6v6H48v-6zM50 60h4v5h-4zM62 60h4v5h-4z" fill="#27310c" fillRule="evenodd" /><path d="M32 112h12v12h12v12H44v12H32v-12H20v-12h12z" fill={K} /><circle cx="94" cy="118" r="10" fill="#ffd166" /><circle cx="74" cy="134" r="10" fill="#ffd166" /><g stroke="#a32c3a" strokeWidth="5" strokeLinecap="round"><path d="M62 176l10-14M74 178l10-14M86 176l8-12" /></g>
    </svg>
  ),
  bilgisayar: (
    <svg viewBox="0 0 180 200">
      <path d="M12 16Q12 4 24 4h132q12 0 12 12v148H12z" fill="#efe5d3" /><path d="M136 4h20q12 0 12 12v148h-32z" fill="#d1c2a9" /><rect x="26" y="20" width="118" height="92" rx="10" fill="#b9a98f" /><rect x="33" y="27" width="104" height="78" rx="6" fill="#23405c" /><rect x="42" y="38" width="54" height="40" rx="3" fill={W} /><rect x="42" y="38" width="54" height="9" fill="#ff5a5f" /><rect x="74" y="58" width="52" height="36" rx="3" fill="#ffd166" /><rect x="74" y="58" width="52" height="9" fill="#c8203f" />
      <rect x="86" y="132" width="58" height="8" rx="4" fill={K} /><circle cx="34" cy="136" r="6" fill="#ff5a5f" /><circle cx="50" cy="136" r="6" fill="#ffd166" /><circle cx="66" cy="136" r="6" fill="#b9d47c" /><path d="M20 164h140l8 34H12z" fill="#d1c2a9" /><path d="M20 164h140l2 9H18z" fill="#a8977b" />
    </svg>
  ),
  anahtar: (
    <svg viewBox="0 0 150 170">
      <rect x="66" y="20" width="14" height="130" fill="#8c4a2f" /><path d="M74 20h6v130h-6z" fill="#65301d" /><path d="M30 150h86l10 18H20z" fill="#8c4a2f" /><path d="M24 34h100" stroke={K} strokeWidth="8" strokeLinecap="round" /><circle cx="73" cy="18" r="12" fill="#c8203f" />
      <g className="k1"><circle cx="36" cy="56" r="17" fill="none" stroke="#ffd166" strokeWidth="9" /><path d="M36 72v54M36 108h14M36 122h18" stroke="#ffd166" strokeWidth="9" /></g><g><circle cx="112" cy="54" r="15" fill="none" stroke="#fff" strokeWidth="8" /><path d="M112 68v44M112 98h-13M112 110h-15" stroke="#fff" strokeWidth="8" /></g>
    </svg>
  ),
  konteyner: (
    <svg viewBox="0 0 240 140">
      <path d="M14 6h220l-8 14H6z" fill="#ffd27a" /><rect x="6" y="18" width="220" height="112" fill="#ffb02e" /><path d="M176 18h50v112h-50z" fill="#d98a12" />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={18 + i * 14} y="28" width="6" height="92" fill="#d98a12" />)}<path d="M201 18v112" stroke={K} strokeWidth="3" /><path d="M190 30v88M212 30v88" stroke={W} strokeWidth="4" /><rect x="46" y="50" width="92" height="42" fill="#16324f" />
      <path d="M58 72h50q0 14-22 14T58 72z" fill={W} /><g fill={W}><rect x="66" y="62" width="8" height="8" /><rect x="76" y="62" width="8" height="8" /><rect x="86" y="62" width="8" height="8" /><rect x="76" y="54" width="8" height="7" /></g><path d="M106 72q10 0 14-8 8 4-2 10z" fill={W} /><rect x="6" y="126" width="220" height="12" fill={K} />
    </svg>
  ),
  fatura: (
    <svg viewBox="0 0 180 160">
      <path d="M20 26l142-12 10 132-142 12z" fill="#d9cdb8" /><path d="M8 18h150v134H8z" fill="#efe5d3" /><rect x="18" y="8" width="152" height="138" rx="3" fill={W} /><path d="M150 8h17q3 0 3 3v132q0 3-3 3h-17z" fill="#000" opacity=".08" /><path d="M18 11q0-3 3-3h146q3 0 3 3v19H18z" fill="#0f6b56" /><path d="M30 19h44" stroke={W} strokeWidth="5" strokeLinecap="round" />
      <g stroke={K} strokeWidth="4" strokeLinecap="round" opacity=".3"><path d="M32 46h62M32 60h92M32 74h72M32 88h86" /></g><path d="M104 122h50" stroke={K} strokeWidth="6" strokeLinecap="round" /><path d="M138 42l14 14M152 42l-14 14" stroke="#c8203f" strokeWidth="5" strokeLinecap="round" />
      <g transform="rotate(-14 62 116)"><circle cx="62" cy="116" r="21" fill="none" stroke="#1f9a6b" strokeWidth="5" /><path d="M51 116l8 9 15-17" stroke="#1f9a6b" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  ),
  hamster: (
    <svg viewBox="0 0 170 172">
      <ellipse cx="85" cy="164" rx="58" ry="7" fill="#000" opacity=".18" /><rect x="72" y="4" width="26" height="12" rx="4" fill="#5aa9c8" />
      <ellipse cx="85" cy="128" rx="42" ry="30" fill="#e9a45c" /><ellipse cx="85" cy="134" rx="25" ry="20" fill="#fff1dc" /><circle cx="61" cy="78" r="12" fill="#e9a45c" /><circle cx="109" cy="78" r="12" fill="#e9a45c" /><circle cx="61" cy="78" r="6" fill="#f7b89a" /><circle cx="109" cy="78" r="6" fill="#f7b89a" />
      <ellipse cx="85" cy="98" rx="34" ry="28" fill="#e9a45c" /><ellipse cx="85" cy="108" rx="20" ry="13" fill="#fff1dc" /><circle cx="73" cy="95" r="4.5" fill={K} /><circle cx="97" cy="95" r="4.5" fill={K} /><circle cx="74.5" cy="93.5" r="1.5" fill="#fff" /><circle cx="98.5" cy="93.5" r="1.5" fill="#fff" /><circle cx="63" cy="106" r="6" fill="#ff9fb2" opacity=".8" /><circle cx="107" cy="106" r="6" fill="#ff9fb2" opacity=".8" /><path d="M81 104q4 4 8 0" stroke={K} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M64 150q-6 6 2 8M106 150q6 6-2 8" stroke="#c9813c" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="85" cy="90" r="76" fill="#bfe6f5" opacity=".2" /><circle cx="85" cy="90" r="76" fill="none" stroke="#5aa9c8" strokeWidth="5" /><path d="M10 96q75 26 150 0" stroke="#5aa9c8" strokeWidth="4" fill="none" opacity=".7" /><path d="M36 48q20-24 48-28" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" opacity=".85" /><path d="M140 112q-6 20-22 32" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".6" />
    </svg>
  ),
  nishtown: (
    <svg viewBox="0 0 190 136">
      <path d="M4 76a86 50 0 1 0 172 0a86 50 0 1 0 -172 0zM62 70a28 14 0 1 0 56 0a28 14 0 1 0 -56 0z" fill="#8a4512" fillRule="evenodd" /><path d="M4 66a86 50 0 1 0 172 0a86 50 0 1 0 -172 0zM62 62a28 14 0 1 0 56 0a28 14 0 1 0 -56 0z" fill="#b8631f" fillRule="evenodd" />
      <path d="M18 48q32-30 92-28 44 2 60 26" stroke="#e08b3c" strokeWidth="10" fill="none" strokeLinecap="round" opacity=".8" />
      <g fill="#fff1d6">{[[30, 50, 20], [46, 36, -10], [66, 28, 30], [88, 24, 0], [110, 26, -25], [132, 32, 15], [150, 42, -20], [162, 58, 10], [24, 70, -30], [36, 92, 15], [58, 104, -10], [84, 110, 25], [110, 108, -15], [134, 100, 20], [154, 86, -25], [44, 64, 40], [140, 66, -40], [120, 48, 10], [60, 46, -20], [100, 90, 5], [76, 92, -30]].map(([x, y, r]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4" ry="2" transform={`rotate(${r} ${x} ${y})`} />)}</g>
      <g transform="translate(136 4) rotate(12)"><path d="M0 0v34" stroke="#3a2a14" strokeWidth="3" /><path d="M1 2h40l-8 9 8 9H1z" fill="#ffd166" /><circle cx="14" cy="11" r="4" fill="#4b3580" /></g>
    </svg>
  ),
  atolye: (
    <svg viewBox="0 0 220 136">
      <path d="M10 52h196l10 70H4z" fill="#c9c1b3" /><path d="M14 40h192v74H14z" fill="#f4f1ea" /><path d="M14 40h192v8H14zM14 106h192v8H14z" fill="#e2ddd3" /><path d="M20 44h180M20 110h180" stroke="#c8203f" strokeWidth="2" /><path d="M20 47h180M20 107h180" stroke="#2f57c9" strokeWidth="2" />
      <g fill="#b5ab99">{Array.from({ length: 48 }, (_, i) => <rect key={i} x={24 + (i % 24) * 7.5} y={i < 24 ? 58 : 86} width="3" height="3" />)}</g><path d="M14 74h192" stroke="#d5cfc3" strokeWidth="4" />
      <rect x="22" y="56" width="44" height="40" rx="4" fill="#1f3f8f" /><rect x="28" y="62" width="16" height="12" fill="#c9cbd4" /><g fill="#ffd166">{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={28 + i * 7} y="88" width="3" height="5" />)}</g><circle cx="58" cy="64" r="3" fill="#7ef0a0" />
      <path d="M118 62v-6M132 62v-6" stroke="#8c8c8c" strokeWidth="3" /><path d="M114 58q0-24 11-24t11 24z" fill="#ff4d4d" /><path d="M119 40q3-4 8-3" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" /><circle cx="125" cy="34" r="22" fill="#ff4d4d" opacity=".18" />
      <path d="M150 92h36" stroke="#8c8c8c" strokeWidth="3" /><rect x="156" y="86" width="24" height="12" rx="5" fill="#e3c08a" /><path d="M162 86v12M168 86v12M174 86v12" stroke="#7a3d1b" strokeWidth="2.5" />
      <path d="M66 66q30-34 52-8" stroke="#ffb02e" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M66 82q60 30 88 12" stroke="#23856d" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M132 62q30 10 48 26" stroke={K} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  ),
  fener: (
    <svg viewBox="0 0 140 200">
      <circle cx="70" cy="112" r="64" fill="#ffcf5a" opacity=".16" /><path d="M50 22q0-18 20-18t20 18" stroke="#2b2f36" strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M36 40l14-16h40l14 16z" fill="#2b2f36" /><rect x="30" y="40" width="80" height="10" rx="3" fill="#3c424c" />
      <rect x="38" y="50" width="64" height="104" fill="#ffe6a3" opacity=".55" /><path d="M54 128q-6-34 16-58 22 24 16 58z" fill="#ffcf5a" /><path d="M62 128q-2-20 8-34 10 14 8 34z" fill="#fff3c4" />
      <path d="M38 50v104M102 50v104M70 50v12M70 140v14" stroke="#2b2f36" strokeWidth="6" /><path d="M38 102h64" stroke="#2b2f36" strokeWidth="3" opacity=".4" /><path d="M44 58l10 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <path d="M28 154h84l8 14H20z" fill="#2b2f36" /><rect x="16" y="168" width="108" height="12" rx="3" fill="#3c424c" /><path d="M0 194q35-14 70 0t70 0" stroke="#d9dee5" strokeWidth="8" fill="none" strokeLinecap="round" opacity=".5" />
    </svg>
  ),
};

// Bilgisayardan eklenen eşyalar masada çerçeveli bir fotoğraf olarak durur.
export const artOf = (it) => ART[it.id] ?? (
  <svg viewBox="0 0 170 180"><path d="M100 130l44 46h-20l-40-40z" fill="#65301d" /><rect x="6" y="4" width="154" height="168" rx="8" fill={it.bg} /><path d="M144 4h8q8 0 8 8v152q0 8-8 8h-8z" fill="#000" opacity=".2" /><rect x="20" y="18" width="122" height="140" fill={W} />
    {it.photos?.[0] ? <image href={`./${it.photos[0].src}`} x="28" y="26" width="106" height="108" preserveAspectRatio="xMidYMid slice" /> : <><rect x="28" y="26" width="106" height="108" fill="#ecc9cf" /><path d="M28 134l34-46 22 26 16-18 34 38z" fill={it.bg} /><circle cx="108" cy="54" r="11" fill="#ffd166" /></>}<rect x="46" y="143" width="70" height="6" rx="3" fill={K} opacity=".35" /></svg>
);

/* Lokum'un yüzü: sahnede, telefonda ve finalde aynı çizim kullanılıyor. */
const LOKUM = { ear: '#5d4f4a', inn: '#8b7871', fur: 'url(#fur)', side: '#6a5b55', str: '#51443f', ring: '#4a3d39', eye: 'url(#eye)', lid: '#6a5b55', mouth: 'M0 22v8M-22 46Q-12 30 0 30T22 46' };
const SEMS = { ear: '#d9741f', inn: '#f7b89a', fur: 'url(#sfur)', side: '#d9741f', str: '#b0520f', ring: '#a84c10', eye: 'url(#seye)', lid: '#ec8b38', mouth: 'M0 22v9M-20 30Q-11 42 0 31Q11 42 20 30' };
export function CatFace({ id = 'f', c = LOKUM }) {
  return (
    <g>
      <path d="M-62-40Q-78-78-52-74-34-72-26-56zM62-40Q78-78 52-74 34-72 26-56z" fill={c.ear} /><path d="M-60-44q-10-24 8-22 12 2 18 14zM60-44q10-24-8-22-12 2-18 14z" fill={c.inn} />
      <path d="M0-66C48-68 82-36 82 6 82 46 46 62 0 62S-82 46-82 6C-82-36-48-68 0-66z" fill={c.fur} /><path d="M34-60C66-48 82-24 82 6 82 46 46 62 0 62 60 48 70-10 34-60z" fill={c.side} />
      <g stroke={c.str} strokeWidth="6" strokeLinecap="round" fill="none"><path d="M0-62v24M-15-60q0 14 3 20M15-60q0 14-3 20M-78-4q10 0 16 4M78-4q-10 0-16 4M-76 14q9-2 15 1M76 14q-9-2-15 1" /></g>
      <path d="M0 12C-28 10-46 24-42 40-34 56-16 60 0 60S34 56 42 40C46 24 28 10 0 12z" fill="url(#cream)" />
      {[-36, 36].map((x, i) => (
        <g key={x}><clipPath id={`${id}${i}`}><circle cx={x} cy="-8" r="21" /></clipPath><circle cx={x} cy="-8" r="24" fill={c.ring} /><g clipPath={`url(#${id}${i})`}><circle cx={x} cy="-8" r="21" fill={c.eye} /><g className="pupil"><circle className="iris" cx={x} cy="-8" r="13" fill="#1d1216" /><circle cx={x - 5} cy="-14" r="4" fill="#fff" /></g><rect className="lid" x={x - 24} y="-54" width="48" height="24" fill={c.lid} /></g></g>
      ))}
      <g fill="none" stroke="#2f2421" strokeWidth="5" strokeLinecap="round"><path className="nap" opacity="0" d="M-52-8q16 13 32 0M20-8q16 13 32 0" /><path className="joy" opacity="0" d="M-52-2q16-17 32 0M20-2q16-17 32 0" /></g>
      <path d="M-9 10h18q0 6-9 12-9-6-9-12z" fill="#c4546a" /><path className="mouth" d={c.mouth} fill="none" stroke="#4a3032" strokeWidth="4" strokeLinecap="round" />
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".85"><path d="M-40 28l-54-6M-40 34l-56 6M-38 40l-48 18M40 28l54-6M40 34l56 6M38 40l48 18" /></g>
    </g>
  );
}

export function Cat(props) {
  const leg = (x, c, n) => <g className={`leg l${n}`} key={n}><rect x={x} y="196" width="30" height="74" rx="15" fill={c} /><ellipse cx={x + 18} cy="265" rx="19" ry="11" fill={n % 2 ? 'url(#cream)' : '#a89085'} /></g>;
  return (
    <svg viewBox="0 0 310 290" {...props}><ellipse cx="146" cy="272" rx="150" ry="17" fill="url(#shade0)" /><ellipse cx="146" cy="272" rx="110" ry="9" fill="url(#shade0)" />
      <path className="tail" d="M52 190Q6 180 14 120T34 66" fill="none" stroke="#6a5b55" strokeWidth="24" strokeLinecap="round" />
      {leg(66, 'url(#furD)', 0)}{leg(176, 'url(#furD)', 2)}
      <g className="body"><path d="M36 196C32 138 84 126 140 130 196 126 236 150 232 200 228 238 190 244 134 244 74 246 38 240 36 196z" fill="url(#fur)" /><path d="M60 226q70 16 150-4-14 22-76 22-56 0-74-18z" fill="url(#cream)" /><g stroke="#51443f" strokeWidth="9" strokeLinecap="round" fill="none"><path d="M78 142q-10 20-4 42M106 134q-10 22-4 46M134 132q-8 22-2 44" /></g></g>
      {leg(44, 'url(#leg)', 1)}{leg(196, 'url(#leg)', 3)}
      <g className="head"><g transform="translate(212 118)"><path d="M-46 50Q0 78 46 50l4 13Q0 92-50 63z" fill="#c8203f" /><g className="bell"><circle cx="0" cy="80" r="11" fill="#ffd166" /><path d="M-6 82h12M0 82v7" stroke="#8a5a10" strokeWidth="3" /></g><CatFace id="w" /></g></g>
    </svg>
  );
}

export function Clock({ handsRef }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="53" r="45" fill="#3a0f22" opacity=".25" /><circle cx="50" cy="50" r="46" fill="#c8203f" /><circle cx="50" cy="50" r="38" fill="#fff6ea" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={i % 3 ? 'M50 16v4' : 'M50 16v8'} stroke="#3a0f22" strokeWidth="3" transform={`rotate(${i * 30} 50 50)`} />)}
      <g ref={handsRef} stroke="#3a0f22" strokeLinecap="round"><path className="hh" d="M50 50V33" strokeWidth="6" /><path className="mh" d="M50 50V23" strokeWidth="4" /></g><circle cx="50" cy="50" r="4" fill="#c8203f" /></svg>
  );
}

/* Şemsettin: Melis'in turuncu kedisi. Lokum'la aynı çizgi, oturur; "live" iken patisini yalar, kuyruğunu oynatır. */
export const PAWS = { a: ['M74 170Q66 212 72 250', 'M74 170Q44 178 20 172'], b: ['M122 170Q130 212 124 250', 'M122 170Q158 166 116 134'] };
export function Semsettin({ live, api }) {
  const root = useRef(), id = 's' + useId().replace(/\W/g, '');
  useGSAP(() => {
    if (!live || RM) return;
    gsap.to('.stail', { attr: { d: 'M150 236C204 232 196 186 172 180' }, duration: 1.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.sbody', { scaleY: 1.02, transformOrigin: '50% 100%', duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    const eyes = (shut, tl, at) => tl.to('.lid', { y: shut ? 24 : 0, attr: { height: shut ? 48 : 24 }, duration: 0.14 }, at).to('.joy', { opacity: shut ? 1 : 0, duration: 0.14 }, at);
    // Yalanma: pati ağza kalkar, dil dört kez geçer, pati iner.
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.2, delay: 1.5 });
    tl.to('.pb path', { attr: { d: PAWS.b[1] }, duration: 0.45, ease: 'power2.inOut' }, 0).to('.pb ellipse', { attr: { cx: 114, cy: 134 }, duration: 0.45, ease: 'power2.inOut' }, 0)
      .to('.shead', { rotation: 7, y: 6, svgOrigin: '98 130', duration: 0.45, ease: 'power2.inOut' }, 0);
    eyes(true, tl, 0.4);
    tl.set('.tongue', { opacity: 1 }, 0.5);
    for (let i = 0; i < 4; i++) tl.fromTo('.tongue', { scaleY: 0.4 }, { scaleY: 1.25, transformOrigin: '50% 0%', duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, 0.55 + i * 0.46)
      .to('.shead', { y: 11, rotation: 10, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.55 + i * 0.46);
    tl.set('.tongue', { opacity: 0 }, 2.4).to('.pb path', { attr: { d: PAWS.b[0] }, duration: 0.4, ease: 'power2.inOut' }, 2.45).to('.pb ellipse', { attr: { cx: 126, cy: 256 }, duration: 0.4, ease: 'power2.inOut' }, 2.45)
      .to('.shead', { rotation: 0, y: 0, duration: 0.4, ease: 'power2.inOut' }, 2.45);
    eyes(false, tl, 2.6);
    if (api) api.current = { lick: tl };
  }, { scope: root });
  const paw = (k, x) => <g className={`p${k}`}><path d={PAWS[k][0]} fill="none" stroke="url(#sfur)" strokeWidth="31" strokeLinecap="round" /><ellipse cx={x} cy="256" rx="20" ry="13" fill="url(#cream)" /></g>;
  return (
    <svg ref={root} viewBox="0 0 200 270"><ellipse cx="100" cy="258" rx="96" ry="12" fill="url(#shade0)" />
      <path className="stail" d="M150 236C206 238 208 196 184 176" fill="none" stroke="#d9741f" strokeWidth="23" strokeLinecap="round" />
      <g className="sbody"><path d="M98 108c-44 0-66 58-68 104-1 32 14 46 40 46h56c26 0 41-14 40-46-2-46-24-104-68-104z" fill="url(#sfur)" /><path d="M98 138c-20 0-32 30-32 62 0 30 12 50 32 50s32-20 32-50c0-32-12-62-32-62z" fill="url(#cream)" /><g stroke="#b0520f" strokeWidth="8" strokeLinecap="round" fill="none"><path d="M36 186q12 0 18 7M31 210q12-1 19 6M160 186q-12 0-18 7M165 210q-12-1-19 6" /></g></g>
      {paw('a', 70)}
      <g className="shead"><path d="M52 128Q98 158 144 128l4 13Q98 172 48 141z" fill="#2f8f8a" /><circle cx="98" cy="160" r="11" fill="#ffd166" /><path d="M93 157h10v6h-6l-4 4z" fill="#8a5a10" /><g transform="translate(98 78)"><CatFace id={id} c={SEMS} /><path className="tongue" opacity="0" d="M-9 32h18v9q0 9-9 9t-9-9z" fill="#ee7d8b" stroke="#b9485a" strokeWidth="2" /></g></g>
      {paw('b', 126)}
    </svg>
  );
}
