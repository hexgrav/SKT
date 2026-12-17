---
name: "Design de Prompts"
description: "Use ao escrever e iterar prompts de LLM: objetivo, contexto, exemplos, formato de saída e testes."
---

# Design de Prompts

## Fluxo
1. Defina o objetivo do prompt em uma frase e o que é sucesso
2. Dê papel, contexto e restrições relevantes sem encher de texto
3. Inclua exemplos curtos de entrada e saída quando o formato importar
4. Declare formato de saída e trate incerteza (peça para dizer quando não sabe)
5. Teste com casos fáceis, difíceis e adversos e versione as mudanças

## Checklist
- [ ] Objetivo e critério de sucesso explícitos
- [ ] Prompt testado com casos adversos
- [ ] Versão arquivada com resultado comparado

## Cuidados
- Prompt que cresce sem revisão vira mosaico; remova instruções que não mudam o resultado.
