---
name: Carga Incremental
description: Use ao carregar apenas deltas com watermark confiável.
---

# Carga Incremental

## Quando usar
Use quando a tarefa envolver carga incremental.

## Passos
1. Defina watermark (timestamp/id).
2. Trate clock skew e reprocessamento.
3. Use merge idempotente.
4. Valide lacunas e duplicatas.
5. Monitore atraso.

## Entregável
Carga incremental com watermark e validação.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
