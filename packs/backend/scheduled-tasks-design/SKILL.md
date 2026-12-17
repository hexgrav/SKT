---
name: "Tarefas Agendadas"
description: "Use ao agendar tarefas recorrentes: cron, timezone, locks, retries e observabilidade."
---

# Tarefas Agendadas

## Fluxo
1. Escolha mecanismo: cron, agendador da plataforma ou fila
2. Defina expressão cron, timezone e janelas de execução
3. Use lock para evitar sobreposição entre instâncias
4. Garanta idempotência e registro da última execução
5. Monitore atraso, falhas e duração

## Checklist
- [ ] Timezone explícito e teste em mudança de horário
- [ ] Lock contra execução duplicada
- [ ] Falha gera alerta e retry

## Cuidados
- Cron sem lock em múltiplas réplicas roda a tarefa N vezes; use lock distribuído.
