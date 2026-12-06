# 05 — Détenteurs et quotes-parts

> Page : `docs/owners.html` · Section : Votre patrimoine · Titre anglais : Owners and shares · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Suivre un foyer : ajouter des détenteurs, partager un compte ou un actif, voir le patrimoine de chacun.
- EN : Follow a household: add owners, share an account or an asset, see each one's wealth.

## Pour qui

Couples, familles, ou personne seule qui veut séparer ses biens (propres / communs).

## À couvrir

1. Administration › Détenteurs : créer, renommer, supprimer (ce qui en dépend).
2. Quotes-parts sur un compte, un actif, un emprunt (emprunteurs) : saisie, règles de validation.
3. Cas pratiques : compte joint, compte d'un enfant, bien en indivision, prêt immobilier à deux.
4. Le filtre par détenteur dans les pages (Accueil, Récap, Projection…) et ce qu'il change.
5. Ce que Paraige ne fait pas : pas de comptes utilisateurs ni de droits ; tout le monde voit tout dans la base.

## Captures

- Administration › Détenteurs
- Formulaire d'un compte avec deux détenteurs
- Accueil filtré sur un détenteur

## Sources (dans `paraige-rs` sauf mention)

- `crates/app/src/pages/admin_owners.rs`
- `crates/core/src/ownership.rs`
- textes `owner.*`, `ownership_error.*`

## Liens vers d'autres pages

- [Les notions de Paraige](concepts.html), [Banques et comptes](accounts.html), [Actifs](assets.html), [Emprunts](loans.html), [Accueil](home.html)

## À vérifier avant d'écrire

- [x] Comportement à la suppression d'un détenteur qui a des quotes-parts.

## Rédaction

- Rédigée le 2026-12-05, avec une capture (formulaire du compte joint, `docs/account-form`).
- Vérifié dans le code : nom obligatoire et unique (`admin::validate_owner_name`) ; suppression refusée tant que des comptes, opérations d'actifs ou emprunts le désignent (`owner_usage`, clé étrangère) ; saisie des parts à deux décimales, « Parts égales » (33,34 / 33,33 / 33,33), total en rouge (`OwnershipEditor`) ; formulaire d'achat prérempli avec les détenteurs actuels à parts égales, ou le détenteur filtré à 100 % (`TradeForm::open`) ; filtre sur Accueil, Flux, Récap, Projection, Comptes, Actifs, Emprunts, Frais fixes, page d'un actif ; dans Tous les mouvements, comptes du détenteur et totaux × part (`tx_query`).
- Pas de capture de la liste des détenteurs : presque vide, elle n'apporte rien.
