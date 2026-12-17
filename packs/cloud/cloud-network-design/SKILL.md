---
name: Rede Cloud
description: Use ao desenhar VPC/VNet, subnets, peering, NAT e conectividade híbrida.
---

# Rede Cloud

## Quando usar
Use quando a tarefa envolver rede cloud no contexto de cloud.

## Passos
1. Defina CIDRs sem sobreposição e plano de crescimento.
2. Separe subnets públicas/privadas por tier e AZ.
3. Escolha egress (NAT, endpoints) e conectividade (VPN/Direct Connect/ExpressRoute).
4. Defina security groups/NACLs por menor privilégio.
5. Documente tabela de rotas e fluxo de tráfego.

## Entregável
Desenho de rede com CIDRs, rotas, regras e diagrama.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
