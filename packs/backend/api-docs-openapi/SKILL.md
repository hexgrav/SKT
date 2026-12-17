---
name: "Docs de API com OpenAPI"
description: "Use ao documentar APIs com OpenAPI: especificação, exemplos, erros e geração de clientes."
---

# Docs de API com OpenAPI

## Fluxo
1. Escreva a especificação OpenAPI como fonte de verdade ou gere do código
2. Descreva cada endpoint com parâmetros, exemplos e erros
3. Inclua autenticação, rate limit e códigos de resposta
4. Valide a especificação no CI e gere docs e clientes
5. Versione a spec junto com a API

## Checklist
- [ ] Spec válida e sincronizada com a implementação
- [ ] Exemplos executáveis ou testáveis
- [ ] Erros documentados

## Cuidados
- Docs manuais desatualizam; mantenha spec e testes de contrato amarrados.
