# 22 — Récap et détentions

> Page : `docs/recap.html` · Section : Comprendre · Titre anglais : Recap and holdings · Statut : ✅

## Résumé (déjà sur la page)

- FR : L'année en un tableau : évolution nette, entrées et sorties, par nature et par type ; les détentions.
- EN : The year in one table: net change, money in and out, by kind and by type; holdings.

## Pour qui

Bilan annuel, comparaison d'années.

## À couvrir

1. Récap par année ou depuis le début : net au …, brut, dettes, évolution nette.
2. Revenus, dépenses courantes, différence ; par mois.
3. Évolution par nature et par type ; « Voir le détail ».
4. Détentions : ce que chacun détient, par année.

## Captures

- Récap (base de démo)
- Détentions

## Sources (dans `paraige-rs` sauf mention)

- `recap.rs`, `recap_holdings.rs`
- `analytics/recap.rs`
- textes `recap.*`
- fiche 12

## Liens vers d'autres pages

- [Accueil](home.html), [Flux](cashflow.html), [Actifs](assets.html)

## À vérifier avant d'écrire

- Rien de particulier.

## Rédaction

- Rédigée le 2026-12-05, avec deux captures (`recap`, `recap-holdings`, année 2026).
- Vérifié dans le code : net de début = veille du début ; revenus = crédits des catégories Revenu ; dépenses courantes = le reste, sans les catégories Épargne ni le capital des échéances rattachées ; épargne par différence ; achats d'actifs à titre indicatif ; évolutions de la première à la dernière valeur connue dans la période (d'où un léger écart avec les tuiles) ; comptes porteurs d'actifs exclus ; budgets mois par mois, mois en cours compris.
- Correction de l'app : largeurs des colonnes de Détentions (libellés et dates coupés, surtout en anglais).
