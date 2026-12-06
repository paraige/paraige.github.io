# 26 — Sécurité

> Page : `docs/security.html` · Section : Données et sécurité · Titre anglais : Security · Statut : ✅

## Résumé (déjà sur la page)

- FR : Ce que Paraige fait pour protéger vos données : chiffrement de la base, trousseau, clés secrètes.
- EN : What Paraige does to protect your data: database encryption, keyring, secret keys.

## Pour qui

Toute personne soucieuse de ses données ; la page qui explique « ce qui est fait ».

## À couvrir

1. Le point de départ : tout est sur votre ordinateur ; ce qui protège déjà (session, droits des fichiers, chiffrement du disque).
2. Chiffrement de la base (SQLCipher) : clé dans le trousseau ou mot de passe à chaque démarrage ; clé de secours ; verrouiller ; changer de mode ; déchiffrer ; sauvegardes chiffrées.
3. Tableau : copie du fichier, vol de l'ordinateur éteint, quelqu'un sur la session ouverte — protégé ou non, selon le mode.
4. Clés secrètes (clés d'API, clé Enable Banking) : scellées avec une clé du trousseau ; une copie du dossier ne laisse rien lire ; autre ordinateur = à ressaisir.
5. Le fichier `.pem` d'Enable Banking : pourquoi le supprimer, comment Paraige le propose.
6. Ce que Paraige ne fait jamais : envoyer vos données à l'auteur, lancer un programme décrit dans la base, voir vos identifiants bancaires, modifier vos données depuis l'assistant.
7. Limites honnêtes : un logiciel malveillant sur votre session ; clés en mémoire pendant l'utilisation.

## Captures

- Paramètres › Données : Chiffrement et Clés secrètes
- Écran de déverrouillage (mode mot de passe)

## Sources (dans `paraige-rs` sauf mention)

- fiches 30 (chiffrement), 32 (clés secrètes), 27 (Enable Banking)
- `crates/store/src/encryption.rs`, `local_config.rs`
- textes `encryption.*`, `secrets.*`, `unlock.*`

## Liens vers d'autres pages

- [Confidentialité](privacy.html), [Sauvegardes et données](backups.html), [Synchronisation bancaire](enable-banking.html), [Assistant (MCP)](assistant.html)

## À vérifier avant d'écrire

- [ ] Comportement du trousseau sous Windows et Linux (pas encore essayé).

## Rédaction

- Rédigée le 2026-12-05, avec deux captures : `security-encryption` (base de démo chiffrée en mode mot de passe, carte Chiffrement) et `security-unlock` (écran de déverrouillage, 520 × 461, nouvelle variante `<figure class="small">`).
- Captures faites sur une copie chiffrée par un petit exemple temporaire (`prepare_encryption` avec `MemoryKeyStore`, supprimé ensuite) ; trousseau du système seulement lu (`KEYRING=1`, aucune clé enregistrée).
- Vérifié dans le code : AES-256 SQLCipher, clé aléatoire ; mot de passe ≥ 8 caractères, Argon2id ; « Verrouiller » redémarre l'app ; clé de secours affichable dans les deux modes ; fichier en clair gardé jusqu'à l'ouverture de la base chiffrée ; proposition de supprimer le `.pem` (`bank_sync.key_file_*`).
- Toujours pas essayé : le trousseau sous Windows et Linux (la page décrit ce que fait le code).
