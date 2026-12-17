---
name: "Testes de Componentes"
description: "Use ao escrever testes de componentes de UI: comportamento, eventos, acessibilidade e mocks."
---

# Testes de Componentes

## Fluxo
1. Teste comportamento pelo ponto de vista do usuário (papéis, texto, eventos)
2. Mocke rede e módulos externos nos limites da aplicação
3. Cubra estados de loading, erro, vazio e interação principal
4. Evite testar detalhes de implementação (classes, estado interno)
5. Inclua um teste de acessibilidade básica (papéis e teclado)

## Checklist
- [ ] Consultas por papel/texto em vez de testid quando possível
- [ ] Estados de erro e loading testados
- [ ] Testes não quebram com refatoração visual

## Cuidados
- Snapshot de componentes inteiros quebra a cada ajuste de CSS e esconde regressões reais.
