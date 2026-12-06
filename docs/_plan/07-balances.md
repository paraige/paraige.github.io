# 07 — Soldes

> Page : `docs/balances.html` · Section : Votre patrimoine · Titre anglais : Balances · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Pourquoi Paraige s'appuie sur les soldes donnés par la banque, comment les saisir, et le contrôle d'écart.
- EN : Why Paraige relies on the balances given by the bank, how to enter them, and the gap check.

## Pour qui

Tout utilisateur ; indispensable pour comprendre la valeur d'un compte.

## À couvrir

1. Principe : la valeur d'un compte = son dernier solde connu, jamais la somme des mouvements. La banque sait mieux que Paraige (mouvements manquants, frais…).
2. D'où viennent les soldes : relevé CSV qui en donne un, synchronisation bancaire, saisie à la main (pour les CSV sans solde et les livrets).
3. Contrôle d'écart à l'import et à la synchronisation : informatif, jamais bloquant ; ce qu'un écart veut dire (mouvements non importés).
4. Historique des soldes, sélection des doublons consécutifs (imports BoursoBank).
5. Livrets sans mouvements : un solde par mois suffit.
6. Alerte « Solde de compte pas mis à jour ».
7. Exception à « le solde fait foi » : un compte qui détient des actifs vaut leur valeur ; son solde de banque sert de comparaison (écart calculé au jour du solde), et il n'a pas d'alerte « Solde de compte pas mis à jour » (fiche 33).

## Captures

- Bloc « Ajouter un solde » et « Historique des soldes » d'un compte
- Ligne d'écart dans l'aperçu d'import

## Sources (dans `paraige-rs` sauf mention)

- `crates/core/src/import.rs` (`balance_gap`)
- `analytics/valuation.rs`
- textes `balance_source.*`
- fiche 27 (soldes)

## Liens vers d'autres pages

- [Banques et comptes](accounts.html), [Importer des relevés](import.html), [Synchronisation bancaire](enable-banking.html), [Alertes](alerts.html)

## À vérifier avant d'écrire

- [x] Seuil de l'alerte de solde ancien et où il se règle.

## Rédaction

- Rédigée le 2026-12-05, sans capture (la page d'un compte, avec « Ajouter un solde » et l'historique, est dans « Banques et comptes »).
- Vérifié dans le code : valeur = dernier solde à la date ou avant (`latest_balance_at`), gardé jusqu'au suivant ; sources CSV, OFX, QIF, Enable Banking, saisie, migration (`balance_source.*`) ; un solde par jour, remplacé ; contrôle d'écart informatif (`import::balance_gap`) ; doublons consécutifs = solde égal au précédent (`admin::consecutive_duplicate_balances`) ; alerte pour comptes courants, livrets et cartes ouverts, 45 jours par défaut, réglable (`alerts::stale_balance`), jamais pour un compte qui détient des actifs.
- Capture de la ligne d'écart (`balances-gap`, 2026-12-06) : haut de l'aperçu d'un relevé fictif auquel il manque un mouvement, sur une copie de la base d'import ; elle remplace l'aperçu complet (`import-preview`, gardé sur la page Importer). Libellé anglais corrigé : « Gap of … between the file's balance… ».
- 2026-12-05 : capture de l'écart à l'import ajoutée (`import-preview`, même capture que la page Importer).
