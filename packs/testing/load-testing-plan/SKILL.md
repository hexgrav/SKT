---
name: "Plano de Teste de Carga"
description: "Use ao planejar teste de carga: cenários, métricas, ambiente, ramp-up e critérios de aceite."
---

# Plano de Teste de Carga

## Fluxo
1. Defina objetivos: usuários simultâneos, transações por segundo e latência alvo
2. Escolha cenários baseados em log real de produção
3. Monte script com ramp-up, patamares e rampa de teste
4. Prepare ambiente de teste compatível e monitoramento
5. Registre resultados por percentil e compare com critérios

## Checklist
- [ ] Critérios de aceite quantificados antes do teste
- [ ] Ambiente e dados isolados
- [ ] Resultados p50/p95/p99 com gráfico

## Cuidados
- Testar em ambiente subdimensionado gera conclusão errada sobre produção.
