---
name: "Arquitetura Orientada a Eventos"
description: "Use ao desenhar comunicação por eventos: tópicos, contratos, garantias de entrega, consumidores e evolução."
---

# Arquitetura Orientada a Eventos

## Fluxo
1. Liste eventos de domínio com nome no passado (PedidoCriado)
2. Defina contratos versionados e donos por tópico
3. Escolha garantia de entrega e outbox transacional
4. Trate idempotência, ordenação e reprocessamento nos consumidores
5. Documente fluxos e monitore o lag dos consumidores

## Checklist
- [ ] Contrato de eventos versionado e documentado
- [ ] Produtor usa outbox
- [ ] Consumidores idempotentes

## Cuidados
- Eventos usados como RPC implícito criam acoplamento; eventos contam fatos, não ordens.
