// YUNQUE Kine: funciona sin internet. La página se pide primero a la red y, si no hay, sale de la copia guardada.
// Las fotos de los ejercicios y las miniaturas de los videos se guardan la primera vez que se ven.
const C = 'ykine-v2', IMG = 'ykine-img-v1', MAX_IMG = 800;
const BASE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './letra-400.woff2', './letra-600.woff2', './letra-titulo.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ykine') && x !== C && x !== IMG).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || caches.match('./index.html'))));
    return;
  }
  if (u.host === 'raw.githubusercontent.com' || u.host === 'i.ytimg.com') {
    e.respondWith(caches.open(IMG).then(c => c.match(r).then(x => x || fetch(r).then(res => {
      c.put(r, res.clone()); c.keys().then(k => { if (k.length > MAX_IMG) k.slice(0, k.length - MAX_IMG).forEach(q => c.delete(q)); });
      return res;
    }))));
  }
});
