# 09 — Cours des actifs

> Page : `docs/prices.html` · Section : Votre patrimoine · Titre anglais : Asset prices · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Les sources de cours automatiques, les clés d'API, les scripts et programmes, et que faire en cas d'erreur.
- EN : Automatic price sources, API keys, scripts and programs, and what to do when a price fails.

## Pour qui

Détenteurs d'ETF, d'actions, de crypto ou de métaux.

## À couvrir

1. Sources : JustETF (ETF par ISIN), EODHD (clé d'API), CoinGecko, cours spot des métaux, scripts Lua fournis (gold.fr, Boursorama), vos propres scripts et programmes, saisie manuelle.
2. Choisir la source d'un actif ; tester.
3. Mise à jour automatique (fréquence) et « Mettre à jour les cours » ; ce qui est envoyé aux sources (IP + identifiant de l'actif).
4. Clés d'API : où les créer, où les saisir (rangées dans le trousseau).
5. Scripts Lua et programmes externes : à quoi ils servent, où ils vivent (`scripts/`, `local.json`), pourquoi une base ne peut jamais lancer un programme.
6. Erreurs : « Échec de récupération d'un cours », « Cours automatique trop ancien » ; que faire.

## Captures

- Paramètres › Cours des actifs
- Actif en erreur dans Administration › Actifs

## Sources (dans `paraige-rs` sauf mention)

- `crates/app/src/price_fetcher.rs`
- `crates/fetch`
- `settings_scripts.rs`
- textes `price_source.*`, `fetch.*`
- fiches 17, 17b

## Liens vers d'autres pages

- [Actifs](assets.html), [Sécurité](security.html), [Confidentialité](privacy.html), [Alertes](alerts.html)

## À vérifier avant d'écrire

- [x] Liste exacte des scripts fournis et de leurs paramètres.
- [x] CoinGecko : clé obligatoire ou non.

## Rédaction

- Rédigée le 2026-12-05, sans capture.
- Vérifié dans le code : sources par type (`PriceSource::for_type`, plus les scripts qui déclarent le type et les programmes) ; scripts fournis `boursorama` (actions, ETF) et `goldfr` (or, argent) ; CoinGecko sans clé possible (lent), clé « Demo » facultative ; EODHD 20 requêtes par jour, un an d'historique ; spot via gold-api.com ; mise à jour au démarrage puis toutes les 1, 2, 4 (défaut), 8 ou 24 heures, actifs détenus seulement, depuis le dernier cours ou le premier achat, jamais par-dessus un cours manuel (`price_fetch.rs`) ; alerte de cours ancien à 7 jours par défaut.
