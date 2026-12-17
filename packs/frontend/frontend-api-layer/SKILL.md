---
name: "Camada HTTP do Frontend"
description: "Use ao estruturar a camada de chamadas HTTP do frontend: client, tipos, erros, auth e retries."
---

# Camada HTTP do Frontend

## Fluxo
1. Centralize chamadas em um cliente HTTP com base URL e timeout
2. Defina tipos de resposta e contratos compartilhados
3. Trate erros de rede, status HTTP e parsing de forma uniforme
4. Injete autenticação e renovação de token em um só lugar
5. Implemente retries só para operações idempotentes

## Checklist
- [ ] Nenhum fetch solto em componentes
- [ ] Erros padronizados e exibidos corretamente
- [ ] Timeout e cancelamento configurados

## Cuidados
- Retry automático em POST pode duplicar operações; limite retries a operações idempotentes.
