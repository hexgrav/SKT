---
name: "Auditoria de Custos de Nuvem"
description: "Use ao revisar custos de nuvem: recursos ociosos, dimensionamento, storage, tráfego e alertas."
---

# Auditoria de Custos de Nuvem

## Fluxo
1. Exporte custos por serviço, ambiente e tag dos últimos 3 meses
2. Encontre recursos ociosos: IPs, volumes, snapshots, instâncias paradas
3. Compare custo com utilização (superprovisionamento de CPU/RAM)
4. Revise egress, storage e tiers sem uso
5. Defina orçamento com alertas e responsável

## Checklist
- [ ] Principais ofensores com dono e valor mensal
- [ ] Ações de economia priorizadas
- [ ] Alertas de orçamento configurados

## Cuidados
- Etiquetas ausentes escondem o custo por time; defina tagging antes de otimizar.
