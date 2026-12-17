---
name: Pipeline de Streaming
description: Use ao projetar ingestão em streaming: eventos, latência, estado e exactly-once.
---

# Pipeline de Streaming

## Quando usar
Use quando dados precisam chegar em segundos/minutos.

## Passos
1. Defina fonte, formato e chave de partição.
2. Escolha engine (Kafka/Flink/Spark/Kinesis).
3. Trate late/out-of-order e watermark.
4. Garanta idempotência/checkpoint.
5. Monitore lag e throughput.

## Entregável
Pipeline streaming com garantias e operação.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
