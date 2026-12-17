---
name: "Tokens de Design"
description: "Use ao criar tokens de design (cor, espaço, tipografia, raio) e conectá-los a tema e componentes."
---

# Tokens de Design

## Fluxo
1. Inventarie cores, espaços, tipografia, raios, sombras e durações em uso
2. Crie tokens primitivos e semânticos (color.bg.surface, space.4)
3. Aponte tema e componentes só para tokens semânticos
4. Gere CSS vars e/ou config do framework a partir de uma fonte única
5. Valide contraste dos pares de cor e versione mudanças

## Checklist
- [ ] Componentes não usam valores mágicos
- [ ] Tema claro e escuro trocam só tokens
- [ ] Contraste WCAG validado

## Cuidados
- Token semântico demais ou de menos: mantenha camada primitiva e semântica enxutas.
