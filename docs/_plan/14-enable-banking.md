# 14 — Synchronisation bancaire

> Page : `docs/enable-banking.html` · Section : Vos mouvements · Titre anglais : Bank sync · Statut : ✅ rédigée

## Résumé (déjà sur la page)

- FR : Relier ses comptes avec Enable Banking : votre propre application, l'autorisation, la synchronisation, le renouvellement.
- EN : Link your accounts with Enable Banking: your own application, the authorisation, syncing, renewal.

## Pour qui

Personne qui veut éviter les imports CSV pour une banque disponible chez Enable Banking.

## À couvrir

1. À quoi ça sert, ce que ça ne fait pas (lecture seule DSP2, pas de synchro en arrière-plan, limites de la banque).
2. Confidentialité (encadré) : ce qui transite par Enable Banking ; Paraige ne voit jamais les identifiants bancaires ; la clé privée est rangée dans le trousseau ; non-affiliation.
3. Étape 1 : compte Enable Banking (connexion par lien e-mail).
4. Étape 2 : application de production dans le Control Panel ; adresse de retour `https://localhost:9999/callback` exactement ; la clé `.pem` porte l'identifiant de l'application.
5. Étape 3 : « Activate by linking accounts », relier tous les comptes à suivre ; ne pas utiliser « Request activation ».
6. Étape 4 : Paramètres › Synchronisation bancaire : clé, adresse Production, Enregistrer, Tester ; puis supprimer le `.pem` (Paraige le propose).
7. Étape 5 : relier un compte ; la page d'erreur du navigateur est normale ; copier l'adresse, la coller dans Paraige ; associer les comptes.
8. Au quotidien : Synchroniser, Synchroniser tout ; notification (importés, doublons probables laissés de côté, écart de solde) ; les mouvements non catégorisés vont dans Catégorisation.
9. Renouveler (alerte d'échéance, 15 jours par défaut), Reconnecter, Autoriser d'autres comptes.
10. Délier, arrêter.
11. Dépannage : tableau symptôme / cause / que faire (adresse de retour refusée, aucun compte donné, application inactive, autorisation expirée, autre demande, historique court, livret absent).
12. Essayer sans vraie banque : application Sandbox, `http://localhost:9999/callback`, Mock ASPSP.

## Captures

- Paramètres › Synchronisation bancaire (guide)
- Fenêtre de liaison : choix de la banque, attente en production, association
- Adresse de retour refusée
- Bloc du compte avec « Renouveler »
- Page d'erreur Safari / Chrome (code masqué)
- Control Panel (à fournir par l'utilisateur, identifiants masqués)

## Sources (dans `paraige-rs` sauf mention)

- `crates/app/src/bank_sync.rs`, `settings_bank_sync.rs`
- `crates/fetch/src/enable_banking.rs`
- fiches 27 et 31 §3 (plan détaillé et tableau de dépannage)

## Liens vers d'autres pages

- [Banques et comptes](accounts.html), [Soldes](balances.html), [Importer des relevés](import.html), [Catégories et règles](categorization.html), [Sécurité](security.html), [Confidentialité](privacy.html), [Alertes](alerts.html)

## À vérifier avant d'écrire

- [ ] Relier d'autres comptes après l'activation : possible dans le Control Panel ?
- [ ] Texte exact des pages d'erreur Safari, Chrome, Firefox sur `https://localhost`.
- [ ] Aperçu des doublons probables : à documenter s'il est ajouté.

## Rédaction

- Rédigée le 2026-12-05, avec une capture (`eb-settings`, base de démo avec `eb.enabled`, sans clé).
- Vérifié dans le code : clé scellée par le trousseau quand il existe (`settings_bank_sync.rs`) ; attente de 10 minutes ; récupération depuis la dernière synchronisation moins 7 jours, ou depuis le dernier mouvement du compte pour une nouvelle liaison (`sync_from`) ; propositions sûres seules appliquées à la synchronisation ; alerte d'échéance 15 jours (`alerts.eb_expiry_days`).
- Corrigé dans l'app en vérifiant : l'historique des imports affichait « Ancienne application » pour les lots de synchronisation ; il affiche maintenant « Synchronisation bancaire » dans la colonne Fichier. Ces lots ne s'annulent pas (la page le dit).
- Reste à vérifier : relier d'autres comptes après l'activation dans le Control Panel ; texte exact des pages d'erreur des navigateurs. Captures à faire : fenêtre de liaison, page d'erreur (code masqué), bloc du compte avec « Renouveler », Control Panel (fourni par l'utilisateur).
