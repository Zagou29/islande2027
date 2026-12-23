// Le périmètre est celui du service worker, y compris dans un sous-dossier.
const BASE = new URL('./', self.location.href);
const CACHE_PREFIX = 'islande-shell-portable:' + BASE.href + ':';
const CACHE = CACHE_PREFIX + 'v2';
const FILES = ['./', 'index.html', 'style.css?v=blue-1', 'app.js', 'pwa.js', 'feedback.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']
  .map(path => new URL(path, BASE).href);
const HOME = BASE.href;
const INDEX = new URL('index.html', BASE).href;

self.addEventListener('install', event => event.waitUntil((async () => {
  const responses = await Promise.all(FILES.map(async url => {
    const response = await fetch(new Request(url, {cache:'reload', credentials:'same-origin'}));
    if (!response.ok || response.redirected || new URL(response.url).origin !== BASE.origin)
      throw new Error('Ressource inaccessible : ' + url);
    if ((url === HOME || url === INDEX) && !(await response.clone().text()).includes('src="app.js"'))
      throw new Error('Page de connexion non mise en cache');
    return response;
  }));
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map((url, index) => cache.put(url, responses[index])));
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

self.addEventListener('message', event => {
  if (event.data === 'ACTIVATE_UPDATE') self.skipWaiting();
  if (event.data === 'CHECK_OFFLINE') event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const ready = (await Promise.all(FILES.map(url => cache.match(url)))).every(Boolean);
    event.ports[0]?.postMessage({ready});
  })());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== BASE.origin) return;
  const page = url.pathname === BASE.pathname || url.pathname === new URL(INDEX).pathname;
  if (event.request.mode === 'navigate' && page) {
    event.respondWith((async () => {
      try { return await fetch(event.request); }
      catch { return await (await caches.open(CACHE)).match(HOME) || Response.error(); }
    })());
  } else if (FILES.includes(url.href)) {
    event.respondWith((async () => (await (await caches.open(CACHE)).match(url.href)) || fetch(event.request))());
  }
});
