# 24 — Alertes

> Page : `docs/alerts.html` · Section : Comprendre · Titre anglais : Alerts · Statut : ✅

## Résumé (déjà sur la page)

- FR : Ce que Paraige surveille pour vous, pourquoi une alerte apparaît et comment la traiter.
- EN : What Paraige watches for you, why an alert shows up and how to deal with it.

## Pour qui

Tout utilisateur.

## À couvrir

1. Où les voir : badge de la barre latérale, page Alertes.
2. Les dix alertes, une ligne chacune avec la cause et quoi faire : actif sans cours cette année, cours automatique trop ancien, échec de récupération d'un cours, solde de compte pas mis à jour, mouvements à catégoriser, budget dépassé, relevés à importer, nouvelle version, taux de change manquant, autorisation Enable Banking bientôt échue.
3. Paramètres › Alertes : seuils et choix.

## Captures

- Page Alertes (base de démo)
- Paramètres › Alertes

## Sources (dans `paraige-rs` sauf mention)

- `crates/core/src/alerts.rs`
- `admin_alerts.rs`, `alerts_state.rs`
- textes `alerts.*`
- fiche 24

## Liens vers d'autres pages

- [Cours des actifs](prices.html), [Soldes](balances.html), [Catégories et règles](categorization.html), [Objectifs budgétaires](budgets.html), [Importer des relevés](import.html), [Synchronisation bancaire](enable-banking.html), [Devises](currencies.html)

## À vérifier avant d'écrire

- [x] Peut-on masquer une alerte ? Seuils réglables (liste exacte).

## Rédaction

- Rédigée le 2026-12-05, avec deux captures (`alerts`, `alerts-settings`) faites sur une copie de la base de démo arrangée pour montrer six alertes (budget Loisirs abaissé, Bitcoin et Ethereum en CoinGecko avec un échec et un cours ancien, soldes récents du PER retirés, dossier d'import pointé sur des relevés fictifs ; mise à jour des cours et vérification de version coupées).
- Vérifié dans le code : niveaux (erreur : échec de cours, autorisation échue ; avertissement : sans cours, cours ancien, budget, taux manquant, autorisation bientôt échue ; information : solde ancien, à catégoriser, relevés, nouvelle version) ; « Ouvrir » vers la cible ; « Ignorer » par clé (actif, compte, mois, version, autorisation), section « Ignorées » repliée avec « Réactiver » ; recalcul à chaque changement et toutes les heures ; seuils 3/7/14/30, 30/45/60/90, 7/15/30/45 jours.
- À noter : à la taille de fenêtre par défaut, l'entrée « Alertes » (et son badge) est sous le bas visible de la barre latérale.
