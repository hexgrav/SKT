---
name: "Idempotência"
description: "Use ao tornar operações repetíveis seguras: chaves de idempotência, deduplicação e retries."
---

# Idempotência

## Fluxo
1. Identifique operações que não podem duplicar (pagamento, e-mail, criação)
2. Exija chave de idempotência do cliente ou gere determinística
3. Persista o resultado por chave com TTL e devolva a mesma resposta
4. Trate corrida concorrente com lock ou unique constraint
5. Expire chaves com janela coerente com retries

## Checklist
- [ ] Mesma chave retorna mesma resposta sem repetir efeito
- [ ] Corrida concorrente tratada
- [ ] TTL de chaves documentado

## Cuidados
- Só checar a chave antes de executar tem corrida; gravar e checar no banco em transação.
