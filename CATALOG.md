# Catálogo de skills

Gerado por `node scripts/build-catalog.mjs`. Não edite à mão.

Total: **361 skills** em 20 packs.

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
