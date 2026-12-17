---
name: code-review-deslop
description: Revisão de código focada em bugs, riscos, regressões e remoção de artefatos de IA. Use antes de PR, após geração de código ou ao revisar diffs.
---

# Code Review / Deslop

## Objetivo
Encontrar problemas reais e deixar o diff limpo, consistente e fácil de manter.

## Prioridades de revisão
1. **Corretude**: bugs, edge cases, erros off-by-one, null/undefined, concorrência.
2. **Regressões**: compatibilidade, contratos, migrações, comportamento externo.
3. **Segurança**: injeção, validação, authz/authn, segredos, path traversal, SSRF/XSS conforme contexto.
4. **Performance**: N+1, loops desnecessários, trabalho repetido, vazamentos, custo assintótico.
5. **Manutenibilidade**: nomes, complexidade, duplicação, testes ausentes.

## Deslop (limpeza de artefatos de IA)
Remova:
- Comentários óbvios ou narrativos ("This function does...").
- Logs/debug temporários esquecidos.
- Tratamento de erro genérico sem contexto.
- Abstrações não usadas, código morto, overengineering.
- Mudanças de estilo não relacionadas ao diff.

Preserve o estilo local do codebase.

## Formato de saída
- Achados primeiro, ordenados por severidade.
- Para cada achado: arquivo/linha, impacto, evidência, sugestão.
- Depois: dúvidas/assunções e resumo curto.
- Se não houver achados, declare isso explicitamente e cite riscos/testes faltantes.
