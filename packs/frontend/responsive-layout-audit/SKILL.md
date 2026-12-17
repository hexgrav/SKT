---
name: "Auditoria Responsiva"
description: "Use ao revisar responsividade: breakpoints, overflow, toque, tabelas e imagens em telas pequenas e grandes."
---

# Auditoria Responsiva

## Fluxo
1. Teste 360px, 768px, 1024px e 1440px em retrato e paisagem
2. Procure overflow horizontal, quebras de texto e alvos de toque menores que 44px
3. Verifique tabelas, modais, menus e imagens em telas pequenas
4. Compare breakpoints do CSS com pontos reais de quebra
5. Anote cada achado com viewport e captura

## Checklist
- [ ] Sem scroll horizontal em 360px
- [ ] Alvos de toque com pelo menos 44px
- [ ] Tabelas e modais utilizáveis no mobile

## Cuidados
- Não confie só no DevTools: teste em aparelho real ou emulação com texto ampliado.
