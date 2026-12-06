# 15 — Mouvements

> Page : `docs/transactions.html` · Section : Vos mouvements · Titre anglais : Transactions · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Rechercher, filtrer et modifier les mouvements, seuls ou par lots.
- EN : Search, filter and edit transactions, one by one or in bulk.

## Pour qui

Tout utilisateur.

## À couvrir

1. La page « Tous les mouvements » : recherche, filtres (compte, détenteur, catégorie, période…), tri.
2. Le détail d'un mouvement : ce qu'on peut modifier (catégorie, libellé…).
3. Sélection multiple (clic, cmd-clic, maj-clic) et actions en lot.
4. Supprimer un mouvement ou annuler un lot d'import.

## Captures

- Tous les mouvements avec un filtre
- Détail d'un mouvement

## Sources (dans `paraige-rs` sauf mention)

- `transactions.rs`
- `ui/tx_list.rs`, `ui/tx_details.rs`, `ui/tx_actions.rs`, `ui/selection.rs`
- fiche 10

## Liens vers d'autres pages

- [Catégories et règles](categorization.html), [Importer des relevés](import.html), [Raccourcis clavier](shortcuts.html)

## À vérifier avant d'écrire

- [x] Liste exacte des actions en lot et des champs modifiables.

## Rédaction

- Rédigée le 2026-12-05, avec deux captures (`transactions-search`, `tx-details`). Ajout du double-clic à `tools/screenshot.sh` (`d:x,y`) pour ouvrir le détail.
- Vérifié dans le code : filtres (`TxFilter`), recherche sans casse ni accents, tri par colonne, seule la catégorie se modifie, « Mouvements similaires » (`similar_text`), « Créer une règle… » ; pas de suppression d'un mouvement seul (annuler l'import).
- Corrigé dans l'app en vérifiant : la sélection multiple utilisait la touche ⌘ / Windows / Super ; elle utilise maintenant ⌘ sur Mac et Ctrl sous Windows et Linux (`tx_list.rs`, `table.rs`).
