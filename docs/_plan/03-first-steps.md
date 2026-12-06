# 03 — Premiers pas

> Page : `docs/first-steps.html` · Section : Démarrer · Titre anglais : First steps · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : De l'écran d'accueil à une première vue de votre patrimoine : détenteur, banque, compte, premier relevé.
- EN : From the welcome screen to a first view of your wealth: owner, bank, account, first statement.

## Pour qui

Nouvel utilisateur, juste après l'installation.

## À couvrir

1. L'écran de bienvenue en trois étapes : « Qui suivez-vous ? » (un détenteur), « Votre banque et votre premier compte », « Vos premiers mouvements » (importer un relevé CSV).
2. Ou : restaurer une sauvegarde si Paraige a déjà été utilisé.
3. Ensuite, dans l'ordre conseillé : autres détenteurs (conjoint, enfants), autres comptes et livrets, un solde par compte, les actifs, les emprunts.
4. Importer les relevés des derniers mois ; catégoriser ce qui reste (page Catégorisation) ; créer quelques règles.
5. Regarder le résultat : Accueil (patrimoine), Flux (dépenses du mois), Récap.
6. Ce qui peut attendre : cours automatiques, objectifs budgétaires, synchronisation bancaire, projection, assistant.

## Captures

- Écran de bienvenue (base vide)
- Accueil après quelques imports (base de démo)

## Sources (dans `paraige-rs` sauf mention)

- `crates/app/src/pages/welcome.rs`
- textes `welcome.*` de `app.yml`

## Liens vers d'autres pages

- [Les notions de Paraige](concepts.html), [Détenteurs et quotes-parts](owners.html), [Banques et comptes](accounts.html), [Importer des relevés](import.html), [Catégories et règles](categorization.html), [Accueil](home.html)

## À vérifier avant d'écrire

- [x] Libellés exacts de l'écran de bienvenue (relus sur la capture du 2026-12-06).

## Rédaction

- Rédigée le 2026-12-05. Capture : l'Accueil du site (`data-shot="home"`).
- [x] Capture de l'écran de bienvenue (`welcome-fr|en.webp`, 2026-12-06) : base vide, thème Premium, avec un dossier personnel fictif (`HOME`) ; l'app affiche désormais les chemins sous le dossier personnel en `~/…` (`paths::shown`), d'où `~/Library/Application Support/Paraige/paraige.db`.
