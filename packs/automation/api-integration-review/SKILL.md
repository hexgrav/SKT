---
name: "Revisão de Integração com API"
description: "Use ao revisar integração com API de terceiros: autenticação, limites, erros, webhooks e contrato."
---

# Revisão de Integração com API

## Fluxo
1. Leia a documentação oficial e identifique versão e política de depreciação
2. Verifique autenticação, escopo e armazenamento seguro de credenciais
3. Trate limite de taxa, retries com backoff e idempotência
4. Cubra erros: timeout, 4xx, 5xx e mudança de payload
5. Trate webhooks com verificação de assinatura e observabilidade

## Checklist
- [ ] Credenciais seguras e com menor escopo
- [ ] Retry e limite tratados
- [ ] Erros e falhas de webhook monitorados

## Cuidados
- Confie no contrato documentado mas valide o payload; APIs de terceiros mudam sem aviso.
