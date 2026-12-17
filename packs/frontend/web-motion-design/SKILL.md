---
name: "Movimento e Animação Web"
description: "Use ao adicionar animações e transições web com propósito, performance e respeito a prefers-reduced-motion."
---

# Movimento e Animação Web

## Fluxo
1. Defina o propósito de cada animação: transição, feedback ou foco
2. Use apenas transform e opacity, com durações de 150-300ms e easing adequado
3. Respeite prefers-reduced-motion desativando movimento
4. Evite animar propriedades que causam reflow
5. Teste em aparelhos lentos e meça FPS

## Checklist
- [ ] Toda animação tem função declarada
- [ ] prefers-reduced-motion respeitado
- [ ] Sem jank perceptível

## Cuidados
- Animações decorativas em excesso competem com a tarefa e pioram acessibilidade.
