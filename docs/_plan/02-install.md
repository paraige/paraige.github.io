# 02 — Installer et mettre à jour

> Page : `docs/install.html` · Section : Démarrer · Titre anglais : Install and update · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Télécharger Paraige, le premier lancement sur macOS, Windows et Linux, les mises à jour.
- EN : Download Paraige, first launch on macOS, Windows and Linux, updates.

## Pour qui

Personne qui installe Paraige pour la première fois ou change d'ordinateur.

## À couvrir

1. Où télécharger : la dernière version sur GitHub Releases ; quel fichier prendre selon le système.
2. macOS : premier lancement d'une app non signée (Gatekeeper : clic droit › Ouvrir, ou Réglages › Confidentialité et sécurité › « Ouvrir quand même »).
3. Windows : SmartScreen (« Informations complémentaires » › « Exécuter quand même »).
4. Linux : format fourni, dépendances éventuelles, trousseau (Secret Service) pour le chiffrement et les clés.
5. Où sont les données : macOS `~/Library/Application Support/Paraige`, Windows `%APPDATA%\Paraige`, Linux `~/.local/share/Paraige` ; un seul fichier `paraige.db`, plus `local.json`, `backups/`, `scripts/`.
6. Mises à jour : Paraige vérifie la dernière version au démarrage puis une fois par jour (désactivable) ; bandeau sur l'Accueil, alerte, Paramètres › À propos ; installer la nouvelle version par-dessus, les données restent.
7. macOS : après une mise à jour, le trousseau peut redemander l'accès (« Toujours autoriser »).
8. Désinstaller : supprimer l'application ; le dossier de données reste (à supprimer à la main si voulu).

## Captures

- Paramètres › À propos (version, dossiers)
- Bandeau « Nouvelle version disponible » sur l'Accueil
- Captures système de Gatekeeper et SmartScreen (à faire sur une machine de test)

## Sources (dans `paraige-rs` sauf mention)

- Fiche 25 (distribution)
- `crates/store/src/db.rs` (`app_data_dir`)
- `crates/app/src/update_check.rs`
- Le workflow de release (formats publiés)

## Liens vers d'autres pages

- [Premiers pas](first-steps.html), [Sauvegardes et données](backups.html), [Sécurité](security.html), [Questions fréquentes](faq.html)

## À vérifier avant d'écrire

- [x] Formats publiés et noms des fichiers : ceux de `build.sh` (`Paraige-X.Y.Z-macos-arm64.dmg`, `-linux-x86_64.tar.gz`, `-windows-x86_64.zip`, `SHA256SUMS`), repris par la page (vérifié le 2026-12-06).
- [x] Signature macOS : signature ad hoc, sans certificat Apple ni notarisation (`build.sh`) ; la page le dit. À revoir si un certificat est pris un jour.
- [x] Chemin exact sous Windows : `dirs::data_dir` donne le dossier `AppData\Roaming` de l'utilisateur, d'où `AppData\Roaming\Paraige` (d'après le code ; pas essayé sous Windows).

## Rédaction

- Rédigée le 2026-12-05.
- Vérifié dans le code : formats et noms des paquets (`build.sh`, `release.sh`), configuration requise (README), dossier de données (`dirs::data_dir` : `AppData\Roaming` sous Windows), contenu du dossier, vérification de version (démarrage puis toutes les 24 h, `update_check.rs`), copie avant migration (`paraige-before-v…`), service du trousseau `me.grison.paraige`.
- Pas de capture : à ajouter si utile (Gatekeeper, SmartScreen, Paramètres › À propos).
- [ ] Nom exact des entrées dans le Gestionnaire d'identification de Windows et dans Seahorse / KWallet (pas essayé).
- [ ] Libellés système exacts (Gatekeeper, SmartScreen) dans la version de macOS / Windows du moment.
