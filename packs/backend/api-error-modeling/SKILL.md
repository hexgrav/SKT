---
name: "Modelo de Erros de API"
description: "Use ao padronizar erros de API: códigos, formato, mensagens, correlação e documentação."
---

# Modelo de Erros de API

## Fluxo
1. Defina envelope único (type, title, status, detail, instance, code)
2. Escolha códigos estáveis independentes da mensagem
3. Mapeie exceções internas para respostas sem vazar stack
4. Inclua request-id e erros de validação por campo
5. Documente cada código e mensagem

## Checklist
- [ ] Todos os erros seguem o mesmo formato
- [ ] Nenhum stack trace exposto
- [ ] Erros de validação indicam campos

## Cuidados
- Mudar mensagem já quebra cliente; trate o código como contrato.
