---
name: "Triagem de Testes Instáveis"
description: "Use ao investigar testes intermitentes: reprodução, isolamento, timing e correções."
---

# Triagem de Testes Instáveis

## Fluxo
1. Colete histórico das falhas e identifique padrão: horário, paralelismo, ambiente
2. Reproduza em loop e com logs mais detalhados
3. Isole dependências entre testes, ordem e estado compartilhado
4. Substitua esperas fixas por sincronização por condição
5. Corrija a causa e não aumente retries para esconder

## Checklist
- [ ] Falha reproduzida localmente ou causa identificada
- [ ] Correção na raiz e reexecução estável
- [ ] Retries voltaram ao normal

## Cuidados
- Aumentar retries vira dívida invisível e mascara bug real; trate flake como bug.
