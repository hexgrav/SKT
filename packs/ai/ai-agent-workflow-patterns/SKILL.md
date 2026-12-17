---
name: "Padrões de Agente com Ferramentas"
description: "Use ao arquitetar agentes com ferramentas: loop, memória, permissões, verificação e parada."
---

# Padrões de Agente com Ferramentas

## Fluxo
1. Defina a tarefa do agente e critérios de sucesso verificáveis
2. Escolha as ferramentas mínimas necessárias e descreva contratos claros
3. Estruture o loop: planejar, agir, observar, corrigir e parar
4. Aplique permissões: ações irreversíveis exigem confirmação
5. Logue passos e resultados e estabeleça limite de custo e iterações

## Checklist
- [ ] Limite de passos e custo configurado
- [ ] Ações sensíveis com aprovação
- [ ] Critério de parada claro por tarefa

## Cuidados
- Agente sem critério de parada e sem limites queima custo; defina teto antes de rodar.
