/* App shell cache: the app opens instantly and even with weak signal.
   Data always comes live from Apps Script (never cached here). */
const CACHE = 'att-shell-v6';
const SHELL = ['./', 'index.html', 'install.html', 'app.css', 'app.js', 'app-shim.js', 'demo-backend.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'logo.png', 'emblem.png', '../js/utils.js', '../js/holidays.js', '../js/leave-balance.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if(e.request.method !== 'GET' || url.origin !== location.origin) return; // Apps Script, fonts: straight to network
  // network first so updates on GitHub show up right away; cache when offline
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match(e.request)));
});
