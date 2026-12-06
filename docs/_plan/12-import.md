# 12 — Importer des relevés

> Page : `docs/import.html` · Section : Vos mouvements · Titre anglais : Import statements · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : CSV, OFX et QIF : l'aperçu, les doublons, le solde du fichier, le dossier d'import et l'annulation d'un lot.
- EN : CSV, OFX and QIF: the preview, duplicates, the file's balance, the import folder and undoing a batch.

## Pour qui

Tout utilisateur ; l'import est le geste le plus fréquent.

## À couvrir

1. Ce qui s'importe : CSV (formats connus ou décrits une fois), OFX, QIF.
2. Page Import : choisir un fichier ; le format est reconnu (ou l'assistant s'ouvre).
3. L'aperçu : lignes, catégories proposées (sûres ou à confirmer), créer une règle, catégorisation avancée.
4. Doublons : exacts (déjà importés, écartés) et probables (même montant à quelques jours, autre libellé : à cocher).
5. Solde : celui du fichier ou à saisir ; contrôle d'écart.
6. Dossier d'import surveillé et alerte « Relevés à importer ».
7. Historique des imports, annuler un lot.
8. Bonnes pratiques : importer des périodes qui se chevauchent n'est pas grave.

## Captures

- Page Import
- Aperçu d'import avec doublons probables
- Historique des imports

## Sources (dans `paraige-rs` sauf mention)

- `import.rs`, `import_preview.rs`
- `crates/core/src/import.rs`, `csv_import`, `statement`
- fiches 19, 21, 28

## Liens vers d'autres pages

- [Formats CSV](csv-formats.html), [Soldes](balances.html), [Catégories et règles](categorization.html), [Synchronisation bancaire](enable-banking.html), [Alertes](alerts.html)

## À vérifier avant d'écrire

- [x] Réglages de l'onglet Paramètres › Import (dossier, suppression après import ?).

## Rédaction

- Rédigée le 2026-12-05, avec une capture (`import-preview`) : base de démo modifiée (formats Crédit Mutuel et BoursoBank du dépôt `csv-formats`, relevé fictif du compte joint qui chevauche l'historique : lignes déjà présentes, un doublon probable, une ligne inconnue, un écart de solde). La même capture illustre l'écart sur la page Soldes.
- Vérifié dans le code : fichiers lus dans le dossier (`*.csv`, `*.ofx`, `*.qfx`, `*.qif`, sous-dossiers compris, dossiers cachés exclus) ; fichier reconnu à son contenu (SHA-1) ; compte proposé : le dernier utilisé avec le format (`import.last_account.FORMAT`) ou le numéro OFX ; doublons comptés occurrence par occurrence ; doublons probables même date et montant, autre libellé, écartés par défaut ; modes de solde ; option « déplacer dans importés » ; annulation réservée aux imports de fichiers (csv, ofx, qif).
- Capture de la page Import non retenue : elle montre le chemin du dossier temporaire et un historique vide.
