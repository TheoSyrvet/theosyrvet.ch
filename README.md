# theosyrvet.ch

Mon site personnel et portfolio, construit avec Astro et publié sur GitHub Pages.

## Modifier le contenu

Chaque projet est un fichier Markdown dans le dossier src/content/projects. Pour ajouter un projet, copier un fichier existant, changer son en-tête (titre, résumé, catégories, outils) puis écrire le texte de la page en dessous.

Les textes de la page d'accueil (chiffres, parcours, compétences, centres d'intérêt, e-mail) se trouvent en haut du fichier src/pages/index.astro.

Les couleurs et les polices sont définies dans src/styles/global.css.

## Travailler en local

```bash
npm install
npm run dev
```

Le site est alors visible sur http://localhost:4321.

## Mise en ligne

Chaque modification poussée sur la branche main est publiée automatiquement par GitHub Actions.
