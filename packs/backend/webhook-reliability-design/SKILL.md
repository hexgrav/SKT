---
name: "Webhooks Confiáveis"
description: "Use ao construir webhooks: assinatura, retries com backoff, idempotência, ordenação e logs."
---

# Webhooks Confiáveis

## Fluxo
1. Assine cada payload com HMAC e envie timestamp para evitar replay
2. Configure retries com backoff exponencial e jitter
3. Exija idempotência no receptor com id do evento
4. Garanta ordenação por cliente ou disponibilize consulta de estado
5. Registre tentativas e exponha reenvio manual

## Checklist
- [ ] Assinatura validada no receptor
- [ ] Retry com backoff e DLQ
- [ ] Evento deduplicado por id

## Cuidados
- Entregar webhook sem retries e dar como garantido é receita para pedido perdido.
