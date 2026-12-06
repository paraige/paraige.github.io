# 13 — Formats CSV

> Page : `docs/csv-formats.html` · Section : Vos mouvements · Titre anglais : CSV formats · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Les formats de banques déjà connus, l'assistant pour décrire un nouveau format, l'éditeur et le partage.
- EN : Bank formats already known, the wizard to describe a new one, the editor and sharing.

## Pour qui

Personne dont la banque n'est pas encore reconnue, ou qui veut ajuster un format.

## À couvrir

1. Formats connus : le dépôt `csv-formats` (liste des banques), reconnaissance automatique.
2. Administration › Banques & formats CSV : les formats d'une banque.
3. L'assistant de format : un fichier d'exemple, le rôle de chaque colonne (date, montant, débit / crédit, libellé, solde…), l'aperçu.
4. L'éditeur : séparateur, encodage, format de date, séparateur décimal, lignes à ignorer, etc.
5. Partager un format pour qu'il soit connu de tous (contribution au dépôt `csv-formats`).

## Captures

- Assistant de format sur un fichier fictif
- Éditeur de format

## Sources (dans `paraige-rs` sauf mention)

- `crates/app/src/pages/csv_format/*`
- `crates/core/src/csv_import`
- dépôt `csv-formats`
- textes `csv_format.*`, `csv_role.*`
- fiches 19, 20

## Liens vers d'autres pages

- [Importer des relevés](import.html), [Banques et comptes](accounts.html)

## À vérifier avant d'écrire

- [x] Procédure exacte de contribution (issue, pull request, fichier attendu).

## Rédaction

- Rédigée le 2026-12-05, sans capture.
- Procédure de contribution reprise du README du dépôt `csv-formats` (pull request avec `formats/…_v1.json`, `examples/…_v1.csv` aux données inventées, ligne du tableau ; `_v2` quand une banque change d'export).
- Vérifié dans le code : les formats du dépôt ne sont pas intégrés à l'app (« Importer un JSON… ») ; détection : formats actifs, signature d'en-tête, colonnes min/max, format qui lit le plus de lignes à égalité (`detect.rs`) ; encodage par BOM sinon UTF-8 / windows-1252 ; assistant en 5 étapes (`wizard.rs`).
- **Le dépôt `paraige/csv-formats` est privé** : les liens de la page ne marcheront qu'une fois le dépôt public.
- Correction d'affichage : les listes `ol.steps` doivent contenir un `h3` et des `p` (grille CSS), pas du texte nu.
