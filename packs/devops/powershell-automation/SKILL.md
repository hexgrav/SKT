---
name: "Automação com PowerShell"
description: "Use ao automatizar tarefas no Windows com PowerShell: scripts, parâmetros, erros, logs e agendamento."
---

# Automação com PowerShell

## Fluxo
1. Defina parâmetros e valores padrão com [CmdletBinding()]
2. Trate erros com ErrorAction Stop e try/catch e códigos de saída
3. Use caminhos e literal paths para evitar problemas com espaços e acentos
4. Logue o resultado e evite credenciais embutidas
5. Agende com Task Scheduler e teste execução em contexto real

## Checklist
- [ ] Script reexecutável e idempotente
- [ ] Caminhos com espaços e acentos funcionam
- [ ] Yield de erro claro e log

## Cuidados
- Teste a política de execução no alvo; ExecutionPolicy diferente ou PowerShell 5 x 7 quebram script.
