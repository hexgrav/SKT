---
name: "Autorização e RBAC"
description: "Use ao projetar autorização: papéis, permissões, verificações de política, herança e negação por padrão."
---

# Autorização e RBAC

## Fluxo
1. Liste papéis, recursos e ações e monte a matriz de permissões
2. Aplique negação por padrão e verificações centralizadas (policy)
3. Verifique autorização em toda rota e consulta, não só no menu
4. Cuidado com IDOR: checar dono do recurso e tenant
5. Teste cada papel contra a matriz

## Checklist
- [ ] Matriz de papéis documentada
- [ ] Toda consulta filtra pelo escopo do usuário
- [ ] Testes cobrem acesso negado

## Cuidados
- Autorização só no frontend ou no link é falso controle; verifique no servidor sempre.
