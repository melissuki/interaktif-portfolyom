// Ziyaretçinin bulunduğu yerin havası (Open-Meteo). Konum izni istenmez.
import { useEffect, useState } from 'react';
const KEY = 'hava', AGE = 30 * 60e3;
const kind = (c) => (c <= 1 ? 'clear' : c <= 3 ? 'clouds' : c <= 48 ? 'fog' : c >= 95 ? 'storm' : (c >= 71 && c <= 77) || c === 85 || c === 86 ? 'snow' : 'rain');
const FAKE = { gunes: 'clear', bulut: 'clouds', sis: 'fog', yagmur: 'rain', kar: 'snow', firtina: 'storm' }[new URLSearchParams(location.search).get('hava')]; // deneme için: ?hava=kar
const get = async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout(6000) }); if (!r.ok) throw 0; return r.json(); };

async function load() {
  const old = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (old && Date.now() - old.at < AGE) return old;
  let w;
  try { w = await get('./api/weather'); } // canlı sitede yaklaşık konumu sunucu bilir
  catch { // yerelde: saat diliminin şehri
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; if (!/^[A-Z][a-z]+\//.test(tz) || tz.startsWith('Etc/')) return null;
    const name = tz.split('/').at(-1).replaceAll('_', ' '), g = await get(`https://geocoding-api.open-meteo.com/v1/search?count=5&name=${encodeURIComponent(name)}`), c = g.results?.find((r) => r.timezone === tz); if (!c) return null;
    const d = await get(`https://api.open-meteo.com/v1/forecast?latitude=${c.latitude.toFixed(1)}&longitude=${c.longitude.toFixed(1)}&current=temperature_2m,weather_code,is_day`);
    w = { code: d.current.weather_code, temp: d.current.temperature_2m, day: d.current.is_day };
  }
  if (typeof w?.code !== 'number') return null;
  const v = { kind: kind(w.code), temp: Math.round(w.temp), day: !!w.day, at: Date.now() }; sessionStorage.setItem(KEY, JSON.stringify(v)); return v;
}
export function useWeather() {
  const [w, set] = useState(FAKE ? { kind: FAKE, temp: FAKE === 'snow' ? -1 : 12, day: true } : null);
  useEffect(() => { if (FAKE) return; let live = true; const f = () => load().then((v) => live && v && set(v)).catch(() => {}); f(); const i = setInterval(f, AGE); return () => { live = false; clearInterval(i); }; }, []);
  return w;
}
const S = (tr, en, es) => ({ tr, en, es });
// Girişte, ziyaretçinin havasını odaya bağlayan cümle.
export function weatherLine(w, night) {
  if (!w) return null; const t = `${w.temp}°`;
  return {
    clear: night || !w.day ? S(`Senin oralarda hava açık, ${t}.`, `The sky is clear where you are, ${t}.`, `Donde estás el cielo está despejado, ${t}.`) : S(`Senin oralarda hava güneşli, ${t}. Odaya da güneş doldu.`, `It is sunny where you are, ${t}. This room is too.`, `Donde estás hace sol, ${t}. Aquí también.`),
    clouds: S(`Senin oralarda hava bulutlu, ${t}. Burada da.`, `It is cloudy where you are, ${t}. Here too.`, `Donde estás está nublado, ${t}. Aquí también.`),
    fog: S(`Senin oralarda sis var, ${t}. Deniz zor seçiliyor.`, `It is foggy where you are, ${t}. The sea is hard to see.`, `Donde estás hay niebla, ${t}. Apenas se ve el mar.`),
    rain: S(`Senin oralarda yağmur var, ${t}. Bizim camlara da vuruyor.`, `It is raining where you are, ${t}. It taps on our windows too.`, `Donde estás llueve, ${t}. También golpea nuestras ventanas.`),
    snow: S(`Senin oralarda kar var, ${t}. Bahçe de beyaz oldu.`, `It is snowing where you are, ${t}. The garden went white too.`, `Donde estás nieva, ${t}. El jardín también está blanco.`),
    storm: S(`Senin oralarda fırtına var, ${t}. Lokum hiç memnun değil.`, `There is a storm where you are, ${t}. Lokum is not pleased.`, `Donde estás hay tormenta, ${t}. A Lokum no le gusta nada.`),
  }[w.kind];
}
