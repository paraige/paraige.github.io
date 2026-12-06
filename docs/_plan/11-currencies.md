# 11 — Devises

> Page : `docs/currencies.html` · Section : Votre patrimoine · Titre anglais : Currencies · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Comptes et actifs dans plusieurs devises, la devise de référence et les taux de la BCE.
- EN : Accounts and assets in several currencies, the reference currency and ECB rates.

## Pour qui

Personnes avec des comptes ou actifs hors euro (dollar, franc suisse…).

## À couvrir

1. Devise de référence (Paramètres › Général) : celle des totaux.
2. Devise d'un compte, d'un actif ; affichage « 12 400,00 $ · 11 380,00 € ».
3. Taux de la Banque centrale européenne du jour concerné, récupérés avec les cours.
4. Alerte « Taux de change manquant » : pourquoi, que faire.
5. Limites : devises non publiées par la BCE.

## Captures

- Un compte en dollars sur la page Comptes

## Sources (dans `paraige-rs` sauf mention)

- `crates/core/src/fx.rs`
- texte de l'aide de la devise de référence
- section devises du site

## Liens vers d'autres pages

- [Banques et comptes](accounts.html), [Actifs](assets.html), [Cours des actifs](prices.html), [Alertes](alerts.html)

## À vérifier avant d'écrire

- [x] Comportement les jours sans taux (week-ends) : taux de la veille ?

## Rédaction

- Rédigée le 2026-12-05, sans capture.
- Vérifié dans le code : taux BCE par Frankfurter, sans clé (`frankfurter.rs`) ; conversion au taux du jour de chaque montant, dernier taux connu pour les jours sans taux, aucun taux avant le premier (`fx.rs`) ; 29 devises en plus de l'euro (`CURRENCIES`) ; affichage du taux dans le détail d'un mouvement (`tx_details.rs`).
- `legal.html` complété le 2026-12-05 : Frankfurter (taux BCE), vérification des versions sur GitHub, Enable Banking. Texte « À propos » de l'app complété aussi.
