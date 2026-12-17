---
name: "Seed e Fixtures"
description: "Use ao criar dados de seed e fixtures realistas e reproduzíveis para desenvolvimento e testes."
---

# Seed e Fixtures

## Fluxo
1. Liste cenários e volumes necessários para dev e demonstração
2. Crie factories reutilizáveis com dados determinísticos (seed fixa)
3. Cubra casos de borda: vazio, grande, erro, permissões
4. Torne o seed idempotente e executável em um comando
5. Nunca inclua dados reais ou credenciais nos fixtures

## Checklist
- [ ] Seed roda do zero e pode rodar de novo
- [ ] Dados realistas e determinísticos
- [ ] Sem dados pessoais reais

## Cuidados
- Seeder com dados aleatórios não reproduzíveis torna bugs impossíveis de repetir.
