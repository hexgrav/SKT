---
name: "Validação de Entrada"
description: "Use ao validar e sanitizar entrada do usuário: allowlists, contexto de saída, limites e arquivos."
---

# Validação de Entrada

## Fluxo
1. Identifique todas as entradas externas e o contexto de uso de cada uma (SQL, HTML, JSON, shell)
2. Valide com allowlist de tipo, formato, tamanho e faixa
3. Escape a saída no contexto certo: use parâmetros em queries e escape no dublê
4. Mantenha validação no servidor mesmo com validação no cliente
5. Cubra entrada de arquivos, cabeçalhos e JSON aninhado

## Checklist
- [ ] Validação no servidor em todas as entradas
- [ ] Queries com parâmetros
- [ ] Escapes no contexto de saída

## Cuidados
- É fácil escapar no lugar errado; valide cedo e escape na saída.
