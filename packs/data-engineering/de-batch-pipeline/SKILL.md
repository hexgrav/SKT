---
name: Pipeline Batch
description: Use ao desenhar pipeline batch: ingestão, transformação, carga e schedule.
---

# Pipeline Batch

## Quando usar
Use para pipelines periódicos (diário/hora) com volume previsível.

## Passos
1. Defina fonte, destino, SLA e janela.
2. Modele camadas (raw/staged/curated).
3. Implemente transformações idempotentes.
4. Orquestre com dependências e retries.
5. Monitore frescor, volume e falhas.

## Entregável
DAG/pipeline com SLA, idempotência e alertas.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
