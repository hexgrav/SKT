---
name: "Lógica de Calendário e Recorrência"
description: "Use ao implementar disponibilidade, recorrência e eventos: fusos, RRULE, conflitos e DST."
---

# Lógica de Calendário e Recorrência

## Fluxo
1. Defina o modelo de evento: início, fim, fuso, recorrência e exceções
2. Use RRULE padronizada para repetição e trate exceções pontuais
3. Considere fusos do evento e do calendário e mudanças de horário de verão
4. Calcule disponibilidade e conflitos com intervalos e regras de negócio
5. Teste casos de borda: fim de mês, ano bissexto, recorrência removida

## Checklist
- [ ] Recorrência com exceções parece a regra: evento removido não volta
- [ ] Conflitos e disponibilidade em fusos corretos
- [ ] Testes cobrem fim de mês e DST

## Cuidados
- Gerar datas de recorrência na mão é bug na certa; use biblioteca ou RRULE validada.
