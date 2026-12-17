---
name: "Suíte de Testes de API"
description: "Use ao criar testes de API: casos felizes e de erro, contrato, auth e automação."
---

# Suíte de Testes de API

## Fluxo
1. Liste endpoints e regras de negócio por recurso e método
2. Cubra caminho feliz, validação, autenticação, autorização e erros
3. Valide status, corpo conforme contrato e efeitos colaterais no banco
4. Use dados criados e removidos pela própria suíte
5. Automatize na CI com relatório legível

## Checklist
- [ ] Cada endpoint com casos positivos e negativos
- [ ] Autenticação e permissão testadas
- [ ] Testes isolados e reproduzíveis

## Cuidados
- Testar só o status 200 esconde regressões de contrato; valide o corpo e o efeito.
