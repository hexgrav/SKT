---
name: "Automação de Tarefas no Windows"
description: "Use ao automatizar tarefas repetitivas no Windows: Task Scheduler, scripts, atalhos e notificações."
---

# Automação de Tarefas no Windows

## Fluxo
1. Descreva a tarefa e o gatilho: horário, login, evento ou atalho
2. Escolha script de PowerShell, arquivo em lotes ou ferramenta nativa
3. Use caminhos absolutos e trate espaços e acentos
4. Registre log e notifique sucesso ou falha
5. Agende e teste em condição real de usuário e reinicialização

## Checklist
- [ ] Tarefa executa no horário e sobrevive a reboot
- [ ] Caminhos com espaço funcionam
- [ ] Falha gera aviso

## Cuidados
- Tarefa agendada que depende da sessão interativa falha quando você não está logado; teste deslogado.
