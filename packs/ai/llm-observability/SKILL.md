---
name: "Observabilidade de LLM"
description: "Use ao observar aplicações com LLM: traces, tokens, custo, feedback e privacidade."
---

# Observabilidade de LLM

## Fluxo
1. Registre traces completos: prompt, resposta, tokens, latência e custo por chamada
2. Correlacione com o usuário e o fluxo da aplicação
3. Capture feedback explícito e taxa de rejeição
4. Nunca guarde PII nos traces sem mascarar e defina retenção
5. Crie alertas para queda de qualidade, erro e custo anormal

## Checklist
- [ ] Trilha completa por chamada com custo
- [ ] PII mascarada nos logs
- [ ] Alertas de erro e custo configurados

## Cuidados
- Observabilidade sem privacidade vira problema; mas sem traces você não sabe o que o modelo fez.
