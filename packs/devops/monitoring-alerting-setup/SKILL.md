---
name: "Monitoramento e Alertas"
description: "Use ao definir monitoramento e alertas: sintomas versus causas, SLI/SLO, thresholds e ruído."
---

# Monitoramento e Alertas

## Fluxo
1. Escolha os SLIs que importam para o usuário (disponibilidade, latência, erro, saturação)
2. Defina alertas baseados em sintomas percebidos e SLOs
3. Configure janelas, histerese e agrupamento para reduzir ruído
4. Cada alerta precisa de dono, runbook e link para dashboard
5. Revise alertas que dispararam sem ação

## Checklist
- [ ] Todo alerta tem dono e runbook
- [ ] Nenhum alerta sem ação possível
- [ ] Redução de ruído medida após ajuste

## Cuidados
- Alerta que ninguém age treina o time a ignorar todos os alertas.
