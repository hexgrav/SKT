---
name: "Arquitetura CSS"
description: "Use ao organizar CSS em escala: camadas, convenções de nome, escopo e utilitários."
---

# Arquitetura CSS

## Fluxo
1. Defina camadas (reset, tokens, base, layouts, componentes, utilitários)
2. Escolha convenção de nome e escopo (BEM, CSS Modules, utility-first)
3. Delimite responsabilidade: global só para base e layout
4. Padronize breakpoints, z-index e ordem de imports
5. Verifique CSS morto e especificidade

## Checklist
- [ ] Sem estilos globais vazando para componentes
- [ ] Ordem de camadas documentada
- [ ] Sem !important e z-index sem escala

## Cuidados
- Misturar utility-first e CSS de componente sem regra clara gera conflito de especificidade.
