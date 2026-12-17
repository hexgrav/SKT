---
name: "Estratégia de Índices"
description: "Use ao decidir índices: seletividade, índices compostos, cobertura, custo de escrita e manutenção."
---

# Estratégia de Índices

## Fluxo
1. Identifique queries do topo do slow log e seus predicados
2. Compare seletividade e ordem das colunas em índices compostos
3. Considere índices de cobertura e parciais quando fizer sentido
4. Remova índices duplicados e não usados
5. Monitore custo de escrita e bloat após mudanças

## Checklist
- [ ] Cada índice novo justificado por query real
- [ ] Nenhum índice duplicado ou órfão
- [ ] Impacto em escrita avaliado

## Cuidados
- Índice em coluna de baixa cardinalidade raramente ajuda; olhe a seletividade.
