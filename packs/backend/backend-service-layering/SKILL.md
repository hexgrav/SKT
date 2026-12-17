---
name: "Camadas de Serviço Backend"
description: "Use ao estruturar um serviço backend em camadas: rotas, casos de uso, domínio, repositório e injeção de dependências."
---

# Camadas de Serviço Backend

## Fluxo
1. Separe rotas/transporte, casos de uso, domínio e infraestrutura
2. Faça dependências apontarem para dentro (domínio não conhece banco)
3. Isole repositórios e integrações atrás de interfaces
4. Valide entrada na borda e erros de domínio explícitos
5. Mantenha transações no caso de uso, não no controller

## Checklist
- [ ] Domínio testável sem banco nem HTTP
- [ ] Nenhuma regra de negócio em controllers
- [ ] Dependências externas podem ser substituídas em teste

## Cuidados
- Camadas demais em CRUD simples geram cerimônia; aplique proporcional à complexidade.
