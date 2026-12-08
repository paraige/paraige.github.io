# 20 — Accueil

> Page : `docs/home.html` · Section : Comprendre · Titre anglais : Home · Statut : ✅

## Résumé (déjà sur la page)

- FR : Le patrimoine net d'un coup d'œil : brut, dettes, répartition, et ce qui demande votre attention.
- EN : Net worth at a glance: gross, debts, breakdown, and what needs your attention.

## Pour qui

Tout utilisateur.

## À couvrir

1. Patrimoine net, brut, dettes ; évolution.
2. Tableau et graphique de répartition (par type, par détenteur).
3. Filtre par détenteur.
4. Bandeaux (nouvelle version…) et badge des alertes.
5. Onglet « Patrimoine financier » : total, mobilisable (hors comptes bloqués et types non comptés, réglage Paramètres › Général), barre, détails par compte, avant impôts.

## Captures

- Accueil (base de démo) : `home`
- Patrimoine financier avec les détails : `home-financial` (`CLICKS="457,256 897,256"`)

## Sources (dans `paraige-rs` sauf mention)

- `home.rs`
- `analytics/home.rs`
- textes `home.*`
- fiche 07

## Liens vers d'autres pages

- [Les notions de Paraige](concepts.html), [Détenteurs et quotes-parts](owners.html), [Alertes](alerts.html), [Récap et détentions](recap.html)

## À vérifier avant d'écrire

- Rien de particulier.

## Rédaction

- Rédigée le 2026-12-05, avec une capture (`home`).
- Vérifié dans le code : brut = comptes au dernier solde + actifs au dernier cours (comptes porteurs d'actifs à la valeur de leurs actifs) ; dettes = capital restant dû théorique (échéancier) + soldes négatifs ; lignes cliquables vers Comptes / Actifs filtrés ; note « actifs sans cours » ; filtre détenteur à la quote-part.
- Pas d'« évolution » sur l'Accueil : renvoi au Récap.
- Badge et bandeau d'alertes : erreurs et avertissements seulement (pas les informations). Bandeau de nouvelle version avec « Télécharger » / « Plus tard ».
