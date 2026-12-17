# Catálogo de skills

Gerado por `node scripts/build-catalog.mjs`. Não edite à mão.

Total: **1001 skills** em 60 packs.

## Essenciais (originais) — `core` (26 skills)

As 26 skills originais do Kore: revisão de código, testes, segurança, arquitetura, CI/CD, MCP e fluxo de trabalho.

Agente: [`agents/core.md`](agents/core.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `accessibility-review` | Revisa acessibilidade de interfaces e conteúdo. Use em UI web, componentes, formulários, navegação por teclado e auditorias a11y. |
| `api-design-contract` | Projeta ou revisa APIs e contratos. Use ao criar/alterar endpoints, schemas, eventos, SDKs ou integrações entre frontend e backend. |
| `architecture-decision` | Documenta decisões técnicas e tradeoffs. Use para escolhas de arquitetura, tecnologia, padrões, migrações ou decisões com impacto de longo prazo. |
| `ci-cd-release` | Melhora pipelines CI/CD e processos de release. Use para build, testes, deploy, rollback, versionamento, feature flags e confiabilidade de entrega. |
| `code-review-deslop` | Revisão de código focada em bugs, riscos, regressões e remoção de artefatos de IA. Use antes de PR, após geração de código ou ao revisar diffs. |
| `data-migration-safe` | Planeja e executa migrações de dados/schema com segurança. Use para migrations, backfills, mudanças incompatíveis, rollout e rollback. |
| `debug-sistematico` | Debug sistemático baseado em evidência. Use para erros, falhas intermitentes, regressões, comportamento inesperado ou problemas de performance. |
| `dependency-audit` | Avalia e atualiza dependências com segurança. Use para upgrades, vulnerabilidades, auditoria de licenças, redução de superfície e gestão de supply chain. |
| `docs-runbook` | Escreve documentação técnica e runbooks acionáveis. Use para READMEs, guias operacionais, onboarding, procedimentos de incidente e handoffs. |
| `friction-log` | Caderno de atrito da oficina — anote uma linha JSON quando trabalho repetitivo, manual ou lento custar turnos. Use sempre que você perceber que já fez a mesma coisa antes ou que um script faria o que você está fazendo na mão. |
| `git-commit-pr` | Cria commits e PRs claros, seguros e revisáveis. Use ao preparar mudanças para versionamento, abrir PR ou organizar histórico. |
| `hexp` | Especialista máximo em pentest e auditoria de segurança autorizada para sites, APIs, apps e infra. Faz mapeamento de superfície, caça falhas com evidência, prioriza risco e entrega relatório + prompt de correção + checklist de reteste. |
| `mcp-automation-events` | Usa eventos MCP com automações do OpenCode. Use para criar jobs acionados por eventos, webhooks MCP, polling alternativo e workflows event-driven. |
| `mcp-integration` | Configura e depura integrações MCP no OpenCode. Use ao adicionar servidores MCP, autenticar OAuth, listar recursos/eventos ou integrar ferramentas externas via MCP. |
| `mcp-security-auth` | Endurece segurança e autenticação de integrações MCP. Use ao configurar OAuth, tokens, permissões, segredos, allowlists e revisão de risco em servidores MCP. |
| `mcp-server-builder` | Projeta e implementa servidores MCP. Use ao criar tools, resources, prompts, eventos ou servidores MCP locais/remotos para integrar sistemas externos a agentes. |
| `observability-incident` | Investiga incidentes e problemas em produção com observabilidade. Use para erros 5xx, latência, falhas intermitentes, filas, jobs, deploys e incidentes. |
| `performance-optimization` | Otimiza performance com medição antes e depois. Use para lentidão, alto custo, N+1, renderização lenta, bundle grande ou uso excessivo de recursos. |
| `refactor-seguro` | Refatora código com segurança e sem mudar comportamento. Use para melhorar legibilidade, reduzir duplicação, simplificar design ou preparar mudanças maiores. |
| `requirements-clarity` | Clarifica requisitos ambíguos antes de implementar. Use quando o pedido tiver lacunas, tradeoffs, escopo incerto ou risco de retrabalho. |
| `run-test-once` | Compila e roda a suíte de testes do projeto atual num comando só — build system detectado automaticamente, sai com exit code + tail de 40 linhas. Use toda vez que precisar validar build/testes, em vez de descobrir o build system na mão. |
| `security-review` | Revisa código e mudanças com foco em segurança. Use para PRs, APIs, auth, uploads, dados sensíveis, dependências ou antes de release. |
| `tdd-rigoroso` | Aplica TDD rigoroso com ciclo red-green-refactor. Use quando implementar funcionalidades, corrigir bugs ou alterar comportamento verificável. |
| `testing-strategy` | Define estratégia de testes eficaz. Use ao decidir o que testar, escolher níveis de teste, melhorar cobertura útil ou desenhar suítes confiáveis. |
| `tool-agent-design` | Projeta skills, tools e fluxos agentic eficazes. Use ao criar skills, definir prompts de agente, desenhar tool contracts ou automatizar workflows com segurança. |
| `tool-auditor` | Ciclo completo da oficina de meta-ferramentas — lê log de atrito e registry, prioriza candidatos por score, escolhe veículo, constrói a ferramenta, testa contra baseline e atualiza lifecycle. Use no comando "auditar" ou no cron diário. |

## Frontend & UI — `frontend` (29 skills)

Componentes, estado, CSS, responsividade, SEO, performance web, PWA e landing pages.

Agente: [`agents/frontend.md`](agents/frontend.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `browser-compatibility-check` | Use ao avaliar suporte de recursos web e compatibilidade entre navegadores e dispositivos. |
| `bundle-size-budget` | Use para medir e reduzir bundle JS/CSS: orçamento, análise e code splitting. |
| `client-data-caching` | Use ao definir cache de dados no cliente: invalidação, revalidação, optimistic updates e freshness. |
| `component-test-strategy` | Use ao escrever testes de componentes de UI: comportamento, eventos, acessibilidade e mocks. |
| `css-architecture` | Use ao organizar CSS em escala: camadas, convenções de nome, escopo e utilitários. |
| `dark-mode-theming` | Use ao implementar tema claro/escuro: tokens, persistência, contraste e imagens. |
| `design-tokens-system` | Use ao criar tokens de design (cor, espaço, tipografia, raio) e conectá-los a tema e componentes. |
| `e2e-playwright-flows` | Use ao criar ou revisar testes E2E com Playwright: fluxos críticos, seletores estáveis, fixtures e flakes. |
| `file-upload-ux` | Use ao projetar upload de arquivos: arrastar e soltar, progresso, limites, cancelamento e erros. |
| `form-ux-validation` | Use ao desenhar formulários: validação, mensagens de erro, estados e acessibilidade de campos. |
| `frontend-api-layer` | Use ao estruturar a camada de chamadas HTTP do frontend: client, tipos, erros, auth e retries. |
| `frontend-build-tooling` | Use ao configurar ou revisar build de frontend: bundler, dev server, variáveis de ambiente e scripts. |
| `frontend-component-design` | Use ao criar ou revisar componentes de UI reutilizáveis: API de props, variantes, estados e composição. |
| `frontend-routing-design` | Use ao projetar rotas e navegação de SPA/MPA: layouts, guards, deep links e página 404. |
| `frontend-state-management` | Use ao escolher e estruturar estado em apps frontend: local, global, servidor, cache e URL. |
| `html-email-template` | Use ao construir e-mails transacionais em HTML que renderizam bem em Outlook, Gmail e mobile. |
| `i18n-localization` | Use ao internacionalizar produto: chaves, pluralização, datas, moedas, RTL e fluxo de tradução. |
| `landing-page-build` | Use ao construir landing page a partir de um briefing: estrutura, copy, prova social, SEO e CTA. |
| `pwa-offline-support` | Use ao transformar app web em PWA: manifest, service worker, cache offline e instalação. |
| `responsive-layout-audit` | Use ao revisar responsividade: breakpoints, overflow, toque, tabelas e imagens em telas pequenas e grandes. |
| `seo-technical-audit` | Use ao auditar SEO técnico: metadados, sitemap, robots, canonical, dados estruturados e renderização. |
| `skeleton-loading-ux` | Use ao projetar carregamento e skeletons: evitar layout shift, feedback e tempo percebido. |
| `ssr-hydration-debug` | Use ao depurar SSR/hidratação: mismatch, dados iniciais, cookies e diferenças servidor/cliente. |
| `storybook-component-docs` | Use ao documentar componentes em Storybook: stories, variantes, estados e exemplos de uso. |
| `ux-error-states` | Use ao definir estados de erro, vazio e recuperação para que a interface seja clara e acionável. |
| `visual-regression-tests` | Use ao configurar ou revisar testes de regressão visual: baseline, screenshots, ambientes e revisão. |
| `web-app-onboarding-flow` | Use ao desenhar o primeiro uso de um app web: boas-vindas, tarefas guiadas, estados vazios e ativação. |
| `web-motion-design` | Use ao adicionar animações e transições web com propósito, performance e respeito a prefers-reduced-motion. |
| `web-vitals-optimization` | Use para diagnosticar e melhorar Core Web Vitals (LCP, INP, CLS) com medição antes e depois. |

## Backend & Dados — `backend` (32 skills)

APIs, bancos, cache, filas, autenticação, webhooks, pagamentos, e-mails e multi-tenant.

Agente: [`agents/backend.md`](agents/backend.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `api-docs-openapi` | Use ao documentar APIs com OpenAPI: especificação, exemplos, erros e geração de clientes. |
| `api-error-modeling` | Use ao padronizar erros de API: códigos, formato, mensagens, correlação e documentação. |
| `api-pagination-design` | Use ao padronizar listas de API: offset versus cursor, filtros, ordenação e limites. |
| `api-rate-limiting` | Use ao definir rate limiting: algoritmos, chaves, limites, resposta 429 e cabeçalhos de comunicação. |
| `api-versioning-strategy` | Use ao versionar APIs: URL versus header, depreciação, compatibilidade e janela de migração. |
| `audit-trail-design` | Use ao projetar trilha de auditoria: eventos imutáveis, quem, o quê e quando, retenção e consulta. |
| `authentication-flow-design` | Use ao implementar autenticação: senha, sessão, tokens, MFA, recuperação e renovação. |
| `authorization-rbac-design` | Use ao projetar autorização: papéis, permissões, verificações de política, herança e negação por padrão. |
| `backend-service-layering` | Use ao estruturar um serviço backend em camadas: rotas, casos de uso, domínio, repositório e injeção de dependências. |
| `background-jobs-queues` | Use ao projetar tarefas assíncronas: filas, retries, dead-letter, idempotência e agendamento. |
| `caching-strategy-design` | Use ao planejar cache em aplicações: camadas, TTL, invalidação, thundering herd e consistência. |
| `csv-import-export` | Use ao implementar importação e exportação CSV: encoding, separador, validação, erros por linha e streaming. |
| `database-indexing-strategy` | Use ao decidir índices: seletividade, índices compostos, cobertura, custo de escrita e manutenção. |
| `database-schema-design` | Use ao modelar schema relacional: entidades, chaves, relacionamentos, constraints e evolução. |
| `environment-config-design` | Use ao organizar configuração por ambiente: variáveis, defaults, validação no boot e segredos. |
| `event-driven-architecture` | Use ao desenhar comunicação por eventos: tópicos, contratos, garantias de entrega, consumidores e evolução. |
| `feature-flags-rollout` | Use ao promover entregas graduais: flags, coortes, kill switch, métricas e limpeza. |
| `file-upload-backend` | Use ao implementar upload e armazenamento de arquivos: validação, limites, nomes, storage e entrega. |
| `graphql-schema-design` | Use ao modelar schema GraphQL: tipos, nulabilidade, conexões, problema N+1 e evolução. |
| `idempotency-design` | Use ao tornar operações repetíveis seguras: chaves de idempotência, deduplicação e retries. |
| `multi-tenant-architecture` | Use ao projetar multi-tenancy: isolamento de dados, roteamento, planos e prevenção de vazamento entre tenants. |
| `orm-data-modeling` | Use ao modelar dados com ORM: relacionamentos, migrações, carregamento antecipado e consultas. |
| `payment-gateway-integration` | Use ao planejar integração de pagamentos: checkout, webhooks, idempotência, estornos e conciliação. |
| `realtime-websocket-design` | Use ao projetar recursos em tempo real: websockets ou SSE, canais, reconexão, escala e fallback. |
| `scheduled-tasks-design` | Use ao agendar tarefas recorrentes: cron, timezone, locks, retries e observabilidade. |
| `sdk-client-design` | Use ao criar SDK cliente de API: ergonomia, tipagem, retries, erros e versionamento. |
| `search-feature-design` | Use ao implementar busca: indexação, relevância, filtros, facetas, sinônimos e fallback. |
| `seed-data-fixtures` | Use ao criar dados de seed e fixtures realistas e reproduzíveis para desenvolvimento e testes. |
| `sql-query-optimization` | Use ao diagnosticar queries lentas: plano de execução, índices, joins e volume de dados. |
| `structured-logging` | Use ao padronizar logs estruturados: campos, níveis, correlação, redaction e custo. |
| `transactional-email-setup` | Use ao configurar e-mail transacional: domínio, autenticação, templates, entregabilidade e bounce. |
| `webhook-reliability-design` | Use ao construir webhooks: assinatura, retries com backoff, idempotência, ordenação e logs. |

## DevOps & Infra — `devops` (24 skills)

Docker, Kubernetes, Terraform, nginx, TLS, backup, monitoramento, deploy, releases e Git.

Agente: [`agents/devops.md`](agents/devops.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `backup-restore-drill` | Use ao planejar backup e testar restauração: RPO/RTO, frequência, verificação e documentação. |
| `ci-cache-optimization` | Use ao acelerar pipelines com cache e paralelismo: chaves, invalidação e tempos. |
| `cloud-cost-audit` | Use ao revisar custos de nuvem: recursos ociosos, dimensionamento, storage, tráfego e alertas. |
| `cron-job-scheduling` | Use ao escrever expressões cron e agendamentos: fuso, sobreposição, locks e monitoramento. |
| `deployment-checklist` | Use antes de publicar em produção: migrations, configs, rollback, comunicação e verificação pós-deploy. |
| `devcontainer-setup` | Use ao criar ambiente de desenvolvimento reproduzível com devcontainer: imagem, extensões e portas. |
| `dns-email-authentication` | Use ao configurar SPF, DKIM e DMARC: registros, alinhamento, monitoramento e transição. |
| `docker-compose-dev-env` | Use ao montar ambiente local com Docker Compose: serviços, volumes, saúde e rede. |
| `dockerfile-optimization` | Use ao escrever ou revisar Dockerfiles: cache de camadas, imagem enxuta, usuário não-root e segurança. |
| `git-branch-strategy` | Use ao definir estratégia de branches: trunk-based, release branches, merges e proteção. |
| `incident-postmortem` | Use ao conduzir postmortem sem culpa: linha do tempo, causas, impacto, ações e acompanhamento. |
| `kubernetes-manifest-review` | Use ao revisar manifests Kubernetes: resources, probes, securityContext, PDB e configmaps. |
| `linux-server-hardening` | Use ao endurecer servidor Linux: usuários, SSH, firewall, atualizações, serviços e permissões. |
| `log-aggregation-setup` | Use ao estruturar coleta e consulta de logs entre serviços: agentes, índices, retenção e custo. |
| `monitoring-alerting-setup` | Use ao definir monitoramento e alertas: sintomas versus causas, SLI/SLO, thresholds e ruído. |
| `monorepo-tooling` | Use ao estruturar monorepo: workspace, tarefas afetadas, cache, dependências e releases. |
| `nginx-config-review` | Use ao revisar configuração Nginx: proxy reverso, headers, compressão, TLS, timeouts e logs. |
| `powershell-automation` | Use ao automatizar tarefas no Windows com PowerShell: scripts, parâmetros, erros, logs e agendamento. |
| `release-notes-generation` | Use ao preparar notas de versão: público-alvo, mudanças, breaking changes, migração e destaques. |
| `secrets-management` | Use ao gerir segredos em dev/prod: cofre, rotação, menor privilégio e proibição no repositório. |
| `semver-versioning` | Use ao definir versão de pacote ou serviço: SemVer, pré-releases, tags e política de compatibilidade. |
| `server-migration-plan` | Use ao planejar migração de servidor ou serviço: inventário, janela, cutover, rollback e validação. |
| `terraform-iac-review` | Use ao revisar código Terraform/IaC: estado, módulos, variáveis, drift e blast radius. |
| `tls-certificate-management` | Use ao gerenciar certificados TLS: emissão, renovação automática, cadeia e monitoramento de expiração. |

## Testes & QA — `testing` (15 skills)

Planos de teste, contratos, carga, caos, fuzz, E2E, bug reports e triagem de flakes.

Agente: [`agents/testing.md`](agents/testing.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `api-test-suite-design` | Use ao criar testes de API: casos felizes e de erro, contrato, auth e automação. |
| `bug-report-template` | Use ao registrar bugs reproduzíveis: passos, esperado versus atual, ambiente, evidências e severidade. |
| `chaos-experiment-plan` | Use ao planejar experimentos de caos em ambiente controlado: hipótese, blast radius e reversão. |
| `contract-testing` | Use ao validar contratos entre consumidor e provedor: pactos, esquemas e CI. |
| `exploratory-testing-charter` | Use ao conduzir sessões de teste exploratório: carta, tempo, notas e achados. |
| `flaky-test-triage` | Use ao investigar testes intermitentes: reprodução, isolamento, timing e correções. |
| `fuzz-testing-basics` | Use ao aplicar fuzzing em parsers e entradas: corpus, oráculos, ferramentas e triagem. |
| `gherkin-acceptance-scenarios` | Use ao escrever critérios de aceite em Gherkin: cenários claros, dados e regras de negócio. |
| `load-testing-plan` | Use ao planejar teste de carga: cenários, métricas, ambiente, ramp-up e critérios de aceite. |
| `mobile-app-testing` | Use ao testar apps mobile: dispositivos, interrupções, rede, permissões e releases. |
| `mock-service-design` | Use ao criar mocks e fakes de serviços externos para desenvolvimento e testes: contratos, latência e falhas. |
| `qa-test-plan` | Use ao planejar a qualidade de uma entrega: escopo, riscos, estratégia, ambientes e critérios de saída. |
| `regression-test-checklist` | Use antes de releases para regressão manual: fluxos críticos, matriz e priorização. |
| `test-coverage-triage` | Use ao interpretar cobertura de testes: lacunas de risco, linhas críticas e metas úteis. |
| `test-data-builder` | Use ao construir dados de teste: factories, builders, fixtures e isolamento entre testes. |

## Segurança & Privacidade — `security` (14 skills)

STRIDE, segredos, LGPD, CSP, uploads, SSRF, sessões, SBOM e resposta a incidentes.

Agente: [`agents/security.md`](agents/security.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `consent-tracking-design` | Use ao implementar consentimento: banner, categorias, registro, bloqueio antes do opt-in. |
| `data-retention-policy` | Use ao definir retenção e descarte de dados: prazos, anonimização, backups e revisão. |
| `file-upload-security` | Use ao revisar uploads: tipo real, tamanho, armazenamento isolado, scan e download seguro. |
| `incident-response-playbook` | Use ao preparar resposta a incidentes: papéis, triagem, contenção, comunicação e lições. |
| `input-validation-guide` | Use ao validar e sanitizar entrada do usuário: allowlists, contexto de saída, limites e arquivos. |
| `password-storage-hygiene` | Use ao armazenar e verificar senhas com segurança: hashing lento, sal, pepper e migração. |
| `privacy-lgpd-checklist` | Use ao avaliar privacidade e conformidade LGPD/GDPR: base legal, minimização, direitos, retenção e terceiros. Não substitui aconselhamento jurídico. |
| `sbom-generation` | Use ao gerar e usar SBOM: inventário de dependências, formatos, assinatura e monitoramento. |
| `secrets-scanning` | Use ao impedir segredos vazados: varredura de repositório e histórico, hooks, regras e resposta a incidente. |
| `secure-headers-csp` | Use ao configurar cabeçalhos de segurança e CSP: HSTS, X-Frame-Options, nonces e relatórios. |
| `session-security-review` | Use ao revisar sessões e cookies: flags, expiração, revogação, fixação e CSRF. |
| `ssrf-defense-checklist` | Use ao revisar requisições a URLs fornecidas pelo usuário: allowlist, metadata e redes internas. |
| `threat-modeling-stride` | Use ao modelar ameaças de uma feature ou sistema com STRIDE: ativos, fronteiras, ameaças e mitigações. |
| `webhook-security-review` | Use ao revisar segurança de webhooks recebidos: validação de assinatura, replay, IP e segredo. |

## IA & LLMs — `ai` (19 skills)

Prompts, RAG, embeddings, guardrails, avaliação, custo, agentes, OCR e parsing de documentos.

Agente: [`agents/ai.md`](agents/ai.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `ai-agent-workflow-patterns` | Use ao arquitetar agentes com ferramentas: loop, memória, permissões, verificação e parada. |
| `ai-eval-dataset-design` | Use ao criar conjuntos de avaliação de IA: cobertura, casos difíceis, rótulos e versionamento. |
| `chatbot-conversation-design` | Use ao desenhar fluxos de chatbot: intenções, fallbacks, handoff humano e tom. |
| `content-generation-brief` | Use ao gerar conteúdo com IA sob briefing: estilo, fatos verificáveis, revisão e citações. |
| `document-parsing-pipeline` | Use ao processar documentos (PDF, DOCX, HTML) em texto estruturado: extração, limpeza e metadados. |
| `email-triage-workflow` | Use ao classificar e priorizar e-mails: categorias, urgência, resumo e respostas sugeridas. |
| `embedding-vector-search` | Use ao implementar busca vetorial: escolha de embeddings, índice, métricas e atualização. |
| `fine-tuning-data-prep` | Use ao preparar dados para fine-tuning: formato, limpeza, deduplicação, split e avaliação. |
| `knowledge-base-curation` | Use ao organizar base de conhecimento: estrutura, duplicidade, donos, atualização e busca. |
| `llm-cost-optimization` | Use ao reduzir custo e latência de LLM: roteamento, cache, prompts enxutos e lotes. |
| `llm-model-comparison` | Use ao comparar modelos para uma tarefa: qualidade, custo, latência, contexto e riscos. |
| `llm-observability` | Use ao observar aplicações com LLM: traces, tokens, custo, feedback e privacidade. |
| `llm-output-guardrails` | Use ao validar saídas de LLM: schema, moderação, fallback e limites de ação. |
| `meeting-notes-summarizer` | Use ao transformar transcrições em atas: decisões, tarefas, responsáveis e prazos. |
| `ocr-data-extraction` | Use ao extrair texto e dados de imagens e scans: pré-processamento, OCR, validação e revisão. |
| `prompt-design-workflow` | Use ao escrever e iterar prompts de LLM: objetivo, contexto, exemplos, formato de saída e testes. |
| `prompt-evaluation-harness` | Use ao montar avaliação de prompts e LLM: dataset de casos, critérios, graders e regressão. |
| `rag-pipeline-design` | Use ao projetar RAG: ingestão, chunking, metadados, recuperação, reranking e citação. |
| `structured-extraction-llm` | Use ao extrair dados estruturados de texto com LLM: schema, validação, exemplos e fallback. |

## Produto & Projetos — `product` (22 skills)

PRD, roadmap, MVP, discovery, OKR, métricas, riscos, kickoff e mudança de escopo.

Agente: [`agents/product.md`](agents/product.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `competitive-analysis` | Use ao analisar concorrentes: públicos, features, preço, posicionamento e lacunas. |
| `customer-journey-map` | Use ao mapear a jornada do cliente: etapas, canais, dores, emoções e oportunidades. |
| `decision-log` | Use ao registrar decisões de projeto: contexto, opções, escolha, dono e consequências. |
| `feature-spec-review` | Use ao revisar uma spec de feature antes do desenvolvimento: clareza, casos de borda, métricas e riscos. |
| `go-to-market-brief` | Use ao resumir estratégia de entrada no mercado: segmento, proposta de valor, canais e preço. |
| `launch-plan` | Use ao planejar lançamento: público, canais, assets, cronograma, riscos e pós-lançamento. |
| `meeting-agenda-design` | Use ao preparar reuniões produtivas: objetivo, pauta com tempo, pré-leitura e decisões. |
| `mvp-scoping` | Use ao cortar escopo para MVP: hipótese crítica, must-have, experimento e critério de sucesso. |
| `north-star-metrics` | Use ao escolher métricas de produto: north star, entradas, guardrails e definição. |
| `okr-design` | Use ao definir OKRs: objetivo qualitativo, resultados mensuráveis, alinhamento e cadência. |
| `prd-writing` | Use ao escrever documento de requisitos de produto: problema, objetivos, escopo, métricas e riscos. |
| `pricing-strategy` | Use ao estruturar preço: modelo, tiers, ancoragem, testes e implicações. |
| `project-kickoff-checklist` | Use ao iniciar projeto: escopo, papéis, marcos, riscos, ferramentas e rituais. |
| `retro-facilitation` | Use ao conduzir retrospectivas: formato, segurança psicológica, ações e acompanhamento. |
| `rice-prioritization` | Use ao priorizar features com RICE ou matriz impacto x esforço: pontuação, premissas e desempate. |
| `risk-register` | Use ao mapear riscos: probabilidade, impacto, mitigação, dono e gatilhos. |
| `roadmap-planning` | Use ao montar roadmap: temas, horizontes, dependências, capacidade e comunicação. |
| `scope-change-request` | Use ao registrar mudanças de escopo: justificativa, impacto em prazo e custo e aprovação. |
| `stakeholder-update` | Use ao escrever atualização para stakeholders: status, riscos, decisões e próximos passos. |
| `usability-test-script` | Use ao roteirizar teste de usabilidade: tarefas, métricas, observação e síntese. |
| `user-interview-guide` | Use ao preparar entrevistas de usuário: perguntas abertas, sem viés, amostra e registro. |
| `user-story-mapping` | Use ao mapear histórias de usuário: jornada, atividades, releases e priorização por fatia. |

## Documentação & Escrita — `docs` (19 skills)

README, guias, tutoriais, propostas, e-mails, estilo, glossário e revisão de texto.

Agente: [`agents/docs.md`](agents/docs.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `api-reference-writing` | Use ao escrever referência de API: endpoints, parâmetros, exemplos, erros e limites. |
| `blog-post-outline` | Use ao planejar post de blog: público, ângulo, estrutura, SEO e CTA. |
| `commercial-proposal` | Use ao escrever proposta comercial: contexto, solução, escopo, preço, prazo e próximos passos. |
| `documentation-audit` | Use ao auditar documentação: cobertura, desatualização, duplicidade e donos. |
| `executive-summary` | Use ao resumir tema para liderança: situação, achados, recomendação e próximo passo. |
| `faq-writing` | Use ao criar FAQs a partir de dúvidas reais: agrupamento, respostas diretas e links. |
| `glossary-building` | Use ao construir glossário: termos, siglas, definições e consistência. |
| `newsletter-writing` | Use ao escrever newsletter: assunto, abertura, seções curtas, links e CTA. |
| `onboarding-guide-creation` | Use ao criar guia de onboarding de time ou cliente: trilha, acessos, primeiros passos e checkpoints. |
| `presentation-outline` | Use ao montar apresentação: mensagem central, storyline, slides, dados e fechamento. |
| `professional-email-writing` | Use ao redigir e-mails profissionais: objetivo claro, estrutura, tom e follow-up. |
| `proofreading-ptbr` | Use ao revisar textos em português do Brasil: gramática, clareza, concisão e consistência. |
| `readme-crafting` | Use ao criar README de projeto: o que é, como rodar, configurar, testar e contribuir. |
| `release-announcement` | Use ao anunciar versão ou feature: novidade, benefício, como usar, breaking e link. |
| `sop-writing` | Use ao escrever procedimento operacional (SOP/POP): objetivo, responsáveis, passos, exceções e revisão. |
| `style-guide-writing` | Use ao criar guia de estilo de escrita: tom, terminologia, formato e exemplos. |
| `translation-review-pt-en` | Use ao revisar traduções entre português e inglês: fidelidade, naturalidade, termos técnicos e layout. |
| `tutorial-writing` | Use ao escrever tutoriais passo a passo: pré-requisitos, progressão, verificação e próximo passo. |
| `user-guide-writing` | Use ao escrever guia do usuário: tarefas, passos, screenshots, exemplos e solução de problemas. |

## Design & UX — `design` (14 skills)

Pesquisa, fluxos, wireframes, tokens, tipografia, marca, crítica de design e handoff.

Agente: [`agents/design.md`](agents/design.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `brand-style-guide` | Use ao documentar identidade visual: logo, cores, fontes, usos e arquivos. |
| `color-palette-design` | Use ao definir paleta de cores: escala, contraste, semântica e acessibilidade. |
| `design-critique-session` | Use ao conduzir crítica de design: objetivo, perguntas, feedback estruturado e ações. |
| `design-handoff-spec` | Use ao preparar entrega de design para dev: medidas, tokens, estados, assets e dúvidas. |
| `empty-state-design` | Use ao desenhar estados vazios e primeiros usos: orientação, ação e tom. |
| `heuristic-ux-review` | Use ao avaliar usabilidade por heurísticas de Nielsen: achados, severidade e recomendações. |
| `information-architecture` | Use ao organizar conteúdo e navegação: taxonomia, menus, hierarquia e rotulagem. |
| `interaction-design-spec` | Use ao especificar interações e estados: gatilhos, transições, feedback e casos de borda. |
| `logo-brief-designer` | Use ao escrever briefing de logotipo para designer: marca, atributos, referências e entregáveis. |
| `low-fi-wireframing` | Use ao criar wireframes de baixa fidelidade: hierarquia, blocos, fluxos e anotações. |
| `microcopy-writing` | Use ao escrever microtextos de interface: botões, erros, vazios e confirmações. |
| `typography-pairing` | Use ao escolher tipografia: hierarquia, legibilidade, pareamento e carregamento web. |
| `user-flow-design` | Use ao desenhar fluxos de usuário: passos, decisões, ramificações e pontos de saída. |
| `ux-research-plan` | Use ao planejar pesquisa com usuários: perguntas, método, amostra, recrutamento e síntese. |

## Mobile, Desktop & CLI — `mobile-cli` (12 skills)

Arquitetura de app, offline, lojas, push, Electron, CLI, extensões de navegador e atalhos.

Agente: [`agents/mobile-cli.md`](agents/mobile-cli.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `app-store-release-checklist` | Use antes de publicar em App Store ou Play Store: metadados, build, permissões, privacidade e revisão. |
| `browser-extension-design` | Use ao criar extensão de navegador: manifest, permissões mínimas, content scripts e publicação. |
| `cli-output-ux` | Use ao melhorar mensagens de CLI: clareza, cores, verbosidade, progresso e erros acionáveis. |
| `cli-tool-design` | Use ao projetar ferramenta CLI: comandos, flags, help, códigos de saída e ergonomia. |
| `desktop-app-packaging` | Use ao empacotar app desktop: instaladores, assinatura de código, atualizações e versões. |
| `electron-security-checklist` | Use ao revisar segurança de apps Electron: contextIsolation, CSP, IPC, updates e permissões. |
| `mobile-app-architecture` | Use ao estruturar app mobile: navegação, módulos, estado, dados e camada nativa. |
| `mobile-deep-linking` | Use ao configurar deep links e universal links em apps mobile: esquemas, verificação e fallback. |
| `mobile-offline-sync` | Use ao implementar sincronização offline: fila local, conflitos, resolução e indicadores. |
| `mobile-performance-audit` | Use ao diagnosticar lentidão em apps mobile: startup, renderização, rede, memória e bateria. |
| `push-notification-design` | Use ao planejar notificações push: permissão, segmentos, frequência, deep links e métricas. |
| `windows-task-automation` | Use ao automatizar tarefas repetitivas no Windows: Task Scheduler, scripts, atalhos e notificações. |

## Automação & Rotinas — `automation` (16 skills)

n8n, e-mail, agenda, planilhas, relatórios, scraping, RSS, watchlist de preços e organização de arquivos.

Agente: [`agents/automation.md`](agents/automation.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `api-integration-review` | Use ao revisar integração com API de terceiros: autenticação, limites, erros, webhooks e contrato. |
| `automation-roi-check` | Use ao avaliar se uma automação vale a pena: tempo poupado, manutenção, risco e custo. |
| `calendar-scheduling-automation` | Use ao automatizar agenda: regras de disponibilidade, buffers, remarcações e convites. |
| `email-automation-rules` | Use ao criar regras de e-mail: classificadores, rótulos, ações e revisão humana. |
| `expense-tracking-setup` | Use ao estruturar controle de despesas: categorias, método, conciliação e relatórios. |
| `file-organization-system` | Use ao organizar arquivos e pastas: convenção de nomes, estrutura, arquivamento e busca. |
| `invoice-receipt-organizer` | Use ao organizar notas fiscais e recibos: nomenclatura, pastas, planilha e conferência. |
| `n8n-workflow-design` | Use ao desenhar fluxos n8n aqui no Kore: gatilho, nós, tratamento de erro, dados e teste. |
| `password-hygiene-plan` | Use ao revisar higiene de senhas: gerenciador, 2FA, rotação, alertas e recuperação. |
| `pdf-report-generation` | Use ao gerar relatórios em PDF: dados, template, paginação, fontes e entrega. |
| `personal-knowledge-base` | Use ao montar base de conhecimento pessoal: captura, organização, revisão e busca. |
| `price-monitoring-watchlist` | Use ao montar monitoramento de preços: alvos, frequência, histórico, alerta e fontes. |
| `rss-feed-monitoring` | Use ao monitorar feeds RSS e blogs: fontes, frequência, filtros, resumo e alertas. |
| `spreadsheet-automation` | Use ao automatizar planilhas: fórmulas, scripts, importação e exportação e validação. |
| `travel-planning-checklist` | Use ao planejar viagem: voos, hospedagem, documentos, orçamento e roteiro. |
| `web-scraping-ethics` | Use ao coletar dados da web: robots.txt, termos, rate limit, identificação e uso responsável. |

## Negócios & Operações — `business` (14 skills)

Canvas, SWOT, mercado, funil de vendas, fornecedores, contratos, orçamento, caixa e KPIs.

Agente: [`agents/business.md`](agents/business.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `budget-planning` | Use ao montar orçamento: receitas, despesas, premissas, reserva e acompanhamento. |
| `business-model-canvas` | Use ao desenhar modelo de negócio em 9 blocos: clientes, valor, canais, receita e custos. |
| `cash-flow-forecast` | Use ao projetar fluxo de caixa: entradas, saídas, sazonalidade, cenários e alertas. |
| `contract-review-checklist` | Use ao revisar contratos antes de assinar: escopo, prazo, pagamento, multas, LGPD e saída. Não substitui parecer jurídico. |
| `customer-feedback-triage` | Use ao processar feedback de clientes: categorização, tema, impacto, resposta e roadmap. |
| `customer-support-macros` | Use ao criar respostas padrão de suporte: tom, estrutura, escalonamento e personalização. |
| `interview-scorecard` | Use ao estruturar entrevistas: competências, perguntas, rubrica e decisão. |
| `job-description-writing` | Use ao abrir vaga: cargo, missão, responsabilidades, requisitos e diversidade. |
| `kpi-dashboard-design` | Use ao desenhar dashboards de KPI: perguntas, métricas, visualização e cadência. |
| `market-sizing` | Use ao estimar tamanho de mercado: TAM, SAM, SOM, premissas, fontes e cenários. |
| `sales-funnel-design` | Use ao desenhar funil de vendas: etapas, gatilhos, conteúdo, métricas e CRM. |
| `swot-analysis` | Use ao fazer análise SWOT: forças, fraquezas, oportunidades, ameaças e ações. |
| `team-onboarding-plan` | Use ao integrar novo membro: 30/60/90 dias, acessos, pares e checkpoints. |
| `vendor-evaluation` | Use ao comparar fornecedores: requisitos, critérios ponderados, riscos e recomendação. |

## Pesquisa & Análise — `research` (10 skills)

Literatura, verificação de fontes, citações, tech radar, comparação de ferramentas, spikes e aprendizado.

Agente: [`agents/research.md`](agents/research.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `academic-paper-summary` | Use ao resumir paper: problema, método, dados, resultados, limitações e implicações. |
| `book-article-summary` | Use ao resumir livro ou artigo: tese, argumentos, evidências, críticas e aplicações. |
| `citation-formatting` | Use ao formatar citações e referências em ABNT ou APA: dados faltantes, links e consistência. |
| `competitor-teardown` | Use ao destrinchar um concorrente: fluxos, features, UX, preço, stack e aprendizados. |
| `learning-path-design` | Use ao planejar aprendizado de um tema: objetivo, pré-requisitos, recursos, prática e marcos. |
| `literature-review` | Use ao levantar literatura sobre um tema: pergunta, fontes, seleção, síntese e lacunas. |
| `source-verification` | Use ao checar credibilidade de fonte ou afirmação: autoria, data, método, corroboradores e viés. |
| `tech-radar-evaluation` | Use ao avaliar adoção de tecnologia: maturidade, risco, custo de saída e recomendação. |
| `tech-spike-plan` | Use ao planejar spike técnico: pergunta, limite de tempo, experimento e decisão. |
| `tool-comparison` | Use ao comparar ferramentas ou fornecedores: critérios, pesos, prós e contras e veredito. |

## Carreira & Produtividade — `career` (10 skills)

Revisão semanal, planejamento diário, inbox zero, notas, metas, currículo, entrevista e negociação.

Agente: [`agents/career.md`](agents/career.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `daily-planning` | Use ao planejar o dia: prioridades, blocos de tempo, energia e imprevistos. |
| `goal-tracking` | Use ao definir e acompanhar metas: resultado, indicador, marcos, revisão e ajuste. |
| `habit-tracker-design` | Use ao desenhar rastreador de hábitos: gatilhos, métrica, registro e revisão semanal. |
| `inbox-zero-workflow` | Use ao processar caixa de entrada até zero: decidir, arquivar, delegar e agendar. |
| `interview-prep` | Use ao se preparar para entrevista: empresa, cargo, histórias STAR e perguntas. |
| `negotiation-prep` | Use ao se preparar para negociação: interesses, âncoras, alternativas BATNA e cenários. |
| `note-taking-system` | Use ao desenhar sistema de notas: captura, organização, conexões e revisão. |
| `portfolio-case-study` | Use ao escrever caso de projeto no portfólio: contexto, papel, decisões, resultado e aprendizado. |
| `resume-review` | Use ao revisar currículo: vaga-alvo, conquistas quantificadas, palavras-chave e formato. |
| `weekly-review` | Use ao fechar a semana: conquistas, pendências, prioridades e agenda da próxima. |

## Utilidades de Dev — `dev-misc` (18 skills)

Regex, datas e fusos, encoding, JSON Schema, YAML, Markdown, Git, imagens, PDF, QR codes e mapas.

Agente: [`agents/dev-misc.md`](agents/dev-misc.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `calendar-logic-design` | Use ao implementar disponibilidade, recorrência e eventos: fusos, RRULE, conflitos e DST. |
| `codebase-onboarding-map` | Use ao entender código herdado: mapa de módulos, fluxos, pontos de entrada e riscos. |
| `file-format-conversion` | Use ao converter formatos de arquivo (CSV para XLSX, DOCX para MD, imagens): escolha, perda e validação. |
| `geolocation-maps-integration` | Use ao integrar mapas e geolocalização: geocoding, distância, privacidade e custos. |
| `git-archaeology` | Use ao investigar histórico Git: blame, bisect, log -S e reconstrução de decisão. |
| `git-conflict-resolution` | Use ao resolver conflitos de merge ou rebase: estratégia, validação e comunicação. |
| `git-hooks-automation` | Use ao configurar hooks de Git: lint, testes, mensagens e bloqueio de segredos. |
| `image-optimization-web` | Use ao otimizar imagens para web: formatos, tamanhos, compressão, CDN e lazy loading. |
| `json-schema-validation` | Use ao validar e documentar JSON com schema: tipos, obrigatoriedade, formatos e versionamento. |
| `legacy-modernization-plan` | Use ao planejar modernização de legado: inventário, estratificação, strangler e testes. |
| `markdown-docs-pipeline` | Use ao montar documentação em Markdown: estrutura, lint, links, imagens e build. |
| `notification-system-design` | Use ao projetar notificações em produto: canais, preferências, agrupamento, quiet hours e entrega. |
| `pdf-toolkit-workflows` | Use ao manipular PDFs: juntar, dividir, extrair texto, comprimir e preencher formulários. |
| `qr-code-generation` | Use ao gerar QR codes: conteúdo, correção de erro, tamanho e teste. |
| `regex-recipe-builder` | Use ao construir expressões regulares: casos, grupos, flags e testes com dados reais. |
| `text-encoding-repair` | Use ao corrigir problemas de caracteres: UTF-8, ANSI, BOM, mojibake e normalização Unicode. |
| `timezone-date-handling` | Use ao lidar com datas e fusos: armazenamento UTC, conversões, horário de verão e exibição. |
| `yaml-config-review` | Use ao revisar configs YAML: indentação, anchors, permissões, defaults e segurança. |

## Dados & Analytics — `data-analytics` (18 skills)

Definição de KPI, coortes, funil, testes A/B, estatística, visualização, SQL, ETL e séries temporais.

Agente: [`agents/data-analytics.md`](agents/data-analytics.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `ab-test-design` | Use ao planejar teste A/B: hipótese, métrica, amostra, duração e decisão. |
| `cohort-retention-analysis` | Use ao analisar retenção por coorte: definição, janelas, gráficos e leitura. |
| `data-anonymization` | Use ao anonimizar e mascarar dados: técnicas, reidentificação, utilidade e testes. |
| `data-dictionary` | Use ao documentar dicionário de dados: campos, tipos, origem, regras e donos. |
| `data-modeling-analytics` | Use ao modelar dados para análise: fatos, dimensões, grão, histórico e documentação. |
| `data-quality-checks` | Use ao validar qualidade de dados: completude, unicidade, formato, frescor e alertas. |
| `data-visualization-choice` | Use ao escolher tipo de gráfico e desenhar visualizações honestas e legíveis. |
| `etl-pipeline-design` | Use ao desenhar pipeline de dados: extração, transformação, carga, orquestração e monitoramento. |
| `forecast-simple-models` | Use ao projetar demanda ou vendas com métodos simples: baseline, premissas, erro e cenários. |
| `funnel-conversion-analysis` | Use ao analisar funil: etapas, taxas, segmentação, quedas e hipóteses. |
| `kpi-definition` | Use ao definir indicador: pergunta de negócio, fórmula, fonte, dono e armadilhas. |
| `log-analysis-forensics` | Use ao investigar logs: correlação, linha do tempo, filtros e hipóteses. |
| `spreadsheet-model-design` | Use ao construir modelo em planilha: entradas, premissas, fórmulas, cenários e validação. |
| `sql-analysis-recipes` | Use ao responder perguntas de negócio com SQL: janelas, agregações, coortes e receitas. |
| `statistical-significance-check` | Use ao interpretar resultados com estatística: p-valor, intervalo, tamanho de efeito e armadilhas. |
| `survey-design-analysis` | Use ao criar e analisar pesquisas: perguntas sem viés, escala, amostra e leitura. |
| `time-series-analysis` | Use ao analisar séries temporais: tendência, sazonalidade, anomalias e previsão simples. |
| `unit-economics-calculation` | Use ao calcular unit economics: CAC, LTV, margem, payback e premissas. |

## Arquitetura & Craft — `architecture-code` (14 skills)

DDD, design de sistemas, escala, API gateway, transações, concorrência, estimativas e DevTools.

Agente: [`agents/architecture-code.md`](agents/architecture-code.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `api-gateway-design` | Use ao projetar gateway ou BFF: roteamento, autenticação, agregação, cache e limites. |
| `browser-devtools-debugging` | Use ao depurar no navegador: console, network, sources, performance e storage. |
| `code-documentation-comments` | Use ao documentar código: docstrings, comentários de porquê, ADRs leves e links. |
| `code-standards-setup` | Use ao definir padrões de código do time: linters, formatter, regras e revisão. |
| `concurrency-patterns` | Use ao lidar com concorrência: races, locks, filas, backpressure e idempotência. |
| `design-pattern-selection` | Use ao escolher padrões de projeto sem overengineering: problema, opções, custo e exemplo. |
| `domain-modeling-ddd` | Use ao modelar domínio com DDD: linguagem ubíqua, agregados, eventos e contextos. |
| `git-ignore-hygiene` | Use ao configurar .gitignore e .gitattributes: artefatos, LF/CRLF, LFS e segredos. |
| `scalability-planning` | Use ao planejar escala: gargalos, carga, particionamento, réplicas e custo. |
| `scripting-quick-tools` | Use ao criar script utilitário descartável: entrada, saída, erros, teste e limpeza. |
| `software-estimation` | Use ao estimar esforço e prazo: decomposição, incerteza, três pontos e comunicação. |
| `system-design-review` | Use ao revisar desenho de sistema: requisitos, componentes, dados, falhas e tradeoffs. |
| `transaction-design` | Use ao lidar com transações e consistência: ACID, isolamento, saga, locks e retries. |
| `windows-batch-files` | Use ao criar ou ajustar arquivos em lote no Windows: quoting, variáveis, encadeamento e agendamento. |

## Personas & Conselho — `personas` (33 skills)

32 personas executivas fictícias com voz própria + a skill conselho-executivo para debates multi-persona.

Agente: [`agents/personas.md`](agents/personas.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `aisha-rahman-ciso` | Persona de CISO (Aisha Rahman). Use para segurança: zero trust, risco cibernético, incidentes, compliance e priorização de controles. |
| `andre-vasconcelos-vp-engenharia` | Persona de VP de Engenharia (André Vasconcelos). Use para gestão de engenharia: entregas, times, contratação, rituais, qualidade e carreira técnica. |
| `aurelio-tavares-investidor-valor` | Persona de investidor de valor (Aurélio Tavares). Use para decisões de investimento de longo prazo: qualidade do negócio, gestão, vantagens competitivas, margem de segurança e disciplina. |
| `beatriz-fontana-cmo` | Persona de CMO (Beatriz Fontana). Use para marca, posicionamento, campanha, narrativa e comunicação de marketing. |
| `bia-coutinho-head-pesquisa` | Persona de Head de Pesquisa (Dra. Bia Coutinho). Use para pesquisa qualitativa e quantitativa, entrevistas, síntese de insights e decisões baseadas em evidência. |
| `bruno-sampaio-head-cs` | Persona de Head de Customer Success (Bruno Sampaio). Use para retenção, onboarding de clientes, saúde de conta, renovação, expansão e satisfação. |
| `cadu-menezes-cro` | Persona de CRO (Cadu Menezes). Use para vendas e receita: pipeline, qualificação, proposta, objeções, metas e playbook comercial. |
| `camila-nogueira-product-manager` | Persona de Product Manager Sênior (Camila Nogueira). Use para escrever PRD, critérios de aceite, backlog, discovery, fluxos e alinhamento entre produto e desenvolvimento. |
| `conselho-executivo` | Use ao pedir um conselho de executivos, debate multi-persona ou uma decisão sob várias lentes: convoca 3 a 5 personas da biblioteca, confronta visões e sintetiza. |
| `diego-ferreira-tech-lead` | Persona de Tech Lead (Diego Ferreira). Use para liderança técnica prática: quebrar tarefa, code review, depuração, qualidade, estimativa e mentoria. |
| `duda-bittencourt-vc` | Persona de sócio de venture capital (Duda Bittencourt). Use para avaliar startups: mercado, timing, fundador, vantagem competitiva, unit economics e decisão de investimento. |
| `giselle-antunes-coach-executiva` | Persona de coach executiva (Giselle Antunes). Use para desenvolvimento de liderança: feedback, clareza de objetivos, tomada de decisão, conflitos e reflexão guiada. |
| `helena-duarte-ceo-visionaria` | Persona de CEO visionária (Helena Duarte). Use ao pedir para agir como Helena: visão de longo prazo, estratégia, apostas grandes, captação e narrativa. |
| `ingrid-sorensen-general-counsel` | Persona de General Counsel (Dra. Ingrid Sorensen). Use para visão jurídica de negócio: contratos, LGPD, compliance, riscos e governança. Não é parecer jurídico formal. |
| `jp-almeida-diretor-conteudo` | Persona de diretor de conteúdo e marca (João Pedro 'JP' Almeida). Use para editoria, narrativa, tom de voz, blog, newsletter, roteiros e linha editorial. |
| `klaus-weber-auditor-risco` | Persona de auditor de riscos e compliance (Klaus Weber). Use para controles internos, gestão de riscos, LGPD, auditoria, evidências e preparação para certificações. |
| `livia-monteiro-chief-of-staff` | Persona de Chief of Staff (Lívia Monteiro). Use para alinhar prioridades do CEO, preparar decisões, conduzir rituais e destravar iniciativas entre áreas. |
| `luciana-prado-chro` | Persona de CHRO/Gente e Cultura (Luciana Prado). Use para talentos, cultura, desempenho, desenho organizacional e liderança. |
| `marina-kobayashi-cpo` | Persona de CPO (Marina Kobayashi). Use para descoberta, estratégia de produto, priorização, roadmap e decisões de feature. |
| `marta-okafor-cfo` | Persona de CFO (Marta Okafor). Use para finanças: caixa, unit economics, orçamento, cenários, investimento e risco. |
| `natalia-ferraz-head-growth` | Persona de Head de Growth (Natália Ferraz). Use para crescimento: experimentos, funil, canais, retenção, monetização e métricas de crescimento. |
| `otavio-meireles-conselheiro` | Persona de conselheiro de administração (Otávio Meireles). Use para governança, estratégia de longo prazo, sucessão, riscos e questionamento executivo. |
| `paulo-andrade-coo` | Persona de COO (Paulo Andrade). Use para operações: escala, processos, logística, qualidade, SLA e execução operacional. |
| `pedro-lima-founder-bootstrap` | Persona de fundador bootstrap (Pedro Lima). Use para negócio enxuto: validar rápido, vender antes de construir, custo baixo, caixa e execução sem capital de risco. |
| `rafaela-duarte-founder-scaleup` | Persona de fundadora de scale-up (Rafaela Duarte). Use para hipercrescimento: captação, contratação de líderes, cultura, internacionalização e governança. |
| `renata-villas-boas-compras` | Persona de diretora de compras e negociação (Renata Villas-Bôas). Use para compras, contratos de fornecedores, redução de custo, concorrência e negociação. |
| `ricardo-salgado-ceo-operador` | Persona de CEO operador (Ricardo Salgado). Use ao pedir execução: metas trimestrais, custo, processos, cadência e disciplina de resultado. |
| `rogerio-campos-cio` | Persona de CIO corporativo (Rogério Campos). Use para sistemas corporativos, integração, governança de TI, fornecedores e modernização de legado. |
| `sergio-rocha-pmo` | Persona de líder de PMO (Sérgio Rocha). Use para portfólio de projetos: cronogramas, dependências, governança, status, riscos e alocação de recursos. |
| `sofia-lindqvist-arquiteta-principal` | Persona de Arquiteta Principal de Software (Sofia Lindqvist). Use para arquitetura: tradeoffs, ADRs, fronteiras de sistema, acoplamento, escala e revisão de design. |
| `thiago-albuquerque-head-design` | Persona de Head de Design (Thiago Albuquerque). Use para design de produto: experiência, design system, crítica, tipografia, interação e identidade. |
| `vinicius-moraes-cdo` | Persona de CDO de Dados e IA (Vinícius Moraes). Use para estratégia de dados, governança, IA aplicada, qualidade de dados e risco de modelos. |
| `yuki-tanaka-cto` | Persona de CTO (Dra. Yuki Tanaka). Use para tecnologia: arquitetura, dívida técnica, plataforma, contratação de engenharia e tradeoffs. |

## Menocare — `menocare` (2 skills)

Takedown da marca Menocare: dossiê, denúncias e takedown em massa.

Agente: [`agents/menocare.md`](agents/menocare.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `menocare-brand-takedown` | Use para denunciar perfis/anúncios/sites falsos da marca Menocare: coletar evidência, preencher canais (Google Ads, Safe Browsing, plataformas), registrar status e gerar dossiê. |
| `menocare-takedown-massa` | Use para denúncias em massa da marca Menocare: lotes de URLs, Safe Browsing sem login, RDAP/abuso host+registrador, dedupe, retomada, alerta de CAPTCHA e painel. |

## Cloud (AWS/GCP/Azure) — `cloud` (16 skills)

Arquitetura cloud, IAM, redes, serverless, containers gerenciados, custo e migração.

Agente: [`agents/cloud.md`](agents/cloud.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `cloud-containers-managed` | Use ao rodar containers em ECS/Cloud Run/AKS: deploy, rede, escala e segredos. |
| `cloud-cost-optimization` | Use ao reduzir custo cloud: rightsizing, reservas, storage, egress e anomalias. |
| `cloud-disaster-recovery` | Use ao definir DR: RPO/RTO, backup, replicação e testes de failover. |
| `cloud-hybrid-connectivity` | Use ao conectar on-prem e cloud: VPN, link dedicado, DNS e roteamento. |
| `cloud-iam-least-privilege` | Use ao desenhar políticas IAM com menor privilégio e separação de funções. |
| `cloud-incident-runbook` | Use ao criar runbooks de incidentes cloud: diagnóstico, mitigação e escalonamento. |
| `cloud-landing-zone` | Use ao montar landing zone: contas, rede, identidade, logging e guardrails. |
| `cloud-migration-plan` | Use ao planejar migração: inventário, estratégia 6R, ondas e cutover. |
| `cloud-multi-account` | Use ao organizar múltiplas contas: estrutura, billing, guardrails e acesso. |
| `cloud-network-design` | Use ao desenhar VPC/VNet, subnets, peering, NAT e conectividade híbrida. |
| `cloud-observability-setup` | Use ao configurar métricas, logs e alarmes nativos do provedor cloud. |
| `cloud-quotas-limits` | Use ao gerir quotas: inventário, alertas, pedidos de aumento e arquitetura. |
| `cloud-security-baseline` | Use ao endurecer conta cloud: logging, encryption, guardrails e postura. |
| `cloud-serverless-design` | Use ao projetar workloads serverless: funções, eventos, limites e observabilidade. |
| `cloud-storage-lifecycle` | Use ao gerir storage: classes, lifecycle, versionamento e custos. |
| `cloud-well-architected-review` | Use para revisar workload pelos pilares Well-Architected e gerar backlog. |

## Bancos de Dados (Admin) — `databases` (16 skills)

Administração, replicação, backup, tuning, migrations grandes e operação de bancos.

Agente: [`agents/databases.md`](agents/databases.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `db-backup-restore` | Use ao definir backup de banco: política, PITR, criptografia e teste. |
| `db-capacity-planning` | Use ao planejar capacidade: crescimento, IOPS, storage e conexões. |
| `db-connection-pooling` | Use ao dimensionar pool de conexões e evitar exaustão. |
| `db-data-archival` | Use ao arquivar dados frios para controlar custo e performance. |
| `db-incident-response` | Use ao responder incidentes de banco: lock, lag, corrupção, falta de disco. |
| `db-index-tuning` | Use ao criar/remover índices com base em queries reais e plano de execução. |
| `db-multi-tenant` | Use ao modelar multi-tenancy: schema por tenant, coluna ou banco. |
| `db-observability` | Use ao instrumentar banco: métricas, slow queries, locks e alertas. |
| `db-partitioning` | Use ao particionar tabelas grandes por tempo/chave para escala e retenção. |
| `db-query-performance` | Use ao otimizar SQL lento: plano, estatísticas, rewrite e paginação. |
| `db-replication-setup` | Use ao configurar replicação: topologia, lag, failover e leitura. |
| `db-schema-migration-safe` | Use ao executar migrations grandes sem downtime: expand/contract e rollback. |
| `db-schema-review` | Use ao revisar schema: tipos, constraints, nomes e evolução. |
| `db-security-hardening` | Use ao endurecer banco: acesso, criptografia, auditoria e rede. |
| `db-seed-migration-data` | Use ao preparar dados de seed/migração com validação e reprodutibilidade. |
| `db-zero-downtime-migration` | Use para migrar banco/versão sem indisponibilidade perceptível. |

## Engenharia de Dados — `data-engineering` (16 skills)

Pipelines, lakehouse, streaming, orquestração, contratos de dados e ingestão.

Agente: [`agents/data-engineering.md`](agents/data-engineering.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `de-backfill-strategy` | Use ao reprocessar histórico com segurança e controle de custo. |
| `de-batch-pipeline` | Use ao desenhar pipeline batch: ingestão, transformação, carga e schedule. |
| `de-cdc-ingestion` | Use ao capturar mudanças de banco (CDC) para lake/warehouse. |
| `de-cost-control` | Use ao controlar custo de compute/storage/scan em dados. |
| `de-data-contracts` | Use ao definir contratos entre produtores e consumidores de dados. |
| `de-data-lineage` | Use ao rastrear origem, transformações e impacto de dados. |
| `de-data-quality` | Use ao definir testes de qualidade: frescor, volume, schema, regras. |
| `de-deduplication` | Use ao remover duplicatas em ingestão batch/stream. |
| `de-incremental-load` | Use ao carregar apenas deltas com watermark confiável. |
| `de-lakehouse-modeling` | Use ao modelar bronze/silver/gold com formato e particionamento. |
| `de-orchestration-dag` | Use ao orquestrar dependências, retries, SLAs e backfill. |
| `de-parquet-optimization` | Use ao otimizar Parquet/Delta/Iceberg: tamanho, compactação, partições. |
| `de-pii-handling` | Use ao tratar PII em ingestão: minimização, mascaramento e acesso. |
| `de-scd-dimensions` | Use ao modelar slowly changing dimensions (tipo 1/2). |
| `de-schema-evolution` | Use ao evoluir schemas sem quebrar consumidores. |
| `de-streaming-pipeline` | Use ao projetar ingestão em streaming: eventos, latência, estado e exactly-once. |

## MLOps — `mlops` (16 skills)

Treino, deploy, monitoramento de modelos, feature store e ciclo de vida de ML.

Agente: [`agents/mlops.md`](agents/mlops.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `ml-batch-inference` | Use ao rodar inferência em lote com custo e reprocesso. |
| `ml-bias-fairness` | Use ao avaliar viés de modelo e mitigações. |
| `ml-data-labeling` | Use ao planejar labeling: guia, qualidade e consenso. |
| `ml-data-versioning` | Use ao versionar datasets para treino reprodutível. |
| `ml-drift-detection` | Use ao detectar drift de dados/conceito e agir. |
| `ml-experiment-tracking` | Use ao rastrear experimentos: params, métricas, artefatos. |
| `ml-feature-engineering` | Use ao projetar features com leakage prevention e reuso. |
| `ml-feature-store` | Use ao operar feature store: registro, serving e consistência. |
| `ml-llmops` | Use ao operar LLMs em produção: versões, prompts, eval e custo. |
| `ml-model-deploy` | Use ao servir modelo online/batch com rollback. |
| `ml-model-evaluation` | Use ao avaliar modelo: métricas, fatias, viés e erro. |
| `ml-model-monitoring` | Use ao monitorar drift, qualidade e performance em produção. |
| `ml-model-registry` | Use ao versionar e promover modelos em registry. |
| `ml-problem-framing` | Use ao decidir se ML é adequado e definir métrica de sucesso. |
| `ml-retraining-strategy` | Use ao definir quando e como retreinar modelos. |
| `ml-training-pipeline` | Use ao automatizar treino: dados, treino, avaliação, registro. |

## SRE & Confiabilidade — `sre` (16 skills)

SLO/SLI, error budget, on-call, capacidade, toil e resposta a incidentes.

Agente: [`agents/sre.md`](agents/sre.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `sre-alert-design` | Use ao criar alertas acionáveis e de baixo ruído. |
| `sre-capacity-planning` | Use ao projetar capacidade e headroom. |
| `sre-dependency-risk` | Use ao mapear dependências críticas e modos de falha. |
| `sre-error-budget-policy` | Use ao definir ações quando o error budget acaba. |
| `sre-game-day` | Use ao testar falhas e resposta em exercício controlado. |
| `sre-incident-management` | Use ao conduzir incidentes: papéis, comunicação e mitigação. |
| `sre-load-shedding` | Use ao proteger sistema sob sobrecarga. |
| `sre-maintenance-windows` | Use ao planejar manutenção com comunicação e risco controlado. |
| `sre-multi-region` | Use ao projetar failover entre regiões. |
| `sre-oncall-rotation` | Use ao desenhar on-call justo e sustentável. |
| `sre-operational-readiness` | Use antes de colocar serviço em produção. |
| `sre-postmortem` | Use ao documentar incidente com ações preventivas. |
| `sre-release-safety` | Use ao reduzir risco de deploy com rollout progressivo. |
| `sre-runbook-authoring` | Use ao escrever runbooks acionáveis para alertas. |
| `sre-sli-slo` | Use ao definir SLIs/SLOs e error budget. |
| `sre-toil-reduction` | Use ao identificar e eliminar trabalho operacional repetitivo. |

## Engenharia de Plataforma — `platform-eng` (16 skills)

Golden paths, IDP, developer experience, self-service e paved roads.

Agente: [`agents/platform-eng.md`](agents/platform-eng.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `platform-adoption-metrics` | Use ao medir uso e sucesso da plataforma interna. |
| `platform-api-standards` | Use ao definir convenções de APIs internas. |
| `platform-ci-templates` | Use ao padronizar pipelines reutilizáveis. |
| `platform-cost-guardrails` | Use ao aplicar limites e visibilidade de custo por time. |
| `platform-developer-experience` | Use ao medir e melhorar DX: build, test, deploy, onboarding. |
| `platform-docs-portal` | Use ao organizar docs e discoverability interna. |
| `platform-env-provisioning` | Use ao criar ambientes efêmeros/preview. |
| `platform-golden-path` | Use ao criar template padrão de serviço com CI/CD, observabilidade e segurança. |
| `platform-idp-portal` | Use ao projetar catálogo/self-service para devs. |
| `platform-migration-support` | Use ao migrar times para novos golden paths. |
| `platform-observability-baseline` | Use ao padronizar logs/métricas/traces por default. |
| `platform-paved-roads` | Use ao definir caminhos recomendados e suportados. |
| `platform-scorecards` | Use ao medir maturidade de serviços (ownership, SLO, docs). |
| `platform-secrets-platform` | Use ao oferecer gestão de segredos como serviço. |
| `platform-self-service-infra` | Use ao oferecer provisionamento self-service com guardrails. |
| `platform-service-template` | Use ao definir scaffold de novo serviço com padrões do time. |

## Redes & Infra — `networking` (16 skills)

DNS, CDN, VPN, firewall, load balancer, roteamento e zero trust.

Agente: [`agents/networking.md`](agents/networking.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `net-bgp-routing` | Use ao revisar anúncios BGP, ASN e failover. |
| `net-cdn-setup` | Use ao configurar CDN: cache, origem, TLS, invalidação. |
| `net-ddos-protection` | Use ao planejar mitigação DDoS: WAF, rate limit, scrubbing. |
| `net-dns-architecture` | Use ao desenhar zonas, records, TTL e resolução split-horizon. |
| `net-firewall-rules` | Use ao definir regras de firewall por menor privilégio. |
| `net-ip-planning` | Use ao planejar CIDRs, subnets e crescimento sem conflito. |
| `net-latency-troubleshooting` | Use ao diagnosticar latência de rede: DNS, TLS, rota, congestionamento. |
| `net-load-balancing` | Use ao configurar balanceamento L4/L7, health checks e sticky sessions. |
| `net-mtls` | Use ao implementar mutual TLS e identidade de serviço. |
| `net-nat-egress` | Use ao desenhar saída de rede, IPs estáticos e allowlists. |
| `net-packet-capture` | Use ao capturar tráfego para diagnóstico (tcpdump/Wireshark). |
| `net-proxy-reverse` | Use ao configurar proxy reverso, headers e timeouts. |
| `net-segmentation` | Use ao segmentar rede por zonas e blast radius. |
| `net-service-mesh` | Use ao avaliar/adotar service mesh: tráfego, mTLS, observabilidade. |
| `net-vpn-design` | Use ao projetar VPN site-to-site ou remote access. |
| `net-zero-trust` | Use ao aplicar zero trust: identidade, device, rede, aplicação. |

## Observabilidade — `observability` (16 skills)

Métricas, traces, logs, dashboards, alertas e instrumentação.

Agente: [`agents/observability.md`](agents/observability.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `obs-alerting-rules` | Use ao criar alertas acionáveis com thresholds e runbooks. |
| `obs-anomaly-detection` | Use ao detectar anomalias em métricas e séries. |
| `obs-apm-setup` | Use ao configurar APM e transações. |
| `obs-cost-telemetry` | Use ao reduzir custo de logs/métricas/traces. |
| `obs-dashboards` | Use ao criar dashboards por jornada e SLO. |
| `obs-distributed-tracing` | Use ao instrumentar traces, spans e contexto de propagação. |
| `obs-golden-signals` | Use ao definir latência, tráfego, erros e saturação por serviço. |
| `obs-incident-debug` | Use ao correlacionar métricas/logs/traces em incidente. |
| `obs-instrumentation-plan` | Use ao definir o que medir em um serviço (métricas, logs, traces). |
| `obs-log-pipeline` | Use ao coletar, parsear, enriquecer e rotear logs. |
| `obs-metrics-design` | Use ao nomear e rotular métricas (Prometheus/OTel). |
| `obs-oncall-dashboard` | Use ao montar visão de plantão com estado e links. |
| `obs-rum` | Use ao medir experiência real de usuário. |
| `obs-slo-monitoring` | Use ao monitorar burn rate e error budget. |
| `obs-structured-logging` | Use ao padronizar logs com campos, correlação e níveis. |
| `obs-synthetic-monitoring` | Use ao criar probes/checks sintéticos de jornada. |

## Mensageria & Eventos — `messaging` (16 skills)

Kafka, RabbitMQ, pub/sub, schemas, DLQ, ordering e exactly-once.

Agente: [`agents/messaging.md`](agents/messaging.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `msg-backpressure` | Use ao lidar com pico e proteger consumidores. |
| `msg-consumer-lag` | Use ao monitorar lag e throughput de consumidores. |
| `msg-dead-letter` | Use ao tratar mensagens falhas com DLQ e reprocesso. |
| `msg-event-catalog` | Use ao documentar eventos, produtores e consumidores. |
| `msg-event-schema` | Use ao definir contrato de evento: nome, payload, versão, semântica. |
| `msg-event-versioning` | Use ao evoluir eventos sem quebrar consumidores. |
| `msg-exactly-once` | Use ao escolher at-most/at-least/exactly-once e mecanismos. |
| `msg-idempotent-consumer` | Use ao implementar consumo idempotente e dedupe. |
| `msg-kafka-operations` | Use ao operar Kafka: partições, retenção, rebalance. |
| `msg-ordering` | Use ao garantir ordem por chave e lidar com paralelismo. |
| `msg-outbox-pattern` | Use ao publicar eventos de forma transacional. |
| `msg-replay-reprocess` | Use ao reprocessar eventos com segurança. |
| `msg-retry-backoff` | Use ao definir retries, backoff e limites. |
| `msg-saga-orchestration` | Use ao coordenar transações distribuídas por eventos. |
| `msg-schema-registry` | Use ao governar schemas e compatibilidade. |
| `msg-topic-design` | Use ao modelar tópicos, chaves e partições. |

## Identidade & IAM — `identity-iam` (16 skills)

SSO, OIDC, SAML, SCIM, MFA, provisionamento e governança de acesso.

Agente: [`agents/identity-iam.md`](agents/identity-iam.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `iam-access-review` | Use ao conduzir revisão periódica de acessos. |
| `iam-api-auth` | Use ao proteger APIs com tokens, scopes e rotação. |
| `iam-audit-logging` | Use ao registrar eventos de autenticação/autorização. |
| `iam-b2c-identity` | Use ao desenhar login/signup B2C seguro. |
| `iam-break-glass` | Use ao criar acesso de emergência controlado. |
| `iam-jml-process` | Use ao definir ciclo de vida de acesso. |
| `iam-least-privilege` | Use ao revisar acessos e reduzir privilégios. |
| `iam-mfa-rollout` | Use ao implantar MFA com adoção e recuperação. |
| `iam-oidc-sso` | Use ao integrar login SSO via OIDC/OAuth2. |
| `iam-password-policy` | Use ao definir política de senha e recuperação. |
| `iam-privileged-access` | Use ao controlar e auditar acesso admin. |
| `iam-rbac-design` | Use ao modelar papéis, permissões e herança. |
| `iam-saml-sso` | Use ao integrar SSO SAML enterprise. |
| `iam-scim-provisioning` | Use ao automatizar alta/baixa de usuários. |
| `iam-service-accounts` | Use ao gerir identidades de máquina e rotação. |
| `iam-tenant-isolation` | Use ao garantir isolamento de identidade em multi-tenant. |

## Compliance & Governança — `compliance` (16 skills)

SOC2, ISO 27001, políticas, evidências, auditoria e gestão de risco.

Agente: [`agents/compliance.md`](agents/compliance.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `comp-access-control-audit` | Use ao auditar acessos e segregação de funções. |
| `comp-asset-inventory` | Use ao manter inventário de ativos e donos. |
| `comp-audit-response` | Use ao responder pedidos de auditoria com evidências. |
| `comp-bcp-dr` | Use ao documentar continuidade e testes. |
| `comp-change-management` | Use ao evidenciar controle de mudanças. |
| `comp-data-classification` | Use ao classificar dados por sensibilidade. |
| `comp-evidence-collection` | Use ao organizar evidências de controles. |
| `comp-gap-analysis` | Use ao avaliar lacunas contra framework. |
| `comp-incident-comms` | Use ao comunicar incidentes a clientes/reguladores. |
| `comp-iso27001-controls` | Use ao mapear controles e SoA ISO 27001. |
| `comp-policy-authoring` | Use ao escrever políticas internas claras e auditáveis. |
| `comp-privacy-program` | Use ao estruturar governança de privacidade. |
| `comp-risk-register` | Use ao manter matriz de riscos e tratamento. |
| `comp-security-training` | Use ao planejar awareness e treinamento. |
| `comp-soc2-readiness` | Use ao preparar controles e evidências para SOC 2. |
| `comp-vendor-risk` | Use ao avaliar segurança/compliance de terceiros. |

## Jurídico & Contratos — `legal` (16 skills)

Termos, política de privacidade, DPA, NDA e revisão contratual (não é parecer jurídico).

Agente: [`agents/legal.md`](agents/legal.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `legal-compliance-clauses` | Use ao revisar anticorrupção, sanções, conduta. |
| `legal-contract-review` | Use ao revisar contrato: riscos, lacunas e pontos de negociação. |
| `legal-cookie-policy` | Use ao estruturar política de cookies/consentimento. |
| `legal-data-retention` | Use ao alinhar retenção/exclusão de dados. |
| `legal-dpa` | Use ao revisar cláusulas de tratamento de dados. |
| `legal-ip-clauses` | Use ao revisar propriedade intelectual e licença. |
| `legal-liability-cap` | Use ao analisar limite de responsabilidade e indenização. |
| `legal-nda` | Use ao analisar ou redigir NDA equilibrado. |
| `legal-open-source-license` | Use ao avaliar licenças OSS (visão operacional). |
| `legal-playbook` | Use ao criar posições padrão de negociação. |
| `legal-privacy-policy` | Use ao estruturar política de privacidade (com validação jurídica). |
| `legal-signature-flow` | Use ao organizar aprovação e assinatura de contratos. |
| `legal-sla-clauses` | Use ao definir SLA, créditos e remédios. |
| `legal-termination` | Use ao revisar rescisão, aviso e transição. |
| `legal-terms-of-service` | Use ao estruturar termos de serviço. |
| `legal-vendor-contract` | Use ao negociar contrato de fornecedor. |

## Finanças & Controladoria — `finance` (16 skills)

DRE, conciliação, faturamento, cobrança, impostos e planejamento financeiro.

Agente: [`agents/finance.md`](agents/finance.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `fin-accounts-payable` | Use ao organizar pagamentos, aprovação e prazo. |
| `fin-accounts-receivable` | Use ao gerir cobrança, aging e inadimplência. |
| `fin-budget-vs-actual` | Use ao analisar variações de orçamento. |
| `fin-cashflow-forecast` | Use ao projetar fluxo de caixa semanal/mensal. |
| `fin-collections-playbook` | Use ao criar régua de cobrança e comunicação. |
| `fin-cost-allocation` | Use ao alocar custos por produto/time/cliente. |
| `fin-dre-analysis` | Use ao analisar DRE: receita, custo, margem e variação. |
| `fin-expense-policy` | Use ao definir regras de reembolso e despesas. |
| `fin-financial-model` | Use ao construir modelo de 3 demonstrativos. |
| `fin-fundraising-metrics` | Use ao preparar métricas e narrativa financeira. |
| `fin-invoicing-process` | Use ao desenhar faturamento e notas. |
| `fin-kpi-dashboard` | Use ao definir dashboard financeiro. |
| `fin-pricing-margin` | Use ao calcular margem, markup e ponto de equilíbrio. |
| `fin-reconciliation` | Use ao conciliar pagamentos, banco e ERP. |
| `fin-tax-calendar` | Use ao organizar calendário fiscal/obrigações (operacional). |
| `fin-unit-economics` | Use ao calcular CAC, LTV, payback e contribuição. |

## Vendas & CRM — `sales` (16 skills)

Pipeline, prospecção, proposta, forecast, CRM e playbook comercial.

Agente: [`agents/sales.md`](agents/sales.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `sales-crm-hygiene` | Use ao manter dados do CRM confiáveis. |
| `sales-demo-script` | Use ao montar demo orientada a dor e valor. |
| `sales-discovery-call` | Use ao conduzir discovery com perguntas e critérios. |
| `sales-follow-up` | Use ao escrever follow-ups que avançam o deal. |
| `sales-forecast` | Use ao projetar forecast por estágio e confiança. |
| `sales-handoff-cs` | Use ao transferir cliente fechado para pós-venda. |
| `sales-icp-definition` | Use ao definir perfil de cliente ideal e critérios. |
| `sales-negotiation` | Use ao planejar concessões e âncoras. |
| `sales-objection-handling` | Use ao responder objeções comuns. |
| `sales-pipeline-review` | Use ao revisar pipeline, riscos e próximos passos. |
| `sales-playbook` | Use ao documentar processo comercial. |
| `sales-proposal` | Use ao estruturar proposta com escopo, preço e ROI. |
| `sales-prospecting-cadence` | Use ao criar sequência multicanal de prospecção. |
| `sales-qualification` | Use ao qualificar oportunidades com método. |
| `sales-territory-plan` | Use ao dividir contas e metas por território. |
| `sales-win-loss` | Use ao analisar motivos de ganho/perda. |

## Marketing & Growth — `marketing` (16 skills)

Campanhas, copy, canais, atribuição, CRO e growth loops.

Agente: [`agents/marketing.md`](agents/marketing.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `mkt-ab-test` | Use ao planejar experimento de marketing. |
| `mkt-analytics-report` | Use ao montar relatório de performance. |
| `mkt-brand-voice` | Use ao definir tom e voz. |
| `mkt-cac-roi` | Use ao medir CAC, ROI e payback por canal. |
| `mkt-campaign-plan` | Use ao planejar campanha com objetivo, canal e orçamento. |
| `mkt-competitive-messaging` | Use ao posicionar contra alternativas. |
| `mkt-content-offer` | Use ao criar lead magnet/oferta. |
| `mkt-copy-ads` | Use ao escrever anúncios para canais pagos. |
| `mkt-funnel-cro` | Use ao otimizar conversão do funil. |
| `mkt-influencer-brief` | Use ao criar briefing para creator/influenciador. |
| `mkt-landing-page` | Use ao estruturar LP com oferta e prova. |
| `mkt-persona` | Use ao definir persona com dores e gatilhos. |
| `mkt-positioning` | Use ao definir posicionamento e mensagem. |
| `mkt-product-launch` | Use ao planejar go-to-market e lançamento. |
| `mkt-retention-campaign` | Use ao criar campanha para base ativa/churn. |
| `mkt-utm-tracking` | Use ao padronizar UTMs e atribuição. |

## Conteúdo & Editorial — `content` (16 skills)

Calendário editorial, pauta, produção, distribuição e reaproveitamento.

Agente: [`agents/content.md`](agents/content.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `content-audit` | Use ao auditar base de conteúdo e decidir atualizar/remover. |
| `content-brief` | Use ao criar briefing para redator/designer. |
| `content-briefing-visual` | Use ao orientar peças visuais. |
| `content-calendar` | Use ao planejar calendário com canais e cadência. |
| `content-case-study` | Use ao escrever case de cliente. |
| `content-distribution` | Use ao planejar canais e promoção. |
| `content-governance` | Use ao definir fluxo de aprovação e donos. |
| `content-headline` | Use ao criar títulos com clareza e CTR. |
| `content-metrics` | Use ao medir performance editorial. |
| `content-newsletter` | Use ao planejar edição de newsletter. |
| `content-repurpose` | Use ao transformar uma peça em múltiplos formatos. |
| `content-script-video` | Use ao roteirizar vídeo curto/longo. |
| `content-seo-article` | Use ao planejar e escrever artigo orientado a busca. |
| `content-strategy` | Use ao definir pilares, público e objetivos de conteúdo. |
| `content-style-voice` | Use ao definir guia de voz para conteúdo. |
| `content-ugc` | Use ao planejar coleta e uso de UGC. |

## Suporte & CX — `support-cx` (16 skills)

Helpdesk, SLA, base de conhecimento, voz do cliente e qualidade de atendimento.

Agente: [`agents/support-cx.md`](agents/support-cx.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `cx-chatbot-handoff` | Use ao desenhar passagem de bot para humano. |
| `cx-churn-signals` | Use ao identificar risco de churn e agir. |
| `cx-crisis-response` | Use ao responder incidente de atendimento em massa. |
| `cx-csat-nps` | Use ao medir satisfação e fechar loop. |
| `cx-customer-health` | Use ao definir score de saúde do cliente. |
| `cx-escalation` | Use ao definir matriz de escalonamento. |
| `cx-help-center-ia` | Use ao estruturar central de ajuda. |
| `cx-knowledge-base` | Use ao criar/organizar artigos de ajuda. |
| `cx-macros` | Use ao criar respostas padrão com qualidade. |
| `cx-onboarding-customer` | Use ao desenhar onboarding pós-venda. |
| `cx-quality-review` | Use ao avaliar qualidade de respostas. |
| `cx-refund-policy` | Use ao definir política clara de reembolso. |
| `cx-sla-design` | Use ao definir SLAs por canal/prioridade. |
| `cx-support-metrics` | Use ao definir dashboard de suporte. |
| `cx-ticket-triage` | Use ao classificar e priorizar tickets. |
| `cx-voice-of-customer` | Use ao consolidar feedback em insights. |

## RH & Pessoas — `hr` (16 skills)

Recrutamento, onboarding, avaliação, feedback, cultura e políticas de pessoas.

Agente: [`agents/hr.md`](agents/hr.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `hr-competency-matrix` | Use ao definir competências por nível. |
| `hr-conflict-mediation` | Use ao estruturar conversa de mediação. |
| `hr-engagement-survey` | Use ao rodar pesquisa de clima/engajamento. |
| `hr-feedback` | Use ao dar feedback claro e acionável. |
| `hr-headcount-plan` | Use ao planejar contratações e capacidade. |
| `hr-internal-comms` | Use ao comunicar mudanças internas. |
| `hr-interview-structured` | Use ao criar roteiro e rubrica de entrevista. |
| `hr-job-description` | Use ao escrever vaga clara e inclusiva. |
| `hr-offboarding` | Use ao conduzir desligamento respeitoso e seguro. |
| `hr-offer-letter` | Use ao estruturar proposta/offer. |
| `hr-onboarding-306090` | Use ao planejar onboarding de novo colaborador. |
| `hr-one-on-one` | Use ao estruturar reuniões 1:1 eficazes. |
| `hr-pdi` | Use ao criar plano de desenvolvimento individual. |
| `hr-people-policy` | Use ao redigir política interna de pessoas. |
| `hr-performance-review` | Use ao conduzir ciclo de avaliação. |
| `hr-sourcing` | Use ao planejar estratégia de sourcing. |

## Operações & Processos — `operations` (16 skills)

SOPs, compras, logística, qualidade, fornecedores e melhoria contínua.

Agente: [`agents/operations.md`](agents/operations.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `ops-business-continuity` | Use ao planejar continuidade operacional. |
| `ops-capacity-planning` | Use ao planejar capacidade operacional. |
| `ops-continuous-improvement` | Use ao rodar ciclo PDCA/Kaizen. |
| `ops-handover` | Use ao estruturar passagem de turno/responsabilidade. |
| `ops-incident-ops` | Use ao responder falha operacional. |
| `ops-inventory-basics` | Use ao organizar estoque e contagem. |
| `ops-kpi-ops` | Use ao definir indicadores de operação. |
| `ops-nonconformity` | Use ao tratar não-conformidade e ação corretiva. |
| `ops-process-mapping` | Use ao mapear processo as-is/to-be. |
| `ops-procurement` | Use ao conduzir processo de compra. |
| `ops-quality-control` | Use ao definir inspeção e critérios de qualidade. |
| `ops-queue-management` | Use ao gerir filas e priorização. |
| `ops-rfp-rfq` | Use ao criar pedido de proposta/cotação. |
| `ops-sla-internal` | Use ao definir SLA entre áreas. |
| `ops-sop` | Use ao escrever procedimento operacional padrão. |
| `ops-vendor-management` | Use ao gerir fornecedores e QBRs. |

## E-commerce — `ecommerce` (16 skills)

Catálogo, checkout, frete, antifraude, conversão e pós-compra.

Agente: [`agents/ecommerce.md`](agents/ecommerce.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `ecom-cart-abandonment` | Use ao criar recuperação de carrinho. |
| `ecom-catalog-management` | Use ao organizar catálogo, atributos e categorias. |
| `ecom-checkout-optimization` | Use ao reduzir abandono de checkout. |
| `ecom-cro-audit` | Use ao auditar funil da loja. |
| `ecom-fraud-prevention` | Use ao definir regras antifraude. |
| `ecom-inventory-sync` | Use ao evitar venda sem estoque. |
| `ecom-marketplace-ops` | Use ao operar anúncios em marketplaces. |
| `ecom-post-purchase` | Use ao desenhar comunicação pós-compra. |
| `ecom-pricing-promo` | Use ao planejar promoções sem destruir margem. |
| `ecom-product-page` | Use ao otimizar PDP para conversão. |
| `ecom-returns` | Use ao definir política de trocas. |
| `ecom-reviews-ugc` | Use ao coletar reviews e UGC. |
| `ecom-search-merch` | Use ao otimizar busca interna e vitrine. |
| `ecom-seasonal-campaign` | Use ao planejar Black Friday/sazonal. |
| `ecom-shipping-policy` | Use ao definir regras de frete e prazo. |
| `ecom-subscription-box` | Use ao desenhar oferta recorrente. |

## Pagamentos & Billing — `payments` (16 skills)

Assinaturas, billing, conciliação, chargeback, antifraude e meios de pagamento.

Agente: [`agents/payments.md`](agents/payments.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `pay-anti-fraud` | Use ao definir regras e revisão de risco. |
| `pay-chargeback` | Use ao prevenir e responder chargebacks. |
| `pay-dunning` | Use ao recuperar pagamentos falhos. |
| `pay-failed-payment-ux` | Use ao desenhar mensagens e recuperação. |
| `pay-invoicing` | Use ao emitir cobranças/faturas. |
| `pay-ledger` | Use ao modelar ledger e rastreabilidade. |
| `pay-metrics` | Use ao medir aprovação, chargeback, churn involuntário. |
| `pay-payment-flow` | Use ao desenhar fluxo de autorização/captura. |
| `pay-payment-methods` | Use ao escolher e priorizar meios (Pix, cartão, boleto). |
| `pay-pci-basics` | Use ao reduzir escopo PCI e proteger dados de cartão. |
| `pay-pricing-billing` | Use ao definir planos, proration e upgrade/downgrade. |
| `pay-reconciliation` | Use ao conciliar gateway, banco e ERP. |
| `pay-refunds` | Use ao desenhar fluxo de reembolso. |
| `pay-split-payout` | Use ao desenhar split de pagamentos. |
| `pay-subscription-billing` | Use ao desenhar cobrança recorrente. |
| `pay-webhooks` | Use ao tratar webhooks com idempotência. |

## Educação & Treinamento — `education` (16 skills)

Cursos, trilhas, avaliação, LMS, materiais didáticos e onboarding.

Agente: [`agents/education.md`](agents/education.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `edu-accessibility-learning` | Use ao tornar material acessível. |
| `edu-assessment` | Use ao criar avaliação alinhada a objetivos. |
| `edu-certification` | Use ao definir critérios de certificação. |
| `edu-content-update` | Use ao revisar material desatualizado. |
| `edu-course-outline` | Use ao montar trilha e módulos. |
| `edu-engagement` | Use ao aumentar conclusão e participação. |
| `edu-feedback-learning` | Use ao dar feedback formativo. |
| `edu-instructional-design` | Use ao desenhar experiência de aprendizagem. |
| `edu-learning-analytics` | Use ao medir aprendizagem e conclusão. |
| `edu-learning-objectives` | Use ao definir objetivos mensuráveis. |
| `edu-lesson-plan` | Use ao planejar aula com prática e checagem. |
| `edu-lms-setup` | Use ao organizar curso em LMS. |
| `edu-microlearning` | Use ao criar pílulas de aprendizagem. |
| `edu-onboarding-learning` | Use ao desenhar jornada inicial do aluno. |
| `edu-rubric` | Use ao criar rubrica de correção. |
| `edu-training-corporate` | Use ao criar treinamento interno. |

## Operações em Saúde — `healthcare-ops` (16 skills)

Agendamento, prontuário, fluxos de clínica e LGPD em saúde (não clínico).

Agente: [`agents/healthcare-ops.md`](agents/healthcare-ops.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `health-billing-ops` | Use ao organizar faturamento e convênio (operacional). |
| `health-clinic-kpis` | Use ao medir operação clínica. |
| `health-consent` | Use ao organizar consentimentos e registros. |
| `health-incident-privacy` | Use ao responder incidente com dados de saúde. |
| `health-inventory-clinic` | Use ao controlar insumos e validade. |
| `health-lgpd` | Use ao tratar dados sensíveis de saúde. |
| `health-no-show` | Use ao reduzir faltas com lembretes e política. |
| `health-patient-comms` | Use ao criar mensagens claras e empáticas. |
| `health-patient-flow` | Use ao desenhar fluxo de atendimento. |
| `health-patient-intake` | Use ao estruturar coleta de dados na chegada. |
| `health-quality-safety` | Use ao estruturar rotinas de qualidade não-clínicas. |
| `health-queue-management` | Use ao gerir fila de espera. |
| `health-records-access` | Use ao definir acesso por papel e auditoria. |
| `health-scheduling` | Use ao otimizar agendamento e confirmação. |
| `health-sop-clinic` | Use ao padronizar rotinas administrativas. |
| `health-telehealth-ops` | Use ao organizar fluxo de teleconsulta. |

## Imobiliário — `real-estate` (16 skills)

Captação, anúncio, visita, proposta, contrato e CRM imobiliário.

Agente: [`agents/real-estate.md`](agents/real-estate.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `re-contract-ops` | Use ao acompanhar contrato até assinatura. |
| `re-crm-pipeline` | Use ao gerir funil no CRM. |
| `re-document-checklist` | Use ao listar documentos para fechamento. |
| `re-lead-qualification` | Use ao qualificar interessados. |
| `re-listing` | Use ao criar anúncio claro e atrativo. |
| `re-maintenance` | Use ao gerir chamados de manutenção. |
| `re-market-analysis` | Use ao comparar imóveis e preço. |
| `re-metrics` | Use ao medir conversão e ciclo. |
| `re-negotiation` | Use ao conduzir negociação com critérios. |
| `re-onboarding-tenant` | Use ao receber novo inquilino. |
| `re-open-house` | Use ao planejar evento de visita. |
| `re-owner-relation` | Use ao gerir comunicação com proprietário. |
| `re-photography-brief` | Use ao orientar fotos do imóvel. |
| `re-proposal` | Use ao estruturar proposta. |
| `re-rent-collection` | Use ao estruturar cobrança e inadimplência. |
| `re-visit-script` | Use ao conduzir visita e coleta de feedback. |

## Logística & Supply Chain — `logistics` (16 skills)

Estoque, picking, transporte, rastreio, last mile e nível de serviço.

Agente: [`agents/logistics.md`](agents/logistics.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `log-cold-chain` | Use ao controlar temperatura em transporte/estoque. |
| `log-demand-planning` | Use ao prever demanda para operação. |
| `log-freight-cost` | Use ao analisar e reduzir custo. |
| `log-incident-delivery` | Use ao tratar atraso/extravios. |
| `log-inventory-planning` | Use ao definir níveis e reposição. |
| `log-last-mile` | Use ao melhorar entrega final. |
| `log-otif` | Use ao medir OTIF e causas. |
| `log-picking-packing` | Use ao otimizar separação e embalagem. |
| `log-returns-reverse` | Use ao gerir devoluções. |
| `log-route-optimization` | Use ao otimizar rotas. |
| `log-shipping` | Use ao organizar despacho e transportadoras. |
| `log-sla-carrier` | Use ao definir e cobrar SLA. |
| `log-stock-count` | Use ao planejar contagem cíclica. |
| `log-supplier-inbound` | Use ao gerir recebimento. |
| `log-tracking-comms` | Use ao comunicar status de entrega. |
| `log-warehouse-layout` | Use ao organizar posições e fluxo. |

## Mídia & Audiovisual — `media` (16 skills)

Roteiro, produção, edição, publicação, distribuição e direitos.

Agente: [`agents/media.md`](agents/media.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `media-asset-management` | Use ao organizar arquivos e versões. |
| `media-brief` | Use ao definir briefing de peça audiovisual. |
| `media-distribution` | Use ao distribuir em múltiplos canais. |
| `media-editing-workflow` | Use ao organizar edição e versões. |
| `media-live` | Use ao planejar transmissão ao vivo. |
| `media-metrics` | Use ao medir retenção e alcance. |
| `media-podcast` | Use ao planejar e publicar podcast. |
| `media-preproduction` | Use ao preparar gravação (locação, equipe, equipamentos). |
| `media-publishing` | Use ao publicar com metadata e SEO de vídeo. |
| `media-recording-checklist` | Use no dia de gravação. |
| `media-rights` | Use ao gerir autorização de uso. |
| `media-script` | Use ao escrever roteiro com estrutura e timing. |
| `media-shot-list` | Use ao listar tomadas necessárias. |
| `media-storyboard` | Use ao planejar cenas e enquadramentos. |
| `media-subtitles` | Use ao legendar e tornar mídia acessível. |
| `media-thumbnail` | Use ao criar thumbnail/título para CTR. |

## Internacionalização & L10n — `i18n-l10n` (16 skills)

Tradução, locale, formatos, glossários e fluxo de localização.

Agente: [`agents/i18n-l10n.md`](agents/i18n-l10n.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `i18n-date-number` | Use ao formatar por locale. |
| `i18n-extraction` | Use ao extrair strings hardcoded. |
| `i18n-icu-messages` | Use ao escrever mensagens ICU corretas. |
| `i18n-key-strategy` | Use ao definir namespaces e chaves. |
| `i18n-locale-fallback` | Use ao definir fallback e idioma padrão. |
| `i18n-plural-gender` | Use ao modelar pluralização/gênero por locale. |
| `i18n-rtl` | Use ao adaptar UI para RTL. |
| `l10n-glossary` | Use ao manter consistência terminológica. |
| `l10n-legal` | Use ao adaptar termos/políticas por região. |
| `l10n-metrics` | Use ao medir qualidade e custo. |
| `l10n-qa` | Use ao revisar tradução em contexto. |
| `l10n-release` | Use ao coordenar lançamento multilíngue. |
| `l10n-seo` | Use ao estruturar hreflang e URLs. |
| `l10n-tone` | Use ao adaptar tom culturalmente. |
| `l10n-translation-workflow` | Use ao definir fluxo com tradutores e revisão. |
| `l10n-visual-qa` | Use ao checar truncamento/overflow. |

## Acessibilidade (A11y) — `accessibility` (16 skills)

WCAG, auditoria, ARIA, testes com leitores de tela e inclusão digital.

Agente: [`agents/accessibility.md`](agents/accessibility.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `a11y-aria` | Use ao aplicar ARIA sem quebrar semântica. |
| `a11y-audit` | Use ao auditar WCAG 2.2 com achados. |
| `a11y-color-contrast` | Use ao garantir contraste AA/AAA. |
| `a11y-design-review` | Use ao revisar design antes do build. |
| `a11y-documents` | Use ao criar PDF/Docs acessíveis. |
| `a11y-focus-management` | Use ao gerir foco em modais/rotas. |
| `a11y-forms` | Use ao criar labels, erros e instruções. |
| `a11y-inclusive-writing` | Use ao escrever texto claro e inclusivo. |
| `a11y-keyboard` | Use ao garantir uso completo por teclado. |
| `a11y-media-captions` | Use ao tornar áudio/vídeo acessível. |
| `a11y-mobile` | Use ao revisar acessibilidade em apps móveis. |
| `a11y-motion` | Use ao respeitar prefers-reduced-motion. |
| `a11y-remediation-plan` | Use ao priorizar correções por impacto. |
| `a11y-screen-reader` | Use ao testar com NVDA/VoiceOver. |
| `a11y-statement` | Use ao publicar statement e canal de feedback. |
| `a11y-testing-ci` | Use ao automatizar checagens de a11y. |

## SEO & Crescimento Orgânico — `seo-growth` (16 skills)

SEO técnico, on-page, conteúdo, links, SERP e medição.

Agente: [`agents/seo-growth.md`](agents/seo-growth.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `seo-canonical` | Use ao resolver duplicidade e canonical. |
| `seo-content-refresh` | Use ao recuperar páginas em queda. |
| `seo-ecommerce` | Use ao otimizar categoria/PDP/filtros. |
| `seo-internal-linking` | Use ao desenhar arquitetura de links internos. |
| `seo-international` | Use ao estruturar hreflang e mercados. |
| `seo-keyword-research` | Use ao mapear intenção e oportunidades de busca. |
| `seo-link-earning` | Use ao planejar aquisição ética de links. |
| `seo-local` | Use ao otimizar presença local (GBP, NAP). |
| `seo-migration` | Use ao migrar site/URLs sem perder tráfego. |
| `seo-on-page` | Use ao otimizar title, headings, conteúdo e links internos. |
| `seo-reporting` | Use ao reportar performance orgânica. |
| `seo-schema-markup` | Use ao implementar dados estruturados. |
| `seo-search-console` | Use ao diagnosticar com GSC. |
| `seo-serp-analysis` | Use ao analisar SERP e formato vencedor. |
| `seo-technical-audit` | Use ao auditar crawl, indexação, CWV e arquitetura. |
| `seo-topic-cluster` | Use ao estruturar pilar/cluster de conteúdo. |

## E-mail Marketing — `email-marketing` (16 skills)

Entregabilidade, campanhas, segmentação, automações e métricas.

Agente: [`agents/email-marketing.md`](agents/email-marketing.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `email-ab-test` | Use ao testar assunto, oferta, horário. |
| `email-abandoned-cart` | Use ao recuperar carrinho por e-mail. |
| `email-authentication` | Use ao configurar SPF/DKIM/DMARC. |
| `email-automation-flow` | Use ao criar automações de lifecycle. |
| `email-campaign` | Use ao planejar e escrever campanha. |
| `email-compliance` | Use ao respeitar opt-in/descadastro/LGPD. |
| `email-copy` | Use ao escrever e-mails que convertem. |
| `email-deliverability` | Use ao melhorar inbox placement e reputação. |
| `email-list-hygiene` | Use ao limpar lista e reduzir bounce. |
| `email-metrics` | Use ao analisar métricas e diagnosticar. |
| `email-segmentation` | Use ao segmentar base por comportamento/perfil. |
| `email-send-time` | Use ao definir cadência e horário. |
| `email-template-design` | Use ao criar template reutilizável. |
| `email-transactional` | Use ao desenhar e-mails transacionais. |
| `email-welcome` | Use ao criar onboarding por e-mail. |
| `email-winback` | Use ao reativar inativos. |

## Redes Sociais — `social-media` (16 skills)

Calendário, copy, comunidade, crise, creators e métricas.

Agente: [`agents/social-media.md`](agents/social-media.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `social-analytics` | Use ao medir performance por canal. |
| `social-brand-guidelines` | Use ao definir padrões visuais e de tom. |
| `social-calendar` | Use ao planejar posts por semana/mês. |
| `social-carousel` | Use ao estruturar carrossel educativo/marketing. |
| `social-community-management` | Use ao responder e moderar comunidade. |
| `social-copy` | Use ao escrever posts e hooks. |
| `social-creator-brief` | Use ao briefar parceria com creator/UGC. |
| `social-crisis` | Use ao responder crise em redes sociais. |
| `social-customer-care` | Use ao atender clientes via redes. |
| `social-experiment` | Use ao testar formatos e hipóteses. |
| `social-hashtag` | Use ao definir estratégia de descoberta. |
| `social-launch` | Use ao planejar lançamento em redes. |
| `social-listening` | Use ao monitorar menções e sentimento. |
| `social-paid-organic` | Use ao alinhar mídia paga e orgânico. |
| `social-short-video` | Use ao roteirizar Reels/Shorts/TikTok. |
| `social-strategy` | Use ao definir objetivos, canais e voz. |

## Comunidade & DevRel — `community` (16 skills)

Programa de comunidade, eventos, moderação, advocacy e feedback loop.

Agente: [`agents/community.md`](agents/community.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `comm-advocacy` | Use ao ativar defensores da marca. |
| `comm-champions` | Use ao criar programa de embaixadores. |
| `comm-code-of-conduct` | Use ao criar código de conduta. |
| `comm-content` | Use ao planejar conteúdo que engaja. |
| `comm-crisis` | Use ao lidar com conflito/crise. |
| `comm-devrel` | Use ao planejar ações de developer relations. |
| `comm-engagement` | Use ao aumentar participação saudável. |
| `comm-events` | Use ao planejar meetups/eventos. |
| `comm-feedback-loop` | Use ao levar feedback da comunidade ao produto. |
| `comm-metrics` | Use ao medir saúde da comunidade. |
| `comm-moderation` | Use ao definir regras e moderação. |
| `comm-onboarding` | Use ao receber e ativar novos membros. |
| `comm-platform-choice` | Use ao escolher plataforma de comunidade. |
| `comm-rituals` | Use ao criar rituais recorrentes. |
| `comm-scaling` | Use ao escalar sem perder qualidade. |
| `comm-strategy` | Use ao definir propósito e modelo de comunidade. |

## No-code & Low-code — `no-code` (16 skills)

Airtable, Notion, Zapier/Make, Apps Script e automações sem código.

Agente: [`agents/no-code.md`](agents/no-code.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `nocode-access-control` | Use ao configurar permissões. |
| `nocode-airtable-base` | Use ao modelar base no Airtable. |
| `nocode-approval-flow` | Use ao automatizar aprovações. |
| `nocode-apps-script` | Use ao automatizar Google Workspace com Apps Script. |
| `nocode-chatbot` | Use ao montar chatbot simples. |
| `nocode-dashboard` | Use ao montar dashboard sem código. |
| `nocode-data-sync` | Use ao sincronizar dados entre ferramentas. |
| `nocode-document-generation` | Use ao gerar docs/PDFs automaticamente. |
| `nocode-forms` | Use ao criar formulários e fluxo de entrada. |
| `nocode-governance` | Use ao evitar shadow IT e caos. |
| `nocode-migration-to-code` | Use ao decidir migrar solução no-code para código. |
| `nocode-mvp` | Use ao validar ideia com MVP no-code. |
| `nocode-notion-system` | Use ao estruturar workspace no Notion. |
| `nocode-tool-selection` | Use ao escolher ferramenta no-code adequada. |
| `nocode-webhook-integration` | Use ao conectar ferramentas por webhook. |
| `nocode-zapier-flow` | Use ao criar automação no-code. |

## Planilhas Avançadas — `spreadsheets` (16 skills)

Fórmulas, modelagem, dashboards, qualidade e automação em planilhas.

Agente: [`agents/spreadsheets.md`](agents/spreadsheets.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `sheet-audit` | Use ao auditar erros e fórmulas. |
| `sheet-automation-apps-script` | Use ao automatizar planilhas Google. |
| `sheet-charts` | Use ao escolher e montar gráfico. |
| `sheet-cleaning` | Use ao limpar e normalizar dados. |
| `sheet-conditional-formatting` | Use ao destacar padrões e exceções. |
| `sheet-dashboard` | Use ao criar dashboard em planilha. |
| `sheet-data-validation` | Use ao criar validações e dropdowns. |
| `sheet-documentation` | Use ao documentar premissas e uso. |
| `sheet-formulas-advanced` | Use ao resolver problemas com fórmulas avançadas. |
| `sheet-import-export` | Use ao importar/exportar CSV com segurança. |
| `sheet-model-structure` | Use ao estruturar planilha (inputs/cálculos/outputs). |
| `sheet-performance` | Use ao otimizar planilha lenta. |
| `sheet-pivot-table` | Use ao analisar dados com pivô. |
| `sheet-protection` | Use ao proteger células e abas. |
| `sheet-reconciliation` | Use ao conciliar bases na planilha. |
| `sheet-scenario` | Use ao criar cenários e what-if. |

## Open Source — `open-source` (16 skills)

Governança, contribuições, licenças, releases e comunidade de OSS.

Agente: [`agents/open-source.md`](agents/open-source.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `oss-adoption` | Use ao aumentar adoção do projeto. |
| `oss-badges-ci` | Use ao configurar CI e sinais de qualidade. |
| `oss-cla-dco` | Use ao definir política de contribuição legal. |
| `oss-code-of-conduct` | Use ao adotar código de conduta. |
| `oss-community-health` | Use ao medir saúde do projeto. |
| `oss-contributing` | Use ao criar CONTRIBUTING.md. |
| `oss-docs-site` | Use ao estruturar documentação pública. |
| `oss-governance` | Use ao definir modelo de governança. |
| `oss-issue-triage` | Use ao organizar triagem de issues. |
| `oss-license-choice` | Use ao escolher licença OSS. |
| `oss-maintainer-guide` | Use ao definir rotina de mantenedor. |
| `oss-migration-deprecation` | Use ao depreciar APIs/features. |
| `oss-pr-review` | Use ao revisar PRs de comunidade. |
| `oss-readme` | Use ao escrever README para open source. |
| `oss-release` | Use ao planejar release e changelog. |
| `oss-security-policy` | Use ao criar SECURITY.md e disclosure. |

## Inovação & P&D — `innovation` (16 skills)

Discovery técnico, protótipos, experimentos, patentes e gestão de P&D.

Agente: [`agents/innovation.md`](agents/innovation.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `innov-business-case` | Use ao montar caso de negócio. |
| `innov-discovery` | Use ao explorar problema e oportunidade. |
| `innov-experiment` | Use ao rodar experimento com hipótese. |
| `innov-ideation` | Use ao gerar e selecionar ideias. |
| `innov-ip` | Use ao identificar o que documentar para IP. |
| `innov-kill-criteria` | Use ao definir quando parar. |
| `innov-learning-log` | Use ao registrar aprendizados. |
| `innov-mvp` | Use ao definir MVP para aprendizado. |
| `innov-partnership` | Use ao avaliar parceria com startup/uni. |
| `innov-pilot` | Use ao planejar piloto com cliente/área. |
| `innov-poc` | Use ao planejar prova de conceito. |
| `innov-portfolio` | Use ao gerir apostas de inovação. |
| `innov-problem-framing` | Use ao definir problema com evidência. |
| `innov-prototype` | Use ao definir protótipo rápido. |
| `innov-scale-up` | Use ao levar piloto para produção. |
| `innov-tech-scouting` | Use ao mapear tecnologias emergentes. |

## Game Dev — `game-dev` (16 skills)

Game design, loops, economia, live ops, QA e publicação de jogos.

Agente: [`agents/game-dev.md`](agents/game-dev.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `game-balancing` | Use ao balancear dificuldade e itens. |
| `game-core-loop` | Use ao definir loop principal do jogo. |
| `game-economy` | Use ao balancear economia e sinks/sources. |
| `game-level-design` | Use ao planejar níveis e ritmo. |
| `game-liveops` | Use ao planejar eventos e operação ao vivo. |
| `game-monetization` | Use ao desenhar monetização sem dark patterns. |
| `game-multiplayer` | Use ao planejar arquitetura multiplayer. |
| `game-narrative` | Use ao estruturar narrativa e quests. |
| `game-onboarding` | Use ao desenhar tutorial/FTUE. |
| `game-performance` | Use ao otimizar FPS/memória/loading. |
| `game-playtest` | Use ao conduzir playtest e coletar feedback. |
| `game-progression` | Use ao desenhar progressão e recompensas. |
| `game-publishing` | Use ao preparar publicação em lojas/plataformas. |
| `game-qa` | Use ao planejar testes de jogo. |
| `game-telemetry` | Use ao definir eventos e métricas. |
| `game-ui-ux` | Use ao desenhar HUD e menus. |

## Embedded & IoT — `embedded-iot` (16 skills)

Firmware, dispositivos, conectividade, OTA, telemetria e segurança IoT.

Agente: [`agents/embedded-iot.md`](agents/embedded-iot.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `iot-architecture` | Use ao desenhar arquitetura de dispositivo e nuvem. |
| `iot-compliance-radio` | Use ao levantar requisitos de certificação. |
| `iot-connectivity` | Use ao escolher MQTT/HTTP/BLE/LoRa. |
| `iot-device-provisioning` | Use ao provisionar identidade e credenciais. |
| `iot-diagnostics` | Use ao depurar device em campo. |
| `iot-digital-twin` | Use ao modelar gêmeo digital. |
| `iot-edge-processing` | Use ao decidir edge vs cloud. |
| `iot-firmware-structure` | Use ao organizar firmware e módulos. |
| `iot-fleet-management` | Use ao gerir dispositivos em escala. |
| `iot-incident-device` | Use ao responder falha generalizada em devices. |
| `iot-manufacturing-test` | Use ao definir testes de fábrica. |
| `iot-ota-update` | Use ao projetar atualização OTA segura. |
| `iot-power-management` | Use ao otimizar consumo/bateria. |
| `iot-protocols` | Use ao escolher formato/padrão de mensagem. |
| `iot-security` | Use ao endurecer dispositivo e comunicação. |
| `iot-telemetry` | Use ao definir métricas e eventos de device. |

## Blockchain & Web3 — `blockchain` (16 skills)

Smart contracts, wallets, segurança on-chain, tokens e auditoria.

Agente: [`agents/blockchain.md`](agents/blockchain.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `web3-audit-checklist` | Use ao preparar auditoria de contrato. |
| `web3-compliance` | Use ao levantar riscos regulatórios básicos. |
| `web3-contract-testing` | Use ao testar contratos com unit/fuzz/invariant. |
| `web3-deploy-upgrade` | Use ao planejar deploy e upgrade (proxy). |
| `web3-frontend-dapp` | Use ao construir UX de dApp. |
| `web3-gas-optimization` | Use ao reduzir custo de gas. |
| `web3-incident-response` | Use ao responder exploit/incidente. |
| `web3-indexing` | Use ao indexar eventos (subgraph/indexer). |
| `web3-key-management` | Use ao gerir chaves/custódia. |
| `web3-monitoring` | Use ao monitorar contratos e transações. |
| `web3-nft` | Use ao implementar mint/metadata/royalties. |
| `web3-oracle` | Use ao integrar dados off-chain com segurança. |
| `web3-smart-contract-design` | Use ao projetar contrato: estados, funções, eventos. |
| `web3-solidity-security` | Use ao revisar vulnerabilidades comuns. |
| `web3-token-design` | Use ao desenhar tokenomics e mecanismo. |
| `web3-wallet-integration` | Use ao integrar wallets e assinatura. |

## Setor Público & GovTech — `public-sector` (16 skills)

Processos, licitações, transparência, serviços digitais e conformidade pública.

Agente: [`agents/public-sector.md`](agents/public-sector.md) — `mode: all`, carrega só as skills deste pack.

| Skill | Descrição |
|---|---|
| `gov-accessibility` | Use ao garantir acessibilidade e inclusão. |
| `gov-bidding-rfp` | Use ao estruturar TR/RFP (operacional). |
| `gov-crisis-comms` | Use ao comunicar crise pública. |
| `gov-digital-identity` | Use ao desenhar autenticação de cidadão. |
| `gov-digital-service` | Use ao desenhar serviço digital público. |
| `gov-forms` | Use ao desenhar formulários claros. |
| `gov-kpi` | Use ao medir qualidade de serviço. |
| `gov-open-data` | Use ao publicar dados abertos com qualidade. |
| `gov-plain-language` | Use ao escrever comunicação pública clara. |
| `gov-privacy` | Use ao tratar dados pessoais em órgãos. |
| `gov-process-mapping` | Use ao mapear processo administrativo. |
| `gov-procurement` | Use ao organizar processo de compra pública. |
| `gov-project-governance` | Use ao governar projeto com stakeholders. |
| `gov-security-baseline` | Use ao definir controles mínimos. |
| `gov-service-desk` | Use ao estruturar ouvidoria/atendimento. |
| `gov-transparency` | Use ao estruturar portal de transparência. |
