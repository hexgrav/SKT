---
name: "Otimização de Queries SQL"
description: "Use ao diagnosticar queries lentas: plano de execução, índices, joins e volume de dados."
---

# Otimização de Queries SQL

## Fluxo
1. Reproduza a lentidão e meça com EXPLAIN ANALYZE
2. Leia o plano: varreduras sequenciais, estimativas e loops
3. Ajuste predicados, índices e ordem de joins
4. Reduza colunas e linhas trazidas (projeção, paginação)
5. Compare tempo antes e depois e registre o ganho

## Checklist
- [ ] Plano sem seq scan onde há índice adequado
- [ ] Query medida antes e depois
- [ ] Sem SELECT * em tabelas largas

## Cuidados
- Criar índice para tudo desacelera escrita; otimize a query antes de indexar.
