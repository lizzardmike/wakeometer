// Lets the game open without a connection. The network always goes first, so players get new versions at once.
const CACHE = 'wakeometer-1', FILES = ['./', 'icon.png', 'icon-192.png', 'icon-maskable.png', 'manifest.webmanifest'];
const OURS = new Set(FILES.map(f => new URL(f, self.registration.scope).href));
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('wakeometer-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), key = u.origin + u.pathname;
  if (e.request.method !== 'GET' || !OURS.has(key)) return; // counting and everything else goes straight past
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(key);
    const net = fetch(e.request).then(r => { if (r.ok) e.waitUntil(cache.put(key, r.clone())); return r });
    if (!saved) return net;
    // On a slow line the saved copy opens after three seconds.
    return Promise.race([net.catch(() => saved), new Promise(r => setTimeout(r, 3000, saved))]);
  })());
});
