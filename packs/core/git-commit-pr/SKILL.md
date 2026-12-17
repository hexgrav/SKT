---
name: git-commit-pr
description: Cria commits e PRs claros, seguros e revisáveis. Use ao preparar mudanças para versionamento, abrir PR ou organizar histórico.
---

# Git Commit / PR

## Commits
- Atômicos: uma intenção por commit.
- Mensagem clara: o quê e por quê; siga convenção do repo quando existir.
- Não inclua segredos, artefatos gerados desnecessários ou mudanças não relacionadas.
- Revise `git diff` antes de commitar.

## PRs
- Título objetivo.
- Descrição com: contexto, mudança, risco, como testar, rollout/rollback quando relevante.
- Destaque breaking changes, migrações, flags e impactos operacionais.
- Inclua evidência: testes, screenshots/logs quando útil.

## Segurança
- Verifique dados sensíveis no diff.
- Não reescreva histórico publicado sem pedido explícito.
- Não use comandos destrutivos sem confirmação.
