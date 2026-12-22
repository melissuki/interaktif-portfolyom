// Günlük iki yerden gelir: repodaki custom.json ve canlı panelden yazılanların durduğu veritabanı. Aynı kimlikte veritabanı geçerlidir; "gone" silinmiş demektir.
export const mergePosts = (file = [], db = []) => { const ids = new Set(db.map((p) => p.id)); return [...file.filter((p) => !ids.has(p.id)), ...db.filter((p) => !p.gone)]; };
