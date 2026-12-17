---
name: "Avaliação de Prompts"
description: "Use ao montar avaliação de prompts e LLM: dataset de casos, critérios, graders e regressão."
---

# Avaliação de Prompts

## Fluxo
1. Monte um dataset fixo com casos reais e difíceis representando o uso
2. Defina critérios objetivos: exatidão, formato, segurança e estilo
3. Escolha graders: regras determinísticas, rubrica por LLM ou revisão humana
4. Rode versão base e compare métricas por caso
5. Integre a avaliação em CI para detectar regressões do prompt

## Checklist
- [ ] Dataset versionado e com casos adversos
- [ ] Métricas comparáveis entre versões
- [ ] Mudança de prompt sempre passada pela avaliação

## Cuidados
- Sem conjunto fixo de avaliação, toda melhoria de prompt é impressão; meça.
