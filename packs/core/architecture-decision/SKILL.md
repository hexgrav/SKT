---
name: architecture-decision
description: Documenta decisões técnicas e tradeoffs. Use para escolhas de arquitetura, tecnologia, padrões, migrações ou decisões com impacto de longo prazo.
---

# Architecture Decision

## Quando usar
- Decisão difícil de reverter ou com impacto amplo.
- Múltiplas opções com tradeoffs relevantes.
- Mudança de padrão, infraestrutura, modelo de dados ou integração.

## Formato (ADR leve)
1. **Contexto**: problema, restrições, forças em jogo.
2. **Decisão**: o que foi escolhido.
3. **Alternativas**: opções consideradas e por que não foram escolhidas.
4. **Consequências**: benefícios, custos, riscos, dívidas.
5. **Plano**: migração, rollout, métricas de sucesso, revisitação.

## Boas práticas
- Baseie-se em requisitos reais, não preferência.
- Explicite tradeoffs (complexidade, custo, latência, operação, segurança).
- Prefira decisão reversível quando incerteza for alta.
- Registre assunções e o que invalidaria a decisão.
