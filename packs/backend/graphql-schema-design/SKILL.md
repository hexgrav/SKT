---
name: "Schema GraphQL"
description: "Use ao modelar schema GraphQL: tipos, nulabilidade, conexões, problema N+1 e evolução."
---

# Schema GraphQL

## Fluxo
1. Modele tipos pelo domínio e use nulabilidade com intenção
2. Use connections (cursor) para listas e entradas específicas
3. Evite N+1 com dataloaders por request
4. Defina limites de complexidade e profundidade de queries
5. Planeje evolução sem breaking change (depreciação)

## Checklist
- [ ] Nenhum N+1 em consultas comuns
- [ ] Limites de profundidade e custo ativos
- [ ] Depreciações documentadas

## Cuidados
- Permitir queries arbitrárias sem limite de custo expõe o servidor a abuso.
