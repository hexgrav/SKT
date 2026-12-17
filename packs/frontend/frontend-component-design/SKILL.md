---
name: "Design de Componente"
description: "Use ao criar ou revisar componentes de UI reutilizáveis: API de props, variantes, estados e composição."
---

# Design de Componente

## Fluxo
1. Defina a API do componente antes do visual (props, slots, eventos)
2. Escreva variantes e estados (default, hover, foco, disabled, loading, erro)
3. Cuide de acessibilidade: papel ARIA, teclado, foco e rótulos
4. Componha em vez de duplicar (children, composição, compound components)
5. Documente exemplos de uso e limites em um arquivo de exemplo

## Checklist
- [ ] Todas as variantes e estados cobertos
- [ ] Navegação por teclado e foco visível
- [ ] Sem props booleanas demais nem estilos hardcoded

## Cuidados
- API de props vira dívida: prefira variantes nomeadas e composição a adicionar flags.
