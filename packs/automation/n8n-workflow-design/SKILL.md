---
name: "Fluxos n8n no Kore"
description: "Use ao desenhar fluxos n8n aqui no Kore: gatilho, nós, tratamento de erro, dados e teste."
---

# Fluxos n8n no Kore

## Fluxo
1. Defina o gatilho e o resultado esperado do fluxo
2. Liste os nós em ordem com entrada e saída de dados de cada um
3. No Kore, use dots_workflow para listar, criar, editar e executar, lendo o fluxo antes de mudar
4. Trate erro e dados vazios e evite segredos no JSON
5. Execute, confira o status da execução e só então reporte

## Checklist
- [ ] Fluxo testado com dados reais e status conferido
- [ ] Nenhum segredo embutido no fluxo
- [ ] Tratamento de erro e caso vazio presente

## Cuidados
- Editar sem ler o fluxo atual perde nós e conexões; sempre consulte o id e a versão antes.
