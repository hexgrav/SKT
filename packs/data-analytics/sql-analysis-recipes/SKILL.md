---
name: "Receitas SQL para Análise"
description: "Use ao responder perguntas de negócio com SQL: janelas, agregações, coortes e receitas."
---

# Receitas SQL para Análise

## Fluxo
1. Traduza a pergunta em grão, filtros e período
2. Use CTEs para etapas legíveis e reutilizáveis
3. Aplique window functions para ranking, acumulado e variação
4. Para coortes agrupe pela primeira compra e a data
5. Verifique duplicidade, nulos e totais contra a fonte antes de reportar

## Checklist
- [ ] Totais conferem com a fonte
- [ ] Query legível com CTEs nomeadas
- [ ] Nulos e duplicidade tratados explicitamente

## Cuidados
- JOIN com tabela que multiplica linhas infla soma; verifique o grão antes de agregar.
