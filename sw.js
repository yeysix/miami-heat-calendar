const CACHE = 'heat-calendar-v2';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    ASSETS.map(asset => new Request(asset, { cache: 'reload' }))
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.delete('heat-calendar-v1'));
});

self.addEventListener('fetch', event => {
  event.respondWith(caches.open(CACHE).then(cache =>
    cache.match(event.request).then(response => response || fetch(event.request))
  ));
});
