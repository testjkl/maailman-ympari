// Change version whenever the published game files change.
const PREFIX = 'maailman-ympari:' + self.registration.scope + ':';
const CACHE = PREFIX + 'd63ac65309e5';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    if (request.mode === 'navigate') {
      const cached = await cache.match('./index.html');
      if (cached) return cached;
    }
    const cached = await cache.match(request);
    if (cached) return cached;
    return fetch(request);
  }));
});
