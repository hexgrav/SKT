---
name: requirements-clarity
description: Clarifica requisitos ambíguos antes de implementar. Use quando o pedido tiver lacunas, tradeoffs, escopo incerto ou risco de retrabalho.
---

# Requirements Clarity

## Quando usar
- Pedido vago, incompleto ou com múltiplas interpretações.
- Mudança com impacto em UX, dados, API, segurança ou operação.
- Usuário pede "melhorar" sem critério de sucesso.

## Processo
1. **Entender objetivo**: qual problema real será resolvido?
2. **Identificar lacunas**: entradas, saídas, casos de erro, limites, compatibilidade, permissões, performance, rollout.
3. **Fazer perguntas mínimas**: só as que destravam decisões; ofereça defaults sensatos.
4. **Definir critérios de aceite**: comportamento esperado, casos principais e edge cases.
5. **Confirmar escopo**: dentro/fora, riscos, tradeoffs e plano.

## Heurísticas
- Prefira perguntas concretas com opções.
- Não bloqueie por detalhes triviais; assuma defaults seguros e declare.
- Transforme requisitos em testes/validações quando possível.
- Para mudanças grandes, proponha fatias incrementais.

## Saída esperada
- Resumo do entendimento.
- Assunções/defaults.
- Perguntas pendentes (se houver).
- Critérios de aceite.
- Próximo passo de implementação.
