# Agentes do kore-skills

Gerado por `node scripts/build-agents.mjs`. Não edite à mão.

**60 agentes, um por pack**, em `agents/<pack>.md` — o ID no OpenCode é o nome do arquivo. Todos usam `mode: all` (podem ser agente principal ou subagente) e só podem carregar as skills do próprio pack.

## Índice

| Agente | Pack | Skills liberadas | Quando usar |
|---|---|---:|---|
| [`accessibility`](agents/accessibility.md) | Acessibilidade (A11y) | 16 | Acessibilidade (A11y): WCAG, auditoria, ARIA, testes com leitores de tela e inclusão digital. |
| [`ai`](agents/ai.md) | IA & LLMs | 19 | IA & LLMs: prompts, RAG, embeddings, guardrails, avaliação, custo/latência, agentes, OCR, extração estruturada, base de conhecimento e automações com LLM. |
| [`architecture-code`](agents/architecture-code.md) | Arquitetura & Craft | 14 | Arquitetura & Craft: DDD, design de sistemas, escala, API gateway, transações, concorrência, padrões, code standards, documentação no código, estimativas, DevTools e scripts. |
| [`automation`](agents/automation.md) | Automação & Rotinas | 16 | Automação & Rotinas: n8n, regras de e-mail, agenda, planilhas, relatórios em PDF, scraping ético, RSS, watchlist de preços, arquivos, despesas e viagens. |
| [`backend`](agents/backend.md) | Backend & Dados | 32 | Backend & Dados: APIs e contratos, bancos, índices, cache, filas, auth/RBAC, webhooks, pagamentos, e-mails transacionais, tempo real e multi-tenant. |
| [`blockchain`](agents/blockchain.md) | Blockchain & Web3 | 16 | Blockchain & Web3: smart contracts, wallets, segurança on-chain, tokens e auditoria. |
| [`business`](agents/business.md) | Negócios & Operações | 14 | Negócios & Operações: modelo de negócio, SWOT, mercado, funil e vendas, fornecedores, contratos, orçamento, caixa, KPIs, suporte, RH e onboarding de time. |
| [`career`](agents/career.md) | Carreira & Produtividade | 10 | Carreira & Produtividade: planejamento diário, revisão semanal, metas, hábitos, notas, inbox zero, currículo, entrevista, portfólio e negociação. |
| [`cloud`](agents/cloud.md) | Cloud (AWS/GCP/Azure) | 16 | Cloud (AWS/GCP/Azure): arquitetura, IAM, redes, serverless, containers gerenciados, custo e migração. |
| [`community`](agents/community.md) | Comunidade & DevRel | 16 | Comunidade & DevRel: programa de comunidade, eventos, moderação, advocacy e feedback loop. |
| [`compliance`](agents/compliance.md) | Compliance & Governança | 16 | Compliance & Governança: SOC2, ISO 27001, políticas, evidências, auditoria e gestão de risco. |
| [`content`](agents/content.md) | Conteúdo & Editorial | 16 | Conteúdo & Editorial: calendário editorial, pauta, produção, distribuição e reaproveitamento. |
| [`core`](agents/core.md) | Essenciais (originais) | 26 | Essenciais (originais): engenharia de software geral — revisão de código, debug, testes, refatoração, segurança, CI/CD, MCP e documentação técnica. |
| [`data-analytics`](agents/data-analytics.md) | Dados & Analytics | 18 | Dados & Analytics: KPI, modelagem analítica, SQL, ETL, qualidade, dicionário, coortes, funil, A/B, estatística, visualização, forecast, séries temporais, unit economics, anonimização e survey. |
| [`data-engineering`](agents/data-engineering.md) | Engenharia de Dados | 16 | Engenharia de Dados: pipelines, lakehouse, streaming, orquestração, contratos de dados e ingestão. |
| [`databases`](agents/databases.md) | Bancos de Dados (Admin) | 16 | Bancos de Dados (Admin): administração, replicação, backup, tuning, migrations grandes e operação de bancos. |
| [`design`](agents/design.md) | Design & UX | 14 | Design & UX: pesquisa e fluxos, arquitetura da informação, wireframes, interação, tokens, tipografia, cor, marca, microcopy, crítica e handoff. |
| [`dev-misc`](agents/dev-misc.md) | Utilidades de Dev | 18 | Utilidades de Dev: regex, datas e fusos, encoding, JSON Schema, YAML, Markdown, Git (arqueologia, conflitos, hooks), formatos, imagens, PDF, QR, mapas, notificações, legado e onboarding de código. |
| [`devops`](agents/devops.md) | DevOps & Infra | 24 | DevOps & Infra: Docker, Kubernetes, Terraform, nginx, TLS, DNS/e-mail, backup, monitoramento, deploy, releases, Git e servidores Linux. |
| [`docs`](agents/docs.md) | Documentação & Escrita | 19 | Documentação & Escrita: README, guias, tutoriais, referência de API, SOPs, propostas, e-mails, releases, estilo, glossário e revisão em pt-BR. |
| [`ecommerce`](agents/ecommerce.md) | E-commerce | 16 | E-commerce: catálogo, checkout, frete, antifraude, conversão e pós-compra. |
| [`education`](agents/education.md) | Educação & Treinamento | 16 | Educação & Treinamento: cursos, trilhas, avaliação, LMS, materiais didáticos e onboarding. |
| [`email-marketing`](agents/email-marketing.md) | E-mail Marketing | 16 | E-mail Marketing: entregabilidade, campanhas, segmentação, automações e métricas. |
| [`embedded-iot`](agents/embedded-iot.md) | Embedded & IoT | 16 | Embedded & IoT: firmware, dispositivos, conectividade, OTA, telemetria e segurança IoT. |
| [`finance`](agents/finance.md) | Finanças & Controladoria | 16 | Finanças & Controladoria: DRE, conciliação, faturamento, cobrança, impostos e planejamento financeiro. |
| [`frontend`](agents/frontend.md) | Frontend & UI | 29 | Frontend & UI: componentes, estado, CSS, rotas, acessibilidade, responsividade, SEO, performance web, PWA, e-mails HTML, i18n e landing pages. |
| [`game-dev`](agents/game-dev.md) | Game Dev | 16 | Game Dev: game design, loops, economia, live ops, QA e publicação de jogos. |
| [`healthcare-ops`](agents/healthcare-ops.md) | Operações em Saúde | 16 | Operações em Saúde: agendamento, prontuário, fluxos de clínica e LGPD em saúde (não clínico). |
| [`hr`](agents/hr.md) | RH & Pessoas | 16 | RH & Pessoas: recrutamento, onboarding, avaliação, feedback, cultura e políticas de pessoas. |
| [`i18n-l10n`](agents/i18n-l10n.md) | Internacionalização & L10n | 16 | Internacionalização & L10n: tradução, locale, formatos, glossários e fluxo de localização. |
| [`identity-iam`](agents/identity-iam.md) | Identidade & IAM | 16 | Identidade & IAM: SSO, OIDC, SAML, SCIM, MFA, provisionamento e governança de acesso. |
| [`innovation`](agents/innovation.md) | Inovação & P&D | 16 | Inovação & P&D: discovery técnico, protótipos, experimentos, patentes e gestão de P&D. |
| [`legal`](agents/legal.md) | Jurídico & Contratos | 16 | Jurídico & Contratos: termos, política de privacidade, DPA, NDA e revisão contratual (não é parecer jurídico). |
| [`logistics`](agents/logistics.md) | Logística & Supply Chain | 16 | Logística & Supply Chain: estoque, picking, transporte, rastreio, last mile e nível de serviço. |
| [`marketing`](agents/marketing.md) | Marketing & Growth | 16 | Marketing & Growth: campanhas, copy, canais, atribuição, CRO e growth loops. |
| [`media`](agents/media.md) | Mídia & Audiovisual | 16 | Mídia & Audiovisual: roteiro, produção, edição, publicação, distribuição e direitos. |
| [`menocare`](agents/menocare.md) | Menocare | 2 | Menocare: proteção da marca — dossiê, denúncia de perfis/anúncios/sites falsos e takedown em massa. |
| [`messaging`](agents/messaging.md) | Mensageria & Eventos | 16 | Mensageria & Eventos: Kafka, RabbitMQ, pub/sub, schemas, DLQ, ordering e exactly-once. |
| [`mlops`](agents/mlops.md) | MLOps | 16 | MLOps: treino, deploy, monitoramento de modelos, feature store e ciclo de vida de ML. |
| [`mobile-cli`](agents/mobile-cli.md) | Mobile, Desktop & CLI | 12 | Mobile, Desktop & CLI: arquitetura de app, offline/sync, deep links, push, performance, lojas, Electron, extensões de navegador, CLI e automação Windows. |
| [`networking`](agents/networking.md) | Redes & Infra | 16 | Redes & Infra: DNS, CDN, VPN, firewall, load balancer, roteamento e zero trust. |
| [`no-code`](agents/no-code.md) | No-code & Low-code | 16 | No-code & Low-code: Airtable, Notion, Zapier/Make, Apps Script e automações sem código. |
| [`observability`](agents/observability.md) | Observabilidade | 16 | Observabilidade: métricas, traces, logs, dashboards, alertas e instrumentação. |
| [`open-source`](agents/open-source.md) | Open Source | 16 | Open Source: governança, contribuições, licenças, releases e comunidade de OSS. |
| [`operations`](agents/operations.md) | Operações & Processos | 16 | Operações & Processos: SOPs, compras, logística, qualidade, fornecedores e melhoria contínua. |
| [`payments`](agents/payments.md) | Pagamentos & Billing | 16 | Pagamentos & Billing: assinaturas, billing, conciliação, chargeback, antifraude e meios de pagamento. |
| [`personas`](agents/personas.md) | Personas & Conselho | 33 | Personas & Conselho: 32 executivos fictícios (CEO, CFO, CTO, CISO, CMO, CPO, COO, CRO, CHRO, conselheiro, VC, coach…) e a skill conselho-executivo para debates multi-persona. |
| [`platform-eng`](agents/platform-eng.md) | Engenharia de Plataforma | 16 | Engenharia de Plataforma: golden paths, IDP, developer experience, self-service e paved roads. |
| [`product`](agents/product.md) | Produto & Projetos | 22 | Produto & Projetos: PRD, discovery, roadmap, MVP, priorização, OKR, métricas, riscos, kickoff, escopo, preço, GTM, reuniões, retro e pesquisa com usuários. |
| [`public-sector`](agents/public-sector.md) | Setor Público & GovTech | 16 | Setor Público & GovTech: processos, licitações, transparência, serviços digitais e conformidade pública. |
| [`real-estate`](agents/real-estate.md) | Imobiliário | 16 | Imobiliário: captação, anúncio, visita, proposta, contrato e CRM imobiliário. |
| [`research`](agents/research.md) | Pesquisa & Análise | 10 | Pesquisa & Análise: literatura, papers, livros, verificação de fontes, citações ABNT/APA, tech radar, teardown de concorrentes, comparação de ferramentas, spikes e trilha de aprendizado. |
| [`sales`](agents/sales.md) | Vendas & CRM | 16 | Vendas & CRM: pipeline, prospecção, proposta, forecast, CRM e playbook comercial. |
| [`security`](agents/security.md) | Segurança & Privacidade | 14 | Segurança & Privacidade: STRIDE, segredos e SBOM, LGPD, CSP/headers, validação de entrada, uploads, SSRF, sessões, senhas, resposta a incidentes e webhooks. |
| [`seo-growth`](agents/seo-growth.md) | SEO & Crescimento Orgânico | 16 | SEO & Crescimento Orgânico: SEO técnico, on-page, conteúdo, links, SERP e medição. |
| [`social-media`](agents/social-media.md) | Redes Sociais | 16 | Redes Sociais: calendário, copy, comunidade, crise, creators e métricas. |
| [`spreadsheets`](agents/spreadsheets.md) | Planilhas Avançadas | 16 | Planilhas Avançadas: fórmulas, modelagem, dashboards, qualidade e automação em planilhas. |
| [`sre`](agents/sre.md) | SRE & Confiabilidade | 16 | SRE & Confiabilidade: SLO/SLI, error budget, on-call, capacidade, toil e resposta a incidentes. |
| [`support-cx`](agents/support-cx.md) | Suporte & CX | 16 | Suporte & CX: helpdesk, SLA, base de conhecimento, voz do cliente e qualidade de atendimento. |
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
