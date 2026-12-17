# kore-skills

Biblioteca pessoal de skills do OpenCode — **1001 skills em 60 packs** e **60 agentes** (um por pack), versionada em Git.
Cada pack é uma pasta em `packs/`; cada skill é um `SKILL.md` com frontmatter (`name` + `description`). Apenas os packs referenciados na chave `skills` do `opencode.json` são carregados na sessão — assim você escolhe o que entra no contexto. Cada pack tem também o seu agente em `agents/<pack>.md`.

> As personas são fictícias e as skills não substituem profissionais especializados (advogado, médico, contador etc.).

## Documentação

| Documento | O que traz |
|---|---|
| [docs/guia.md](docs/guia.md) | Guia completo: conceitos, como o OpenCode carrega skills e agentes, permissões, manutenção, teste seguro e solução de problemas |
| [AGENTS.md](AGENTS.md) | Índice gerado dos 60 agentes: nome, pack, skills liberadas e quando usar |
| [CATALOG.md](CATALOG.md) | Catálogo gerado das 1001 skills com descrição, agrupadas por pack |
| [CHANGELOG.md](CHANGELOG.md) | Histórico de versões |
| [examples/opencode.projeto.jsonc](examples/opencode.projeto.jsonc) | Exemplo de config de projeto somando packs |

Requisitos: OpenCode V2 e Node (só para os scripts; sem dependências externas).

## Estrutura

```
kore-skills/
  packs/<pack>/<skill-id>/SKILL.md   # 1001 skills em 60 packs
  agents/<pack>.md                   # 60 agentes (1 por pack, mode: all)
  profiles/<perfil>.txt              # listas de packs (um por linha, # comenta)
  packs.json                         # título e descrição de cada pack
  docs/guia.md                       # guia completo
  examples/opencode.projeto.jsonc    # exemplo de config de projeto
  scripts/use-skills.mjs             # seleciona packs, edita o opencode.json e instala os agentes
  scripts/build-agents.mjs           # regenera agents/*.md e AGENTS.md
  scripts/build-catalog.mjs          # regenera o CATALOG.md
  AGENTS.md                          # índice dos agentes (gerado — não editar à mão)
  CATALOG.md                         # catálogo das skills (gerado — não editar à mão)
  CHANGELOG.md                       # histórico de versões
  README.md                          # visão geral (este arquivo)
  use-skills.cmd                     # atalho para Windows
```

O OpenCode continua lendo `~/.config/opencode/skills`, mas ela foi esvaziada: todas as skills moram aqui e entram pela chave `skills` de `~/.config/opencode/opencode.json` (caminhos `~/kore-skills/packs/<pack>`, uma fonte local oficial do OpenCode).

## Escolher o que carregar

No terminal, dentro desta pasta:

| Comando | O que faz |
|---|---|
| `.\use-skills.cmd list` | Lista os packs, quantas skills cada um tem e quais estão ativos |
| `.\use-skills.cmd status` | Mostra a seleção atual, os agentes instalados e avisos de sincronia |
| `.\use-skills.cmd profile dev` | Aplica um perfil (substitui a seleção) |
| `.\use-skills.cmd use core frontend personas` | Seleciona exatamente esses packs |
| `.\use-skills.cmd add business` | Adiciona um pack à seleção atual |
| `.\use-skills.cmd remove business` | Remove um pack da seleção |
| `.\use-skills.cmd on` | Liga todos os packs (= perfil `full`) |
| `.\use-skills.cmd off` | Desliga todas as skills e agentes |
| `.\use-skills.cmd sync` | Reinstala os agentes dos packs ativos (ex.: depois de `git pull`) |

O script faz backup do `opencode.json` em `opencode.json.bak`, preserva o restante da configuração e altera só a chave `skills`. Opções: `--config <arquivo>` edita outro `opencode.json`; `--agents-dir <pasta>` instala os agentes em outra pasta. Precisa de Node (já instalado). **Abra uma nova sessão do OpenCode** depois de mudar — skills e agentes são lidos ao iniciar.

### Perfis prontos

| Perfil | Packs | Skills |
|---|---|---|
| `full` | todos os 60 packs | 1001 |
| `core` | só as 26 skills originais | 26 |
| `dev` | core, frontend, backend, devops, testing, security, ai, dev-misc, data-analytics, architecture-code, mobile-cli, cloud, databases, data-engineering, mlops, sre, platform-eng, networking, observability, messaging, identity-iam, open-source | 531 |
| `personas` | core + personas e conselho | 59 |
| `negocios` | core, product, business, research, docs, design, career, automation, finance, sales, marketing, content, support-cx, hr, operations, legal, compliance | 262 |
| `ops` | infra, cloud, redes, SRE, observabilidade, compliance | 194 |
| `data` | dados, engenharia, ML, analytics, planilhas | 143 |
| `growth` | marketing, SEO, social, e-mail, conteúdo, comunidade | 172 |

Crie um perfil novo com um arquivo `profiles/nome.txt` listando os packs (um por linha).

## Agentes — 1 por pack

Cada pack tem um agente homônimo em `agents/<pack>.md` (ex.: `agents/frontend.md` → agente `frontend`). O agente tem system prompt próprio do domínio, `mode: all` (pode ser escolhido como agente principal **ou** chamado como subagente) e permissão de skills restrita: só as skills daquele pack ficam liberadas para ele. O catálogo gerado dos agentes (nome, pack, skills liberadas, quando usar) está em [AGENTS.md](AGENTS.md).

O `use-skills` mantém `~/.config/opencode/agents/` em sincronia com a seleção:

- pack ativo → `agents/<pack>.md` é copiado para `~/.config/opencode/agents/<pack>.md`;
- pack removido → o agente correspondente é apagado de lá (só os instalados pelo kore-skills, marcados no arquivo);
- seus outros agentes (em `~/.config/opencode/agent/` ou `agents/` com outro nome) não são tocados.

Na prática: com o perfil `dev` ativo, aparecem os agentes dos packs de dev; com `full`, os 60. Para usar, escolha o agente na sessão (ex.: `frontend`) ou peça ao agente principal para delegar a um deles.

Para editar um agente, mude os dados editoriais em `scripts/build-agents.mjs` (papel, foco, entregável, regras) e rode:

```powershell
node scripts/build-agents.mjs     # regenera agents/*.md e AGENTS.md (permissões e skills saem dos packs)
.\use-skills.cmd sync             # reinstala os agentes dos packs ativos
```

## Por projeto

Em qualquer projeto, crie/edite o `opencode.json` (ou `opencode.jsonc`) na raiz do projeto e acrescente packs ao que já vem do global — as listas de todos os configs são somadas, não substituídas:

```json
{
  "skills": ["~/kore-skills/packs/backend", "~/kore-skills/packs/data-analytics"]
}
```

Veja também [examples/opencode.projeto.jsonc](examples/opencode.projeto.jsonc). Packs adicionados só no projeto somam **skills** naquele projeto; os **agentes** vêm da seleção global (ou de `.opencode/agents/` no próprio projeto). Sugestão: deixe o global enxuto (ex.: `core` ou `off`) e some por projeto os packs úteis.

## Packs

| Pack | Título | Skills | Agente |
|---|---|---:|---|
| `core` | Essenciais (originais) | 26 | `core` |
| `frontend` | Frontend & UI | 29 | `frontend` |
| `backend` | Backend & Dados | 32 | `backend` |
| `devops` | DevOps & Infra | 24 | `devops` |
| `testing` | Testes & QA | 15 | `testing` |
| `security` | Segurança & Privacidade | 14 | `security` |
| `ai` | IA & LLMs | 19 | `ai` |
| `product` | Produto & Projetos | 22 | `product` |
| `docs` | Documentação & Escrita | 19 | `docs` |
| `design` | Design & UX | 14 | `design` |
| `mobile-cli` | Mobile, Desktop & CLI | 12 | `mobile-cli` |
| `automation` | Automação & Rotinas | 16 | `automation` |
| `business` | Negócios & Operações | 14 | `business` |
| `research` | Pesquisa & Análise | 10 | `research` |
| `career` | Carreira & Produtividade | 10 | `career` |
| `dev-misc` | Utilidades de Dev | 18 | `dev-misc` |
| `data-analytics` | Dados & Analytics | 18 | `data-analytics` |
| `architecture-code` | Arquitetura & Craft | 14 | `architecture-code` |
| `personas` | Personas & Conselho | 33 | `personas` |
| `menocare` | Menocare | 2 | `menocare` |
| `cloud` | Cloud (AWS/GCP/Azure) | 16 | `cloud` |
| `databases` | Bancos de Dados (Admin) | 16 | `databases` |
| `data-engineering` | Engenharia de Dados | 16 | `data-engineering` |
| `mlops` | MLOps | 16 | `mlops` |
| `sre` | SRE & Confiabilidade | 16 | `sre` |
| `platform-eng` | Engenharia de Plataforma | 16 | `platform-eng` |
| `networking` | Redes & Infra | 16 | `networking` |
| `observability` | Observabilidade | 16 | `observability` |
| `messaging` | Mensageria & Eventos | 16 | `messaging` |
| `identity-iam` | Identidade & IAM | 16 | `identity-iam` |
| `compliance` | Compliance & Governança | 16 | `compliance` |
| `legal` | Jurídico & Contratos | 16 | `legal` |
| `finance` | Finanças & Controladoria | 16 | `finance` |
| `sales` | Vendas & CRM | 16 | `sales` |
| `marketing` | Marketing & Growth | 16 | `marketing` |
| `content` | Conteúdo & Editorial | 16 | `content` |
| `support-cx` | Suporte & CX | 16 | `support-cx` |
| `hr` | RH & Pessoas | 16 | `hr` |
| `operations` | Operações & Processos | 16 | `operations` |
| `ecommerce` | E-commerce | 16 | `ecommerce` |
| `payments` | Pagamentos & Billing | 16 | `payments` |
| `education` | Educação & Treinamento | 16 | `education` |
| `healthcare-ops` | Operações em Saúde | 16 | `healthcare-ops` |
| `real-estate` | Imobiliário | 16 | `real-estate` |
| `logistics` | Logística & Supply Chain | 16 | `logistics` |
| `media` | Mídia & Audiovisual | 16 | `media` |
| `i18n-l10n` | Internacionalização & L10n | 16 | `i18n-l10n` |
| `accessibility` | Acessibilidade (A11y) | 16 | `accessibility` |
| `seo-growth` | SEO & Crescimento Orgânico | 16 | `seo-growth` |
| `email-marketing` | E-mail Marketing | 16 | `email-marketing` |
| `social-media` | Redes Sociais | 16 | `social-media` |
| `community` | Comunidade & DevRel | 16 | `community` |
| `no-code` | No-code & Low-code | 16 | `no-code` |
| `spreadsheets` | Planilhas Avançadas | 16 | `spreadsheets` |
| `open-source` | Open Source | 16 | `open-source` |
| `innovation` | Inovação & P&D | 16 | `innovation` |
| `game-dev` | Game Dev | 16 | `game-dev` |
| `embedded-iot` | Embedded & IoT | 16 | `embedded-iot` |
| `blockchain` | Blockchain & Web3 | 16 | `blockchain` |
| `public-sector` | Setor Público & GovTech | 16 | `public-sector` |

O nome do agente é sempre o nome do pack (`agents/<pack>.md`). Veja todas as skills com descrição em [CATALOG.md](CATALOG.md).

## Manutenção

- Edite `packs/<pack>/<id>/SKILL.md` direto no repo — o OpenCode lê o mesmo arquivo.
- Skill nova: crie a pasta em `packs/<pack>/` com um `SKILL.md` (frontmatter com `name` e `description`). Se criar um pack novo, registre em `packs.json`, acrescente os dados do agente em `scripts/build-agents.mjs`, o nome no `profiles/full.txt` e rode os passos abaixo.
- Agente: edite os dados editoriais em `scripts/build-agents.mjs`.
- Depois de qualquer mudança, rode `node scripts/build-agents.mjs` (atualiza `agents/*.md` e `AGENTS.md`), `node scripts/build-catalog.mjs` (atualiza o `CATALOG.md`) e `.\use-skills.cmd sync` para reinstalar os agentes dos packs ativos.
- Passo a passo completo (criar pack, perfil, testar sem medo): [docs/guia.md](docs/guia.md).

## Problemas comuns

| Sintoma | O que fazer |
|---|---|
| Skill ou agente novo não aparece | `.\use-skills.cmd status` e abra uma **nova sessão** do OpenCode |
| Pack ativo sem agente instalado | `.\use-skills.cmd sync` |
| Quer testar sem mexer na config real | use `--config` e `--agents-dir` ([como testar](docs/guia.md#testar-com-segurança)) |
| `opencode.json` quebrou | o script valida antes de gravar; restaure `opencode.json.bak` |

Mais casos em [docs/guia.md](docs/guia.md#solução-de-problemas).

## Git

```powershell
cd ~/kore-skills
git status
git add -A
git commit -m "descricao da mudanca"
git push
```

- `origin` → https://github.com/hexgrav/SKT
- `kore-skills` → https://github.com/hexgrav/kore-skills (cópia privada anterior)