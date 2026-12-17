---
name: "Agregação de Logs"
description: "Use ao estruturar coleta e consulta de logs entre serviços: agentes, índices, retenção e custo."
---

# Agregação de Logs

## Fluxo
1. Liste fontes e destinos de log e o que precisa ser pesquisável
2. Padronize formato (JSON) e campos de correlação
3. Configure coleta com buffer e retry para não perder linhas
4. Separe índices por ambiente/serviço e defina retenção e custo
5. Crie consultas salvas para investigações comuns

## Checklist
- [ ] Logs de todos os serviços chegam ao mesmo destino
- [ ] Retenção configurada por tipo
- [ ] Custo de ingestão monitorado

## Cuidados
- Ingerir log de debug em produção explode o custo sem gerar valor; ajuste níveis por ambiente.
