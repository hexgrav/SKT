---
name: "Paginação e Filtros de API"
description: "Use ao padronizar listas de API: offset versus cursor, filtros, ordenação e limites."
---

# Paginação e Filtros de API

## Fluxo
1. Escolha cursor para listas grandes e offset para coleções pequenas e ordenadas
2. Padronize parâmetros (limit, cursor, sort, filter)
3. Defina ordenação estável e limite máximo
4. Retorne links/cursores para próxima página
5. Trate itens novos e deletados durante a navegação

## Checklist
- [ ] Ordem estável com critério de desempate único
- [ ] Cursor opaco e inválido tratado
- [ ] Limite máximo aplicado

## Cuidados
- OFFSET grande degrada e duplica itens sob escrita; prefira cursor em volume.
