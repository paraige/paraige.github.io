# 23 — Projection

> Page : `docs/projection.html` · Section : Comprendre · Titre anglais : Projection · Statut : ✅

## Résumé (déjà sur la page)

- FR : Où pourrait aller votre patrimoine : trois hypothèses, un objectif, en euros constants si vous voulez.
- EN : Where your wealth could go: three scenarios, a target, in constant euros if you like.

## Pour qui

Personne qui prépare un projet ou la retraite.

## À couvrir

1. Hypothèses prudente, centrale, favorable : ce qu'elles supposent (rendements par type d'actif, épargne).
2. Horizon, « dans N ans », composition du patrimoine à l'horizon.
3. Objectif : quand il serait atteint (et la fourchette).
4. Euros constants (inflation).
5. Avertissement : une estimation, pas une prévision ni un conseil.

## Captures

- Projection (base de démo)

## Sources (dans `paraige-rs` sauf mention)

- `projection.rs`
- `analytics/projection.rs`
- textes `projection.*`
- fiche 26

## Liens vers d'autres pages

- [Accueil](home.html), [Actifs](assets.html), [Emprunts](loans.html)

## À vérifier avant d'écrire

- [x] Valeurs des hypothèses et où elles se règlent.

## Rédaction

- Rédigée le 2026-12-05, avec deux captures (`projection` avec un objectif de 750 000 €, `projection-assumptions`).
- Vérifié dans le code : 30 ans, curseur 1–30 ; rendements réels par classe (tableau repris de `class_rates`) ; trésorerie au taux des comptes moins l'inflation ; épargne mesurée sur les 12 derniers mois complets (revenus − dépenses − capital remboursé) ; part placée « Actuelle » arrondie à 10 % ; inflation 1 / 2 / 3 % ; fin d'emprunt → mensualité en épargne ; montant saisi pris à Entrée ou en quittant le champ, vide = retour à la mesure ; choix mémorisés dans les réglages.
