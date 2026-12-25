// Coup d'envoi : toujours la dernière version quand il y a du réseau, la dernière page vue sinon.
var C = 'coup-denvoi-1';
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(['./', 'manifest.webmanifest', 'icons/icon-180.png']); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== C; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || e.request.mode !== 'navigate') return; // les scores, logos et polices ne passent pas par ici
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(function (r) {
    if (r.ok) { var k = r.clone(); e.waitUntil(caches.open(C).then(function (c) { return c.put('./', k); })); }
    return r;
  }).catch(function () { return caches.match('./').then(function (r) { return r || Response.error(); }); }));
});
