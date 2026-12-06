# 21 — Flux

> Page : `docs/cashflow.html` · Section : Comprendre · Titre anglais : Cash flow · Statut : ✅

## Résumé (déjà sur la page)

- FR : Revenus et dépenses du mois par catégorie, dépenses par jour et objectifs budgétaires.
- EN : The month's income and spending by category, spending per day and budget targets.

## Pour qui

Tout utilisateur qui suit ses dépenses.

## À couvrir

1. Navigation par mois (flèches gauche / droite du clavier).
2. Revenus, dépenses, différence ; par catégorie.
3. Dépenses par jour ; objectifs budgétaires ; sections repliables.
4. Ce qui est compté ou non (virements internes ?).

## Captures

- Flux (base de démo)

## Sources (dans `paraige-rs` sauf mention)

- `cashflow.rs`
- `analytics/cashflow.rs`, `analytics/spending.rs`
- fiche 11

## Liens vers d'autres pages

- [Catégories et règles](categorization.html), [Objectifs budgétaires](budgets.html), [Récap et détentions](recap.html), [Raccourcis clavier](shortcuts.html)

## À vérifier avant d'écrire

- [x] Traitement des virements entre comptes du foyer.

## Rédaction

- Rédigée le 2026-12-05, avec une capture (`cashflow`, novembre 2026).
- Vérifié dans le code : compensation par catégorie (une catégorie est revenu ou dépense selon son solde net) ; virements internes : les deux jambes s'annulent dans la vue foyer ; montants × quote-part du compte ; conversion au taux du jour ; touches ← → ; clic sur flux, catégorie, part d'anneau ou jour → liste des mouvements sous « Dépenses par jour ».
- Correction de l'app : le Sankey regroupe sous « Autres » les catégories de moins de 5 % de leur côté (les étiquettes se chevauchaient) ; le nœud d'équilibre s'appelle « Excédent » / “Surplus” (il portait le même nom que la catégorie « Épargne »). La capture `cashflow-budgets` (page 17) a été refaite.
