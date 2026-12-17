---
name: "Varredura de Segredos"
description: "Use ao impedir segredos vazados: varredura de repositório e histórico, hooks, regras e resposta a incidente."
---

# Varredura de Segredos

## Fluxo
1. Configure scanner (gitleaks, trufflehog) em pre-commit e na CI
2. Personalize regras para chaves internas, tokens e endpoints
3. Varra também o histórico Git e arquivos de config
4. Defina procedimento de resposta: revogar, rotacionar, limpar histórico
5. Bloqueie o merge ao detectar segredo

## Checklist
- [ ] Scanner no pre-commit e na CI
- [ ] Procedimento de vazamento documentado
- [ ] Nenhum segredo conhecido remanescente

## Cuidados
- Remover só o commit mais recente não resolve; segredo vazado precisa ser rotacionado.
