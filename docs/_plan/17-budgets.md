# 17 — Objectifs budgétaires

> Page : `docs/budgets.html` · Section : Vos mouvements · Titre anglais : Budget targets · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Fixer un objectif mensuel par catégorie et le suivre dans Flux.
- EN : Set a monthly target per category and follow it in Cash flow.

## Pour qui

Personne qui veut tenir un budget.

## À couvrir

1. Administration › Objectifs budgétaires : un montant par catégorie et par mois.
2. Où ils apparaissent : section « Objectifs budgétaires » de Flux.
3. Alerte « Budget dépassé ce mois-ci ».

## Captures

- Administration › Objectifs budgétaires
- Flux avec les objectifs

## Sources (dans `paraige-rs` sauf mention)

- `admin_budgets.rs`
- `analytics/budgets.rs`
- fiche 14

## Liens vers d'autres pages

- [Catégories et règles](categorization.html), [Flux](cashflow.html), [Alertes](alerts.html)

## À vérifier avant d'écrire

- [x] Objectifs annuels ou variables selon le mois : possibles ?

## Rédaction

- Rédigée le 2026-12-05, avec deux captures (`budgets-admin`, `cashflow-budgets` : Flux de novembre, défilé jusqu'aux objectifs ; le bouton « mois précédent » est en `867,76` en FR et `940,76` en EN).
- Vérifié dans le code : dépense nette du mois par catégorie, jamais sous zéro (`budgets.rs`) ; moyenne sur 12 mois dans le formulaire ; avec un détenteur choisi dans Flux, le réalisé est sa part, comparée au budget du foyer ; alerte sur le mois en cours, ignorée mois par mois (`alerts.rs`) ; « Respect des budgets » dans le Récap.
