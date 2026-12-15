// Lets the app open with no signal after one online visit. Network first, cache as backup.
const L = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const P = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const FILES = ['./', 'index.html', L + 'leaflet.min.css', L + 'leaflet.min.js', P + 'pdf.min.js', P + 'pdf.worker.min.js'];
self.addEventListener('install', e => e.waitUntil(
  caches.open('fp-v1').then(c => Promise.allSettled(FILES.map(f => c.add(f))))));
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
