---
name: "Estratégia de Cache"
description: "Use ao planejar cache em aplicações: camadas, TTL, invalidação, thundering herd e consistência."
---

# Estratégia de Cache

## Fluxo
1. Mapeie dados que podem ser cacheados e sua tolerância a desatualização
2. Defina camadas: navegador, CDN, aplicação e banco
3. Escolha chaves e TTL esperando invalidação por evento
4. Previna cache stampede com locks ou revalidação
5. Defina estratégia de purge e aquecimento

## Checklist
- [ ] Todos os dados com política de invalidação
- [ ] Cache nunca é fonte de verdade
- [ ] Métricas de hit ratio e erros

## Cuidados
- TTL curto sem invalidação expõe dado velho; invalide por escrita sempre que possível.
