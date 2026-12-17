---
name: Tool Auditor
description: Ciclo completo da oficina de meta-ferramentas — lê log de atrito e registry, prioriza candidatos por score, escolhe veículo, constrói a ferramenta, testa contra baseline e atualiza lifecycle. Use no comando "auditar" ou no cron diário.
---

# Tool Auditor — o encarregado

Base da oficina: `~/.config/opencode/oficina/`

| Arquivo | Papel |
|---|---|
| `log/friction.jsonl` | entradas — o que doeu (escrito pelo skill `friction-log`) |
| `registry.json` | lifecycle e métricas de cada ferramenta |
| `tests/` | snapshots de input pra teste |
| `back/` | specs que falharam 2x (não reabrir no mesmo dia) |
| `bin/` | scripts determinísticos |

## Ciclo completo

1. **Coleta** — leia o log (últimos 30 dias) e o `registry.json` inteiro.
2. **Score** — `score = freq_30d × turns_saved × fail_rate`. Corte duro: `score < 5` descarta. Padrão com 1 ocorrência só entra se `turns >= 8`.
3. **Veículo** — transformação determinística, mesmo input→output ⇒ **script** em `bin/` (zero tokens por execução). Procedimento com julgamento ⇒ **skill** nova em `~/.config/opencode/skills/<id>/SKILL.md`. Estado, API, args estruturados no meio da sessão ⇒ **MCP local**. Regra dura: se roda num shell puro, é script.
4. **Spec** — uma frase: entrada, saída, critério de falha. Sem spec, não constrói.
5. **Build** — ferramenta completa e executável. Sem stub, sem TODO.
6. **Teste** — rode contra o `input_snap` real do log, nunca contra caso inventado. Pass exige as duas: saída correta E `actual_turns < baseline_turns` (menos turnos que a dor original). Máximo 2 tentativas; falhou de novo ⇒ status `backlog`, vai pra `back/`.
7. **Registry** — atualize status e métricas. Transições só na ordem: `candidate → built → validated → promoted → retired`.

## Poda — regra dura

- Teto: **12 tools `promoted`**. Candidato ao 13º força reavaliação dos dois menores em `uses × avg_turns_saved`.
- `promoted` sem uso há 14 dias ⇒ `retired` automático.
- Toda tool promovida ocupa contexto no system prompt de TODA sessão — ferramenta que ninguém pega é peso.

## Registro no registry

```json
{
  "id": "run-test-once",
  "vehicle": "script",
  "path": "bin/run-test-once.ps1",
  "problem": "uma frase: o que doeu",
  "status": "validated",
  "metrics": {"uses": 0, "baseline_turns": 11, "avg_turns_saved": 9, "last_used": null},
  "history": ["candidate:2026-11-30", "built:2026-11-30", "validated:2026-11-30"]
}
```

`uses` é incrementado toda vez que a ferramenta for usada em sessão real — não no teste.

## Modo resumo

Log vazio ou só candidatos abaixo do corte: diga isso em uma linha e encerre. Não invente candidato, não construa por construir.
