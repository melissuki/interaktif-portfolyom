// Not kutusuyla konuşur; hata olursa {code} fırlatır.
export async function notesApi(act, body) {
  let r, d = null; try { r = await fetch(`./api/notes?do=${act}`, { method: body ? 'POST' : 'GET', headers: body ? { 'content-type': 'application/json', 'x-lokum': '1' } : {}, body: body && JSON.stringify(body) }); d = await r.json(); } catch { /* d boş kalır */ }
  if (!d || !r.ok) throw { code: d?.error || (r && r.status >= 500 ? 'server' : 'closed') };
  return d;
}
