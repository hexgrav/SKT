---
name: "Arquitetura Multi-tenant"
description: "Use ao projetar multi-tenancy: isolamento de dados, roteamento, planos e prevenção de vazamento entre tenants."
---

# Arquitetura Multi-tenant

## Fluxo
1. Escolha modelo de isolamento: banco, schema ou coluna tenant_id
2. Garanta que toda query inclua o tenant (exceção zero)
3. Isole caches, filas, storage e logs por tenant
4. Defina planos, quotas e limites por tenant
5. Teste vazamento entre tenants em testes automatizados

## Checklist
- [ ] Toda tabela de domínio tem discriminador de tenant
- [ ] Teste de vazamento cruzado automatizado
- [ ] Storage e cache com namespace por tenant

## Cuidados
- Uma query sem filtro de tenant vaza dados da empresa toda; valide em testes e análise estática.
