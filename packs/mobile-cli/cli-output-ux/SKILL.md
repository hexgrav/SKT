---
name: "UX de Saída de CLI"
description: "Use ao melhorar mensagens de CLI: clareza, cores, verbosidade, progresso e erros acionáveis."
---

# UX de Saída de CLI

## Fluxo
1. Separe mensagens humanas de saída de máquina e não misture no mesmo canal
2. Use cores com propósito e desative quando não há terminal interativo
3. Mostre progresso e tempo restante em tarefas longas
4. Escreva erros com causa, onde e como corrigir
5. Permita -q e -v para controlar a verbosidade

## Checklist
- [ ] Erro aponta causa, local e solução
- [ ] stdout limpo para pipes
- [ ] Cores desligadas fora do TTY

## Cuidados
- Cores garimpadas em pipe quebram scripts; detecte se a saída é terminal antes de colorir.
