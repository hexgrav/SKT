---
name: Ingestão CDC
description: Use ao capturar mudanças de banco (CDC) para lake/warehouse.
---

# Ingestão CDC

## Quando usar
Use quando a tarefa envolver ingestão cdc.

## Passos
1. Escolha ferramenta CDC (Debezium/DMS/etc.).
2. Defina tabelas, snapshot inicial e continuidade.
3. Modele eventos de upsert/delete.
4. Trate schema evolution e replays.
5. Valide consistência origem-destino.

## Entregável
Pipeline CDC com snapshot, stream e validação.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
