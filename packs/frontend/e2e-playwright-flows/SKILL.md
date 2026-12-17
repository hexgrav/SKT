---
name: "E2E com Playwright"
description: "Use ao criar ou revisar testes E2E com Playwright: fluxos críticos, seletores estáveis, fixtures e flakes."
---

# E2E com Playwright

## Fluxo
1. Escolha só fluxos críticos de dinheiro, login e onboarding para E2E
2. Use seletores estáveis (getByRole, data-testid) e Page Objects leves
3. Prepare dados por API ou fixtures, não clicando pela UI
4. Rode com retries limitados e investigue flakes com trace
5. Isole cada teste com estado próprio e paralelize

## Checklist
- [ ] Fluxos críticos cobertos de ponta a ponta
- [ ] Nenhum seletor por classe CSS frágil
- [ ] Flake investigado com trace e não mascarado com mais retries

## Cuidados
- E2E para tudo deixa a suíte lenta e instável; cubra o caminho feliz e deixe detalhes para testes de componente.
