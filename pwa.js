(() => {
  // Variables conservées pendant toute la durée de la page : invite d’installation et inscription du service worker.
  let installPrompt, registration;
  const status = document.getElementById('offline-status');
  const button = document.getElementById('install-app');
  const help = document.getElementById('install-help');
  const update = document.getElementById('update-app');
  let ready = false;
  // Met à jour le message selon la disponibilité du cache hors connexion et l’état du réseau.
  const showStatus = () => { status.textContent = ready ? (navigator.onLine ? '✓ Carnet prêt hors connexion' : '✓ Mode hors connexion · carnet disponible') : (navigator.onLine ? 'Préparation du carnet hors connexion…' : 'Hors connexion · préparation non confirmée'); };
  // Demande au service worker si tous les fichiers nécessaires sont présents dans son cache.
  const check = () => {
    const worker = navigator.serviceWorker.controller || registration?.active;
    if (!worker) return;
    const channel = new MessageChannel();
    // Le service worker renvoie sa réponse par ce canal de communication dédié.
    channel.port1.onmessage = event => { ready = !!event.data.ready; showStatus(); channel.port1.close(); };
    worker.postMessage('CHECK_OFFLINE', [channel.port2]);
  };
  // Recontrôle le cache au retour du réseau ; hors connexion, rafraîchit simplement le message.
  window.addEventListener('online', () => { showStatus(); check(); });
  window.addEventListener('offline', showStatus);
  // Le navigateur propose l’installation : conserve son invite pour le clic de l’utilisateur.
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; button.textContent = 'Installer l’application'; });
  // Après installation, retire l’invite et transforme le bouton en accès à l’aide.
  window.addEventListener('appinstalled', () => { installPrompt = null; button.textContent = 'Application installée · aide'; });
  // Lance l’invite native si elle est disponible ; sinon, affiche les instructions d’installation.
  button.addEventListener('click', async () => {
    if (installPrompt) { const prompt = installPrompt; installPrompt = null; await prompt.prompt(); await prompt.userChoice; }
    else help.showModal();
  });
  // Ferme la fenêtre d’aide à l’installation.
  document.getElementById('close-install-help').addEventListener('click', () => help.close());
  // Demande au nouveau service worker en attente de prendre le relais.
  update.addEventListener('click', () => { registration?.waiting?.postMessage('ACTIVATE_UPDATE'); });
  // Ajuste le libellé si le site est déjà ouvert comme application installée.
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) button.textContent = 'Application installée · aide';
  // Sans prise en charge des service workers, le site reste utilisable mais pas hors connexion.
  if (!('serviceWorker' in navigator)) { status.textContent = 'Hors connexion non disponible dans ce navigateur.'; return; }
  let updating = false;
  // Mémorise le clic de mise à jour pour recharger la page lorsque le nouveau worker la contrôle.
  update.addEventListener('click', () => { updating = true; });
  // Après changement de worker, recharge si l’utilisateur a demandé la mise à jour ; sinon revérifie le cache.
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (updating) location.reload(); else check(); });
  // Enregistre le service worker ; updateViaCache évite de réutiliser le cache HTTP pour vérifier sa mise à jour.
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(reg => {
    registration = reg;
    // Affiche le bouton de mise à jour uniquement lorsqu’un nouveau worker attend.
    const waiting = () => { update.hidden = !reg.waiting; };
    waiting();
    // Suit l’installation d’une nouvelle version, puis actualise le bouton et l’état hors connexion.
    reg.addEventListener('updatefound', () => { const worker = reg.installing; worker?.addEventListener('statechange', () => { if (worker.state === 'installed') { waiting(); check(); } }); });
    // Une fois le service worker actif, vérifie que le cache nécessaire est prêt.
    navigator.serviceWorker.ready.then(check);
  // Signale explicitement l’échec d’enregistrement au lieu d’indiquer que le mode hors connexion est prêt.
  }).catch(() => { status.textContent = 'Préparation hors connexion impossible. Réessayez en ligne dans votre navigateur.'; });
  // Affiche immédiatement l’état initial pendant l’installation ou la vérification du cache.
  showStatus();
})();
