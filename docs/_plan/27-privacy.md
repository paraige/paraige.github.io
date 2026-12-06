# 27 — Confidentialité

> Page : `docs/privacy.html` · Section : Données et sécurité · Titre anglais : Privacy · Statut : ✅

## Résumé (déjà sur la page)

- FR : Tout ce qui sort de votre ordinateur, service par service, et comment le couper.
- EN : Everything that leaves your computer, service by service, and how to turn it off.

## Pour qui

Toute personne qui veut savoir exactement ce que Paraige envoie, et à qui.

## À couvrir

1. Principe : pas de compte, pas de serveur Paraige, pas de statistiques ni de suivi.
2. Tableau des sorties réseau : vérification de mise à jour (GitHub, le numéro de version seulement), cours (sources choisies : IP + identifiant de l'actif), taux de la BCE, Enable Banking (vos comptes, via votre application), assistant (local : rien ; en ligne : ce qu'il demande, chez ce service).
3. Pour chacun : quand, quoi, vers qui, comment le désactiver.
4. User-Agent générique, aucune donnée personnelle dans les requêtes.
5. Le site lui-même : renvoi vers les mentions légales.

## Captures

- Aucune.

## Sources (dans `paraige-rs` sauf mention)

- `legal.html` (section application)
- `crates/fetch` (agent)
- `update_check.rs`
- fiches 17, 27, 29

## Liens vers d'autres pages

- [Sécurité](security.html), [Cours des actifs](prices.html), [Synchronisation bancaire](enable-banking.html), [Assistant (MCP)](assistant.html), [Installer et mettre à jour](install.html)

## À vérifier avant d'écrire

- [x] Liste exhaustive des domaines contactés (scripts fournis compris).

## Rédaction

- Rédigée le 2026-12-05, sans capture.
- Domaines relevés dans le code : `api.github.com` (version), `www.justetf.com`, `eodhd.com`, `api.coingecko.com`, `api.gold-api.com`, `api.frankfurter.dev`, `api.enablebanking.com`, et pour les scripts fournis `www.boursorama.com`, `www.gold.fr`. User-Agent `Paraige/<version>`.
- Mentions légales corrigées au passage : EODHD et CoinGecko reçoivent aussi la clé d'API.
