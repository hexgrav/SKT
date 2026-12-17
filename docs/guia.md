# Guia do kore-skills

Guia completo da biblioteca: conceitos, como o OpenCode carrega skills e agentes, uso diário, manutenção, teste seguro e solução de problemas.

## Visão geral

- **1001 skills** organizadas em **60 packs** (pastas em `packs/`).
- **60 agentes**, um por pack (arquivos em `agents/`).
- **8 perfis** prontos em `profiles/`: `full`, `dev`, `ops`, `data`, `negocios`, `growth`, `core`, `personas`.
- Tudo versionado em Git e publicado em https://github.com/hexgrav/SKT.

O repositório é a fonte da verdade. A **seleção** mora em dois lugares que o `use-skills` mantém juntos:

1. a chave `"skills"` do `~/.config/opencode/opencode.json` → aponta para os packs ativos (`~/kore-skills/packs/<pack>`);
2. os agentes dos packs ativos copiados para `~/.config/opencode/agents/<pack>.md`.

## Conceitos

| Termo | O que é | Onde fica |
|---|---|---|
| Pack | grupo de skills do mesmo domínio | `packs/<pack>/` |
| Skill | pasta com `SKILL.md`: frontmatter (`name` + `description`) e corpo com o procedimento | `packs/<pack>/<skill-id>/SKILL.md` |
| Agente | system prompt + permissões de um pack; vira o agente `<pack>` no OpenCode | `agents/<pack>.md` |
| Perfil | lista de packs, um por linha (`#` comenta) | `profiles/<nome>.txt` |
| Seleção | packs ativos = skills carregadas + agentes instalados | `opencode.json` + `~/.config/opencode/agents/` |

## Como o OpenCode carrega

### Skills

O OpenCode descobre skills por estes caminhos:

- a pasta padrão `~/.config/opencode/skills/` — aqui ela foi **esvaziada** de propósito;
- a chave `"skills": [...]` de qualquer `opencode.json`/`opencode.jsonc` — aceita pastas locais (`~/kore-skills/packs/<pack>`) e catálogos HTTP;
- as listas de todos os configs são **somadas** (global + projeto), nunca substituídas.

Para cada skill o modelo vê apenas ID, nome e descrição. O corpo do `SKILL.md` só entra na conversa quando a skill é carregada (ferramenta `skill` pelo ID exato, ou menção `@skill-id` no pedido). Não há carga automática do conteúdo.

### Agentes

Arquivos Markdown em `~/.config/opencode/agents/<nome>.md` (local do V2; a pasta V1 `agent/` também continua sendo lida) e em `.opencode/agents/` na raiz de um projeto. Também é possível declarar agentes inline na chave `"agents"` do `opencode.json`. O ID do agente é o nome do arquivo (ou o `name` do frontmatter, se existir).

O `use-skills` só copia/apaga os arquivos que ele mesmo instalou — marcados no fim com `<!-- kore-skills:agent pack=<pack> -->`. Seus outros agentes (em `agent/` ou em `agents/` com outro nome) não são tocados.

### Quando recarrega

A lista de skills e de agentes é lida ao iniciar a sessão. Depois de mudar a seleção (`profile`, `use`, `add`, `remove`, `on`, `off`, `sync`), abra uma **nova sessão** do OpenCode.

### Permissões dos agentes

Cada agente do kore-skills traz em `permissions`:

```yaml
permissions:
  - action: skill
    resource: "*"
    effect: deny
  - action: skill
    resource: "<skill-id>"
    effect: allow   # repetido para cada skill do pack
```

Regra que casa por último decide. Resultado: o agente só consegue carregar as skills do próprio pack. As ferramentas comuns (read, glob, grep, edit, shell, web, etc.) não são restritas — só o carregamento de skill é limitado ao pack.

`mode: all` permite usar o agente como **principal** (seletor de agente da sessão) ou pedir ao agente principal que **delegue** a ele como subagente; cada um roda com suas próprias permissões.

## Uso diário

Dentro de `~/kore-skills`:

```powershell
.\use-skills.cmd list                 # packs, contagem e ativos
.\use-skills.cmd status               # seleção + agentes instalados + avisos
.\use-skills.cmd profile dev          # aplica um perfil (substitui a seleção)
.\use-skills.cmd use core frontend    # seleciona exatamente esses packs
.\use-skills.cmd add business         # adiciona packs
.\use-skills.cmd remove business      # remove packs (e o agente deles)
.\use-skills.cmd on                   # todos os packs (perfil full)
.\use-skills.cmd off                  # nenhum pack: desliga skills e agentes
.\use-skills.cmd sync                 # reinstala os agentes dos packs ativos
```

O que o script faz em `use/add/remove/profile/on/off`:

- faz backup do `opencode.json` em `opencode.json.bak`;
- preserva todas as outras chaves (`providers`, `mcp`, `provider`…);
- reescreve só `"skills"` com os packs escolhidos, na ordem escolhida;
- sincroniza os agentes em `~/.config/opencode/agents/` (copia os ativos, apaga os inativos).

Saída típica:

```text
Config: C:\Users\<você>\.config\opencode\opencode.json
Ativos (11 packs, 221 skills): core, architecture-code, dev-misc, frontend, backend, devops, testing, security, ai, data-analytics, mobile-cli
Agentes: 11 instalados em C:\Users\<você>\.config\opencode\agents
Abra uma nova sessao do OpenCode para recarregar skills e agentes.
```

Opções:

- `--config <arquivo>` — edita outro `opencode.json` (ex.: uma cópia de teste);
- `--agents-dir <pasta>` — instala/remove agentes em outra pasta.

### Usar os agentes na sessão

- **Como principal:** escolha o agente pelo nome do pack no seletor de agente (ex.: `frontend`, `backend`, `personas`).
- **Como subagente:** peça ao agente principal para delegar (ex.: "chame o agente `backend` para revisar esta API").

Com o perfil `full` os 60 agentes ficam disponíveis; com `dev`, os agentes dos packs de engenharia/plataforma; com `off`, nenhum. A lista completa (nome, pack, skills liberadas, quando usar) está em [AGENTS.md](../AGENTS.md).

## Perfis

| Perfil | Packs | Skills | Foco |
|---|---:|---:|---|
| `full` | 60 | 1001 | Tudo ligado |
| `core` | 1 | 26 | Só o essencial |
| `dev` | 22 | 531 | Engenharia ponta a ponta |
| `ops` | 11 | 194 | Infra/SRE/segurança/compliance |
| `data` | 8 | 143 | Dados/ML/analytics |
| `negocios` | 17 | 262 | Produto, negócio, operações e áreas corporativas |
| `growth` | 10 | 172 | Marketing, SEO, social, conteúdo |
| `personas` | 2 | 59 | Core + personas executivas |

## Por projeto

Crie `opencode.jsonc` (ou `opencode.json`) na raiz do projeto — as listas somam ao global:

```jsonc
{
  "skills": ["~/kore-skills/packs/backend", "~/kore-skills/packs/data-analytics"]
}
```

> Packs adicionados só no projeto somam **skills** naquele projeto, mas não instalam agentes novos — os agentes disponíveis vêm da seleção global (ou de `.opencode/agents/` no próprio projeto). Se quiser o agente do pack no projeto, ative o pack no global (`use-skills add <pack>`) ou copie o agente para `.opencode/agents/`.

Arquivo de exemplo: [examples/opencode.projeto.jsonc](../examples/opencode.projeto.jsonc).

## Estrutura do repositório

```text
kore-skills/
├─ packs/                              # 1001 skills em 60 packs
│  └─ <pack>/<skill-id>/SKILL.md
├─ agents/                             # 60 agentes, 1 por pack (gerados por build-agents.mjs)
├─ profiles/                           # full.txt, core.txt, dev.txt, personas.txt, negocios.txt
├─ docs/guia.md                        # este guia
├─ examples/opencode.projeto.jsonc     # exemplo de config de projeto
├─ packs.json                          # ordem, título e descrição de cada pack
├─ README.md                           # visão geral
├─ AGENTS.md                           # índice gerado dos agentes (não editar à mão)
├─ CATALOG.md                          # catálogo gerado das skills (não editar à mão)
├─ CHANGELOG.md                        # histórico de versões
├─ scripts/
│  ├─ use-skills.mjs                   # CLI de seleção + sincronia de agentes
│  ├─ build-agents.mjs                 # dados editoriais + packs → agents/*.md + AGENTS.md
│  └─ build-catalog.mjs                # packs → CATALOG.md
└─ use-skills.cmd                      # atalho Windows para use-skills.mjs
```

**Gerados — não editar à mão:** `CATALOG.md`, `AGENTS.md`, `agents/*.md`.

## Manutenção

### Editar uma skill

Edite `packs/<pack>/<id>/SKILL.md` (frontmatter `name` + `description` curta que diz quando usar). Depois rode `node scripts/build-catalog.mjs` para atualizar a descrição no catálogo; se a skill entrou, saiu ou mudou de pack, rode também `node scripts/build-agents.mjs` e `.\use-skills.cmd sync`.

### Editar um agente

Os prompts ficam em `scripts/build-agents.mjs`, no objeto `DATA` — para cada pack: `desc` (quando usar), `intro`, `focus`, `deliver`, `rules` (opcional). Edite lá e rode `node scripts/build-agents.mjs`: o script regenera `agents/<pack>.md` e `AGENTS.md`; frontmatter, permissões e a lista de skills saem dos packs automaticamente. Por fim, `.\use-skills.cmd sync`.

### Criar um pack novo

1. Crie `packs/<novo>/<skill-id>/SKILL.md` para cada skill (frontmatter `name` + `description`).
2. Registre o pack em `packs.json` (título e descrição; a ordem do arquivo é a dos perfis).
3. Adicione os dados do agente em `DATA`, em `scripts/build-agents.mjs`.
4. Inclua o nome do pack em `profiles/full.txt` (e nos outros perfis que devem tê-lo).
5. Rode `node scripts/build-agents.mjs`, `node scripts/build-catalog.mjs` e `.\use-skills.cmd sync`.
6. `git add -A; git commit -m "..."; git push`.

### Criar ou editar um perfil

Crie `profiles/<nome>.txt` com um pack por linha (`#` comenta o resto). `.\use-skills.cmd profile <nome>` aplica; `.\use-skills.cmd profile` lista todos.

### Remover um pack

Tire o nome dos perfis, apague a pasta `packs/<pack>` e as entradas em `packs.json` e `DATA`; rode os builders; `.\use-skills.cmd sync` (o agente do pack é removido de `~/.config/opencode/agents/`); por fim `git rm -r packs/<pack> agents/<pack>.md` e commite.

## Testar com segurança

Antes de aplicar no real — ou para experimentar — use uma cópia da config e uma pasta de agentes temporária:

```powershell
Copy-Item "$HOME\.config\opencode\opencode.json" "$env:TEMP\kore\test-opencode.json" -Force
node scripts/use-skills.mjs profile dev --config "$env:TEMP\kore\test-opencode.json" --agents-dir "$env:TEMP\kore\test-agents"
node scripts/use-skills.mjs status     --config "$env:TEMP\kore\test-opencode.json" --agents-dir "$env:TEMP\kore\test-agents"
node scripts/use-skills.mjs off        --config "$env:TEMP\kore\test-opencode.json" --agents-dir "$env:TEMP\kore\test-agents"
```

Nada disso toca a config real nem `~/.config/opencode/agents/`.

## Solução de problemas

| Sintoma | Causa provável / solução |
|---|---|
| Skill nova não aparece | Rode `.\use-skills.cmd status`, abra uma **nova sessão** e confira se o pack está ativo e se o `SKILL.md` tem frontmatter com `name` e `description` |
| Agente `X` não aparece na sessão | `.\use-skills.cmd status` mostra os instalados; rode `.\use-skills.cmd sync`; abra nova sessão; confirme que `~/.config/opencode/agents/X.md` existe |
| Agente do pack não carrega uma skill do pack | Veja o bloco `permissions` em `agents/<pack>.md`; regenere com `node scripts/build-agents.mjs` + `.\use-skills.cmd sync` |
| Pack ativo sem agente instalado | `.\use-skills.cmd sync` |
| Aviso de pastas em `~/.config/opencode/skills` | Aquela pasta carrega skills sempre; mova as skills para um pack ou esvazie a pasta |
| `opencode.json` corrompido | O script valida antes de gravar; restaure o backup `opencode.json.bak` |
| `node` não reconhecido | Instale o Node; os scripts não têm dependências externas |
| Mudei o repo e a seleção não mudou | Os arquivos do repo são a fonte; rode `.\use-skills.cmd sync` e abra nova sessão |
| Outro agente meu sumiu | O `use-skills` só apaga arquivos marcados com `kore-skills:agent`; agentes com outros nomes não são tocados |

## Git e publicação

```powershell
cd ~/kore-skills
git status
git add -A
git commit -m "descricao da mudanca"
git push
```

- `origin` → https://github.com/hexgrav/SKT (público; é o destino padrão do `git push`).
- `kore-skills` → https://github.com/hexgrav/kore-skills (cópia privada anterior).
- A autenticação usa a credencial do GitHub guardada no Gerenciador de Credenciais do Windows (GCM) — nenhum token mora no repositório.

Histórico de versões: [CHANGELOG.md](../CHANGELOG.md).

## Licença e direitos

- **Licença:** MIT — ver [LICENSE](../LICENSE). Copyright (c) 2026 Lucas Martins (hexgrav).
- **Uso:** pode usar, copiar, modificar e distribuir mantendo o aviso de copyright e a licença.
- **Sem garantia:** conteúdo fornecido "AS IS", sem garantias.
- **Não é aconselhamento profissional:** skills de jurídico, finanças, saúde, compliance, segurança etc. são apoio/procedimento e **não substituem** profissional habilitado.
- **Personas fictícias:** as personas são fictícias.
- **Marcas de terceiros:** nomes como OpenCode, AWS, GCP, Azure, Kafka, GitHub etc. pertencem aos seus donos; sem afiliação.
- **Privacidade:** nunca coloque credenciais ou dados sensíveis em skills/packs.

Para detalhes completos, veja a seção "Licença e direitos" no [README](../README.md).
