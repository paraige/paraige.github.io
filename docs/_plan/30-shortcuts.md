# 30 — Raccourcis clavier

> Page : `docs/shortcuts.html` · Section : Réglages et aide · Titre anglais : Keyboard shortcuts · Statut : ✅

## Résumé (déjà sur la page)

- FR : Aller plus vite : pages, retour, rechargement, mois précédent et suivant.
- EN : Go faster: pages, back, reload, previous and next month.

## Pour qui

Utilisateurs réguliers.

## À couvrir

1. Pages : ⌘1 Accueil, ⌘2 Flux, ⌘3 Récap, ⌘4 Comptes, ⌘5 Actifs, ⌘6 Mouvements.
2. ⌘[ retour, ⌘, paramètres, ⌘R recharger les données, ⌘Q quitter.
3. Flux : ← / → mois précédent et suivant.
4. Tableaux : clic, ⌘-clic, ⇧-clic pour sélectionner.
5. Équivalents Windows et Linux.

## Captures

- Aucune.

## Sources (dans `paraige-rs` sauf mention)

- `crates/app/src/main.rs` (`KeyBinding::new`)
- `ui/selection.rs`

## Liens vers d'autres pages

- [Mouvements](transactions.html), [Flux](cashflow.html)

## À vérifier avant d'écrire

- [x] Sous Windows et Linux, « cmd » de GPUI correspond-il à Ctrl ou à la touche Windows ? Vérifier et corriger si besoin.

## Rédaction

- Rédigée le 2026-12-05, sans capture.
- Vérifié : dans GPUI, `cmd-` désigne la touche Windows / Super hors macOS, et `KeyBinding::new` refuse `secondary-`. **Corrigé** : macro `primary!` dans `main.rs`, `cmd-` sur macOS et `ctrl-` ailleurs. La sélection dans les listes utilisait déjà `modifiers.secondary()`.
- ← / → : pages Flux et Frais fixes (contexte `Cashflow`), pas dans un champ de texte.
- Non documenté faute de l'avoir trouvé : Échap / Entrée dans les dialogues, raccourcis des champs de texte.
- Pas essayé : `⌘[` sur un clavier AZERTY, où `[` demande ⌥⇧(.
