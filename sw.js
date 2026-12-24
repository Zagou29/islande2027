// Racine du site : permet au carnet de fonctionner aussi s'il est publié dans un sous-dossier.
const BASE = new URL('./', self.location.href);
// Préfixe propre à ce site ; la version permet de créer un nouveau cache après une mise à jour.
const CACHE_PREFIX = 'islande-shell-portable:' + BASE.href + ':';
const CACHE = CACHE_PREFIX + 'v3';
// Fichiers indispensables au carnet hors connexion, convertis en URL absolues.
const FILES = ['./', 'index.html', 'style.css?v=blue-1', 'app.js', 'pwa.js', 'feedback.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']
  .map(path => new URL(path, BASE).href);
// Adresses de la page d'accueil, avec ou sans le nom explicite index.html.
const HOME = BASE.href;
const INDEX = new URL('index.html', BASE).href;

// Installation : télécharge tous les fichiers requis et les enregistre dans le nouveau cache.
// waitUntil garde l'installation en cours jusqu'à la fin des téléchargements et de la mise en cache.
self.addEventListener('install', event => event.waitUntil((async () => {
  const responses = await Promise.all(FILES.map(async url => {
    // Recharge depuis le réseau plutôt que de réutiliser un éventuel cache HTTP périmé.
    const response = await fetch(new Request(url, {cache:'reload', credentials:'same-origin'}));
    // Refuse une ressource absente, redirigée ou provenant d'un autre site.
    if (!response.ok || response.redirected || new URL(response.url).origin !== BASE.origin)
      throw new Error('Ressource inaccessible : ' + url);
    // Vérifie que l'adresse de l'accueil fournit bien la page de l'application.
    if ((url === HOME || url === INDEX) && !(await response.clone().text()).includes('src="app.js"'))
      throw new Error('Page de connexion non mise en cache');
    return response;
  }));
  // N'enregistre le cache qu'après avoir obtenu et validé tous les fichiers.
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map((url, index) => cache.put(url, responses[index])));
})()));

// Activation : supprime les anciennes versions du cache de ce site, puis prend le contrôle des pages ouvertes.
self.addEventListener('activate', event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

// Messages envoyés par pwa.js pour appliquer une mise à jour ou vérifier le mode hors connexion.
self.addEventListener('message', event => {
  // Active immédiatement le nouveau service worker, sans attendre la fermeture des anciens onglets.
  if (event.data === 'ACTIVATE_UPDATE') self.skipWaiting();
  // Indique si chaque fichier attendu est présent dans le cache courant.
  if (event.data === 'CHECK_OFFLINE') event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const ready = (await Promise.all(FILES.map(url => cache.match(url)))).every(Boolean);
    // Renvoie le résultat à la page qui a envoyé le message.
    event.ports[0]?.postMessage({ready});
  })());
});

// Interception des requêtes faites par les pages contrôlées par ce service worker.
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  // Laisse passer les requêtes autres que GET et celles vers des sites externes.
  if (event.request.method !== 'GET' || url.origin !== BASE.origin) return;
  const page = url.pathname === BASE.pathname || url.pathname === new URL(INDEX).pathname;
  if (event.request.mode === 'navigate' && page) {
    // Pour la navigation, essaie d'abord le réseau afin d'afficher la page la plus récente.
    event.respondWith((async () => {
      try { return await fetch(event.request); }
      // Hors connexion, sert la page d'accueil mise en cache.
      catch { return await (await caches.open(CACHE)).match(HOME) || Response.error(); }
    })());
  } else if (FILES.includes(url.href)) {
    // Pour les ressources de l'application, préfère le cache ; utilise le réseau si elles y manquent.
    event.respondWith((async () => (await (await caches.open(CACHE)).match(url.href)) || fetch(event.request))());
  }
});
