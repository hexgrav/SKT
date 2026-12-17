# Changelog

Histórico de versões do kore-skills. Datas em horário de Brasília (UTC-3).

## [0.4.1] — 2026-12-17

### Adicionado
- `LICENSE` (MIT, Copyright (c) 2026 Lucas Martins / hexgrav).
- README reescrito e detalhado: visão geral, para que serve, como funciona, mapa dos 60 packs (o que cada um cobre), perfis com composição, uso passo a passo, estrutura, manutenção, solução de problemas e seção completa de licença/direitos/responsabilidades.
- `docs/guia.md` atualizado (8 perfis, tabela de perfis, seção de licença e direitos).
- Formatação visual reforçada (títulos, tabelas, badges, blocos de destaque) para leitura rápida.

## [0.4.0] — 2026-12-17

### Adicionado
- Escala para **60 packs / 60 agentes / 1001 skills** (alvo 60 agentes e 1000+ skills).
- 40 novos packs: cloud, databases, data-engineering, mlops, sre, platform-eng, networking, observability, messaging, identity-iam, compliance, legal, finance, sales, marketing, content, support-cx, hr, operations, ecommerce, payments, education, healthcare-ops, real-estate, logistics, media, i18n-l10n, accessibility, seo-growth, email-marketing, social-media, community, no-code, spreadsheets, open-source, innovation, game-dev, embedded-iot, blockchain, public-sector.
- 640 novas skills (16 por novo pack) cobrindo os domínios acima; 361 skills originais preservadas.
- 40 novos agentes (um por novo pack), com prompt e permissões restritas ao pack.
- Perfis novos: `ops`, `data`, `growth`; perfis `dev` e `negocios` ampliados; `full` agora com 60 packs.

## [0.3.0] — 2026-12-17

### Adicionado
- `scripts/build-agents.mjs` agora também gera o `AGENTS.md` — índice dos 20 agentes (nome, pack, skills liberadas, quando usar) e regras para quem edita o repositório.
- `docs/guia.md` — guia completo: conceitos, carregamento no OpenCode, permissões, uso por projeto, manutenção, teste seguro e solução de problemas.
- `examples/opencode.projeto.jsonc` — exemplo de config de projeto somando packs.
- `CHANGELOG.md`, seção "Documentação" e "Problemas comuns" no README.

## [0.2.0] — 2026-12-17

### Adicionado
- 20 agentes, um por pack (`agents/<pack>.md`): `mode: all` (principal ou subagente), system prompt próprio e permissão de skill restrita ao pack (`deny *` + `allow` por skill).
- Sincronia automática dos agentes em `~/.config/opencode/agents/` pelo `use-skills`: instala os packs ativos, remove os inativos, preserva agentes de outros nomes.
- Comando `use-skills sync`; opção `--agents-dir`; `status` lista os agentes instalados e avisa sobre sincronia pendente.
- Coluna "Agente" na tabela de packs, seção "Agentes" no README e linha do agente em cada pack do `CATALOG.md`.
- `scripts/build-agents.mjs` (dados editoriais dos agentes → `agents/*.md`).

## [0.1.0] — 2026-12-17

### Adicionado
- Biblioteca com 361 skills em 20 packs (`packs/<pack>/<skill>/SKILL.md`).
- Seleção pela chave `skills` do `opencode.json`; pasta padrão `~/.config/opencode/skills` esvaziada.
- `scripts/use-skills.mjs` + `use-skills.cmd` (`list`, `status`, `use`, `add`, `remove`, `profile`, `on`, `off`), com backup `opencode.json.bak` e preservação do resto da config.
- Perfis `full` (361), `dev` (221), `core` (26), `personas` (59), `negocios` (131).
- `scripts/build-catalog.mjs` + `CATALOG.md`; `README.md`; `packs.json`.
- Publicação: repositório privado `kore-skills` e depois `SKT` (público).