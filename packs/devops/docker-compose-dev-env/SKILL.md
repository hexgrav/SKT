---
name: "Docker Compose para Dev"
description: "Use ao montar ambiente local com Docker Compose: serviços, volumes, saúde e rede."
---

# Docker Compose para Dev

## Fluxo
1. Liste serviços, portas e dependências do ambiente local
2. Use healthchecks e depends_on com condição para ordem correta
3. Monte volumes de código para hot reload e volumes nomeados para dados
4. Coloque defaults e segredos em arquivo .env não versionado
5. Adicione overrides de debug e comando único de subida

## Checklist
- [ ] Ambiente sobe do zero com um comando
- [ ] Dados persistem entre reinícios
- [ ] Nenhum segredo no compose versionado

## Cuidados
- Não rode produção com o compose de desenvolvimento; volumes e portas expostas são armadilhas.
