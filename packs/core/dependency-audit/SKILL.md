---
name: dependency-audit
description: Avalia e atualiza dependências com segurança. Use para upgrades, vulnerabilidades, auditoria de licenças, redução de superfície e gestão de supply chain.
---

# Dependency Audit

## Objetivo
Manter dependências seguras, atualizadas e justificadas.

## Checklist
- **Necessidade**: a dependência é realmente necessária? Existe alternativa nativa/mais simples?
- **Segurança**: CVEs, advisories, alcance real no projeto.
- **Manutenção**: atividade, releases, compatibilidade, comunidade.
- **Licença**: compatível com uso/distribuição do projeto.
- **Custo**: tamanho, transitive deps, impacto em build/runtime.

## Atualização segura
1. Ler changelog/release notes e breaking changes.
2. Atualizar em lotes pequenos ou por dependência crítica.
3. Rodar testes, lint, build e smoke tests.
4. Verificar lockfile e resolução transitiva.
5. Documentar riscos e rollback.

## Red flags
- Pacote abandonado com vulnerabilidade conhecida.
- Dependência com privilégios excessivos/scripts suspeitos.
- Pinning frouxo em ambiente sensível sem lockfile confiável.
