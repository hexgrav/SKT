---
name: "Revisão de Manifests Kubernetes"
description: "Use ao revisar manifests Kubernetes: resources, probes, securityContext, PDB e configmaps."
---

# Revisão de Manifests Kubernetes

## Fluxo
1. Confira requests/limits de CPU e memória em todos os containers
2. Exija liveness, readiness e startup probes adequadas
3. Aplique securityContext (non-root, readOnlyRootFilesystem, drop capabilities)
4. Defina réplicas, PDB e estratégia de atualização
5. Revise configmaps, secrets, service e ingress

## Checklist
- [ ] Recursos e probes presentes
- [ ] Container sem privilégios e sem root
- [ ] Rollout não derruba o serviço

## Cuidados
- Falta de limits deixa um pod barulhento derrubar o nó inteiro.
