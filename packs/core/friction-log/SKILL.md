---
name: Friction Log
description: Caderno de atrito da oficina — anote uma linha JSON quando trabalho repetitivo, manual ou lento custar turnos. Use sempre que você perceber que já fez a mesma coisa antes ou que um script faria o que você está fazendo na mão.
---

# Friction Log — o sensor

Caminho do caderno (global, vale pra todo projeto):

```
~/.config/opencode/oficina/log/friction.jsonl
```

## Quando anotar

Anote SOMENTE quando a dor tiver os dois critérios: custou >= 3 turnos E vai acontecer de novo.

- **repetitive** — mesma varredura, setup, consulta ou passo a passo já feito em sessão anterior
- **manual_data_entry** — transformação/formatação/extração de dado que um script faria
- **context_rereread** — releu o mesmo arquivo ou refez a mesma busca > 2x no mesmo turno
- **slow** — build, teste ou processo sempre igual rodando passo a passo na mão

Não anote: pedido único, dúvida pontual, coisa que já tem tool `promoted` no registry.

## Formato — uma linha, JSON compacto, append nunca rewrite

```json
{"ts":"2026-11-30T14:02:00","ses":"resumo curto da sessão","action":"o que doeu em 10 palavras","pattern":"repetitive","turns":9,"input_snap":null,"note":"por que vai doer de novo"}
```

- `turns` = estimativa honesta de turnos gastos na dor (mínimo 3 pra anotar)
- `pattern` ∈ `repetitive | slow | manual_data_entry | context_rereread`
- `input_snap` = caminho da entrada real gravada, quando reproduzível — grave o input em `~/.config/opencode/oficina/tests/<data>-<slug>.json`. É esse arquivo que o testador vai usar pra validar a ferramenta depois. Sem snapshot, deixa `null`.
- escrita: `Add-Content -Path ... -Value <linha>` — anexe, nunca reescreva o histórico
- você não edita `registry.json`. Registry é do auditor.

Quem anota não constrói. Construção é ciclo do `tool-auditor`.
