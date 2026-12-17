---
name: observability-incident
description: Investiga incidentes e problemas em produção com observabilidade. Use para erros 5xx, latência, falhas intermitentes, filas, jobs, deploys e incidentes.
---

# Observability / Incident

## Objetivo
Restaurar serviço com segurança e entender causa raiz.

## Durante incidente
1. **Avaliar impacto**: quem, quando, quão grave, workaround.
2. **Estabilizar**: mitigação reversível primeiro (rollback, feature flag, rate limit, scale, circuit breaker).
3. **Coletar evidências**: logs, métricas, traces, eventos de deploy, mudanças recentes, dependências.
4. **Comunicar**: status claro, hipótese atual, próxima ação, ETA quando possível.

## Investigação
- Correlacione tempo do sintoma com deploy/config/mudança de tráfego.
- Verifique dependências externas e limites de recurso.
- Procure erro dominante, não só ruído.
- Distinga causa raiz de gatilho.

## Pós-incidente
- Linha do tempo factual.
- Causa raiz e fatores contribuintes.
- Ações corretivas/preventivas com dono e prioridade.
- Teste/alerta para detectar recorrência.
