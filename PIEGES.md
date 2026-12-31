# PIEGES — Constructeur de Rails (Meca-jeu)

## À retenir
- [2026-12-31] Icônes : ne jamais les changer sans l'accord de Chris — Faire plutôt : proposer, ou partir de l'image qu'il fournit (actuelle, choisie par Chris : locomotive jouet rouge et verte détourée, fond « prairie » dégradé vert + halo clair, aussi sur l'écran de démarrage).
(10 lignes max, les plus importantes en haut)
- [2026-12-31] Style « jouet en bois » choisi par Chris (voir DESIGN.md) — Faire plutôt : toute nouvelle pièce visuelle dans ce style, via les variables `--c-*`.
- [2026-12-31] APK (Capacitor embarqué) + version web à la racine : `tools/web.mjs` recopie l'appli dans `www/` — Faire plutôt : à chaque version, incrémenter ensemble `MECA_VERSION` (index.html), `version.json`, `package.json` et `CACHE` (sw.js) ; « natif » de version.json au plus bas (1).
- [2026-12-31] Clé de signature propre au jeu (alias « mecajeu »), dans les secrets GitHub — Faire plutôt : ne jamais la régénérer, sinon l'APK ne s'installe plus par-dessus.
- [2026-12-31] Toutes les applis de Chris partagent la même adresse web — Faire plutôt : dans `sw.js`, ne supprimer que les caches `meca-…`.
- [2026-12-31] Tout niveau d'Aventure ajouté ou modifié doit être rejoué en simulation avec sa solution (MecaTest, page ouverte avec `?test`) — Faire plutôt : vérifier 3 étoiles au « par » annoncé et un échec sans l'astuce attendue.
- [2026-12-31] Les déclarations utilisées au démarrage (sauvegarde, niveau, progression) doivent précéder `loadAutosave()` — Faire plutôt : déclarer tôt les `const`/`let` lus par `deserializeGrid` et `draw`.
- [2026-12-31] Liens de niveaux perso (`#n=` + JSON en base64url) déjà envoyés par Chris — Faire plutôt : ne jamais changer ce format sans rester capable de lire l'ancien ; tout champ reçu passe par `cleanPerso` et s'affiche en `textContent`.
- [2026-12-31] Les bascules d'aiguillage faites pendant une course sont provisoires — Faire plutôt : passer par `snapRaceSwaps` / `restoreRaceSwaps`, ne jamais sauvegarder l'état de course.

## Pièges rencontrés
(entrées datées, la plus récente en haut)
- [2026-12-31] v2.6.1 : carte insoluble signalée par Chris (A1 enfermée, seule sortie par la gare A2). Cause : `ensureGares` (ajout d'un train sur une carte existante) ne vérifiait que le nouveau train. Corrigé avec `garesOk`/`cheminsOk` (tous les trains, gares des autres bloquantes), aussi appliqué à la fin du générateur. Ajout de la pioche (3 coups, +3 tuiles chacun, jamais en Aventure ni en niveau perso).
- [2026-12-31] v2.5.0 : un niveau perso n'était pas restauré au rechargement (`cleanPerso` lisait des `const` déclarées après `loadAutosave()`, erreur avalée par le try) ; corrigé en déclarant `ED_TILES`/`MAP_OK` près de `LEVELS`, et `openSharedLink` lancé par `setTimeout(…,0)`.
- [2026-12-31] Icônes Lucide : extraire le contenu APRÈS la balise <svg ...> d'ouverture (sinon svg imbriqué non fermé qui avale le texte des boutons).
- [2026-12-31] Depuis l'Aventure, l'accueil reprenait la taille du niveau (7×7) pour une partie libre : présélection classique 10×10.
- [2026-12-31] Train bloqué juste devant sa gare B sans rail (Chris croyait qu'il était arrivé) : la gare d'arrivée accueille désormais le train sans rail ; le message de fin rappelle la cause des échecs.
- [2026-12-31] Pause : une seule action en attente était gardée, l'explosion d'une collision pouvait se perdre. Corrigé par une file d'attente (`resumeQueue`).
- [2026-12-31] Les lacs 🌊 (obstacles) se confondaient avec le fleuve : remplacés par des villages.
