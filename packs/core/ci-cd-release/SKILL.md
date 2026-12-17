---
name: ci-cd-release
description: Melhora pipelines CI/CD e processos de release. Use para build, testes, deploy, rollback, versionamento, feature flags e confiabilidade de entrega.
---

# CI/CD / Release

## Objetivos
Entrega rápida, reproduzível e segura.

## CI
- Pipeline determinístico: mesmas entradas geram mesmos resultados.
- Falhe rápido: lint/typecheck/testes rápidos antes dos caros.
- Cache com invalidação correta; evite flakiness.
- Artefatos versionados e rastreáveis.

## CD/Release
- Estratégia de deploy adequada: rolling, blue/green, canary, feature flag.
- Health checks, smoke tests e métricas pós-deploy.
- Rollback claro e testado.
- Separar deploy de release quando risco for alto.

## Segurança e operação
- Segredos em secret store; menor privilégio em tokens CI.
- Pinagem/lockfiles para reprodutibilidade.
- Logs de pipeline sem segredos.
- Aprovações/guardrails para produção quando necessário.
