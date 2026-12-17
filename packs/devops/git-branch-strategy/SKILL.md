---
name: "Estratégia de Branches"
description: "Use ao definir estratégia de branches: trunk-based, release branches, merges e proteção."
---

# Estratégia de Branches

## Fluxo
1. Escolha o modelo conforme tamanho do time e cadência de releases
2. Defina vida curta para branches de feature e merges frequentes
3. Configure proteção da branch principal (reviews, CI, sem force push)
4. Decida política de merge (squash, rebase) e limpeza de branches
5. Documente o fluxo de hotfix e release

## Checklist
- [ ] Política escrita com exemplos
- [ ] Branch principal sempre verde e protegida
- [ ] Hotfix com caminho claro

## Cuidados
- Branches de vida longa geram conflitos gigantes; integre pelo menos diariamente.
