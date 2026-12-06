# 04 — Les notions de Paraige

> Page : `docs/concepts.html` · Section : Démarrer · Titre anglais : Key concepts · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Détenteurs, banques, comptes, quotes-parts, soldes, mouvements, actifs, catégories : le vocabulaire en une page.
- EN : Owners, banks, accounts, shares, balances, transactions, assets, categories: the vocabulary on one page.

## Pour qui

Tout utilisateur ; page de référence vers laquelle pointent les autres.

## À couvrir

1. Détenteur : une personne dont on suit le patrimoine (vous, votre conjoint, un enfant). Toutes les pages peuvent se filtrer par détenteur.
2. Banque : l'établissement (avec ses formats CSV et, si besoin, sa synchronisation).
3. Compte : courant, livret, compte titres, carte, espèces ; une devise ; un ou plusieurs détenteurs.
4. Quote-part : la part de chaque détenteur dans un compte, un actif ou un emprunt (compte joint 50/50, compte d'un enfant 100 %). Elle répartit les montants dans les vues par détenteur.
5. Mouvement : une ligne de relevé (date, montant, libellé, catégorie). Solde : le montant d'un compte à une date, donné par la banque ou saisi ; c'est lui qui fait foi pour la valeur du compte, pas la somme des mouvements.
6. Actif : ce qui n'est pas de l'argent sur un compte (ETF, actions, crypto, or, argent, montres, voitures, immobilier) ; une quantité par détenteur × un cours.
7. Emprunt : un capital, un taux, une durée, un tableau d'amortissement ; il compte en dette.
8. Patrimoine brut, dettes, patrimoine net.
9. Catégorie et règle ; devise de référence.
10. Schéma : détenteurs → comptes / actifs / emprunts avec quotes-parts.

## Captures

- Un schéma simple (SVG fait main, pas une capture)
- Le filtre par détenteur sur l'Accueil

## Sources (dans `paraige-rs` sauf mention)

- `crates/core/src/model`
- `crates/core/src/ownership.rs`
- fiches 02, 13

## Liens vers d'autres pages

- [Détenteurs et quotes-parts](owners.html), [Banques et comptes](accounts.html), [Soldes](balances.html), [Actifs](assets.html), [Emprunts](loans.html), [Catégories et règles](categorization.html), [Devises](currencies.html)

## À vérifier avant d'écrire

- [x] Règle exacte des quotes-parts (`ownership::validate`) : au moins un détenteur, pas de doublon, total exactement 100 % (10 000 points de base), chaque part entre 0,01 % et 100 %. La page le dit.

## Rédaction

- Rédigée le 2026-12-05, avec un schéma SVG fait main (foyer de deux personnes, quotes-parts).
- Vérifié dans le code : quotes-parts sur comptes, emprunts et achats d'actifs, total 100 %, deux décimales (`ownership.rs`) ; valeur d'un compte = dernier solde, solde négatif = dette « Cartes et découverts » (`valuation.rs`, `home.rs`) ; les achats d'actifs ne sont liés à aucun compte, d'où, au départ, un encadré « Comptes titres : ne pas compter deux fois ». Remplacé le 2026-12-05 par la sous-partie « Un compte qui détient des actifs » (fiche 33 : lien actif → compte, comparaison avec la banque, espèces à décrire comme un compte à part).
