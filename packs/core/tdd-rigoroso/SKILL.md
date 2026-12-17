---
name: tdd-rigoroso
description: Aplica TDD rigoroso com ciclo red-green-refactor. Use quando implementar funcionalidades, corrigir bugs ou alterar comportamento verificável.
---

# TDD Rigoroso

## Quando usar
- Nova funcionalidade com comportamento observável.
- Correção de bug (escreva teste que reproduz antes).
- Refatoração com contrato existente.

## Fluxo obrigatório
1. **Red**: escreva um teste pequeno que descreva o comportamento desejado. Execute e confirme que falha pelo motivo esperado.
2. **Green**: implemente o mínimo necessário para passar. Não antecipe requisitos.
3. **Refactor**: limpe código e testes mantendo tudo verde. Remova duplicação, melhore nomes, preserve comportamento.

## Regras
- Não escreva implementação antes de ver o teste falhar.
- Um comportamento por teste; nomes descrevem intenção.
- Prefira testes determinísticos: controle tempo, rede, aleatoriedade e IO.
- Ao corrigir bug, comece pelo teste de regressão.
- Rode o escopo menor relevante primeiro, depois suíte mais ampla.

## Checklist de saída
- [ ] Teste falhou antes da implementação.
- [ ] Implementação mínima passou.
- [ ] Refatoração sem mudança de comportamento.
- [ ] Comandos de teste executados e resultados reportados.
