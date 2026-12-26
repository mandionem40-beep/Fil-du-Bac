# Le Fil du Bac : les fiches gratuites

Le site des fiches de révision de la chaîne Le Fil du Bac : https://fildubac.vercel.app

## Ajouter une fiche

1. Mettre le PDF dans `public/a/`, avec le nom de la fiche : `mon-nom.pdf`.
2. Ouvrir `public/a/fiches.js`, copier un bloc et changer les textes. `slug` doit être le nom du PDF.
3. Lancer `python3 outils/build.py`.
4. Envoyer sur GitHub.

## Bon à savoir

- `date` : le moment où la fiche s'ouvre, à l'heure de Dakar. Exemple : `2027-01-04T19:00Z`.
- `video` : le lien YouTube, à remplir quand la vidéo est en ligne.
- Le prénom et la classe de l'élève restent sur son téléphone. Le site n'enregistre rien.

## Les dossiers

- `public/` : le site.
- `public/a/` : les fiches, les images, le style et le code.
- `outils/` : ce qui fabrique les pages.

## Mise en ligne

Le dépôt est relié à Vercel : chaque envoi sur la branche `main` met le site à jour tout seul.
