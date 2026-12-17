---
name: "Transações e Consistência"
description: "Use ao lidar com transações e consistência: ACID, isolamento, saga, locks e retries."
---

# Transações e Consistência

## Fluxo
1. Liste operações que precisam ser atômicas e as invariantes protegidas
2. Escolha isolamento adequado e entenda anomalias (leitura suja, fantasma, lost update)
3. Para processo longo entre serviços, use saga com compensações
4. Minimize locks e transações longas
5. Defina retries e idempotência para falhas transitórias

## Checklist
- [ ] Invariantes protegidas por transação ou compensação
- [ ] Nenhuma transação longa segurando lock
- [ ] Retry idempotente testado

## Cuidados
- Envolver chamada HTTP externa em transação de banco segura lock por segundos; evite.
