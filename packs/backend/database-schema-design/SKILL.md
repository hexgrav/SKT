---
name: "Modelagem de Schema de Banco"
description: "Use ao modelar schema relacional: entidades, chaves, relacionamentos, constraints e evolução."
---

# Modelagem de Schema de Banco

## Fluxo
1. Liste entidades, atributos e relacionamentos com cardinalidades
2. Escolha chaves primárias (naturais ou surrogate) e regras de unicidade
3. Normalize até 3FN e desnormalize só com motivo medido
4. Use constraints, NOT NULL e tipos corretos no banco
5. Planeje migrações com campos opcionais primeiro e backfill

## Checklist
- [ ] Integridade garantida por constraints
- [ ] Relacionamentos com índices nas FKs
- [ ] Migração reversível ou plano de rollback

## Cuidados
- Deixar integridade só na aplicação envenena os dados; use o banco como guardião.
