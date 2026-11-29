# Zoé · Mon carnet spirituel

Une lettre de Jésus, la Parole, la Bible en un an et la prière, chaque jour de l'année. Publié par SEMEA Éditions.

L'app fonctionne dans le navigateur, s'installe sur l'écran d'accueil comme une vraie application, et marche hors ligne après la première ouverture.

## Mettre Zoé en ligne avec GitHub Pages

1. **Crée un compte** sur github.com (gratuit) si tu n'en as pas.
2. **Crée un dépôt** : bouton « New repository », nom `zoe`, visibilité **Public**, puis « Create repository ».
3. **Envoie les fichiers** : sur la page du dépôt, clique « uploading an existing file », puis glisse **tout le contenu** de ce dossier (index.html, sw.js, manifest.webmanifest, les fichiers tome, plan.json et les dossiers bible, icons, audio). Clique « Commit changes ».
4. **Active GitHub Pages** : onglet « Settings », menu « Pages », section « Build and deployment » : Source = « Deploy from a branch », Branch = `main` et dossier `/ (root)`, puis « Save ».
5. **Attends une à deux minutes.** L'adresse de l'app s'affiche en haut de la page Pages : `https://TON-NOM.github.io/zoe/`.

## Installer Zoé sur un téléphone

- **Android (Chrome)** : ouvre l'adresse, puis menu ⋮ et « Ajouter à l'écran d'accueil » ou « Installer l'application ».
- **iPhone (Safari)** : ouvre l'adresse, bouton Partager, puis « Sur l'écran d'accueil ».

L'icône Zoé apparaît comme une application. Après la première ouverture, le carnet du jour, le plan de lecture et les livres de la Bible déjà ouverts restent disponibles sans connexion.

## Mettre à jour l'app

Remplace les fichiers modifiés dans le dépôt (même méthode qu'à l'étape 3). Pour que les téléphones prennent la nouvelle version, change aussi la ligne `const VERSION='zoe-v1';` dans `sw.js` (par exemple `zoe-v2`).

## Contenu

| Fichier | Contenu |
| --- | --- |
| `tome1.json` à `tome4.json` | Les 365 journées (versets Louis Segond 1910 pour janvier à mars, Darby pour avril à décembre) |
| `plan.json` | La Bible en un an : 1 189 chapitres sur 365 jours |
| `bible/` | Bible J. N. Darby, traduction française de 1885, domaine public |
| `audio/` | Facultatif : instrumentaux gospel libres de droits (voir `audio/LISEZ-MOI.md`) |

Photos de fond : Freepik.

## Comptes Zoé

Le compte est facultatif. Sans compte, tout reste sur le téléphone. Avec un compte (Google, Facebook ou lien magique par email), le carnet entier, journal compris, est sauvegardé dans Supabase (projet `zoe`, Paris) et protégé par RLS : chacun ne lit que son propre carnet. Réglages à faire une fois : voir `GUIDE-COMPTES.md`. Politique : `confidentialite.html`.
