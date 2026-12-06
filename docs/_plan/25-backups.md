# 25 — Sauvegardes et données

> Page : `docs/backups.html` · Section : Données et sécurité · Titre anglais : Backups and data · Statut : ✅

## Résumé (déjà sur la page)

- FR : Où sont vos données, les sauvegardes quotidiennes, restaurer, changer d'ordinateur.
- EN : Where your data is, daily backups, restoring, moving to another computer.

## Pour qui

Tout utilisateur ; à lire avant d'en avoir besoin.

## À couvrir

1. Le dossier de données : `paraige.db` (tout), `local.json` (réglages de cet ordinateur), `backups/`, `scripts/` ; « Afficher dans le Finder ».
2. Sauvegarde automatique quotidienne, combien sont gardées ; sauvegarde à la main ; copier `backups/` ailleurs (Time Machine, disque externe).
3. Restaurer une sauvegarde (redémarrage).
4. Changer d'ordinateur : copier le dossier ; les clés rangées dans le trousseau sont à ressaisir ; base chiffrée : trousseau ou clé de secours.
5. Pas de synchronisation entre ordinateurs ; pourquoi ne pas mettre la base dans un dossier synchronisé ouvert sur deux machines.

## Captures

- Paramètres › Données (sauvegardes)

## Sources (dans `paraige-rs` sauf mention)

- `crates/store/src/backup.rs`, `db.rs`
- `crates/app/src/backups.rs`
- textes `backup.*`
- fiche 25 §2

## Liens vers d'autres pages

- [Sécurité](security.html), [Installer et mettre à jour](install.html), [Questions fréquentes](faq.html)

## À vérifier avant d'écrire

- [x] Déplacer le dossier de données depuis l'app : possible ?

## Rédaction

- Rédigée le 2026-12-05, avec une capture (`backups-settings`, Paramètres › Données sur la base de démo).
- Vérifié dans le code : une sauvegarde `paraige-AAAA-MM-JJ.db` par jour d'utilisation (au démarrage puis contrôle horaire), 7 / 14 / 30 / 60 gardées (14 par défaut), seules les automatiques sont supprimées ; « Sauvegarder maintenant… » propose Documents et `paraige-AAAA-MM-JJ-HHMM.db` ; restauration : fichier vérifié (SQLite, schéma pas plus récent, `integrity_check`), copie `before-restore-…`, appliquée au redémarrage, chiffrée si la base l'est ; la carte liste les 5 dernières copies.
- Déplacer le dossier de données depuis l'app : **non** (seulement `PARAIGE_DB_PATH`, réservé aux tests et démos, non documenté).
- Corrections de l'app : dates et tailles de la carte Sauvegardes et de la carte Données à l'anglaise en anglais (`format::date_time_pattern`, `format::megabytes`) ; bouton « Afficher dans le Finder » nommé selon le système (Explorateur, dossier).
