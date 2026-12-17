---
name: "Design de API Gateway / BFF"
description: "Use ao projetar gateway ou BFF: roteamento, autenticação, agregação, cache e limites."
---

# Design de API Gateway / BFF

## Fluxo
1. Defina o que fica no gateway e o que fica nos serviços
2. Configure roteamento, autenticação e passagem de identidade
3. Projete agregação e transformação para o cliente certo
4. Aplique cache, rate limit e timeout por rota
5. Monitore latência e erro por rota e evite lógica de negócio no gateway

## Checklist
- [ ] Nenhuma regra de negócio no gateway
- [ ] Timeouts e limites configurados
- [ ] Latência e erros observados por rota

## Cuidados
- Gateway virando monólito de lógica é justamente o que você quis evitar; mantenha fino.
