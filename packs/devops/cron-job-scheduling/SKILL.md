---
name: "Agendamento com Cron"
description: "Use ao escrever expressões cron e agendamentos: fuso, sobreposição, locks e monitoramento."
---

# Agendamento com Cron

## Fluxo
1. Traduza a regra de negócio para expressão cron e confirme com um validador
2. Defina timezone explícito e cuidado com horário de verão
3. Evite execuções sobrepostas com lock e timeout
4. Garanta log, alerta de falha e retry
5. Documente cada job e dono

## Checklist
- [ ] Timezone explicito e correto
- [ ] Nenhum job pode rodar sobreposto
- [ ] Falha notifica o dono

## Cuidados
- Servidores em UTC com times de negócio em BRT são a causa clássica de job fora do horário.
