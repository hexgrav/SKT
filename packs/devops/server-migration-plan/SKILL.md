---
name: "Plano de Migração de Servidor"
description: "Use ao planejar migração de servidor ou serviço: inventário, janela, cutover, rollback e validação."
---

# Plano de Migração de Servidor

## Fluxo
1. Inventarie o que roda, dependências, dados, DNS e acessos
2. Defina estratégia: big bang ou paralelo com cutover gradual
3. Prepare o destino com paridade e teste de carga quando possível
4. Escreva o cutover passo a passo com janela e responsáveis
5. Defina rollback com critério objetivo e valide após a migração

## Checklist
- [ ] Inventário completo e responsáveis definidos
- [ ] Critério de rollback objetivo
- [ ] Validação pós-migração com checklist

## Cuidados
- Subestimar DNS/TTL e dependências externas é o que mais atrasa migrações; teste tudo em homologação.
