---
name: "Tooling de Monorepo"
description: "Use ao estruturar monorepo: workspace, tarefas afetadas, cache, dependências e releases."
---

# Tooling de Monorepo

## Fluxo
1. Escolha workspace e orquestrador de tarefas adequados ao tamanho
2. Configure execução e cache apenas do que mudou
3. Padronize dependências compartilhadas e evite versões divergentes
4. Defina donos por pacote e regras de importação entre pacotes
5. Automatize releases independentes ou sincronizadas

## Checklist
- [ ] Build e testes só do que mudou
- [ ] Dependências internas sem ciclos
- [ ] Owner definido por pacote

## Cuidados
- Monorepo sem isolamento de boundary vira um emaranhado de imports cruzados.
