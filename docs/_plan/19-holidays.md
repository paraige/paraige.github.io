# 19 — Vacances

> Page : `docs/holidays.html` · Section : Vos mouvements · Titre anglais : Holidays · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Le coût de chaque séjour, repris automatiquement des dépenses faites pendant ses dates.
- EN : The cost of each trip, taken automatically from the spending made during its dates.

## Pour qui

Personne qui veut savoir ce que coûtent ses vacances.

## À couvrir

1. Créer un séjour : titre, dates.
2. Ce qui est repris : les dépenses sur ces dates, hors frais fixes, revenus et virements.
3. Inclure ou exclure un mouvement à la main.
4. Durée, coût par jour, recherche et tri des séjours.

## Captures

- Page Vacances
- Page d'un séjour

## Sources (dans `paraige-rs` sauf mention)

- `holidays.rs`, `holiday_detail.rs`
- `analytics/holidays.rs`
- textes `holidays.*`, `link_mode.*`
- fiche 23

## Liens vers d'autres pages

- [Frais fixes](recurring.html), [Catégories et règles](categorization.html), [Mouvements](transactions.html)

## À vérifier avant d'écrire

- Rien de particulier.

## Rédaction

- Rédigée le 2026-12-05, avec deux captures (`holidays`, `holiday-detail` : séjour 4, Corse).
- Vérifié dans le code : mouvements de tous les comptes datés du séjour, sauf catégories Fixe, Revenu, Virement ; non catégorisés compris ; montants entiers (le détenteur du séjour n'est qu'une indication) ; dépensé = |Σ| (remboursements déduits) ; liens INCLUDE / EXCLUDE ; recherche de 50 mouvements au plus ; filtre par année de début.
