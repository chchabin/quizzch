# QuizzCh — Éditeur de quiz interactif

Créez des quiz interactifs exportables en HTML autonome, avec envoi automatique des résultats vers Google Sheets.

## Fonctionnalités

- **6 types de questions** : QCM unique, QCM multiple, Vrai/Faux, Texte libre, Texte à trou, Association
- **Images** dans les questions (PNG, JPG, SVG) — encodées en base64 dans le HTML exporté
- **3 modes de correction** : immédiate, après réponse, en fin de quiz
- **Chronomètre global** configurable (h/min/sec)
- **Envoi silencieux** des résultats vers Google Sheets
- **Sauvegarde JSON** du quiz dans le dossier `sauvegarde/`
- **Export HTML autonome** — 1 seul fichier, CSS inclus, aucun serveur requis

## Utilisation en local

Ouvrez simplement `index.html` dans votre navigateur. Aucune installation requise.

## Déploiement sur GitHub Pages

1. Forkez ou clonez ce dépôt
2. Activez **GitHub Pages** dans Settings → Pages → Source : `main` / `/ (root)`
3. L'application est accessible sur `https://votre-nom.github.io/quizzch/`

## Configuration Google Sheets

1. Créez un Google Sheet
2. **Extensions → Apps Script** → copiez le contenu de `google_apps_script.js`
3. **Déployer → Nouvelle application web** → accès : Tout le monde
4. Copiez l'URL et collez-la dans **Paramètres → Envoi des résultats**

## Structure du projet

```
quizzch/
├── index.html          ← Éditeur principal
├── style.css           ← Styles de l'éditeur
├── editor.js           ← Logique de l'éditeur + générateur HTML
├── google_apps_script.js ← Script à coller dans Apps Script
├── sauvegarde/         ← Dossier pour les sauvegardes JSON
└── README.md
```

## Export HTML

Le fichier exporté est **100% autonome** :
- CSS intégré
- Images encodées en base64
- Icône QuizzCh intégrée
- Fonctionne hors ligne, sans serveur

## Licence

MIT — Libre d'utilisation et de modification.
