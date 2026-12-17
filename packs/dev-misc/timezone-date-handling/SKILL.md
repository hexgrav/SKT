---
name: "Datas e Fusos Horários"
description: "Use ao lidar com datas e fusos: armazenamento UTC, conversões, horário de verão e exibição."
---

# Datas e Fusos Horários

## Fluxo
1. Armazene instantes em UTC e com timezone explícito no formato ISO 8601
2. Guarde o timezone do usuário ou do evento separadamente
3. Converta para exibição só na borda com biblioteca de fuso ou Intl
4. Trate horário de verão e intervalos entre datas com atenção
5. Teste virada de dia, ano e mudanças de offset

## Checklist
- [ ] Nenhuma data sem fuso implícito
- [ ] Conversões concentradas na borda
- [ ] Testes cobrem mudança de horário de verão

## Cuidados
- Armazenar data local como UTC 'sem fuso' quebra relógio em deslocamento; declare o fuso sempre.
