---
name: Multi-tenant no Banco
description: Use ao modelar multi-tenancy: schema por tenant, coluna ou banco.
---

# Multi-tenant no Banco

## Quando usar
Use quando a tarefa envolver multi-tenant no banco no contexto de databases.

## Passos
1. Escolha modelo (shared, schema, isolated).
2. Garanta isolamento (RLS, filtros, chaves).
3. Planeje noisy neighbor e limites.
4. Defina backup/restore por tenant.
5. Teste vazamento entre tenants.

## Entregável
Modelo multi-tenant com isolamento e operação.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
