---
name: "Arqueologia no Git"
description: "Use ao investigar histórico Git: blame, bisect, log -S e reconstrução de decisão."
---

# Arqueologia no Git

## Fluxo
1. Defina a pergunta: quando surgiu, quem mudou, por quê ou quando quebrou
2. Use git log -S e -G para achar mudanças de texto e git blame para contexto
3. Use git bisect para encontrar o commit que introduziu o problema
4. Leia mensagens, PRs e issues ligados aos commits
5. Registre a linha do tempo e os arquivos relevantes

## Checklist
- [ ] Resposta apoiada em commits e PRs
- [ ] Commit que introduziu o problema identificado
- [ ] Aprendizado registrado em documento ou comentário

## Cuidados
- Blame mostra quem tocou por último, não quem causou; cruze com o contexto e o PR.
