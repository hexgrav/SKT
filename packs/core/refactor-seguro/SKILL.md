---
name: refactor-seguro
description: Refatora código com segurança e sem mudar comportamento. Use para melhorar legibilidade, reduzir duplicação, simplificar design ou preparar mudanças maiores.
---

# Refactor Seguro

## Regra
Refatoração muda estrutura, não comportamento observável.

## Fluxo
1. **Definir alvo**: o que melhora (clareza, duplicação, acoplamento, complexidade).
2. **Proteger comportamento**: identifique testes existentes; adicione testes de caracterização se faltar cobertura.
3. **Passos pequenos**: mudanças mecânicas e verificáveis; rode testes a cada passo.
4. **Separar commits/lotes**: refactor separado de feature/bugfix quando possível.
5. **Revisar risco**: APIs públicas, serialização, performance, concorrência, side effects.

## Sinais de alerta
- Refatoração grande sem testes.
- Mudança de comportamento "aproveitando" o refactor.
- Renomeações amplas misturadas com lógica nova.

## Saída
- O que foi refatorado e por quê.
- Garantias de comportamento (testes executados).
- Riscos/remanescentes.
