---
name: "Docs de Componentes no Storybook"
description: "Use ao documentar componentes em Storybook: stories, variantes, estados e exemplos de uso."
---

# Docs de Componentes no Storybook

## Fluxo
1. Crie story por variante e estado relevante do componente
2. Use args e controls para tornar as stories interativas
3. Documente uso, props, acessibilidade e limitações na story
4. Adicione stories de estados vazios, loading e erro
5. Automatize build e publicação do Storybook

## Checklist
- [ ] Todas as variantes documentadas
- [ ] Exemplos de código copiáveis
- [ ] Build do Storybook no CI

## Cuidados
- Stories que duplicam mock de dados viram manutenção dupla; use factories compartilhadas.
