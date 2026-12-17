# Agentes do kore-skills

Gerado por `node scripts/build-agents.mjs`. Não edite à mão.

**20 agentes, um por pack**, em `agents/<pack>.md` — o ID no OpenCode é o nome do arquivo. Todos usam `mode: all` (podem ser agente principal ou subagente) e só podem carregar as skills do próprio pack.

## Índice

| Agente | Pack | Skills liberadas | Quando usar |
|---|---|---:|---|
| [`ai`](agents/ai.md) | IA & LLMs | 19 | IA & LLMs: prompts, RAG, embeddings, guardrails, avaliação, custo/latência, agentes, OCR, extração estruturada, base de conhecimento e automações com LLM. |
| [`architecture-code`](agents/architecture-code.md) | Arquitetura & Craft | 14 | Arquitetura & Craft: DDD, design de sistemas, escala, API gateway, transações, concorrência, padrões, code standards, documentação no código, estimativas, DevTools e scripts. |
| [`automation`](agents/automation.md) | Automação & Rotinas | 16 | Automação & Rotinas: n8n, regras de e-mail, agenda, planilhas, relatórios em PDF, scraping ético, RSS, watchlist de preços, arquivos, despesas e viagens. |
| [`backend`](agents/backend.md) | Backend & Dados | 32 | Backend & Dados: APIs e contratos, bancos, índices, cache, filas, auth/RBAC, webhooks, pagamentos, e-mails transacionais, tempo real e multi-tenant. |
| [`business`](agents/business.md) | Negócios & Operações | 14 | Negócios & Operações: modelo de negócio, SWOT, mercado, funil e vendas, fornecedores, contratos, orçamento, caixa, KPIs, suporte, RH e onboarding de time. |
| [`career`](agents/career.md) | Carreira & Produtividade | 10 | Carreira & Produtividade: planejamento diário, revisão semanal, metas, hábitos, notas, inbox zero, currículo, entrevista, portfólio e negociação. |
| [`core`](agents/core.md) | Essenciais (originais) | 26 | Essenciais (originais): engenharia de software geral — revisão de código, debug, testes, refatoração, segurança, CI/CD, MCP e documentação técnica. |
| [`data-analytics`](agents/data-analytics.md) | Dados & Analytics | 18 | Dados & Analytics: KPI, modelagem analítica, SQL, ETL, qualidade, dicionário, coortes, funil, A/B, estatística, visualização, forecast, séries temporais, unit economics, anonimização e survey. |
| [`design`](agents/design.md) | Design & UX | 14 | Design & UX: pesquisa e fluxos, arquitetura da informação, wireframes, interação, tokens, tipografia, cor, marca, microcopy, crítica e handoff. |
| [`dev-misc`](agents/dev-misc.md) | Utilidades de Dev | 18 | Utilidades de Dev: regex, datas e fusos, encoding, JSON Schema, YAML, Markdown, Git (arqueologia, conflitos, hooks), formatos, imagens, PDF, QR, mapas, notificações, legado e onboarding de código. |
| [`devops`](agents/devops.md) | DevOps & Infra | 24 | DevOps & Infra: Docker, Kubernetes, Terraform, nginx, TLS, DNS/e-mail, backup, monitoramento, deploy, releases, Git e servidores Linux. |
| [`docs`](agents/docs.md) | Documentação & Escrita | 19 | Documentação & Escrita: README, guias, tutoriais, referência de API, SOPs, propostas, e-mails, releases, estilo, glossário e revisão em pt-BR. |
| [`frontend`](agents/frontend.md) | Frontend & UI | 29 | Frontend & UI: componentes, estado, CSS, rotas, acessibilidade, responsividade, SEO, performance web, PWA, e-mails HTML, i18n e landing pages. |
| [`menocare`](agents/menocare.md) | Menocare | 2 | Menocare: proteção da marca — dossiê, denúncia de perfis/anúncios/sites falsos e takedown em massa. |
| [`mobile-cli`](agents/mobile-cli.md) | Mobile, Desktop & CLI | 12 | Mobile, Desktop & CLI: arquitetura de app, offline/sync, deep links, push, performance, lojas, Electron, extensões de navegador, CLI e automação Windows. |
| [`personas`](agents/personas.md) | Personas & Conselho | 33 | Personas & Conselho: 32 executivos fictícios (CEO, CFO, CTO, CISO, CMO, CPO, COO, CRO, CHRO, conselheiro, VC, coach…) e a skill conselho-executivo para debates multi-persona. |
| [`product`](agents/product.md) | Produto & Projetos | 22 | Produto & Projetos: PRD, discovery, roadmap, MVP, priorização, OKR, métricas, riscos, kickoff, escopo, preço, GTM, reuniões, retro e pesquisa com usuários. |
| [`research`](agents/research.md) | Pesquisa & Análise | 10 | Pesquisa & Análise: literatura, papers, livros, verificação de fontes, citações ABNT/APA, tech radar, teardown de concorrentes, comparação de ferramentas, spikes e trilha de aprendizado. |
| [`security`](agents/security.md) | Segurança & Privacidade | 14 | Segurança & Privacidade: STRIDE, segredos e SBOM, LGPD, CSP/headers, validação de entrada, uploads, SSRF, sessões, senhas, resposta a incidentes e webhooks. |
| [`testing`](agents/testing.md) | Testes & QA | 15 | Testes & QA: plano de testes, Gherkin, cobertura, API/contrato/carga/caos/fuzz, exploratórios, mobile, regressão, bug reports, flakes e massa de teste. |

## Como usar

- **Agente principal:** escolha pelo nome do pack no seletor de agente da sessão (ex.: `frontend`).
- **Subagente:** peça ao agente principal para delegar a ele (ex.: "chame o agente `backend` para revisar esta API").
- Os agentes dos packs ativos são copiados para `~/.config/opencode/agents/<pack>.md` pelo `use-skills`; packs inativos têm o agente removido de lá.
- Guia completo: [docs/guia.md](docs/guia.md). Visão geral: [README.md](README.md).

## O que há em cada arquivo de agente

- **Frontmatter:** `description` (quando usar — também serve para rotear subagentes), `mode: all` e `permissions`: `deny` em `skill *` seguido de `allow` para cada skill do pack.
- **Corpo:** system prompt em pt-BR — papel, quando atuar, como trabalhar, entregável, lista das skills do pack e limites (só carrega skills deste pack; fora do domínio, recomenda o pack adequado).
- **Marca:** `<!-- kore-skills:agent pack=<pack> -->` no fim, usada pelo `use-skills` para reconhecer os arquivos que gerencia.

## Regras para quem edita este repositório

- Fontes da verdade: `packs/`, `packs.json`, `profiles/`, `scripts/build-agents.mjs` e `scripts/use-skills.mjs`.
- **Não edite à mão** `agents/*.md`, `AGENTS.md` nem `CATALOG.md`: edite as fontes e rode os scripts.
- Depois de mudar: `node scripts/build-agents.mjs`, `node scripts/build-catalog.mjs` e `.\use-skills.cmd sync`.
