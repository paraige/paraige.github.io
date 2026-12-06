# 18 — Frais fixes

> Page : `docs/recurring.html` · Section : Vos mouvements · Titre anglais : Fixed charges · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Suivre les dépenses qui reviennent chaque mois : loyer, abonnements, assurances.
- EN : Follow the spending that comes back every month: rent, subscriptions, insurance.

## Pour qui

Personne qui veut voir le coût de ses charges fixes.

## À couvrir

1. Choisir les catégories considérées comme frais fixes.
2. La vue : mois, mois précédent, cumul annuel, récapitulatif.
3. Lien avec Vacances (les frais fixes sont exclus des dépenses d'un séjour).

## Captures

- Page Frais fixes (base de démo)

## Sources (dans `paraige-rs` sauf mention)

- `recurring.rs`
- `analytics/recurring.rs`
- textes `recurring.*`
- fiche 22

## Liens vers d'autres pages

- [Catégories et règles](categorization.html), [Vacances](holidays.html), [Flux](cashflow.html)

## À vérifier avant d'écrire

- Rien de particulier.

## Rédaction

- Rédigée le 2026-12-05, avec une capture (`recurring`, novembre : « mois précédent » en `1158,76` en FR et `1191,76` en EN).
- Vérifié dans le code : catégories « Fixe » par défaut, choix gardé dans les réglages (`recurring.categories`) ; montants × part du détenteur ; cumul depuis le 1er janvier par libellé normalisé ; clic sur une carte = détail du mouvement. Flux (« Fixes / autres ») et Vacances suivent la case « Fixe », pas le choix de la page.
