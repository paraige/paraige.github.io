# 10 — Emprunts

> Page : `docs/loans.html` · Section : Votre patrimoine · Titre anglais : Loans · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Décrire un prêt, son tableau d'amortissement, rattacher les paiements et suivre le capital restant dû.
- EN : Describe a loan, its schedule, match the payments and follow the outstanding capital.

## Pour qui

Toute personne avec un prêt (immobilier, auto, conso).

## À couvrir

1. Créer un emprunt : nom, emprunteurs et quotes-parts, prêteur, compte lié, capital, taux annuel, durée, date de début.
2. Tableau d'amortissement, mensualité, fin, coût total, intérêts.
3. Paiements : les retrouver parmi les mouvements, échéances manquantes, écart « en retard ».
4. Progression, capital restant dû ; l'emprunt compte en dette dans le patrimoine net.
5. Page Emprunts (vue) et Administration › Emprunts.

## Captures

- Page d'un emprunt (base de démo)
- Gestion des paiements

## Sources (dans `paraige-rs` sauf mention)

- `loans.rs`, `admin_loans.rs`, `loan_forms.rs`
- `analytics/loans.rs`
- fiche 16

## Liens vers d'autres pages

- [Détenteurs et quotes-parts](owners.html), [Banques et comptes](accounts.html), [Accueil](home.html), [Projection](projection.html)

## À vérifier avant d'écrire

- [x] Prêts à taux variable, différés, remboursements anticipés : gérés ?

## Rédaction

- Rédigée le 2026-12-05, avec la capture « Emprunt » du site et une capture de la gestion des paiements (`docs/loan-payments`).
- Vérifié dans le code : annuités constantes à taux fixe (`loans.rs`), taux entre 0 et 30 %, durée de 1 à 600 mois ; capital restant dû théorique, selon le tableau, indépendant des paiements enregistrés ; suggestions de prélèvements à ±2 %, rattachement à 20 jours au plus (`LINK_MAX_DAYS`) ; capital des paiements rattachés à un mouvement compté comme épargne dans le Récap ; supprimer un emprunt supprime ses paiements.
- Taux variables, différés, modulations et remboursements anticipés : non gérés, dit dans un encadré.
