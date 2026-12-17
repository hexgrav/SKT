---
name: Migration Segura de Banco
description: Use ao executar migrations grandes sem downtime: expand/contract e rollback.
---

# Migration Segura de Banco

## Quando usar
Use quando a tarefa envolver migration segura de banco no contexto de databases.

## Passos
1. Classifique mudança (compatível/quebrável).
2. Use expand/contract para mudanças quebráveis.
3. Rode migration em lotes com limite.
4. Meça lock e tempo; tenha rollback.
5. Remova código/coluna antiga só após janela.

## Entregável
Plano de migration com passos, lock, rollback e verificação.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
