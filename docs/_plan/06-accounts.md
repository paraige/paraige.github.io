# 06 — Banques et comptes

> Page : `docs/accounts.html` · Section : Votre patrimoine · Titre anglais : Banks and accounts · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Créer ses banques et ses comptes, les types de comptes, clôturer plutôt que supprimer, la page d'un compte.
- EN : Create banks and accounts, account types, close rather than delete, the account page.

## Pour qui

Tout utilisateur, au moment de décrire ses comptes.

## À couvrir

1. Banques (Administration › Banques & formats CSV) : nom, formats CSV rattachés, lien avec la synchronisation.
2. Comptes : type (comptes courants, livrets, comptes titres, cartes, espèces), devise, IBAN, détenteurs, dates d'ouverture et de clôture, « bloqué jusqu'au », taux d'intérêt.
3. Clôturer ou supprimer : la suppression est impossible dès qu'il y a des mouvements ou des soldes ; on clôture.
4. La page d'un compte : détails, synchronisation bancaire, ajouter un solde, historique des soldes, mouvements.
5. Page Comptes (vue d'ensemble) et page Administration › Comptes.
6. Comptes qui détiennent des actifs (fiche 33) : carte « Actifs du compte » sur la page du compte (actifs, quantités, cours, total ; comparaison avec le solde de la banque au même jour, écart à partir de 1 €) ; badge « Actifs » ou « Écart +80 € » et date du jour sur la page Comptes ; « Cours du jour » dans Administration › Comptes ; un compte titres vide explique comment rattacher ses actifs.
7. Pourquoi l'Accueil range ces titres sous « ETF » et la page Comptes sous leur compte ; les espèces d'un PEA à décrire comme un compte à part.

## Captures

- Administration › Comptes
- Page d'un compte (base de démo)
- Formulaire de compte

## Sources (dans `paraige-rs` sauf mention)

- `admin_accounts.rs`, `admin_account_detail.rs`, `admin_banks.rs`, `accounts.rs`
- textes `account_type.*`
- fiches 08, 13

## Liens vers d'autres pages

- [Détenteurs et quotes-parts](owners.html), [Soldes](balances.html), [Importer des relevés](import.html), [Synchronisation bancaire](enable-banking.html), [Formats CSV](csv-formats.html)

## À vérifier avant d'écrire

- [x] À quoi sert « bloqué jusqu'au » dans les calculs (liquidités disponibles ?).

## Rédaction

- Rédigée le 2026-12-05, avec trois captures : page d'un compte (`docs/account-page`), page du PEA de la démo avec la carte « Actifs du compte » (`docs/account-pea`), page Comptes (`docs/accounts-pea`).
- Vérifié dans le code : banque facultative, « + Nouvelle banque… » en bas de la liste (`forms::bank_choices`) ; taux entre 0 et 100 %, utilisé par la projection (moyenne pondérée des comptes, `projection.rs`) ; « Bloqué jusqu'au » : badge sur la page Comptes et liquidités de l'assistant (`liquidity_at`), aucun effet sur le patrimoine ; un compte compte jusqu'à sa date de clôture (`is_open_at`) ; « Clôturer » = aujourd'hui ; suppression refusée avec mouvements ou soldes ; solde ancien en orange après 45 jours (`STALE_AFTER_DAYS`) ; un clic sur une ligne de la page Comptes ouvre la page du compte (ajouté le 2026-12-05 pendant la rédaction), comme Administration › Comptes et la page d'une banque.
