---
name: Containers Gerenciados
description: Use ao rodar containers em ECS/Cloud Run/AKS: deploy, rede, escala e segredos.
---

# Containers Gerenciados

## Quando usar
Use quando a tarefa envolver containers gerenciados no contexto de cloud.

## Passos
1. Escolha plataforma (ECS/EKS/Cloud Run/AKS) por necessidade.
2. Defina imagem, recursos, health checks e rollout.
3. Configure rede, ingress e service discovery.
4. Gerencie segredos e identidade de workload.
5. Defina autoscaling e observabilidade.

## Entregável
Spec de serviço containerizado com deploy e operação.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
