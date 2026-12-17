---
name: "Rate Limiting de API"
description: "Use ao definir rate limiting: algoritmos, chaves, limites, resposta 429 e cabeçalhos de comunicação."
---

# Rate Limiting de API

## Fluxo
1. Escolha o algoritmo (token bucket, sliding window) e a chave (usuário, IP, API key)
2. Defina limites por endpoint e plano com margens
3. Responda 429 com Retry-After e detalhes
4. Aplique no gateway ou na aplicação antes de chegar ao banco
5. Monitore bloqueios e abuso sem falso positivo

## Checklist
- [ ] Cabeçalhos de limite (remaining, reset) enviados
- [ ] 429 não estoura banco nem logs
- [ ] Limites por plano documentados

## Cuidados
- Rate limit por IP quebra usuários atrás de NAT; combine com chave de usuário.
