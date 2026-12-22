// Yüklenen videolar: MP4/MOV olduğunu doğrular, içindeki konum ve cihaz bilgisini siler, Mac'te 720p MP4'e çevirir.
import { execFile } from 'node:child_process';
import { createWriteStream, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const TOOL = '/usr/bin/avconvert', NEST = ['moov', 'trak', 'mdia', 'minf', 'stbl'], WIPE = ['udta', 'meta', 'uuid'];
const err = (code) => Object.assign(new Error(code), { code });

// Kutuları gezer. Üstveri kutuları aynı boyda boş ("free") kutuya dönüşür; böylece videonun iç adresleri bozulmaz.
export function scrub(buf) {
  if (buf.length < 16 || buf.toString('latin1', 4, 8) !== 'ftyp') throw err('vtype');
  let video = null, moov = false;
  const blank = (at, head, end) => { buf.write('free', at + 4, 'latin1'); buf.fill(0, at + head, end); };
  const walk = (from, to) => {
    for (let at = from; at + 8 <= to;) {
      let size = buf.readUInt32BE(at), head = 8; const type = buf.toString('latin1', at + 4, at + 8);
      if (size === 1) { if (at + 16 > to) throw err('vtype'); size = Number(buf.readBigUInt64BE(at + 8)); head = 16; } else if (size === 0) { if (from > 0) break; size = to - at; }
      if (size < head || at + size > to) throw err('vtype');
      const end = at + size;
      if (type === 'moov') moov = true;
      if (WIPE.includes(type)) blank(at, head, end);
      else if (type === 'trak' && /hdlr.{8}(meta|tmcd)/s.test(buf.toString('latin1', at, Math.min(end, at + 4000)))) blank(at, head, end); // zamana bağlı konum izi
      else if (NEST.includes(type)) walk(at + head, end);
      else if (type === 'stsd' && end - at >= 24) { const c = buf.toString('latin1', at + 20, at + 24); if (/^(avc[13]|hvc1|hev1|av01|vp09|mp4v|ap..|dvh1)$/.test(c)) video = c; }
      at = end;
    }
  };
  walk(0, buf.length);
  if (!moov || !video) throw err('vtype');
  return { buf, codec: video };
}

// Geliştirme sunucusu: dosyayı diske akıtır, gerekirse çevirir, temiz MP4'ü geri verir.
export async function receive(req, max = 1e9) {
  const dir = mkdtempSync(join(tmpdir(), 'lokum-')), raw = join(dir, 'girdi.mov'), out = join(dir, 'cikti.mp4');
  try {
    const w = createWriteStream(raw); let n = 0;
    for await (const c of req) { n += c.length; if (n > max) { w.destroy(); throw err('vsize'); } if (!w.write(c)) await new Promise((r, x) => { w.once('drain', r); w.once('error', x); }); }
    await new Promise((r, x) => { w.on('error', x); w.end(r); });
    if (!existsSync(TOOL)) return readFileSync(raw);
    await new Promise((r, x) => execFile(TOOL, ['--preset', 'Preset1280x720', '--source', raw, '--output', out], { timeout: 15 * 60e3 }, (e) => (e || !existsSync(out) ? x(err('vtype')) : r())));
    return readFileSync(out);
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
