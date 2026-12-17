---
name: data-migration-safe
description: Planeja e executa migrações de dados/schema com segurança. Use para migrations, backfills, mudanças incompatíveis, rollout e rollback.
---

# Data Migration Safe

## Princípios
- Backward compatibility durante rollout.
- Mudanças pequenas, observáveis e reversíveis quando possível.

## Fluxo seguro
1. **Classificar mudança**: aditiva, compatível, breaking, backfill, lock-heavy.
2. **Planejar rollout**: expand/contract quando necessário (adicionar, dual-write/read, migrar, remover).
3. **Validar dados**: volume, nulls, duplicatas, constraints, tempo estimado.
4. **Executar com segurança**: batching, throttling, idempotência, checkpoints.
5. **Verificar**: contagens, invariantes, queries de validação, métricas.
6. **Rollback/plano B**: definir gatilho e procedimento.

## Riscos comuns
- Locks longos em tabelas grandes.
- Backfill sem idempotência.
- Deploy de código incompatível com schema antigo/novo.
- Perda de dados por default/transformação incorreta.
