---
name: testing-strategy
description: Define estratégia de testes eficaz. Use ao decidir o que testar, escolher níveis de teste, melhorar cobertura útil ou desenhar suítes confiáveis.
---

# Testing Strategy

## Objetivo
Maximizar confiança com custo sustentável. Cobertura útil > cobertura numérica.

## Pirâmide prática
- **Unit**: lógica pura, rápida, determinística.
- **Integration**: contratos entre módulos, DB, APIs, filas.
- **E2E**: fluxos críticos de usuário/negócio, poucos e estáveis.

## Checklist
- Teste comportamento e contratos, não detalhes de implementação frágeis.
- Cubra happy path, edge cases, erros e regressões.
- Torne testes determinísticos: controle tempo, seed, rede, estado.
- Use fixtures/factories claras; evite mocks excessivos.
- Defina sinais de qualidade: flakiness, tempo de suíte, valor do teste.

## Em mudanças
- Bug: teste de regressão primeiro.
- Feature: testes no nível mais baixo que dá confiança.
- Refactor: preserve comportamento com testes de caracterização se necessário.
