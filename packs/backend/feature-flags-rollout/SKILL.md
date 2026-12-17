---
name: "Feature Flags e Rollout"
description: "Use ao promover entregas graduais: flags, coortes, kill switch, métricas e limpeza."
---

# Feature Flags e Rollout

## Fluxo
1. Defina flag com dono, propósito e data de expiração
2. Escolha tipo (release, experimento, permissão, kill switch)
3. Implemente avaliação no servidor com fallback seguro
4. Libere por coorte crescente e compare métricas
5. Remova flags antigas com dívida mapeada

## Checklist
- [ ] Cada flag tem dono e prazo de limpeza
- [ ] Desligar a flag restaura o comportamento anterior
- [ ] Métricas por coorte disponíveis

## Cuidados
- Flags esquecidas viram código morto e combinações impossíveis de testar.
