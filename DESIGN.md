# DESIGN — Constructeur de Rails (Trains méca)

## Direction retenue : « Jouet en bois » (choix de Chris, 31/12/2026)
Un circuit de train en bois façon jouet posé sur un tapis vert, lui-même sur une table en bois.
Chaleureux, très lisible sur téléphone, adapté à un jeu de réflexion familial.

## Palette (variables CSS `--c-*` en tête de `index.html`)
- Table : `#d6a066` / `#cf9a5f` (lames de bois) — Tapis : `#94c862`
- Crème des panneaux : `#fff4dc` — Encre (texte) : `#4a2c0d` / `#8a5a2b`
- Boutons : vert `#2a7f45`, rouge `#e8403a`, bleu `#3f8fe0`, jaune `#ffd23f` (chacun avec son « socle » plus foncé)
- Rails : bord `#b9874c`, bois `#ecc890`, rainures `#b07a40` — Eau : `#6cc3f0` bordée de `#3f9bd6`
- Couleurs des trains : rouge `#e8403a`, bleu `#4d8cee`, jaune `#f4c430`

## Polices
- Fredoka 500 / 600 / 700 (SIL Open Font License), fichiers woff2 dans `fonts/`, mis en cache par le service worker et copiés dans l'APK.

## Icônes
- Lucide (licence ISC), en SVG intégré (`window.ICO`), trait 2,2. Les émojis restent dans les textes et messages, pas dans les boutons principaux.

## Signature
- Les rails à rainures façon jouet et les boutons « en relief » (ombre pleine décalée vers le bas, qui s'enfonce à l'appui).
- Les trains suivent la courbe réelle des rails (animation image par image, `bez()` / `moveSprite()`).

## On s'interdit
- Mélanger avec d'autres styles (émojis pour le décor, effets néon, verre dépoli, dégradés violets).
- Une autre famille de police ou une autre bibliothèque d'icônes.
- Des couleurs en dur hors des variables (sauf dessins SVG du décor et des trains).

## Décor
- Montagnes, forêts, maisons dessinées en SVG (`obstacleSVG`) ; les émojis enregistrés dans les sauvegardes servent seulement à reconnaître la famille.
- Gares : quai crème le long de la voie + étiquette à la couleur du train.

## Captures de référence
- Maquette d'origine : direction A de `maquettes-trains-meca.png` (conversation du 31/12/2026).
