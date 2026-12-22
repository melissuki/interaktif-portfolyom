// Melis'in kendi seçtiği durum. Seçim yoksa saate göre görünür (time.js).
import { useEffect, useState } from 'react';
import { notesApi } from './notesApi.js';
export function useStatus() {
  const [s, setS] = useState(null);
  useEffect(() => {
    const load = () => { if (!document.hidden) notesApi('durum').then((r) => setS(r.state)).catch(() => {}); }, i = setInterval(load, 45000);
    load(); document.addEventListener('visibilitychange', load); addEventListener('lokum-durum', load);
    return () => { clearInterval(i); document.removeEventListener('visibilitychange', load); removeEventListener('lokum-durum', load); };
  }, []);
  return s;
}
// Masada süresi dolunca artık çalışıyor görünmez; unutulan bir durum ziyaretçiyi yanıltmasın.
export function whereNow(s, time) {
  if (!s || s.mode === 'auto') return { where: time.where, real: false };
  if (s.mode === 'home' && s.until < Date.now()) return { where: time.where === 'sleep' ? 'sleep' : 'out', real: false };
  return { where: s.mode, real: true, note: s.note };
}
