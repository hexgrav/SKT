# kore-skills

Biblioteca pessoal de skills do OpenCode — **361 skills em 20 packs**, versionada em Git.
Cada pack é uma pasta em `packs/`; cada skill é um `SKILL.md` com frontmatter (`name` + `description`). Apenas os packs referenciados na chave `skills` do `opencode.json` são carregados na sessão — assim você escolhe o que entra no contexto.

> As personas são fictícias e as skills não substituem profissionais especializados (advogado, médico, contador etc.).

## Estrutura

```
kore-skills/
  packs/<pack>/<skill-id>/SKILL.md
  profiles/<perfil>.txt          # listas de packs (um por linha, # comenta)
  packs.json                     # título e descrição de cada pack
  CATALOG.md                     # índice de todas as skills com descrição
  scripts/use-skills.mjs         # seleciona packs e edita o opencode.json
  scripts/build-catalog.mjs      # regenera o CATALOG.md
  use-skills.cmd                 # atalho para Windows
```

O OpenCode continua lendo `~/.config/opencode/skills`, mas ela foi esvaziada: todas as skills moram aqui e entram pela chave `skills` de `~/.config/opencode/opencode.json` (caminhos `~/kore-skills/packs/<pack>`, uma fonte local oficial do OpenCode).

## Escolher o que carregar

No terminal, dentro desta pasta:

| Comando | O que faz |
|---|---|
| `.\use-skills.cmd list` | Lista os packs, quantas skills cada um tem e quais estão ativos |
| `.\use-skills.cmd status` | Mostra a seleção atual e avisa se há skills na pasta padrão |
| `.\use-skills.cmd profile dev` | Aplica um perfil (substitui a seleção) |
| `.\use-skills.cmd use core frontend personas` | Seleciona exatamente esses packs |
| `.\use-skills.cmd add business` | Adiciona um pack à seleção atual |
| `.\use-skills.cmd remove business` | Remove um pack da seleção |
| `.\use-skills.cmd on` | Liga todos os packs (= perfil `full`) |
| `.\use-skills.cmd off` | Desliga todas as skills |

O script faz backup do `opencode.json` em `opencode.json.bak`, preserva o restante da configuração e altera só a chave `skills`. Precisa de Node (já instalado). **Abra uma nova sessão do OpenCode** depois de mudar — a lista de skills é lida ao iniciar.

### Perfis prontos

| Perfil | Packs | Skills |
|---|---|---|
| `full` | todos os 20 packs | 361 |
| `core` | só as 26 skills originais | 26 |
| `dev` | core, frontend, backend, devops, testing, security, ai, dev-misc, data-analytics, architecture-code, mobile-cli | 221 |
| `personas` | core + personas e conselho | 59 |
| `negocios` | core, product, business, research, docs, design, career, automation | 131 |

Crie um perfil novo com um arquivo `profiles/nome.txt` listando os packs (um por linha).

## Por projeto

Em qualquer projeto, crie/edite o `opencode.json` (ou `opencode.jsonc`) na raiz do projeto e acrescente packs ao que já vem do global — as listas de todos os configs são somadas, não substituídas:

```json
{
  "skills": ["~/kore-skills/packs/backend", "~/kore-skills/packs/data-analytics"]
}
```

Sugestão: deixe o global enxuto (ex.: `core` ou `off`) e some por projeto os packs úteis.

## Packs

| Pack | Título | Skills |
|---|---|---|
| `core` | Essenciais (originais) | 26 |
| `frontend` | Frontend & UI | 29 |
| `backend` | Backend & Dados | 32 |
| `devops` | DevOps & Infra | 24 |
| `testing` | Testes & QA | 15 |
| `security` | Segurança & Privacidade | 14 |
| `ai` | IA & LLMs | 19 |
| `product` | Produto & Projetos | 22 |
| `docs` | Documentação & Escrita | 19 |
| `design` | Design & UX | 14 |
| `mobile-cli` | Mobile, Desktop & CLI | 12 |
| `automation` | Automação & Rotinas | 16 |
| `business` | Negócios & Operações | 14 |
| `research` | Pesquisa & Análise | 10 |
| `career` | Carreira & Produtividade | 10 |
| `dev-misc` | Utilidades de Dev | 18 |
| `data-analytics` | Dados & Analytics | 18 |
| `architecture-code` | Arquitetura & Craft | 14 |
| `personas` | Personas & Conselho | 33 |
| `menocare` | Menocare | 2 |

Veja todas as skills com descrição em [CATALOG.md](CATALOG.md).

## Adicionar ou editar skills

- Edite `packs/<pack>/<id>/SKILL.md` direto no repo — o OpenCode lê o mesmo arquivo.
- Skill nova: crie a pasta em `packs/<pack>/` com um `SKILL.md` (frontmatter com `name` e `description`). Se criar um pack novo, registre em `packs.json` e acrescente o nome no `profiles/full.txt`.
- Depois de mudanças, rode `node scripts/build-catalog.mjs` para atualizar o `CATALOG.md`.

## Git

```powershell
cd ~/kore-skills
git status
git add -A
git commit -m "descricao da mudanca"
git push
```
