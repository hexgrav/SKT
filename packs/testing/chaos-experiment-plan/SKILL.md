---
name: "Experimento de Caos"
description: "Use ao planejar experimentos de caos em ambiente controlado: hipótese, blast radius e reversão."
---

# Experimento de Caos

## Fluxo
1. Defina hipótese e o que quer provar antes de qualquer injeção
2. Escolha ambiente e blast radius mínimo (canário, um usuário, uma réplica)
3. Prepare reversão rápida e horário com alguém de plantão
4. Injete falhas específicas: latência, erro, queda de dependência
5. Meça o comportamento e transforme achados em ações

## Checklist
- [ ] Hipótese e critério de sucesso escritos
- [ ] Reversão pronta e testada
- [ ] Nenhum dano fora do escopo

## Cuidados
- Comece pelo que você sabe reverter; mexer em banco ou dados reais é fora de escopo.
