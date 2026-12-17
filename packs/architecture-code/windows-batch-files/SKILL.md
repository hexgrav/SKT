---
name: "Arquivos em Lote (.bat e .cmd)"
description: "Use ao criar ou ajustar arquivos em lote no Windows: quoting, variáveis, encadeamento e agendamento."
---

# Arquivos em Lote (.bat e .cmd)

## Fluxo
1. Defina o objetivo e se batch é suficiente ou PowerShell é melhor
2. Use setlocal e trate espaços e caracteres especiais em variáveis
3. Verifique erros com errorlevel e encadeie com && ou chamadas diretas
4. Registre log e evite caminhos relativos frágeis
5. Teste com duplo clique e agendado e verifique encoding

## Checklist
- [ ] Roda com caminhos com espaço e acento
- [ ] Falha retorna código diferente de zero
- [ ] Log da execução disponível

## Cuidados
- Batch não é bom para lógica complexa; acima de poucos passos migre para PowerShell.
