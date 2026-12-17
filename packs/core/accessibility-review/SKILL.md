---
name: accessibility-review
description: Revisa acessibilidade de interfaces e conteúdo. Use em UI web, componentes, formulários, navegação por teclado e auditorias a11y.
---

# Accessibility Review

## Objetivo
Garantir que a interface seja utilizável por pessoas com diferentes capacidades e tecnologias assistivas.

## Checklist
- **Semântica**: HTML correto, landmarks, headings em ordem, labels associados.
- **Teclado**: foco visível, ordem lógica, sem armadilhas, atalhos não conflitantes.
- **Leitores de tela**: nomes acessíveis, `aria-*` só quando necessário, estados anunciados.
- **Contraste/visual**: contraste suficiente, não depender só de cor, zoom/reflow.
- **Formulários**: labels, instruções, erros claros, validação acessível.
- **Mídia/dinâmica**: alt text, legendas quando aplicável, motion reduzido, live regions com cuidado.

## Método
- Comece por fluxo de teclado e estrutura semântica.
- Use ferramentas automáticas como sinal, não como prova.
- Teste com cenários reais: teclado, zoom, leitor de tela quando possível.
- Reporte impacto no usuário e correção concreta.
