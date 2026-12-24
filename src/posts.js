// Günlük iki yerden gelir: repodaki custom.json ve canlı panelden yazılanların durduğu veritabanı. Aynı kimlikte veritabanı geçerlidir; "gone" silinmiş demektir.
// Repodaki bir yazının "yerine" alanı, veritabanındaki eski bir yazının yerini aldığını söyler: o eski yazı gösterilmez.
export const mergePosts = (file = [], db = []) => {
  const ids = new Set(db.map((p) => p.id)), eski = new Set(file.map((p) => p.yerine).filter(Boolean));
  return [...file.filter((p) => !ids.has(p.id)), ...db.filter((p) => !p.gone && !eski.has(p.id))];
};
