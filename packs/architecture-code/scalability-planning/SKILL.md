---
name: "Planejamento de Escala"
description: "Use ao planejar escala: gargalos, carga, particionamento, réplicas e custo."
---

# Planejamento de Escala

## Fluxo
1. Defina métricas e alvo de carga com base em dados de uso
2. Identifique o gargalo: CPU, banco, I/O, fila, dependência externa
3. Escolha estratégia: cache, réplicas de leitura, particionamento, filas
4. Estime custo e complexidade de operação da nova capacidade
5. Teste com carga realista e monitore antes de precisar

## Checklist
- [ ] Gargalo medido e confirmado
- [ ] Estratégia com custo estimado
- [ ] Teste de carga posterior à mudança

## Cuidados
- Escale o que o dado mostra; otimizar o componente errado desperdiça esforço.
