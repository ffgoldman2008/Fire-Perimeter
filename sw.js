// Lets the app open with no signal after one online visit. Network first, cache as backup.
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const FILES = ['./', 'index.html', CDN + 'leaflet.min.css', CDN + 'leaflet.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open('fp-v1').then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
