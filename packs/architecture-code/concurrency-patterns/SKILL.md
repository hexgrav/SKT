---
name: "Padrões de Concorrência"
description: "Use ao lidar com concorrência: races, locks, filas, backpressure e idempotência."
---

# Padrões de Concorrência

## Fluxo
1. Identifique recursos compartilhados e a condição de corrida
2. Prefira estado imutável e operações atômicas a locks
3. Escolha padrão: fila única, worker pool, lock distribuído ou compare-and-swap
4. Aplique backpressure e limites de concorrência
5. Teste com corrida e repita em loop para provar

## Checklist
- [ ] Corrida reproduzida e corrigida com prova em teste
- [ ] Sem lock segurando por I/O lento
- [ ] Backpressure presente

## Cuidados
- Lock sem timeout em falha trava o sistema; sempre tenha tempo limite.
