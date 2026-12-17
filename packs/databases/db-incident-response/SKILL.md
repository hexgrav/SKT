---
name: Incidente em Banco
description: Use ao responder incidentes de banco: lock, lag, corrupção, falta de disco.
---

# Incidente em Banco

## Quando usar
Use quando a tarefa envolver incidente em banco no contexto de databases.

## Passos
1. Identifique sintoma e impacto.
2. Colete evidências (queries, locks, métricas).
3. Mitigue (kill query, failover, liberar disco).
4. Comunique status.
5. Faça postmortem e ação preventiva.

## Entregável
Runbook de incidente com mitigação e prevenção.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
