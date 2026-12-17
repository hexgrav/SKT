---
name: Modelagem Lakehouse
description: Use ao modelar bronze/silver/gold com formato e particionamento.
---

# Modelagem Lakehouse

## Quando usar
Use quando a tarefa envolver modelagem lakehouse.

## Passos
1. Defina camadas e contratos entre elas.
2. Escolha formato (Parquet/Iceberg/Delta).
3. Particione por data/chave de consulta.
4. Defina dedupe, merge e SCD quando necessário.
5. Documente catálogo e donos.

## Entregável
Modelo lakehouse com camadas e convenções.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
