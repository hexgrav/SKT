---
name: "Checklist de Regressão"
description: "Use antes de releases para regressão manual: fluxos críticos, matriz e priorização."
---

# Checklist de Regressão

## Fluxo
1. Liste fluxos críticos e caminhos de dinheiro ou dados
2. Monte matriz por área afetada pela mudança e por navegador
3. Priorize smoke test rápido antes do checklist completo
4. Registre passos, dados de entrada e resultado esperado
5. Anote evidências e defeitos encontrados com severidade

## Checklist
- [ ] Smoke test de 15 minutos executável pela descrição
- [ ] Áreas tocadas pela mudança cobertas
- [ ] Evidências anexadas

## Cuidados
- Regressão completa antes de cada hotfix é inviável; mantenha o smoke test enxuto.
