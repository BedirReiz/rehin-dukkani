/* Çevrimdışı çalışma. Dosya değiştirirsen SURUM'u artır; kayıtlar etkilenmez. */
const SURUM = 'rehin-2';
const DOSYA = ['./', 'index.html', 'css/style.css', 'js/data.js', 'js/engine.js', 'js/art.js', 'js/audio.js', 'js/ui.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png', 'icons/icon-maske-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYA.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('rehin-') && x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(y => y || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))); });
