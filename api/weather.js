// Vercel fonksiyonu: ziyaretçinin yaklaşık konumunu Vercel başlıklarından alır, hiçbir yere kaydetmez.
export async function GET(req) {
  const la = parseFloat(req.headers.get('x-vercel-ip-latitude')), lo = parseFloat(req.headers.get('x-vercel-ip-longitude'));
  const out = (status, b) => new Response(JSON.stringify(b), { status, headers: { 'content-type': 'application/json', 'cache-control': 'private, max-age=900' } });
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return out(404, {});
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la.toFixed(1)}&longitude=${lo.toFixed(1)}&current=temperature_2m,weather_code,is_day`, { signal: AbortSignal.timeout(5000) }), d = await r.json();
    return out(200, { code: d.current.weather_code, temp: d.current.temperature_2m, day: d.current.is_day });
  } catch { return out(502, {}); }
}
