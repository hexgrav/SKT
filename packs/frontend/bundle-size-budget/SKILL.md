---
name: "Orçamento de Bundle"
description: "Use para medir e reduzir bundle JS/CSS: orçamento, análise e code splitting."
---

# Orçamento de Bundle

## Fluxo
1. Meça o bundle atual com analisador (treemap)
2. Defina orçamento inicial por rota e por aplicação
3. Encontre os maiores contribuidores e substitua ou remova dependências pesadas
4. Aplique code splitting por rota e importação dinâmica
5. Acompanhe o tamanho em CI e falhe quando estourar o orçamento

## Checklist
- [ ] Orçamento definido e monitorado em CI
- [ ] Maiores ofensores identificados
- [ ] Nenhuma dependência apenas por uma função pequena

## Cuidados
- Importar biblioteca inteira por conveniência (lodash, ícones, painéis) é o erro mais comum.
