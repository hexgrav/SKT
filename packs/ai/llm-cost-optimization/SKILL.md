---
name: "Custo e Latência de LLM"
description: "Use ao reduzir custo e latência de LLM: roteamento, cache, prompts enxutos e lotes."
---

# Custo e Latência de LLM

## Fluxo
1. Meça custo e latência por funcionalidade e por chamada
2. Envie só o contexto necessário e resuma históricos longos
3. Roteie por complexidade: modelo menor para tarefas simples
4. Aplique cache exato e semântico para entradas repetidas
5. Use streaming, paralelismo e lotes onde o caso permitir

## Checklist
- [ ] Painel de custo e latência por feature
- [ ] Prompt com contagem de tokens medida
- [ ] Cache com taxa de acerto registrada

## Cuidados
- Prompt gigante com histórico completo é o custo escondido mais comum; corte o que não muda a resposta.
