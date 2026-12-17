---
name: Deduplicação de Dados
description: Use ao remover duplicatas em ingestão batch/stream.
---

# Deduplicação de Dados

## Quando usar
Use quando a tarefa envolver deduplicação de dados.

## Passos
1. Defina chave natural e janela de dedupe.
2. Use idempotent merge/upsert.
3. Registre métricas de duplicidade.
4. Reprocesse backlog com segurança.
5. Valide contagens.

## Entregável
Estratégia de dedupe com verificação.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
