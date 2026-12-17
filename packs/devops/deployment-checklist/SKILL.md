---
name: "Checklist de Deploy"
description: "Use antes de publicar em produção: migrations, configs, rollback, comunicação e verificação pós-deploy."
---

# Checklist de Deploy

## Fluxo
1. Confirme escopo da release, PRs aprovados e testes verdes
2. Verifique migrations compatíveis com a versão anterior (expandir e contrair)
3. Confira variáveis de ambiente e segredos novos
4. Tenha plano de rollback testado e responsável de plantão
5. Faça verificação pós-deploy: logs, erros, latência e smoke test

## Checklist
- [ ] Plano de rollback escrito e conhecido
- [ ] Migrations seguras para deploy gradual
- [ ] Verificação pós-deploy com critério de sucesso

## Cuidados
- Deploy não é hora de descobrir variável nova faltando; compare o .env.example antes.
