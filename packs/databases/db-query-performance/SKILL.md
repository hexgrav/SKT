---
name: Performance de Query
description: Use ao otimizar SQL lento: plano, estatísticas, rewrite e paginação.
---

# Performance de Query

## Quando usar
Use quando a tarefa envolver performance de query no contexto de databases.

## Passos
1. Reproduza e meça tempo/rows.
2. Leia EXPLAIN (scan, join, sort).
3. Atualize estatísticas e confira índices.
4. Reescreva query (sargable, paginação, evitar N+1).
5. Valide resultado idêntico.

## Entregável
Query otimizada com plano antes/depois.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
