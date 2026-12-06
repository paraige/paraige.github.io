# 28 — Assistant (MCP)

> Page : `docs/assistant.html` · Section : Données et sécurité · Titre anglais : Assistant (MCP) · Statut : ✅

## Résumé (déjà sur la page)

- FR : Poser des questions sur votre patrimoine à un assistant, local ou en ligne, en lecture seule.
- EN : Ask an assistant, local or online, about your wealth, read-only.

## Pour qui

Personne qui utilise Claude Desktop, LM Studio, Ollama ou un autre client MCP.

## À couvrir

1. Ce que c'est : un serveur MCP en lecture seule ; l'assistant consulte, ne modifie rien.
2. Activer (Paramètres › Assistant) et le consentement : ce qui est transmis, local ou en ligne.
3. « Totaux seulement » : ni libellés ni mouvements individuels.
4. Brancher : copier la configuration ; Claude Desktop, LM Studio, Ollama (pas à pas).
5. Exemples de questions et de réponses.
6. Dernier accès d'un assistant ; base protégée par mot de passe : non disponible.

## Captures

- Paramètres › Assistant
- Un échange dans un client (données de démo)

## Sources (dans `paraige-rs` sauf mention)

- `crates/mcp`
- carte Assistant des paramètres
- textes `assistant.*`
- fiche 29
- section assistant du site

## Liens vers d'autres pages

- [Confidentialité](privacy.html), [Sécurité](security.html)

## À vérifier avant d'écrire

- [x] Liste des outils exposés (15) à décrire en langage simple ?
- [x] Chemin du fichier de configuration de chaque client.

## Rédaction

- Rédigée le 2026-12-05, avec une capture recadrée (`assistant-settings`) : le bloc de configuration montrait des chemins de cette machine ; la page donne à la place l'exemple macOS (`/Applications/Paraige.app/Contents/MacOS/paraige-mcp`).
- Les 15 outils sont résumés en une phrase ; questions d'exemple ; « Totaux seulement » (recherche de mouvements réduite au résumé, frais fixes sans les débits).
- Chemins de configuration : Claude Desktop (Réglages › Développeur › Modifier la configuration, `claude_desktop_config.json`), LM Studio (`mcp.json`) ; Ollama : par un client compatible MCP (pas de pas-à-pas).
- Reste à faire : la capture d'un échange dans un client (Claude Desktop ou LM Studio) sur la base de démo.
