---
name: "Tooling de Build Frontend"
description: "Use ao configurar ou revisar build de frontend: bundler, dev server, variáveis de ambiente e scripts."
---

# Tooling de Build Frontend

## Fluxo
1. Liste requisitos: dev server rápido, HMR, build de produção, SSR ou SPA
2. Escolha o bundler e configure pontos de entrada, aliases e públicos
3. Padronize variáveis de ambiente e separação dev/prod
4. Configure cache, sourcemaps e minificação
5. Registre scripts npm claros e rode o build em CI

## Checklist
- [ ] Build de produção reproduzível com env correto
- [ ] Sourcemaps disponíveis para erros
- [ ] Tempo de build e tamanho anotados

## Cuidados
- Variáveis de ambiente vazam para o cliente se usarem o prefixo errado; revise o que entra no bundle.
