import { createRoot } from 'react-dom/client';
import '@fontsource/dela-gothic-one/latin.css';
import '@fontsource/dela-gothic-one/latin-ext.css';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import './styles.css';
import App from './App.jsx';
import { applyCustom, addPosts } from './content.js';
import { notesApi } from './notesApi.js';
const live = notesApi('gunluk').catch(() => null); // canlı panelden yazılan günlük; siteyi bekletmez
// Bilgisayardan eklenen içerik gelmezse site koddaki içerikle açılır.
fetch('./content/custom.json', { cache: 'no-cache', signal: AbortSignal.timeout(2500) }).then((r) => (r.ok ? r.json() : null)).then((c) => c && applyCustom(c)).catch(() => {})
  .finally(() => createRoot(document.getElementById('root')).render(<App />))
  .then(() => live).then((r) => { if (r?.posts?.length) { addPosts(r.posts); dispatchEvent(new Event('gunluk')); } });
