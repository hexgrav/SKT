---
name: "Modelagem de Dados para Análise"
description: "Use ao modelar dados para análise: fatos, dimensões, grão, histórico e documentação."
---

# Modelagem de Dados para Análise

## Fluxo
1. Defina o grão de cada tabela fato com clareza
2. Identifique dimensões e chaves e trate mudanças históricas (SCD)
3. Escolha esquema estrela ou constelação para facilitar consulta
4. Documente colunas, métricas e relacionamentos
5. Normalize o necessário e denormalize para desempenho com critério

## Checklist
- [ ] Grão documentado e consistente em cada fato
- [ ] Dimensões com histórico quando necessário
- [ ] Modelo documentado

## Cuidados
- Duas fatos com grãos diferentes juntos sem cuidado duplicam métricas; respeite o grão.
