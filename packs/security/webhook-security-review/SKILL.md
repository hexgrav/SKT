---
name: "Segurança de Webhooks Recebidos"
description: "Use ao revisar segurança de webhooks recebidos: validação de assinatura, replay, IP e segredo."
---

# Segurança de Webhooks Recebidos

## Fluxo
1. Verifique HMAC sobre corpo bruto com segredo por parceiro
2. Valide timestamp e rejeite replay com janela curta e idempotência
3. Não confie em IP de origem como única defesa
4. Garanta resposta rápida e processamento assíncrono
5. Verifique HTTPS, rotação de segredo e logs sem dados sensíveis

## Checklist
- [ ] Assinatura verificada antes do parsing
- [ ] Replay rejeitado por timestamp e id
- [ ] Segredo específico por parceiro

## Cuidados
- Comparar segredos ou assinaturas sem tempo constante abre brecha; use comparação segura.
