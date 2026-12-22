// Efektler WebAudio ile kodda üretiliyor; arka plan şarkısı public/muzik.m4a dosyasından geliyor.
let ctx, master, fx, music, rainGain, on = false, rainy = false, timer, next = 0, off, song, loading;
// Tarayıcı sesi uyuttuysa (sekme değişti, telefon çaldı) ilk dokunuşta uyanır.
const wake = () => { if (on && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {}); };
const onHide = () => { if (on) document.hidden ? ctx.suspend() : wake(); };
function build() {
  ctx = new AudioContext();
  master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  fx = ctx.createGain(); fx.connect(master);
  music = ctx.createGain(); music.gain.value = 0.6; music.connect(master);
  // Yağmur sesi: döngüde filtreli gürültü
  const n = ctx.sampleRate * 3, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(); src.buffer = buf; src.loop = true; hp.type = 'highpass'; hp.frequency.value = 700; lp.type = 'lowpass'; lp.frequency.value = 4200;
  rainGain = ctx.createGain(); rainGain.gain.value = 0; src.connect(hp).connect(lp).connect(rainGain).connect(master); src.start();
  document.addEventListener('visibilitychange', onHide); addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);
}
// Kapatınca çalan her şey yumuşakça susar; açınca müzik başlar.
export async function setSound(v) {
  on = v; clearTimeout(off);
  if (!v) { if (!ctx) return; clearInterval(timer); timer = 0; fade(master, 0, 0.12); off = setTimeout(() => ctx.suspend(), 500); // şarkı kaldığı yerde bekler
    return; }
  if (!ctx) build();
  ctx.resume().catch(() => {});
  fade(master, 1, 0.25); fade(rainGain, rainy ? 0.05 : 0, 1);
  loading ??= load(); timer ||= setInterval(loop, 1000);
}
// Video oynarken şarkı susar, bitince geri gelir.
export const duck = (v) => { if (ctx) fade(music, v ? 0 : 0.6, 0.2); };
export const setRain = (v) => { rainy = v; if (ctx) fade(rainGain, v ? 0.05 : 0, 1); };
const fade = (g, v, t) => { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(v, ctx.currentTime, t); };

// Arka plan şarkısı: public/muzik.m4a. Her tur, bitenin son iki saniyesinin üstüne biner; başa sarma duyulmaz.
async function load() {
  try { const r = await fetch('./muzik.m4a'); if (!r.ok) throw 0; song = await ctx.decodeAudioData(await r.arrayBuffer()); } catch { loading = null; return; } // şarkı gelmezse efektler yine çalışır
  loop();
}
function loop() {
  if (!song || ctx.state === 'closed' || next > ctx.currentTime + 5) return;
  const s = ctx.createBufferSource(), t = Math.max(next, ctx.currentTime + 0.05); s.buffer = song; s.connect(music); s.start(t); next = t + song.duration - 2;
}

function tone(f0, f1, dur, type = 'sine', vol = 0.15, delay = 0) {
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(fx); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, freq, vol = 0.3, delay = 0) {
  const n = ctx.sampleRate * dur, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
  s.connect(f).connect(g).connect(fx); s.start(ctx.currentTime + delay);
}
const S = {
  scrape: () => noise(0.25, 900, 0.25),
  whistle: () => tone(1100, 260, 0.5, 'sine', 0.06),
  crash: () => { noise(0.5, 2600, 0.5); tone(150, 45, 0.3, 'triangle', 0.4); [2100, 2900, 3500].forEach((f, i) => tone(f, f * 0.9, 0.35, 'sine', 0.05, 0.03 + i * 0.05)); },
  page: () => { noise(0.34, 2300, 0.13); noise(0.2, 4200, 0.07, 0.42); },
  pop: () => tone(320, 640, 0.09, 'sine', 0.14),
  bell: () => { tone(2400, 2350, 0.5, 'sine', 0.06); tone(3620, 3600, 0.35, 'sine', 0.03); },
  meow: () => { tone(520, 880, 0.18, 'sawtooth', 0.05); tone(880, 430, 0.42, 'sawtooth', 0.05, 0.17); },
  purr: () => { // 25 titreşimli alçak mırıltı
    const t = ctx.currentTime, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), a = ctx.createOscillator(), m = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = 52; f.type = 'lowpass'; f.frequency.value = 260; a.frequency.value = 25; m.gain.value = 0.09;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.25); g.gain.linearRampToValueAtTime(0.09, t + 0.9); g.gain.linearRampToValueAtTime(0, t + 1.6);
    const v = ctx.createGain(); v.gain.value = 0.7; a.connect(m).connect(v.gain); o.connect(f).connect(v).connect(g).connect(fx); o.start(t); a.start(t); o.stop(t + 1.65); a.stop(t + 1.65);
  },
  bad: () => tone(180, 90, 0.35, 'square', 0.07),
  tick: () => noise(0.04, 3200, 0.2),
};
export const play = (n) => { if (on && ctx) S[n]?.(); };

// Geliştirirken dosya yenilenince yeni motor önce eskisini kapatır; yoksa düğmenin ulaşamadığı ikinci bir müzik çalmayı sürdürür.
if (import.meta.env.DEV) {
  const old = window.__lokumSes?.();
  window.__lokumSes = () => {
    const was = { on, rainy }; on = false; clearInterval(timer); clearTimeout(off);
    if (ctx) { document.removeEventListener('visibilitychange', onHide); removeEventListener('pointerdown', wake, true); removeEventListener('keydown', wake, true); ctx.close(); }
    return was;
  };
  if (old) { rainy = old.rainy; if (old.on) setSound(true); }
}
