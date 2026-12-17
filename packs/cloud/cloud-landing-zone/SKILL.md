---
name: Landing Zone Cloud
description: Use ao montar landing zone: contas, rede, identidade, logging e guardrails.
---

# Landing Zone Cloud

## Quando usar
Use quando a tarefa envolver landing zone cloud no contexto de cloud.

## Passos
1. Defina estrutura de contas/subscriptions (org, shared, workloads).
2. Projete rede base (VPC/VNet, subnets, routing, egress).
3. Configure identidade central (SSO, roles, break-glass).
4. Ative logging, audit e guardrails (policies/SCPs).
5. Documente baseline e automação (IaC).

## Entregável
Blueprint de landing zone com diagrama lógico, contas e guardrails.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
