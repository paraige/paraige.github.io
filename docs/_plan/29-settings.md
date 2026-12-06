# 29 — Paramètres et apparence

> Page : `docs/settings.html` · Section : Réglages et aide · Titre anglais : Settings and appearance · Statut : ✅

## Résumé (déjà sur la page)

- FR : Le tour des paramètres, onglet par onglet, et les thèmes.
- EN : A tour of the settings, tab by tab, and the themes.

## Pour qui

Tout utilisateur.

## À couvrir

1. Général : langue, devise de référence, sections repliables.
2. Apparence : thèmes, pages affichées dans la barre latérale.
3. Cours des actifs, Import, Synchronisation bancaire, Alertes, Données, Assistant : une ligne chacun et un lien vers la page du sujet.
4. À propos : version, dossiers des données et des journaux.

## Captures

- Paramètres › Apparence (thèmes)

## Sources (dans `paraige-rs` sauf mention)

- `settings.rs`, `settings_themes.rs`
- textes `settings.*`

## Liens vers d'autres pages

- [Devises](currencies.html), [Cours des actifs](prices.html), [Importer des relevés](import.html), [Synchronisation bancaire](enable-banking.html), [Alertes](alerts.html), [Sauvegardes et données](backups.html), [Sécurité](security.html), [Assistant (MCP)](assistant.html)

## À vérifier avant d'écrire

- Rien de particulier.

## Rédaction

- Rédigée le 2026-12-05, avec une capture (`settings-appearance`, Paramètres › Apparence sur la base de démo).
- Vérifié dans le code : onglets et cartes (`settings.rs`, `render`) ; réglages dans la base, clés d'API, programmes de cours et application Enable Banking dans `local.json` ; formats des dates et montants par langue (`format.rs`) ; « Paramètres » ne peut pas être masqué (`Route::can_hide`).
- Corrigé dans l'app : l'aide de la barre latérale promettait que toute page masquée restait accessible par un raccourci ; seules six en ont un. Nouveau texte : « Une page masquée reste accessible par son raccourci, si elle en a un. »
- 2026-12-06 : nouvel onglet « Aide » dans l'app (entre Assistant et À propos) : « Guide détaillé » (accueil de la doc, `?lang=` de l'app), « Questions fréquentes » (`faq.html`), « Signaler un problème » (GitHub Issues). Section `#help` ajoutée ; les six captures de Paramètres refaites pour montrer le nouvel onglet.
