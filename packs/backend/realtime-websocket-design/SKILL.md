---
name: "Tempo Real com WebSocket e SSE"
description: "Use ao projetar recursos em tempo real: websockets ou SSE, canais, reconexão, escala e fallback."
---

# Tempo Real com WebSocket e SSE

## Fluxo
1. Decida entre WebSocket, SSE ou polling pela natureza do fluxo
2. Defina autenticação no handshake e permissão por canal
3. Projete reconexão com backoff e resumo de estado ao voltar
4. Escalone com pub/sub (Redis, broker) e presença
5. Trate queda silenciosa com heartbeat e fallback para polling

## Checklist
- [ ] Reconexão restaura estado sem perder eventos
- [ ] Canal autorizado por usuário e tenant
- [ ] Heartbeat e fallback presentes

## Cuidados
- Estado em memória do servidor quebra com múltiplas instâncias; use pub/sub desde o início.
