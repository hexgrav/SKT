---
name: "Logs Estruturados"
description: "Use ao padronizar logs estruturados: campos, níveis, correlação, redaction e custo."
---

# Logs Estruturados

## Fluxo
1. Defina campos mínimos: ts, level, service, requestId, userId, msg
2. Use logs JSON e níveis consistentes por severidade
3. Nunca logue segredos, tokens, senhas ou PII
4. Propague correlação entre chamadas (traceId)
5. Defina retenção, custo e amostragem de alto volume

## Checklist
- [ ] Logs parseáveis em JSON e pesquisáveis
- [ ] Nada sensível em log
- [ ] TraceId presente em todos os serviços

## Cuidados
- Log de payload inteiro vaza PII e infla custo; logue ids e metadados.
