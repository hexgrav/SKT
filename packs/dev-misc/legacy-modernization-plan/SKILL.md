---
name: "Modernização de Legado"
description: "Use ao planejar modernização de legado: inventário, estratificação, strangler e testes."
---

# Modernização de Legado

## Fluxo
1. Inventarie módulos, dependências, dados e quem usa cada parte
2. Escolha a estratégia: strangler fig, reescrita por partes ou encapsular
3. Priorize módulos por risco e valor, não por facilidade
4. Crie rede de testes de caracterização antes de tocar
5. Entregue em fatias substituíveis com rollback

## Checklist
- [ ] Teste de caracterização cobrindo o comportamento atual
- [ ] Fatias entregues sem parar o negócio
- [ ] Rollback previsto

## Cuidados
- Não reescreva tudo de uma vez: big bang de modernização é a forma mais cara de falhar.
