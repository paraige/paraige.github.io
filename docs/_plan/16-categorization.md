# 16 — Catégories et règles

> Page : `docs/categorization.html` · Section : Vos mouvements · Titre anglais : Categories and rules · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Organiser les catégories, catégoriser ce qui reste, créer des règles et comprendre les propositions.
- EN : Organise categories, categorise what is left, create rules and understand the suggestions.

## Pour qui

Tout utilisateur qui veut des Flux et un Récap justes.

## À couvrir

1. Les catégories (Administration › Catégories) : créer, regrouper, supprimer (les mouvements passent dans une autre).
2. Ce qui est catégorisé tout seul (à l'import et à la synchronisation) : une règle correspond, ou le même libellé a toujours eu la même catégorie (au moins deux fois).
3. Page Catégorisation › « À catégoriser » : groupes par libellé, propositions à valider, catégoriser en lot.
4. Les règles : types de correspondance (contient, commence par…), construction avec aperçu en direct, suggestions de règles.
5. Revenus, virements internes, frais fixes : catégories particulières ?
6. Alerte « Mouvements à catégoriser ».

## Captures

- Catégorisation › À catégoriser
- Construction d'une règle avec aperçu
- Administration › Catégories

## Sources (dans `paraige-rs` sauf mention)

- `categorization.rs`, `categorization_rules.rs`, `admin_categories.rs`
- `crates/core/src/categorize/*`
- textes `match_type.*`
- fiche 18

## Liens vers d'autres pages

- [Mouvements](transactions.html), [Importer des relevés](import.html), [Objectifs budgétaires](budgets.html), [Frais fixes](recurring.html), [Flux](cashflow.html)

## À vérifier avant d'écrire

- [x] Ordre d'application des règles quand plusieurs correspondent.
- [x] Traitement des virements entre comptes du foyer (exclus des dépenses ?).

## Rédaction

- Rédigée le 2026-12-05, avec deux captures (`categorization-rule`, `categories-admin`).
- Vérifié dans le code : ordre des règles EXACT, PREFIX le plus long, SUFFIX le plus long, CONTAINS le plus ancien (`engine.rs`) ; propositions sûres = règle, ou même libellé toujours dans la même catégorie au moins deux fois (`learn.rs`) ; normalisation (`normalize.rs`) ; motif très large au-delà de 30 % ; une règle ne change jamais une catégorie posée.
- Réponses aux points à vérifier : virements internes = case « Virement » (ni dépense ni revenu, exclus des vacances) ; pas de catégories imbriquées, le regroupement se fait par fusion.
- Corrigé dans l'app en vérifiant : la barre de sélection de Catégorisation débordait (bouton « Valider les propositions » coupé) ; elle passe à la ligne (`tx_actions.rs`).
