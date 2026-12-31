# PIEGES — Constructeur de Rails (Meca-jeu)

## À retenir
(10 lignes max, les plus importantes en haut)
- [2026-12-31] Tout niveau d'Aventure ajouté ou modifié doit être rejoué en simulation avec sa solution (MecaTest, page ouverte avec `?test`) — Faire plutôt : vérifier 3 étoiles au « par » annoncé et un échec sans l'astuce attendue.
- [2026-12-31] Les déclarations utilisées au démarrage (sauvegarde, niveau, progression) doivent précéder `loadAutosave()` — Faire plutôt : déclarer tôt les `const`/`let` lus par `deserializeGrid` et `draw`.
- [2026-12-31] Les bascules d'aiguillage faites pendant une course sont provisoires — Faire plutôt : passer par `snapRaceSwaps` / `restoreRaceSwaps`, ne jamais sauvegarder l'état de course.

## Pièges rencontrés
(entrées datées, la plus récente en haut)
- [2026-12-31] Pause : une seule action en attente était gardée, l'explosion d'une collision pouvait se perdre. Corrigé par une file d'attente (`resumeQueue`).
- [2026-12-31] Les lacs 🌊 (obstacles) se confondaient avec le fleuve : remplacés par des villages.
