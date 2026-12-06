# Documentation de Paraige — plan de rédaction

Ce dossier n'est pas publié : GitHub Pages (Jekyll) ignore les dossiers qui commencent par `_`. Il reste lisible dans le dépôt, qui est public : rien de privé ici. Ajouter un fichier `.nojekyll` à la racine le publierait ; il faudrait alors le déplacer.

Une fiche par page de `docs/`, numérotée dans l'ordre de la barre latérale. Chaque fiche dit pour qui est la page, ce qu'elle doit couvrir, les captures à faire, où trouver l'information dans le code, les liens vers les autres pages et ce qu'il faut vérifier avant d'écrire.

## Structure

```
docs/
  index.html            accueil de la doc : une carte par sujet (HTML statique, marche sans JavaScript)
  <sujet>.html          une page par sujet
  _plan/                ces fiches (non publiées)
assets/css/docs.css     mise en page de la doc (barre latérale, texte, encadrés, tableaux)
assets/js/docs.js       la liste des sujets (la seule), la barre latérale, précédent / suivant
assets/img/docs/        captures de la doc : <nom>-fr.webp et <nom>-en.webp
```

**Ajouter une page :**
1. copier une page existante ;
2. changer `data-page`, les titres (`data-title-*`, `<title>`, `<meta name="description">`), le contenu ;
3. ajouter la page dans `SECTIONS` de `assets/js/docs.js` ;
4. ajouter sa carte dans `docs/index.html` ;
5. ajouter sa fiche ici.

## Règles d'écriture

- **Pour l'utilisateur**, pas pour le développeur : des mots simples, des phrases courtes, le « pourquoi » en encadré pour qui veut comprendre.
- **Les deux langues dans la même page**, comme le site : `<p lang="fr">` / `<p lang="en">`, `<span lang>` dans les titres. `site.css` montre la langue choisie.
- **Les libellés de l'app à l'identique**, dans les deux langues, entre guillemets (« Synchroniser » / “Sync”). Les relire dans `crates/app/locales/app.yml` au moment d'écrire.
- **Aucune donnée réelle :**
  - captures faites avec `tools/screenshot.sh` sur la base de démo (`cargo run -p paraige-store --example demo`), jamais sur une vraie base ;
  - captures de navigateur ou de sites tiers : identifiants et codes masqués.
- **Aucune requête externe** : pas de script, de police, d'image ou de mesure d'audience venant d'un autre site.
- **Non-affiliation** rappelée quand un service tiers est nommé (Enable Banking, EODHD, CoinGecko, JustETF, LM Studio, Claude…).
- **Datée :** en bas de chaque page rédigée, `<p class="doc-meta">` avec « Mis à jour le … pour Paraige x.y » / “Updated on … for Paraige x.y”. Une page qui ne correspond plus à l'app est pire que pas de page.
- **Ancres stables** sur les titres (`<h2 id="return">`) : l'app pourra pointer vers une étape précise.
- **Quand une page est rédigée :** retirer l'encadré « En cours de rédaction » et passer son statut à ✅ ci-dessous.

## Captures de la doc

Sur la base de démo seulement, en FR et en EN, thème premium :

1. `cargo run -p paraige-store --example demo -- --out DB` (une base neuve : ses dates suivent le jour) ;
2. langue : `sqlite3 DB "INSERT INTO setting(key,value) VALUES('ui.locale','fr') ON CONFLICT(key) DO UPDATE SET value=excluded.value;"` ;
3. `tools/screenshot.sh PAGE premium OUT.png DB 6` (avec `CLICKS="x,y"` pour ouvrir un formulaire : les boutons n'ont pas la même largeur en FR et en EN, « Modifier » est en `1208,75` et “Edit” en `1265,75` sur la page d'un compte) ;
4. retirer la barre de titre (32 px du haut) pour garder 1440 × 901, puis `cwebp -q 82 -m 6` vers `assets/img/docs/<nom>-fr.webp` et `-en.webp`.

L'écran doit rester déverrouillé : sinon l'app reste sur « Chargement… ».

`CLICKS` accepte aussi `t:texte` (frappe, sans espace), `k:CODE` (touche), `s:-40` (molette) et `d:x,y` (double-clic, pour ouvrir le détail d'un mouvement). Pour une capture qui modifie la base (synchronisation activée, formats, relevé fictif), travailler sur une copie : `sqlite3 DB ".backup COPIE"`. L'aperçu d'un import s'ouvre avec la page `import-file:CHEMIN` ; le compte proposé vient du réglage `import.last_account.<FORMAT>`.

## Composants (`docs.css`)

| Élément | Balisage |
|---|---|
| Surtitre (section) | `<p class="doc-eyebrow">` |
| Chapeau | `<p class="lede">` |
| Étapes numérotées en grand | `<ol class="steps"><li><h3>…</h3><p>…</p></li></ol>` |
| Encadré | `<aside class="callout">` (+ `warn`, `privacy`, `draft`), titre `<p class="callout-title">` |
| Libellé de l'app | `<span class="ui">« Synchroniser »</span>` |
| Touche | `<kbd>⌘</kbd>&nbsp;<kbd>1</kbd>` : l'espace insécable garde la combinaison sur une ligne |
| Tableau | `<table>` (dans `<div class="table-scroll">` s'il est large) |
| Capture | `<figure><div class="window"><img data-shot="docs/<nom>" src="../assets/img/docs/<nom>-en.webp" alt="…" width="…" height="…"></div><figcaption>…</figcaption></figure>` : `site.js` charge la version de la langue choisie |
| Petite fenêtre (déverrouillage, dialogue) | `<figure class="small">` : le cadre prend la largeur de l'image |
| Date de mise à jour | `<p class="doc-meta">` |
| Schéma | `<figure><div class="diagram"><svg viewBox="…" aria-hidden="true">` : textes dans `<tspan lang="fr">` / `<tspan lang="en">`, classes `owner`, `item`, `links`, `name`, `kind`, `debt` (voir `concepts.html`) ; la légende dit l'essentiel |
| Schéma d'entités | `<div class="diagram scroll">` (défile sur mobile au lieu de rétrécir) ; liens en `<line>` (`optional` : pointillés), marqueur `#many` (pied de corbeau), étiquettes `label` (`middle`), noms de tables `tbl`, légende `legend` (voir `database.html`) |

## Avancement

| # | Page | Section | Statut |
|---|---|---|---|
| 01 | [Bienvenue](01-index.md) (`index.html`) | Démarrer | ✅ |
| 02 | [Installer et mettre à jour](02-install.md) | Démarrer | ✅ |
| 03 | [Premiers pas](03-first-steps.md) | Démarrer | ✅ |
| 04 | [Les notions de Paraige](04-concepts.md) | Démarrer | ✅ |
| 05 | [Détenteurs et quotes-parts](05-owners.md) | Votre patrimoine | ✅ |
| 06 | [Banques et comptes](06-accounts.md) | Votre patrimoine | ✅ |
| 07 | [Soldes](07-balances.md) | Votre patrimoine | ✅ |
| 08 | [Actifs](08-assets.md) | Votre patrimoine | ✅ |
| 09 | [Cours des actifs](09-prices.md) | Votre patrimoine | ✅ |
| 10 | [Emprunts](10-loans.md) | Votre patrimoine | ✅ |
| 11 | [Devises](11-currencies.md) | Votre patrimoine | ✅ |
| 12 | [Importer des relevés](12-import.md) | Vos mouvements | ✅ |
| 13 | [Formats CSV](13-csv-formats.md) | Vos mouvements | ✅ |
| 14 | [Synchronisation bancaire](14-enable-banking.md) | Vos mouvements | ✅ (captures du Control Panel, de la fenêtre de liaison et de la page d'erreur à ajouter) |
| 15 | [Mouvements](15-transactions.md) | Vos mouvements | ✅ |
| 16 | [Catégories et règles](16-categorization.md) | Vos mouvements | ✅ |
| 17 | [Objectifs budgétaires](17-budgets.md) | Vos mouvements | ✅ |
| 18 | [Frais fixes](18-recurring.md) | Vos mouvements | ✅ |
| 19 | [Vacances](19-holidays.md) | Vos mouvements | ✅ |
| 20 | [Accueil](20-home.md) | Comprendre | ✅ |
| 21 | [Flux](21-cashflow.md) | Comprendre | ✅ |
| 22 | [Récap et détentions](22-recap.md) | Comprendre | ✅ |
| 23 | [Projection](23-projection.md) | Comprendre | ✅ |
| 24 | [Alertes](24-alerts.md) | Comprendre | ✅ |
| 25 | [Sauvegardes et données](25-backups.md) | Données et sécurité | ✅ |
| 26 | [Sécurité](26-security.md) | Données et sécurité | ✅ |
| 27 | [Confidentialité](27-privacy.md) | Données et sécurité | ✅ |
| 28 | [Assistant (MCP)](28-assistant.md) | Données et sécurité | ✅ (capture d'un échange dans un client à ajouter) |
| 29 | [Paramètres et apparence](29-settings.md) | Réglages et aide | ✅ |
| 30 | [Raccourcis clavier](30-shortcuts.md) | Réglages et aide | ✅ |
| 31 | [Questions fréquentes](31-faq.md) | Réglages et aide | ✅ |
| 32 | [La base de données](32-database.md) | Données et sécurité | ✅ (ajoutée le 2026-12-06 ; dans la barre latérale, après Assistant (MCP)) |

**Ordre de rédaction proposé :**
1. ~~Notions (04), Premiers pas (03), Installer (02)~~ : faits le 2026-12-05.
2. Importer (12), Formats CSV (13), Soldes (07), Catégories (16) : le quotidien.
3. Synchronisation bancaire (14), Sécurité (26), Confidentialité (27).
4. Le reste, par section.

## Liens depuis l'app (plus tard)

Une fois une page en ligne, l'app peut y renvoyer (bouton « Guide détaillé ») : Paramètres › Synchronisation bancaire, fenêtre de liaison (`enable-banking.html#return`), assistant de format CSV, carte Chiffrement.
