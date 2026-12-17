---
name: "Auditoria de Performance Mobile"
description: "Use ao diagnosticar lentidão em apps mobile: startup, renderização, rede, memória e bateria."
---

# Auditoria de Performance Mobile

## Fluxo
1. Meça tempo de início (cold, warm) e travamentos de quadro em fluxos principais
2. Analise renderização por tela: re-renders, listas longas e imagens
3. Inspecione rede: número de chamadas, payload, caching e retries
4. Monitore memória, vazamentos e uso de bateria em segundo plano
5. Priorize por impacto medido e compare antes e depois

## Checklist
- [ ] Métricas medidas em aparelho real
- [ ] Maiores gargalos listados por custo
- [ ] Melhoria comprovada com números

## Cuidados
- Otimizar só em emulador de topo de linha esconde problemas; meça no aparelho mais fraco do público.
