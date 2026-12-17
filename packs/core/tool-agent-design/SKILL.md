---
name: tool-agent-design
description: Projeta skills, tools e fluxos agentic eficazes. Use ao criar skills, definir prompts de agente, desenhar tool contracts ou automatizar workflows com segurança.
---

# Tool / Agent Design

## Objetivos
Skills e tools devem ser claras, acionáveis, seguras e fáceis de compor.

## Design de skill
- **Frontmatter**: `name` e `description` específicos; description diz quando usar.
- **Corpo**: gatilhos, fluxo, heurísticas, checklist, formato de saída.
- **Escopo**: uma capacidade coesa; evite skills genéricas demais.
- **Exemplos**: inclua quando houver ambiguidade; evite excesso.

## Design de tool/agent
- Contrato explícito: inputs, outputs, erros, idempotência.
- Princípio do menor privilégio; confirme ações com efeitos reais.
- Falhas informativas: mensagens acionáveis, sem vazar segredos.
- Composabilidade: outputs estruturados, nomes estáveis, sem efeitos colaterais ocultos.

## Qualidade
- Teste com casos reais e edge cases.
- Remova instruções redundantes/conflitantes.
- Prefira regras verificáveis a adjetivos vagos.
- Versione/migre com cuidado quando contrato mudar.
