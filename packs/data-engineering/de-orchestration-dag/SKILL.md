---
name: Orquestração de DAG
description: Use ao orquestrar dependências, retries, SLAs e backfill.
---

# Orquestração de DAG

## Quando usar
Use quando a tarefa envolver orquestração de dag.

## Passos
1. Modele tarefas e dependências.
2. Defina retries, timeout e alertas.
3. Parametrize datas para backfill.
4. Evite side effects não idempotentes.
5. Documente operação e rerun.

## Entregável
DAG com retries, SLA e backfill seguro.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
