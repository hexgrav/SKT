---
name: docs-runbook
description: Escreve documentação técnica e runbooks acionáveis. Use para READMEs, guias operacionais, onboarding, procedimentos de incidente e handoffs.
---

# Docs / Runbook

## Objetivo
Documentação que permite alguém agir sem contexto prévio.

## Estrutura
- **Contexto**: o que é, quando usar, pré-requisitos.
- **Passos**: comandos/procedimentos claros, em ordem.
- **Verificação**: como confirmar sucesso.
- **Falhas comuns**: sintomas, causa provável, correção.
- **Segurança/rollback**: riscos, mitigação, como desfazer.

## Boas práticas
- Seja específico: caminhos, comandos, variáveis, expected output.
- Separe fato de suposição.
- Mantenha curto; link para detalhes profundos.
- Atualize junto com a mudança que tornou doc obsoleta.
- Não inclua segredos; use placeholders de env vars.
