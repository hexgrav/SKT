---
name: "Integração de Pagamentos"
description: "Use ao planejar integração de pagamentos: checkout, webhooks, idempotência, estornos e conciliação."
---

# Integração de Pagamentos

## Fluxo
1. Escolha fluxo (checkout hospedado ou embutido) e documente eventos
2. Trate webhooks como fonte de verdade com assinatura e idempotência
3. Grave estado local da cobrança e concilie com o gateway
4. Cubra falhas, estorno, chargeback e retentativa
5. Nunca logue dados de cartão e fique fora do escopo PCI

## Checklist
- [ ] Webhook validado e idempotente
- [ ] Pedido só muda de status após confirmação
- [ ] Conciliação diária implementada

## Cuidados
- Cumprir pedido só no retorno do cliente perde venda quando o navegador fecha; confie no webhook.
