---
name: "Carregamento e Skeletons"
description: "Use ao projetar carregamento e skeletons: evitar layout shift, feedback e tempo percebido."
---

# Carregamento e Skeletons

## Fluxo
1. Escolha entre skeleton, spinner ou atualização otimista conforme duração esperada
2. Espelhe o layout real no skeleton para evitar layout shift
3. Use transições suaves e evite animações longas
4. Atrase o indicador o suficiente para não piscar em respostas rápidas
5. Garanta acessibilidade (aria-busy) e estado de erro após o carregamento

## Checklist
- [ ] Sem salto de layout ao trocar skeleton pelo conteúdo
- [ ] Indicador não pisca em cargas rápidas
- [ ] aria-busy presente

## Cuidados
- Skeleton que não parece com o conteúdo final causa percepção de lentidão e instabilidade.
