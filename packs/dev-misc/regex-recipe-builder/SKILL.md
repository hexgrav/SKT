---
name: "Expressões Regulares"
description: "Use ao construir expressões regulares: casos, grupos, flags e testes com dados reais."
---

# Expressões Regulares

## Fluxo
1. Liste exemplos que devem casar e exemplos que não devem casar
2. Comece pelo literal e adicione grupos nomeados e âncoras
3. Evite matching guloso quando o padrão tem delimitadores
4. Use recursos modernos com cuidado e flags explícitas
5. Teste com dados reais e casos de borda em ferramenta de regex

## Checklist
- [ ] Casos positivos e negativos passam
- [ ] Nenhum regex que catastrofa com entrada longa
- [ ] Legibilidade com grupos nomeados e comentários

## Cuidados
- Regex para HTML/JSON é frágil; use parser. E cuidado com backtracking catastrófico em entradas do usuário.
