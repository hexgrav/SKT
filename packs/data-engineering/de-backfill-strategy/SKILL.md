---
name: Backfill de Dados
description: Use ao reprocessar histórico com segurança e controle de custo.
---

# Backfill de Dados

## Quando usar
Use quando a tarefa envolver backfill de dados.

## Passos
1. Defina janela e motivo.
2. Estime volume/custo/tempo.
3. Isole escrita (staging) e valide.
4. Execute em lotes com checkpoint.
5. Troque partições/ponteiros atomicamente.

## Entregável
Plano de backfill com validação e rollback.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
