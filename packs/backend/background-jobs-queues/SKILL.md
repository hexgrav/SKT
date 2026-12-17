---
name: "Jobs em Background e Filas"
description: "Use ao projetar tarefas assíncronas: filas, retries, dead-letter, idempotência e agendamento."
---

# Jobs em Background e Filas

## Fluxo
1. Liste tarefas que não podem rodar na requisição e escolha a fila
2. Defina payload pequeno e idempotente (ids, não objetos)
3. Configure retries com backoff exponencial e dead-letter queue
4. Logue cada execução com id e correlacione ao request original
5. Monitore profundidade de fila e tempo de espera

## Checklist
- [ ] Jobs idempotentes e reexecutáveis
- [ ] Retries com limite e DLQ monitorada
- [ ] Falha de job gera alerta e visibilidade

## Cuidados
- Sem idempotência, retry duplica cobranças e e-mails; grave chaves de deduplicação.
