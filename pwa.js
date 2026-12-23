(() => {
  let installPrompt, registration;
  const status = document.getElementById('offline-status');
  const button = document.getElementById('install-app');
  const help = document.getElementById('install-help');
  const update = document.getElementById('update-app');
  let ready = false;
  const showStatus = () => { status.textContent = ready ? (navigator.onLine ? '✓ Carnet prêt hors connexion' : '✓ Mode hors connexion · carnet disponible') : (navigator.onLine ? 'Préparation du carnet hors connexion…' : 'Hors connexion · préparation non confirmée'); };
  const check = () => {
    const worker = navigator.serviceWorker.controller || registration?.active;
    if (!worker) return;
    const channel = new MessageChannel();
    channel.port1.onmessage = event => { ready = !!event.data.ready; showStatus(); channel.port1.close(); };
    worker.postMessage('CHECK_OFFLINE', [channel.port2]);
  };
  window.addEventListener('online', () => { showStatus(); check(); });
  window.addEventListener('offline', showStatus);
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; button.textContent = 'Installer l’application'; });
  window.addEventListener('appinstalled', () => { installPrompt = null; button.textContent = 'Application installée · aide'; });
  button.addEventListener('click', async () => {
    if (installPrompt) { const prompt = installPrompt; installPrompt = null; await prompt.prompt(); await prompt.userChoice; }
    else help.showModal();
  });
  document.getElementById('close-install-help').addEventListener('click', () => help.close());
  update.addEventListener('click', () => { registration?.waiting?.postMessage('ACTIVATE_UPDATE'); });
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) button.textContent = 'Application installée · aide';
  if (!('serviceWorker' in navigator)) { status.textContent = 'Hors connexion non disponible dans ce navigateur.'; return; }
  let updating = false;
  update.addEventListener('click', () => { updating = true; });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (updating) location.reload(); else check(); });
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(reg => {
    registration = reg;
    const waiting = () => { update.hidden = !reg.waiting; };
    waiting();
    reg.addEventListener('updatefound', () => { const worker = reg.installing; worker?.addEventListener('statechange', () => { if (worker.state === 'installed') { waiting(); check(); } }); });
    navigator.serviceWorker.ready.then(check);
  }).catch(() => { status.textContent = 'Préparation hors connexion impossible. Réessayez en ligne dans votre navigateur.'; });
  showStatus();
})();
