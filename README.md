# Portfolio — Lauraine Winnie Ngouegni

React + Vite. Portfolio multilingue (IT / FR / EN), thème sombre ou clair et mise en page responsive.

## Lancer

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:5173

## Contact

Le lien e-mail ouvre l'application de messagerie configurée par la personne qui visite le site.

## Images

Elles se chargent depuis ton site Lovable. Pour les avoir en local : `npm run images`.
Tu peux aussi remplacer une image en déposant un fichier du même nom dans `public/images/` (noms dans `src/data/images.js`).

## Modifier le contenu

- Textes des projets, À propos, compétences : `src/data/content.js`
- Textes de la navbar, du hero, du formulaire : `src/data/ui.js`
- Liens vidéo : objet `videos` en haut de `src/data/content.js`
- Couleurs : variables en haut de `src/styles.css`
- Langue par défaut : `initialLang` dans `src/hooks/useLang.jsx`

## Déployer sur Vercel

Importer le dépôt Git dans Vercel. Vercel détecte Vite automatiquement. Les réglages sont :

- Installation : `npm install`
- Build : `npm run build`
- Dossier de sortie : `dist`

Pour vérifier le build localement : `npm run build`.
