---
name: Evolução de Schema
description: Use ao evoluir schemas sem quebrar consumidores.
---

# Evolução de Schema

## Quando usar
Use quando a tarefa envolver evolução de schema.

## Passos
1. Classifique mudança (compatível/quebrável).
2. Aplique regras de compatibilidade.
3. Versione e comunique.
4. Faça migração dual-read/write quando preciso.
5. Descomissione versão antiga.

## Entregável
Plano de evolução com compatibilidade.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
