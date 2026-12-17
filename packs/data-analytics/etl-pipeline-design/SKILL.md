---
name: "Pipeline ETL"
description: "Use ao desenhar pipeline de dados: extração, transformação, carga, orquestração e monitoramento."
---

# Pipeline ETL

## Fluxo
1. Defina fontes, destino, frequência e volume esperado
2. Escolha ETL ou ELT e ferramenta compatível
3. Trate falha e reprocessamento com idempotência e marcos
4. Valide qualidade dos dados nas etapas críticas
5. Monitore execução, atraso e volume e escreva alertas

## Checklist
- [ ] Pipeline reexecutável e idempotente
- [ ] Monitoramento com alerta de atraso e volume
- [ ] Fala informa o operador

## Cuidados
- Falha silenciosa que para o pipeline por dias é o clássico; alerte por frescor.
