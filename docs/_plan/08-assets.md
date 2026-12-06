# 08 — Actifs

> Page : `docs/assets.html` · Section : Votre patrimoine · Titre anglais : Assets · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : ETF, actions, crypto, or, argent, montres, voitures, immobilier : les décrire, les détenir, les valoriser.
- EN : ETFs, stocks, crypto, gold, silver, watches, cars, real estate: describe, hold and value them.

## Pour qui

Toute personne qui détient autre chose que des comptes.

## À couvrir

1. Les types d'actifs et ce qui change pour chacun (cotés, métaux au poids fin, biens estimés à la main).
2. Créer un actif (code, libellé, type, source du cours) ; achats et ventes (quantités par détenteur).
3. Valeur = quantité × cours ; devise de l'actif.
4. Or et argent : poids fin (ex. Napoléon 20 F), cours spot × poids fin.
5. Immobilier, voitures, montres : valeur saisie à la main, à mettre à jour de temps en temps.
6. Page Actifs (vue) et Administration › Actifs (gestion), page d'un actif.
7. Alerte « Actif détenu sans cours cette année ».
8. Rattacher un actif au compte qui le détient (formulaire › « Compte », ou « Rattacher à un compte… » sur sa page) : types cotés seulement ; un actif dans un seul compte ; le compte vaut alors la valeur de ses actifs, compté une seule fois (fiche 33).

## Captures

- Page Actifs
- Administration › Actifs
- Page d'un actif avec son historique de cours

## Sources (dans `paraige-rs` sauf mention)

- `assets.rs`, `admin_assets.rs`, `admin_asset_detail.rs`
- `crates/core/src/assets_admin.rs`
- textes `asset_type.*`, `trade_side.*`
- fiches 09, 15

## Liens vers d'autres pages

- [Cours des actifs](prices.html), [Détenteurs et quotes-parts](owners.html), [Devises](currencies.html), [Accueil](home.html)

## À vérifier avant d'écrire

- [x] Comment saisir un achat (formulaire exact) et l'effet d'une vente sur la quantité.

## Rédaction

- Rédigée le 2026-12-05, avec une capture de la page d'un actif (`docs/asset-page`) et la capture « Actifs » du site.
- Vérifié dans le code : code unique par type, ISIN obligatoire pour un ETF (`normalize_asset_code`) ; vente refusée au-delà de ce qu'un détenteur possède, achat non supprimable si une vente en dépend (`validate_trade`) ; investi au prix de revient moyen, frais compris (`cost_basis`) ; valeur nulle sans cours (`position_at`) ; une opération ne se modifie pas, elle se supprime (croix) ; alerte « aucun cours en 2026 » pour tout actif détenu (`missing_price_this_year`) ; champ « Compte » pour les ETF, actions et cryptos seulement (`can_be_in_account`, restreint le 2026-12-05 : pas de sens pour l'or physique ou une voiture).
- Capture du formulaire d'un actif or écartée : dans la démo, le code n'est pas un produit du catalogue, le champ « Choisir un produit » paraît vide.
