---
name: Connection Pooling
description: Use ao dimensionar pool de conexões e evitar exaustão.
---

# Connection Pooling

## Quando usar
Use quando a tarefa envolver connection pooling no contexto de databases.

## Passos
1. Meça conexões ativas/idle e waits.
2. Dimensione pool por workload/limite do banco.
3. Configure timeout, lifetime e validação.
4. Use PgBouncer/proxy quando necessário.
5. Monitore saturação.

## Entregável
Config de pool com limites e métricas.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
