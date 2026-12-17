<div align="center">

# 🧠 kore-skills

### *A biblioteca pessoal de skills e agentes do OpenCode — organizada, versionada e sob controle.*

**`1001 skills`** · **`60 packs`** · **`60 agentes`** · **`1 comando`** para escolher o que entra no contexto

---

[![Skills](https://img.shields.io/badge/skills-1001-6f42c1?style=for-the-badge)](CATALOG.md)
[![Packs](https://img.shields.io/badge/packs-60-0a7ea4?style=for-the-badge)](#-mapa-dos-packs-o-que-cada-um-serve)
[![Agentes](https://img.shields.io/badge/agentes-60-2ea043?style=for-the-badge)](AGENTS.md)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-f2a50c?style=for-the-badge)](LICENSE)
[![OpenCode](https://img.shields.io/badge/OpenCode-V2-111111?style=for-the-badge)](https://opencode.ai)

</div>

---

## 📌 O que é este repositório?

O **kore-skills** é uma biblioteca pessoal (mas pública) de **skills** (habilidades/procedimentos) e **agentes** para o [OpenCode](https://opencode.ai). Ela resolve um problema simples: *ter muita capacidade disponível, sem entupir o contexto da sessão com tudo de uma vez*.

Em vez de carregar 1001 skills em toda conversa, você escolhe **packs** (grupos por domínio). O OpenCode só enxerga o que está ativo — e cada pack ainda ganha um **agente especialista** próprio, com permissão limitada às skills daquele domínio.

> **Em uma frase:** *um catálogo grande, carregamento seletivo, agentes por domínio.*

---

## ✨ Para que serve (na prática)

| Você quer... | O kore-skills faz... |
|---|---|
| 🧩 **Reusar procedimentos** | Cada skill é um `SKILL.md` com passo a passo, checklist e armadilhas — pronto para o agente seguir. |
| 🎯 **Controlar o contexto** | Só os packs listados no `opencode.json` entram na sessão. Menos ruído, mais foco. |
| 🤖 **Ter especialistas por área** | 60 agentes (1 por pack): frontend, backend, cloud, jurídico, finanças, etc. |
| 🔀 **Trocar de "modo" rápido** | Perfis prontos (`dev`, `ops`, `data`, `negocios`, `growth`...) aplicados com 1 comando. |
| 🗂️ **Organizar por projeto** | O projeto soma packs ao global — sem mexer na sua base pessoal. |
| 🧾 **Versionar e auditar** | Tudo em Git: histórico, diff, rollback, catálogo gerado automaticamente. |
| 🔒 **Limitar permissão de skill** | Cada agente só pode carregar as skills do próprio pack (`deny *` + `allow` do pack). |

---

## 🧭 Como funciona (visão rápida)

```text
┌─────────────────────────────┐      use-skills.cmd profile dev      ┌──────────────────────────────┐
│   kore-skills (este repo)   │  ─────────────────────────────────▶  │ ~/.config/opencode/           │
│                             │                                      │   opencode.json  (skills)    │
│  packs/<pack>/<skill>/...   │      copia agentes ativos            │   agents/<pack>.md (ativos)  │
│  agents/<pack>.md           │  ─────────────────────────────────▶  │                              │
│  profiles/*.txt             │                                      └──────────────┬───────────────┘
└─────────────────────────────┘                                                     │
                                                                                    ▼
                                                                      ┌──────────────────────────┐
                                                                      │  Nova sessão OpenCode    │
                                                                      │  vê só packs + agentes   │
                                                                      │  selecionados            │
                                                                      └──────────────────────────┘
```

1. **As skills moram aqui** (`packs/`). A pasta padrão `~/.config/opencode/skills/` fica esvaziada de propósito.
2. **O seletor** (`scripts/use-skills.mjs` / `use-skills.cmd`) escreve a chave `"skills"` do `opencode.json` com os packs escolhidos e sincroniza os agentes.
3. **O OpenCode carrega na sessão**: para cada skill o modelo vê só *id + nome + descrição*. O corpo do `SKILL.md` só entra quando a skill é carregada (ferramenta `skill` / `@skill-id`).
4. **Os agentes** aparecem como agentes do OpenCode (nome = nome do pack). Cada um tem prompt do domínio e só enxerga as skills do próprio pack.

> ⚠️ **Importante:** skills e agentes são lidos **ao iniciar a sessão**. Depois de mudar a seleção, abra uma **nova sessão** do OpenCode.

---

## 🗺️ Mapa dos packs (o que cada um serve)

Cada pack agrupa skills de um mesmo domínio e gera **um agente homônimo**. Abaixo, o que cada um cobre:

| Pack | Título | O que serve / cobre | Skills | Agente |
|:---:|---|---|---:|:---:|
| `core` | Essenciais (originais) | Base de engenharia de software: revisão de código, debug, testes, refatoração segura, segurança, CI/CD, MCP e documentação técnica. | 26 | `core` |
| `frontend` | Frontend & UI | Componentes, estado, CSS, rotas, acessibilidade, responsividade, SEO, performance web, PWA, e-mails HTML, i18n e landing pages. | 29 | `frontend` |
| `backend` | Backend & Dados | APIs e contratos, bancos, índices, cache, filas, auth/RBAC, webhooks, pagamentos, e-mails transacionais, tempo real e multi-tenant. | 32 | `backend` |
| `devops` | DevOps & Infra | Docker, Kubernetes, Terraform, nginx, TLS, DNS/e-mail, backup, monitoramento, deploy, releases, Git e servidores Linux. | 24 | `devops` |
| `testing` | Testes & QA | Plano de testes, Gherkin, cobertura, API/contrato/carga/caos/fuzz, exploratórios, mobile, regressão, bugs, flakes e massa de teste. | 15 | `testing` |
| `security` | Segurança & Privacidade | STRIDE, segredos e SBOM, LGPD, CSP/headers, validação de entrada, uploads, SSRF, sessões, senhas, incidentes e webhooks. | 14 | `security` |
| `ai` | IA & LLMs | Prompts, RAG, embeddings, guardrails, avaliação, custo/latência, agentes, OCR, extração estruturada, base de conhecimento e automações com LLM. | 19 | `ai` |
| `product` | Produto & Projetos | PRD, discovery, roadmap, MVP, priorização, OKR, métricas, riscos, kickoff, escopo, preço, GTM, reuniões, retro e pesquisa com usuários. | 22 | `product` |
| `docs` | Documentação & Escrita | README, guias, tutoriais, referência de API, SOPs, propostas, e-mails, releases, guia de estilo, glossário e revisão em pt-BR. | 19 | `docs` |
| `design` | Design & UX | Pesquisa e fluxos, arquitetura da informação, wireframes, interação, tokens, tipografia, cor, marca, microcopy, crítica e handoff. | 14 | `design` |
| `mobile-cli` | Mobile, Desktop & CLI | Arquitetura de app, offline/sync, deep links, push, performance, lojas, Electron, extensões de navegador, CLI e automação Windows. | 12 | `mobile-cli` |
| `automation` | Automação & Rotinas | n8n, regras de e-mail, agenda, planilhas, relatórios em PDF, scraping ético, RSS, watchlist de preços, arquivos, despesas e viagens. | 16 | `automation` |
| `business` | Negócios & Operações | Modelo de negócio, SWOT, mercado, funil e vendas, fornecedores, contratos, orçamento, caixa, KPIs, suporte, RH e onboarding de time. | 14 | `business` |
| `research` | Pesquisa & Análise | Literatura, papers, livros, verificação de fontes, citações ABNT/APA, tech radar, teardown de concorrentes, comparação de ferramentas, spikes e aprendizado. | 16 | `research` |
| `career` | Carreira & Produtividade | Planejamento diário, revisão semanal, metas, hábitos, notas, inbox zero, currículo, entrevista, portfólio e negociação. | 10 | `career` |
| `dev-misc` | Utilidades de Dev | Regex, datas e fusos, encoding, JSON Schema, YAML, Markdown, Git (arqueologia, conflitos, hooks), formatos, imagens, PDF, QR, mapas, notificações e legado. | 18 | `dev-misc` |
| `data-analytics` | Dados & Analytics | KPI, modelagem analítica, SQL, ETL, qualidade, dicionário, coortes, funil, A/B, estatística, visualização, forecast, séries temporais, unit economics, anonimização e survey. | 18 | `data-analytics` |
| `architecture-code` | Arquitetura & Craft | DDD, design de sistemas, escala, API gateway, transações, concorrência, padrões, code standards, doc no código, estimativas, DevTools e scripts. | 14 | `architecture-code` |
| `personas` | Personas & Conselho | 32 personas executivas fictícias (CEO, CFO, CTO, CISO, CMO, CPO, COO, CRO, CHRO, VC, coach…) + skill `conselho-executivo` para debate multi-persona. | 33 | `personas` |
| `menocare` | Menocare | Proteção da marca Menocare: dossiê, denúncia de perfis/anúncios/sites falsos e takedown em massa. | 2 | `menocare` |
| `cloud` | Cloud (AWS/GCP/Azure) | Arquitetura, IAM, redes, serverless, containers gerenciados, custo, migração e operação em nuvem. | 16 | `cloud` |
| `databases` | Bancos de Dados (Admin) | Administração, replicação, backup, tuning, migrations grandes e operação segura de bancos. | 16 | `databases` |
| `data-engineering` | Engenharia de Dados | Pipelines, lakehouse, streaming, orquestração, contratos de dados e ingestão. | 16 | `data-engineering` |
| `mlops` | MLOps | Treino, deploy, monitoramento de modelos, feature store e ciclo de vida de ML. | 16 | `mlops` |
| `sre` | SRE & Confiabilidade | SLO/SLI, error budget, on-call, capacidade, toil e resposta a incidentes. | 16 | `sre` |
| `platform-eng` | Engenharia de Plataforma | Golden paths, IDP, developer experience, self-service e paved roads. | 16 | `platform-eng` |
| `networking` | Redes & Infra | DNS, CDN, VPN, firewall, load balancer, roteamento e zero trust. | 16 | `networking` |
| `observability` | Observabilidade | Métricas, traces, logs, dashboards, alertas e instrumentação. | 16 | `observability` |
| `messaging` | Mensageria & Eventos | Kafka, RabbitMQ, pub/sub, schemas, DLQ, ordering e exactly-once. | 16 | `messaging` |
| `identity-iam` | Identidade & IAM | SSO, OIDC, SAML, SCIM, MFA, provisionamento e governança de acesso. | 16 | `identity-iam` |
| `compliance` | Compliance & Governança | SOC2, ISO 27001, políticas, evidências, auditoria e gestão de risco. | 16 | `compliance` |
| `legal` | Jurídico & Contratos | Termos, política de privacidade, DPA, NDA e revisão contratual (*não é parecer jurídico*). | 16 | `legal` |
| `finance` | Finanças & Controladoria | DRE, conciliação, faturamento, cobrança, impostos e planejamento financeiro. | 16 | `finance` |
| `sales` | Vendas & CRM | Pipeline, prospecção, proposta, forecast, CRM e playbook comercial. | 16 | `sales` |
| `marketing` | Marketing & Growth | Campanhas, copy, canais, atribuição, CRO e growth loops. | 16 | `marketing` |
| `content` | Conteúdo & Editorial | Calendário editorial, pauta, produção, distribuição e reaproveitamento. | 16 | `content` |
| `support-cx` | Suporte & CX | Helpdesk, SLA, base de conhecimento, voz do cliente e qualidade de atendimento. | 16 | `support-cx` |
| `hr` | RH & Pessoas | Recrutamento, onboarding, avaliação, feedback, cultura e políticas de pessoas. | 16 | `hr` |
| `operations` | Operações & Processos | SOPs, compras, logística, qualidade, fornecedores e melhoria contínua. | 16 | `operations` |
| `ecommerce` | E-commerce | Catálogo, checkout, frete, antifraude, conversão e pós-compra. | 16 | `ecommerce` |
| `payments` | Pagamentos & Billing | Assinaturas, billing, conciliação, chargeback, antifraude e meios de pagamento. | 16 | `payments` |
| `education` | Educação & Treinamento | Cursos, trilhas, avaliação, LMS, materiais didáticos e onboarding. | 16 | `education` |
| `healthcare-ops` | Operações em Saúde | Agendamento, prontuário, fluxos de clínica e LGPD em saúde (*operacional, não clínico*). | 16 | `healthcare-ops` |
| `real-estate` | Imobiliário | Captação, anúncio, visita, proposta, contrato e CRM imobiliário. | 16 | `real-estate` |
| `logistics` | Logística & Supply Chain | Estoque, picking, transporte, rastreio, last mile e nível de serviço. | 16 | `logistics` |
| `media` | Mídia & Audiovisual | Roteiro, produção, edição, publicação, distribuição e direitos. | 16 | `media` |
| `i18n-l10n` | Internacionalização & L10n | Tradução, locale, formatos, glossários e fluxo de localização. | 16 | `i18n-l10n` |
| `accessibility` | Acessibilidade (A11y) | WCAG, auditoria, ARIA, testes com leitores de tela e inclusão digital. | 16 | `accessibility` |
| `seo-growth` | SEO & Crescimento Orgânico | SEO técnico, on-page, conteúdo, links, SERP e medição. | 16 | `seo-growth` |
| `email-marketing` | E-mail Marketing | Entregabilidade, campanhas, segmentação, automações e métricas. | 16 | `email-marketing` |
| `social-media` | Redes Sociais | Calendário, copy, comunidade, crise, creators e métricas. | 16 | `social-media` |
| `community` | Comunidade & DevRel | Programa de comunidade, eventos, moderação, advocacy e feedback loop. | 16 | `community` |
| `no-code` | No-code & Low-code | Airtable, Notion, Zapier/Make, Apps Script e automações sem código. | 16 | `no-code` |
| `spreadsheets` | Planilhas Avançadas | Fórmulas, modelagem, dashboards, qualidade e automação em planilhas. | 16 | `spreadsheets` |
| `open-source` | Open Source | Governança, contribuições, licenças, releases e comunidade de OSS. | 16 | `open-source` |
| `innovation` | Inovação & P&D | Discovery técnico, protótipos, experimentos, patentes e gestão de P&D. | 16 | `innovation` |
| `game-dev` | Game Dev | Game design, loops, economia, live ops, QA e publicação de jogos. | 16 | `game-dev` |
| `embedded-iot` | Embedded & IoT | Firmware, dispositivos, conectividade, OTA, telemetria e segurança IoT. | 16 | `embedded-iot` |
| `blockchain` | Blockchain & Web3 | Smart contracts, wallets, segurança on-chain, tokens e auditoria. | 16 | `blockchain` |
| `public-sector` | Setor Público & GovTech | Processos, licitações, transparência, serviços digitais e conformidade pública. | 16 | `public-sector` |

> O catálogo completo (cada skill com descrição) está em **[CATALOG.md](CATALOG.md)**. O índice de agentes está em **[AGENTS.md](AGENTS.md)**.

---

## 🎛️ Perfis prontos (escolha rápida)

Perfis são listas de packs em `profiles/*.txt`. Aplique um e o seletor cuida do resto.

| Perfil | Para que serve | Packs | Skills |
|---|---|---:|---:|
| `full` | **Tudo ligado** — catálogo inteiro disponível. | 60 | 1001 |
| `core` | Só o essencial de engenharia (as 26 skills originais). | 1 | 26 |
| `dev` | Desenvolvimento de software ponta a ponta (app, infra, dados, plataforma). | 22 | 531 |
| `ops` | Infra, cloud, redes, SRE, observabilidade e compliance. | 11 | 194 |
| `data` | Dados, engenharia de dados, ML, analytics e planilhas. | 8 | 143 |
| `negocios` | Produto, negócio, operações, finanças, vendas, marketing, RH, jurídico. | 17 | 262 |
| `growth` | Marketing, SEO, social, e-mail, conteúdo, comunidade e growth. | 10 | 172 |
| `personas` | Core + 32 personas executivas + conselho multi-persona. | 2 | 59 |

> Quer um perfil seu? Crie `profiles/meu-perfil.txt` com um pack por linha (`#` comenta).

**Composição dos perfis (packs):**

- **`dev`**: core, frontend, backend, devops, testing, security, ai, dev-misc, data-analytics, architecture-code, mobile-cli, cloud, databases, data-engineering, mlops, sre, platform-eng, networking, observability, messaging, identity-iam, open-source
- **`ops`**: core, devops, cloud, sre, platform-eng, networking, observability, security, databases, identity-iam, compliance
- **`data`**: core, data-analytics, data-engineering, databases, mlops, ai, spreadsheets, research
- **`negocios`**: core, product, business, research, docs, design, career, automation, finance, sales, marketing, content, support-cx, hr, operations, legal, compliance
- **`growth`**: core, marketing, seo-growth, social-media, email-marketing, content, community, data-analytics, ecommerce, design

---

## 🚀 Como usar (passo a passo)

### Pré-requisitos

- **OpenCode V2** instalado.
- **Node.js** disponível no PATH (só para rodar os scripts; o repo não tem dependências externas/npm).

### Comandos

Abra o terminal dentro da pasta do repo (`~/kore-skills`):

| Comando | O que faz | Quando usar |
|---|---|---|
| `.\use-skills.cmd list` | Lista packs, nº de skills e quais estão ativos | Ver o que existe |
| `.\use-skills.cmd status` | Mostra seleção atual, agentes instalados e avisos | Conferir estado/sincronia |
| `.\use-skills.cmd profile dev` | **Aplica um perfil** (substitui a seleção) | Trocar de contexto rápido |
| `.\use-skills.cmd use core frontend` | Seleciona **exatamente** esses packs | Montar seleção manual |
| `.\use-skills.cmd add business` | **Adiciona** pack(s) à seleção atual | Somar um domínio |
| `.\use-skills.cmd remove business` | **Remove** pack(s) da seleção atual | Tirar um domínio |
| `.\use-skills.cmd on` | Liga **todos** os packs (= `full`) | Carregar tudo |
| `.\use-skills.cmd off` | Desliga **tudo** (skills e agentes) | Zerar contexto |
| `.\use-skills.cmd sync` | Reinstala agentes dos packs ativos | Depois de `git pull` / editar agente |

**Opções úteis:**
- `--config <arquivo>` — edita outro `opencode.json` (ex.: um de teste).
- `--agents-dir <pasta>` — instala agentes em outra pasta.

**O que o script faz automaticamente:**
- ✅ faz backup do `opencode.json` em `opencode.json.bak`;
- ✅ preserva todas as outras chaves da sua config (`providers`, `mcp`, `provider`…);
- ✅ reescreve **só** a chave `"skills"` com os packs escolhidos (na ordem escolhida);
- ✅ sincroniza `~/.config/opencode/agents/` (copia ativos, remove inativos *marcados pelo kore-skills*);
- ✅ **nunca toca** nos seus outros agentes.

> 💡 **Depois de mudar, abra uma nova sessão do OpenCode.** Skills e agentes são lidos ao iniciar.

---

## 🤖 Agentes (1 por pack)

Cada pack tem um agente próprio em `agents/<pack>.md`. O agente é o "especialista" daquele domínio.

| Propriedade | Como é | Para que serve |
|---|---|---|
| **Nome / ID** | igual ao nome do pack (ex.: `frontend`) | Fácil de achar e delegar |
| **`mode: all`** | principal **ou** subagente | Usar direto ou delegar pelo agente principal |
| **Prompt** | papel, foco, entregáveis, regras do domínio | Respostas consistentes com o domínio |
| **Permissão de skill** | `deny *` + `allow` só do pack | Agente não carrega skill de outro domínio por engano |
| **Sincronia** | gerenciado pelo `use-skills` | Só os agentes dos packs ativos ficam instalados |

**Como usar na sessão:**
- **Como principal:** selecione o agente pelo nome do pack (ex.: `backend`, `cloud`, `legal`).
- **Como subagente:** peça ao agente principal: *"chame o agente `backend` para revisar esta API"*.

O índice completo (nome, pack, nº de skills e quando usar) está em **[AGENTS.md](AGENTS.md)**.

---

## 📁 Estrutura do repositório

```text
kore-skills/
├─ packs/                              # 1001 skills em 60 packs
│  └─ <pack>/
│     └─ <skill-id>/
│        └─ SKILL.md                   # frontmatter (name, description) + procedimento
├─ agents/                             # 60 agentes (1 por pack) — gerados
│  └─ <pack>.md
├─ profiles/                           # perfis de seleção
│  ├─ full.txt  dev.txt  ops.txt  data.txt  negocios.txt  growth.txt  core.txt  personas.txt
├─ scripts/
│  ├─ use-skills.mjs                   # seleciona packs, edita opencode.json, instala agentes
│  ├─ build-agents.mjs                 # regenera agents/*.md e AGENTS.md
│  └─ build-catalog.mjs                # regenera CATALOG.md
├─ docs/
│  └─ guia.md                          # guia completo
├─ examples/
│  └─ opencode.projeto.jsonc           # exemplo de config por projeto
├─ packs.json                          # fonte da verdade: títulos/descrições dos packs
├─ AGENTS.md                           # índice dos agentes (gerado)
├─ CATALOG.md                          # catálogo das skills (gerado)
├─ CHANGELOG.md                        # histórico de versões
├─ LICENSE                             # licença MIT
├─ README.md                           # este arquivo
└─ use-skills.cmd                      # atalho Windows
```

**O que cada peça faz:**

| Arquivo / pasta | Função |
|---|---|
| `packs/<pack>/<skill>/SKILL.md` | A skill em si: metadados + quando usar + passos + checklist + armadilhas. |
| `agents/<pack>.md` | O agente do pack: prompt, modo, permissão de skills. *Gerado.* |
| `profiles/*.txt` | Listas de packs reutilizáveis (perfis). |
| `packs.json` | Metadados dos packs (título/descrição). Fonte usada pelos scripts. |
| `scripts/use-skills.mjs` | Aplica seleção no `opencode.json` e sincroniza agentes. |
| `scripts/build-agents.mjs` | Regera agentes e `AGENTS.md` a partir de `packs.json` + `packs/`. |
| `scripts/build-catalog.mjs` | Regera `CATALOG.md` a partir de `packs/`. |
| `AGENTS.md` / `CATALOG.md` | Índices gerados — **não editar à mão**. |
| `opencode.json.bak` | Backup automático da config (criado pelo seletor). |

---

## 🧩 Por projeto (somar packs sem mexer no global)

No projeto, crie `opencode.json` (ou `.jsonc`) na raiz. As listas de `skills` de todos os configs são **somadas** (global + projeto):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "~/kore-skills/packs/backend",
    "~/kore-skills/packs/data-analytics"
  ]
}
```

Veja também: [`examples/opencode.projeto.jsonc`](examples/opencode.projeto.jsonc).

- Packs adicionados no projeto somam **skills** naquele projeto.
- Os **agentes** vêm da seleção global (ou de `.opencode/agents/` no próprio projeto).
- Dica: deixe o global enxuto (`core` ou `dev`) e some packs específicos por projeto.

---

## 🛠️ Manutenção (para quem edita o repo)

| Tarefa | Como fazer |
|---|---|
| **Adicionar/editar skill** | Crie/edite `packs/<pack>/<skill-id>/SKILL.md` (frontmatter `name` + `description`). Depois rode `node scripts/build-catalog.mjs`. |
| **Adicionar pack novo** | Crie a pasta em `packs/<nome>/`, registre em `packs.json`, adicione dados em `scripts/build-agents.mjs` (DATA), rode `build-agents.mjs` + `build-catalog.mjs`. |
| **Mudar prompt de um agente** | Edite o bloco do pack em `scripts/build-agents.mjs` e rode `node scripts/build-agents.mjs` + `.\use-skills.cmd sync`. |
| **Atualizar índices** | `node scripts/build-agents.mjs` e `node scripts/build-catalog.mjs`. |
| **Atualizar após `git pull`** | `.\use-skills.cmd sync` (reinstala agentes dos packs ativos). |

> `AGENTS.md` e `CATALOG.md` são gerados — não edite manualmente.

---

## ⚖️ Licença e direitos

### Licença do repositório (código e conteúdo)

Este repositório é distribuído sob a licença **MIT** — veja o arquivo **[LICENSE](LICENSE)**.

- **Copyright (c) 2026 Lucas Martins (hexgrav).**
- Você pode usar, copiar, modificar, mesclar, publicar, distribuir, sublicenciar e/ou vender cópias, **mantendo o aviso de copyright e a licença**.
- O software/conteúdo é fornecido **"NO ESTADO EM QUE SE ENCONTRA" ("AS IS")**, **sem garantias** de qualquer tipo (ver texto completo da licença).

### Direitos e responsabilidades (leia com atenção)

- 🧑‍💻 **Autoria:** a curadoria, estrutura, scripts e organização deste repositório são de Lucas Martins (hexgrav). As skills foram escritas/organizadas para uso pessoal e público sob a licença acima.
- 🔤 **Marcas e nomes de terceiros:** nomes como OpenCode, AWS, GCP, Azure, GitHub, Kafka, etc. são marcas de seus respectivos donos. Este repositório **não é afiliado** a eles.
- 🧑‍⚖️ **Não é aconselhamento profissional:** as skills (especialmente `legal`, `finance`, `healthcare-ops`, `compliance`, `security`, `business`, `personas`) são materiais de apoio/procedimento. **Não substituem** advogado, contador, médico, engenheiro, consultor de segurança ou outro profissional habilitado. Use com julgamento humano.
- 🎭 **Personas fictícias:** as personas do pack `personas` são **fictícias**. Qualquer semelhança com pessoas reais é coincidência.
- 🔐 **Privacidade/segredos:** não coloque credenciais, tokens ou dados sensíveis dentro de skills/packs. O próprio agente é instruído a nunca guardar credenciais.
- 🧪 **Sem garantia de resultado:** você é responsável por revisar, testar e validar qualquer saída antes de aplicar em produção ou tomar decisão.

### Atribuição sugerida (opcional)

Se reutilizar ou derivar, uma menção ajuda:

> *Baseado em [kore-skills](https://github.com/hexgrav/SKT) por Lucas Martins (hexgrav), licença MIT.*

---

## 🔧 Solução de problemas

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Skill/agente não aparece | Sessão antiga | Abra uma **nova sessão** do OpenCode. |
| "Nenhum pack ativo" | Perfil `off` / seleção vazia | `.\use-skills.cmd profile dev` (ou outro). |
| Agente some após trocar perfil | Esperado: perfil não inclui o pack | Use `full` ou `add <pack>`. |
| Agente de skill diz "não permitido" | Agente restrito ao próprio pack | Use o agente do pack certo, ou o agente principal. |
| Mudou o pack mas agente ficou velho | Agentes não reinstalados | `.\use-skills.cmd sync`. |
| Config quebrou | Edição manual ruim | Restaure `~/.config/opencode/opencode.json.bak`. |

---

## 📚 Documentação

- **[docs/guia.md](docs/guia.md)** — guia completo (conceitos, carregamento, permissões, manutenção, teste seguro).
- **[AGENTS.md](AGENTS.md)** — índice gerado dos 60 agentes.
- **[CATALOG.md](CATALOG.md)** — catálogo gerado das 1001 skills.
- **[CHANGELOG.md](CHANGELOG.md)** — histórico de versões.
- **[examples/opencode.projeto.jsonc](examples/opencode.projeto.jsonc)** — exemplo por projeto.

---

<div align="center">

**Feito para uso pessoal, organizado para qualquer um reaproveitar.**

*`core` enxuto no global · packs por projeto · agente certo na hora certa.*

</div>