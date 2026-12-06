# 32 — La base de données

> Page : `docs/database.html` · Section : Données et sécurité · Titre anglais : The database · Statut : ✅

## Résumé (déjà sur la page)

- FR : Comment Paraige range vos données dans un fichier SQLite, pourquoi, et ce que ce choix ne permet pas encore.
- EN : How Paraige keeps your data in one SQLite file, why, and what this choice does not allow yet.

## Pour qui

Curieux, profils techniques, et personnes qui veulent lire leurs données avec leurs propres outils (SQL). Pas nécessaire pour utiliser Paraige.

## À couvrir

1. Ce que contient la base : schéma des entités et relations, liste des 27 tables par sujet.
2. Pourquoi elle est construite ainsi : un fichier sans serveur, « SQLite garde, la mémoire calcule », montants exacts, ce que dit la banque tel quel, quotes-parts, garde-fous, migrations.
3. Limitations actuelles.
4. La lire avec ses outils : sur une copie de sauvegarde, deux requêtes d'exemple, ne pas écrire.

## Captures

- Aucune : un schéma SVG (13 entités, 16 liens, sans croisement).

## Sources (dans `paraige-rs` sauf mention)

- `crates/store/migrations/0001` à `0007`, `db.rs` (PRAGMA, ouverture en lecture seule), `migrations.rs`, `backup.rs` (`VACUUM INTO`), `imports.rs` (`commit_import`)
- `bonum/RUST/00-architecture.md` §1, `03-database.md`, `04-snapshot.md` (mesures à 100 000 et 1 000 000 de mouvements)

## Liens vers d'autres pages

- [Sauvegardes et données](backups.html), [Soldes](balances.html), [Importer](import.html), [Détenteurs](owners.html), [Devises](currencies.html), [Emprunts](loans.html), [Sécurité](security.html), [Assistant (MCP)](assistant.html)

## Rédaction

- Rédigée le 2026-12-06 à la demande de l'utilisateur (page non prévue au plan).
- Vérifié : 27 tables, schéma v7, WAL (base de démo) ; l'assistant charge le même snapshot et les mêmes calculs (`paraige-mcp`, `analytics::`) ; un import s'écrit en une transaction ; les sauvegardes `VACUUM INTO` sont complètes, en journal classique, et s'ouvrent en lecture seule, alors qu'une simple copie de `paraige.db` peut manquer ce qui est encore dans `-wal` (et `sqlite3 -readonly` échoue sur une copie sans `-shm`).
- Les deux requêtes SQL ont été exécutées sur une copie de sauvegarde de la base de démo.
- Faits externes cités : SQLite format recommandé par la Bibliothèque du Congrès ; objectif de lisibilité jusqu'en 2050 (sqlite.org).
