# Islande, à notre rythme — carnet de voyage

Copie autonome de la version 4 du site ChatGPT, exportée le 23 décembre 2026.
HTML, CSS et JavaScript natifs : aucun framework, aucune compilation, aucun serveur Node.js.

## Installation sur le Mac

1. Décompresser l'archive et copier **son contenu** dans le dossier `~/Documents/github/islande-2027` (y compris `.nojekyll`, fichier caché).
2. Ouvrir ce dossier dans VS Code.
3. Pour tester, utiliser Live Server ou, dans le terminal intégré :
   ```bash
   python3 -m http.server 8000
   ```
   Ouvrir ensuite http://localhost:8000/ dans le navigateur.
   Ne pas ouvrir index.html directement depuis le Finder pour tester le mode PWA.
4. Si nécessaire, initialiser Git avec `git init -b main`, créer un premier commit et publier le dépôt sur GitHub.

## GitHub Pages

- Dans GitHub : Settings > Pages.
- Sélectionner la publication depuis une branche (Deploy from a branch), puis main et / (root).
- Attendre la publication HTTPS et ouvrir la nouvelle adresse indiquée par GitHub.
- Le carnet peut être servi à la racine d'un domaine ou dans un sous-dossier (par exemple /islande-2027/).
- Pour les mises à jour ultérieures du code, incrémenter la version du cache dans sw.js (v1, v2, etc.).

**Confidentialité :** GitHub Pages est normalement public, même pour certains dépôts privés. Le code contient le programme de voyage initial et des hypothèses personnelles. Ne pas publier de données que vous souhaitez garder privées, ni vos exports JSON privés. Conserver un dépôt privé avant de choisir un hébergement adapté.

## Récupération des données personnelles

Les modifications de votre carnet sont dans le LocalStorage de l'ancien navigateur, pas dans le dépôt source. Elles ne sont pas incluses dans l'archive.

1. Ouvrir la version ChatGPT du carnet depuis l'appareil où se trouvent les données à conserver.
2. Dans Réglages, utiliser Exporter pour obtenir le JSON.
3. Ouvrir la nouvelle adresse du carnet ; dans Réglages, utiliser Importer.
4. Vérifier les dates, les étapes, les dépenses et les réservations.

Le stockage dépend de l'adresse du site, du navigateur et de l'appareil.
Il n'y a pas de synchronisation automatique entre appareils. Conserver les exports JSON en lieu sûr et hors du dépôt public.

## Mode hors connexion

Ouvrir une première fois le carnet en ligne à son adresse HTTPS (ou sur localhost pour les tests), attendre « Carnet prêt hors connexion », puis vérifier en mode avion.
Les cartes, la météo et les sites externes restent dépendants d'Internet.

## Fichiers

- index.html : structure
- style.css : présentation
- app.js : logique et programme de voyage initial
- feedback.js : réactions des boutons
- pwa.js : installation et statut hors connexion
- sw.js : service worker et cache
- manifest.webmanifest et icons/ : configuration et icônes PWA
- .nojekyll : publication des fichiers statiques sur GitHub Pages

Cette copie conserve le contenu et les fonctions du site source, avec une adaptation des chemins PWA et du cache pour un hébergement indépendant. Le site ChatGPT d'origine n'a pas été modifié.
